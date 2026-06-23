export type Page = 'landing' | 'dashboard' | 'workspace' | 'settings';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface RedFlag {
  clause_title: string;
  risk_level: RiskLevel;
  plain_language_explanation: string;
  recommended_fix: string;
}

export interface ClauseAnalysis {
  clause_id: string;
  clause_title: string;
  original_text: string;
  simplified_explanation: string;
  risk_level: RiskLevel;
  risk_score: number; // 1-10
  reasoning: string;
  suggested_fix: string;
}

export interface Pass1Result {
  contract_type: string;
  parties: string[];
  effective_date: string;
  jurisdiction: string;
  governing_law: string;
  clause_count: number;
  structure_summary: string;
}

export interface Pass2Result {
  clauses: ClauseAnalysis[];
  missing_protections: {
    protection: string;
    explanation: string;
  }[];
  conflicts: {
    clause_a: string;
    clause_b: string;
    explanation: string;
  }[];
}

export interface Pass3Result {
  final_decision: 'SIGN' | 'NEGOTIATE' | 'ESCALATE';
  letter_grade: 'A' | 'B' | 'C' | 'D' | 'F';
  percentage_score: number; // 0-100
  verdict: string;
  risk_breakdown: Record<RiskLevel, number>; // percentages
  top_priority_actions: string[];
}

export interface AnalysisResult {
  pass1: Pass1Result;
  pass2: Pass2Result;
  pass3: Pass3Result;
  
  // Backward compatibility fields
  metadata: {
    parties: string;
    effective_date: string;
    compensation: string;
  };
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
  letterGrade?: 'A' | 'B' | 'C' | 'D' | 'F';
  decision?: 'SIGN' | 'NEGOTIATE' | 'ESCALATE';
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

export interface NegotiationKitItem {
  clause_id: string;
  clause_title: string;
  original_text: string;
  alternative_text: string;
  talking_points: string[];
  fallback_position: string;
}

export interface OutcomeSimulationItem {
  clause_id: string;
  clause_title: string;
  original_text: string;
  worst_case: string;
  likely_case: string;
  best_case: string;
  what_triggers_this: string;
}

export interface LawyerProfile {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  price: number;
  verified: boolean;
}

export interface TrustCertificate {
  certificate_id: string;
  contract_title: string;
  review_date: string;
  lawyer_name: string;
  lawyer_credentials: string;
  verified_stamp: string;
  html_content: string;
}
