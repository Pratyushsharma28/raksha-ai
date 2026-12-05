export type Language = 'en' | 'hi';

export type InputType =
  | 'sms'
  | 'whatsapp'
  | 'email'
  | 'call_transcript'
  | 'social_media'
  | 'screenshot';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type AppSection =
  | 'dashboard'
  | 'detector'
  | 'manipulation'
  | 'escape'
  | 'reality_check'
  | 'family_sos'
  | 'url_checker'
  | 'awareness'
  | 'reporting';

export interface ManipulationIndicator {
  detected: boolean;
  intensity: number; // 0-100
  evidence: string[];
  explanation: string;
}

export interface ManipulationBreakdown {
  fear: ManipulationIndicator;
  urgency: ManipulationIndicator;
  authority: ManipulationIndicator;
  secrecy: ManipulationIndicator;
  financialPressure: ManipulationIndicator;
}

export interface SuspiciousPhrase {
  phrase: string;
  reason: string;
  severity: 'low' | 'medium' | 'high';
}

export interface ScamAnalysisResult {
  id: string;
  timestamp: string;
  inputType: InputType;
  extractedText: string;
  riskScore: number;
  riskLevel: RiskLevel;
  scamCategory: string;
  summary: string;
  evidenceExplanation: string;
  suspiciousPhrases: SuspiciousPhrase[];
  manipulationTechniques: ManipulationBreakdown;
  overallManipulationAssessment: string;
  potentialConsequences: string[];
  recommendedActions: string[];
  shouldOfferEscapeMode: boolean;
  disclaimer: string;
  isDemoSample?: boolean;
}

export interface UrlCheckFinding {
  check: string;
  status: 'flagged' | 'caution' | 'neutral';
  detail: string;
}

export interface UrlAnalysisResult {
  submittedUrl: string;
  normalizedHost: string;
  protocol: string;
  riskScore: number;
  riskClassification: 'NO_OBVIOUS_RED_FLAGS' | 'SUSPICIOUS' | 'HIGH_RISK' | 'CRITICAL_RISK';
  summary: string;
  structuralFindings: UrlCheckFinding[];
  lookalikeAssessment: string;
  recommendations: string[];
  safetyDisclaimer: string;
}

export interface TrustedContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  preferredChannel: 'WhatsApp' | 'SMS' | 'Call';
}

export interface SosLogEntry {
  id: string;
  timestamp: string;
  contactName: string;
  channel: string;
  incidentCategory: string;
  messagePreview: string;
  isDemo: true;
}
