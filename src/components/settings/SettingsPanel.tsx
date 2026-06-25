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
    <div className="min-h-screen bg-primary-app pt-16 theme-transition">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="font-display text-3xl font-bold text-primary-app mb-1">Settings</h1>
          <p className="text-tertiary-app font-grotesk">Customize FreelanceShield for your needs.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <aside className="sm:w-52 flex-shrink-0 animate-fade-in-up delay-100">
            <div className="bg-surface border border-app rounded-2xl p-2 space-y-1 theme-transition">
              {navItems.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 font-grotesk ${
                    activeSection === id ? 'bg-accent text-white shadow-glow' : 'text-tertiary-app hover:bg-surface-2 hover:text-primary-app'
                  }`}
                >
                  <Icon className="w-4 h-4" />{label}
                </button>
              ))}
            </div>
          </aside>

          <div className="flex-1 min-w-0 animate-fade-in-up delay-200">
            <div className="bg-surface border border-app rounded-2xl p-6 theme-transition">
              {activeSection === 'jurisdiction' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-primary-app font-bold text-xl mb-1">Jurisdiction Settings</h3>
                    <p className="text-tertiary-app text-sm font-grotesk">Set your location and your client's location for contextual legal analysis.</p>
                  </div>
                  <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 theme-transition">
                    <div className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <p className="text-secondary-app text-xs leading-relaxed font-grotesk">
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
                        <label className="block text-secondary-app font-medium text-sm mb-1 font-grotesk">{label}</label>
                        <p className="text-muted-app text-xs mb-3 font-grotesk">{desc}</p>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-app" />
                          <select
                            value={settings[key] as string}
                            onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value as Jurisdiction }))}
                            className="w-full bg-surface-2 border border-app text-secondary-app text-sm rounded-xl pl-9 pr-4 py-3 appearance-none focus:outline-none focus:border-accent transition-colors font-grotesk"
                          >
                            {jurisdictions.map((j) => (
                              <option key={j.value} value={j.value}>{j.label}</option>
                            ))}
                          </select>
                          <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-app rotate-90 pointer-events-none" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-primary-app font-bold text-xl mb-1">Profile Settings</h3>
                    <p className="text-tertiary-app text-sm font-grotesk">Your display name and email used in generated negotiation emails.</p>
                  </div>
                  <div className="space-y-4">
                    {[
                      { label: 'Display Name', key: 'displayName' as keyof UserSettings, placeholder: 'Your full name' },
                      { label: 'Email Address', key: 'email' as keyof UserSettings, placeholder: 'your@email.com' },
                    ].map(({ label, key, placeholder }) => (
                      <div key={key}>
                        <label className="block text-secondary-app font-medium text-sm mb-2 font-grotesk">{label}</label>
                        <input
                          type="text"
                          value={settings[key] as string}
                          onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
                          placeholder={placeholder}
                          className="w-full bg-surface-2 border border-app text-secondary-app text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-accent placeholder-muted-app transition-colors font-grotesk"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'notifications' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-primary-app font-bold text-xl mb-1">Notification Preferences</h3>
                    <p className="text-tertiary-app text-sm font-grotesk">Control when FreelanceShield alerts you about contract issues.</p>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'High Risk Clause Alerts', desc: 'Immediate notification when high-risk clauses are detected', enabled: true },
                      { label: 'Analysis Complete', desc: 'Notify when document scan finishes', enabled: true },
                      { label: 'Weekly Contract Summary', desc: 'Weekly digest of analyzed contracts', enabled: false },
                      { label: 'Jurisdiction Law Updates', desc: 'Alerts when laws in your jurisdiction change', enabled: true },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between bg-surface-2 border border-app rounded-xl p-4 theme-transition">
                        <div className="flex-1 min-w-0 mr-4">
                          <p className="text-secondary-app font-medium text-sm font-grotesk">{item.label}</p>
                          <p className="text-muted-app text-xs mt-0.5 font-grotesk">{item.desc}</p>
                        </div>
                        <div className={`w-10 h-6 rounded-full flex items-center flex-shrink-0 transition-colors ${item.enabled ? 'bg-accent' : 'bg-surface-2 border border-app'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full shadow mx-1 transition-transform ${item.enabled ? 'translate-x-4' : 'translate-x-0'}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-app flex items-center justify-between">
                <button onClick={() => onNavigate('dashboard')} className="text-tertiary-app hover:text-primary-app text-sm transition-colors font-grotesk">
                  ← Back to Dashboard
                </button>
                <button
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 font-grotesk ${
                    saved
                      ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400'
                      : 'bg-accent hover:opacity-90 text-white shadow-glow'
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
