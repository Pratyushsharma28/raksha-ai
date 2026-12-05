import type { Language, ScamAnalysisResult, TrustedContact } from '../types';

export interface SampleMessagePreset {
  id: string;
  label: Record<Language, string>;
  inputType: 'sms' | 'whatsapp' | 'email' | 'call_transcript';
  categoryHint: string;
  text: string;
}

export const SAMPLE_MESSAGE_PRESETS: SampleMessagePreset[] = [
  {
    id: 'digital_arrest',
    label: {
      en: 'Digital Arrest / CBI Video Threat',
      hi: 'डिजिटल अरेस्ट / CBI वीडियो धमकी',
    },
    inputType: 'call_transcript',
    categoryHint: 'Digital Arrest Scam',
    text:
      'URGENT NOTICE from Mumbai Crime Branch & CBI Cyber Cell: A FedEx parcel under your Aadhaar has illegal narcotics and 5 fake passports. You are placed under Digital Arrest immediately. Do NOT disconnect this Skype/WhatsApp video call and do NOT inform your family or local police—this is a confidential national security case. Transfer Rs. 1,45,000 to RBI Verification Escrow Account within 30 minutes to clear your name or warrant will be executed.',
  },
  {
    id: 'bank_kyc',
    label: {
      en: 'Bank KYC Suspension SMS',
      hi: 'बैंक KYC बंद होने का SMS',
    },
    inputType: 'sms',
    categoryHint: 'Bank & KYC Fraud',
    text:
      'Dear Customer, your SBI YONO bank account will be permanently BLOCKED today at 6:00 PM due to pending PAN KYC update. Click immediately http://sbi-kyc-verify-now.xyz/update and enter your ATM PIN and OTP to avoid suspension.',
  },
  {
    id: 'courier_scam',
    label: {
      en: 'Fake Customs Parcel WhatsApp',
      hi: 'नकली कस्टम पार्सल व्हाट्सएप',
    },
    inputType: 'whatsapp',
    categoryHint: 'Courier / Parcel Scam',
    text:
      'Hello, this is Officer Verma from Delhi Customs Courier Desk. Your international parcel is seized. Press 1 or pay Rs. 24,500 clearance fee via UPI right now to avoid police FIR within 2 hours.',
  },
  {
    id: 'benign_bank_alert',
    label: {
      en: 'Normal Transaction Alert (Low Risk)',
      hi: 'सामान्य बैंक अलर्ट (कम जोखिम)',
    },
    inputType: 'sms',
    categoryHint: '',
    text:
      'Your A/c XX4821 is debited for Rs. 450.00 on 04-Dec-26 via UPI Ref 633829104. If not done by you, call your bank official helpline printed on your card or visit your nearest branch.',
  },
];

export const INITIAL_DEMO_SCANS: ScamAnalysisResult[] = [
  {
    id: 'demo_scan_1',
    timestamp: '2026-12-04T14:20:00.000Z',
    inputType: 'call_transcript',
    extractedText:
      'CBI Cyber Cell officer speaking: Your Aadhaar is linked to a seized FedEx parcel. Stay on video call, do not tell anyone, and transfer Rs. 95,000 for verification.',
    riskScore: 94,
    riskLevel: 'CRITICAL',
    scamCategory: 'Digital Arrest Scam & Fake CBI Impersonation',
    summary:
      'This transcript exhibits classic indicators of a "Digital Arrest" coercion scam using fake law enforcement authority, secrecy isolation, and urgent money demands.',
    evidenceExplanation:
      'Multiple high-risk indicators appear together: claiming CBI authority, citing a seized FedEx parcel linked to Aadhaar, demanding secrecy ("do not tell anyone"), and requesting a verification transfer. Indian law enforcement never conducts arrests over video calls or demands verification money.',
    suspiciousPhrases: [
      {
        phrase: 'CBI Cyber Cell officer speaking',
        reason: 'Common impersonation tactic used to trigger immediate obedience.',
        severity: 'high',
      },
      {
        phrase: 'Stay on video call, do not tell anyone',
        reason: 'Forced isolation prevents family members from spotting the deception.',
        severity: 'high',
      },
      {
        phrase: 'transfer Rs. 95,000 for verification',
        reason: 'Government agencies never demand money transfers to verify innocence.',
        severity: 'high',
      },
    ],
    manipulationTechniques: {
      fear: {
        detected: true,
        intensity: 95,
        evidence: ['Aadhaar is linked to a seized FedEx parcel'],
        explanation: 'Creates panic about false criminal involvement.',
      },
      urgency: {
        detected: true,
        intensity: 85,
        evidence: ['Stay on video call'],
        explanation: 'Keeps the target trapped in continuous pressure with no time to verify.',
      },
      authority: {
        detected: true,
        intensity: 94,
        evidence: ['CBI Cyber Cell officer speaking'],
        explanation: 'Uses intimidating federal agency branding.',
      },
      secrecy: {
        detected: true,
        intensity: 92,
        evidence: ['do not tell anyone'],
        explanation: 'Isolates the victim from family support.',
      },
      financialPressure: {
        detected: true,
        intensity: 96,
        evidence: ['transfer Rs. 95,000 for verification'],
        explanation: 'Converts fear directly into an irreversible financial transfer.',
      },
    },
    overallManipulationAssessment:
      'Severe multi-layered psychological manipulation combining authority, fear, secrecy, and financial coercion.',
    potentialConsequences: [
      'Irreversible loss of Rs. 95,000 or entire savings.',
      'Emotional trauma and continued extortion attempts.',
    ],
    recommendedActions: [
      'Disconnect the call immediately.',
      'Do not transfer any funds or share bank details.',
      'Inform a family member right away and verify through official police channels if worried.',
    ],
    shouldOfferEscapeMode: true,
    disclaimer:
      'Sample demonstration scan for educational reference. Live AI scans analyze your own submitted text or screenshots.',
    isDemoSample: true,
  },
  {
    id: 'demo_scan_2',
    timestamp: '2026-12-04T11:05:00.000Z',
    inputType: 'sms',
    extractedText:
      'Dear customer your bank KYC is expired. Update within 2 hours at http://kyc-bank-portal.top or account blocked.',
    riskScore: 86,
    riskLevel: 'CRITICAL',
    scamCategory: 'Bank & KYC Phishing Scam',
    summary:
      'An urgent SMS threatening immediate bank account suspension while directing the user to an unofficial .top phishing link.',
    evidenceExplanation:
      'Combines a 2-hour threat of account blocking with an unverified .top domain that is not an official bank website.',
    suspiciousPhrases: [
      {
        phrase: 'Update within 2 hours',
        reason: 'Artificial countdown intended to rush you into clicking.',
        severity: 'high',
      },
      {
        phrase: 'http://kyc-bank-portal.top',
        reason: 'Unofficial .top domain using unencrypted HTTP.',
        severity: 'high',
      },
    ],
    manipulationTechniques: {
      fear: {
        detected: true,
        intensity: 80,
        evidence: ['account blocked'],
        explanation: 'Threatens sudden loss of access to your money.',
      },
      urgency: {
        detected: true,
        intensity: 88,
        evidence: ['Update within 2 hours'],
        explanation: 'Pressures immediate action without checking with your bank.',
      },
      authority: {
        detected: true,
        intensity: 62,
        evidence: ['bank KYC is expired'],
        explanation: 'Poses as an official banking compliance alert.',
      },
      secrecy: {
        detected: false,
        intensity: 10,
        evidence: [],
        explanation: 'No explicit secrecy demand detected.',
      },
      financialPressure: {
        detected: true,
        intensity: 75,
        evidence: ['http://kyc-bank-portal.top'],
        explanation: 'Phishing forms typically harvest netbanking passwords, PINs, and OTPs.',
      },
    },
    overallManipulationAssessment:
      'High urgency + account suspension fear directing users toward credential harvesting.',
    potentialConsequences: [
      'Theft of netbanking login, debit card PIN, or OTPs.',
      'Unauthorized UPI or bank account withdrawals.',
    ],
    recommendedActions: [
      'Do not tap the link.',
      'Open your official bank app directly or visit your branch to check KYC status.',
    ],
    shouldOfferEscapeMode: true,
    disclaimer:
      'Sample demonstration scan for educational reference. Live AI scans analyze your own submitted text or screenshots.',
    isDemoSample: true,
  },
];

export const DAILY_CYBER_TIPS: Array<Record<Language, string>> = [
  {
    en: 'Indian police, CBI, and courts NEVER conduct "Digital Arrests" on WhatsApp or Skype video calls, and never ask for money to prove innocence.',
    hi: 'भारतीय पुलिस, CBI या अदालत कभी भी व्हाट्सएप या स्काइप वीडियो कॉल पर "डिजिटल अरेस्ट" नहीं करती और न ही बेगुनाही साबित करने के लिए पैसे मांगती है।',
  },
  {
    en: 'Before sending money on an urgent call from a "relative" using a new number, hang up and call their old saved number directly.',
    hi: 'यदि कोई "रिश्तेदार" नए नंबर से पैसे मांगता है, तो फोन काटकर उनके पुराने सेव किए गए नंबर पर खुद कॉल करके पुष्टि करें।',
  },
  {
    en: 'Never install screen-sharing apps like AnyDesk, TeamViewer, or RustDesk when instructed by customer care callers.',
    hi: 'किसी कस्टमर केयर कॉलर के कहने पर कभी भी AnyDesk, TeamViewer या स्क्रीन-शेयरिंग ऐप इंस्टॉल न करें।',
  },
];

export interface RealityCheckScenario {
  id: string;
  claim: Record<Language, string>;
  keyFact: Record<Language, string>;
  steps: Record<Language, string[]>;
}

export const REALITY_CHECK_SCENARIOS: RealityCheckScenario[] = [
  {
    id: 'police',
    claim: {
      en: 'Someone claims to be a police officer / CBI / TRAI official',
      hi: 'कोई व्यक्ति पुलिस अधिकारी / CBI / TRAI अधिकारी होने का दावा करता है',
    },
    keyFact: {
      en: 'Genuine officers issue official written notices and never demand secrecy or instant money transfers over phone or video calls.',
      hi: 'असली अधिकारी लिखित नोटिस देते हैं और फोन या वीडियो कॉल पर कभी भी गोपनीयता या तुरंत पैसे ट्रांसफर करने की मांग नहीं करते।',
    },
    steps: {
      en: [
        'Ask for their full name, rank, police station name, and official landline number—then hang up immediately.',
        'Do NOT call back any mobile number they give you.',
        'Look up your local police station number independently or dial 112 / 1930 to verify if any notice exists.',
        'Tell a family member what happened right away.',
      ],
      hi: [
        'उनका पूरा नाम, पद, थाने का नाम और आधिकारिक लैंडलाइन नंबर पूछें—फिर तुरंत फोन काट दें।',
        'उनके दिए किसी भी मोबाइल नंबर पर वापस कॉल न करें।',
        'अपने नजदीकी पुलिस थाने का नंबर खुद ढूंढें या 112 / 1930 पर पूछें।',
        'तुरंत अपने परिवार के किसी सदस्य को पूरी बात बताएं।',
      ],
    },
  },
  {
    id: 'bank_block',
    claim: {
      en: 'Someone threatens to block my bank account or SIM card',
      hi: 'कोई मेरा बैंक खाता या सिम कार्ड बंद करने की धमकी देता है',
    },
    keyFact: {
      en: 'Banks do not suspend your account within 2 hours unless you click an SMS link or share an OTP.',
      hi: 'बैंक किसी SMS लिंक पर क्लिक न करने या OTP न बताने पर 2 घंटे में खाता बंद नहीं करते।',
    },
    steps: {
      en: [
        'Do not click any link inside the SMS or WhatsApp message.',
        'Open your official banking app directly (never from a message link) to see if there is any real alert.',
        'Call the customer care number printed on the back of your physical debit or credit card.',
        'Visit your bank branch in person if you want to confirm KYC status.',
      ],
      hi: [
        'SMS या व्हाट्सएप में दिए किसी भी लिंक पर क्लिक न करें।',
        'मेन स्क्रीन से अपना आधिकारिक बैंक ऐप खोलकर देखें कि वहां कोई सूचना है या नहीं।',
        'अपने डेबिट या क्रेडिट कार्ड के पीछे लिखे आधिकारिक कस्टमर केयर नंबर पर कॉल करें।',
        'संदेह होने पर अपनी बैंक शाखा में जाकर KYC की पुष्टि करें।',
      ],
    },
  },
  {
    id: 'digital_arrest',
    claim: {
      en: 'Someone says I am under "Digital Arrest"',
      hi: 'कोई कहता है कि मुझे "डिजिटल अरेस्ट" किया गया है',
    },
    keyFact: {
      en: '"Digital Arrest" is completely fake—no Indian law permits arresting anyone on a video call.',
      hi: '"डिजिटल अरेस्ट" पूरी तरह नकली है—भारतीय कानून में वीडियो कॉल पर किसी को गिरफ्तार करने का कोई नियम नहीं है।',
    },
    steps: {
      en: [
        'Disconnect the WhatsApp, Skype, or phone call immediately.',
        'Do not stay in front of the camera or obey orders to lock your room.',
        'Never transfer "bail", "clearance", or "RBI escrow" money.',
        'Report the caller number on cybercrime.gov.in or call 1930.',
      ],
      hi: [
        'व्हाट्सएप, स्काइप या फोन कॉल तुरंत काट दें।',
        'कैमरे के सामने न बैठें और कमरा बंद करने के किसी भी आदेश को न मानें।',
        '"ज़मानत", "वेरिफिकेशन" या "RBI एस्क्रो" के नाम पर कभी पैसे न भेजें।',
        'नंबर की रिपोर्ट 1930 या cybercrime.gov.in पर करें।',
      ],
    },
  },
  {
    id: 'verification_money',
    claim: {
      en: 'Someone demands money for "verification" or refundable deposit',
      hi: 'कोई "वेरिफिकेशन" या वापस मिलने वाले जमा के लिए पैसे मांगता है',
    },
    keyFact: {
      en: 'To RECEIVE money, you never enter a UPI PIN or send a deposit first. Verification never requires sending funds.',
      hi: 'पैसे पाने या जांच पूरी करने के लिए कभी भी UPI PIN नहीं डालना पड़ता और न ही पहले पैसे भेजने होते हैं।',
    },
    steps: {
      en: [
        'Stop immediately—any request to pay first to prove innocence or unlock funds is a major fraud red flag.',
        'Never scan a QR code or approve a UPI "Collect Request" to receive money.',
        'Decline the request and block the contact.',
      ],
      hi: [
        'तुरंत रुक जाएं—बेगुनाही साबित करने या पैसे पाने के लिए पहले भुगतान मांगना बड़ा ठगी संकेत है।',
        'पैसे लेने के लिए कभी भी QR कोड स्कैन न करें और न ही UPI पिन डालें।',
        'मना करें और उस नंबर को ब्लॉक कर दें।',
      ],
    },
  },
  {
    id: 'remote_access',
    claim: {
      en: 'Someone asks me to install remote-access or screen-sharing software',
      hi: 'कोई रिमोट-एक्सेस या स्क्रीन-शेयरिंग ऐप इंस्टॉल करने को कहता है',
    },
    keyFact: {
      en: 'Apps like AnyDesk, TeamViewer, or QuickSupport let strangers see your screen, OTPs, and banking apps live.',
      hi: 'AnyDesk, TeamViewer जैसे ऐप से सामने वाला व्यक्ति आपके फोन की स्क्रीन, OTP और बैंक ऐप लाइव देख सकता है।',
    },
    steps: {
      en: [
        'Refuse to install AnyDesk, TeamViewer, RustDesk, or unknown APK files.',
        'If you already installed one, immediately turn off Wi-Fi/Mobile Data and uninstall the app.',
        'Contact your bank officially to secure your account and change netbanking passwords.',
      ],
      hi: [
        'AnyDesk, TeamViewer या कोई भी अनजान APK फाइल इंस्टॉल करने से साफ मना करें।',
        'यदि पहले से इंस्टॉल कर लिया है, तो तुरंत इंटरनेट बंद करें और ऐप को अनइंस्टॉल करें।',
        'तुरंत अपने बैंक से संपर्क करके पासवर्ड बदलें और खाते की सुरक्षा जांचें।',
      ],
    },
  },
  {
    id: 'family_unfamiliar',
    claim: {
      en: 'Someone claims to be a family member using an unfamiliar number',
      hi: 'कोई अनजान नंबर से परिवार का सदस्य या दोस्त बनकर पैसे मांगता है',
    },
    keyFact: {
      en: 'AI voice cloning can imitate a loved one’s voice from short social media clips—always verify on their real saved number.',
      hi: 'AI वॉइस क्लोनिंग से आपके परिजन की आवाज़ की नकल की जा सकती है—हमेशा उनके पुराने असली नंबर पर कॉल करके पुष्टि करें।',
    },
    steps: {
      en: [
        'Do not send emergency money immediately, even if the voice sounds familiar.',
        'Hang up and call your family member’s regular saved phone number directly.',
        'Ask a personal question only the real family member would know (e.g. a childhood pet or yesterday’s dinner).',
      ],
      hi: [
        'आवाज़ जानी-पहचानी लगने पर भी तुरंत पैसे न भेजें।',
        'फोन काटें और अपने परिजन के पुराने सेव किए गए नंबर पर खुद कॉल करें।',
        'कोई ऐसा निजी सवाल पूछें जिसका जवाब केवल आपका असली परिजन जानता हो।',
      ],
    },
  },
];

export const DEFAULT_TRUSTED_CONTACTS: TrustedContact[] = [
  {
    id: 'tc_1',
    name: 'Aarav Sharma (Son)',
    relationship: 'Son',
    phone: '+91 98XXX XX410',
    preferredChannel: 'WhatsApp',
  },
  {
    id: 'tc_2',
    name: 'Meera Nair (Sister)',
    relationship: 'Sister',
    phone: '+91 97XXX XX822',
    preferredChannel: 'Call',
  },
];

export interface AwarenessLesson {
  id: string;
  title: Record<Language, string>;
  tag: Record<Language, string>;
  summary: Record<Language, string>;
  redFlags: Record<Language, string[]>;
  realExample: Record<Language, string>;
  protectionRule: Record<Language, string>;
}

export const AWARENESS_LESSONS: AwarenessLesson[] = [
  {
    id: 'digital_arrest_lesson',
    title: { en: 'Digital Arrest Scams', hi: 'डिजिटल अरेस्ट स्कैम' },
    tag: { en: 'Video Coercion', hi: 'वीडियो धमकी' },
    summary: {
      en: 'Scammers dress in fake police uniforms on Skype/WhatsApp video calls and claim your Aadhaar or parcel is linked to crime.',
      hi: 'ठग नकली पुलिस वर्दी पहनकर स्काइप या व्हाट्सएप वीडियो कॉल करते हैं और कहते हैं कि आपका आधार या पार्सल अपराध से जुड़ा है।',
    },
    redFlags: {
      en: [
        'Claims you cannot leave the camera frame ("digital arrest").',
        'Forbids telling your spouse, children, or local police.',
        'Demands transfer to an "RBI escrow account" for verification.',
      ],
      hi: [
        'कैमरे के सामने से न हटने ("डिजिटल अरेस्ट") का आदेश।',
        'परिवार या स्थानीय पुलिस को न बताने की धमकी।',
        'जांच के नाम पर "RBI एस्क्रो खाते" में पैसे मांगना।',
      ],
    },
    realExample: {
      en: '"Your FedEx parcel to Thailand has drugs. Stay on video call 24 hours with Mumbai Cyber Cell or pay Rs. 2 Lakh clearance."',
      hi: '"आपके नाम के पार्सल में ड्रग्स मिले हैं। मुंबई साइबर सेल के साथ वीडियो कॉल पर बने रहें या 2 लाख रुपये जमा करें।"',
    },
    protectionRule: {
      en: 'There is NO such thing as Digital Arrest in India. Hang up immediately.',
      hi: 'भारत में डिजिटल अरेस्ट जैसी कोई चीज़ नहीं होती। तुरंत कॉल काटें।',
    },
  },
  {
    id: 'fake_police_lesson',
    title: { en: 'Fake Police & CBI Impersonation', hi: 'नकली पुलिस और CBI अधिकारी' },
    tag: { en: 'Authority Trap', hi: 'नकली अधिकारी' },
    summary: {
      en: 'Fraudsters use fake FIR PDFs, forged Supreme Court seals, and loud authoritative voices to force panic.',
      hi: 'ठग नकली FIR कागज़, जाली सरकारी मुहर और रौबदार आवाज़ का इस्तेमाल करके लोगों को डराते हैं।',
    },
    redFlags: {
      en: [
        'Sends arrest warrant PDFs on WhatsApp.',
        'Uses international numbers or VoIP callers claiming to be CBI.',
        'Threatens immediate bank freeze unless paid in minutes.',
      ],
      hi: [
        'व्हाट्सएप पर गिरफ्तारी वारंट की PDF भेजना।',
        'विदेशी या इंटरनेट नंबर से CBI अधिकारी बनकर बात करना।',
        'कुछ ही मिनटों में बैंक खाता सीज़ करने की धमकी देना।',
      ],
    },
    realExample: {
      en: '"I am Inspector Deshmukh from CBI. Your arrest warrant is signed—settle the fine now to avoid media shame."',
      hi: '"मैं CBI से इंस्पेक्टर बोल रहा हूँ। आपका वारंट निकल चुका है, बदनामी से बचने के लिए अभी जुर्माना भरें।"',
    },
    protectionRule: {
      en: 'Real law enforcement never settles criminal cases via UPI or bank transfer.',
      hi: 'असली पुलिस या CBI कभी भी UPI या बैंक ट्रांसफर से मामला रफा-दफा नहीं करती।',
    },
  },
  {
    id: 'bank_kyc_lesson',
    title: { en: 'Bank & KYC Suspension Fraud', hi: 'बैंक और KYC फ्रॉड' },
    tag: { en: 'SMS Phishing', hi: 'नकली SMS' },
    summary: {
      en: 'Messages warn that your bank account, PAN, or FASTag will stop working today unless you click a link.',
      hi: 'मैसेज में डराया जाता है कि लिंक पर क्लिक करके KYC अपडेट न करने पर आज ही बैंक खाता बंद हो जाएगा।',
    },
    redFlags: {
      en: [
        'Lookalike web links like sbi-kyc-update.xyz instead of official bank domains.',
        'Asks for ATM PIN, CVV, or 6-digit OTP on a web form.',
        'Caller offers to "help" by sending AnyDesk link.',
      ],
      hi: [
        'असली बैंक वेबसाइट की जगह sbi-kyc-update.xyz जैसे नकली लिंक।',
        'फॉर्म में ATM PIN, CVV या 6 अंकों का OTP मांगना।',
        'मदद के नाम पर AnyDesk डाउनलोड करवाना।',
      ],
    },
    realExample: {
      en: '"Your HDFC NetBanking will expire in 3 hours. Update PAN immediately at bit.ly/hdfc-kyc99."',
      hi: '"आपकी बैंकिंग सेवा 3 घंटे में बंद हो जाएगी। तुरंत इस लिंक पर PAN अपडेट करें।"',
    },
    protectionRule: {
      en: 'Always open your official bank app directly—never click KYC links in SMS.',
      hi: 'हमेशा अपना आधिकारिक बैंक ऐप खोलें—SMS में आए KYC लिंक पर कभी क्लिक न करें।',
    },
  },
  {
    id: 'ai_voice_lesson',
    title: { en: 'AI Voice Cloning & Family Emergency', hi: 'AI आवाज़ नकल और फर्जी आपातकाल' },
    tag: { en: 'AI Impersonation', hi: 'AI आवाज़ क्लोनिंग' },
    summary: {
      en: 'Using just a few seconds of audio from Instagram or YouTube, scammers clone a loved one’s voice asking for urgent hospital or accident money.',
      hi: 'सोशल मीडिया के छोटे वीडियो से आवाज़ लेकर ठग आपके परिजन की आवाज़ की नकल करते हैं और एक्सीडेंट या अस्पताल के नाम पर पैसे मांगते हैं।',
    },
    redFlags: {
      en: [
        'Calls from an unknown number with urgent crying or background noise.',
        'Refuses to stay on line so you cannot verify with other relatives.',
        'Demands instant UPI transfer to a "friend" or "doctor" ID.',
      ],
      hi: [
        'अनजान नंबर से घबराई हुई आवाज़ में तुरंत पैसे मांगना।',
        'दूसरे रिश्तेदारों से बात करने से रोकना।',
        'किसी अनजान "डॉक्टर" या "दोस्त" के UPI पर पैसे भेजने को कहना।',
      ],
    },
    realExample: {
      en: '"Mom, my phone broke after an accident! Please send Rs. 35,000 to this ambulance UPI ID immediately!"',
      hi: '"मम्मी मेरा एक्सीडेंट हो गया है, फोन टूट गया! तुरंत इस UPI पर 35,000 रुपये भेज दो!"',
    },
    protectionRule: {
      en: 'Hang up and call your family member’s regular saved number before sending any rupee.',
      hi: 'कोई भी पैसा भेजने से पहले फोन काटकर अपने परिजन के असली सेव किए नंबर पर कॉल करें।',
    },
  },
  {
    id: 'phishing_lesson',
    title: { en: 'Phishing Links & Fake Apps', hi: 'फिशिंग लिंक और नकली ऐप्स' },
    tag: { en: 'Malicious Links', hi: 'खतरनाक लिंक' },
    summary: {
      en: 'Deceptive links imitate electricity boards, courier deliveries, or government subsidies to steal credentials or install malicious APKs.',
      hi: 'बिजली बिल, कूरियर डिलीवरी या सरकारी योजना के नाम पर नकली लिंक और खतरनाक APK फाइलें भेजी जाती हैं।',
    },
    redFlags: {
      en: [
        'APK files sent directly inside WhatsApp chats (e.g. "RTO_Challan.apk").',
        'Misspelled domain names or extra hyphens (e.g. indiapost-track-fee.top).',
        'Asks for Rs. 5 or Rs. 10 "redelivery fee" by entering card details.',
      ],
      hi: [
        'व्हाट्सएप में सीधे APK फाइल भेजना (जैसे "E-Challan.apk")।',
        'वेबसाइट के नाम में गलत स्पेलिंग या अतिरिक्त शब्द।',
        'डिलीवरी के नाम पर 5 या 10 रुपये कार्ड से भरने को कहना।',
      ],
    },
    realExample: {
      en: '"Your electricity will be cut tonight at 9:30 PM because last month bill was not updated. Download BESCOM_Pay.apk."',
      hi: '"पिछला बिजली बिल अपडेट न होने के कारण आज रात 9:30 बजे बिजली कट जाएगी। यह ऐप डाउनलोड करें।"',
    },
    protectionRule: {
      en: 'Never install .apk files from WhatsApp or SMS; only use official Google Play / App Store.',
      hi: 'व्हाट्सएप या SMS से मिली कोई भी .apk फाइल कभी इंस्टॉल न करें।',
    },
  },
  {
    id: 'investment_lesson',
    title: { en: 'Task & High-Return Investment Fraud', hi: 'नौकरी और मुनाफे का लालच' },
    tag: { en: 'Financial Trap', hi: 'निवेश धोखाधड़ी' },
    summary: {
      en: 'Scammers pay small initial rewards for liking YouTube videos or joining Telegram trading groups, then trap victims into depositing lakhs.',
      hi: 'पहले वीडियो लाइक करने या टेलीग्राम ग्रुप में छोटे-मोटे पैसे देते हैं, फिर बड़े मुनाफे का लालच देकर लाखों रुपये जमा करवा लेते हैं।',
    },
    redFlags: {
      en: [
        'Promises guaranteed 20%–30% weekly or daily profits.',
        'Requires depositing "prepaid task money" to unlock higher earnings.',
        'Fake trading dashboards showing imaginary profit numbers.',
      ],
      hi: [
        'हर हफ्ते या रोज़ 20%-30% पक्के मुनाफे का वादा।',
        'कमाई निकालने के लिए पहले "प्रीपेड टास्क" में पैसे जमा करने की शर्त।',
        'नकली ऐप में बड़ा मुनाफा दिखाना लेकिन निकालने न देना।',
      ],
    },
    realExample: {
      en: '"Earn Rs. 5,000 daily from home! Complete 3 prepaid merchant tasks of Rs. 25,000 to withdraw your Rs. 68,000 bonus."',
      hi: '"घर बैठे रोज़ 5,000 कमाएं! अपना बोनस निकालने के लिए 25,000 रुपये का टास्क पूरा करें।"',
    },
    protectionRule: {
      en: 'Legitimate jobs never ask you to pay money to earn salary or unlock commissions.',
      hi: 'कोई भी असली नौकरी वेतन या कमीशन पाने के लिए आपसे पैसे जमा करने को नहीं कहती।',
    },
  },
];

export interface QuizQuestion {
  id: string;
  question: Record<Language, string>;
  options: Array<{ text: Record<Language, string>; isCorrect: boolean }>;
  explanation: Record<Language, string>;
}

export const AWARENESS_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    question: {
      en: 'A person in a police uniform on WhatsApp video call says you are under "Digital Arrest" and must not tell your family. What should you do?',
      hi: 'व्हाट्सएप वीडियो कॉल पर पुलिस वर्दी में कोई व्यक्ति कहता है कि आप "डिजिटल अरेस्ट" में हैं और परिवार को न बताएं। आपको क्या करना चाहिए?',
    },
    options: [
      {
        text: {
          en: 'Stay on the video call and transfer verification money to stay safe',
          hi: 'वीडियो कॉल पर बने रहें और सुरक्षा के लिए वेरिफिकेशन पैसे भेज दें',
        },
        isCorrect: false,
      },
      {
        text: {
          en: 'Hang up immediately, talk to family, and verify via official channels',
          hi: 'तुरंत कॉल काटें, परिवार को बताएं और आधिकारिक नंबर से जांच करें',
        },
        isCorrect: true,
      },
      {
        text: {
          en: 'Send a photo of your Aadhaar card to prove innocence',
          hi: 'बेगुनाही साबित करने के लिए आधार कार्ड की फोटो भेजें',
        },
        isCorrect: false,
      },
    ],
    explanation: {
      en: 'Indian law has no concept of "Digital Arrest". Disconnecting immediately and telling family breaks the scammer’s trap.',
      hi: 'भारतीय कानून में "डिजिटल अरेस्ट" जैसी कोई चीज नहीं है। कॉल काटकर परिवार को बताना सबसे सुरक्षित कदम है।',
    },
  },
  {
    id: 'q2',
    question: {
      en: 'You receive an SMS: "Bank account will be blocked in 2 hours. Update KYC at sbi-update-portal.xyz". What is the safest action?',
      hi: 'आपको SMS आता है: "2 घंटे में बैंक खाता बंद होगा, sbi-update-portal.xyz पर KYC करें।" सबसे सुरक्षित कदम क्या है?',
    },
    options: [
      {
        text: {
          en: 'Ignore the link and check directly inside your official bank app or branch',
          hi: 'लिंक को अनदेखा करें और सीधे आधिकारिक बैंक ऐप या शाखा से जांचें',
        },
        isCorrect: true,
      },
      {
        text: {
          en: 'Click the link quickly before 2 hours pass',
          hi: '2 घंटे बीतने से पहले जल्दी से लिंक पर क्लिक करें',
        },
        isCorrect: false,
      },
      {
        text: {
          en: 'Reply with your PAN number via SMS',
          hi: 'SMS के जवाब में अपना पैन नंबर भेज दें',
        },
        isCorrect: false,
      },
    ],
    explanation: {
      en: 'Scammers create 2-hour panic deadlines and lookalike domains (.xyz). Never log in through SMS links.',
      hi: 'ठग 2 घंटे की झूठी जल्दबाज़ी और नकली वेबसाइट (.xyz) बनाते हैं। SMS के लिंक से कभी लॉगिन न करें।',
    },
  },
  {
    id: 'q3',
    question: {
      en: 'An unknown number calls using what sounds like your son’s voice asking for Rs. 40,000 urgently for an accident. What should you do first?',
      hi: 'एक अनजान नंबर से आपके बेटे जैसी आवाज़ में एक्सीडेंट के लिए तुरंत 40,000 रुपये मांगे जाते हैं। पहले क्या करें?',
    },
    options: [
      {
        text: {
          en: 'Send Rs. 40,000 immediately because the voice sounds real',
          hi: 'आवाज़ असली लग रही है इसलिए तुरंत 40,000 रुपये भेज दें',
        },
        isCorrect: false,
      },
      {
        text: {
          en: 'Hang up and call your son’s regular saved number to verify directly',
          hi: 'कॉल काटें और बेटे के पुराने सेव किए गए नंबर पर खुद कॉल करके जांचें',
        },
        isCorrect: true,
      },
      {
        text: {
          en: 'Ask them to send an AnyDesk link to check your balance',
          hi: 'बैलेंस देखने के लिए उनसे AnyDesk लिंक भेजने को कहें',
        },
        isCorrect: false,
      },
    ],
    explanation: {
      en: 'AI voice cloning can imitate loved ones from short social clips. Always call their saved number independently.',
      hi: 'AI से आवाज़ की नकल की जा सकती है। हमेशा उनके पुराने असली नंबर पर कॉल करके पुष्टि करें।',
    },
  },
  {
    id: 'q4',
    question: {
      en: 'If money was lost in an online scam in India, which official national helpline should you call immediately?',
      hi: 'यदि भारत में ऑनलाइन ठगी में पैसे कट जाएं, तो तुरंत किस आधिकारिक राष्ट्रीय हेल्पलाइन पर कॉल करना चाहिए?',
    },
    options: [
      {
        text: { en: '1930 and cybercrime.gov.in', hi: '1930 और cybercrime.gov.in' },
        isCorrect: true,
      },
      {
        text: { en: 'A number found in WhatsApp forwards', hi: 'व्हाट्सएप फॉरवर्ड में मिला कोई नंबर' },
        isCorrect: false,
      },
      {
        text: { en: 'Wait 7 days before informing your bank', hi: 'बैंक को बताने से पहले 7 दिन इंतज़ार करें' },
        isCorrect: false,
      },
    ],
    explanation: {
      en: 'Calling 1930 quickly and reporting on cybercrime.gov.in (along with contacting your bank) improves the chance of freezing fraudulent transfers.',
      hi: 'तुरंत 1930 पर कॉल करने और cybercrime.gov.in पर शिकायत करने से धोखाधड़ी वाले पैसों को रोकने में मदद मिलती है।',
    },
  },
];
