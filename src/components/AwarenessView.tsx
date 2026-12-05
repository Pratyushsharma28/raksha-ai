import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
} from 'lucide-react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AWARENESS_LESSONS, AWARENESS_QUIZ } from '../data/scamData';

interface AwarenessViewProps {
  language: Language;
}

export const AwarenessView: React.FC<AwarenessViewProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<'guides' | 'quiz'>('guides');

  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = AWARENESS_QUIZ[quizIdx];
  const progressPercent = quizFinished
    ? 100
    : Math.round(((quizIdx + (selectedOptIdx !== null ? 1 : 0)) / AWARENESS_QUIZ.length) * 100);

  const handleSelectOption = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    if (currentQuestion.options[idx].isCorrect) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIdx < AWARENESS_QUIZ.length - 1) {
      setQuizIdx((i) => i + 1);
      setSelectedOptIdx(null);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIdx(0);
    setSelectedOptIdx(null);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-[#F15A38]" />
            <span>{t.awareness.title}</span>
          </h1>
          <p className="text-sm text-[#57534E] max-w-3xl">{t.awareness.subtitle}</p>
        </div>

        {/* Interactive Tab Selector */}
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFECE4] border border-[#E5E0D5] shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('guides')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'guides'
                ? 'bg-[#171717] text-white'
                : 'text-[#57534E] hover:text-[#171717]'
            }`}
          >
            {t.awareness.modulesTab}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'quiz'
                ? 'bg-[#F15A38] text-white'
                : 'text-[#57534E] hover:text-[#171717]'
            }`}
          >
            {t.awareness.quizTab}
          </button>
        </div>
      </div>

      {activeTab === 'guides' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {AWARENESS_LESSONS.map((lesson, idx) => (
            <article
              key={lesson.id}
              className="cmd-card-interactive rounded-2xl p-6 sm:p-7 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#F15A38]">
                    {lesson.tag[language]}
                  </span>
                  <span className="font-mono tabular-nums text-[#737373]">
                    0{idx + 1}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#171717]">
                  {lesson.title[language]}
                </h2>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {lesson.summary[language]}
                </p>

                <div className="space-y-1.5 pt-1">
                  <div className="text-xs font-bold text-[#171717]">
                    {language === 'hi' ? 'मुख्य चेतावनी संकेत:' : 'Common Red Flags:'}
                  </div>
                  <ul className="space-y-1 text-xs text-[#57534E] list-disc pl-4">
                    {lesson.redFlags[language].map((rf, i) => (
                      <li key={i}>{rf}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#FFF4ED] border border-[#FAD4C7] p-3.5 text-xs font-mono text-[#171717] leading-relaxed">
                  {lesson.realExample[language]}
                </div>
              </div>

              <div className="pt-3 border-t border-[#EFECE4] flex items-start gap-2 text-xs text-[#15803D] font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{lesson.protectionRule[language]}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="cmd-card rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
          {/* Learning Progress Indicator */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#57534E]">
              <span>{t.awareness.quizTitle}</span>
              <span className="font-mono tabular-nums text-[#171717]">
                {progressPercent}% {language === 'hi' ? 'पूर्ण' : 'Complete'}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#EFECE4] overflow-hidden">
              <div
                className="h-full bg-[#F15A38] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {quizFinished ? (
            <div className="text-center space-y-5 py-4">
              <div className="inline-block px-4 py-1.5 rounded-lg bg-[#D9F36A] text-xs font-bold text-[#171717]">
                {t.awareness.quizScoreLabel}
              </div>
              <div className="text-5xl font-bold font-mono tabular-nums text-[#171717]">
                {score} / {AWARENESS_QUIZ.length}
              </div>
              <p className="text-sm text-[#57534E] max-w-md mx-auto leading-relaxed">
                {score === AWARENESS_QUIZ.length
                  ? language === 'hi'
                    ? 'शाबाश! आप मुख्य डिजिटल स्कैम चालों को पहचानने के लिए पूरी तरह तैयार हैं।'
                    : 'Excellent! You spotted every psychological trap accurately.'
                  : language === 'hi'
                    ? 'अच्छा प्रयास! डिजिटल अरेस्ट और बैंक धोखाधड़ी गाइड को एक बार फिर पढ़ें।'
                    : 'Good effort! Review the scam guides above to strengthen your defenses.'}
              </p>
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#171717] hover:bg-[#333333] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.awareness.quizRestart}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="text-xs font-mono tabular-nums text-[#737373]">
                {language === 'hi' ? 'प्रश्न' : 'Question'} {quizIdx + 1} /{' '}
                {AWARENESS_QUIZ.length} · {t.awareness.quizScoreLabel}: {score}
              </div>

              <h2 className="font-display text-xl font-bold text-[#171717] leading-snug">
                {currentQuestion.question[language]}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOptIdx === idx;
                  const showOutcome = selectedOptIdx !== null;
                  let style =
                    'bg-[#F7F5EF] border-[#E5E0D5] text-[#171717] hover:border-[#F15A38]';

                  if (showOutcome) {
                    if (opt.isCorrect) {
                      style = 'bg-[#F0FDF4] border-[#15803D] text-[#14532D]';
                    } else if (isSelected && !opt.isCorrect) {
                      style = 'bg-[#FEF2F2] border-[#C62828] text-[#7F1D1D]';
                    } else {
                      style = 'bg-[#F7F5EF] border-[#E5E0D5] text-[#737373]';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={showOutcome}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full min-h-[52px] p-4 rounded-xl border text-left text-sm font-semibold transition-colors flex items-center justify-between gap-3 cursor-pointer ${style}`}
                    >
                      <span>{opt.text[language]}</span>
                      {showOutcome && opt.isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
                      )}
                      {showOutcome && isSelected && !opt.isCorrect && (
                        <XCircle className="w-5 h-5 text-[#C62828] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOptIdx !== null && (
                <div className="pt-4 border-t border-[#EFECE4] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#171717] font-medium leading-relaxed">
                    {currentQuestion.explanation[language]}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F15A38] hover:bg-[#DA4826] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.awareness.quizNext}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
