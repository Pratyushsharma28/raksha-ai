import React from 'react';
import {
  PhoneCall,
  ExternalLink,
  Landmark,
  FileCheck2,
  Info,
  CheckCircle2,
} from 'lucide-react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface ReportingViewProps {
  language: Language;
}

export const ReportingView: React.FC<ReportingViewProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  const bankSteps =
    language === 'hi'
      ? [
          'अपने डेबिट/क्रेडिट कार्ड के पीछे छपे आधिकारिक बैंक कस्टमर केयर नंबर पर तुरंत कॉल करें।',
          'बैंक से संदिग्ध लेनदेन (Transaction) फ्रीज़ करने और नेटबैंकिंग/कार्ड अस्थायी रूप से ब्लॉक करने को कहें।',
          'बैंक द्वारा दिया गया शिकायत संदर्भ नंबर (Complaint Reference ID) लिखकर रखें।',
        ]
      : [
          'Call your bank immediately using the official number printed on the back of your debit/credit card or inside your official bank app.',
          'Request immediate freezing of disputed transfers and temporary blocking of compromised cards or UPI access.',
          'Note down the official bank complaint / docket reference number.',
        ];

  const evidenceItems =
    language === 'hi'
      ? [
          'लेनदेन की तारीख, समय, राशि और 12-अंकों का UTR / UPI रेफरेंस नंबर।',
          'संदिग्ध कॉलर का फोन नंबर, स्काइप/व्हाट्सएप ID और स्क्रीनशॉट।',
          'ठगों से हुई चैट, SMS, ईमेल या नकली वेबसाइट लिंक का स्क्रीनशॉट।',
          'वह बैंक खाता संख्या या UPI ID जिसमें पैसे भेजे गए थे।',
        ]
      : [
          'Exact transaction date, time, amount, and 12-digit UTR / UPI reference ID.',
          'Caller phone numbers, WhatsApp/Skype IDs, and call duration logs.',
          'Screenshots of threatening messages, fake warrants, SMS, or phishing links.',
          'Recipient bank account number or UPI ID where money was transferred.',
        ];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] flex items-center gap-2.5">
          <PhoneCall className="w-6 h-6 text-[#C62828]" />
          <span>{t.reporting.title}</span>
        </h1>
        <p className="text-sm text-[#57534E] max-w-3xl">{t.reporting.subtitle}</p>
      </div>

      {/* Mandatory Independent Tool Disclosure */}
      <div className="rounded-xl border border-[#C2DC54] bg-[#D9F36A] p-4 text-xs sm:text-sm font-medium text-[#171717] flex items-start gap-3">
        <Info className="w-5 h-5 shrink-0 mt-0.5" />
        <span>{t.reporting.notGovtNotice}</span>
      </div>

      {/* Primary Official Channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="cmd-card rounded-2xl p-6 sm:p-7 space-y-4">
          <div className="text-xs font-bold text-[#57534E]">
            {t.reporting.helplineTitle}
          </div>
          <div className="text-5xl font-bold font-mono tabular-nums text-[#C62828]">
            {t.reporting.helplineNumber}
          </div>
          <p className="text-sm text-[#57534E] leading-relaxed">
            {language === 'hi'
              ? 'भारत में वित्तीय साइबर धोखाधड़ी होने पर जितनी जल्दी हो सके 1930 पर कॉल करें। समय पर कॉल करने से धोखाधड़ी वाले खाते को फ्रीज़ करने में मदद मिलती है।'
              : 'Dial 1930 directly from your phone as soon as possible after financial fraud in India. Rapid reporting helps authorities attempt to freeze the fraudulent money trail.'}
          </p>
          <a
            href="tel:1930"
            className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C62828] hover:bg-[#A61B1B] text-white text-sm font-bold transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{language === 'hi' ? 'फोन से 1930 डायल करें' : 'Call 1930 Now'}</span>
          </a>
        </section>

        <section className="cmd-card rounded-2xl p-6 sm:p-7 space-y-4">
          <div className="text-xs font-bold text-[#57534E]">
            {t.reporting.portalTitle}
          </div>
          <div className="text-2xl font-bold font-mono text-[#171717] break-all">
            cybercrime.gov.in
          </div>
          <p className="text-sm text-[#57534E] leading-relaxed">
            {language === 'hi'
              ? 'गृह मंत्रालय (भारत सरकार) का आधिकारिक पोर्टल, जहाँ आप ऑनलाइन वित्तीय ठगी, डिजिटल अरेस्ट और संदिग्ध कॉल की लिखित शिकायत दर्ज कर सकते हैं।'
              : 'Official Government of India portal to submit detailed cybercrime complaints, upload transaction screenshots, and track your complaint acknowledgement number.'}
          </p>
          <a
            href={t.reporting.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#171717] hover:bg-[#333333] text-white text-sm font-bold transition-colors"
          >
            <span>
              {language === 'hi'
                ? 'cybercrime.gov.in खोलें'
                : 'Open cybercrime.gov.in'}
            </span>
            <ExternalLink className="w-4 h-4 text-[#D9F36A]" />
          </a>
        </section>
      </div>

      {/* Bank Action & Evidence Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="cmd-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#171717] flex items-center gap-2">
            <Landmark className="w-5 h-5 text-[#F15A38]" />
            <span>{t.reporting.bankStepsTitle}</span>
          </h2>
          <ol className="space-y-3">
            {bankSteps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-[#171717] leading-relaxed"
              >
                <span className="font-mono tabular-nums text-xs font-bold text-[#F15A38] mt-1">
                  0{idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="cmd-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#171717] flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-[#15803D]" />
            <span>{t.reporting.evidenceChecklistTitle}</span>
          </h2>
          <ul className="space-y-3">
            {evidenceItems.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#171717] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
