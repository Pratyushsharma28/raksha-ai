import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LayoutDashboard,
  Search,
  Brain,
  LifeBuoy,
  CheckCircle2,
  Users,
  Link2,
  BookOpen,
  PhoneCall,
  Menu,
  X,
  Accessibility,
  Globe,
} from 'lucide-react';
import type {
  AppSection,
  Language,
  ScamAnalysisResult,
  SosLogEntry,
  TrustedContact,
} from './types';
import { TRANSLATIONS } from './data/translations';
import { DEFAULT_TRUSTED_CONTACTS, INITIAL_DEMO_SCANS } from './data/scamData';
import { RakshaLogo } from './components/RakshaLogo';
import { DashboardView } from './components/DashboardView';
import { ScamDetectorView } from './components/ScamDetectorView';
import { ManipulationEngineView } from './components/ManipulationEngineView';
import { EscapeModeView } from './components/EscapeModeView';
import { RealityCheckView } from './components/RealityCheckView';
import { FamilySosView } from './components/FamilySosView';
import { UrlCheckerView } from './components/UrlCheckerView';
import { AwarenessView } from './components/AwarenessView';
import { ReportingView } from './components/ReportingView';
import { ElderlyHomeView } from './components/ElderlyHomeView';

const STORAGE_CONTACTS_KEY = 'raksha_trusted_contacts_v1';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [elderlyMode, setElderlyMode] = useState(false);
  const [section, setSection] = useState<AppSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [scanHistory, setScanHistory] = useState<ScamAnalysisResult[]>(INITIAL_DEMO_SCANS);
  const [activeScan, setActiveScan] = useState<ScamAnalysisResult | null>(
    INITIAL_DEMO_SCANS[0]
  );

  const [trustedContacts, setTrustedContacts] = useState<TrustedContact[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CONTACTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_TRUSTED_CONTACTS;
  });

  const [sosLogs, setSosLogs] = useState<SosLogEntry[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONTACTS_KEY, JSON.stringify(trustedContacts));
    } catch {
      // ignore storage errors
    }
  }, [trustedContacts]);

  const t = TRANSLATIONS[language];

  const navItems: Array<{
    id: AppSection;
    label: string;
    icon: React.ReactNode;
    isEmergency?: boolean;
  }> = [
    {
      id: 'dashboard',
      label: t.nav.dashboard,
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'detector',
      label: t.nav.detector,
      icon: <Search className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'manipulation',
      label: t.nav.manipulation,
      icon: <Brain className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'escape',
      label: t.nav.escape,
      icon: <LifeBuoy className="w-4 h-4 shrink-0" />,
      isEmergency: true,
    },
    {
      id: 'reality_check',
      label: t.nav.realityCheck,
      icon: <CheckCircle2 className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'family_sos',
      label: t.nav.familySos,
      icon: <Users className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'url_checker',
      label: t.nav.urlChecker,
      icon: <Link2 className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'awareness',
      label: t.nav.awareness,
      icon: <BookOpen className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'reporting',
      label: t.nav.reporting,
      icon: <PhoneCall className="w-4 h-4 shrink-0" />,
    },
  ];

  const currentNavLabel =
    navItems.find((item) => item.id === section)?.label ?? t.nav.dashboard;

  const handleNavigate = (next: AppSection) => {
    setSection(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalysisComplete = (result: ScamAnalysisResult) => {
    setActiveScan(result);
    setScanHistory((prev) => [result, ...prev]);
  };

  return (
    <div
      className={`min-h-screen bg-[#F7F5EF] text-[#171717] flex ${
        elderlyMode ? 'elderly-mode' : ''
      }`}
    >
      {/* Desktop Command Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-[#E5E0D5] z-30">
        <div className="px-5 py-5 border-b border-[#EFECE4] flex items-center gap-3">
          <RakshaLogo size={34} />
          <button
            type="button"
            onClick={() => handleNavigate('dashboard')}
            className="text-left font-display font-extrabold text-lg tracking-tight text-[#171717] whitespace-nowrap cursor-pointer"
          >
            {t.brandName}
          </button>
        </div>

        <nav
          aria-label="Primary Sidebar Navigation"
          className="flex-1 px-3 py-4 space-y-1 overflow-y-auto"
        >
          {navItems.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full min-h-[42px] px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? item.isEmergency
                      ? 'bg-[#C62828] text-white'
                      : 'bg-[#171717] text-white'
                    : item.isEmergency
                      ? 'text-[#C62828] hover:bg-[#FEF2F2]'
                      : 'text-[#57534E] hover:text-[#171717] hover:bg-[#F7F5EF]'
                }`}
              >
                <span className={active && !item.isEmergency ? 'text-[#D9F36A]' : ''}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Controls: Language & Elderly Mode */}
        <div className="p-4 border-t border-[#EFECE4] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#57534E] inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>{t.controls.languageLabel}</span>
            </span>
            <div className="inline-flex rounded-lg bg-[#F7F5EF] border border-[#E5E0D5] p-0.5">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#171717] text-white'
                    : 'text-[#57534E] hover:text-[#171717]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer ${
                  language === 'hi'
                    ? 'bg-[#171717] text-white'
                    : 'text-[#57534E] hover:text-[#171717]'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const next = !elderlyMode;
              setElderlyMode(next);
              if (next) setSection('dashboard');
            }}
            className={`w-full min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              elderlyMode
                ? 'bg-[#D9F36A] text-[#171717] border-[#171717]'
                : 'bg-[#F7F5EF] hover:bg-[#EFECE4] text-[#171717] border-[#E5E0D5]'
            }`}
          >
            <Accessibility className="w-4 h-4 shrink-0" />
            <span>
              {elderlyMode ? t.controls.elderlyModeOn : t.controls.elderlyModeOff}
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Full Menu Sheet */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#171717]/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-76 max-w-[85vw] bg-white border-r border-[#E5E0D5] h-full flex flex-col z-10">
            <div className="px-5 py-4 border-b border-[#EFECE4] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <RakshaLogo size={30} />
                <span className="font-display font-extrabold text-base text-[#171717]">
                  {t.brandName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-[#57534E] hover:text-[#171717]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 cursor-pointer ${
                    section === item.id
                      ? 'bg-[#171717] text-white'
                      : 'text-[#57534E] hover:bg-[#F7F5EF] hover:text-[#171717]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-[#EFECE4] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#57534E]">
                  {t.controls.languageLabel}
                </span>
                <div className="inline-flex rounded-lg bg-[#F7F5EF] border border-[#E5E0D5] p-0.5">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded-md text-xs font-bold ${
                      language === 'en' ? 'bg-[#171717] text-white' : 'text-[#57534E]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('hi')}
                    className={`px-3 py-1 rounded-md text-xs font-bold ${
                      language === 'hi' ? 'bg-[#171717] text-white' : 'text-[#57534E]'
                    }`}
                  >
                    हिन्दी
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !elderlyMode;
                  setElderlyMode(next);
                  if (next) setSection('dashboard');
                  setMobileMenuOpen(false);
                }}
                className={`w-full min-h-[44px] px-3 py-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 ${
                  elderlyMode
                    ? 'bg-[#D9F36A] text-[#171717] border-[#171717]'
                    : 'bg-[#F7F5EF] text-[#171717] border-[#E5E0D5]'
                }`}
              >
                <Accessibility className="w-4 h-4" />
                <span>
                  {elderlyMode
                    ? t.controls.elderlyModeOn
                    : t.controls.elderlyModeOff}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0 pb-16 lg:pb-0">
        {/* Clean Single-Row Top Header */}
        <header className="sticky top-0 z-20 bg-[#F7F5EF]/90 backdrop-blur-md border-b border-[#E5E0D5] px-4 sm:px-8 h-13 sm:h-15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#171717] hover:bg-[#EFECE4] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="lg:hidden font-display font-extrabold text-[#171717] whitespace-nowrap">
                {t.brandName}
              </span>
              <span className="lg:hidden text-[#A8A29E]" aria-hidden="true">
                /
              </span>
              <span className="text-[#171717] font-semibold truncate">
                {elderlyMode && section === 'dashboard'
                  ? t.elderly.bannerTitle
                  : currentNavLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {elderlyMode && section !== 'dashboard' && (
              <button
                type="button"
                onClick={() => handleNavigate('dashboard')}
                className="px-3.5 py-2 rounded-xl bg-[#D9F36A] border border-[#171717] text-[#171717] text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                {language === 'hi' ? 'मुख्य स्क्रीन' : 'Elderly Home'}
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNavigate('escape')}
              className="px-4 py-2 rounded-xl bg-[#C62828] hover:bg-[#A61B1B] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <LifeBuoy className="w-3.5 h-3.5" />
              <span>{t.controls.emergencyEscape}</span>
            </button>
          </div>
        </header>

        {/* Elderly Mode Persistent Notice */}
        {elderlyMode && (
          <div className="bg-[#D9F36A] border-b border-[#C2DC54] px-4 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[#171717]">
            <span>
              {t.elderly.bannerTitle} · {t.elderly.bannerBody}
            </span>
            <button
              type="button"
              onClick={() => setElderlyMode(false)}
              className="underline font-bold cursor-pointer"
            >
              {t.elderly.exitButton}
            </button>
          </div>
        )}

        {/* Animated Viewport Workspace */}
        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 max-w-[1320px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${section}-${elderlyMode ? 'elderly' : 'standard'}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {section === 'dashboard' &&
                (elderlyMode ? (
                  <ElderlyHomeView
                    language={language}
                    onNavigate={handleNavigate}
                    onExitElderlyMode={() => setElderlyMode(false)}
                  />
                ) : (
                  <DashboardView
                    language={language}
                    scanHistory={scanHistory}
                    onNavigate={handleNavigate}
                    onSelectScan={(scan) => setActiveScan(scan)}
                    onAnalysisComplete={handleAnalysisComplete}
                  />
                ))}

              {section === 'detector' && (
                <ScamDetectorView
                  language={language}
                  activeResult={activeScan}
                  onAnalysisComplete={handleAnalysisComplete}
                  onNavigate={handleNavigate}
                />
              )}

              {section === 'manipulation' && (
                <ManipulationEngineView
                  language={language}
                  activeResult={activeScan}
                  scanHistory={scanHistory}
                  onSelectScan={(scan) => setActiveScan(scan)}
                  onNavigate={handleNavigate}
                />
              )}

              {section === 'escape' && (
                <EscapeModeView language={language} onNavigate={handleNavigate} />
              )}

              {section === 'reality_check' && (
                <RealityCheckView language={language} onNavigate={handleNavigate} />
              )}

              {section === 'family_sos' && (
                <FamilySosView
                  language={language}
                  contacts={trustedContacts}
                  onSaveContacts={setTrustedContacts}
                  sosLogs={sosLogs}
                  onLogSos={(entry) => setSosLogs((prev) => [entry, ...prev])}
                />
              )}

              {section === 'url_checker' && <UrlCheckerView language={language} />}

              {section === 'awareness' && <AwarenessView language={language} />}

              {section === 'reporting' && <ReportingView language={language} />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#E5E0D5] px-4 sm:px-8 py-4 text-xs text-[#737373] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>
            {t.brandName} · {t.tagline}
          </span>
          <span>
            {language === 'hi'
              ? 'रक्षा AI एक स्वतंत्र सुरक्षा उपकरण है, कोई सरकारी या बैंक सेवा नहीं।'
              : 'RAKSHA AI is an independent advisory shield, not a government or banking authority.'}
          </span>
        </footer>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (56px height, <15% cap with 52px header) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#E5E0D5] grid grid-cols-5 items-center"
      >
        <button
          type="button"
          onClick={() => handleNavigate('dashboard')}
          className={`h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold cursor-pointer ${
            section === 'dashboard' ? 'text-[#F15A38]' : 'text-[#57534E]'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          <span className="truncate max-w-[64px]">{t.nav.dashboard}</span>
        </button>

        <button
          type="button"
          onClick={() => handleNavigate('detector')}
          className={`h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold cursor-pointer ${
            section === 'detector' ? 'text-[#F15A38]' : 'text-[#57534E]'
          }`}
        >
          <Search className="w-4 h-4" />
          <span className="truncate max-w-[64px]">
            {language === 'hi' ? 'जांच' : 'Scan'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleNavigate('escape')}
          className={`h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold cursor-pointer ${
            section === 'escape' ? 'text-[#C62828]' : 'text-[#C62828]/80'
          }`}
        >
          <LifeBuoy className="w-4 h-4" />
          <span className="truncate max-w-[64px]">
            {language === 'hi' ? 'बचाव' : 'Escape'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleNavigate('family_sos')}
          className={`h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold cursor-pointer ${
            section === 'family_sos' ? 'text-[#F15A38]' : 'text-[#57534E]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span className="truncate max-w-[64px]">SOS</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-[#57534E] cursor-pointer"
        >
          <Menu className="w-4 h-4" />
          <span>{language === 'hi' ? 'मेनू' : 'More'}</span>
        </button>
      </nav>
    </div>
  );
}
