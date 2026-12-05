import React, { useRef, useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Search,
  LifeBuoy,
  Brain,
  CheckCircle2,
  Users,
  Link2,
  BookOpen,
  PhoneCall,
  ArrowRight,
  ChevronRight,
  Lightbulb,
  AlertTriangle,
  Upload,
  Sparkles,
} from 'lucide-react';
import type { AppSection, Language, ScamAnalysisResult } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { DAILY_CYBER_TIPS, SAMPLE_MESSAGE_PRESETS } from '../data/scamData';

interface DashboardViewProps {
  language: Language;
  scanHistory: ScamAnalysisResult[];
  onNavigate: (section: AppSection) => void;
  onSelectScan: (scan: ScamAnalysisResult) => void;
  onAnalysisComplete: (result: ScamAnalysisResult) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  language,
  scanHistory,
  onNavigate,
  onSelectScan,
  onAnalysisComplete,
}) => {
  const t = TRANSLATIONS[language];
  const [tipIndex, setTipIndex] = useState(0);
  const [quickText, setQuickText] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const inFlightRef = useRef(false);

  const totalScans = scanHistory.length;
  const highRiskCount = scanHistory.filter(
    (s) => s.riskLevel === 'HIGH' || s.riskLevel === 'CRITICAL'
  ).length;
  const liveCount = scanHistory.filter((s) => !s.isDemoSample).length;
  const demoCount = scanHistory.filter((s) => s.isDemoSample).length;

  const handleQuickAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current) return;
    setScanError(null);
    if (quickText.trim().length < 5) {
      setScanError(
        language === 'hi'
          ? 'कृपया जांचने के लिए कम से कम 5 अक्षरों का संदिग्ध संदेश लिखें।'
          : 'Please paste a suspicious message (at least 5 characters) to scan.'
      );
      return;
    }

    inFlightRef.current = true;
    setIsScanning(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 28000);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          content: quickText.trim(),
          inputType: 'whatsapp',
          language,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed.');
      }
      onAnalysisComplete(data as ScamAnalysisResult);
      onNavigate('detector');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setScanError(
          language === 'hi'
            ? 'जांच में अधिक समय लगा और अनुरोध समय-सीमा समाप्त हो गई। कृपया पुनः प्रयास करें।'
            : 'Analysis timed out. Please try again.'
        );
      } else {
        setScanError(
          err instanceof Error ? err.message : 'Unable to reach RAKSHA AI backend.'
        );
      }
    } finally {
      clearTimeout(timer);
      inFlightRef.current = false;
      setIsScanning(false);
    }
  };

  const moduleCards: Array<{
    id: AppSection;
    index: string;
    title: string;
    desc: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'detector',
      index: '01',
      title: t.nav.detector,
      desc:
        language === 'hi'
          ? 'SMS, व्हाट्सएप, ईमेल और स्क्रीनशॉट से धोखाधड़ी पहचानें'
          : 'Analyze SMS, WhatsApp, emails, call transcripts & screenshots',
      icon: <Search className="w-5 h-5 text-[#F15A38]" />,
    },
    {
      id: 'manipulation',
      index: '02',
      title: t.nav.manipulation,
      desc:
        language === 'hi'
          ? 'डर, जल्दबाज़ी, नकली अधिकारी, गोपनीयता व पैसों का दबाव देखें'
          : 'Inspect Fear, Urgency, Authority, Secrecy & Financial Pressure',
      icon: <Brain className="w-5 h-5 text-[#171717]" />,
    },
    {
      id: 'escape',
      index: '03',
      title: t.nav.escape,
      desc:
        language === 'hi'
          ? 'डराने वाले कॉल के समय 5 शांत कदमों से तुरंत बाहर निकलें'
          : 'Guided 5-stage emergency shield when pressured by callers',
      icon: <LifeBuoy className="w-5 h-5 text-[#C62828]" />,
    },
    {
      id: 'reality_check',
      index: '04',
      title: t.nav.realityCheck,
      desc:
        language === 'hi'
          ? 'पुलिस, बैंक या डिजिटल अरेस्ट के दावों की सच्चाई जांचें'
          : 'Verify police, bank block, or family emergency claims',
      icon: <CheckCircle2 className="w-5 h-5 text-[#15803D]" />,
    },
    {
      id: 'family_sos',
      index: '05',
      title: t.nav.familySos,
      desc:
        language === 'hi'
          ? 'भरोसेमंद परिजनों के लिए तुरंत अलर्ट संदेश तैयार करें'
          : 'Prepare & review emergency alerts for trusted contacts',
      icon: <Users className="w-5 h-5 text-[#171717]" />,
    },
    {
      id: 'url_checker',
      index: '06',
      title: t.nav.urlChecker,
      desc:
        language === 'hi'
          ? 'बिना खोले संदिग्ध वेबसाइट लिंक की जांच करें'
          : 'Inspect suspicious website links without ever visiting them',
      icon: <Link2 className="w-5 h-5 text-[#F15A38]" />,
    },
    {
      id: 'awareness',
      index: '07',
      title: t.nav.awareness,
      desc:
        language === 'hi'
          ? 'नए डिजिटल स्कैम सीखें और क्विज़ खेलकर जांचें'
          : 'Learn scam tactics with real Indian examples & quiz',
      icon: <BookOpen className="w-5 h-5 text-[#171717]" />,
    },
    {
      id: 'reporting',
      index: '08',
      title: t.nav.reporting,
      desc:
        language === 'hi'
          ? '1930 हेल्पलाइन व cybercrime.gov.in पर रिपोर्ट की सही गाइड'
          : '1930 helpline, cybercrime.gov.in & evidence checklist',
      icon: <PhoneCall className="w-5 h-5 text-[#C62828]" />,
    },
  ];

  const getRiskStyle = (level: ScamAnalysisResult['riskLevel']) => {
    switch (level) {
      case 'CRITICAL':
        return 'text-[#C62828]';
      case 'HIGH':
        return 'text-[#F15A38]';
      case 'MEDIUM':
        return 'text-[#B45309]';
      default:
        return 'text-[#15803D]';
    }
  };

  return (
    <div className="space-y-8">
      {/* Asymmetric Editorial Command Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Editorial Statement */}
        <div className="lg:col-span-6 cmd-card rounded-2xl p-6 sm:p-9 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs font-semibold tracking-wide text-[#F15A38]">
              {t.tagline}
            </div>
            <h1
              className="font-display font-extrabold text-[#171717] tracking-tight text-balance leading-[1.06]"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)' }}
            >
              {t.dashboard.welcomeTitle}
            </h1>
            <p className="text-[#57534E] text-base leading-relaxed max-w-xl">
              {t.dashboard.welcomeSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('escape')}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#C62828] hover:bg-[#A61B1B] text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <LifeBuoy className="w-4 h-4" />
              <span>{t.controls.emergencyEscape}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('detector')}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#EFECE4] hover:bg-[#E5E0D5] text-[#171717] font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-4 h-4 text-[#F15A38]" />
              <span>{t.controls.uploadScreenshot}</span>
            </button>
          </div>
        </div>

        {/* Right Interactive Quick Scam Input Workspace */}
        <form
          onSubmit={handleQuickAnalyze}
          className="lg:col-span-6 cmd-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                {language === 'hi'
                  ? 'संदिग्ध संदेश तुरंत जांचें'
                  : 'Instant Scam Check'}
              </h2>
              <span className="text-xs font-mono text-[#737373]">
                SMS · WhatsApp · Email · Call
              </span>
            </div>

            {/* Quick Sample Chips */}
            <div className="flex flex-wrap gap-2">
              {SAMPLE_MESSAGE_PRESETS.slice(0, 3).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setQuickText(preset.text);
                    setScanError(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#F7F5EF] hover:bg-[#D9F36A] border border-[#E5E0D5] text-xs font-medium text-[#171717] transition-colors cursor-pointer"
                >
                  {preset.label[language]}
                </button>
              ))}
            </div>

            <textarea
              rows={4}
              value={quickText}
              onChange={(e) => setQuickText(e.target.value)}
              placeholder={t.detector.messagePlaceholder}
              className="w-full rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-4 py-3 text-sm text-[#171717] placeholder:text-[#737373] focus:outline-none focus:border-[#F15A38] leading-relaxed"
            />

            {scanError && (
              <div
                role="alert"
                className="rounded-lg bg-[#FEF2F2] border border-[#FCA5A5] px-3 py-2 text-xs text-[#C62828] flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{scanError}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              disabled={isScanning}
              className="min-h-[48px] flex-1 px-6 py-3 rounded-xl bg-[#F15A38] hover:bg-[#DA4826] disabled:opacity-60 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isScanning ? t.controls.analyzing : t.controls.quickScan}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('url_checker')}
              className="min-h-[48px] px-4 py-3 rounded-xl border border-[#E5E0D5] hover:border-[#171717] text-xs font-semibold text-[#171717] inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>{t.nav.urlChecker}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Asymmetric Protection Metrics Row */}
      <section className="space-y-2">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Electric Lime Accent Card */}
          <div className="md:col-span-4 rounded-2xl bg-[#D9F36A] border border-[#C2DC54] p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className="text-xs font-semibold text-[#171717]">
                {t.dashboard.protectionStatus}
              </span>
              <ShieldCheck className="w-5 h-5 text-[#171717]" />
            </div>
            <div>
              <div className="text-4xl font-bold font-mono tabular-nums text-[#171717]">
                9 / 9
              </div>
              <p className="text-xs text-[#262626] mt-1">
                {language === 'hi'
                  ? 'AI स्कैन, बचाव मोड, लिंक जांच व SOS तैयार'
                  : 'AI Shield, Escape Mode, URL & SOS Ready'}
              </p>
            </div>
          </div>

          {/* Total Scans Card */}
          <div className="md:col-span-4 cmd-card rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className="text-xs font-semibold text-[#57534E]">
                {t.dashboard.totalScans}
              </span>
              <Search className="w-5 h-5 text-[#F15A38]" />
            </div>
            <div>
              <div className="text-4xl font-bold font-mono tabular-nums text-[#171717]">
                {totalScans}
              </div>
              <p className="text-xs text-[#57534E] mt-1">
                {liveCount} {t.dashboard.liveScanLabel} · {demoCount}{' '}
                {t.dashboard.sampleLabel}
              </p>
            </div>
          </div>

          {/* High-Risk Incidents Card */}
          <div className="md:col-span-4 cmd-card rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className="text-xs font-semibold text-[#57534E]">
                {t.dashboard.highRiskDetected}
              </span>
              <ShieldAlert className="w-5 h-5 text-[#C62828]" />
            </div>
            <div>
              <div className="text-4xl font-bold font-mono tabular-nums text-[#C62828]">
                {highRiskCount}
              </div>
              <p className="text-xs text-[#57534E] mt-1">
                {language === 'hi'
                  ? 'उच्च या गंभीर जोखिम (HIGH / CRITICAL)'
                  : 'Flagged HIGH or CRITICAL risk'}
              </p>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#737373] px-1">{t.dashboard.demoDataNote}</p>
      </section>

      {/* Recent Activity + Daily Cybersecurity Tip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 cmd-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-bold text-[#171717]">
              {t.dashboard.recentScansTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('detector')}
              className="text-xs font-semibold text-[#F15A38] hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>{t.controls.quickScan}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {scanHistory.length === 0 ? (
            <div className="py-8 text-center text-sm text-[#57534E]">
              {t.dashboard.emptyHistory}
            </div>
          ) : (
            <div className="divide-y divide-[#EFECE4]">
              {scanHistory.slice(0, 5).map((scan) => (
                <button
                  key={scan.id}
                  type="button"
                  onClick={() => {
                    onSelectScan(scan);
                    onNavigate('detector');
                  }}
                  className="w-full py-3.5 px-3 -mx-3 rounded-xl hover:bg-[#F7F5EF] transition-colors flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#737373]">
                      <span className="font-semibold text-[#171717] truncate">
                        {scan.scamCategory}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="uppercase">
                        {scan.inputType.replace('_', ' ')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {scan.isDemoSample
                          ? t.dashboard.sampleLabel
                          : t.dashboard.liveScanLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] truncate max-w-xl">
                      {scan.extractedText}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="font-mono tabular-nums text-sm font-bold text-[#171717]">
                        {scan.riskScore}/100
                      </div>
                      <div
                        className={`text-xs font-bold inline-flex items-center gap-1 ${getRiskStyle(
                          scan.riskLevel
                        )}`}
                      >
                        {(scan.riskLevel === 'HIGH' ||
                          scan.riskLevel === 'CRITICAL') && (
                          <AlertTriangle className="w-3 h-3" />
                        )}
                        <span>{scan.riskLevel}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#737373]" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Editorial Daily Tip */}
        <section className="lg:col-span-5 rounded-2xl bg-[#EFECE4] border border-[#E5E0D5] p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#171717]">
                <Lightbulb className="w-4 h-4 text-[#F15A38] shrink-0" />
                <h2 className="font-display text-sm font-bold">
                  {t.dashboard.dailyTipTitle}
                </h2>
              </div>
              <span className="text-xs font-mono tabular-nums text-[#57534E]">
                0{tipIndex + 1} / 0{DAILY_CYBER_TIPS.length}
              </span>
            </div>
            <p className="text-[#171717] text-base font-medium leading-relaxed">
              {DAILY_CYBER_TIPS[tipIndex][language]}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-[#DCD6C8]">
            <button
              type="button"
              onClick={() =>
                setTipIndex((prev) => (prev + 1) % DAILY_CYBER_TIPS.length)
              }
              className="text-xs font-bold text-[#F15A38] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>
                {language === 'hi' ? 'अगली सुरक्षा सलाह' : 'Next Safety Tip'}
              </span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('awareness')}
              className="text-xs font-semibold text-[#57534E] hover:text-[#171717] cursor-pointer"
            >
              {t.nav.awareness}
            </button>
          </div>
        </section>
      </div>

      {/* Protection Command Modules Grid */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-[#171717]">
          {t.dashboard.moduleDirectoryTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {moduleCards.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigate(mod.id)}
              className="cmd-card-interactive rounded-2xl p-5 text-left cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] flex items-center justify-center">
                  {mod.icon}
                </div>
                <span className="text-xs font-mono tabular-nums text-[#737373]">
                  {mod.index}
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-base font-bold text-[#171717]">
                  {mod.title}
                </h3>
                <p className="text-xs text-[#57534E] leading-relaxed">{mod.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
