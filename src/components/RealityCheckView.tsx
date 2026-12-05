import React, { useState } from 'react';
import { Info, ShieldAlert, LifeBuoy, ChevronRight } from 'lucide-react';
import type { AppSection, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { REALITY_CHECK_SCENARIOS } from '../data/scamData';

interface RealityCheckViewProps {
  language: Language;
  onNavigate: (section: AppSection) => void;
}

export const RealityCheckView: React.FC<RealityCheckViewProps> = ({
  language,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const [selectedId, setSelectedId] = useState(REALITY_CHECK_SCENARIOS[0].id);

  const selectedScenario =
    REALITY_CHECK_SCENARIOS.find((s) => s.id === selectedId) ??
    REALITY_CHECK_SCENARIOS[0];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
          {t.realityCheck.title}
        </h1>
        <p className="text-sm text-[#57534E] max-w-3xl">{t.realityCheck.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Claim Selector */}
        <section className="lg:col-span-5 cmd-card rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-sm font-bold text-[#171717]">
            {t.realityCheck.selectPrompt}
          </h2>
          <div className="space-y-2">
            {REALITY_CHECK_SCENARIOS.map((scenario) => {
              const active = scenario.id === selectedId;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => setSelectedId(scenario.id)}
                  className={`w-full min-h-[52px] p-3.5 rounded-xl border text-left transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    active
                      ? 'bg-[#171717] border-[#171717] text-white'
                      : 'bg-[#F7F5EF] border-[#E5E0D5] text-[#171717] hover:border-[#F15A38]'
                  }`}
                >
                  <span className="text-sm font-semibold leading-snug">
                    {scenario.claim[language]}
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#D9F36A]' : 'text-[#737373]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Verification Steps Output */}
        <section className="lg:col-span-7 cmd-card rounded-2xl p-6 sm:p-7 space-y-6">
          <div className="rounded-xl bg-[#D9F36A] border border-[#C2DC54] p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#171717] text-xs font-bold">
              <ShieldAlert className="w-4 h-4" />
              <span>{t.realityCheck.rememberTitle}</span>
            </div>
            <p className="font-display text-lg font-bold text-[#171717] leading-snug">
              {selectedScenario.keyFact[language]}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-sm font-bold text-[#171717]">
              {t.realityCheck.stepsTitle}
            </h2>
            <ol className="space-y-3">
              {selectedScenario.steps[language].map((step, idx) => (
                <li
                  key={idx}
                  className="rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] p-4 flex items-start gap-3 text-sm font-medium text-[#171717]"
                >
                  <span className="font-mono tabular-nums text-xs font-bold text-[#F15A38] mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="pt-3 border-t border-[#EFECE4] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-[#57534E] flex items-start gap-2">
              <Info className="w-4 h-4 text-[#F15A38] shrink-0 mt-0.5" />
              <span>{t.realityCheck.honestyNote}</span>
            </p>
            <button
              type="button"
              onClick={() => onNavigate('escape')}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#C62828] hover:bg-[#A61B1B] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <LifeBuoy className="w-4 h-4" />
              <span>{t.controls.emergencyEscape}</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
