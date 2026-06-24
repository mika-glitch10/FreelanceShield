import { useState, useEffect, useRef } from 'react';
import {
  FileText, AlertTriangle, MessageSquare, ChevronDown, ChevronUp, Copy,
  Check, ArrowLeft, Sparkles, Shield, HelpCircle, UserCheck,
  Send, Loader2, Star, Filter, Download, Award, FileCheck, CheckCircle
} from 'lucide-react';
import type { Page, RiskLevel, AnalysisResult, ClauseAnalysis, LawyerProfile, TrustCertificate, NegotiationKitItem, OutcomeSimulationItem, PipelineResult, Decision } from '../../types';
import { mockDocumentText } from '../../data/mockData';
import { generateNegotiationKit, simulateOutcomes, generateCertificate, askContractQuestionStream } from '../../lib/api';

interface WorkspaceProps {
  onNavigate: (page: Page) => void;
  pipeline: PipelineResult;
  contractText: string;
}

type WorkspaceTab = 'overview' | 'clauses' | 'negotiation' | 'simulator' | 'chat' | 'lawyers';

const LAWYERS: LawyerProfile[] = [
  { id: '1', name: 'Sophia Martinez, Esq.', specialization: 'NDA', experience: 8, rating: 4.9, price: 150, verified: true },
  { id: '2', name: 'Jonathan Vance, Esq.', specialization: 'Freelance', experience: 12, rating: 4.8, price: 200, verified: true },
  { id: '3', name: 'Elena Rostova, Esq.', specialization: 'IP', experience: 10, rating: 5.0, price: 250, verified: true },
  { id: '4', name: 'Marcus Sterling, Esq.', specialization: 'Employment', experience: 15, rating: 4.7, price: 300, verified: true },
  { id: '5', name: 'Aisha Rahman, Esq.', specialization: 'Freelance', experience: 6, rating: 4.6, price: 120, verified: true },
  { id: '6', name: 'Liam O\'Connor, Esq.', specialization: 'NDA', experience: 9, rating: 4.8, price: 180, verified: true },
];

function RiskBadge({ risk }: { risk: RiskLevel }) {
  const styles: Record<RiskLevel, string> = {
    CRITICAL: 'bg-red-950/40 text-red-500 border-red-500/50',
    HIGH: 'bg-red-500/15 text-red-400 border-red-500/30',
    MEDIUM: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    LOW: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  };
  return (
    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${styles[risk]}`}>
      {risk}
    </span>
  );
}

// 1. Overview Tab Component
function OverviewTab({ analysis }: { analysis: AnalysisResult }) {
  const { pass3, pass1 } = analysis;
  const decision = (pass3?.final_decision || 'NEGOTIATE') as Decision;
  const grade = pass3?.letter_grade || 'C';
  const score = pass3?.percentage_score || 50;
  const verdict = pass3?.verdict || 'This contract is average risk.';
  const breakdown = pass3?.risk_breakdown || { LOW: 50, MEDIUM: 30, HIGH: 20, CRITICAL: 0 };
  const actions = pass3?.top_priority_actions || [];

  const gradeColors: Record<string, string> = {
    A: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    B: 'text-lime-400 border-lime-500/30 bg-lime-500/10',
    C: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10',
    D: 'text-orange-400 border-orange-500/30 bg-orange-500/10',
    F: 'text-red-400 border-red-500/30 bg-red-500/10',
  };

  const decisionCards = {
    SIGN: {
      title: '✅ SIGN',
      subtitle: 'This contract is safe to sign as-is.',
      style: 'border-emerald-500/30 bg-emerald-950/10 text-emerald-200',
      description: 'Standard protective clauses are present, liabilities are mutual and balanced, and no restrictive non-compete clauses were identified. Freelancer confidence level is high.'
    },
    NEGOTIATE: {
      title: '⚠️ NEGOTIATE',
      subtitle: 'Do not sign yet. Request changes first.',
      style: 'border-amber-500/30 bg-amber-950/10 text-amber-200',
      description: 'Contains high payment terms (Net-60/90), unbalanced revisions or uncapped liability limits. Specific amendments are advised to protect your cash flow and IP.'
    },
    ESCALATE: {
      title: '🚨 ESCALATE',
      subtitle: 'Do not sign. Seek legal counsel immediately.',
      style: 'border-red-500/30 bg-red-950/10 text-red-200',
      description: 'Contains critical risk items such as broad, unenforceable non-competes, complete IP forfeitures without payment protection, or unlimited unilateral indemnifications.'
    }
  };

  const activeCard = decisionCards[decision];

  return (
    <div className="space-y-6">
      {/* Grade and Verdict Row */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className={`border rounded-2xl p-6 flex flex-col items-center justify-center text-center ${gradeColors[grade]}`}>
          <span className="text-sm font-semibold tracking-wide uppercase text-slate-400 mb-1">Contract Grade</span>
          <span className="text-6xl font-black mb-2">{grade}</span>
          <span className="text-lg font-bold">{score}/100 Score</span>
        </div>

        <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Verdict</span>
          <p className="text-white text-lg font-semibold leading-relaxed mb-4">"{verdict}"</p>
          <div className="flex gap-2 text-xs">
            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Type: {pass1?.contract_type}</span>
            <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Jurisdiction: {pass1?.jurisdiction}</span>
          </div>
        </div>
      </div>

      {/* Decision Card */}
      <div className={`border rounded-2xl p-6 border-l-4 ${activeCard.style}`}>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xl font-bold tracking-wide">{activeCard.title}</span>
        </div>
        <p className="font-semibold text-white mb-2">{activeCard.subtitle}</p>
        <p className="text-sm text-slate-300 leading-relaxed">{activeCard.description}</p>
      </div>

      {/* Risk Level Breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h4 className="text-slate-300 font-semibold text-sm mb-4">Clause Risk Distribution</h4>
        <div className="flex h-4 rounded-full overflow-hidden mb-4">
          <div className="bg-emerald-500" style={{ width: `${breakdown.LOW}%` }} title={`Low: ${breakdown.LOW}%`} />
          <div className="bg-amber-500" style={{ width: `${breakdown.MEDIUM}%` }} title={`Medium: ${breakdown.MEDIUM}%`} />
          <div className="bg-red-500" style={{ width: `${breakdown.HIGH}%` }} title={`High: ${breakdown.HIGH}%`} />
          <div className="bg-purple-600" style={{ width: `${breakdown.CRITICAL}%` }} title={`Critical: ${breakdown.CRITICAL}%`} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-slate-400">Low Risk: <strong>{breakdown.LOW}%</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-slate-400">Medium Risk: <strong>{breakdown.MEDIUM}%</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="text-slate-400">High Risk: <strong>{breakdown.HIGH}%</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
            <span className="text-slate-400">Critical Risk: <strong>{breakdown.CRITICAL}%</strong></span>
          </div>
        </div>
      </div>

      {/* Top Priority Actions */}
      {actions.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h4 className="text-slate-200 font-bold text-sm uppercase tracking-wider">Top 3 Priority Actions</h4>
          </div>
          <ul className="space-y-3">
            {actions.map((action, idx) => (
              <li key={idx} className="flex gap-3 text-slate-300 text-sm">
                <span className="flex-shrink-0 w-6 h-6 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center text-xs font-bold text-slate-400">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{action}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// 2. Clauses Tab Component
function ClausesTab({ clauses }: { clauses: ClauseAnalysis[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const borderStyles: Record<RiskLevel, string> = {
    CRITICAL: 'border-purple-600/30 bg-purple-950/5 hover:border-purple-500/50',
    HIGH: 'border-red-500/30 bg-red-950/5 hover:border-red-500/50',
    MEDIUM: 'border-amber-500/30 bg-amber-950/5 hover:border-amber-500/50',
    LOW: 'border-emerald-500/30 bg-emerald-950/5 hover:border-emerald-500/50',
  };

  return (
    <div className="space-y-3">
      {clauses.map((clause) => {
        const isExpanded = expandedId === clause.clause_id;
        return (
          <div
            key={clause.clause_id}
            className={`border rounded-xl overflow-hidden transition-all duration-200 ${borderStyles[clause.risk_level]}`}
          >
            <button
              onClick={() => setExpandedId(isExpanded ? null : (clause.clause_id ?? null))}
              className="w-full text-left p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 flex-wrap">
                <RiskBadge risk={clause.risk_level} />
                <span className="text-white font-bold text-sm">{clause.clause_title}</span>
                <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">Risk Score: {clause.risk_score}/10</span>
              </div>
              <div>
                {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </div>
            </button>

            {isExpanded && (
              <div className="px-4 pb-4 pt-0 space-y-4 border-t border-slate-800/40">
                <div className="mt-3">
                  <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1.5">Original Contract Text (Verbatim)</p>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-red-200/90 font-mono text-xs leading-relaxed">
                    {clause.original_text}
                  </div>
                </div>

                <div>
                  <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Simplified Explanation</p>
                  <p className="text-slate-300 text-sm leading-relaxed">{clause.simplified_explanation}</p>
                </div>

                <div>
                  <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Why This Carries Risk</p>
                  <p className="text-slate-300 text-sm leading-relaxed">{clause.reasoning}</p>
                </div>

                <div className="bg-blue-950/20 border border-blue-900/30 rounded-lg p-4">
                  <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Suggested Fix</p>
                  <p className="text-blue-200 text-sm leading-relaxed font-mono">{clause.suggested_fix}</p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// 3. Negotiation Kit Tab Component
function NegotiationKitTab({ clauses }: { clauses: ClauseAnalysis[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [kits, setKits] = useState<Record<string, NegotiationKitItem>>({});
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const riskClauses = clauses.filter(c => c.risk_level === 'MEDIUM' || c.risk_level === 'HIGH' || c.risk_level === 'CRITICAL');

  const handleExpand = async (clause: ClauseAnalysis) => {
    if (clause.clause_id && expandedId === clause.clause_id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(clause.clause_id ?? null);

    // If kit not in state cache, fetch from API
    if (clause.clause_id && !kits[clause.clause_id]) {
      setLoadingId(clause.clause_id);
      try {
        const result = await generateNegotiationKit(clause.clause_title || '', clause.original_text, clause.risk_level);
        setKits(prev => ({ ...prev, [clause.clause_id || '']: result }));
      } catch (err) {
        console.error('Failed to load negotiation kit', err);
      } finally {
        setLoadingId(null);
      }
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <h3 className="text-slate-200 font-semibold text-sm mb-1 flex items-center gap-2">
          <Award className="w-4 h-4 text-blue-400" />
          Negotiation Kit
        </h3>
        <p className="text-slate-400 text-xs leading-relaxed">
          Below are customized alternative clauses, client talking points, and compromise positions for all moderate to high-risk clauses.
        </p>
      </div>

      {riskClauses.length === 0 ? (
        <div className="text-center py-8 text-slate-500 text-sm">No medium/high/critical risk clauses to negotiate!</div>
      ) : (
        <div className="space-y-3">
          {riskClauses.map((clause) => {
            const isExpanded = expandedId === clause.clause_id;
            const kit = clause.clause_id ? kits[clause.clause_id] : undefined;
            const isLoading = clause.clause_id && loadingId === clause.clause_id;

            return (
              <div key={clause.clause_id} className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/40">
                <button
                  onClick={() => handleExpand(clause)}
                  className="w-full text-left p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <RiskBadge risk={clause.risk_level} />
                    <span className="text-slate-200 font-bold text-sm">{clause.clause_title}</span>
                  </div>
                  <div>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-0 border-t border-slate-800/50 space-y-4">
                    {isLoading ? (
                      <div className="py-8 flex flex-col items-center justify-center text-xs text-slate-400 gap-2">
                        <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
                        Generating counter terms...
                      </div>
                    ) : kit ? (
                      <div className="space-y-4 mt-3">
                        {/* Alternative Clause */}
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Proposed Alternative Clause</span>
                            <button
                              onClick={() => copyToClipboard(kit.alternative_text, `${clause.clause_id}-alt`)}
                              className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded"
                            >
                              {copiedId === `${clause.clause_id}-alt` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              Copy Clause
                            </button>
                          </div>
                          <p className="bg-slate-950 text-slate-200 font-mono text-xs p-3 rounded-lg border border-slate-800 leading-relaxed">
                            {kit.alternative_text}
                          </p>
                        </div>

                        {/* Talking Points */}
                        <div>
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">Talking Points for Client</span>
                          <ul className="space-y-1.5">
                            {kit.talking_points?.map((point: string, index: number) => (
                              <li key={index} className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 flex items-start justify-between gap-3">
                                <span className="text-xs text-slate-300 leading-relaxed">• {point}</span>
                                <button
                                  onClick={() => copyToClipboard(point, `${clause.clause_id}-point-${index}`)}
                                  className="text-slate-500 hover:text-white flex-shrink-0 mt-0.5"
                                >
                                  {copiedId === `${clause.clause_id}-point-${index}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Fallback Position */}
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider">Fallback / Compromise Position</span>
                            <button
                              onClick={() => copyToClipboard(kit.fallback_position, `${clause.clause_id}-fall`)}
                              className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded"
                            >
                              {copiedId === `${clause.clause_id}-fall` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              Copy Fallback
                            </button>
                          </div>
                          <p className="bg-slate-950 text-slate-300 font-mono text-xs p-3 rounded-lg border border-slate-800/80 leading-relaxed">
                            {kit.fallback_position}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-6 text-red-400 text-xs">Failed to load counter offer data.</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// 4. Outcome Simulator Tab Component
function OutcomeSimulatorTab({ clauses }: { clauses: ClauseAnalysis[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [simulations, setSimulations] = useState<Record<string, OutcomeSimulationItem>>({});
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const riskClauses = clauses.filter(c => c.risk_level === 'MEDIUM' || c.risk_level === 'HIGH' || c.risk_level === 'CRITICAL');

  const handleExpand = async (clause: ClauseAnalysis) => {
    if (clause.clause_id && expandedId === clause.clause_id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(clause.clause_id ?? null);

    if (clause.clause_id && !simulations[clause.clause_id]) {
      setLoadingId(clause.clause_id);
      try {
        const result = await simulateOutcomes(clause.clause_title || '', clause.original_text);
        setSimulations(prev => ({ ...prev, [clause.clause_id || '']: result }));
      } catch (err) {
        console.error('Failed to simulate outcomes', err);
      } finally {
        setLoadingId(null);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <h3 className="text-slate-200 font-semibold text-sm mb-1 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-purple-400" />
          Outcome Simulator
        </h3>
        <p className="text-slate-400 text-xs leading-relaxed">
          See the real-world implications of contract clauses. Expands to simulate the Worst, Likely, and Best case scenarios for your business.
        </p>
      </div>

      <div className="space-y-3">
        {riskClauses.map((clause) => {
          const isExpanded = clause.clause_id && expandedId === clause.clause_id;
          const sim = clause.clause_id ? simulations[clause.clause_id] : undefined;
          const isLoading = clause.clause_id && loadingId === clause.clause_id;

          return (
            <div key={clause.clause_id} className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/40">
              <button
                onClick={() => handleExpand(clause)}
                className="w-full text-left p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <RiskBadge risk={clause.risk_level} />
                  <span className="text-slate-200 font-bold text-sm">{clause.clause_title}</span>
                </div>
                <div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 pt-0 border-t border-slate-800/50">
                  {isLoading ? (
                    <div className="py-8 flex flex-col items-center justify-center text-xs text-slate-400 gap-2">
                      <Loader2 className="w-6 h-6 text-purple-500 animate-spin" />
                      Running contract simulation...
                    </div>
                  ) : sim ? (
                    <div className="space-y-4 mt-4">
                      {/* What triggers this */}
                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs">
                        <strong className="text-slate-400 block mb-0.5">What triggers this clause?</strong>
                        <span className="text-slate-300">{sim.what_triggers_this}</span>
                      </div>

                      {/* 3-Column Outcomes */}
                      <div className="grid md:grid-cols-3 gap-4">
                        {/* Worst Case */}
                        <div className="bg-red-950/10 border border-red-500/20 rounded-xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                            <strong className="text-red-400 text-xs uppercase tracking-wider">Worst Case Scenario</strong>
                          </div>
                          <p className="text-slate-300 text-xs leading-relaxed">{sim.worst_case}</p>
                        </div>

                        {/* Likely Case */}
                        <div className="bg-amber-950/10 border border-amber-500/20 rounded-xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                            <strong className="text-amber-400 text-xs uppercase tracking-wider">Likely Case (In Practice)</strong>
                          </div>
                          <p className="text-slate-300 text-xs leading-relaxed">{sim.likely_case}</p>
                        </div>

                        {/* Best Case */}
                        <div className="bg-emerald-950/10 border border-emerald-500/20 rounded-xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                            <strong className="text-emerald-400 text-xs uppercase tracking-wider">Best Case Scenario</strong>
                          </div>
                          <p className="text-slate-300 text-xs leading-relaxed">{sim.best_case}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-6 text-red-400 text-xs">Failed to load outcomes simulation.</div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 5. Context-Aware AI Chatbot Component
function AskAIChatTab({ contractText, contractType }: { contractText: string; contractType: string }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const getStarterQuestions = (type: string) => {
    if (type.includes('NDA')) {
      return [
        "Are my obligations mutual?",
        "What is the term of confidentiality?",
        "Is there a penalty for breach?"
      ];
    }
    if (type.includes('Service') || type.includes('Freelance')) {
      return [
        "What happens if I miss a deadline?",
        "Are my intellectual property rights protected?",
        "Can I work for other clients?",
        "Is there a late fee clause?"
      ];
    }
    if (type.includes('Non-Compete')) {
      return [
        "How long does this restriction last?",
        "Is the geographic scope reasonable?",
        "What counts as a competitor?"
      ];
    }
    return [
      "Summarize my biggest risks",
      "Are there any hidden costs?",
      "Can I terminate this agreement early?"
    ];
  };

  const starters = getStarterQuestions(contractType);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamedText]);



  // Wait! A small bug is that since streamedText was changing inside the callback, setting messages when done needs the LATEST streamedText.
  // Let's use a ref to keep track of the accumulated stream text so that we have the exact full response when the streaming finishes.
  const accumulatedRef = useRef('');
  
  const handleSendFixed = async (question: string) => {
    if (!question.trim() || isStreaming) return;
    setInput('');
    setIsStreaming(true);
    setStreamedText('');
    accumulatedRef.current = '';
    
    const userMsg = { role: 'user' as const, content: question };
    const currentHistory = [...messages];
    setMessages(prev => [...prev, userMsg]);

    await askContractQuestionStream(
      contractText,
      question,
      currentHistory,
      (chunk) => {
        accumulatedRef.current += chunk;
        setStreamedText(accumulatedRef.current);
      },
      (err) => {
        console.error('Streaming chatbot error', err);
        setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an issue streaming. Please try again.' }]);
        setIsStreaming(false);
      }
    );

    setMessages(prev => [...prev, { role: 'assistant', content: accumulatedRef.current }]);
    setStreamedText('');
    setIsStreaming(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-slate-850 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-blue-400" />
          <span className="text-white text-sm font-semibold">Contract AI Assistant</span>
        </div>
        <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full uppercase font-semibold">Context-Aware</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <Sparkles className="w-8 h-8 text-blue-400 mx-auto mb-3 animate-pulse" />
            <p className="text-white font-semibold text-sm mb-1">Ask anything about this contract</p>
            <p className="text-slate-400 text-xs max-w-sm mx-auto mb-6">
              Ask questions regarding deadlines, payment protection, intellectual property, or how to propose safer clauses.
            </p>
            <div className="flex flex-col gap-2 max-w-md mx-auto">
              {starters.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendFixed(q)}
                  className="bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs px-4 py-2.5 rounded-xl border border-slate-700/50 hover:border-blue-500/50 text-left transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700/50'
              }`}
            >
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm">{msg.content}</pre>
            </div>
          </div>
        ))}

        {isStreaming && streamedText && (
          <div className="flex justify-start">
            <div className="max-w-[85%] bg-slate-800 text-slate-200 rounded-2xl rounded-bl-none border border-slate-700/50 px-4 py-2.5 text-sm leading-relaxed">
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm">{streamedText}</pre>
              <span className="inline-block w-1.5 h-4 bg-blue-500 animate-pulse ml-0.5" />
            </div>
          </div>
        )}

        {isStreaming && !streamedText && (
          <div className="flex justify-start">
            <div className="bg-slate-800 border border-slate-700/50 rounded-2xl rounded-bl-none px-4 py-3 flex gap-1.5 items-center">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 bg-slate-850 border-t border-slate-800 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendFixed(input)}
          placeholder="Ask a question about the contract clauses..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
          disabled={isStreaming}
        />
        <button
          onClick={() => handleSendFixed(input)}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white p-2.5 rounded-xl transition-colors"
          disabled={isStreaming || !input.trim()}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// 6. Lawyers Marketplace Tab Component
function LawyersTab({ contractTitle, analysis }: { contractTitle: string; analysis: AnalysisResult }) {
  const [selectedLawyerIds, setSelectedLawyerIds] = useState<string[]>([]);
  const [specializationFilter, setSpecializationFilter] = useState<string>('ALL');
  const [priceFilter, setPriceFilter] = useState<number>(350);
  const [ratingFilter, setRatingFilter] = useState<number>(0);
  
  // Requests and Certificate States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(false);
  const [reviewStatus, setReviewStatus] = useState<'pending' | 'completed'>('pending');
  const [certificate, setCertificate] = useState<TrustCertificate | null>(null);
  const [loadingCert, setLoadingCert] = useState(false);

  const toggleLawyer = (id: string) => {
    setSelectedLawyerIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      }
      if (prev.length >= 3) {
        alert('You can select a maximum of 3 lawyers.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const filteredLawyers = LAWYERS.filter((l) => {
    if (specializationFilter !== 'ALL' && l.specialization !== specializationFilter) return false;
    if (l.price > priceFilter) return false;
    if (l.rating < ratingFilter) return false;
    return true;
  });

  const handleSendForReview = () => {
    if (selectedLawyerIds.length === 0) return;
    setIsModalOpen(true);
  };

  const confirmReviewRequest = () => {
    setIsModalOpen(false);
    setSubmittedReview(true);
    setReviewStatus('pending');
  };

  const handleSimulateCompletion = async () => {
    setLoadingCert(true);
    try {
      const primaryLawyer = LAWYERS.find(l => selectedLawyerIds.includes(l.id)) || LAWYERS[0];
      const cert = await generateCertificate(
        contractTitle || "Freelance Agreement",
        analysis.pass3?.letter_grade || "C",
        analysis.pass3?.final_decision || "NEGOTIATE",
        primaryLawyer.name,
        `${primaryLawyer.specialization} Law Specialist, ${primaryLawyer.experience} Yrs Experience`
      );
      setCertificate(cert);
      setReviewStatus('completed');
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingCert(false);
    }
  };

  const handleDownloadCertificate = () => {
    if (!certificate) return;
    const blob = new Blob([certificate.html_content], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `trust_certificate_${certificate.certificate_id}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Active Submission Status */}
      {submittedReview && (
        <div className="border border-blue-500/30 bg-blue-950/15 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Award className="w-6 h-6 text-blue-400" />
            <h4 className="text-white font-bold text-base">Active Legal Review Request</h4>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-slate-300 text-sm mb-1">
                Requested from: {selectedLawyerIds.map(id => LAWYERS.find(l => l.id === id)?.name).join(', ')}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] font-semibold bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30">Trust Seal Pending</span>
                <span className="text-xs text-slate-500">Status: {reviewStatus === 'pending' ? '🚀 In Progress (Expected 4-6 hours)' : '✅ Completed'}</span>
              </div>
            </div>

            {reviewStatus === 'pending' && (
              <button
                onClick={handleSimulateCompletion}
                disabled={loadingCert}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-2"
              >
                {loadingCert ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileCheck className="w-4 h-4" />}
                Simulate Review Completion
              </button>
            )}
          </div>

          {/* Certificate Result */}
          {reviewStatus === 'completed' && certificate && (
            <div className="mt-6 border border-emerald-500/30 bg-emerald-950/10 rounded-xl p-5 relative overflow-hidden">
              <div className="absolute right-4 top-4 border-2 border-emerald-500/40 text-emerald-400 font-extrabold text-[10px] tracking-wider uppercase px-2 py-1 rotate-12 rounded">
                Verified Stamp
              </div>
              <h5 className="text-emerald-400 font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Compliance & Trust Certificate Issued
              </h5>
              <div className="grid sm:grid-cols-2 gap-4 text-xs text-slate-300 mb-4 mt-3">
                <div>
                  <span className="text-slate-500 block mb-0.5">Certificate ID:</span>
                  <span className="font-mono font-semibold">{certificate.certificate_id}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Auditing Lawyer:</span>
                  <span className="font-semibold">{certificate.lawyer_name}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Credentials:</span>
                  <span className="font-semibold">{certificate.lawyer_credentials}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-0.5">Review Date:</span>
                  <span className="font-semibold">{certificate.review_date}</span>
                </div>
              </div>
              <button
                onClick={handleDownloadCertificate}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Download Trust Certificate (HTML)
              </button>
            </div>
          )}
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider mr-2">Filters</span>
          
          {/* Spec Filter */}
          <select
            value={specializationFilter}
            onChange={(e) => setSpecializationFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Specializations</option>
            <option value="NDA">NDA Specialists</option>
            <option value="Freelance">Freelance Agreements</option>
            <option value="IP">IP Assignment</option>
            <option value="Employment">Employment contracts</option>
          </select>

          {/* Price Filter */}
          <div className="flex items-center gap-2 text-xs text-slate-400 border border-slate-800 bg-slate-950 px-3 py-1 rounded-lg">
            <span>Max Price:</span>
            <input
              type="range"
              min={100}
              max={350}
              step={20}
              value={priceFilter}
              onChange={(e) => setPriceFilter(Number(e.target.value))}
              className="w-20"
            />
            <span className="font-semibold text-slate-300">${priceFilter}/hr</span>
          </div>

          {/* Rating Filter */}
          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(Number(e.target.value))}
            className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500"
          >
            <option value={0}>Any Rating</option>
            <option value={4.7}>4.7★ & above</option>
            <option value={4.8}>4.8★ & above</option>
            <option value={4.9}>4.9★ & above</option>
          </select>
        </div>

        {selectedLawyerIds.length > 0 && (
          <button
            onClick={handleSendForReview}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all"
          >
            Request Review ({selectedLawyerIds.length})
          </button>
        )}
      </div>

      {/* Lawyers Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredLawyers.map((lawyer) => {
          const isSelected = selectedLawyerIds.includes(lawyer.id);
          return (
            <div
              key={lawyer.id}
              onClick={() => toggleLawyer(lawyer.id)}
              className={`border rounded-2xl p-5 flex flex-col justify-between transition-all cursor-pointer ${
                isSelected
                  ? 'border-blue-500 bg-blue-950/20'
                  : 'border-slate-800 bg-slate-900/50 hover:bg-slate-900 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-3">
                  {/* Photo Placeholder */}
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center font-bold text-sm text-slate-300 border border-slate-750">
                    {lawyer.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  {lawyer.verified && (
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Verified
                    </span>
                  )}
                </div>

                <h4 className="text-white font-bold text-sm mb-1">{lawyer.name}</h4>
                <p className="text-slate-400 text-xs mb-3">{lawyer.specialization} Law Specialist • {lawyer.experience} yrs exp</p>

                <div className="flex items-center gap-1 mb-4 text-xs">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                  <span className="text-slate-200 font-semibold">{lawyer.rating.toFixed(1)}</span>
                  <span className="text-slate-500">(Consultation rate: ${lawyer.price}/hr)</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLawyer(lawyer.id);
                }}
                className={`w-full py-2 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750'
                }`}
              >
                {isSelected ? 'Selected' : 'Request Review'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-white font-extrabold text-lg flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-400" />
              Confirm Review Request
            </h3>
            
            <p className="text-slate-400 text-sm leading-relaxed">
              You are requesting a legal contract review and compliance seal from:
            </p>
            
            <ul className="space-y-1.5">
              {selectedLawyerIds.map((id) => (
                <li key={id} className="text-slate-200 text-sm font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                  {LAWYERS.find(l => l.id === id)?.name}
                </li>
              ))}
            </ul>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Contract:</span>
                <span className="text-slate-200 font-medium truncate max-w-[200px]">{contractTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Risk Grade:</span>
                <span className="text-amber-400 font-semibold">Grade {analysis.pass3?.letter_grade || 'C'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Est. Response Time:</span>
                <span className="text-slate-200 font-semibold">4 - 6 Hours</span>
              </div>
              <div className="flex justify-between items-center pt-1 border-t border-slate-850">
                <span className="text-slate-500">Status Badge:</span>
                <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded uppercase font-extrabold text-[9px] tracking-wider">
                  Trust Seal Pending
                </span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 bg-slate-850 hover:bg-slate-800 text-slate-300 py-2.5 rounded-xl text-sm font-bold border border-slate-750 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmReviewRequest}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-900/20"
              >
                Send for Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Main Workspace Component
export default function AnalysisWorkspace({ onNavigate, pipeline, contractText }: WorkspaceProps) {
  const analysis = pipeline;
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');

  const displayText = contractText && contractText !== 'MOCK_FILE_UPLOAD' ? contractText : mockDocumentText;
  const contractTitle = analysis.pass1?.contract_type || "Freelance Service Agreement";

  const highCount = analysis.pass2?.clauses?.filter((f) => f.risk_level === 'HIGH').length || 0;
  const criticalCount = analysis.pass2?.clauses?.filter((f) => f.risk_level === 'CRITICAL').length || 0;
  const medCount = analysis.pass2?.clauses?.filter((f) => f.risk_level === 'MEDIUM').length || 0;

  const tabs = [
    { id: 'overview' as WorkspaceTab, label: 'Overview', icon: FileText },
    { id: 'clauses' as WorkspaceTab, label: 'Clauses', icon: Shield },
    { id: 'negotiation' as WorkspaceTab, label: 'Negotiation Kit', icon: MessageSquare },
    { id: 'simulator' as WorkspaceTab, label: 'Outcome Simulator', icon: HelpCircle },
    { id: 'chat' as WorkspaceTab, label: 'Ask AI', icon: Sparkles },
    { id: 'lawyers' as WorkspaceTab, label: 'Lawyers', icon: UserCheck },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-16 flex flex-col">
      {/* Header Bar */}
      <div className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-14">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Dashboard</span>
            </button>
            <div className="w-px h-5 bg-slate-700" />
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <span className="text-slate-300 text-sm font-semibold truncate">{contractTitle}</span>
            </div>
            
            <div className="ml-auto flex items-center gap-2">
              {criticalCount > 0 && (
                <span className="hidden sm:flex items-center gap-1.5 text-[10px] bg-red-950/40 border border-red-500/40 text-red-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />{criticalCount} Critical
                </span>
              )}
              {highCount > 0 && (
                <span className="hidden sm:flex items-center gap-1.5 text-[10px] bg-red-500/15 border border-red-500/25 text-red-450 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  {highCount} High Risk
                </span>
              )}
              {medCount > 0 && (
                <span className="hidden sm:flex items-center gap-1.5 text-[10px] bg-amber-500/15 border border-amber-500/25 text-amber-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  {medCount} Medium
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* Left Pane - Document view */}
        <div className="lg:w-1/2 flex flex-col h-[calc(100vh-10rem)] min-h-0">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-slate-300 font-semibold text-xs uppercase tracking-wider">Document Viewer</h3>
            <span className="text-slate-650 text-xs">Full text extracts</span>
          </div>
          <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl overflow-auto shadow-inner">
            <div className="p-6">
              <pre className="text-slate-400 text-xs leading-7 whitespace-pre-wrap font-mono select-text">{displayText}</pre>
            </div>
          </div>
        </div>

        {/* Right Pane - Tabs and Actions */}
        <div className="lg:w-1/2 flex flex-col h-[calc(100vh-10rem)] min-h-0">
          {/* Tab Navigation */}
          <div className="flex gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1 mb-3 overflow-x-auto whitespace-nowrap scrollbar-none flex-shrink-0">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-450 hover:text-white hover:bg-slate-850'
                }`}
              >
                <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Active Tab Screen */}
          <div className="flex-1 overflow-y-auto pr-1">
            {activeTab === 'overview' && <OverviewTab analysis={analysis} />}
            {activeTab === 'clauses' && <ClausesTab clauses={analysis.pass2?.clauses || []} />}
            {activeTab === 'negotiation' && <NegotiationKitTab clauses={analysis.pass2?.clauses || []} />}
            {activeTab === 'simulator' && <OutcomeSimulatorTab clauses={analysis.pass2?.clauses || []} />}
            {activeTab === 'chat' && <AskAIChatTab contractText={displayText} contractType={contractTitle} />}
            {activeTab === 'lawyers' && <LawyersTab contractTitle={contractTitle} analysis={analysis} />}
          </div>
        </div>

      </div>
    </div>
  );
}
