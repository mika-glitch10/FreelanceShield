import { useState } from 'react';
import { Globe, User, Bell, Shield, ChevronRight, Save, CheckCircle2 } from 'lucide-react';
import type { Page, UserSettings, Jurisdiction } from '../../types';
import { jurisdictions } from '../../data/mockData';

interface SettingsPanelProps {
  onNavigate: (page: Page) => void;
  settings: UserSettings;
  onSave: (s: UserSettings) => void;
}

type Section = 'jurisdiction' | 'profile' | 'notifications';

export default function SettingsPanel({ onNavigate, settings: initialSettings, onSave }: SettingsPanelProps) {
  const [activeSection, setActiveSection] = useState<Section>('jurisdiction');
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState<UserSettings>(initialSettings);

  const handleSave = () => {
    onSave(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const navItems = [
    { id: 'jurisdiction' as Section, icon: Globe, label: 'Jurisdiction' },
    { id: 'profile' as Section, icon: User, label: 'Profile' },
    { id: 'notifications' as Section, icon: Bell, label: 'Notifications' },
  ];

  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-16 transition-colors duration-300 text-slate-800 dark:text-slate-100 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900 dark:text-white mb-2">Settings</h1>
          <p className="text-slate-550 dark:text-slate-400 text-sm">Customize FreelanceShield for your professional requirements.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Nav */}
          <aside className="md:w-56 flex-shrink-0">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-2.5 space-y-1.5 shadow-sm dark:shadow-none">
=======
    <div className="min-h-screen bg-primary-app pt-16 theme-transition">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="font-display text-3xl font-bold text-primary-app mb-1">Settings</h1>
          <p className="text-tertiary-app font-grotesk">Customize FreelanceShield for your needs.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <aside className="sm:w-52 flex-shrink-0 animate-fade-in-up delay-100">
            <div className="bg-surface border border-app rounded-2xl p-2 space-y-1 theme-transition">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
              {navItems.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
<<<<<<< HEAD
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all ${
                    activeSection === id 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                      : 'text-slate-550 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
=======
                  className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 font-grotesk ${
                    activeSection === id ? 'bg-accent text-white shadow-glow' : 'text-tertiary-app hover:bg-surface-2 hover:text-primary-app'
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                  }`}
                >
                  <Icon className="w-4 h-4" />{label}
                </button>
              ))}
            </div>
          </aside>

<<<<<<< HEAD
          {/* Form Pane */}
          <div className="flex-1 min-w-0">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6.5 shadow-sm dark:shadow-none transition-colors">
              
              {/* Jurisdiction Settings */}
=======
          <div className="flex-1 min-w-0 animate-fade-in-up delay-200">
            <div className="bg-surface border border-app rounded-2xl p-6 theme-transition">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
              {activeSection === 'jurisdiction' && (
                <div className="space-y-6.5 animate-fade-in-up">
                  <div>
<<<<<<< HEAD
                    <h3 className="text-slate-900 dark:text-white font-serif font-semibold text-xl mb-1.5">Jurisdiction Settings</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">Set your location and your client's location for contextual legal analysis.</p>
                  </div>
                  
                  <div className="bg-blue-50/50 dark:bg-blue-950/15 border border-blue-100 dark:border-blue-900/35 rounded-2xl p-4.5">
                    <div className="flex items-start gap-3">
                      <Shield className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <p className="text-blue-800 dark:text-blue-200/80 text-xs leading-relaxed">
=======
                    <h3 className="font-display text-primary-app font-bold text-xl mb-1">Jurisdiction Settings</h3>
                    <p className="text-tertiary-app text-sm font-grotesk">Set your location and your client's location for contextual legal analysis.</p>
                  </div>
                  <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 theme-transition">
                    <div className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <p className="text-secondary-app text-xs leading-relaxed font-grotesk">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                        Jurisdiction affects how non-compete clauses, IP assignments, and payment terms are evaluated. For example, non-compete clauses are largely unenforceable in California.
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    {[
                      { key: 'homeJurisdiction' as keyof UserSettings, label: 'Your Home Jurisdiction', desc: 'Where you are located and performing the work.' },
                      { key: 'clientJurisdiction' as keyof UserSettings, label: 'Client Jurisdiction', desc: "Where the client's business is registered." },
                    ].map(({ key, label, desc }) => (
                      <div key={key}>
<<<<<<< HEAD
                        <label className="block text-slate-800 dark:text-slate-350 font-bold text-sm mb-1">{label}</label>
                        <p className="text-slate-500 dark:text-slate-500 text-xs mb-3.5 leading-relaxed">{desc}</p>
                        <div className="relative">
                          <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <select
                            value={settings[key] as string}
                            onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value as Jurisdiction }))}
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm rounded-2xl pl-10 pr-10 py-3.5 appearance-none focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
=======
                        <label className="block text-secondary-app font-medium text-sm mb-1 font-grotesk">{label}</label>
                        <p className="text-muted-app text-xs mb-3 font-grotesk">{desc}</p>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-app" />
                          <select
                            value={settings[key] as string}
                            onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value as Jurisdiction }))}
                            className="w-full bg-surface-2 border border-app text-secondary-app text-sm rounded-xl pl-9 pr-4 py-3 appearance-none focus:outline-none focus:border-accent transition-colors font-grotesk"
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                          >
                            {jurisdictions.map((j) => (
                              <option key={j.value} value={j.value}>{j.label}</option>
                            ))}
                          </select>
<<<<<<< HEAD
                          <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
=======
                          <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-app rotate-90 pointer-events-none" />
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Profile Settings */}
              {activeSection === 'profile' && (
                <div className="space-y-6.5 animate-fade-in-up">
                  <div>
<<<<<<< HEAD
                    <h3 className="text-slate-900 dark:text-white font-serif font-semibold text-xl mb-1.5">Profile Settings</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">Your display name and email used in generated negotiation emails.</p>
=======
                    <h3 className="font-display text-primary-app font-bold text-xl mb-1">Profile Settings</h3>
                    <p className="text-tertiary-app text-sm font-grotesk">Your display name and email used in generated negotiation emails.</p>
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                  </div>
                  
                  <div className="space-y-5">
                    {[
                      { label: 'Display Name', key: 'displayName' as keyof UserSettings, placeholder: 'Your full name' },
                      { label: 'Email Address', key: 'email' as keyof UserSettings, placeholder: 'your@email.com' },
                    ].map(({ label, key, placeholder }) => (
                      <div key={key}>
<<<<<<< HEAD
                        <label className="block text-slate-855 dark:text-slate-300 font-bold text-sm mb-2">{label}</label>
=======
                        <label className="block text-secondary-app font-medium text-sm mb-2 font-grotesk">{label}</label>
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                        <input
                          type="text"
                          value={settings[key] as string}
                          onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
                          placeholder={placeholder}
<<<<<<< HEAD
                          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-205 text-sm rounded-2xl px-4.5 py-3.5 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 placeholder-slate-400 dark:placeholder-slate-600 transition-colors"
=======
                          className="w-full bg-surface-2 border border-app text-secondary-app text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-accent placeholder-muted-app transition-colors font-grotesk"
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notifications Preferences */}
              {activeSection === 'notifications' && (
                <div className="space-y-6.5 animate-fade-in-up">
                  <div>
<<<<<<< HEAD
                    <h3 className="text-slate-900 dark:text-white font-serif font-semibold text-xl mb-1.5">Notification Preferences</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">Control when FreelanceShield alerts you about contract issues.</p>
=======
                    <h3 className="font-display text-primary-app font-bold text-xl mb-1">Notification Preferences</h3>
                    <p className="text-tertiary-app text-sm font-grotesk">Control when FreelanceShield alerts you about contract issues.</p>
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { label: 'High Risk Clause Alerts', desc: 'Immediate notification when high-risk clauses are detected', enabled: true },
                      { label: 'Analysis Complete', desc: 'Notify when document scan finishes', enabled: true },
                      { label: 'Weekly Contract Summary', desc: 'Weekly digest of analyzed contracts', enabled: false },
                      { label: 'Jurisdiction Law Updates', desc: 'Alerts when laws in your jurisdiction change', enabled: true },
                    ].map((item) => (
<<<<<<< HEAD
                      <div key={item.label} className="flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-4.5 shadow-sm dark:shadow-none transition-colors">
                        <div className="flex-1 min-w-0 mr-4">
                          <p className="text-slate-800 dark:text-slate-250 font-bold text-sm">{item.label}</p>
                          <p className="text-slate-500 dark:text-slate-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
                        </div>
                        <div className={`w-10 h-6 rounded-full flex items-center flex-shrink-0 cursor-pointer transition-colors duration-300 ${item.enabled ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}>
                          <div className={`w-4.5 h-4.5 bg-white rounded-full shadow-md transition-transform duration-300 mx-0.5 ${item.enabled ? 'translate-x-4.5' : 'translate-x-0'}`} />
=======
                      <div key={item.label} className="flex items-center justify-between bg-surface-2 border border-app rounded-xl p-4 theme-transition">
                        <div className="flex-1 min-w-0 mr-4">
                          <p className="text-secondary-app font-medium text-sm font-grotesk">{item.label}</p>
                          <p className="text-muted-app text-xs mt-0.5 font-grotesk">{item.desc}</p>
                        </div>
                        <div className={`w-10 h-6 rounded-full flex items-center flex-shrink-0 transition-colors ${item.enabled ? 'bg-accent' : 'bg-surface-2 border border-app'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full shadow mx-1 transition-transform ${item.enabled ? 'translate-x-4' : 'translate-x-0'}`} />
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

<<<<<<< HEAD
              {/* Action Buttons Panel */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between transition-colors">
                <button onClick={() => onNavigate('dashboard')} className="text-slate-500 hover:text-blue-650 dark:text-slate-450 dark:hover:text-blue-400 text-xs font-bold uppercase tracking-wider transition-colors">
=======
              <div className="mt-8 pt-6 border-t border-app flex items-center justify-between">
                <button onClick={() => onNavigate('dashboard')} className="text-tertiary-app hover:text-primary-app text-sm transition-colors font-grotesk">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                  ← Back to Dashboard
                </button>
                <button
                  onClick={handleSave}
<<<<<<< HEAD
                  className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm transition-all shadow-md ${
                    saved
                      ? 'bg-emerald-50 dark:bg-emerald-500/25 border border-emerald-100 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 shadow-emerald-500/5'
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/10'
=======
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 font-grotesk ${
                    saved
                      ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400'
                      : 'bg-accent hover:opacity-90 text-white shadow-glow'
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                  }`}
                >
                  {saved ? (<><CheckCircle2 className="w-4.5 h-4.5" />Saved!</>) : (<><Save className="w-4.5 h-4.5" />Save Changes</>)}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
