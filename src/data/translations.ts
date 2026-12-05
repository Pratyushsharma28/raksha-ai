import type { Language } from '../types';

export interface CopyDict {
  brandName: string;
  tagline: string;
  nav: {
    dashboard: string;
    detector: string;
    manipulation: string;
    escape: string;
    realityCheck: string;
    familySos: string;
    urlChecker: string;
    awareness: string;
    reporting: string;
  };
  controls: {
    quickScan: string;
    emergencyEscape: string;
    elderlyModeOn: string;
    elderlyModeOff: string;
    languageLabel: string;
    analyzeNow: string;
    analyzing: string;
    clear: string;
    uploadScreenshot: string;
    loadSample: string;
    activateEscapeMode: string;
  };
  dashboard: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    totalScans: string;
    highRiskDetected: string;
    protectionStatus: string;
    dailyTipTitle: string;
    recentScansTitle: string;
    demoDataNote: string;
    sampleLabel: string;
    liveScanLabel: string;
    emptyHistory: string;
    moduleDirectoryTitle: string;
  };
  detector: {
    title: string;
    subtitle: string;
    inputTypeLabel: string;
    categoryHintLabel: string;
    messagePlaceholder: string;
    screenshotHint: string;
    ocrLabel: string;
    resultsTitle: string;
    riskScoreLabel: string;
    suspiciousPhrasesTitle: string;
    whySuspiciousTitle: string;
    consequencesTitle: string;
    actionsTitle: string;
    manipulationSummaryTitle: string;
    noSubmissionTitle: string;
    noSubmissionBody: string;
    highRiskBannerTitle: string;
    highRiskBannerBody: string;
  };
  manipulation: {
    title: string;
    subtitle: string;
    assessmentTitle: string;
    evidenceLabel: string;
    noAnalysisYet: string;
    disclaimer: string;
    techniques: {
      fear: { title: string; desc: string };
      urgency: { title: string; desc: string };
      authority: { title: string; desc: string };
      secrecy: { title: string; desc: string };
      financialPressure: { title: string; desc: string };
    };
  };
  escape: {
    title: string;
    subtitle: string;
    reassurance: string;
    stepOf: string;
    prevStep: string;
    nextStep: string;
    goToSos: string;
    goToReporting: string;
    completedTitle: string;
    completedBody: string;
    stages: Array<{
      key: string;
      name: string;
      headline: string;
      instruction: string;
      checklist: string[];
    }>;
  };
  realityCheck: {
    title: string;
    subtitle: string;
    selectPrompt: string;
    stepsTitle: string;
    rememberTitle: string;
    honestyNote: string;
  };
  familySos: {
    title: string;
    subtitle: string;
    demoNotice: string;
    contactsTitle: string;
    addContact: string;
    editContact: string;
    composeTitle: string;
    selectContact: string;
    incidentCategory: string;
    additionalNotes: string;
    previewLabel: string;
    confirmCheckbox: string;
    sendDemoAlert: string;
    sentSuccess: string;
    historyTitle: string;
  };
  urlChecker: {
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    checkButton: string;
    checking: string;
    neverVisitBadge: string;
    findingsTitle: string;
    lookalikeTitle: string;
    recommendationsTitle: string;
  };
  awareness: {
    title: string;
    subtitle: string;
    modulesTab: string;
    quizTab: string;
    quizTitle: string;
    quizNext: string;
    quizRestart: string;
    quizScoreLabel: string;
  };
  reporting: {
    title: string;
    subtitle: string;
    notGovtNotice: string;
    helplineTitle: string;
    helplineNumber: string;
    portalTitle: string;
    portalUrl: string;
    bankStepsTitle: string;
    evidenceChecklistTitle: string;
  };
  elderly: {
    bannerTitle: string;
    bannerBody: string;
    exitButton: string;
    checkMessageBtn: string;
    escapeBtn: string;
    callFamilyBtn: string;
    helplineBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, CopyDict> = {
  en: {
    brandName: 'RAKSHA AI',
    tagline: 'When Scammers Create Fear, AI Gives You Control.',
    nav: {
      dashboard: 'Overview',
      detector: 'Scam Detector',
      manipulation: 'Manipulation Lab',
      escape: 'Escape Mode',
      realityCheck: 'Reality Check',
      familySos: 'Family SOS',
      urlChecker: 'URL Checker',
      awareness: 'Scam Awareness',
      reporting: '1930 Reporting',
    },
    controls: {
      quickScan: 'Scan for scams',
      emergencyEscape: 'Emergency Escape',
      elderlyModeOn: 'Elderly Mode: ON',
      elderlyModeOff: 'Elderly Mode',
      languageLabel: 'Language',
      analyzeNow: 'Scan for scams',
      analyzing: 'Scanning message...',
      clear: 'Clear',
      uploadScreenshot: 'Upload Screenshot',
      loadSample: 'Try Sample Scam',
      activateEscapeMode: 'Activate Scam Escape Mode',
    },
    dashboard: {
      welcomeTitle: 'Your safety. Your control.',
      welcomeSubtitle:
        'RAKSHA AI spots psychological traps in WhatsApp chats, SMS, calls, and screenshots before scammers take your money or identity.',
      totalScans: 'Total Scam Scans',
      highRiskDetected: 'High-Risk Incidents Flagged',
      protectionStatus: 'Active Protection Modules',
      dailyTipTitle: 'Daily Cybersecurity Tip',
      recentScansTitle: 'Recent Scan Activity',
      demoDataNote:
        'Counts combine your live scans with pre-loaded demonstration examples (labeled "Sample Demo").',
      sampleLabel: 'Sample Demo',
      liveScanLabel: 'Live AI Scan',
      emptyHistory: 'No scans yet. Click Quick Scam Scan to test a message or screenshot.',
      moduleDirectoryTitle: 'Protection Modules',
    },
    detector: {
      title: 'AI Scam Detector',
      subtitle:
        'Paste any suspicious SMS, WhatsApp chat, email, call transcript, or upload a screenshot for OCR text extraction and Gemini AI analysis.',
      inputTypeLabel: 'Message Source',
      categoryHintLabel: 'Suspected Pattern (Optional)',
      messagePlaceholder:
        'Paste the suspicious message, call transcript, or email here...',
      screenshotHint:
        'Supports PNG, JPEG, or WebP screenshots (max 6 MB). Text is extracted automatically.',
      ocrLabel: 'Extracted Text from Screenshot',
      resultsTitle: 'Evidence-Based Risk Assessment',
      riskScoreLabel: 'Risk Score',
      suspiciousPhrasesTitle: 'Highlighted Suspicious Phrases',
      whySuspiciousTitle: 'Why This Content Raised Flags',
      consequencesTitle: 'Potential Consequences If Acted Upon',
      actionsTitle: 'Recommended Protective Actions',
      manipulationSummaryTitle: 'Psychological Manipulation Detected',
      noSubmissionTitle: 'Ready to Inspect Suspicious Messages',
      noSubmissionBody:
        'Submit text or a screenshot on the left, or load a realistic scam example to see explainable risk scoring and phrase-level evidence.',
      highRiskBannerTitle: 'High Psychological Pressure Detected',
      highRiskBannerBody:
        'Do not transfer money, share OTPs, or stay on an intimidating call. Use Escape Mode to regain control step by step.',
    },
    manipulation: {
      title: 'Psychological Manipulation Engine',
      subtitle:
        'Scammers rarely rely on technology alone—they engineer panic, urgency, and secrecy to override rational judgment.',
      assessmentTitle: 'Overall Manipulation Assessment',
      evidenceLabel: 'Observed Evidence in Message',
      noAnalysisYet:
        'Run a scan in the AI Scam Detector (or click a recent scan on the Overview) to inspect detailed manipulation signals here.',
      disclaimer:
        'Important: No individual indicator is automatic proof of fraud. Always verify independently.',
      techniques: {
        fear: {
          title: 'Fear & Intimidation',
          desc: 'Threats of arrest, legal warrants, criminal charges, or immediate account suspension.',
        },
        urgency: {
          title: 'Artificial Urgency',
          desc: 'Short countdowns or "act within 30 minutes" pressure designed to stop you from thinking.',
        },
        authority: {
          title: 'Authority Impersonation',
          desc: 'Claiming to be Police, CBI, RBI, Customs, TRAI, or bank fraud officers.',
        },
        secrecy: {
          title: 'Forced Secrecy & Isolation',
          desc: 'Ordering you not to tell family, friends, or local police, or forcing a continuous video call.',
        },
        financialPressure: {
          title: 'Financial Coercion',
          desc: 'Asking for UPI transfers, "verification deposits", OTPs, PINs, or screen-sharing apps.',
        },
      },
    },
    escape: {
      title: 'Scam Escape Mode',
      subtitle: 'Follow these 5 calm steps right now. You are in control.',
      reassurance:
        'No genuine police officer, judge, or bank official will ever force you to stay on a secret video call or pay money to prove your innocence.',
      stepOf: 'Step',
      prevStep: 'Previous Step',
      nextStep: 'Next Step',
      goToSos: 'Open Family SOS',
      goToReporting: 'Open 1930 Reporting Guide',
      completedTitle: 'You Took Control Safely',
      completedBody:
        'If you already shared an OTP, PIN, or sent money, immediately inform your bank via its official number and report on cybercrime.gov.in or helpline 1930.',
      stages: [
        {
          key: 'stop',
          name: 'STOP',
          headline: 'Stop all payments and data sharing immediately',
          instruction:
            'Do not transfer any money, do not read out OTPs, do not share Aadhaar/PAN photos, and do not install remote-access apps like AnyDesk or TeamViewer.',
          checklist: [
            'Keep your bank app and UPI closed.',
            'Do not enter your PIN or share any 6-digit OTP.',
            'Uninstall any screen-sharing app if asked to download one.',
          ],
        },
        {
          key: 'breathe',
          name: 'BREATHE',
          headline: 'Take a slow breath—you do not have to decide under pressure',
          instruction:
            'Scammers create fake countdowns so you panic. Real legal and banking procedures give written notice and never demand instant payment on a phone call.',
          checklist: [
            'Take 3 slow, deep breaths.',
            'Remember: "Digital Arrest" does not exist under Indian law.',
            'Ignore threats about immediate jail or asset seizure.',
          ],
        },
        {
          key: 'disconnect',
          name: 'DISCONNECT',
          headline: 'Safely end the suspicious call or chat',
          instruction:
            'Hang up the voice or video call right away. Mute or block the unknown number if they keep calling back.',
          checklist: [
            'End the WhatsApp, Skype, or phone call now.',
            'Turn off Wi-Fi or mobile data briefly if they repeatedly call on internet apps.',
            'Do not reply to threatening follow-up messages.',
          ],
        },
        {
          key: 'verify',
          name: 'VERIFY',
          headline: 'Check independently using official channels',
          instruction:
            'Never call back numbers given by the caller. Look up the official helpline on the back of your bank card or type the bank website yourself.',
          checklist: [
            'Check your bank account balance directly in your official bank app.',
            'Call the toll-free number printed on the back of your debit/credit card.',
            'Use the Reality Check tool if you are unsure about a specific claim.',
          ],
        },
        {
          key: 'alert',
          name: 'ALERT',
          headline: 'Tell a trusted family member or friend right now',
          instruction:
            'Scammers insist on secrecy because one conversation with family breaks their trap. Speak openly with someone you trust.',
          checklist: [
            'Call your spouse, child, parent, or close friend.',
            'Use Family SOS below to prepare an alert message.',
            'If money was lost, call 1930 or visit cybercrime.gov.in immediately.',
          ],
        },
      ],
    },
    realityCheck: {
      title: 'Reality Check Assistant',
      subtitle:
        'Select what the caller or message is claiming to get calm, practical verification steps.',
      selectPrompt: 'What is the person claiming or demanding?',
      stepsTitle: 'Practical Verification Steps',
      rememberTitle: 'Key Fact to Remember',
      honestyNote:
        'Note: RAKSHA AI provides independent verification guidance only—it cannot verify a caller’s identity on its own without an official source.',
    },
    familySos: {
      title: 'Family SOS Trusted Network',
      subtitle:
        'Manage trusted contacts and prepare a clear emergency alert before sending.',
      demoNotice:
        'Demonstration Mode: Messages prepared here are NOT automatically sent via real SMS or WhatsApp. You can copy the previewed alert to send manually in your messaging app.',
      contactsTitle: 'Trusted Contacts',
      addContact: 'Add Trusted Contact',
      editContact: 'Save Changes',
      composeTitle: 'Prepare Emergency Alert',
      selectContact: 'Choose Trusted Contact',
      incidentCategory: 'Incident Category',
      additionalNotes: 'What happened? (Optional details)',
      previewLabel: 'Message Preview (Review before confirming)',
      confirmCheckbox:
        'I have reviewed this message and confirm I want to prepare/log this SOS demonstration alert.',
      sendDemoAlert: 'Confirm & Log Demo SOS Alert',
      sentSuccess:
        'Demo SOS alert logged! Copy the message above and send it via WhatsApp, SMS, or call your contact directly.',
      historyTitle: 'Prepared SOS Alert Log (Demo)',
    },
    urlChecker: {
      title: 'Suspicious URL Safety Checker',
      subtitle:
        'Inspect website links for lookalike domains, deceptive subdomains, and phishing patterns without ever visiting the link.',
      inputPlaceholder: 'Paste suspicious link (e.g. https://sbi-kyc-update.xyz/login)',
      checkButton: 'Inspect URL Structure',
      checking: 'Inspecting link structure...',
      neverVisitBadge: 'Zero-Visit Inspection · Link Is Never Opened',
      findingsTitle: 'Structural & Pattern Findings',
      lookalikeTitle: 'Brand Lookalike & Domain Assessment',
      recommendationsTitle: 'Safe Browsing Recommendations',
    },
    awareness: {
      title: 'Scam Awareness Centre',
      subtitle:
        'Learn how modern scams work in India and test your readiness with realistic scenarios.',
      modulesTab: 'Scam Guides',
      quizTab: 'Awareness Quiz',
      quizTitle: 'Interactive Scam Readiness Quiz',
      quizNext: 'Next Question',
      quizRestart: 'Restart Quiz',
      quizScoreLabel: 'Your Score',
    },
    reporting: {
      title: 'India Cybercrime Reporting Assistant',
      subtitle:
        'Official channels and step-by-step evidence preservation guidance if you or someone you know is targeted.',
      notGovtNotice:
        'Important Disclosure: RAKSHA AI is an independent safety tool—not a government service, bank, or law enforcement authority. RAKSHA AI does not automatically file complaints or contact police on your behalf.',
      helplineTitle: 'National Cyber Fraud Helpline',
      helplineNumber: '1930',
      portalTitle: 'National Cyber Crime Reporting Portal',
      portalUrl: 'https://cybercrime.gov.in/',
      bankStepsTitle: 'If Money Has Been Transferred',
      evidenceChecklistTitle: 'Preserve These Details Before Reporting',
    },
    elderly: {
      bannerTitle: 'Elderly Protection Mode Active',
      bannerBody:
        'Large text, high contrast, and simple step-by-step buttons are enabled for easy reading.',
      exitButton: 'Return to Standard View',
      checkMessageBtn: 'Check a Suspicious Message',
      escapeBtn: 'I Feel Pressured (Escape Mode)',
      callFamilyBtn: 'Alert My Family (Family SOS)',
      helplineBtn: 'How to Report (1930 Helpline)',
    },
  },
  hi: {
    brandName: 'रक्षा AI (RAKSHA AI)',
    tagline: 'जब ठग डर पैदा करें, AI आपको नियंत्रण देता है।',
    nav: {
      dashboard: 'डैशबोर्ड',
      detector: 'स्कैम डिटेक्टर',
      manipulation: 'चालबाज़ी जांच',
      escape: 'बचाव मोड',
      realityCheck: 'सच्चाई जांच',
      familySos: 'फैमिली SOS',
      urlChecker: 'लिंक जांच',
      awareness: 'जागरूकता केंद्र',
      reporting: '1930 रिपोर्टिंग',
    },
    controls: {
      quickScan: 'स्कैम जांचें',
      emergencyEscape: 'आपातकालीन बचाव',
      elderlyModeOn: 'वरिष्ठ मोड: चालू',
      elderlyModeOff: 'वरिष्ठ मोड',
      languageLabel: 'भाषा',
      analyzeNow: 'स्कैम जांचें',
      analyzing: 'जांच हो रही है...',
      clear: 'साफ़ करें',
      uploadScreenshot: 'स्क्रीनशॉट अपलोड करें',
      loadSample: 'उदाहरण देखें',
      activateEscapeMode: 'स्कैम बचाव मोड शुरू करें',
    },
    dashboard: {
      welcomeTitle: 'आपकी सुरक्षा। आपका नियंत्रण।',
      welcomeSubtitle:
        'रक्षा AI संदिग्ध कॉल, व्हाट्सएप संदेश, ईमेल और स्क्रीनशॉट की जांच करके पैसे या जानकारी खोने से पहले मनोवैज्ञानिक दबाव को पहचानता है।',
      totalScans: 'कुल स्कैम जांच',
      highRiskDetected: 'उच्च जोखिम मामले',
      protectionStatus: 'सक्रिय सुरक्षा उपकरण',
      dailyTipTitle: 'आज की साइबर सुरक्षा सलाह',
      recentScansTitle: 'हाल की जांच गतिविधि',
      demoDataNote:
        'आंकड़ों में आपकी लाइव जांच और पहले से दिए गए उदाहरण ("उदाहरण डेटा" लेबल सहित) शामिल हैं।',
      sampleLabel: 'उदाहरण डेटा',
      liveScanLabel: 'लाइव AI जांच',
      emptyHistory: 'अभी कोई जांच नहीं हुई है। संदेश या स्क्रीनशॉट जांचने के लिए बटन दबाएं।',
      moduleDirectoryTitle: 'सुरक्षा मॉड्यूल',
    },
    detector: {
      title: 'AI स्कैम डिटेक्टर',
      subtitle:
        'कोई भी संदिग्ध SMS, व्हाट्सएप चैट, ईमेल या कॉल का विवरण पेस्ट करें, या टेक्स्ट निकालने के लिए स्क्रीनशॉट अपलोड करें।',
      inputTypeLabel: 'संदेश का माध्यम',
      categoryHintLabel: 'संदिग्ध प्रकार (वैकल्पिक)',
      messagePlaceholder: 'यहाँ संदिग्ध संदेश, ईमेल या कॉल की बात लिखें...',
      screenshotHint:
        'PNG, JPEG या WebP स्क्रीनशॉट (अधिकतम 6 MB) अपलोड करें। टेक्स्ट अपने आप पढ़ा जाएगा।',
      ocrLabel: 'स्क्रीनशॉट से पढ़ा गया टेक्स्ट',
      resultsTitle: 'सबूत-आधारित जोखिम रिपोर्ट',
      riskScoreLabel: 'जोखिम स्कोर',
      suspiciousPhrasesTitle: 'संदिग्ध वाक्य और शब्द',
      whySuspiciousTitle: 'यह संदेश संदिग्ध क्यों है',
      consequencesTitle: 'ध्यान न देने पर संभावित नुकसान',
      actionsTitle: 'सुरक्षा के लिए तुरंत उठाएं ये कदम',
      manipulationSummaryTitle: 'पहचानी गई मनोवैज्ञानिक चालें',
      noSubmissionTitle: 'संदिग्ध संदेश जांचने के लिए तैयार',
      noSubmissionBody:
        'बाईं ओर संदेश लिखें या स्क्रीनशॉट डालें, या उदाहरण चुनकर देखें कि रक्षा AI कैसे काम करता है।',
      highRiskBannerTitle: 'अत्यधिक मानसिक दबाव का संकेत',
      highRiskBannerBody:
        'कृपया पैसे न भेजें, OTP न बताएं और डराने वाले कॉल पर न रुकें। तुरंत बचाव मोड खोलें।',
    },
    manipulation: {
      title: 'मनोवैज्ञानिक चालबाज़ी जांच इंजन',
      subtitle:
        'ठग तकनीकी से ज्यादा डर, जल्दबाज़ी और गोपनीयता का इस्तेमाल करके आपकी सोचने की क्षमता को रोकते हैं।',
      assessmentTitle: 'समग्र मनोवैज्ञानिक आकलन',
      evidenceLabel: 'संदेश में मिले प्रमाण',
      noAnalysisYet:
        'विस्तृत जानकारी देखने के लिए पहले AI स्कैम डिटेक्टर में किसी संदेश की जांच करें।',
      disclaimer:
        'जरूरी सूचना: कोई एक संकेत अपने आप धोखाधड़ी का पक्का सबूत नहीं है। हमेशा स्वतंत्र रूप से पुष्टि करें।',
      techniques: {
        fear: {
          title: 'डर और धमकी',
          desc: 'गिरफ्तारी, वारंट, पुलिस केस या बैंक खाता तुरंत बंद होने की धमकी।',
        },
        urgency: {
          title: 'झूठी जल्दबाज़ी',
          desc: '30 मिनट या तुरंत कार्रवाई करने का दबाव ताकि आप किसी से पूछ न सकें।',
        },
        authority: {
          title: 'अधिकारी बनने का ढोंग',
          desc: 'पुलिस, CBI, RBI, कस्टम, TRAI या बैंक अधिकारी बनकर डराना।',
        },
        secrecy: {
          title: 'गोपनीयता और अकेलापन',
          desc: 'परिवार, दोस्तों या असली पुलिस को न बताने और वीडियो कॉल पर बने रहने का दबाव।',
        },
        financialPressure: {
          title: 'पैसे और OTP का दबाव',
          desc: 'UPI ट्रांसफर, वेरिफिकेशन जमा, OTP, PIN या स्क्रीन-शेयरिंग ऐप की मांग।',
        },
      },
    },
    escape: {
      title: 'स्कैम बचाव मोड (Escape Mode)',
      subtitle: 'अभी ये 5 शांत कदम उठाएं। नियंत्रण आपके हाथ में है।',
      reassurance:
        'कोई भी असली पुलिस अधिकारी, जज या बैंक कर्मचारी आपको गुप्त वीडियो कॉल पर रुकने या बेगुनाही साबित करने के लिए पैसे भेजने को नहीं कहता।',
      stepOf: 'कदम',
      prevStep: 'पिछला कदम',
      nextStep: 'अगला कदम',
      goToSos: 'फैमिली SOS खोलें',
      goToReporting: '1930 रिपोर्टिंग गाइड खोलें',
      completedTitle: 'आपने सुरक्षित नियंत्रण पा लिया है',
      completedBody:
        'यदि आपने पहले ही OTP, PIN या पैसे साझा कर दिए हैं, तो तुरंत अपने बैंक के आधिकारिक नंबर पर संपर्क करें और 1930 या cybercrime.gov.in पर रिपोर्ट करें।',
      stages: [
        {
          key: 'stop',
          name: 'रुकें (STOP)',
          headline: 'पैसे भेजना और जानकारी देना तुरंत बंद करें',
          instruction:
            'कोई पैसा न भेजें, OTP न बताएं, आधार/पैन की फोटो न भेजें और AnyDesk या TeamViewer जैसा कोई ऐप इंस्टॉल न करें।',
          checklist: [
            'अपना बैंक और UPI ऐप तुरंत बंद करें।',
            'कोई भी 6 अंकों का OTP या UPI PIN न बताएं।',
            'यदि स्क्रीन-शेयरिंग ऐप डाउनलोड करवाया गया है तो उसे तुरंत हटाएं।',
          ],
        },
        {
          key: 'breathe',
          name: 'सांस लें (BREATHE)',
          headline: 'गहरी सांस लें—दबाव में कोई फैसला न करें',
          instruction:
            'ठग झूठी समय-सीमा बनाते हैं ताकि आप घबरा जाएं। असली कानूनी या बैंक प्रक्रिया में लिखित नोटिस मिलता है, फोन पर तुरंत पैसे नहीं मांगे जाते।',
          checklist: [
            '3 बार गहरी और शांत सांस लें।',
            'याद रखें: भारतीय कानून में "डिजिटल अरेस्ट" जैसी कोई चीज नहीं होती।',
            'तुरंत जेल या खाता सीज़ होने की धमकियों से न डरें।',
          ],
        },
        {
          key: 'disconnect',
          name: 'कॉल काटें (DISCONNECT)',
          headline: 'संदिग्ध कॉल या चैट को सुरक्षित रूप से बंद करें',
          instruction:
            'फोन या वीडियो कॉल तुरंत काट दें। यदि वे बार-बार कॉल करें तो नंबर को ब्लॉक या साइलेंट कर दें।',
          checklist: [
            'व्हाट्सएप, स्काइप या फोन कॉल अभी समाप्त करें।',
            'बार-बार इंटरनेट कॉल आने पर थोड़ी देर के लिए मोबाइल डेटा बंद कर दें।',
            'धमकी भरे संदेशों का जवाब न दें।',
          ],
        },
        {
          key: 'verify',
          name: 'जांचें (VERIFY)',
          headline: 'आधिकारिक नंबर से खुद जांच करें',
          instruction:
            'कॉलर द्वारा दिए गए नंबर पर कभी कॉल न करें। अपने बैंक कार्ड के पीछे लिखे टोल-फ्री नंबर या आधिकारिक बैंक ऐप से खुद जांचें।',
          checklist: [
            'अपने आधिकारिक बैंक ऐप में बैलेंस और स्टेटमेंट देखें।',
            'डेबिट/क्रेडिट कार्ड के पीछे छपे आधिकारिक कस्टमर केयर नंबर पर कॉल करें।',
            'किसी दावे पर संदेह हो तो "सच्चाई जांच" टूल का उपयोग करें।',
          ],
        },
        {
          key: 'alert',
          name: 'परिवार को बताएं (ALERT)',
          headline: 'अभी किसी भरोसेमंद परिजन या मित्र को बताएं',
          instruction:
            'ठग बात छुपाने को कहते हैं क्योंकि परिवार से बात करते ही उनका झूठ पकड़ा जाता है। तुरंत किसी करीबी से बात करें।',
          checklist: [
            'अपने जीवनसाथी, बच्चों, माता-पिता या मित्र को फोन करें।',
            'नीचे दिए गए फैमिली SOS से परिवार को संदेश तैयार करें।',
            'यदि पैसे कट गए हैं तो तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर जाएं।',
          ],
        },
      ],
    },
    realityCheck: {
      title: 'सच्चाई जांच सहायक',
      subtitle:
        'कॉलर या संदेश में क्या दावा किया जा रहा है, चुनें और सही जांच के तरीके देखें।',
      selectPrompt: 'सामने वाला व्यक्ति क्या दावा या मांग कर रहा है?',
      stepsTitle: 'जांच करने के आसान कदम',
      rememberTitle: 'याद रखने योग्य मुख्य बात',
      honestyNote:
        'नोट: रक्षा AI केवल जांच के तरीके बताता है—यह बिना किसी आधिकारिक स्रोत के कॉलर की असली पहचान सत्यापित नहीं कर सकता।',
    },
    familySos: {
      title: 'फैमिली SOS सुरक्षा नेटवर्क',
      subtitle:
        'भरोसेमंद संपर्क जोड़ें और भेजने से पहले आपातकालीन संदेश की जांच करें।',
      demoNotice:
        'डेमो मोड: यहाँ तैयार किए गए संदेश अपने आप असली SMS या व्हाट्सएप से नहीं भेजे जाते। आप तैयार संदेश को कॉपी करके खुद भेज सकते हैं।',
      contactsTitle: 'भरोसेमंद संपर्क',
      addContact: 'नया संपर्क जोड़ें',
      editContact: 'बदलाव सहेजें',
      composeTitle: 'आपातकालीन संदेश तैयार करें',
      selectContact: 'संपर्क चुनें',
      incidentCategory: 'घटना का प्रकार',
      additionalNotes: 'क्या हुआ? (वैकल्पिक विवरण)',
      previewLabel: 'संदेश पूर्वावलोकन (पुष्टि से पहले पढ़ें)',
      confirmCheckbox:
        'मैंने यह संदेश पढ़ लिया है और मैं इस डेमो SOS अलर्ट को तैयार/लॉग करने की पुष्टि करता/करती हूँ।',
      sendDemoAlert: 'पुष्टि करें और डेमो अलर्ट लॉग करें',
      sentSuccess:
        'डेमो SOS अलर्ट लॉग हो गया! ऊपर दिए संदेश को कॉपी करके व्हाट्सएप या SMS से भेजें, या सीधे कॉल करें।',
      historyTitle: 'तैयार किए गए SOS अलर्ट (डेमो लॉग)',
    },
    urlChecker: {
      title: 'संदिग्ध लिंक (URL) सुरक्षा जांच',
      subtitle:
        'बिना लिंक खोले उसकी बनावट, नकली बैंक नाम और धोखाधड़ी के संकेतों की जांच करें।',
      inputPlaceholder: 'संदिग्ध लिंक पेस्ट करें (जैसे https://sbi-kyc-update.xyz/login)',
      checkButton: 'लिंक की बनावट जांचें',
      checking: 'लिंक की जांच हो रही है...',
      neverVisitBadge: 'सुरक्षित जांच · लिंक कभी अपने आप नहीं खोला जाता',
      findingsTitle: 'लिंक बनावट से जुड़े संकेत',
      lookalikeTitle: 'नकली वेबसाइट / ब्रांड मिलान आकलन',
      recommendationsTitle: 'सुरक्षित ब्राउज़िंग सलाह',
    },
    awareness: {
      title: 'स्कैम जागरूकता केंद्र',
      subtitle:
        'भारत में होने वाले प्रमुख डिजिटल स्कैम को समझें और क्विज़ से अपनी तैयारी परखें।',
      modulesTab: 'स्कैम गाइड',
      quizTab: 'जागरूकता क्विज़',
      quizTitle: 'स्कैम बचाव क्विज़',
      quizNext: 'अगला प्रश्न',
      quizRestart: 'क्विज़ फिर शुरू करें',
      quizScoreLabel: 'आपका स्कोर',
    },
    reporting: {
      title: 'भारत साइबर अपराध रिपोर्टिंग गाइड',
      subtitle:
        'यदि आप या आपका कोई परिचित ठगी का शिकार हुआ है, तो आधिकारिक रिपोर्टिंग के सही तरीके और सबूत बचाने की जानकारी।',
      notGovtNotice:
        'जरूरी सूचना: रक्षा AI एक स्वतंत्र सुरक्षा सहायक है—यह कोई सरकारी सेवा, बैंक या पुलिस विभाग नहीं है। रक्षा AI आपकी ओर से अपने आप शिकायत दर्ज नहीं करता।',
      helplineTitle: 'राष्ट्रीय साइबर ठगी हेल्पलाइन',
      helplineNumber: '1930',
      portalTitle: 'राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल',
      portalUrl: 'https://cybercrime.gov.in/',
      bankStepsTitle: 'यदि पैसे कट चुके हैं तो तुरंत करें',
      evidenceChecklistTitle: 'रिपोर्ट करने से पहले ये सबूत संभालकर रखें',
    },
    elderly: {
      bannerTitle: 'वरिष्ठ नागरिक सुरक्षा मोड सक्रिय',
      bannerBody: 'आसान पढ़ने के लिए बड़े अक्षर, साफ़ रंग और बड़े बटन चालू हैं।',
      exitButton: 'सामान्य व्यू पर लौटें',
      checkMessageBtn: 'संदिग्ध संदेश जांचें',
      escapeBtn: 'मुझे डराया जा रहा है (बचाव मोड)',
      callFamilyBtn: 'परिवार को सूचना दें (फैमिली SOS)',
      helplineBtn: 'शिकायत कैसे करें (1930 हेल्पलाइन)',
    },
  },
};
