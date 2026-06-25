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
              {navItems.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all ${
                    activeSection === id 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' 
                      : 'text-slate-550 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />{label}
                </button>
              ))}
            </div>
          </aside>

          {/* Form Pane */}
          <div className="flex-1 min-w-0">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6.5 shadow-sm dark:shadow-none transition-colors">
              
              {/* Jurisdiction Settings */}
              {activeSection === 'jurisdiction' && (
                <div className="space-y-6.5 animate-fade-in-up">
                  <div>
                    <h3 className="text-slate-900 dark:text-white font-serif font-semibold text-xl mb-1.5">Jurisdiction Settings</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">Set your location and your client's location for contextual legal analysis.</p>
                  </div>
                  
                  <div className="bg-blue-50/50 dark:bg-blue-950/15 border border-blue-100 dark:border-blue-900/35 rounded-2xl p-4.5">
                    <div className="flex items-start gap-3">
                      <Shield className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <p className="text-blue-800 dark:text-blue-200/80 text-xs leading-relaxed">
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
                        <label className="block text-slate-800 dark:text-slate-350 font-bold text-sm mb-1">{label}</label>
                        <p className="text-slate-500 dark:text-slate-500 text-xs mb-3.5 leading-relaxed">{desc}</p>
                        <div className="relative">
                          <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <select
                            value={settings[key] as string}
                            onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value as Jurisdiction }))}
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm rounded-2xl pl-10 pr-10 py-3.5 appearance-none focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
                          >
                            {jurisdictions.map((j) => (
                              <option key={j.value} value={j.value}>{j.label}</option>
                            ))}
                          </select>
                          <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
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
                    <h3 className="text-slate-900 dark:text-white font-serif font-semibold text-xl mb-1.5">Profile Settings</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">Your display name and email used in generated negotiation emails.</p>
                  </div>
                  
                  <div className="space-y-5">
                    {[
                      { label: 'Display Name', key: 'displayName' as keyof UserSettings, placeholder: 'Your full name' },
                      { label: 'Email Address', key: 'email' as keyof UserSettings, placeholder: 'your@email.com' },
                    ].map(({ label, key, placeholder }) => (
                      <div key={key}>
                        <label className="block text-slate-855 dark:text-slate-300 font-bold text-sm mb-2">{label}</label>
                        <input
                          type="text"
                          value={settings[key] as string}
                          onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
                          placeholder={placeholder}
                          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-205 text-sm rounded-2xl px-4.5 py-3.5 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 placeholder-slate-400 dark:placeholder-slate-600 transition-colors"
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
                    <h3 className="text-slate-900 dark:text-white font-serif font-semibold text-xl mb-1.5">Notification Preferences</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">Control when FreelanceShield alerts you about contract issues.</p>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { label: 'High Risk Clause Alerts', desc: 'Immediate notification when high-risk clauses are detected', enabled: true },
                      { label: 'Analysis Complete', desc: 'Notify when document scan finishes', enabled: true },
                      { label: 'Weekly Contract Summary', desc: 'Weekly digest of analyzed contracts', enabled: false },
                      { label: 'Jurisdiction Law Updates', desc: 'Alerts when laws in your jurisdiction change', enabled: true },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-4.5 shadow-sm dark:shadow-none transition-colors">
                        <div className="flex-1 min-w-0 mr-4">
                          <p className="text-slate-800 dark:text-slate-250 font-bold text-sm">{item.label}</p>
                          <p className="text-slate-500 dark:text-slate-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
                        </div>
                        <div className={`w-10 h-6 rounded-full flex items-center flex-shrink-0 cursor-pointer transition-colors duration-300 ${item.enabled ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}>
                          <div className={`w-4.5 h-4.5 bg-white rounded-full shadow-md transition-transform duration-300 mx-0.5 ${item.enabled ? 'translate-x-4.5' : 'translate-x-0'}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons Panel */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between transition-colors">
                <button onClick={() => onNavigate('dashboard')} className="text-slate-500 hover:text-blue-650 dark:text-slate-450 dark:hover:text-blue-400 text-xs font-bold uppercase tracking-wider transition-colors">
                  ← Back to Dashboard
                </button>
                <button
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm transition-all shadow-md ${
                    saved
                      ? 'bg-emerald-50 dark:bg-emerald-500/25 border border-emerald-100 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 shadow-emerald-500/5'
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/10'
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
