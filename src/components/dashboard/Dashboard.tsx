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
  if (score >= 65) return 'text-red-400';
  if (score >= 40) return 'text-amber-400';
  return 'text-emerald-400';
}

function getRiskLabel(score: number) {
  if (score >= 65) return 'High Risk';
  if (score >= 40) return 'Medium Risk';
  return 'Low Risk';
}

function getRiskBg(score: number) {
  if (score >= 65) return 'bg-red-500/10 border-red-500/20';
  if (score >= 40) return 'bg-amber-500/10 border-amber-500/20';
  return 'bg-emerald-500/10 border-emerald-500/20';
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

  const canAnalyze =
    (activeTab === 'upload' && uploadedFileName) ||
    (activeTab === 'paste' && pastedText.trim().length > 50);

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sticky top-24">
              <h3 className="text-slate-200 font-semibold text-sm uppercase tracking-wider mb-4">
                Past Contracts
              </h3>
              <div className="space-y-2">
                {mockPastContracts.map((contract) => (
                  <button
                    key={contract.id}
                    onClick={() => onNavigate('workspace')}
                    className="w-full text-left bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 rounded-xl p-3 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                        <span className="text-slate-300 text-xs font-medium truncate">
                          {contract.filename}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400 flex-shrink-0 mt-0.5 transition-colors" />
                    </div>
                    <div className="text-slate-500 text-xs mb-2">{contract.clientName}</div>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${getRiskBg(contract.riskScore)} ${getRiskColor(contract.riskScore)}`}>
                        {getRiskLabel(contract.riskScore)}
                      </span>
                      <span className="text-slate-600 text-xs">{contract.analyzedAt}</span>
                    </div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => onNavigate('settings')}
                className="mt-4 w-full text-center text-slate-500 hover:text-slate-300 text-xs transition-colors"
              >
                Manage jurisdictions →
              </button>
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1 min-w-0">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">Analyze Your Contract</h1>
              <p className="text-slate-400">
                Upload a document or paste contract text to receive an instant AI-powered risk assessment.
              </p>
            </div>

            <div className="flex gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1 mb-6 w-fit">
              {[
                { id: 'upload' as const, label: 'Upload File' },
                { id: 'paste' as const, label: 'Paste Text' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'upload' && (
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => !uploadedFileName && fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl transition-all cursor-pointer ${
                  isDragging ? 'border-blue-500 bg-blue-950/20' :
                  uploadedFileName ? 'border-emerald-500/50 bg-emerald-950/10 cursor-default' :
                  'border-slate-700 hover:border-blue-600 bg-slate-900/50 hover:bg-slate-900'
                }`}
              >
                <input ref={fileInputRef} type="file" accept=".pdf,.docx,.png,.jpg,.jpeg" className="hidden" onChange={handleFileChange} />
                <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
                  {uploadedFileName ? (
                    <>
                      <div className="w-14 h-14 bg-emerald-500/15 rounded-2xl flex items-center justify-center mb-4 border border-emerald-500/20">
                        <FileText className="w-7 h-7 text-emerald-400" />
                      </div>
                      <p className="text-emerald-300 font-semibold mb-1">{uploadedFileName}</p>
                      <p className="text-slate-500 text-sm mb-4">Ready to analyze</p>
                      <button onClick={(e) => { e.stopPropagation(); setUploadedFileName(null); }} className="flex items-center gap-1.5 text-slate-500 hover:text-red-400 text-sm transition-colors">
                        <X className="w-3.5 h-3.5" />Remove file
                      </button>
                    </>
                  ) : (
                    <>
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border transition-colors ${isDragging ? 'bg-blue-500/20 border-blue-500/30' : 'bg-slate-800 border-slate-700'}`}>
                        <Upload className={`w-7 h-7 ${isDragging ? 'text-blue-400' : 'text-slate-400'}`} />
                      </div>
                      <p className="text-white font-semibold text-lg mb-2">
                        {isDragging ? 'Drop your file here' : 'Drag & drop your contract'}
                      </p>
                      <p className="text-slate-400 text-sm mb-5">or click to browse your files</p>
                      <div className="flex items-center gap-4 text-slate-600 text-xs">
                        <div className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" />PDF, DOCX</div>
                        <div className="flex items-center gap-1.5"><Image className="w-3.5 h-3.5" />PNG, JPG</div>
                        <span>Up to 10MB</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'paste' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-1">
                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste your contract text here..."
                  className="w-full bg-transparent text-slate-200 placeholder-slate-600 text-sm leading-relaxed p-4 resize-none focus:outline-none min-h-64 font-mono"
                  rows={16}
                />
                <div className="flex items-center justify-between px-4 py-2 border-t border-slate-800">
                  <span className="text-slate-600 text-xs">
                    {pastedText.length} characters
                    {pastedText.trim().length > 0 && pastedText.trim().length < 50 && (
                      <span className="ml-2 text-amber-500">– paste more text for a complete analysis</span>
                    )}
                  </span>
                  {pastedText && (
                    <button onClick={() => setPastedText('')} className="text-slate-600 hover:text-red-400 text-xs transition-colors">
                      Clear
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="flex items-start gap-3 mt-4 bg-blue-950/20 border border-blue-900/30 rounded-xl p-4">
              <AlertCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
              <p className="text-blue-200/70 text-xs leading-relaxed">
                For best results, include the complete contract document. Your contract data is processed securely via AI and never stored without your permission.
              </p>
            </div>

            <div className="mt-6">
              <button
                onClick={handleAnalyze}
                disabled={!canAnalyze}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                  canAnalyze
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/40 hover:-translate-y-0.5'
                    : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                }`}
              >
                Scan Document
              </button>
              {!canAnalyze && (
                <p className="text-slate-600 text-sm text-center mt-2">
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
