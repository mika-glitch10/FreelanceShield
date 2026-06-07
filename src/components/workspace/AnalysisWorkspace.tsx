import { useState } from 'react';
import {
  FileText, AlertTriangle, MessageSquare, Calendar, Users,
  Package, CreditCard, ChevronDown, ChevronUp, Copy,
  CheckCheck, ArrowLeft, Sparkles,
} from 'lucide-react';
import type { Page, RiskLevel, AnalysisResult } from '../../types';
import { mockDocumentText } from '../../data/mockData';

interface WorkspaceProps {
  onNavigate: (page: Page) => void;
  analysis: AnalysisResult;
  contractText: string;
}

type WorkspaceTab = 'summary' | 'risks' | 'negotiation';

function RiskBadge({ risk }: { risk: RiskLevel }) {
  const styles: Record<RiskLevel, string> = {
    HIGH: 'bg-red-500/15 text-red-400 border-red-500/30',
    MEDIUM: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    LOW: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  };
  return (
    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${styles[risk]}`}>
      {risk}
    </span>
  );
}

function RiskCard({ flag }: { flag: AnalysisResult['red_flags'][0] }) {
  const [expanded, setExpanded] = useState(false);
  const borderStyles: Record<RiskLevel, string> = {
    HIGH: 'border-red-500/30 bg-red-950/10',
    MEDIUM: 'border-amber-500/30 bg-amber-950/10',
    LOW: 'border-emerald-500/30 bg-emerald-950/10',
  };
  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${borderStyles[flag.risk_level]}`}>
      <button onClick={() => setExpanded(!expanded)} className="w-full text-left p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <RiskBadge risk={flag.risk_level} />
              <span className="text-white font-semibold text-sm">{flag.clause_title}</span>
            </div>
          </div>
          <div className="flex-shrink-0 mt-1">
            {expanded ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
          </div>
        </div>
      </button>
      {expanded && (
        <div className="px-4 pb-4 pt-0 space-y-3 border-t border-slate-800/50">
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1.5">Why This Is a Risk</p>
            <p className="text-slate-300 text-sm leading-relaxed">{flag.plain_language_explanation}</p>
          </div>
          <div className="bg-blue-950/30 border border-blue-800/30 rounded-lg p-3">
            <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Suggested Counter</p>
            <p className="text-blue-200/80 text-sm leading-relaxed">{flag.recommended_fix}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryTab({ analysis }: { analysis: AnalysisResult }) {
  const { metadata, deliverables, red_flags } = analysis;
  const highCount = red_flags.filter((f) => f.risk_level === 'HIGH').length;
  const medCount = red_flags.filter((f) => f.risk_level === 'MEDIUM').length;
  const lowCount = red_flags.filter((f) => f.risk_level === 'LOW').length;

  const metaItems = [
    { icon: Users, label: 'Parties Involved', content: metadata.parties },
    { icon: Calendar, label: 'Timeline', content: metadata.effective_date },
    { icon: CreditCard, label: 'Compensation', content: metadata.compensation },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-blue-950/20 border border-blue-800/30 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <p className="text-blue-300 text-xs font-semibold uppercase tracking-wider">AI Summary</p>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">
          This contract contains{' '}
          {highCount > 0 && <span className="text-red-400 font-semibold">{highCount} high-risk clause{highCount !== 1 ? 's' : ''}</span>}
          {highCount > 0 && medCount > 0 && ', '}
          {medCount > 0 && <span className="text-amber-400 font-semibold">{medCount} medium-risk clause{medCount !== 1 ? 's' : ''}</span>}
          {(highCount > 0 || medCount > 0) && lowCount > 0 && ', and '}
          {lowCount > 0 && <span className="text-emerald-400 font-semibold">{lowCount} standard clause{lowCount !== 1 ? 's' : ''}</span>}
          {highCount > 0 && <span className="text-amber-300 font-medium">. Negotiation strongly recommended before signing.</span>}
          {highCount === 0 && medCount > 0 && <span className="text-amber-300 font-medium">. Review medium-risk items before signing.</span>}
          {highCount === 0 && medCount === 0 && <span className="text-emerald-300 font-medium">. This contract appears relatively balanced.</span>}
        </p>
      </div>

      <div className="grid sm:grid-cols-1 gap-3">
        {metaItems.map(({ icon: Icon, label, content }) => (
          <div key={label} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <Icon className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{label}</span>
            </div>
            <p className="text-slate-200 text-sm leading-relaxed">{content}</p>
          </div>
        ))}
      </div>

      {deliverables.length > 0 && (
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Deliverables</span>
          </div>
          <ul className="space-y-1.5">
            {deliverables.map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                <span className="text-blue-400 mt-1">•</span>
                {d}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function RisksTab({ analysis }: { analysis: AnalysisResult }) {
  const { red_flags } = analysis;
  const high = red_flags.filter((f) => f.risk_level === 'HIGH');
  const medium = red_flags.filter((f) => f.risk_level === 'MEDIUM');
  const low = red_flags.filter((f) => f.risk_level === 'LOW');
  const overallScore = Math.round(
    (high.length * 100 + medium.length * 50 + low.length * 20) /
    Math.max(red_flags.length * 100, 1) * 100
  );

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-slate-300 font-semibold text-sm">Overall Risk Score</span>
          <span className={`text-2xl font-black ${overallScore >= 65 ? 'text-red-400' : overallScore >= 40 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {overallScore}/100
          </span>
        </div>
        <div className="bg-slate-800 rounded-full h-3 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500" style={{ width: `${overallScore}%` }} />
        </div>
        <div className="flex justify-between text-xs text-slate-600 mt-1.5">
          <span>Low Risk</span><span>High Risk</span>
        </div>
        <div className="flex gap-4 mt-3 text-xs">
          {high.length > 0 && <span className="text-red-400 font-semibold">{high.length} High</span>}
          {medium.length > 0 && <span className="text-amber-400 font-semibold">{medium.length} Medium</span>}
          {low.length > 0 && <span className="text-emerald-400 font-semibold">{low.length} Low</span>}
        </div>
      </div>

      {high.length > 0 && (
        <div>
          <h4 className="text-red-400 font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />High Risk ({high.length})
          </h4>
          <div className="space-y-2">{high.map((f, i) => <RiskCard key={i} flag={f} />)}</div>
        </div>
      )}

      {medium.length > 0 && (
        <div>
          <h4 className="text-amber-400 font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />Medium Risk ({medium.length})
          </h4>
          <div className="space-y-2">{medium.map((f, i) => <RiskCard key={i} flag={f} />)}</div>
        </div>
      )}

      {low.length > 0 && (
        <div>
          <h4 className="text-emerald-400 font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />Standard Clauses ({low.length})
          </h4>
          <div className="space-y-2">{low.map((f, i) => <RiskCard key={i} flag={f} />)}</div>
        </div>
      )}

      {red_flags.length === 0 && (
        <div className="text-center py-10 text-slate-500 text-sm">No risk clauses detected.</div>
      )}
    </div>
  );
}

function NegotiationTab({ analysis }: { analysis: AnalysisResult }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(analysis.counter_offer_email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-950/20 border border-blue-800/30 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-1.5">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <p className="text-blue-300 text-xs font-semibold uppercase tracking-wider">AI-Generated Counter-Offer Email</p>
        </div>
        <p className="text-slate-400 text-xs leading-relaxed">
          Based on the risk clauses identified, this email proposes targeted, professional modifications. Personalize before sending.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-800/50">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-slate-500" />
            <span className="text-slate-400 text-sm font-medium">Negotiation Email Draft</span>
          </div>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              copied
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-600/30'
            }`}
          >
            {copied ? (<><CheckCheck className="w-3.5 h-3.5" />Copied!</>) : (<><Copy className="w-3.5 h-3.5" />Copy to Clipboard</>)}
          </button>
        </div>
        <div className="p-4 overflow-auto max-h-96">
          <pre className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-sans">
            {analysis.counter_offer_email}
          </pre>
        </div>
      </div>

      <div className="flex items-start gap-3 bg-amber-950/20 border border-amber-700/30 rounded-xl p-3">
        <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
        <p className="text-amber-200/70 text-xs leading-relaxed">
          Replace placeholder names and verify all details before sending. This draft is for educational purposes and does not constitute legal advice.
        </p>
      </div>
    </div>
  );
}

export default function AnalysisWorkspace({ onNavigate, analysis, contractText }: WorkspaceProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('summary');

  const displayText = contractText && contractText !== 'MOCK_FILE_UPLOAD' ? contractText : mockDocumentText;

  const highCount = analysis.red_flags.filter((f) => f.risk_level === 'HIGH').length;
  const medCount = analysis.red_flags.filter((f) => f.risk_level === 'MEDIUM').length;

  const tabs = [
    { id: 'summary' as WorkspaceTab, label: 'TL;DR Summary', icon: FileText },
    { id: 'risks' as WorkspaceTab, label: 'Risk Assessment', icon: AlertTriangle },
    { id: 'negotiation' as WorkspaceTab, label: 'Negotiation AI', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      <div className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-14">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Dashboard</span>
            </button>
            <div className="w-px h-5 bg-slate-700" />
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <span className="text-slate-300 text-sm font-medium truncate">Contract Analysis</span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              {highCount > 0 && (
                <span className="hidden sm:flex items-center gap-1.5 text-xs bg-red-500/15 border border-red-500/25 text-red-400 px-2.5 py-1 rounded-full font-semibold">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full" />{highCount} High Risk
                </span>
              )}
              {medCount > 0 && (
                <span className="hidden sm:flex items-center gap-1.5 text-xs bg-amber-500/15 border border-amber-500/25 text-amber-400 px-2.5 py-1 rounded-full font-semibold">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />{medCount} Medium
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-10rem)]">
          {/* Left Pane */}
          <div className="lg:w-1/2 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-slate-300 font-semibold text-sm uppercase tracking-wider">Document</h3>
              <span className="text-slate-600 text-xs">Extracted text view</span>
            </div>
            <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl overflow-auto">
              <div className="p-6">
                <pre className="text-slate-400 text-xs leading-7 whitespace-pre-wrap font-mono">{displayText}</pre>
              </div>
            </div>
          </div>

          {/* Right Pane */}
          <div className="lg:w-1/2 flex flex-col min-h-0">
            <div className="flex gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1 mb-3 flex-shrink-0">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 sm:px-3 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                    activeTab === id
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
            <div className="flex-1 overflow-auto">
              {activeTab === 'summary' && <SummaryTab analysis={analysis} />}
              {activeTab === 'risks' && <RisksTab analysis={analysis} />}
              {activeTab === 'negotiation' && <NegotiationTab analysis={analysis} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
