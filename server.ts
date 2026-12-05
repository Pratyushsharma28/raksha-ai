import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { GenerateContentResponse } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const FAST_MODEL = 'gemini-3.1-flash-lite';
const FALLBACK_MODEL = 'gemini-4-hydrogen';
const TEXT_TIMEOUT_MS = 22000;
const IMAGE_TIMEOUT_MS = 35000;

const ALLOWED_INPUT_TYPES = new Set([
  'sms',
  'whatsapp',
  'email',
  'call_transcript',
  'social_media',
  'screenshot',
]);
const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
]);

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

class RequestTimeoutError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RequestTimeoutError';
  }
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => {
          reject(new RequestTimeoutError(`${label} timed out after ${Math.round(timeoutMs / 1000)}s. Please try again.`));
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function withRetry<T>(
  fn: () => Promise<T>,
  timeoutMs: number,
  label: string,
  maxRetries = 1
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await withTimeout(fn(), timeoutMs, label);
    } catch (err) {
      lastError = err;
      if (err instanceof RequestTimeoutError) {
        throw err;
      }
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
    }
  }
  throw lastError;
}

const manipulationIndicatorSchema = {
  type: Type.OBJECT,
  properties: {
    detected: { type: Type.BOOLEAN },
    intensity: { type: Type.INTEGER },
    evidence: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    explanation: { type: Type.STRING },
  },
  required: ['detected', 'intensity', 'evidence', 'explanation'],
};

const scamAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    extractedText: { type: Type.STRING },
    riskScore: { type: Type.INTEGER },
    riskLevel: { type: Type.STRING },
    scamCategory: { type: Type.STRING },
    summary: { type: Type.STRING },
    evidenceExplanation: { type: Type.STRING },
    suspiciousPhrases: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phrase: { type: Type.STRING },
          reason: { type: Type.STRING },
          severity: { type: Type.STRING },
        },
        required: ['phrase', 'reason', 'severity'],
      },
    },
    manipulationTechniques: {
      type: Type.OBJECT,
      properties: {
        fear: manipulationIndicatorSchema,
        urgency: manipulationIndicatorSchema,
        authority: manipulationIndicatorSchema,
        secrecy: manipulationIndicatorSchema,
        financialPressure: manipulationIndicatorSchema,
      },
      required: ['fear', 'urgency', 'authority', 'secrecy', 'financialPressure'],
    },
    overallManipulationAssessment: { type: Type.STRING },
    potentialConsequences: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    recommendedActions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    shouldOfferEscapeMode: { type: Type.BOOLEAN },
  },
  required: [
    'extractedText',
    'riskScore',
    'riskLevel',
    'scamCategory',
    'summary',
    'evidenceExplanation',
    'suspiciousPhrases',
    'manipulationTechniques',
    'overallManipulationAssessment',
    'potentialConsequences',
    'recommendedActions',
    'shouldOfferEscapeMode',
  ],
};

interface DeterministicUrlFinding {
  check: string;
  status: 'flagged' | 'caution' | 'neutral';
  detail: string;
}

function inspectUrlLexically(rawUrl: string) {
  let candidate = rawUrl.trim();
  if (!/^https?:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  const findings: DeterministicUrlFinding[] = [];
  let baseScore = 10;

  if (parsed.protocol === 'http:') {
    findings.push({
      check: 'Transport Encryption',
      status: 'caution',
      detail: 'Uses unencrypted HTTP instead of HTTPS.',
    });
    baseScore += 18;
  } else {
    findings.push({
      check: 'Transport Protocol',
      status: 'neutral',
      detail: 'Uses HTTPS scheme (scammers also obtain free HTTPS certificates).',
    });
  }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(':')) {
    findings.push({
      check: 'Raw IP Address Host',
      status: 'flagged',
      detail: 'URL points directly to an IP address rather than a registered domain.',
    });
    baseScore += 35;
  }

  if (host.includes('xn--')) {
    findings.push({
      check: 'Punycode / Homograph Characters',
      status: 'flagged',
      detail: 'Contains punycode (xn--) which can imitate trusted domain letters.',
    });
    baseScore += 35;
  }

  if (rawUrl.includes('@')) {
    findings.push({
      check: 'Credential Obfuscation (@)',
      status: 'flagged',
      detail: 'Contains "@" in authority section, hiding the true destination domain.',
    });
    baseScore += 35;
  }

  const labels = host.split('.').filter(Boolean);
  if (labels.length >= 4) {
    findings.push({
      check: 'Deep Subdomain Nesting',
      status: 'caution',
      detail: `Host has ${labels.length} domain segments (${host}), which can mask the root domain.`,
    });
    baseScore += 18;
  }

  const tld = labels[labels.length - 1] || '';
  const highAbuseTlds = new Set(['xyz', 'top', 'click', 'tk', 'ml', 'ga', 'cf', 'gq', 'work', 'zip', 'mov', 'buzz', 'icu']);
  if (highAbuseTlds.has(tld)) {
    findings.push({
      check: 'Unusual Top-Level Domain',
      status: 'caution',
      detail: `Uses .${tld} TLD, frequently seen in disposable phishing links.`,
    });
    baseScore += 16;
  }

  const shorteners = new Set(['bit.ly', 'tinyurl.com', 't.co', 'cutt.ly', 'rb.gy', 'is.gd', 'shorturl.at', 'ow.ly']);
  if (shorteners.has(host)) {
    findings.push({
      check: 'URL Shortener',
      status: 'caution',
      detail: 'Shortened link conceals the real destination website.',
    });
    baseScore += 22;
  }

  const sensitiveKeywords = [
    'kyc', 'verify', 'update', 'sbi', 'hdfc', 'icici', 'axis', 'rbi', 'upi',
    'paytm', 'phonepe', 'gpay', 'police', 'cbi', 'cyber', 'customs', 'fedex',
    'dhl', 'refund', 'reward', 'pan', 'aadhaar', 'login', 'secure-account',
  ];
  const matchedKeywords = sensitiveKeywords.filter((kw) => parsed.href.toLowerCase().includes(kw));
  if (matchedKeywords.length > 0 && !host.endsWith('.gov.in') && !host.endsWith('.nic.in')) {
    findings.push({
      check: 'Sensitive Financial / Authority Terms',
      status: 'caution',
      detail: `Contains high-target terms (${matchedKeywords.slice(0, 4).join(', ')}) outside official .gov.in / .nic.in domains.`,
    });
    baseScore += Math.min(28, matchedKeywords.length * 10);
  }

  return {
    parsedHref: parsed.href,
    host,
    protocol: parsed.protocol.replace(':', '').toUpperCase(),
    findings,
    heuristicFloor: Math.min(95, baseScore),
  };
}

const urlAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    riskScore: { type: Type.INTEGER },
    riskClassification: { type: Type.STRING },
    summary: { type: Type.STRING },
    lookalikeAssessment: { type: Type.STRING },
    recommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: ['riskScore', 'riskClassification', 'summary', 'lookalikeAssessment', 'recommendations'],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'RAKSHA AI API', model: FAST_MODEL });
  });

  app.post('/api/analyze', async (req, res) => {
    const reqStart = performance.now();
    let parseMs = 0;
    let imagePrepMs = 0;
    let geminiMs = 0;
    let postMs = 0;

    try {
      const parseStart = performance.now();
      const {
        content = '',
        inputType = 'sms',
        scamCategory = '',
        language = 'en',
        imageBase64 = '',
        imageMimeType = '',
      } = req.body ?? {};

      if (typeof content !== 'string' || content.length > 15000) {
        return res.status(400).json({ error: 'Invalid or overly long message content (max 15,000 characters).' });
      }
      if (!ALLOWED_INPUT_TYPES.has(inputType)) {
        return res.status(400).json({ error: 'Unsupported input type.' });
      }
      const targetLang = language === 'hi' ? 'hi' : 'en';
      const hasImage = typeof imageBase64 === 'string' && imageBase64.trim().length > 0;

      if (!hasImage && content.trim().length < 5) {
        return res.status(400).json({ error: 'Please provide suspicious message text or upload a screenshot to analyze.' });
      }

      if (hasImage) {
        if (!ALLOWED_IMAGE_MIME_TYPES.has(imageMimeType)) {
          return res.status(400).json({ error: 'Unsupported screenshot format. Please upload PNG, JPEG, or WebP.' });
        }
        if (imageBase64.length > 8 * 1024 * 1024) {
          return res.status(400).json({ error: 'Screenshot file is too large (max 6 MB).' });
        }
      }
      parseMs = Math.round(performance.now() - parseStart);

      const ai = getGeminiClient();

      const langRule =
        targetLang === 'hi'
          ? 'Write text fields in simple Hindi (Devanagari). Keep riskLevel (LOW/MEDIUM/HIGH/CRITICAL) and severity (low/medium/high) in English.'
          : 'Write text fields in clear, simple English. Keep riskLevel (LOW/MEDIUM/HIGH/CRITICAL) and severity (low/medium/high) exact.';

      // Concise, token-efficient system instruction preserving full detection accuracy
      const systemInstruction = `Analyze communication for Indian digital scams (Digital Arrest, Fake Police/CBI/TRAI, Bank/KYC, Courier, Job/Investment, Phishing, AI Voice/Family Impersonation) and 5 manipulation techniques: fear, urgency, authority, secrecy, financialPressure.
Rules:
- Ground riskScore (0-100) in observed evidence; never claim guaranteed fraud proof or treat one mild signal as proof.
- Keep output concise: summary (2 sentences), evidenceExplanation (2 sentences), suspiciousPhrases (up to 4), each manipulation explanation (1 concise sentence) + short evidence quotes, potentialConsequences (2-3 items), recommendedActions (3-4 items).
- Set shouldOfferEscapeMode true if riskScore >= 55 or coercion/impersonation/payment pressure exists.
- ${langRule}`;

      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];

      let imageBytesApprox = 0;
      if (hasImage) {
        const imgStart = performance.now();
        const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
        imageBytesApprox = Math.round((cleanBase64.length * 3) / 4);
        parts.push({
          inlineData: {
            mimeType: imageMimeType === 'image/jpg' ? 'image/jpeg' : imageMimeType,
            data: cleanBase64,
          },
        });
        imagePrepMs = Math.round(performance.now() - imgStart);
      }

      const promptLines = [
        `Source: ${inputType}${scamCategory ? ` | Hint: ${scamCategory}` : ''}`,
        hasImage
          ? 'Transcribe visible screenshot text into extractedText, then analyze it with any note below in one pass.'
          : '',
        content.trim() ? `Text:\n"""\n${content.trim()}\n"""` : '',
      ].filter(Boolean);

      parts.push({ text: promptLines.join('\n') });

      const geminiStart = performance.now();
      const timeoutMs = hasImage ? IMAGE_TIMEOUT_MS : TEXT_TIMEOUT_MS;
      let activeModel = FAST_MODEL;
      let response: GenerateContentResponse;
      try {
        response = await withRetry(
          () =>
            ai.models.generateContent({
              model: FAST_MODEL,
              contents: { parts },
              config: {
                systemInstruction,
                responseMimeType: 'application/json',
                responseSchema: scamAnalysisSchema,
                thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
              },
            }),
          timeoutMs,
          'Scam analysis'
        );
      } catch (primaryErr) {
        const msg = primaryErr instanceof Error ? primaryErr.message : '';
        if (msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('429')) {
          activeModel = FALLBACK_MODEL;
          response = await withTimeout(
            ai.models.generateContent({
              model: FALLBACK_MODEL,
              contents: { parts },
              config: {
                systemInstruction,
                responseMimeType: 'application/json',
                responseSchema: scamAnalysisSchema,
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              },
            }),
            timeoutMs,
            'Scam analysis fallback'
          );
        } else {
          throw primaryErr;
        }
      }
      geminiMs = Math.round(performance.now() - geminiStart);

      const postStart = performance.now();
      const parsed = JSON.parse((response.text ?? '{}').trim());
      const normalizedScore = Math.max(0, Math.min(100, Math.round(Number(parsed.riskScore) || 0)));
      const validLevels = new Set(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);
      const normalizedLevel = validLevels.has(parsed.riskLevel)
        ? parsed.riskLevel
        : normalizedScore >= 80
          ? 'CRITICAL'
          : normalizedScore >= 55
            ? 'HIGH'
            : normalizedScore >= 25
              ? 'MEDIUM'
              : 'LOW';

      const disclaimer =
        targetLang === 'hi'
          ? 'रक्षा AI का विश्लेषण केवल सावधानी और मार्गदर्शन के लिए है। यह धोखाधड़ी का अंतिम कानूनी प्रमाण नहीं है—कृपया हमेशा आधिकारिक माध्यमों से पुष्टि करें।'
          : 'RAKSHA AI highlights suspicious indicators for protective guidance only and does not guarantee fraud detection. Always verify independently through official channels.';

      const resultPayload = {
        id: `scan_${Date.now()}`,
        timestamp: new Date().toISOString(),
        inputType,
        extractedText: parsed.extractedText || content.trim(),
        riskScore: normalizedScore,
        riskLevel: normalizedLevel,
        scamCategory: parsed.scamCategory || 'General Suspicious Communication',
        summary: parsed.summary || '',
        evidenceExplanation: parsed.evidenceExplanation || '',
        suspiciousPhrases: Array.isArray(parsed.suspiciousPhrases) ? parsed.suspiciousPhrases : [],
        manipulationTechniques: parsed.manipulationTechniques,
        overallManipulationAssessment: parsed.overallManipulationAssessment || '',
        potentialConsequences: Array.isArray(parsed.potentialConsequences) ? parsed.potentialConsequences : [],
        recommendedActions: Array.isArray(parsed.recommendedActions) ? parsed.recommendedActions : [],
        shouldOfferEscapeMode: Boolean(parsed.shouldOfferEscapeMode || normalizedScore >= 55),
        disclaimer,
      };
      postMs = Math.round(performance.now() - postStart);
      const totalMs = Math.round(performance.now() - reqStart);

      console.log(
        `[PERF /api/analyze] model=${activeModel} type=${inputType} hasImage=${hasImage} imgBytes=${imageBytesApprox} lang=${targetLang} parseMs=${parseMs} imagePrepMs=${imagePrepMs} geminiMs=${geminiMs} postMs=${postMs} totalMs=${totalMs}`
      );

      return res.json(resultPayload);
    } catch (err: unknown) {
      const totalMs = Math.round(performance.now() - reqStart);
      console.error(`[PERF /api/analyze ERROR] totalMs=${totalMs}`, err);
      if (err instanceof RequestTimeoutError) {
        return res.status(504).json({ error: err.message });
      }
      const message = err instanceof Error ? err.message : 'Analysis failed due to a server error.';
      return res.status(502).json({ error: message });
    }
  });

  app.post('/api/analyze-url', async (req, res) => {
    const reqStart = performance.now();
    let lexicalMs = 0;
    let geminiMs = 0;

    try {
      const lexStart = performance.now();
      const { url = '', language = 'en' } = req.body ?? {};
      if (typeof url !== 'string' || url.trim().length < 4 || url.length > 2048) {
        return res.status(400).json({ error: 'Please enter a valid URL string (max 2,048 characters).' });
      }

      const lexical = inspectUrlLexically(url);
      if (!lexical) {
        return res.status(400).json({
          error: 'Could not parse URL. Only http:// or https:// web addresses are inspected, and URLs are never automatically visited.',
        });
      }
      lexicalMs = Math.round(performance.now() - lexStart);

      const targetLang = language === 'hi' ? 'hi' : 'en';
      const ai = getGeminiClient();

      const langNote =
        targetLang === 'hi'
          ? 'Write summary, lookalikeAssessment, and recommendations in simple Hindi (Devanagari). Keep riskClassification strictly one of: NO_OBVIOUS_RED_FLAGS, SUSPICIOUS, HIGH_RISK, CRITICAL_RISK.'
          : 'Write summary, lookalikeAssessment, and recommendations in clear, concise English. Keep riskClassification strictly one of: NO_OBVIOUS_RED_FLAGS, SUSPICIOUS, HIGH_RISK, CRITICAL_RISK.';

      const urlSystemInstruction = `You analyze URL string patterns ONLY without visiting any website. Check for Indian bank/gov/UPI/courier lookalikes or misleading subdomains. Never claim a site is "safe" just because no red flag appears. Keep summary and lookalikeAssessment to 2 concise sentences and recommendations to 3 crisp items. ${langNote}`;

      const parsedForPath = new URL(lexical.parsedHref);
      const urlPrompt = `Host: ${lexical.host}\nPath: ${parsedForPath.pathname}\nProtocol: ${lexical.protocol}\nLexical findings: ${lexical.findings.map((f) => `${f.check} (${f.status}): ${f.detail}`).join('; ')}`;

      const geminiStart = performance.now();
      const response: GenerateContentResponse = await withRetry(
        () =>
          ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: urlPrompt,
            config: {
              systemInstruction: urlSystemInstruction,
              responseMimeType: 'application/json',
              responseSchema: urlAnalysisSchema,
              thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            },
          }),
        TEXT_TIMEOUT_MS,
        'URL inspection'
      );
      geminiMs = Math.round(performance.now() - geminiStart);

      const parsed = JSON.parse((response.text ?? '{}').trim());
      const combinedScore = Math.max(
        lexical.heuristicFloor,
        Math.min(100, Math.round(Number(parsed.riskScore) || lexical.heuristicFloor))
      );

      const validClassifications = new Set([
        'NO_OBVIOUS_RED_FLAGS',
        'SUSPICIOUS',
        'HIGH_RISK',
        'CRITICAL_RISK',
      ]);
      const riskClassification = validClassifications.has(parsed.riskClassification)
        ? parsed.riskClassification
        : combinedScore >= 75
          ? 'CRITICAL_RISK'
          : combinedScore >= 50
            ? 'HIGH_RISK'
            : combinedScore >= 25
              ? 'SUSPICIOUS'
              : 'NO_OBVIOUS_RED_FLAGS';

      const safetyDisclaimer =
        targetLang === 'hi'
          ? 'रक्षा AI कभी भी संदिग्ध लिंक को अपने आप नहीं खोलता। कोई संकेत न मिलने का अर्थ यह नहीं है कि वेबसाइट सुरक्षित है—आधिकारिक ऐप या बुकमार्क का उपयोग करें।'
          : 'RAKSHA AI never visits submitted links automatically. Finding no structural red flags does NOT prove a website is safe—always open official banks and portals via bookmarks or official apps.';

      const totalMs = Math.round(performance.now() - reqStart);
      console.log(
        `[PERF /api/analyze-url] model=gemini-3.1-flash-lite host=${lexical.host} lang=${targetLang} lexicalMs=${lexicalMs} geminiMs=${geminiMs} totalMs=${totalMs}`
      );

      return res.json({
        submittedUrl: url.trim(),
        normalizedHost: lexical.host,
        protocol: lexical.protocol,
        riskScore: combinedScore,
        riskClassification,
        summary: parsed.summary || '',
        structuralFindings: lexical.findings,
        lookalikeAssessment: parsed.lookalikeAssessment || '',
        recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
        safetyDisclaimer,
      });
    } catch (err: unknown) {
      const totalMs = Math.round(performance.now() - reqStart);
      console.error(`[PERF /api/analyze-url ERROR] totalMs=${totalMs}`, err);
      if (err instanceof RequestTimeoutError) {
        return res.status(504).json({ error: err.message });
      }
      const message = err instanceof Error ? err.message : 'URL inspection failed due to a server error.';
      return res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    } else {
      app.get('*', (_req, res) => {
        res.status(503).send('Production bundle not found. Run npm run build first.');
      });
    }
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RAKSHA AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start RAKSHA AI server:', err);
  process.exit(1);
});
