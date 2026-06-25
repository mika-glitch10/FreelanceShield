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
      <div className="min-h-screen bg-primary-app flex items-center justify-center px-4 pt-16 theme-transition">
        <div className="max-w-md w-full text-center animate-scale-in">
          <div className="w-20 h-20 mx-auto mb-6 bg-red-500/10 border-2 border-red-500/30 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-9 h-9 text-red-400" />
          </div>
          <h2 className="font-display text-2xl font-bold text-primary-app mb-2">Analysis Failed</h2>
          <p className="text-tertiary-app text-sm mb-2 leading-relaxed font-grotesk">
            We couldn't complete the 3-pass analysis.
          </p>
          <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-3 mb-6 mt-4">
            <p className="text-red-400 text-xs font-mono text-left break-words">{error}</p>
          </div>
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-3 bg-accent hover:opacity-90 text-white rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-glow font-grotesk"
          >
            <RefreshCw className="w-4 h-4" />
            Retry Analysis
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-app flex items-center justify-center px-4 pt-16 theme-transition">
      <div className="max-w-md w-full text-center">
        <div className="relative mx-auto w-24 h-24 mb-8">
          <div className="absolute inset-0 bg-accent opacity-10 rounded-full animate-ping" />
          <div className="absolute inset-2 bg-accent opacity-10 rounded-full animate-ping [animation-delay:300ms]" />
          <div className="relative w-24 h-24 bg-surface border-2 border-accent/50 rounded-full flex items-center justify-center shadow-glow">
            {stage === 'done' ? (
              <CheckCircle2 className="w-10 h-10 text-emerald-400 animate-scale-in" />
            ) : (
              (() => {
                const CurrentIcon = STAGES[Math.max(0, currentIdx)]?.icon ?? FileSearch;
                return <CurrentIcon className="w-10 h-10 text-accent animate-pulse" />;
              })()
            )}
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-4 animate-fade-in">
          <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
          <span className="text-accent text-xs font-semibold uppercase tracking-wider font-grotesk">
            {stage === 'done' ? 'Complete' : STAGES[Math.max(0, currentIdx)]?.passLabel ?? 'Processing'}
          </span>
        </div>

        <h2 className="font-display text-2xl font-bold text-primary-app mb-2">
          {stage === 'done' ? 'Analysis Complete' : STAGES[Math.max(0, currentIdx)]?.title ?? 'Processing...'}
        </h2>
        <p className="text-tertiary-app text-sm mb-10 font-grotesk">
          {stage === 'done' ? 'Loading your results...' : STAGES[Math.max(0, currentIdx)]?.subtitle ?? ''}
        </p>

        <div className="bg-surface-2 border border-app rounded-full h-2 mb-8 overflow-hidden theme-transition">
          <div
            className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${animatedProgress}%` }}
          />
        </div>

        <div className="space-y-3">
          {STAGES.map((s, i) => {
            const isPast = i < currentIdx || stage === 'done';
            const isCurrent = i === currentIdx && stage !== 'done';
            const StageIcon = s.icon;
            return (
              <div
                key={s.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 theme-transition ${
                  isCurrent ? 'bg-accent/10 border-accent/30' :
                  isPast ? 'bg-surface/50 border-app' :
                  'bg-surface/20 border-app/50'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                  isPast ? 'bg-emerald-500/15 border border-emerald-500/30' :
                  isCurrent ? 'bg-accent/15 border border-accent/30' :
                  'bg-surface-2 border border-app'
                }`}>
                  {isPast ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <StageIcon className={`w-4 h-4 ${isCurrent ? 'text-accent animate-pulse' : 'text-muted-app'}`} />
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <span className={`block text-sm font-medium font-grotesk ${isPast ? 'text-emerald-400' : isCurrent ? 'text-primary-app' : 'text-muted-app'}`}>
                    {s.title}
                  </span>
                  <span className="block text-xs text-muted-app font-grotesk">{s.passLabel}</span>
                </div>
                {isCurrent && (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <div key={d} className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: `${d * 150}ms` }} />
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
