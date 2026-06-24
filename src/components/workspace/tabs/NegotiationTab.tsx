import { useState, useEffect } from 'react';
import { Copy, CheckCheck, Shield, Loader2, AlertCircle } from 'lucide-react';
import type { PipelineResult, Clause, NegotiationResult } from '../../../types';
import { negotiateClause } from '../../../lib/api';
import { riskBadgeClass } from '../riskHelpers';

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // clipboard may be blocked; ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
        copied
          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
          : 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-600/30'
      }`}
    >
      {copied ? <><CheckCheck className="w-3.5 h-3.5" />Copied!</> : <><Copy className="w-3.5 h-3.5" />{label}</>}
    </button>
  );
}

function NegotiationItem({
  clause,
  contractText,
  autoLoad,
}: {
  clause: Clause;
  contractText: string;
  autoLoad: boolean;
}) {
  const [result, setResult] = useState<NegotiationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    if (result) return;
    setLoading(true);
    setError(null);
    negotiateClause(clause, contractText)
      .then((res) => setResult(res))
      .catch(() => setError('Failed to generate negotiation. Try again later.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (autoLoad && !result && !loading && !error) {
      load();
    }
  }, [autoLoad]);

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
            <Shield className="w-3.5 h-3.5" />Generate
          </button>
        )}
      </div>

      {loading && (
        <div className="p-6 flex items-center justify-center gap-2 text-slate-500 text-sm">
          <Loader2 className="w-4 h-4 animate-spin" />
          Generating negotiation strategy...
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
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">Alternative Clause</span>
              <CopyButton text={result.alternative_clause} label="Copy" />
            </div>
            <div className="bg-emerald-950/20 border border-emerald-700/30 rounded-lg p-3">
              <p className="text-emerald-200/80 text-sm leading-relaxed">{result.alternative_clause}</p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider">Talking Points</span>
              <CopyButton text={result.talking_points.map((p) => `• ${p}`).join('\n')} label="Copy All" />
            </div>
            <ul className="space-y-1.5">
              {result.talking_points.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-blue-200/80 text-sm">
                  <span className="text-blue-400 mt-1">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider">Fallback Position</span>
              <CopyButton text={result.fallback_position} label="Copy" />
            </div>
            <div className="bg-amber-950/20 border border-amber-700/30 rounded-lg p-3">
              <p className="text-amber-200/80 text-sm leading-relaxed">{result.fallback_position}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function NegotiationTab({ pipeline }: { pipeline: PipelineResult }) {
  const [loading, setLoading] = useState(false);
  const [autoLoad, setAutoLoad] = useState(false);

  const loadAll = () => {
    setLoading(true);
    setAutoLoad(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };
  const contractText = pipeline.contract_text;
  const riskyClauses = pipeline.pass2.clauses.filter(
    (c) => c.risk_level === 'MEDIUM' || c.risk_level === 'HIGH' || c.risk_level === 'CRITICAL'
  );

  if (riskyClauses.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 text-sm">
        No medium-or-higher risk clauses detected — no negotiation needed.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4 flex items-center justify-between gap-3 flex-wrap">
        <div>
          <p className="text-slate-300 text-sm font-semibold mb-0.5">Negotiation Kit</p>
          <p className="text-slate-500 text-xs">{riskyClauses.length} clause(s) flagged for negotiation</p>
        </div>
        <button
          onClick={loadAll}
          disabled={loading}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors"
        >
          {loading ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Generating...</> : <><Shield className="w-3.5 h-3.5" />Generate All (up to 5)</>}
        </button>
      </div>

      {riskyClauses.map((clause) => (
        <NegotiationItem key={clause.clause_number} clause={clause} contractText={contractText} autoLoad={autoLoad} />
      ))}
    </div>
  );
}
