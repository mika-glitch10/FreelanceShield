import { useState, useCallback, useEffect } from 'react';
import type { Page, UserSettings, PipelineResult } from './types';
import { runPipeline } from './lib/api';
import { mockDocumentText } from './data/mockData';
import { useTheme } from './lib/useTheme';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LandingPage from './components/landing/LandingPage';
import Dashboard from './components/dashboard/Dashboard';
import AnalysisWorkspace from './components/workspace/AnalysisWorkspace';
import SettingsPanel from './components/settings/SettingsPanel';
import PipelineProgress from './components/ui/PipelineProgress';

type LoadingStage = 'pass1' | 'pass2' | 'pass3' | 'done' | 'error';

interface LoadingState {
  stage: LoadingStage;
  error: string | null;
  retryText: string;
  retryHome: string;
  retryClient: string;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [loading, setLoading] = useState<LoadingState | null>(null);
  const [pipeline, setPipeline] = useState<PipelineResult | null>(null);
  const [contractText, setContractText] = useState('');
  const [settings, setSettings] = useState<UserSettings>({
    homeJurisdiction: 'california',
    clientJurisdiction: 'new_york',
    displayName: 'Alex Rivera',
    email: 'alex@alexrivera.design',
  });

  // Theme support
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const executePipeline = useCallback(
    (text: string, home: string, client: string) => {
      setLoading({ stage: 'pass1', error: null, retryText: text, retryHome: home, retryClient: client });

      runPipeline(text, home, client)
        .then((result) => {
          setPipeline(result);
          setContractText(text);
          setLoading({ stage: 'done', error: null, retryText: text, retryHome: home, retryClient: client });
          setTimeout(() => {
            setLoading(null);
            setCurrentPage('workspace');
          }, 700);
        })
        .catch((err) => {
          setLoading({
            stage: 'error',
            error: err instanceof Error ? err.message : 'Unknown error during analysis.',
            retryText: text,
            retryHome: home,
            retryClient: client,
          });
        });
    },
    []
  );

  const handleStartAnalysis = (text: string) => {
    const finalText = text && text.trim().length > 20 ? text : mockDocumentText;
    executePipeline(finalText, settings.homeJurisdiction, settings.clientJurisdiction);
  };

  const handleRetry = () => {
    if (loading) {
      executePipeline(loading.retryText, loading.retryHome, loading.retryClient);
    }
  };

  const isLoading = loading !== null && loading.stage !== 'error';

  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300 relative overflow-hidden">
      
      {/* Cinematic Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Glow 1 */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-400/5 dark:bg-blue-600/5 blur-[120px] ambient-glow-1" />
        {/* Glow 2 */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-cyan-400/5 dark:bg-cyan-500/5 blur-[130px] ambient-glow-2" />
      </div>
=======
    <div className="min-h-screen bg-primary-app flex flex-col theme-transition">
      {!isLoading && <Header currentPage={currentPage} onNavigate={setCurrentPage} theme={theme} onToggleTheme={toggleTheme} />}
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa

      {!isLoading && (
        <Header 
          currentPage={currentPage} 
          onNavigate={setCurrentPage} 
          theme={theme} 
          onToggleTheme={toggleTheme} 
        />
      )}

      <main className="flex-1 z-10 relative">
        {loading ? (
          <PipelineProgress stage={loading.stage} error={loading.error} onRetry={handleRetry} />
        ) : currentPage === 'landing' ? (
          <LandingPage onNavigate={setCurrentPage} />
        ) : currentPage === 'dashboard' ? (
          <Dashboard
            onStartAnalysis={handleStartAnalysis}
            onNavigate={setCurrentPage}
            homeJurisdiction={settings.homeJurisdiction}
            clientJurisdiction={settings.clientJurisdiction}
          />
        ) : currentPage === 'workspace' ? (
          pipeline ? (
            <AnalysisWorkspace
              onNavigate={setCurrentPage}
              pipeline={pipeline}
              contractText={contractText}
            />
          ) : null
        ) : currentPage === 'settings' ? (
          <SettingsPanel
            onNavigate={setCurrentPage}
            settings={settings}
            onSave={setSettings}
          />
        ) : null}
      </main>

      {!isLoading && currentPage !== 'workspace' && <Footer />}
    </div>
  );
}
