import { useState } from 'react';
import { Settings, Globe, User, Bell, Shield, ChevronRight, Save, CheckCircle2 } from 'lucide-react';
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
    <div className="min-h-screen bg-slate-950 pt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-1">Settings</h1>
          <p className="text-slate-400">Customize FreelanceShield for your needs.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <aside className="sm:w-52 flex-shrink-0">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 space-y-1">
              {navItems.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeSection === id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />{label}
                </button>
              ))}
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              {activeSection === 'jurisdiction' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-white font-bold text-xl mb-1">Jurisdiction Settings</h3>
                    <p className="text-slate-400 text-sm">Set your location and your client's location for contextual legal analysis.</p>
                  </div>
                  <div className="bg-blue-950/20 border border-blue-800/30 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <p className="text-blue-200/70 text-xs leading-relaxed">
                        Jurisdiction affects how non-compete clauses, IP assignments, and payment terms are evaluated. For example, non-compete clauses are largely unenforceable in California.
                      </p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {[
                      { key: 'homeJurisdiction' as keyof UserSettings, label: 'Your Home Jurisdiction', desc: 'Where you are located and performing the work.' },
                      { key: 'clientJurisdiction' as keyof UserSettings, label: 'Client Jurisdiction', desc: "Where the client's business is registered." },
                    ].map(({ key, label, desc }) => (
                      <div key={key}>
                        <label className="block text-slate-300 font-medium text-sm mb-1">{label}</label>
                        <p className="text-slate-500 text-xs mb-3">{desc}</p>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                          <select
                            value={settings[key] as string}
                            onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value as Jurisdiction }))}
                            className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl pl-9 pr-4 py-3 appearance-none focus:outline-none focus:border-blue-500 transition-colors"
                          >
                            {jurisdictions.map((j) => (
                              <option key={j.value} value={j.value}>{j.label}</option>
                            ))}
                          </select>
                          <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 rotate-90 pointer-events-none" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-white font-bold text-xl mb-1">Profile Settings</h3>
                    <p className="text-slate-400 text-sm">Your display name and email used in generated negotiation emails.</p>
                  </div>
                  <div className="space-y-4">
                    {[
                      { label: 'Display Name', key: 'displayName' as keyof UserSettings, placeholder: 'Your full name' },
                      { label: 'Email Address', key: 'email' as keyof UserSettings, placeholder: 'your@email.com' },
                    ].map(({ label, key, placeholder }) => (
                      <div key={key}>
                        <label className="block text-slate-300 font-medium text-sm mb-2">{label}</label>
                        <input
                          type="text"
                          value={settings[key] as string}
                          onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
                          placeholder={placeholder}
                          className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 placeholder-slate-600 transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'notifications' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-white font-bold text-xl mb-1">Notification Preferences</h3>
                    <p className="text-slate-400 text-sm">Control when FreelanceShield alerts you about contract issues.</p>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'High Risk Clause Alerts', desc: 'Immediate notification when high-risk clauses are detected', enabled: true },
                      { label: 'Analysis Complete', desc: 'Notify when document scan finishes', enabled: true },
                      { label: 'Weekly Contract Summary', desc: 'Weekly digest of analyzed contracts', enabled: false },
                      { label: 'Jurisdiction Law Updates', desc: 'Alerts when laws in your jurisdiction change', enabled: true },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
                        <div className="flex-1 min-w-0 mr-4">
                          <p className="text-slate-200 font-medium text-sm">{item.label}</p>
                          <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
                        </div>
                        <div className={`w-10 h-6 rounded-full flex items-center flex-shrink-0 ${item.enabled ? 'bg-blue-600' : 'bg-slate-700'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full shadow mx-1 transition-transform ${item.enabled ? 'translate-x-4' : 'translate-x-0'}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between">
                <button onClick={() => onNavigate('dashboard')} className="text-slate-400 hover:text-white text-sm transition-colors">
                  ← Back to Dashboard
                </button>
                <button
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    saved
                      ? 'bg-emerald-600/20 border border-emerald-500/30 text-emerald-400'
                      : 'bg-blue-600 hover:bg-blue-500 text-white'
                  }`}
                >
                  {saved ? (<><CheckCircle2 className="w-4 h-4" />Saved!</>) : (<><Save className="w-4 h-4" />Save Changes</>)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
