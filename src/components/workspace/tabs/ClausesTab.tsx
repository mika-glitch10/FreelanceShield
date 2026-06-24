import { useState } from 'react';
import { ChevronDown, ChevronUp, Quote, Lightbulb, AlertCircle } from 'lucide-react';
import type { PipelineResult, Clause, RiskLevel } from '../../../types';
import { riskBadgeClass, riskBorderClass } from '../riskHelpers';

interface ClausesTabProps {
  pipeline: PipelineResult;
}

const RISK_FILTERS: (RiskLevel | 'ALL')[] = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

function ClauseCard({ clause }: { clause: Clause }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${riskBorderClass(clause.risk_level)}`}>
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full text-left p-4"
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-xs font-mono text-slate-600">#{clause.clause_number}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${riskBadgeClass(clause.risk_level)}`}>
                {clause.risk_level}
              </span>
              <span className="text-slate-500 text-xs">Risk: {clause.risk_score}/10</span>
              <h4 className="text-white font-semibold text-sm leading-tight">{clause.title}</h4>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
              {clause.simplified_explanation}
            </p>
          </div>
          <div className="flex-shrink-0 mt-1">
            {expanded ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-0 space-y-3 border-t border-slate-800/50">
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Quote className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Original Text</span>
            </div>
            <div className="bg-slate-900/50 border border-slate-700/30 rounded-lg p-3">
              <p className="text-slate-300 text-sm leading-relaxed italic">{clause.original_text}</p>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Why This Risk Level</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">{clause.reasoning}</p>
          </div>

          <div className="bg-blue-950/30 border border-blue-800/30 rounded-lg p-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider">Suggested Fix</span>
            </div>
            <p className="text-blue-200/80 text-sm leading-relaxed">{clause.suggested_fix}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ClausesTab({ pipeline }: ClausesTabProps) {
  const [filter, setFilter] = useState<RiskLevel | 'ALL'>('ALL');
  const clauses = pipeline.pass2.clauses;

  const filtered = filter === 'ALL' ? clauses : clauses.filter((c) => c.risk_level === filter);

  const counts = {
    ALL: clauses.length,
    CRITICAL: clauses.filter((c) => c.risk_level === 'CRITICAL').length,
    HIGH: clauses.filter((c) => c.risk_level === 'HIGH').length,
    MEDIUM: clauses.filter((c) => c.risk_level === 'MEDIUM').length,
    LOW: clauses.filter((c) => c.risk_level === 'LOW').length,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1.5 flex-wrap">
        {RISK_FILTERS.map((level) => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
              filter === level
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-slate-900 text-slate-400 border-slate-700/50 hover:border-slate-600'
            }`}
          >
            {level}
            <span className="ml-1.5 opacity-60">({counts[level]})</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-10 text-slate-500 text-sm">No clauses at this risk level.</div>
      ) : (
        <div className="space-y-2">
          {filtered.map((clause, i) => (
            <ClauseCard key={i} clause={clause} />
          ))}
        </div>
      )}
    </div>
  );
}
