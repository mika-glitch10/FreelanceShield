import { useEffect, useState } from 'react';
import { Shield, Scale, ScanSearch, CheckCircle2 } from 'lucide-react';
import type { LoadingStage } from '../../types';

interface LoadingAnimationProps {
  stage: LoadingStage;
}

const stages = [
  { id: 'reading' as LoadingStage, icon: ScanSearch, label: 'Pass 1 of 3 — Document Intelligence', sublabel: 'Detecting contract type, parties, jurisdiction and structure' },
  { id: 'checking_laws' as LoadingStage, icon: Scale, label: 'Pass 2 of 3 — Deep Risk Analysis', sublabel: 'Analyzing clauses, checking conflicts, and identifying red flags' },
  { id: 'identifying_risks' as LoadingStage, icon: Shield, label: 'Pass 3 of 3 — Decision Engine', sublabel: 'Aggregating clause scores, assigning risk grade and priority actions' },
];

export default function LoadingAnimation({ stage }: LoadingAnimationProps) {
  const [progress, setProgress] = useState(0);
  const currentIdx = stages.findIndex((s) => s.id === stage);

  useEffect(() => {
    const targets: Record<LoadingStage, number> = {
      idle: 0, reading: 28, checking_laws: 60, identifying_risks: 88, done: 100,
    };
    setProgress(targets[stage] ?? 0);
  }, [stage]);

  const CurrentIcon = stages[Math.max(0, currentIdx)]?.icon ?? ScanSearch;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-center px-4 pt-20 transition-colors duration-300">
      <div className="max-w-md w-full text-center">
        
        {/* Spinner Visual */}
        <div className="relative mx-auto w-24 h-24 mb-8">
          <div className="absolute inset-0 bg-blue-600/10 dark:bg-blue-600/15 rounded-full animate-ping" />
          <div className="absolute inset-2 bg-blue-600/10 dark:bg-blue-600/15 rounded-full animate-ping [animation-delay:300ms]" />
          <div className="relative w-24 h-24 bg-white dark:bg-slate-900 border-2 border-blue-500/50 rounded-full flex items-center justify-center shadow-sm">
            <CurrentIcon className="w-10 h-10 text-blue-600 dark:text-blue-400 animate-pulse" />
          </div>
        </div>

        <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2">
          {stages[Math.max(0, currentIdx)]?.label ?? 'Processing...'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-10">
          {stages[Math.max(0, currentIdx)]?.sublabel ?? ''}
        </p>

        {/* Progress Bar */}
        <div className="bg-slate-200 dark:bg-slate-800 rounded-full h-2 mb-8 overflow-hidden transition-colors">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Steps */}
        <div className="space-y-3.5">
          {stages.map((s, i) => {
            const isPast = i < currentIdx;
            const isCurrent = i === currentIdx;
            const StageIcon = s.icon;
            return (
              <div
                key={s.id}
                className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl border transition-all duration-300 ${
                  isCurrent 
                    ? 'bg-blue-50/60 dark:bg-blue-950/20 border-blue-200 dark:border-blue-700/50 shadow-sm' 
                    : isPast 
                      ? 'bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800/80' 
                      : 'bg-white/40 dark:bg-slate-900/10 border-slate-100 dark:border-slate-800/20'
                }`}
              >
                <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                  isPast 
                    ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-100 dark:border-emerald-500/30' 
                    : isCurrent 
                      ? 'bg-blue-50 dark:bg-blue-500/15 border-blue-100 dark:border-blue-500/30' 
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}>
                  {isPast ? (
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <StageIcon className={`w-4.5 h-4.5 ${isCurrent ? 'text-blue-600 dark:text-blue-400 animate-pulse' : 'text-slate-400'}`} />
                  )}
                </div>
                <span className={`text-sm font-semibold text-left transition-colors ${isPast ? 'text-emerald-700 dark:text-emerald-400' : isCurrent ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                  {s.label}
                </span>
                {isCurrent && (
                  <div className="ml-auto flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <div key={d} className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: `${d * 150}ms` }} />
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
