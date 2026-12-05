import React, { useRef, useState } from 'react';
import {
  Link2,
  ShieldAlert,
  AlertTriangle,
  Info,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import type { Language, UrlAnalysisResult } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface UrlCheckerViewProps {
  language: Language;
}

export const UrlCheckerView: React.FC<UrlCheckerViewProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [urlInput, setUrlInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<UrlAnalysisResult | null>(null);
  const inFlightRef = useRef(false);

  const sampleUrls = [
    'https://sbi-kyc-update.xyz/login',
    'http://rbi-clearance-verify.top/escrow',
    'https://bit.ly/indiapost-fee',
    'https://cybercrime.gov.in/',
  ];

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current) return;
    setErrorMsg(null);
    if (urlInput.trim().length < 4) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया जांच के लिए एक संदिग्ध लिंक दर्ज करें।'
          : 'Please enter a website URL to inspect.'
      );
      return;
    }

    inFlightRef.current = true;
    setIsLoading(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 28000);

    try {
      const response = await fetch('/api/analyze-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ url: urlInput.trim(), language }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'URL inspection failed.');
      }
      setResult(data as UrlAnalysisResult);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrorMsg(
          language === 'hi'
            ? 'लिंक जांच की समय-सीमा समाप्त हो गई। कृपया पुनः प्रयास करें।'
            : 'URL inspection timed out. Please try again.'
        );
      } else {
        setErrorMsg(
          err instanceof Error ? err.message : 'Failed to inspect URL.'
        );
      }
    } finally {
      clearTimeout(timer);
      inFlightRef.current = false;
      setIsLoading(false);
    }
  };

  const getClassificationStyle = (
    cls: UrlAnalysisResult['riskClassification']
  ) => {
    switch (cls) {
      case 'CRITICAL_RISK':
        return { text: 'text-[#C62828]', label: 'CRITICAL RISK' };
      case 'HIGH_RISK':
        return { text: 'text-[#F15A38]', label: 'HIGH RISK' };
      case 'SUSPICIOUS':
        return { text: 'text-[#B45309]', label: 'SUSPICIOUS' };
      default:
        return {
          text: 'text-[#15803D]',
          label:
            language === 'hi'
              ? 'कोई स्पष्ट तकनीकी संकेत नहीं (सावधानी रखें)'
              : 'NO OBVIOUS RED FLAGS (STAY CAUTIOUS)',
        };
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] flex items-center gap-2.5">
          <Link2 className="w-6 h-6 text-[#F15A38]" />
          <span>{t.urlChecker.title}</span>
        </h1>
        <p className="text-sm text-[#57534E] max-w-3xl">{t.urlChecker.subtitle}</p>
        <p className="text-xs font-bold text-[#15803D] inline-flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          <span>{t.urlChecker.neverVisitBadge}</span>
        </p>
      </div>

      {/* URL Input Card */}
      <form
        onSubmit={handleCheck}
        className="cmd-card rounded-2xl p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder={t.urlChecker.inputPlaceholder}
            className="flex-1 rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-4 py-3 text-sm font-mono text-[#171717] placeholder:text-[#737373] focus:outline-none focus:border-[#F15A38]"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#F15A38] hover:bg-[#DA4826] disabled:opacity-60 text-white text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
          >
            {isLoading ? t.urlChecker.checking : t.urlChecker.checkButton}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#57534E] font-medium">
            {language === 'hi' ? 'उदाहरण लिंक:' : 'Test samples:'}
          </span>
          {sampleUrls.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setUrlInput(sample)}
              className="px-2.5 py-1.5 rounded-lg bg-[#F7F5EF] hover:bg-[#D9F36A] border border-[#E5E0D5] font-mono text-[#171717] transition-colors cursor-pointer"
            >
              {sample}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] p-3 text-xs text-[#C62828] flex items-start gap-2"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}
      </form>

      {/* URL Inspection Results */}
      {result && (
        <div className="cmd-card rounded-2xl p-6 sm:p-7 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#EFECE4] pb-5">
            <div className="space-y-1 min-w-0">
              <div className="text-xs text-[#737373] font-mono truncate">
                {result.normalizedHost} · {result.protocol}
              </div>
              <div
                className={`font-display text-xl font-bold flex items-center gap-2 ${
                  getClassificationStyle(result.riskClassification).text
                }`}
              >
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <span>
                  {getClassificationStyle(result.riskClassification).label}
                </span>
              </div>
            </div>
            <div className="text-left md:text-right shrink-0">
              <div className="text-xs text-[#57534E]">
                {t.detector.riskScoreLabel}
              </div>
              <div className="text-3xl font-bold font-mono tabular-nums text-[#171717]">
                {result.riskScore} / 100
              </div>
            </div>
          </div>

          <p className="text-sm text-[#171717] leading-relaxed font-medium">
            {result.summary}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h2 className="font-display text-sm font-bold text-[#171717]">
                {t.urlChecker.findingsTitle}
              </h2>
              <div className="space-y-2.5">
                {result.structuralFindings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#171717]">
                        {finding.check}
                      </span>
                      <span
                        className={`uppercase font-bold ${
                          finding.status === 'flagged'
                            ? 'text-[#C62828]'
                            : finding.status === 'caution'
                              ? 'text-[#F15A38]'
                              : 'text-[#57534E]'
                        }`}
                      >
                        {finding.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E]">{finding.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <h2 className="font-display text-sm font-bold text-[#171717]">
                  {t.urlChecker.lookalikeTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#171717] leading-relaxed bg-[#FFF4ED] border border-[#FAD4C7] rounded-xl p-4">
                  {result.lookalikeAssessment}
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-sm font-bold text-[#171717]">
                  {t.urlChecker.recommendationsTitle}
                </h2>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[#15803D] font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#EFECE4] flex items-start gap-2 text-xs text-[#737373]">
            <Info className="w-4 h-4 text-[#F15A38] shrink-0 mt-0.5" />
            <span>{result.safetyDisclaimer}</span>
          </div>
        </div>
      )}
    </div>
  );
};
