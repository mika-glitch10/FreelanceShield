import { useState } from 'react';
import {
  FileText, AlertTriangle, Shield, GitBranch, Activity, Bot, Scale, ArrowLeft,
} from 'lucide-react';
import type { Page, PipelineResult } from '../../types';
import OverviewTab from './tabs/OverviewTab';
import ClausesTab from './tabs/ClausesTab';
import NegotiationTab from './tabs/NegotiationTab';
import OutcomeTab from './tabs/OutcomeTab';
import AskAiTab from './tabs/AskAiTab';
import LawyersTab from './tabs/LawyersTab';

interface WorkspaceProps {
  onNavigate: (page: Page) => void;
  pipeline: PipelineResult;
  contractText: string;
}

type WorkspaceTab = 'overview' | 'clauses' | 'negotiation' | 'outcome' | 'chat' | 'lawyers';

export default function AnalysisWorkspace({ onNavigate, pipeline, contractText }: WorkspaceProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');

  const tabs: { id: WorkspaceTab; label: string; icon: typeof FileText; mobile: string }[] = [
    { id: 'overview', label: 'Overview', icon: FileText, mobile: 'Overview' },
    { id: 'clauses', label: 'Clauses', icon: AlertTriangle, mobile: 'Clauses' },
    { id: 'negotiation', label: 'Negotiation Kit', icon: Shield, mobile: 'Negotiate' },
    { id: 'outcome', label: 'Outcome Simulator', icon: GitBranch, mobile: 'Simulate' },
    { id: 'chat', label: 'Ask AI', icon: Bot, mobile: 'Ask AI' },
    { id: 'lawyers', label: 'Lawyers', icon: Scale, mobile: 'Lawyers' },
  ];

  const { pass1, pass2, pass3 } = pipeline;
  const displayText = pipeline.contract_text || contractText;
  const criticalCount = pass2.clauses.filter((c) => c.risk_level === 'CRITICAL').length;
  const highCount = pass2.clauses.filter((c) => c.risk_level === 'HIGH').length;

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      {/* Header bar */}
      <div className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-14">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            <div className="w-px h-5 bg-slate-700" />
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <FileText className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <span className="text-slate-300 text-sm font-medium truncate">{pass1.contract_type}</span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {criticalCount > 0 && (
                <span className="flex items-center gap-1.5 text-xs bg-red-500/15 border border-red-500/25 text-red-400 px-2.5 py-1 rounded-full font-semibold">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full" />{criticalCount} Critical
                </span>
              )}
              {highCount > 0 && (
                <span className="flex items-center gap-1.5 text-xs bg-orange-500/15 border border-orange-500/25 text-orange-400 px-2.5 py-1 rounded-full font-semibold">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full" />{highCount} High
                </span>
              )}
              <span className="text-xs bg-slate-800 border border-slate-700 text-slate-300 px-2.5 py-1 rounded-full font-semibold">
                Grade {pass3.letter_grade}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-10rem)]">
          {/* Left: Document */}
          <div className="lg:w-2/5 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-slate-300 font-semibold text-sm uppercase tracking-wider">Document</h3>
              <span className="text-slate-600 text-xs">{pass1.total_clauses} clauses detected</span>
            </div>
            <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl overflow-auto">
              <div className="p-6">
                <pre className="text-slate-400 text-xs leading-7 whitespace-pre-wrap font-mono">{displayText}</pre>
              </div>
            </div>
          </div>

          {/* Right: Tabbed analysis */}
          <div className="lg:w-3/5 flex flex-col min-h-0">
            <div className="flex gap-0.5 bg-slate-900 border border-slate-800 rounded-xl p-1 mb-3 flex-shrink-0 overflow-x-auto">
              {tabs.map(({ id, label, icon: Icon, mobile }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 sm:px-3 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === id
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{mobile}</span>
                </button>
              ))}
            </div>
            <div
              className={`flex-1 overflow-auto ${activeTab === 'chat' ? 'flex flex-col min-h-0' : ''}`}
            >
              {activeTab === 'overview' && <OverviewTab pipeline={pipeline} />}
              {activeTab === 'clauses' && <ClausesTab pipeline={pipeline} />}
              {activeTab === 'negotiation' && <NegotiationTab pipeline={pipeline} />}
              {activeTab === 'outcome' && <OutcomeTab pipeline={pipeline} />}
              {activeTab === 'chat' && <AskAiTab pipeline={pipeline} />}
              {activeTab === 'lawyers' && <LawyersTab pipeline={pipeline} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
