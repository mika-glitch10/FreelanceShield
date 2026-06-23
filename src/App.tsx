import { useState, useEffect } from 'react';
import type { Page, LoadingStage, AnalysisResult, UserSettings } from './types';
import { analyzeContract } from './lib/api';
import { mockAnalysis } from './data/mockData';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LandingPage from './components/landing/LandingPage';
import Dashboard from './components/dashboard/Dashboard';
import AnalysisWorkspace from './components/workspace/AnalysisWorkspace';
import SettingsPanel from './components/settings/SettingsPanel';
import LoadingAnimation from './components/ui/LoadingAnimation';

const LOADING_STAGES: LoadingStage[] = ['reading', 'checking_laws', 'identifying_risks', 'done'];
const STAGE_DURATIONS = [1100, 1100, 900, 500];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [loadingStage, setLoadingStage] = useState<LoadingStage>('idle');
  const [analysis, setAnalysis] = useState<AnalysisResult>(mockAnalysis);
  const [contractText, setContractText] = useState('');
  const [isAnalysisPending, setIsAnalysisPending] = useState(false);
  const [settings, setSettings] = useState<UserSettings>({
    homeJurisdiction: 'california',
    clientJurisdiction: 'new_york',
    displayName: 'Alex Rivera',
    email: 'alex@alexrivera.design',
  });

  const handleStartAnalysis = (text: string) => {
    setContractText(text);
    setLoadingStage('reading');
    setIsAnalysisPending(true);

    // Fire the real AI call in parallel with the loading animation
    analyzeContract(text, settings.homeJurisdiction, settings.clientJurisdiction)
      .then((result) => {
        setAnalysis(result);
        setIsAnalysisPending(false);
      })
      .catch(() => {
        setAnalysis(mockAnalysis);
        setIsAnalysisPending(false);
      });
  };

  useEffect(() => {
    if (loadingStage === 'idle') return;
    if (loadingStage === 'done') {
      const t = setTimeout(() => {
        setLoadingStage('idle');
        setCurrentPage('workspace');
      }, 500);
      return () => clearTimeout(t);
    }

    const idx = LOADING_STAGES.indexOf(loadingStage);
    const next = LOADING_STAGES[idx + 1];
    if (!next) return;

    // Wait on the final analysis stage until the promise resolves
    if (next === 'done' && isAnalysisPending) {
      return;
    }

    const t = setTimeout(() => setLoadingStage(next), STAGE_DURATIONS[idx]);
    return () => clearTimeout(t);
  }, [loadingStage, isAnalysisPending]);

  // If analysis finishes while we are stuck waiting on identifying_risks, push to done
  useEffect(() => {
    if (!isAnalysisPending && loadingStage === 'identifying_risks') {
      setLoadingStage('done');
    }
  }, [isAnalysisPending, loadingStage]);

  const isLoading = loadingStage !== 'idle';

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {!isLoading && <Header currentPage={currentPage} onNavigate={setCurrentPage} />}

      <main className="flex-1">
        {isLoading ? (
          <LoadingAnimation stage={loadingStage} />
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
          <AnalysisWorkspace
            onNavigate={setCurrentPage}
            analysis={analysis}
            contractText={contractText}
          />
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
