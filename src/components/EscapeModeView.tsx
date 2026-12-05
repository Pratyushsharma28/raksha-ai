import React, { useEffect, useState } from 'react';
import {
  Hand,
  Wind,
  PhoneOff,
  ShieldCheck,
  Users,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  AlertOctagon,
} from 'lucide-react';
import type { AppSection, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface EscapeModeViewProps {
  language: Language;
  onNavigate: (section: AppSection) => void;
}

export const EscapeModeView: React.FC<EscapeModeViewProps> = ({
  language,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  const stages = t.escape.stages;
  const stage = stages[currentStep];

  useEffect(() => {
    if (stage.key !== 'breathe') return;
    const phases: Array<'inhale' | 'hold' | 'exhale'> = ['inhale', 'hold', 'exhale'];
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % phases.length;
      setBreathPhase(phases[idx]);
    }, 3500);
    return () => clearInterval(interval);
  }, [stage.key]);

  const stageIcons: Record<string, React.ReactNode> = {
    stop: <Hand className="w-8 h-8 text-[#C62828]" />,
    breathe: <Wind className="w-8 h-8 text-[#F15A38]" />,
    disconnect: <PhoneOff className="w-8 h-8 text-[#C62828]" />,
    verify: <ShieldCheck className="w-8 h-8 text-[#15803D]" />,
    alert: <Users className="w-8 h-8 text-[#171717]" />,
  };

  const markDoneAndNext = () => {
    setCompletedSteps((prev) =>
      prev.includes(currentStep) ? prev : [...prev, currentStep]
    );
    if (currentStep < stages.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const breathLabel =
    breathPhase === 'inhale'
      ? language === 'hi'
        ? 'धीरे से सांस अंदर लें (4 सेकंड)...'
        : 'Breathe in slowly (4 seconds)...'
      : breathPhase === 'hold'
        ? language === 'hi'
          ? 'आराम से रोकें...'
          : 'Pause gently...'
        : language === 'hi'
          ? 'धीरे-धीरे सांस छोड़ें...'
          : 'Exhale slowly...';

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* High-Visibility Emergency Header */}
      <section className="rounded-2xl bg-[#C62828] text-white p-6 sm:p-8 space-y-4 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AlertOctagon className="w-7 h-7 text-[#D9F36A] shrink-0" />
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t.escape.title}
            </h1>
          </div>
          <span className="font-mono tabular-nums text-sm font-bold bg-[#171717] text-[#D9F36A] px-3 py-1.5 rounded-lg">
            {t.escape.stepOf} {currentStep + 1} / {stages.length}
          </span>
        </div>
        <p className="text-lg font-semibold text-white">{t.escape.subtitle}</p>
        <div className="rounded-xl bg-white/10 border border-white/25 p-4 text-sm sm:text-base text-white leading-relaxed">
          {t.escape.reassurance}
        </div>
      </section>

      {/* 5-Stage High-Contrast Stepper */}
      <nav
        aria-label="Escape Mode Stages"
        className="grid grid-cols-5 gap-2 sm:gap-3"
      >
        {stages.map((s, idx) => {
          const isActive = idx === currentStep;
          const isCompleted = completedSteps.includes(idx);
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => setCurrentStep(idx)}
              className={`min-h-[64px] p-3 rounded-xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                isActive
                  ? 'bg-[#F15A38] border-[#171717] text-white shadow-md'
                  : isCompleted
                    ? 'bg-[#D9F36A] border-[#171717] text-[#171717]'
                    : 'bg-white border-[#E5E0D5] text-[#57534E] hover:border-[#171717] hover:text-[#171717]'
              }`}
            >
              <span className="font-mono tabular-nums text-xs font-extrabold">
                0{idx + 1}
              </span>
              <span className="text-xs sm:text-sm font-bold truncate max-w-full">
                {s.name}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Active Emergency Stage Card */}
      <section className="cmd-card rounded-2xl border-2 border-[#171717] p-6 sm:p-9 space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-4 rounded-2xl bg-[#FFF4ED] border border-[#FAD4C7] shrink-0">
            {stageIcons[stage.key]}
          </div>
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F15A38]">
              {stage.name}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171717] text-balance leading-tight">
              {stage.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#404040] leading-relaxed">
              {stage.instruction}
            </p>
          </div>
        </div>

        {/* Calm Breathing Visual Cue */}
        {stage.key === 'breathe' && (
          <div className="rounded-2xl bg-[#FFF4ED] border border-[#F15A38]/40 p-5 flex items-center gap-5">
            <div
              className={`w-14 h-14 rounded-full bg-[#F15A38]/25 border-2 border-[#F15A38] transition-transform duration-1000 shrink-0 ${
                breathPhase === 'inhale'
                  ? 'scale-110'
                  : breathPhase === 'hold'
                    ? 'scale-105'
                    : 'scale-90'
              }`}
            />
            <p className="text-lg font-bold text-[#171717]">{breathLabel}</p>
          </div>
        )}

        {/* Extra-Readable Action Checklist */}
        <ul className="space-y-3">
          {stage.checklist.map((item, idx) => (
            <li
              key={idx}
              className="rounded-xl bg-[#F7F5EF] border border-[#E5E0D5] px-4 py-4 flex items-start gap-3 text-base font-medium text-[#171717]"
            >
              <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Large Stress-Safe Navigation Buttons */}
        <div className="pt-4 border-t border-[#EFECE4] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentStep === 0}
            onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
            className="min-h-[54px] px-6 py-3.5 rounded-xl bg-[#EFECE4] hover:bg-[#E5E0D5] disabled:opacity-40 text-base font-bold text-[#171717] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{t.escape.prevStep}</span>
          </button>

          {currentStep < stages.length - 1 ? (
            <button
              type="button"
              onClick={markDoneAndNext}
              className="min-h-[54px] px-7 py-3.5 rounded-xl bg-[#F15A38] hover:bg-[#DA4826] text-white text-base font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.escape.nextStep}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('family_sos')}
              className="min-h-[54px] px-7 py-3.5 rounded-xl bg-[#D9F36A] hover:bg-[#CBE855] text-[#171717] border-2 border-[#171717] text-base font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Users className="w-5 h-5" />
              <span>{t.escape.goToSos}</span>
            </button>
          )}
        </div>
      </section>

      {/* Direct Bridge to Family SOS & 1930 */}
      <section className="rounded-2xl bg-[#171717] text-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-bold text-[#D9F36A]">
            {t.escape.completedTitle}
          </h3>
          <p className="text-sm text-neutral-300 leading-relaxed">
            {t.escape.completedBody}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('family_sos')}
            className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#F15A38] hover:bg-[#DA4826] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Users className="w-4 h-4" />
            <span>{t.escape.goToSos}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reporting')}
            className="min-h-[46px] px-4 py-2.5 rounded-xl bg-white text-[#171717] hover:bg-[#F7F5EF] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <PhoneCall className="w-4 h-4 text-[#C62828]" />
            <span>{t.escape.goToReporting}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
