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
<<<<<<< HEAD
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4 pt-20 transition-colors duration-300">
        <div className="max-w-md w-full text-center animate-fade-in-up">
          <div className="w-20 h-20 mx-auto mb-6 bg-red-50 dark:bg-red-500/10 border-2 border-red-200 dark:border-red-500/30 rounded-full flex items-center justify-center shadow-sm">
            <AlertTriangle className="w-9 h-9 text-red-500 dark:text-red-400" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2.5">Analysis Failed</h2>
          <p className="text-slate-650 dark:text-slate-400 text-sm mb-4 leading-relaxed">
            We couldn't complete the 3-pass contract analysis.
          </p>
          <div className="bg-red-50/50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-2xl p-4 mb-7">
            <p className="text-red-800 dark:text-red-300 text-xs font-mono text-left break-all leading-relaxed">{error}</p>
          </div>
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-500/20"
=======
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
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
          >
            <RefreshCw className="w-4 h-4" />
            Retry Analysis
          </button>
        </div>
      </div>
    );
  }

  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4 pt-20 transition-colors duration-300">
      <div className="max-w-md w-full text-center">
        
        {/* Cinematic Contract Laser Scanner Animation */}
        <div className="relative w-full max-w-sm h-48 mx-auto mb-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-md dark:shadow-none overflow-hidden p-6 transition-all duration-300">
          {/* Laser Scanner Beam */}
          {stage !== 'done' && <div className="scanner-beam" />}
          
          {/* Simulated text lines */}
          <div className="space-y-3.5 font-mono text-left select-none opacity-20 dark:opacity-40">
            <div className="h-2.5 bg-slate-350 dark:bg-slate-700 rounded w-3/4" />
            <div className="h-2.5 bg-slate-350 dark:bg-slate-700 rounded w-full" />
            <div className="h-2.5 bg-slate-350 dark:bg-slate-700 rounded w-5/6" />
            <div className="h-2.5 bg-slate-350 dark:bg-slate-700 rounded w-2/3" />
            <div className="h-2.5 bg-slate-350 dark:bg-slate-700 rounded w-full" />
            <div className="h-2.5 bg-slate-350 dark:bg-slate-700 rounded w-11/12" />
          </div>
        </div>

        {/* Pass indicator badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-full mb-5 transition-colors">
          <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full animate-pulse" />
          <span className="text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider">
            {stage === 'done' ? 'Analysis Complete' : STAGES[Math.max(0, currentIdx)]?.passLabel ?? 'Processing'}
          </span>
        </div>

        <h2 className="text-2xl font-serif font-semibold text-slate-900 dark:text-white mb-2">
          {stage === 'done' ? 'Analysis Complete' : STAGES[Math.max(0, currentIdx)]?.title ?? 'Processing...'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
          {stage === 'done' ? 'Loading your results workspace...' : STAGES[Math.max(0, currentIdx)]?.subtitle ?? ''}
        </p>

        {/* Progress bar */}
        <div className="bg-slate-200 dark:bg-slate-800 rounded-full h-2 mb-10 overflow-hidden transition-colors">
=======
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
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
          <div
            className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${animatedProgress}%` }}
          />
        </div>

<<<<<<< HEAD
        {/* Stage List */}
        <div className="space-y-3.5">
=======
        <div className="space-y-3">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
          {STAGES.map((s, i) => {
            const isPast = i < currentIdx || stage === 'done';
            const isCurrent = i === currentIdx && stage !== 'done';
            const StageIcon = s.icon;
            return (
              <div
                key={s.id}
<<<<<<< HEAD
                className={`flex items-center gap-3 px-4.5 py-3.5 rounded-2xl border transition-all duration-300 ${
                  isCurrent 
                    ? 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-400/50 dark:border-blue-700/50 shadow-sm' 
                    : isPast 
                      ? 'bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800/80 opacity-80' 
                      : 'bg-white/40 dark:bg-slate-900/10 border-slate-100 dark:border-slate-900/30 opacity-40'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border transition-all ${
                  isPast 
                    ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-100 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400' 
                    : isCurrent 
                      ? 'bg-blue-550/15 border-blue-400/40 text-blue-600 dark:text-blue-400' 
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
=======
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
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                }`}>
                  {isPast ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
<<<<<<< HEAD
                    <StageIcon className={`w-5 h-5 ${isCurrent ? 'text-blue-600 dark:text-blue-400 animate-pulse' : 'text-slate-500'}`} />
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <span className={`block text-sm font-semibold transition-colors ${
                    isPast 
                      ? 'text-emerald-800 dark:text-emerald-405 font-bold' 
                      : isCurrent 
                        ? 'text-slate-900 dark:text-white' 
                        : 'text-slate-450 dark:text-slate-500'
                  }`}>
                    {s.title}
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-550">{s.passLabel}</span>
=======
                    <StageIcon className={`w-4 h-4 ${isCurrent ? 'text-accent animate-pulse' : 'text-muted-app'}`} />
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <span className={`block text-sm font-medium font-grotesk ${isPast ? 'text-emerald-400' : isCurrent ? 'text-primary-app' : 'text-muted-app'}`}>
                    {s.title}
                  </span>
                  <span className="block text-xs text-muted-app font-grotesk">{s.passLabel}</span>
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                </div>
                {isCurrent && (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((d) => (
<<<<<<< HEAD
                      <div key={d} className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: `${d * 150}ms` }} />
=======
                      <div key={d} className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: `${d * 150}ms` }} />
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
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
