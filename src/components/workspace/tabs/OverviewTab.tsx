import {
  CheckCircle2, AlertTriangle, AlertOctagon, Shield, Sparkles, ArrowRight, ListChecks,
} from 'lucide-react';
import type { PipelineResult, Decision } from '../../../types';
import { gradeColor, gradeBg } from '../riskHelpers';

interface OverviewTabProps {
  pipeline: PipelineResult;
}

function DecisionCard({ pipeline }: { pipeline: PipelineResult }) {
  const { pass3 } = pipeline;
  const decision = pass3.decision || 'NEGOTIATE';
  const decision_reasoning = pass3.decision_reasoning || '';
  const confidence_level = pass3.confidence_level ?? 0.5;
  const protections_in_place = pass3.protections_in_place || [];
  const p2 = pipeline.pass2;
  const clausesToPush = pass3.clauses_to_push_back || [];
  const criticalClauses = p2.clauses.filter((c) => c.risk_level === 'CRITICAL');

  const config: Record<
    Decision,
    { icon: typeof CheckCircle2; bg: string; accent: string; ring: string }
  > = {
    SIGN: {
      icon: CheckCircle2,
      bg: 'bg-emerald-950/40 border-emerald-600/40',
      accent: 'text-emerald-400',
      ring: 'bg-emerald-500/15 border-emerald-500/30',
    },
    NEGOTIATE: {
      icon: AlertTriangle,
      bg: 'bg-amber-950/40 border-amber-600/40',
      accent: 'text-amber-400',
      ring: 'bg-amber-500/15 border-amber-500/30',
    },
    ESCALATE: {
      icon: AlertOctagon,
      bg: 'bg-red-950/40 border-red-600/40',
      accent: 'text-red-400',
      ring: 'bg-red-500/15 border-red-500/30',
    },
  };

  const c = config[decision] ?? config.NEGOTIATE;
  const Icon = c.icon;
  const headline: Record<Decision, string> = {
    SIGN: 'This contract is safe to sign as-is.',
    NEGOTIATE: 'Do not sign yet. Request changes first.',
    ESCALATE: 'Do not sign. Seek legal counsel immediately.',
  };

  return (
    <div className={`border rounded-2xl p-5 ${c.bg}`}>
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${c.ring}`}>
          <Icon className={`w-6 h-6 ${c.accent}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`text-2xl font-black ${c.accent}`}>{decision}</span>
            <span className="text-slate-500 text-sm">recommendation</span>
          </div>
          <p className="text-slate-200 text-sm leading-relaxed mb-3">{headline[decision]}</p>
          <p className="text-slate-400 text-xs leading-relaxed mb-3">{decision_reasoning}</p>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500">Confidence:</span>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-4 h-1.5 rounded-full ${i < Math.round(confidence_level * 5) ? c.accent.replace('text-', 'bg-') : 'bg-slate-700'}`}
                />
              ))}
            </div>
            <span className={c.accent}>{Math.round(confidence_level * 100)}%</span>
          </div>
        </div>
      </div>

      {decision === 'SIGN' && protections_in_place.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-700/40">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Protections Already In Place</p>
          <ul className="space-y-1">
            {protections_in_place.slice(0, 5).map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-emerald-300/80 text-sm">
                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-emerald-400" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}

      {decision === 'NEGOTIATE' && clausesToPush.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-700/40">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">
            Priority Clauses to Push Back On
          </p>
          <div className="space-y-1.5">
            {clausesToPush.slice(0, 5).map((num, i) => {
              const clause = p2.clauses.find((c) => c.clause_number === num);
              return (
                <div key={i} className="flex items-center gap-2 text-amber-300/80 text-sm">
                  <span className="text-amber-400 font-bold text-xs">{i + 1}.</span>
                  <span className="text-slate-500 text-xs">Clause {num}:</span>
                  <span className="truncate">{clause?.title ?? 'Unknown clause'}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {decision === 'ESCALATE' && criticalClauses.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-700/40">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">
            Critical Clauses — Legal Risks
          </p>
          <div className="space-y-1.5">
            {criticalClauses.map((clause, i) => (
              <div key={i} className="flex items-start gap-2 text-red-300/80 text-sm">
                <AlertOctagon className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-red-400" />
                <span><strong className="text-red-300">Clause {clause.clause_number}:</strong> {clause.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function GradeCard({ pipeline }: { pipeline: PipelineResult }) {
  const { pass3 } = pipeline;
  const { letter_grade, percentage_score, verdict, risk_breakdown } = pass3;

  const lowVal = risk_breakdown.low ?? risk_breakdown.LOW ?? 0;
  const medVal = risk_breakdown.medium ?? risk_breakdown.MEDIUM ?? 0;
  const highVal = risk_breakdown.high ?? risk_breakdown.HIGH ?? 0;
  const critVal = risk_breakdown.critical ?? risk_breakdown.CRITICAL ?? 0;

  const total = (lowVal + medVal + highVal + critVal) || 1;

  const segments = [
    { label: 'Low', val: lowVal, color: 'bg-emerald-500' },
    { label: 'Medium', val: medVal, color: 'bg-amber-500' },
    { label: 'High', val: highVal, color: 'bg-orange-500' },
    { label: 'Critical', val: critVal, color: 'bg-red-500' },
  ];

  return (
    <div className={`border rounded-2xl p-5 flex flex-col items-center ${gradeBg(letter_grade)}`}>
      <div className={`text-7xl font-black ${gradeColor(letter_grade).split(' ')[0]} leading-none mb-2`}>
        {letter_grade}
      </div>
      <div className="flex items-baseline gap-1 mb-3">
        <span className={`text-3xl font-bold ${gradeColor(letter_grade).split(' ')[0]}`}>{percentage_score}</span>
        <span className="text-slate-500 text-sm">/ 100</span>
      </div>
      <div className="w-full bg-slate-800/70 rounded-full h-2 mb-4 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${percentage_score}%`, backgroundColor: 'currentColor' }}
        />
      </div>
      <p className="text-center text-slate-300 text-sm leading-relaxed italic mb-4">"{verdict}"</p>

      <div className="w-full">
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2 text-center">
          Clause Risk Distribution
        </p>
        <div className="flex w-full h-3 rounded-full overflow-hidden bg-slate-800 mb-2">
          {segments.map((seg) =>
            seg.val > 0 ? (
              <div
                key={seg.label}
                className={`${seg.color} transition-all duration-500`}
                style={{ width: `${(seg.val / total) * 100}%` }}
              />
            ) : null
          )}
        </div>
        <div className="flex justify-between gap-1">
          {segments.map((seg) => (
            <div key={seg.label} className="flex items-center gap-1 text-xs">
              <span className={`w-2 h-2 rounded-full ${seg.color}`} />
              <span className="text-slate-400">{seg.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OverviewTab({ pipeline }: OverviewTabProps) {
  const { pass1, pass3 } = pipeline;

  return (
    <div className="space-y-4">
      <DecisionCard pipeline={pipeline} />

      <div className="grid sm:grid-cols-2 gap-4">
        <GradeCard pipeline={pipeline} />
        <div className="space-y-3">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider">Contract Summary</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-3">{pass1.summary}</p>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Type</span>
                <span className="text-slate-300 font-medium">{pass1.contract_type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Effective Date</span>
                <span className="text-slate-300 font-medium">{pass1.effective_date || 'Not specified'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Governing Law</span>
                <span className="text-slate-300 font-medium truncate ml-2">{pass1.governing_law || 'Not specified'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Clauses</span>
                <span className="text-slate-300 font-medium">{pass1.total_clauses || pipeline.pass2.clauses.length}</span>
              </div>
            </div>
          </div>

          {pipeline.pass2.missing_protections && pipeline.pass2.missing_protections.length > 0 && (
            <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-amber-400" />
                <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider">Missing Protections</span>
              </div>
              <ul className="space-y-1.5">
                {pipeline.pass2.missing_protections.map((p, i) => {
                  const text = typeof p === 'object' && p !== null ? `${(p as any).protection}: ${(p as any).explanation}` : String(p);
                  return (
                    <li key={i} className="flex items-start gap-2 text-slate-300 text-xs">
                      <ArrowRight className="w-3 h-3 mt-0.5 text-amber-400 flex-shrink-0" />
                      {text}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>

      {pass3.priority_actions && pass3.priority_actions.length > 0 && (
        <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <ListChecks className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider">Top Priority Actions</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {pass3.priority_actions.slice(0, 3).map((action, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-3">
                <div className="w-7 h-7 bg-blue-500/15 border border-blue-500/30 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-blue-400 font-bold text-xs">{i + 1}</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">{action}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {pipeline.pass2.conflicts && pipeline.pass2.conflicts.length > 0 && (
        <div className="bg-red-950/20 border border-red-700/30 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertOctagon className="w-4 h-4 text-red-400" />
            <span className="text-red-400 text-xs font-semibold uppercase tracking-wider">Conflicting Clauses</span>
          </div>
          <div className="space-y-2">
            {pipeline.pass2.conflicts.map((conf, i) => {
              const desc = conf.description || (conf as any).explanation || '';
              return (
                <div key={i} className="text-xs text-red-200/70 leading-relaxed">
                  <span className="text-red-300 font-medium">Clause {conf.clause_a}</span> conflicts with{' '}
                  <span className="text-red-300 font-medium">Clause {conf.clause_b}:</span> {desc}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
