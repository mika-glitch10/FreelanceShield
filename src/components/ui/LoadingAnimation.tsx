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
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 pt-16">
      <div className="max-w-md w-full text-center">
        <div className="relative mx-auto w-24 h-24 mb-8">
          <div className="absolute inset-0 bg-blue-600/10 rounded-full animate-ping" />
          <div className="absolute inset-2 bg-blue-600/10 rounded-full animate-ping [animation-delay:300ms]" />
          <div className="relative w-24 h-24 bg-slate-900 border-2 border-blue-600/50 rounded-full flex items-center justify-center">
            <CurrentIcon className="w-10 h-10 text-blue-400 animate-pulse" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">
          {stages[Math.max(0, currentIdx)]?.label ?? 'Processing...'}
        </h2>
        <p className="text-slate-400 text-sm mb-10">
          {stages[Math.max(0, currentIdx)]?.sublabel ?? ''}
        </p>

        <div className="bg-slate-800 rounded-full h-2 mb-8 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-3">
          {stages.map((s, i) => {
            const isPast = i < currentIdx;
            const isCurrent = i === currentIdx;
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
                <span className={`text-sm font-medium ${isPast ? 'text-emerald-400' : isCurrent ? 'text-white' : 'text-slate-600'}`}>
                  {s.label}
                </span>
                {isCurrent && (
                  <div className="ml-auto flex gap-1">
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
