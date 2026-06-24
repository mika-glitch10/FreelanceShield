import { useEffect, useState } from 'react';
import { FileSearch, ShieldAlert, Gavel, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';

interface PipelineProgressProps {
  stage: string;
  error: string | null;
  onRetry: () => void;
}

const STAGES = [
  {
    id: 'pass1',
    icon: FileSearch,
    title: 'Document Intelligence',
    subtitle: 'Detecting contract type, parties, and structure',
    passLabel: 'Pass 1 of 3',
    progress: 33,
  },
  {
    id: 'pass2',
    icon: ShieldAlert,
    title: 'Deep Risk Analysis',
    subtitle: 'Analyzing each clause individually for risk',
    passLabel: 'Pass 2 of 3',
    progress: 66,
  },
  {
    id: 'pass3',
    icon: Gavel,
    title: 'Decision Engine',
    subtitle: 'Aggregating scores and generating recommendations',
    passLabel: 'Pass 3 of 3',
    progress: 95,
  },
];

export default function PipelineProgress({ stage, error, onRetry }: PipelineProgressProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    if (stage === 'error') return;
    const stageInfo = STAGES.find((s) => s.id === stage);
    const target = stage === 'done' ? 100 : stageInfo?.progress ?? 0;

    if (stage === 'pass1') {
      setAnimatedProgress(5);
      const t = setTimeout(() => setAnimatedProgress(target), 100);
      return () => clearTimeout(t);
    }

    setAnimatedProgress(target);
  }, [stage]);

  const currentIdx = STAGES.findIndex((s) => s.id === stage);

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 pt-16">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-red-500/10 border-2 border-red-500/30 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-9 h-9 text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Analysis Failed</h2>
          <p className="text-slate-400 text-sm mb-2 leading-relaxed">
            We couldn't complete the 3-pass analysis.
          </p>
          <div className="bg-red-950/30 border border-red-800/40 rounded-lg p-3 mb-6 mt-4">
            <p className="text-red-200/80 text-xs font-mono text-left break-words">{error}</p>
          </div>
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-900/40"
          >
            <RefreshCw className="w-4 h-4" />
            Retry Analysis
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 pt-16">
      <div className="max-w-md w-full text-center">
        <div className="relative mx-auto w-24 h-24 mb-8">
          <div className="absolute inset-0 bg-blue-600/10 rounded-full animate-ping" />
          <div className="absolute inset-2 bg-blue-600/10 rounded-full animate-ping [animation-delay:300ms]" />
          <div className="relative w-24 h-24 bg-slate-900 border-2 border-blue-600/50 rounded-full flex items-center justify-center">
            {stage === 'done' ? (
              <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            ) : (
              (() => {
                const CurrentIcon = STAGES[Math.max(0, currentIdx)]?.icon ?? FileSearch;
                return <CurrentIcon className="w-10 h-10 text-blue-400 animate-pulse" />;
              })()
            )}
          </div>
        </div>

        {/* Pass indicator */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
          <span className="text-blue-300 text-xs font-semibold uppercase tracking-wider">
            {stage === 'done' ? 'Complete' : STAGES[Math.max(0, currentIdx)]?.passLabel ?? 'Processing'}
          </span>
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">
          {stage === 'done' ? 'Analysis Complete' : STAGES[Math.max(0, currentIdx)]?.title ?? 'Processing...'}
        </h2>
        <p className="text-slate-400 text-sm mb-10">
          {stage === 'done' ? 'Loading your results...' : STAGES[Math.max(0, currentIdx)]?.subtitle ?? ''}
        </p>

        {/* Progress bar */}
        <div className="bg-slate-800 rounded-full h-2 mb-8 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${animatedProgress}%` }}
          />
        </div>

        {/* Stage list */}
        <div className="space-y-3">
          {STAGES.map((s, i) => {
            const isPast = i < currentIdx || stage === 'done';
            const isCurrent = i === currentIdx && stage !== 'done';
            const StageIcon = s.icon;
            return (
              <div
                key={s.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                  isCurrent ? 'bg-blue-950/40 border-blue-700/50' :
                  isPast ? 'bg-slate-900/50 border-slate-800' :
                  'bg-slate-900/20 border-slate-800/50'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isPast ? 'bg-emerald-500/15 border border-emerald-500/30' :
                  isCurrent ? 'bg-blue-500/15 border border-blue-500/30' :
                  'bg-slate-800 border border-slate-700'
                }`}>
                  {isPast ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <StageIcon className={`w-4 h-4 ${isCurrent ? 'text-blue-400 animate-pulse' : 'text-slate-600'}`} />
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <span className={`block text-sm font-medium ${isPast ? 'text-emerald-400' : isCurrent ? 'text-white' : 'text-slate-600'}`}>
                    {s.title}
                  </span>
                  <span className="block text-xs text-slate-600">{s.passLabel}</span>
                </div>
                {isCurrent && (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <div key={d} className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: `${d * 150}ms` }} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
