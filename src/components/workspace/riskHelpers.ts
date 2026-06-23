import type { RiskLevel, LetterGrade, Decision } from '../../types';

export function riskBadgeClass(risk: RiskLevel): string {
  const map: Record<RiskLevel, string> = {
    LOW: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    MEDIUM: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    HIGH: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
    CRITICAL: 'bg-red-500/15 text-red-400 border-red-500/30',
  };
  return map[risk] ?? map.LOW;
}

export function riskBorderClass(risk: RiskLevel): string {
  const map: Record<RiskLevel, string> = {
    LOW: 'border-emerald-500/30 bg-emerald-950/10',
    MEDIUM: 'border-amber-500/30 bg-amber-950/10',
    HIGH: 'border-orange-500/30 bg-orange-950/10',
    CRITICAL: 'border-red-500/30 bg-red-950/10',
  };
  return map[risk] ?? map.LOW;
}

export function gradeColor(grade: LetterGrade): string {
  const map: Record<LetterGrade, string> = {
    A: 'text-emerald-400 border-emerald-500',
    B: 'text-lime-400 border-lime-500',
    C: 'text-yellow-400 border-yellow-500',
    D: 'text-orange-400 border-orange-500',
    F: 'text-red-400 border-red-500',
  };
  return map[grade] ?? map.C;
}

export function gradeBg(grade: LetterGrade): string {
  const map: Record<LetterGrade, string> = {
    A: 'bg-emerald-500/10 border-emerald-500/30',
    B: 'bg-lime-500/10 border-lime-500/30',
    C: 'bg-yellow-500/10 border-yellow-500/30',
    D: 'bg-orange-500/10 border-orange-500/30',
    F: 'bg-red-500/10 border-red-500/30',
  };
  return map[grade] ?? map.C;
}

export function decisionConfig(decision: Decision): { icon: string; bg: string; accent: string; label: string } {
  switch (decision) {
    case 'SIGN':
      return { icon: 'check', bg: 'bg-emerald-950/40 border-emerald-600/40', accent: 'text-emerald-400', label: 'SIGN' };
    case 'NEGOTIATE':
      return { icon: 'alert', bg: 'bg-amber-950/40 border-amber-600/40', accent: 'text-amber-400', label: 'NEGOTIATE' };
    case 'ESCALATE':
      return { icon: 'alert-octagon', bg: 'bg-red-950/40 border-red-600/40', accent: 'text-red-400', label: 'ESCALATE' };
    default:
      return { icon: 'help', bg: 'bg-slate-800 border-slate-600', accent: 'text-slate-300', label: 'REVIEW' };
  }
}
