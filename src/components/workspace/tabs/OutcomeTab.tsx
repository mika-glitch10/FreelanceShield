import { useState } from 'react';
import { Loader2, AlertCircle, TrendingDown, Activity, TrendingUp, Zap } from 'lucide-react';
import type { PipelineResult, Clause, SimulationResult } from '../../../types';
import { simulateClause } from '../../../lib/api';
import { riskBadgeClass } from '../riskHelpers';

interface OutcomeTabProps {
  pipeline: PipelineResult;
}

function OutcomeCard({
  clause,
  contractText,
}: {
  clause: Clause;
  contractText: string;
}) {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    if (result) return;
    setLoading(true);
    setError(null);
    simulateClause(clause, contractText)
      .then((res) => setResult(res))
      .catch(() => setError('Failed to simulate outcomes. Try again later.'))
      .finally(() => setLoading(false));
  };

  return (
    <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between gap-3 p-4 border-b border-slate-800/50">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="text-xs font-mono text-slate-600">#{clause.clause_number}</span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full border flex-shrink-0 ${riskBadgeClass(clause.risk_level)}`}>
            {clause.risk_level}
          </span>
          <span className="text-white font-semibold text-sm truncate">{clause.title}</span>
        </div>
        {!result && !loading && !error && (
          <button
            onClick={load}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex-shrink-0"
          >
            <Zap className="w-3.5 h-3.5" />Simulate
          </button>
        )}
      </div>

      {loading && (
        <div className="p-6 flex items-center justify-center gap-2 text-slate-500 text-sm">
          <Loader2 className="w-4 h-4 animate-spin" />
          Simulating outcomes...
        </div>
      )}

      {error && (
        <div className="p-4 flex items-center gap-2 text-red-400 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {result && (
        <div className="p-4 space-y-4">
          <div className="bg-amber-950/20 border border-amber-700/30 rounded-lg p-3 flex items-start gap-2">
            <Zap className="w-3.5 h-3.5 text-amber-400 mt-0.5 flex-shrink-0" />
            <div>
              <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider">What Triggers This?</span>
              <p className="text-amber-200/80 text-sm mt-0.5 leading-relaxed">{result.trigger}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div className="bg-red-950/20 border border-red-700/30 rounded-xl p-3 flex flex-col">
              <div className="flex items-center gap-1.5 mb-2">
                <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Worst Case</span>
              </div>
              <p className="text-red-200/70 text-xs leading-relaxed flex-1">{result.worst_case}</p>
              <div className="mt-2 w-full h-1 bg-red-500 rounded-full" />
            </div>

            <div className="bg-amber-950/20 border border-amber-700/30 rounded-xl p-3 flex flex-col">
              <div className="flex items-center gap-1.5 mb-2">
                <Activity className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">Likely Case</span>
              </div>
              <p className="text-amber-200/70 text-xs leading-relaxed flex-1">{result.likely_case}</p>
              <div className="mt-2 w-1/2 h-1 bg-amber-500 rounded-full" />
            </div>

            <div className="bg-emerald-950/20 border border-emerald-700/30 rounded-xl p-3 flex flex-col">
              <div className="flex items-center gap-1.5 mb-2">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Best Case</span>
              </div>
              <p className="text-emerald-200/70 text-xs leading-relaxed flex-1">{result.best_case}</p>
              <div className="mt-2 w-1/4 h-1 bg-emerald-500 rounded-full" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function OutcomeTab({ pipeline }: OutcomeTabProps) {
  const clauses = pipeline.pass2.clauses.filter(
    (c) => c.risk_level === 'MEDIUM' || c.risk_level === 'HIGH' || c.risk_level === 'CRITICAL'
  );

  if (clauses.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 text-sm">
        No medium-or-higher risk clauses to simulate.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {clauses.map((clause) => (
        <OutcomeCard key={clause.clause_number} clause={clause} contractText={pipeline.contract_text} />
      ))}
    </div>
  );
}
