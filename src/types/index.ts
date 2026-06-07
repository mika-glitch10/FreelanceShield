export type Page = 'landing' | 'dashboard' | 'workspace' | 'settings';

export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export interface RedFlag {
  clause_title: string;
  risk_level: RiskLevel;
  plain_language_explanation: string;
  recommended_fix: string;
}

export interface AnalysisMetadata {
  parties: string;
  effective_date: string;
  compensation: string;
}

export interface AnalysisResult {
  metadata: AnalysisMetadata;
  deliverables: string[];
  red_flags: RedFlag[];
  counter_offer_email: string;
}

export interface PastContract {
  id: string;
  filename: string;
  analyzedAt: string;
  riskScore: number;
  clientName: string;
}

export type Jurisdiction =
  | 'california'
  | 'new_york'
  | 'texas'
  | 'florida'
  | 'india'
  | 'uk'
  | 'canada'
  | 'australia';

export interface UserSettings {
  homeJurisdiction: Jurisdiction;
  clientJurisdiction: Jurisdiction;
  displayName: string;
  email: string;
}

export type LoadingStage =
  | 'idle'
  | 'reading'
  | 'checking_laws'
  | 'identifying_risks'
  | 'done';
