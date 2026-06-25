import { useState, useRef } from 'react';
import { Upload, FileText, Image, AlertCircle, X, ChevronRight } from 'lucide-react';
import type { Page } from '../../types';
import { mockPastContracts, mockDocumentText } from '../../data/mockData';

interface DashboardProps {
  onStartAnalysis: (text: string) => void;
  onNavigate: (page: Page) => void;
  homeJurisdiction: string;
  clientJurisdiction: string;
}

function getRiskColor(score: number) {
  if (score >= 65) return 'text-red-650 dark:text-red-400';
  if (score >= 40) return 'text-amber-650 dark:text-amber-400';
  return 'text-emerald-650 dark:text-emerald-450';
}

function getRiskLabel(score: number) {
  if (score >= 65) return 'High Risk';
  if (score >= 40) return 'Medium Risk';
  return 'Low Risk';
}

function getRiskBg(score: number) {
  if (score >= 65) return 'bg-red-50 dark:bg-red-500/10 border-red-100 dark:border-red-500/20';
  if (score >= 40) return 'bg-amber-50 dark:bg-amber-500/10 border-amber-100 dark:border-amber-500/20';
  return 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/20';
}

export default function Dashboard({
  onStartAnalysis,
  onNavigate,
}: DashboardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) setUploadedFileName(file.name);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFileName(file.name);
  };

  const handleAnalyze = () => {
    const text = activeTab === 'paste' ? pastedText.trim() : mockDocumentText;
    onStartAnalysis(text);
  };

  const handleSelectPastContract = () => {
    // Navigate straight to workspace using mock text
    onStartAnalysis(mockDocumentText);
  };

  const canAnalyze =
    (activeTab === 'upload' && uploadedFileName) ||
    (activeTab === 'paste' && pastedText.trim().length > 50);

  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-16 transition-colors duration-300 text-slate-800 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar - Past Contracts */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-5.5 sticky top-24 shadow-sm dark:shadow-none">
              
              <h3 className="text-slate-400 dark:text-slate-500 font-semibold text-[10px] uppercase tracking-widest mb-4">
                Past Contracts
              </h3>
              
              <div className="space-y-3">
                {mockPastContracts.map((contract) => (
                  <button
                    key={contract.id}
                    onClick={handleSelectPastContract}
                    className="w-full text-left bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl p-3.5 transition-all group"
=======
    <div className="min-h-screen bg-primary-app pt-16 theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0 animate-fade-in-up">
            <div className="bg-surface border border-app rounded-2xl p-5 sticky top-24 theme-transition">
              <h3 className="text-secondary-app font-semibold text-sm uppercase tracking-wider mb-4 font-grotesk">
                Past Contracts
              </h3>
              <div className="space-y-2">
                {mockPastContracts.map((contract, i) => (
                  <button
                    key={contract.id}
                    onClick={() => onNavigate('workspace')}
                    className="w-full text-left bg-surface-2 hover:bg-elevated border border-app hover:border-app-2 rounded-xl p-3 transition-all duration-200 group animate-fade-in-up"
                    style={{ animationDelay: `${i * 80}ms` }}
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
<<<<<<< HEAD
                        <FileText className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span className="text-slate-800 dark:text-slate-200 text-xs font-bold truncate">
                          {contract.filename}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-600 group-hover:text-blue-500 dark:group-hover:text-blue-400 flex-shrink-0 transition-colors" />
                    </div>
                    
                    <div className="text-slate-500 dark:text-slate-450 text-[11px] mb-2">{contract.clientName}</div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getRiskBg(contract.riskScore)} ${getRiskColor(contract.riskScore)}`}>
                        {getRiskLabel(contract.riskScore)}
                      </span>
                      <span className="text-slate-400 dark:text-slate-600 text-[10px]">{contract.analyzedAt}</span>
=======
                        <FileText className="w-3.5 h-3.5 text-muted-app flex-shrink-0" />
                        <span className="text-secondary-app text-xs font-medium truncate font-grotesk">
                          {contract.filename}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-muted-app group-hover:text-accent flex-shrink-0 mt-0.5 transition-colors" />
                    </div>
                    <div className="text-muted-app text-xs mb-2 font-grotesk">{contract.clientName}</div>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${getRiskBg(contract.riskScore)} ${getRiskColor(contract.riskScore)} font-grotesk`}>
                        {getRiskLabel(contract.riskScore)}
                      </span>
                      <span className="text-muted-app text-xs font-grotesk">{contract.analyzedAt}</span>
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                    </div>
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => onNavigate('settings')}
<<<<<<< HEAD
                className="mt-5 w-full text-center text-slate-500 dark:text-slate-450 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-semibold transition-colors"
=======
                className="mt-4 w-full text-center text-muted-app hover:text-accent text-xs transition-colors font-grotesk"
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
              >
                Manage jurisdictions →
              </button>
              
            </div>
          </aside>

<<<<<<< HEAD
          {/* Main Content Pane */}
          <main className="flex-1 min-w-0">
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900 dark:text-white mb-2.5">
                Analyze Your Contract
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl">
                Upload a document or paste contract text to receive an instant AI-powered compliance risk assessment.
              </p>
            </div>

            {/* Tab Swapper */}
            <div className="flex gap-1.5 bg-slate-200/50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-1 mb-6.5 w-fit">
=======
          {/* Main */}
          <main className="flex-1 min-w-0 animate-fade-in-up delay-100">
            <div className="mb-8">
              <h1 className="font-display text-3xl font-bold text-primary-app mb-2">Analyze Your Contract</h1>
              <p className="text-tertiary-app font-grotesk">
                Upload a document or paste contract text to receive an instant AI-powered risk assessment.
              </p>
            </div>

            <div className="flex gap-1 bg-surface border border-app rounded-xl p-1 mb-6 w-fit theme-transition">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
              {[
                { id: 'upload' as const, label: 'Upload File' },
                { id: 'paste' as const, label: 'Paste Text' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
<<<<<<< HEAD
                  className={`px-6 py-2.5 rounded-xl text-xs font-semibold tracking-wider transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
=======
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 font-grotesk ${
                    activeTab === tab.id
                      ? 'bg-accent text-white shadow-glow'
                      : 'text-tertiary-app hover:text-primary-app'
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Upload Tab */}
            {activeTab === 'upload' && (
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => !uploadedFileName && fileInputRef.current?.click()}
<<<<<<< HEAD
                className={`relative border-2 border-dashed rounded-[28px] transition-all duration-300 cursor-pointer ${
                  isDragging ? 'border-blue-500 bg-blue-500/5 dark:bg-blue-950/20 shadow-lg shadow-blue-500/5' :
                  uploadedFileName ? 'border-emerald-500/50 bg-emerald-500/5 dark:bg-emerald-950/5 cursor-default' :
                  'border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm dark:shadow-none'
=======
                className={`relative border-2 border-dashed rounded-2xl transition-all duration-300 cursor-pointer theme-transition ${
                  isDragging ? 'border-accent bg-accent/5' :
                  uploadedFileName ? 'border-emerald-500/50 bg-emerald-500/5 cursor-default' :
                  'border-app hover:border-accent bg-surface/50 hover:bg-surface'
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                }`}
              >
                <input ref={fileInputRef} type="file" accept=".pdf,.docx,.png,.jpg,.jpeg" className="hidden" onChange={handleFileChange} />
                
                <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
                  {uploadedFileName ? (
                    <>
<<<<<<< HEAD
                      <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-500/15 rounded-2xl flex items-center justify-center mb-5 border border-emerald-100 dark:border-emerald-500/20 shadow-sm animate-fade-in-up">
                        <FileText className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <p className="text-emerald-800 dark:text-emerald-300 font-bold mb-1">{uploadedFileName}</p>
                      <p className="text-slate-400 dark:text-slate-500 text-xs mb-5">Ready to scan document</p>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setUploadedFileName(null); }} 
                        className="flex items-center gap-1.5 text-slate-500 hover:text-red-500 text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/20 hover:text-red-650 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-red-100 dark:hover:border-red-900/30 transition-all"
                      >
=======
                      <div className="w-14 h-14 bg-emerald-500/15 rounded-2xl flex items-center justify-center mb-4 border border-emerald-500/20 animate-scale-in">
                        <FileText className="w-7 h-7 text-emerald-400" />
                      </div>
                      <p className="text-emerald-300 font-semibold mb-1 font-display">{uploadedFileName}</p>
                      <p className="text-muted-app text-sm mb-4 font-grotesk">Ready to analyze</p>
                      <button onClick={(e) => { e.stopPropagation(); setUploadedFileName(null); }} className="flex items-center gap-1.5 text-muted-app hover:text-red-400 text-sm transition-colors font-grotesk">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                        <X className="w-3.5 h-3.5" />Remove file
                      </button>
                    </>
                  ) : (
                    <>
<<<<<<< HEAD
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border transition-all duration-300 ${
                        isDragging 
                          ? 'bg-blue-100 border-blue-300 text-blue-600 scale-105' 
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
                      } shadow-sm`}>
                        <Upload className="w-8 h-8 animate-pulse" />
                      </div>
                      <p className="text-slate-900 dark:text-white font-bold text-lg mb-2">
                        {isDragging ? 'Drop your file here' : 'Drag & drop your contract'}
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">or click to browse your files</p>
                      <div className="flex items-center gap-4 text-slate-450 dark:text-slate-500 text-[11px] font-medium">
=======
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border transition-colors ${isDragging ? 'bg-accent/20 border-accent/30' : 'bg-surface-2 border-app'}`}>
                        <Upload className={`w-7 h-7 ${isDragging ? 'text-accent' : 'text-tertiary-app'}`} />
                      </div>
                      <p className="text-primary-app font-semibold text-lg mb-2 font-display">
                        {isDragging ? 'Drop your file here' : 'Drag & drop your contract'}
                      </p>
                      <p className="text-tertiary-app text-sm mb-5 font-grotesk">or click to browse your files</p>
                      <div className="flex items-center gap-4 text-muted-app text-xs font-grotesk">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                        <div className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" />PDF, DOCX</div>
                        <div className="flex items-center gap-1.5"><Image className="w-3.5 h-3.5" />PNG, JPG</div>
                        <div className="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full" />
                        <span>Up to 10MB</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Paste Tab */}
            {activeTab === 'paste' && (
<<<<<<< HEAD
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-1 shadow-sm dark:shadow-none">
                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste the complete text of your contract here..."
                  className="w-full bg-transparent text-slate-805 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 text-sm leading-relaxed p-5.5 resize-none focus:outline-none min-h-64 font-mono transition-colors"
                  rows={16}
                />
                <div className="flex items-center justify-between px-5.5 py-3 border-t border-slate-200 dark:border-slate-800/60">
                  <span className="text-slate-455 dark:text-slate-500 text-xs">
=======
              <div className="bg-surface border border-app rounded-2xl p-1 theme-transition">
                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste your contract text here..."
                  className="w-full bg-transparent text-secondary-app placeholder-muted-app text-sm leading-relaxed p-4 resize-none focus:outline-none min-h-64 font-mono"
                  rows={16}
                />
                <div className="flex items-center justify-between px-4 py-2 border-t border-app">
                  <span className="text-muted-app text-xs font-grotesk">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                    {pastedText.length} characters
                    {pastedText.trim().length > 0 && pastedText.trim().length < 50 && (
                      <span className="ml-2 text-amber-600 dark:text-amber-500 font-semibold">– type at least 50 chars</span>
                    )}
                  </span>
                  {pastedText && (
<<<<<<< HEAD
                    <button 
                      onClick={() => setPastedText('')} 
                      className="text-slate-500 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 text-xs font-semibold transition-colors"
                    >
=======
                    <button onClick={() => setPastedText('')} className="text-muted-app hover:text-red-400 text-xs transition-colors font-grotesk">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                      Clear
                    </button>
                  )}
                </div>
              </div>
            )}

<<<<<<< HEAD
            {/* Info Message Banner */}
            <div className="flex items-start gap-3 mt-5 bg-blue-50/50 dark:bg-blue-950/15 border border-blue-100 dark:border-blue-900/35 rounded-2xl p-4.5">
              <AlertCircle className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <p className="text-blue-800 dark:text-blue-200/80 text-xs leading-relaxed">
                For best results, include the complete contract document. Your contract data is processed securely via AI and never stored without your explicit permission.
=======
            <div className="flex items-start gap-3 mt-4 bg-accent/5 border border-accent/20 rounded-xl p-4 theme-transition">
              <AlertCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
              <p className="text-secondary-app text-xs leading-relaxed font-grotesk">
                For best results, include the complete contract document. Your contract data is processed securely via AI and never stored without your permission.
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
              </p>
            </div>

            {/* Scan Trigger Button */}
            <div className="mt-7">
              <button
                onClick={handleAnalyze}
                disabled={!canAnalyze}
<<<<<<< HEAD
                className={`w-full py-4.5 rounded-2xl font-bold text-base transition-all duration-300 ${
                  canAnalyze
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-0.5'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
=======
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 font-grotesk ${
                  canAnalyze
                    ? 'bg-accent hover:opacity-90 text-white shadow-glow hover:-translate-y-0.5'
                    : 'bg-surface-2 text-muted-app cursor-not-allowed border border-app'
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                }`}
              >
                Scan Document
              </button>
              {!canAnalyze && (
<<<<<<< HEAD
                <p className="text-slate-455 dark:text-slate-600 text-xs text-center mt-2.5">
=======
                <p className="text-muted-app text-sm text-center mt-2 font-grotesk">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                  {activeTab === 'upload' ? 'Upload a file to enable analysis' : 'Paste at least 50 characters to enable analysis'}
                </p>
              )}
            </div>

          </main>
        </div>

      </div>
    </div>
  );
}
