import { useState, useRef, useEffect } from 'react';
import {
  FileText, AlertTriangle, MessageSquare, ChevronDown, ChevronUp, Copy,
  Check, ArrowLeft, Sparkles, Shield, HelpCircle,
  Send, Loader2, Award
} from 'lucide-react';
import type { Page, RiskLevel, AnalysisResult, ClauseAnalysis, NegotiationKitItem, OutcomeSimulationItem, PipelineResult, Decision } from '../../types';
import { mockDocumentText } from '../../data/mockData';
import { generateNegotiationKit, simulateOutcomes, askContractQuestionStream } from '../../lib/api';

interface WorkspaceProps {
  onNavigate: (page: Page) => void;
  pipeline: PipelineResult;
  contractText: string;
}

type WorkspaceTab = 'overview' | 'clauses' | 'negotiation' | 'simulator' | 'chat';



function RiskBadge({ risk }: { risk: RiskLevel }) {
  const styles: Record<RiskLevel, string> = {
    CRITICAL: 'bg-red-500/10 text-red-500 border-red-500/40',
    HIGH: 'bg-red-500/10 text-red-400 border-red-500/30',
    MEDIUM: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    LOW: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  };
  return (
    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${styles[risk]} font-grotesk`}>
      {risk}
    </span>
  );
}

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
      title: 'SIGN',
      subtitle: 'This contract is safe to sign as-is.',
      style: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300',
      description: 'Standard protective clauses are present, liabilities are mutual and balanced, and no restrictive non-compete clauses were identified. Freelancer confidence level is high.'
    },
    NEGOTIATE: {
      title: 'NEGOTIATE',
      subtitle: 'Do not sign yet. Request changes first.',
      style: 'border-amber-500/30 bg-amber-500/5 text-amber-300',
      description: 'Contains high payment terms (Net-60/90), unbalanced revisions or uncapped liability limits. Specific amendments are advised to protect your cash flow and IP.'
    },
    ESCALATE: {
      title: 'ESCALATE',
      subtitle: 'Do not sign. Seek legal counsel immediately.',
      style: 'border-red-500/30 bg-red-500/5 text-red-300',
      description: 'Contains critical risk items such as broad, unenforceable non-competes, complete IP forfeitures without payment protection, or unlimited unilateral indemnifications.'
    }
  };

  const activeCard = decisionCards[decision];

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <div className={`border rounded-2xl p-6 flex flex-col items-center justify-center text-center ${gradeColors[grade]} theme-transition animate-fade-in-up`}>
          <span className="text-sm font-semibold tracking-wide uppercase text-tertiary-app mb-1 font-grotesk">Contract Grade</span>
          <span className="font-display text-6xl font-black mb-2">{grade}</span>
          <span className="text-lg font-bold font-grotesk">{score}/100 Score</span>
        </div>

        <div className="md:col-span-2 bg-surface border border-app rounded-2xl p-6 flex flex-col justify-center theme-transition animate-fade-in-up delay-100">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-app mb-2 font-grotesk">Verdict</span>
          <p className="font-display text-primary-app text-lg font-semibold leading-relaxed mb-4">"{verdict}"</p>
          <div className="flex gap-2 text-xs flex-wrap">
            <span className="bg-surface-2 text-secondary-app px-3 py-1 rounded-full border border-app font-grotesk">Type: {pass1?.contract_type}</span>
            <span className="bg-surface-2 text-secondary-app px-3 py-1 rounded-full border border-app font-grotesk">Jurisdiction: {pass1?.jurisdiction}</span>
          </div>
        </div>
      </div>

      <div className={`border rounded-2xl p-6 border-l-4 ${activeCard.style} theme-transition animate-fade-in-up delay-200`}>
        <div className="flex items-center gap-3 mb-2">
          <span className="font-display text-xl font-bold tracking-wide">{activeCard.title}</span>
        </div>
        <p className="font-semibold text-primary-app mb-2 font-grotesk">{activeCard.subtitle}</p>
        <p className="text-sm text-secondary-app leading-relaxed font-grotesk">{activeCard.description}</p>
      </div>

      <div className="bg-surface border border-app rounded-2xl p-6 theme-transition animate-fade-in-up delay-300">
        <h4 className="text-secondary-app font-semibold text-sm mb-4 font-grotesk">Clause Risk Distribution</h4>
        <div className="flex h-4 rounded-full overflow-hidden mb-4">
          <div className="bg-emerald-500 transition-all duration-700" style={{ width: `${breakdown.LOW ?? breakdown.low ?? 0}%` }} title={`Low: ${breakdown.LOW ?? breakdown.low ?? 0}%`} />
          <div className="bg-amber-500 transition-all duration-700" style={{ width: `${breakdown.MEDIUM ?? breakdown.medium ?? 0}%` }} title={`Medium: ${breakdown.MEDIUM ?? breakdown.medium ?? 0}%`} />
          <div className="bg-red-500 transition-all duration-700" style={{ width: `${breakdown.HIGH ?? breakdown.high ?? 0}%` }} title={`High: ${breakdown.HIGH ?? breakdown.high ?? 0}%`} />
          <div className="bg-rose-600 transition-all duration-700" style={{ width: `${breakdown.CRITICAL ?? breakdown.critical ?? 0}%` }} title={`Critical: ${breakdown.CRITICAL ?? breakdown.critical ?? 0}%`} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          {[
            { label: 'Low', val: breakdown.LOW ?? breakdown.low ?? 0, color: 'bg-emerald-500' },
            { label: 'Medium', val: breakdown.MEDIUM ?? breakdown.medium ?? 0, color: 'bg-amber-500' },
            { label: 'High', val: breakdown.HIGH ?? breakdown.high ?? 0, color: 'bg-red-500' },
            { label: 'Critical', val: breakdown.CRITICAL ?? breakdown.critical ?? 0, color: 'bg-rose-600' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
              <span className="text-tertiary-app font-grotesk">{item.label} Risk: <strong className="text-primary-app">{item.val}%</strong></span>
            </div>
          ))}
        </div>
      </div>

      {actions.length > 0 && (
        <div className="bg-surface border border-app rounded-2xl p-6 theme-transition animate-fade-in-up delay-500">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h4 className="text-secondary-app font-bold text-sm uppercase tracking-wider font-grotesk">Top 3 Priority Actions</h4>
          </div>
          <ul className="space-y-3">
            {actions.map((action, idx) => (
              <li key={idx} className="flex gap-3 text-secondary-app text-sm font-grotesk">
                <span className="flex-shrink-0 w-6 h-6 bg-accent/15 border border-accent/30 rounded-full flex items-center justify-center text-xs font-bold text-accent">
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

function ClausesTab({ clauses }: { clauses: ClauseAnalysis[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const borderStyles: Record<RiskLevel, string> = {
    CRITICAL: 'border-rose-600/30 bg-rose-500/5 hover:border-rose-500/50',
    HIGH: 'border-red-500/30 bg-red-500/5 hover:border-red-500/50',
    MEDIUM: 'border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50',
    LOW: 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/50',
  };

  return (
    <div className="space-y-3">
      {clauses.map((clause, i) => {
        const isExpanded = expandedId === clause.clause_id;
        return (
          <div
            key={clause.clause_id}
            className={`border rounded-xl overflow-hidden transition-all duration-200 theme-transition animate-fade-in-up ${borderStyles[clause.risk_level]}`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <button
              onClick={() => setExpandedId(isExpanded ? null : (clause.clause_id ?? null))}
              className="w-full text-left p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 flex-wrap">
                <RiskBadge risk={clause.risk_level} />
                <span className="font-display text-primary-app font-bold text-sm">{clause.clause_title}</span>
                <span className="text-xs bg-surface-2 text-tertiary-app px-2 py-0.5 rounded border border-app font-grotesk">Risk Score: {clause.risk_score}/10</span>
              </div>
              <div>
                {isExpanded ? <ChevronUp className="w-4 h-4 text-tertiary-app" /> : <ChevronDown className="w-4 h-4 text-tertiary-app" />}
              </div>
            </button>

            {isExpanded && (
              <div className="px-4 pb-4 pt-0 space-y-4 border-t border-app animate-fade-in">
                <div className="mt-3">
                  <p className="text-muted-app text-xs font-semibold uppercase tracking-wider mb-1.5 font-grotesk">Original Contract Text (Verbatim)</p>
                  <div className="bg-surface-2 border border-app rounded-lg p-3 text-secondary-app font-mono text-xs leading-relaxed">
                    {clause.original_text}
                  </div>
                </div>

                <div>
                  <p className="text-muted-app text-xs font-semibold uppercase tracking-wider mb-1 font-grotesk">Simplified Explanation</p>
                  <p className="text-secondary-app text-sm leading-relaxed font-grotesk">{clause.simplified_explanation}</p>
                </div>

                <div>
                  <p className="text-muted-app text-xs font-semibold uppercase tracking-wider mb-1 font-grotesk">Why This Carries Risk</p>
                  <p className="text-secondary-app text-sm leading-relaxed font-grotesk">{clause.reasoning}</p>
                </div>

                <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 theme-transition">
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider mb-1.5 font-grotesk">Suggested Fix</p>
                  <p className="text-secondary-app text-sm leading-relaxed font-mono">{clause.suggested_fix}</p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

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
      <div className="bg-surface border border-app rounded-xl p-4 theme-transition animate-fade-in-up">
        <h3 className="text-secondary-app font-semibold text-sm mb-1 flex items-center gap-2 font-display">
          <Award className="w-4 h-4 text-accent" />
          Negotiation Kit
        </h3>
        <p className="text-tertiary-app text-xs leading-relaxed font-grotesk">
          Below are customized alternative clauses, client talking points, and compromise positions for all moderate to high-risk clauses.
        </p>
      </div>

      {riskClauses.length === 0 ? (
        <div className="text-center py-8 text-muted-app text-sm font-grotesk">No medium/high/critical risk clauses to negotiate!</div>
      ) : (
        <div className="space-y-3">
          {riskClauses.map((clause, i) => {
            const isExpanded = expandedId === clause.clause_id;
            const kit = clause.clause_id ? kits[clause.clause_id] : undefined;
            const isLoading = clause.clause_id && loadingId === clause.clause_id;

            return (
              <div key={clause.clause_id} className="border border-app rounded-xl overflow-hidden bg-surface/40 theme-transition animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <button
                  onClick={() => handleExpand(clause)}
                  className="w-full text-left p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <RiskBadge risk={clause.risk_level} />
                    <span className="font-display text-secondary-app font-bold text-sm">{clause.clause_title}</span>
                  </div>
                  <div>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-app" /> : <ChevronDown className="w-4 h-4 text-muted-app" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-0 border-t border-app space-y-4 animate-fade-in">
                    {isLoading ? (
                      <div className="py-8 flex flex-col items-center justify-center text-xs text-tertiary-app gap-2 font-grotesk">
                        <Loader2 className="w-6 h-6 text-accent animate-spin" />
                        Generating counter terms...
                      </div>
                    ) : kit ? (
                      <div className="space-y-4 mt-3">
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider font-grotesk">Proposed Alternative Clause</span>
                            <button
                              onClick={() => copyToClipboard(kit.alternative_text, `${clause.clause_id}-alt`)}
                              className="text-xs text-tertiary-app hover:text-primary-app flex items-center gap-1 bg-surface-2 px-2.5 py-1 rounded border border-app font-grotesk"
                            >
                              {copiedId === `${clause.clause_id}-alt` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              Copy Clause
                            </button>
                          </div>
                          <p className="bg-surface-2 text-secondary-app font-mono text-xs p-3 rounded-lg border border-app leading-relaxed">
                            {kit.alternative_text}
                          </p>
                        </div>

                        <div>
                          <span className="text-xs font-semibold text-tertiary-app uppercase tracking-wider block mb-1.5 font-grotesk">Talking Points for Client</span>
                          <ul className="space-y-1.5">
                            {kit.talking_points?.map((point: string, index: number) => (
                              <li key={index} className="bg-surface border border-app rounded-lg p-2.5 flex items-start justify-between gap-3">
                                <span className="text-xs text-secondary-app leading-relaxed font-grotesk">• {point}</span>
                                <button
                                  onClick={() => copyToClipboard(point, `${clause.clause_id}-point-${index}`)}
                                  className="text-muted-app hover:text-primary-app flex-shrink-0 mt-0.5"
                                >
                                  {copiedId === `${clause.clause_id}-point-${index}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider font-grotesk">Fallback / Compromise Position</span>
                            <button
                              onClick={() => copyToClipboard(kit.fallback_position, `${clause.clause_id}-fall`)}
                              className="text-xs text-tertiary-app hover:text-primary-app flex items-center gap-1 bg-surface-2 px-2.5 py-1 rounded border border-app font-grotesk"
                            >
                              {copiedId === `${clause.clause_id}-fall` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              Copy Fallback
                            </button>
                          </div>
                          <p className="bg-surface-2 text-secondary-app font-mono text-xs p-3 rounded-lg border border-app leading-relaxed">
                            {kit.fallback_position}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-6 text-red-400 text-xs font-grotesk">Failed to load counter offer data.</div>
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
      <div className="bg-surface border border-app rounded-xl p-4 theme-transition animate-fade-in-up">
        <h3 className="text-secondary-app font-semibold text-sm mb-1 flex items-center gap-2 font-display">
          <HelpCircle className="w-4 h-4 text-accent" />
          Outcome Simulator
        </h3>
        <p className="text-tertiary-app text-xs leading-relaxed font-grotesk">
          See the real-world implications of contract clauses. Expands to simulate the Worst, Likely, and Best case scenarios for your business.
        </p>
      </div>

      <div className="space-y-3">
        {riskClauses.map((clause, i) => {
          const isExpanded = clause.clause_id && expandedId === clause.clause_id;
          const sim = clause.clause_id ? simulations[clause.clause_id] : undefined;
          const isLoading = clause.clause_id && loadingId === clause.clause_id;

          return (
            <div key={clause.clause_id} className="border border-app rounded-xl overflow-hidden bg-surface/40 theme-transition animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
              <button
                onClick={() => handleExpand(clause)}
                className="w-full text-left p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <RiskBadge risk={clause.risk_level} />
                  <span className="font-display text-secondary-app font-bold text-sm">{clause.clause_title}</span>
                </div>
                <div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-app" /> : <ChevronDown className="w-4 h-4 text-muted-app" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 pt-0 border-t border-app animate-fade-in">
                  {isLoading ? (
                    <div className="py-8 flex flex-col items-center justify-center text-xs text-tertiary-app gap-2 font-grotesk">
                      <Loader2 className="w-6 h-6 text-accent animate-spin" />
                      Running contract simulation...
                    </div>
                  ) : sim ? (
                    <div className="space-y-4 mt-4">
                      <div className="bg-surface-2 border border-app rounded-xl p-3 text-xs theme-transition">
                        <strong className="text-tertiary-app block mb-0.5 font-grotesk">What triggers this clause?</strong>
                        <span className="text-secondary-app font-grotesk">{sim.what_triggers_this}</span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 theme-transition">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                            <strong className="text-red-400 text-xs uppercase tracking-wider font-grotesk">Worst Case Scenario</strong>
                          </div>
                          <p className="text-secondary-app text-xs leading-relaxed font-grotesk">{sim.worst_case}</p>
                        </div>

                        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 theme-transition">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                            <strong className="text-amber-400 text-xs uppercase tracking-wider font-grotesk">Likely Case (In Practice)</strong>
                          </div>
                          <p className="text-secondary-app text-xs leading-relaxed font-grotesk">{sim.likely_case}</p>
                        </div>

                        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 theme-transition">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                            <strong className="text-emerald-400 text-xs uppercase tracking-wider font-grotesk">Best Case Scenario</strong>
                          </div>
                          <p className="text-secondary-app text-xs leading-relaxed font-grotesk">{sim.best_case}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-6 text-red-400 text-xs font-grotesk">Failed to load outcomes simulation.</div>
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

function AskAIChatTab({ contractText, contractType }: { contractText: string; contractType: string }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const getStarterQuestions = (type: string) => {
    if (type.includes('NDA')) {
      return ["Are my obligations mutual?", "What is the term of confidentiality?", "Is there a penalty for breach?"];
    }
    if (type.includes('Service') || type.includes('Freelance')) {
      return ["What happens if I miss a deadline?", "Are my intellectual property rights protected?", "Can I work for other clients?", "Is there a late fee clause?"];
    }
    if (type.includes('Non-Compete')) {
      return ["How long does this restriction last?", "Is the geographic scope reasonable?", "What counts as a competitor?"];
    }
    return ["Summarize my biggest risks", "Are there any hidden costs?", "Can I terminate this agreement early?"];
  };

  const starters = getStarterQuestions(contractType);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamedText]);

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
    <div className="flex flex-col h-[calc(100vh-16rem)] bg-surface border border-app rounded-2xl overflow-hidden theme-transition">
      <div className="bg-surface px-4 py-3 border-b border-app flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-accent" />
          <span className="font-display text-primary-app text-sm font-semibold">Contract AI Assistant</span>
        </div>
        <span className="text-[10px] bg-accent/10 text-accent border border-accent/20 px-2 py-0.5 rounded-full uppercase font-semibold font-grotesk">Context-Aware</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-8 animate-fade-in">
            <Sparkles className="w-8 h-8 text-accent mx-auto mb-3 animate-pulse" />
            <p className="font-display text-primary-app font-semibold text-sm mb-1">Ask anything about this contract</p>
            <p className="text-tertiary-app text-xs max-w-sm mx-auto mb-6 font-grotesk">
              Ask questions regarding deadlines, payment protection, intellectual property, or how to propose safer clauses.
            </p>
            <div className="flex flex-col gap-2 max-w-md mx-auto">
              {starters.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendFixed(q)}
                  className="bg-surface-2 hover:bg-elevated text-secondary-app text-xs px-4 py-2.5 rounded-xl border border-app hover:border-accent/50 text-left transition-all duration-200 font-grotesk"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-accent text-white rounded-br-none'
                  : 'bg-surface-2 text-secondary-app rounded-bl-none border border-app'
              }`}
            >
              <pre className="whitespace-pre-wrap font-grotesk text-xs sm:text-sm">{msg.content}</pre>
            </div>
          </div>
        ))}

        {isStreaming && streamedText && (
          <div className="flex justify-start animate-fade-in">
            <div className="max-w-[85%] bg-surface-2 text-secondary-app rounded-2xl rounded-bl-none border border-app px-4 py-2.5 text-sm leading-relaxed">
              <pre className="whitespace-pre-wrap font-grotesk text-xs sm:text-sm">{streamedText}</pre>
              <span className="inline-block w-1.5 h-4 bg-accent animate-pulse ml-0.5" />
            </div>
          </div>
        )}

        {isStreaming && !streamedText && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-surface-2 border border-app rounded-2xl rounded-bl-none px-4 py-3 flex gap-1.5 items-center">
              <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-3 bg-surface border-t border-app flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendFixed(input)}
          placeholder="Ask a question about the contract clauses..."
          className="flex-1 bg-surface-2 border border-app rounded-xl px-4 text-sm text-secondary-app focus:outline-none focus:border-accent font-grotesk"
          disabled={isStreaming}
        />
        <button
          onClick={() => handleSendFixed(input)}
          className="bg-accent hover:opacity-90 disabled:bg-surface-2 disabled:text-muted-app text-white p-2.5 rounded-xl transition-all font-grotesk"
          disabled={isStreaming || !input.trim()}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}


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
  ];

  return (
    <div className="min-h-screen bg-primary-app pt-16 flex flex-col theme-transition">
      <div className="border-b border-app bg-glass sticky top-0 z-30 theme-transition">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-14">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-1.5 text-tertiary-app hover:text-primary-app text-sm transition-colors font-grotesk"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Dashboard</span>
            </button>
            <div className="w-px h-5 bg-app-2" />
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-4 h-4 text-muted-app flex-shrink-0" />
              <span className="font-display text-secondary-app text-sm font-semibold truncate">{contractTitle}</span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              {criticalCount > 0 && (
                <span className="hidden sm:flex items-center gap-1.5 text-[10px] bg-red-500/10 border border-red-500/30 text-red-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-grotesk">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />{criticalCount} Critical
                </span>
              )}
              {highCount > 0 && (
                <span className="hidden sm:flex items-center gap-1.5 text-[10px] bg-red-500/10 border border-red-500/25 text-red-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-grotesk">
                  {highCount} High Risk
                </span>
              )}
              {medCount > 0 && (
                <span className="hidden sm:flex items-center gap-1.5 text-[10px] bg-amber-500/10 border border-amber-500/25 text-amber-400 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-grotesk">
                  {medCount} Medium
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        <div className="lg:w-1/2 flex flex-col h-[calc(100vh-10rem)] min-h-0 animate-fade-in-up">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-secondary-app font-semibold text-xs uppercase tracking-wider font-grotesk">Document Viewer</h3>
            <span className="text-muted-app text-xs font-grotesk">Full text extracts</span>
          </div>
          <div className="flex-1 bg-surface border border-app rounded-2xl overflow-auto shadow-app theme-transition">
            <div className="p-6">
              <pre className="text-tertiary-app text-xs leading-7 whitespace-pre-wrap font-mono select-text">{displayText}</pre>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 flex flex-col h-[calc(100vh-10rem)] min-h-0 animate-fade-in-up delay-100">
          <div className="flex gap-1 bg-surface border border-app rounded-xl p-1 mb-3 overflow-x-auto whitespace-nowrap scrollbar-none flex-shrink-0 theme-transition">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-200 font-grotesk ${
                  activeTab === id
                    ? 'bg-accent text-white shadow-glow'
                    : 'text-tertiary-app hover:text-primary-app hover:bg-surface-2'
                }`}
              >
                <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto pr-1">
            {activeTab === 'overview' && <OverviewTab analysis={analysis} />}
            {activeTab === 'clauses' && <ClausesTab clauses={analysis.pass2?.clauses || []} />}
            {activeTab === 'negotiation' && <NegotiationKitTab clauses={analysis.pass2?.clauses || []} />}
            {activeTab === 'simulator' && <OutcomeSimulatorTab clauses={analysis.pass2?.clauses || []} />}
            {activeTab === 'chat' && <AskAIChatTab contractText={displayText} contractType={contractTitle} />}

          </div>
        </div>
      </div>
    </div>
  );
}
