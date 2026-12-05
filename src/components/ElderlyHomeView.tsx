import React from 'react';
import {
  Search,
  LifeBuoy,
  Users,
  PhoneCall,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import type { AppSection, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface ElderlyHomeViewProps {
  language: Language;
  onNavigate: (section: AppSection) => void;
  onExitElderlyMode: () => void;
}

export const ElderlyHomeView: React.FC<ElderlyHomeViewProps> = ({
  language,
  onNavigate,
  onExitElderlyMode,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* High-Contrast Emergency Warning Box */}
      <section className="rounded-2xl border-2 border-[#171717] bg-[#D9F36A] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3 text-[#171717]">
          <ShieldAlert className="w-9 h-9 shrink-0 text-[#C62828]" />
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171717]">
            {language === 'hi'
              ? 'याद रखें: कोई असली पुलिस या बैंक वीडियो कॉल पर पैसे नहीं मांगता'
              : 'Remember: Real Police & Banks Never Ask for Money on Video Calls'}
          </h1>
        </div>
        <p className="text-lg sm:text-xl font-medium text-[#171717] leading-relaxed">
          {language === 'hi'
            ? 'यदि कोई आपको डरा रहा है, "डिजिटल अरेस्ट" कह रहा है या OTP मांग रहा है, तो फोन तुरंत काट दें और नीचे दिए बड़े बटन चुनें।'
            : 'If someone scares you, says "Digital Arrest", or asks for an OTP or money transfer, hang up right now and tap a large button below.'}
        </p>
      </section>

      {/* Large High-Contrast Action Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <button
          type="button"
          onClick={() => onNavigate('detector')}
          className="rounded-2xl border-2 border-[#171717] bg-white hover:bg-[#FFF4ED] p-7 text-left space-y-3 transition-colors cursor-pointer"
        >
          <Search className="w-10 h-10 text-[#F15A38]" />
          <div className="font-display text-2xl font-extrabold text-[#171717]">
            {t.elderly.checkMessageBtn}
          </div>
          <p className="text-base sm:text-lg text-[#404040]">
            {language === 'hi'
              ? 'कोई संदिग्ध SMS, व्हाट्सएप संदेश या फोटो यहाँ जांचें।'
              : 'Paste a suspicious SMS, WhatsApp message, or photo here.'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('escape')}
          className="rounded-2xl border-2 border-[#171717] bg-[#C62828] hover:bg-[#A61B1B] p-7 text-left space-y-3 transition-colors cursor-pointer text-white"
        >
          <LifeBuoy className="w-10 h-10 text-[#D9F36A]" />
          <div className="font-display text-2xl font-extrabold">
            {t.elderly.escapeBtn}
          </div>
          <p className="text-base sm:text-lg text-white/95">
            {language === 'hi'
              ? 'कॉल पर डर लगने पर शांत रहने के 5 आसान कदम देखें।'
              : 'Follow 5 calm step-by-step instructions to stay safe.'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('family_sos')}
          className="rounded-2xl border-2 border-[#171717] bg-white hover:bg-[#F0FDF4] p-7 text-left space-y-3 transition-colors cursor-pointer"
        >
          <Users className="w-10 h-10 text-[#15803D]" />
          <div className="font-display text-2xl font-extrabold text-[#171717]">
            {t.elderly.callFamilyBtn}
          </div>
          <p className="text-base sm:text-lg text-[#404040]">
            {language === 'hi'
              ? 'बेटे, बेटी या परिवार के सदस्य को बताने के लिए संदेश तैयार करें।'
              : 'Prepare an alert message to check with your family.'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('reporting')}
          className="rounded-2xl border-2 border-[#171717] bg-white hover:bg-[#EFECE4] p-7 text-left space-y-3 transition-colors cursor-pointer"
        >
          <PhoneCall className="w-10 h-10 text-[#C62828]" />
          <div className="font-display text-2xl font-extrabold text-[#171717]">
            {t.elderly.helplineBtn}
          </div>
          <p className="text-base sm:text-lg text-[#404040]">
            {language === 'hi'
              ? '1930 हेल्पलाइन नंबर और बैंक से बात करने की आसान जानकारी।'
              : 'Official 1930 helpline number and bank safety steps.'}
          </p>
        </button>
      </div>

      {/* Simple Golden Rules */}
      <section className="rounded-2xl border-2 border-[#171717] bg-white p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-extrabold text-[#171717]">
          {language === 'hi' ? '3 आसान सुरक्षा नियम' : '3 Simple Safety Rules'}
        </h2>
        <ul className="space-y-3.5 text-base sm:text-lg font-medium text-[#171717]">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
            <span>
              {language === 'hi'
                ? 'किसी भी अनजान व्यक्ति को फोन पर OTP, ATM PIN या बैंक पासवर्ड न बताएं।'
                : 'Never share OTP, ATM PIN, or bank passwords with anyone on the phone.'}
            </span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
            <span>
              {language === 'hi'
                ? 'कोई भी "गोपनीय" बात कहकर परिवार से छिपाने को कहे, तो तुरंत परिवार को बताएं।'
                : 'If someone tells you to keep a call secret from your family, tell your family right away.'}
            </span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
            <span>
              {language === 'hi'
                ? 'फोन पर कोई ऐप (AnyDesk/TeamViewer) डाउनलोड करने को कहे तो साफ मना कर दें।'
                : 'Refuse if a caller asks you to download AnyDesk or any screen-sharing app.'}
            </span>
          </li>
        </ul>

        <div className="pt-3">
          <button
            type="button"
            onClick={onExitElderlyMode}
            className="min-h-[52px] px-6 py-3 rounded-xl bg-[#171717] hover:bg-[#333333] text-base font-bold text-white cursor-pointer"
          >
            {t.elderly.exitButton}
          </button>
        </div>
      </section>
    </div>
  );
};
