import React, { useRef, useState } from 'react';
import {
  Search,
  Upload,
  Sparkles,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  LifeBuoy,
  Brain,
  FileImage,
  X,
  Info,
  ArrowRight,
} from 'lucide-react';
import type { AppSection, InputType, Language, ScamAnalysisResult } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { SAMPLE_MESSAGE_PRESETS } from '../data/scamData';
import { optimizeScreenshotImage } from '../utils/imageOptimizer';

interface ScamDetectorViewProps {
  language: Language;
  activeResult: ScamAnalysisResult | null;
  onAnalysisComplete: (result: ScamAnalysisResult) => void;
  onNavigate: (section: AppSection) => void;
}

export const ScamDetectorView: React.FC<ScamDetectorViewProps> = ({
  language,
  activeResult,
  onAnalysisComplete,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const inFlightRef = useRef(false);

  const [inputType, setInputType] = useState<InputType>('whatsapp');
  const [categoryHint, setCategoryHint] = useState('');
  const [messageText, setMessageText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string>('');
  const [imageMetaInfo, setImageMetaInfo] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const inputTypes: Array<{ id: InputType; label: Record<Language, string> }> = [
    { id: 'whatsapp', label: { en: 'WhatsApp', hi: 'व्हाट्सएप' } },
    { id: 'sms', label: { en: 'SMS', hi: 'SMS' } },
    { id: 'email', label: { en: 'Email', hi: 'ईमेल' } },
    { id: 'call_transcript', label: { en: 'Call Transcript', hi: 'कॉल विवरण' } },
    { id: 'social_media', label: { en: 'Social Media', hi: 'सोशल मीडिया' } },
    { id: 'screenshot', label: { en: 'Screenshot (OCR)', hi: 'स्क्रीनशॉट (OCR)' } },
  ];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया केवल PNG, JPEG या WebP स्क्रीनशॉट चुनें।'
          : 'Please choose a PNG, JPEG, or WebP screenshot.'
      );
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setErrorMsg(
        language === 'hi'
          ? 'फ़ाइल का आकार 6 MB से कम होना चाहिए।'
          : 'Screenshot size must be under 6 MB.'
      );
      return;
    }

    try {
      const optimized = await optimizeScreenshotImage(file);
      setImagePreview(optimized.dataUrl);
      setImageMimeType(optimized.mimeType);
      setImageMetaInfo(
        `${optimized.width}×${optimized.height} · ${Math.max(1, Math.round(optimized.optimizedBytes / 1024))} KB`
      );
      setInputType('screenshot');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Failed to process screenshot image.'
      );
    }
  };

  const handleLoadSample = (presetId: string) => {
    const preset = SAMPLE_MESSAGE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setErrorMsg(null);
    setInputType(preset.inputType);
    setCategoryHint(preset.categoryHint);
    setMessageText(preset.text);
    setImagePreview(null);
    setImageMimeType('');
    setImageMetaInfo('');
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current) return;
    setErrorMsg(null);

    if (!imagePreview && messageText.trim().length < 5) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया विश्लेषण के लिए संदेश लिखें या स्क्रीनशॉट अपलोड करें।'
          : 'Please enter a suspicious message or upload a screenshot to analyze.'
      );
      return;
    }

    inFlightRef.current = true;
    setIsLoading(true);
    const controller = new AbortController();
    const timeoutMs = imagePreview ? 42000 : 28000;
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          content: messageText,
          inputType,
          scamCategory: categoryHint,
          language,
          imageBase64: imagePreview ?? '',
          imageMimeType,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed.');
      }

      onAnalysisComplete(data as ScamAnalysisResult);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrorMsg(
          language === 'hi'
            ? 'विश्लेषण समय-सीमा समाप्त हो गई। कृपया पुनः प्रयास करें।'
            : 'Analysis timed out. Please try again.'
        );
      } else {
        const msg =
          err instanceof Error
            ? err.message
            : 'Could not reach RAKSHA AI analysis service.';
        setErrorMsg(msg);
      }
    } finally {
      clearTimeout(timer);
      inFlightRef.current = false;
      setIsLoading(false);
    }
  };

  const getRiskStyle = (level: ScamAnalysisResult['riskLevel']) => {
    switch (level) {
      case 'CRITICAL':
        return {
          stroke: '#C62828',
          text: 'text-[#C62828]',
          bg: 'bg-[#FEF2F2]',
          border: 'border-[#FCA5A5]',
          icon: <ShieldAlert className="w-5 h-5 text-[#C62828]" />,
        };
      case 'HIGH':
        return {
          stroke: '#F15A38',
          text: 'text-[#F15A38]',
          bg: 'bg-[#FFF4ED]',
          border: 'border-[#FDBA9E]',
          icon: <AlertTriangle className="w-5 h-5 text-[#F15A38]" />,
        };
      case 'MEDIUM':
        return {
          stroke: '#D97706',
          text: 'text-[#B45309]',
          bg: 'bg-[#FFFBEB]',
          border: 'border-[#FCD34D]',
          icon: <AlertTriangle className="w-5 h-5 text-[#B45309]" />,
        };
      default:
        return {
          stroke: '#15803D',
          text: 'text-[#15803D]',
          bg: 'bg-[#F0FDF4]',
          border: 'border-[#86EFAC]',
          icon: <ShieldCheck className="w-5 h-5 text-[#15803D]" />,
        };
    }
  };

  const manipulationEntries = activeResult
    ? [
        {
          key: 'fear',
          label: t.manipulation.techniques.fear.title,
          data: activeResult.manipulationTechniques.fear,
        },
        {
          key: 'urgency',
          label: t.manipulation.techniques.urgency.title,
          data: activeResult.manipulationTechniques.urgency,
        },
        {
          key: 'authority',
          label: t.manipulation.techniques.authority.title,
          data: activeResult.manipulationTechniques.authority,
        },
        {
          key: 'secrecy',
          label: t.manipulation.techniques.secrecy.title,
          data: activeResult.manipulationTechniques.secrecy,
        },
        {
          key: 'financialPressure',
          label: t.manipulation.techniques.financialPressure.title,
          data: activeResult.manipulationTechniques.financialPressure,
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
          {t.detector.title}
        </h1>
        <p className="text-sm text-[#57534E] max-w-3xl">{t.detector.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Input Workspace */}
        <form
          onSubmit={handleAnalyze}
          className="xl:col-span-5 cmd-card rounded-2xl p-6 space-y-5"
        >
          {/* Sample Presets */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[#57534E]">
              {t.controls.loadSample}
            </span>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_MESSAGE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleLoadSample(preset.id)}
                  className="px-3 py-1.5 rounded-lg bg-[#F7F5EF] hover:bg-[#D9F36A] border border-[#E5E0D5] text-xs font-medium text-[#171717] transition-colors cursor-pointer"
                >
                  {preset.label[language]}
                </button>
              ))}
            </div>
          </div>

          {/* Input Source Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#171717]">
              {t.detector.inputTypeLabel}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {inputTypes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setInputType(item.id)}
                  className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap truncate ${
                    inputType === item.id
                      ? 'bg-[#171717] border-[#171717] text-white'
                      : 'bg-[#F7F5EF] border-[#E5E0D5] text-[#57534E] hover:text-[#171717]'
                  }`}
                >
                  {item.label[language]}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Category Hint */}
          <div className="space-y-1.5">
            <label
              htmlFor="category-hint"
              className="block text-xs font-semibold text-[#171717]"
            >
              {t.detector.categoryHintLabel}
            </label>
            <select
              id="category-hint"
              value={categoryHint}
              onChange={(e) => setCategoryHint(e.target.value)}
              className="w-full rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#F15A38]"
            >
              <option value="">
                {language === 'hi' ? 'स्वतः पहचानें (Auto-detect)' : 'Auto-detect pattern'}
              </option>
              <option value="Digital Arrest Scam">Digital Arrest / CBI Video Call</option>
              <option value="Bank & KYC Fraud">Bank & KYC Fraud</option>
              <option value="Courier / Parcel Scam">Fake Courier / Customs Parcel</option>
              <option value="Job / Investment Fraud">Job / Investment Fraud</option>
              <option value="AI Voice Impersonation">AI Voice / Family Impersonation</option>
              <option value="Phishing Link">Phishing / Malicious Link</option>
            </select>
          </div>

          {/* Message Input */}
          <textarea
            rows={6}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={t.detector.messagePlaceholder}
            className="w-full rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-4 py-3 text-sm text-[#171717] placeholder:text-[#737373] focus:outline-none focus:border-[#F15A38] leading-relaxed"
          />

          {/* Screenshot Upload (OCR + Vision) */}
          <div className="space-y-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileUpload}
              className="hidden"
            />
            {!imagePreview ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full min-h-[48px] py-3 px-4 rounded-xl border border-dashed border-[#C8C1B2] hover:border-[#F15A38] bg-[#F7F5EF] text-xs font-semibold text-[#171717] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4 text-[#F15A38]" />
                <span>{t.controls.uploadScreenshot}</span>
              </button>
            ) : (
              <div className="rounded-xl border border-[#E5E0D5] bg-[#F7F5EF] p-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={imagePreview}
                    alt="Uploaded screenshot preview"
                    className="w-14 h-14 rounded-lg object-cover border border-[#E5E0D5] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#171717] flex items-center gap-1.5">
                      <FileImage className="w-3.5 h-3.5 text-[#F15A38] shrink-0" />
                      <span className="truncate">Screenshot Ready for OCR & AI Scan</span>
                    </p>
                    <p className="text-xs text-[#57534E] font-mono">
                      {imageMetaInfo || imageMimeType}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(null);
                    setImageMimeType('');
                    setImageMetaInfo('');
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  aria-label="Remove screenshot"
                  className="p-2 rounded-lg hover:bg-[#E5E0D5] text-[#57534E] hover:text-[#171717] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            <p className="text-xs text-[#737373]">{t.detector.screenshotHint}</p>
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

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#F15A38] hover:bg-[#DA4826] disabled:opacity-60 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isLoading ? t.controls.analyzing : t.controls.analyzeNow}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMessageText('');
                setCategoryHint('');
                setImagePreview(null);
                setImageMimeType('');
                setImageMetaInfo('');
                setErrorMsg(null);
              }}
              className="min-h-[48px] py-3 px-4 rounded-xl bg-[#EFECE4] hover:bg-[#E5E0D5] text-xs font-semibold text-[#171717] cursor-pointer"
            >
              {t.controls.clear}
            </button>
          </div>
        </form>

        {/* Evidence & Analysis Workspace */}
        <div className="xl:col-span-7 space-y-5">
          {isLoading ? (
            <div className="cmd-card rounded-2xl p-8 space-y-5 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="h-7 w-56 bg-[#EFECE4] rounded-lg" />
                <div className="h-20 w-20 bg-[#EFECE4] rounded-full" />
              </div>
              <div className="h-20 w-full bg-[#F7F5EF] rounded-xl" />
              <div className="grid grid-cols-2 gap-4">
                <div className="h-24 bg-[#F7F5EF] rounded-xl" />
                <div className="h-24 bg-[#F7F5EF] rounded-xl" />
              </div>
              <div className="h-28 bg-[#F7F5EF] rounded-xl" />
            </div>
          ) : !activeResult ? (
            <div className="cmd-card rounded-2xl p-10 text-center space-y-3">
              <div className="mx-auto w-12 h-12 rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] flex items-center justify-center">
                <Search className="w-6 h-6 text-[#F15A38]" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#171717]">
                {t.detector.noSubmissionTitle}
              </h2>
              <p className="text-sm text-[#57534E] max-w-md mx-auto leading-relaxed">
                {t.detector.noSubmissionBody}
              </p>
            </div>
          ) : (
            (() => {
              const riskStyle = getRiskStyle(activeResult.riskLevel);
              const radius = 38;
              const circumference = 2 * Math.PI * radius;
              const dashOffset =
                circumference - (activeResult.riskScore / 100) * circumference;

              return (
                <div className="space-y-5">
                  {/* High-Risk Escape Mode Banner */}
                  {activeResult.shouldOfferEscapeMode && (
                    <div className="rounded-2xl border-2 border-[#C62828] bg-[#FEF2F2] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[#C62828] font-bold text-sm">
                          <ShieldAlert className="w-5 h-5 shrink-0" />
                          <span>{t.detector.highRiskBannerTitle}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#7F1D1D] leading-relaxed">
                          {t.detector.highRiskBannerBody}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('escape')}
                        className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#C62828] hover:bg-[#A61B1B] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
                      >
                        <LifeBuoy className="w-4 h-4" />
                        <span>{t.controls.activateEscapeMode}</span>
                      </button>
                    </div>
                  )}

                  {/* Main Risk Score & Evidence Card */}
                  <div className="cmd-card rounded-2xl p-6 sm:p-7 space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 border-b border-[#EFECE4] pb-6">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs text-[#737373]">
                          <span>{t.detector.resultsTitle}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {activeResult.isDemoSample
                              ? t.dashboard.sampleLabel
                              : t.dashboard.liveScanLabel}
                          </span>
                        </div>
                        <h2 className="font-display text-2xl font-bold text-[#171717]">
                          {activeResult.scamCategory}
                        </h2>
                        <div
                          className={`inline-flex items-center gap-1.5 text-xs font-bold ${riskStyle.text}`}
                        >
                          {riskStyle.icon}
                          <span>{activeResult.riskLevel} RISK</span>
                        </div>
                      </div>

                      {/* Animated Radial Risk Gauge */}
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="relative w-24 h-24 flex items-center justify-center">
                          <svg
                            className="w-24 h-24 -rotate-90"
                            viewBox="0 0 96 96"
                            aria-hidden="true"
                          >
                            <circle
                              cx="48"
                              cy="48"
                              r={radius}
                              fill="none"
                              stroke="#EFECE4"
                              strokeWidth="8"
                            />
                            <circle
                              cx="48"
                              cy="48"
                              r={radius}
                              fill="none"
                              stroke={riskStyle.stroke}
                              strokeWidth="8"
                              strokeLinecap="round"
                              strokeDasharray={circumference}
                              strokeDashoffset={dashOffset}
                              style={{
                                transition:
                                  'stroke-dashoffset 600ms cubic-bezier(0.16, 1, 0.3, 1)',
                              }}
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="font-mono tabular-nums text-2xl font-bold text-[#171717]">
                              {activeResult.riskScore}
                            </span>
                            <span className="text-[10px] font-mono text-[#737373]">
                              / 100
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Extracted / Submitted Text */}
                    {activeResult.extractedText && (
                      <div className="space-y-1.5">
                        <h3 className="text-xs font-semibold text-[#57534E]">
                          {t.detector.ocrLabel}
                        </h3>
                        <p className="text-xs font-mono text-[#171717] bg-[#F7F5EF] border border-[#E5E0D5] rounded-xl p-3.5 leading-relaxed whitespace-pre-wrap">
                          {activeResult.extractedText}
                        </p>
                      </div>
                    )}

                    {/* Summary & Evidence Reasoning */}
                    <div className="space-y-2">
                      <h3 className="font-display text-sm font-bold text-[#171717]">
                        {t.detector.whySuspiciousTitle}
                      </h3>
                      <p className="text-sm text-[#171717] leading-relaxed font-medium">
                        {activeResult.summary}
                      </p>
                      <p className="text-xs text-[#57534E] leading-relaxed">
                        {activeResult.evidenceExplanation}
                      </p>
                    </div>

                    {/* Suspicious Phrases with Highlighted Evidence */}
                    {activeResult.suspiciousPhrases.length > 0 && (
                      <div className="space-y-3 pt-3 border-t border-[#EFECE4]">
                        <h3 className="font-display text-sm font-bold text-[#171717]">
                          {t.detector.suspiciousPhrasesTitle}
                        </h3>
                        <div className="space-y-2.5">
                          {activeResult.suspiciousPhrases.map((item, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl bg-[#FFF7F3] border border-[#FAD4C7] p-3.5 space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <mark className="bg-[#D9F36A] text-[#171717] px-2 py-0.5 rounded font-mono text-xs font-semibold">
                                  &ldquo;{item.phrase}&rdquo;
                                </mark>
                                <span
                                  className={`text-xs font-bold uppercase ${
                                    item.severity === 'high'
                                      ? 'text-[#C62828]'
                                      : item.severity === 'medium'
                                        ? 'text-[#F15A38]'
                                        : 'text-[#57534E]'
                                  }`}
                                >
                                  {item.severity}
                                </span>
                              </div>
                              <p className="text-xs text-[#171717]">{item.reason}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Psychological Manipulation Visual Tags */}
                    <div className="space-y-3 pt-3 border-t border-[#EFECE4]">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-[#171717] flex items-center gap-2">
                          <Brain className="w-4 h-4 text-[#F15A38]" />
                          <span>{t.detector.manipulationSummaryTitle}</span>
                        </h3>
                        <button
                          type="button"
                          onClick={() => onNavigate('manipulation')}
                          className="text-xs font-bold text-[#F15A38] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>{t.nav.manipulation}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        {manipulationEntries.map((m) => (
                          <button
                            key={m.key}
                            type="button"
                            onClick={() => onNavigate('manipulation')}
                            className={`px-3 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                              m.data.detected && m.data.intensity >= 60
                                ? 'bg-[#D9F36A] border-[#BBD844] text-[#171717]'
                                : m.data.detected
                                  ? 'bg-[#FFF4ED] border-[#FAD4C7] text-[#171717]'
                                  : 'bg-[#F7F5EF] border-[#E5E0D5] text-[#737373]'
                            }`}
                          >
                            <span>{m.label}</span>
                            <span className="font-mono tabular-nums font-bold">
                              {m.data.intensity}%
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Consequences & Protective Actions */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-[#EFECE4]">
                      <div className="rounded-xl bg-[#F7F5EF] p-4 space-y-2">
                        <h3 className="font-display text-sm font-bold text-[#171717]">
                          {t.detector.consequencesTitle}
                        </h3>
                        <ul className="space-y-1.5 text-xs text-[#57534E] list-disc pl-4">
                          {activeResult.potentialConsequences.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-4 space-y-2">
                        <h3 className="font-display text-sm font-bold text-[#15803D]">
                          {t.detector.actionsTitle}
                        </h3>
                        <ul className="space-y-1.5 text-xs text-[#14532D] list-disc pl-4">
                          {activeResult.recommendedActions.map((a, idx) => (
                            <li key={idx}>{a}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Advisory Disclaimer */}
                    <div className="pt-3 border-t border-[#EFECE4] flex items-start gap-2 text-xs text-[#737373]">
                      <Info className="w-4 h-4 text-[#F15A38] shrink-0 mt-0.5" />
                      <span>{activeResult.disclaimer}</span>
                    </div>
                  </div>
                </div>
              );
            })()
          )}
        </div>
      </div>
    </div>
  );
};
