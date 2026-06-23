export type Page = 'landing' | 'dashboard' | 'workspace' | 'settings' | 'lawyers';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type Decision = 'SIGN' | 'NEGOTIATE' | 'ESCALATE';

export type LetterGrade = 'A' | 'B' | 'C' | 'D' | 'F';

// ===== ENHANCED CLAUSE DISPLAY =====
export interface Clause {
  clause_number: string;
  title: string;
  original_text: string;
  simplified_explanation: string;
  risk_level: RiskLevel;
  risk_score: number;
  reasoning: string;
  suggested_fix: string;
}

// ===== 3-PASS PIPELINE RESULTS =====
export interface Pass1Result {
  contract_type: string;
  contract_type_confidence: number;
  parties: { name: string; role: string }[];
  effective_date: string;
  governing_law: string;
  jurisdiction: string;
  total_clauses: number;
  clause_structure: { clause_number: string; title: string }[];
  summary: string;
}

export interface Pass2Result {
  clauses: Clause[];
  missing_protections: string[];
  conflicts: { clause_a: string; clause_b: string; description: string }[];
}

export interface Pass3Result {
  letter_grade: LetterGrade;
  percentage_score: number;
  verdict: string;
  decision: Decision;
  decision_reasoning: string;
  confidence_level: number;
  protections_in_place: string[];
  clauses_to_push_back: string[];
  priority_actions: string[];
  risk_breakdown: { low: number; medium: number; high: number; critical: number };
}

export interface PipelineResult {
  pass1: Pass1Result;
  pass2: Pass2Result;
  pass3: Pass3Result;
  contract_text: string;
}

// ===== NEGOTIATION ENGINE =====
export interface NegotiationResult {
  alternative_clause: string;
  talking_points: string[];
  fallback_position: string;
}

// ===== OUTCOME SIMULATOR =====
export interface SimulationResult {
  worst_case: string;
  likely_case: string;
  best_case: string;
  trigger: string;
}

// ===== CHATBOT =====
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

// ===== LAWYER MARKETPLACE =====
export interface Lawyer {
  id: string;
  name: string;
  specialization: string;
  yearsExperience: number;
  rating: number;
  pricePerConsultation: number;
  verified: boolean;
  responseTime: string;
  credentials: string;
}

export interface TrustCertificate {
  certificate_id: string;
  contract_title: string;
  review_date: string;
  lawyer_name: string;
  lawyer_credentials: string;
  risk_grade: string;
  verified: boolean;
  issued_at: string;
}

// ===== LEGACY / COMPAT =====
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
  | 'pass1'
  | 'pass2'
  | 'pass3'
  | 'done'
  | 'error';
