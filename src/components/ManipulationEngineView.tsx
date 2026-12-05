import React from 'react';
import {
  Brain,
  AlertTriangle,
  Clock,
  ShieldAlert,
  EyeOff,
  Wallet,
  Info,
  Search,
  LifeBuoy,
} from 'lucide-react';
import type { AppSection, Language, ScamAnalysisResult } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface ManipulationEngineViewProps {
  language: Language;
  activeResult: ScamAnalysisResult | null;
  scanHistory: ScamAnalysisResult[];
  onSelectScan: (scan: ScamAnalysisResult) => void;
  onNavigate: (section: AppSection) => void;
}

export const ManipulationEngineView: React.FC<ManipulationEngineViewProps> = ({
  language,
  activeResult,
  scanHistory,
  onSelectScan,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];

  const cards = activeResult
    ? [
        {
          key: 'fear',
          title: t.manipulation.techniques.fear.title,
          desc: t.manipulation.techniques.fear.desc,
          icon: <AlertTriangle className="w-5 h-5 text-[#C62828]" />,
          data: activeResult.manipulationTechniques.fear,
        },
        {
          key: 'urgency',
          title: t.manipulation.techniques.urgency.title,
          desc: t.manipulation.techniques.urgency.desc,
          icon: <Clock className="w-5 h-5 text-[#F15A38]" />,
          data: activeResult.manipulationTechniques.urgency,
        },
        {
          key: 'authority',
          title: t.manipulation.techniques.authority.title,
          desc: t.manipulation.techniques.authority.desc,
          icon: <ShieldAlert className="w-5 h-5 text-[#171717]" />,
          data: activeResult.manipulationTechniques.authority,
        },
        {
          key: 'secrecy',
          title: t.manipulation.techniques.secrecy.title,
          desc: t.manipulation.techniques.secrecy.desc,
          icon: <EyeOff className="w-5 h-5 text-[#F15A38]" />,
          data: activeResult.manipulationTechniques.secrecy,
        },
        {
          key: 'financialPressure',
          title: t.manipulation.techniques.financialPressure.title,
          desc: t.manipulation.techniques.financialPressure.desc,
          icon: <Wallet className="w-5 h-5 text-[#C62828]" />,
          data: activeResult.manipulationTechniques.financialPressure,
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] flex items-center gap-2.5">
            <Brain className="w-6 h-6 text-[#F15A38]" />
            <span>{t.manipulation.title}</span>
          </h1>
          <p className="text-sm text-[#57534E] max-w-3xl">{t.manipulation.subtitle}</p>
        </div>

        {scanHistory.length > 0 && (
          <div className="shrink-0">
            <select
              aria-label="Select scan to inspect"
              value={activeResult?.id ?? ''}
              onChange={(e) => {
                const found = scanHistory.find((s) => s.id === e.target.value);
                if (found) onSelectScan(found);
              }}
              className="rounded-xl bg-white border border-[#E5E0D5] px-3.5 py-2.5 text-xs font-semibold text-[#171717] focus:outline-none focus:border-[#F15A38]"
            >
              {scanHistory.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.scamCategory} ({s.riskScore}/100)
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {!activeResult ? (
        <div className="cmd-card rounded-2xl p-10 text-center space-y-4">
          <p className="text-sm text-[#57534E] max-w-lg mx-auto">
            {t.manipulation.noAnalysisYet}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('detector')}
            className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F15A38] hover:bg-[#DA4826] text-white text-sm font-bold cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>{t.controls.quickScan}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Overall Assessment Banner with Electric Lime highlight */}
          <div className="rounded-2xl bg-[#D9F36A] border border-[#C2DC54] p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#171717]">
                <span>{t.manipulation.assessmentTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{activeResult.scamCategory}</span>
              </div>
              <p className="text-base sm:text-lg font-bold text-[#171717] leading-snug">
                {activeResult.overallManipulationAssessment}
              </p>
              <p className="text-xs text-[#262626] flex items-center gap-1.5">
                <Info className="w-4 h-4 shrink-0" />
                <span>{t.manipulation.disclaimer}</span>
              </p>
            </div>
            {activeResult.shouldOfferEscapeMode && (
              <button
                type="button"
                onClick={() => onNavigate('escape')}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-[#C62828] hover:bg-[#A61B1B] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
              >
                <LifeBuoy className="w-4 h-4" />
                <span>{t.controls.activateEscapeMode}</span>
              </button>
            )}
          </div>

          {/* 5 Individual Manipulation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {cards.map((card) => (
              <section
                key={card.key}
                className={`cmd-card rounded-2xl p-6 flex flex-col justify-between gap-4 border ${
                  card.data.detected ? 'border-[#F15A38]/60' : 'border-[#E5E0D5]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#F7F5EF] border border-[#E5E0D5]">
                        {card.icon}
                      </div>
                      <div>
                        <h2 className="font-display text-base font-bold text-[#171717]">
                          {card.title}
                        </h2>
                        <p className="text-xs font-medium text-[#57534E]">
                          {card.data.detected
                            ? language === 'hi'
                              ? 'संकेत मिले'
                              : 'Detected'
                            : language === 'hi'
                              ? 'न्यूनतम / नहीं मिला'
                              : 'Not prominent'}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono tabular-nums text-xl font-bold text-[#171717]">
                      {card.data.intensity}%
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#EFECE4] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        card.data.intensity >= 70
                          ? 'bg-[#C62828]'
                          : card.data.intensity >= 40
                            ? 'bg-[#F15A38]'
                            : 'bg-[#A8A29E]'
                      }`}
                      style={{ width: `${card.data.intensity}%` }}
                    />
                  </div>

                  <p className="text-xs text-[#57534E]">{card.desc}</p>

                  <p className="text-xs sm:text-sm text-[#171717] leading-relaxed font-medium">
                    {card.data.explanation}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFECE4] space-y-1.5">
                  <div className="text-xs font-semibold text-[#57534E]">
                    {t.manipulation.evidenceLabel}
                  </div>
                  {card.data.evidence.length > 0 ? (
                    <ul className="space-y-1.5 text-xs font-mono text-[#171717]">
                      {card.data.evidence.map((ev, i) => (
                        <li
                          key={i}
                          className="bg-[#FFF4ED] border border-[#FAD4C7] rounded-lg px-2.5 py-1.5"
                        >
                          &ldquo;{ev}&rdquo;
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#737373]">
                      {language === 'hi'
                        ? 'कोई प्रत्यक्ष वाक्य नहीं मिला।'
                        : 'No direct phrase quoted.'}
                    </p>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
