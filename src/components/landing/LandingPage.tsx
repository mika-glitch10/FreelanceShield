import {
  Shield, ScanSearch, BarChart3, Lock, ArrowRight, CheckCircle2,
  AlertTriangle, FileText, Zap, Globe, Users, ChevronRight,
} from 'lucide-react';
import type { Page } from '../../types';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

const features = [
  { icon: ScanSearch, title: 'Instant Document Scan', description: 'Upload a PDF, DOCX, or paste text. Our AI engine extracts every clause and obligation in seconds.', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-500/5 dark:bg-blue-950/20', border: 'border-blue-100 dark:border-blue-500/20' },
  { icon: BarChart3, title: 'Plain-Language Summaries', description: 'No more deciphering legalese. Get every clause translated into clear, actionable language you can actually use.', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/5 dark:bg-emerald-500/10', border: 'border-emerald-100 dark:border-emerald-500/20' },
  { icon: AlertTriangle, title: 'Red-Flag Detection', description: 'Automatically identifies High, Medium, and Low risk clauses — non-competes, IP grabs, unpaid revision traps.', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-500/5 dark:bg-red-500/10', border: 'border-red-100 dark:border-red-500/20' },
  { icon: Lock, title: 'Jurisdiction-Aware Analysis', description: 'Set your home and client jurisdiction to get legally contextualized insights specific to your locale.', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/5 dark:bg-amber-500/10', border: 'border-amber-100 dark:border-amber-500/20' },
  { icon: Zap, title: 'AI Negotiation Draft', description: 'Automatically generates a professional counter-offer email targeting every high-risk clause found.', color: 'text-cyan-600 dark:text-cyan-400', bg: 'bg-cyan-500/5 dark:bg-cyan-500/10', border: 'border-cyan-100 dark:border-cyan-500/20' },
  { icon: Globe, title: 'Multi-Format Support', description: 'Accepts PDF, DOCX, PNG, JPG, and raw text. Analyze contracts wherever you receive them.', color: 'text-slate-600 dark:text-slate-350', bg: 'bg-slate-500/5 dark:bg-slate-500/10', border: 'border-slate-200 dark:border-slate-500/20' },
];

const steps = [
  { number: '01', icon: FileText, title: 'Scan', description: 'Upload your contract document or paste the text directly. We support PDF, DOCX, and images.' },
  { number: '02', icon: ScanSearch, title: 'Analyze', description: 'Our AI scans every clause, cross-references jurisdiction laws, and categorizes risk levels.' },
  { number: '03', icon: Shield, title: 'Protect', description: 'Review the risk report and use the generated negotiation email to push back confidently.' },
];

const stats = [
  { value: '50K+', label: 'Contracts Analyzed' },
  { value: '12', label: 'Jurisdictions Covered' },
  { value: '94%', label: 'Risk Detection Rate' },
  { value: '3s', label: 'Average Analysis Time' },
];

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-primary-app text-primary-app theme-transition">
      {/* Hero */}
      <section className="relative pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-hero-bg pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent opacity-[0.06] rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute top-40 left-10 w-32 h-32 border border-accent opacity-10 rounded-full animate-float" />
        <div className="absolute top-60 right-20 w-24 h-24 border border-accent opacity-10 rounded-full animate-float delay-500" />

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-accent text-sm font-medium font-grotesk">AI-Powered Contract Intelligence</span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.05] animate-fade-in-up delay-100">
            Stop Signing Contracts
            <br />
            <span className="text-gradient-animated">You Don't Understand</span>
          </h1>
          <p className="text-secondary-app text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-grotesk animate-fade-in-up delay-200">
            FreelanceShield scans freelance and gig contracts for hidden risks, explains every clause in plain English, and helps you negotiate better terms — in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <button
              onClick={() => onNavigate('dashboard')}
              className="group flex items-center gap-2 bg-accent hover:opacity-90 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-lg shadow-glow hover:-translate-y-0.5 font-grotesk"
            >
              Analyze Your Contract Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2 bg-surface-2 hover:bg-elevated text-primary-app font-medium px-8 py-4 rounded-xl transition-all duration-200 text-lg border border-app hover:border-app-2 font-grotesk"
            >
              View Sample Analysis
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-10 animate-fade-in-up delay-500">
            {['No account required', 'Free to analyze', 'Private & secure'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-tertiary-app text-sm font-grotesk">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                {item}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-app bg-surface/50 theme-transition">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }, i) => (
              <div key={label} className="text-center animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="font-display text-4xl font-extrabold text-primary-app mb-1">{value}</div>
                <div className="text-tertiary-app text-sm font-grotesk">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3 font-grotesk">How It Works</p>
            <h2 className="font-display text-4xl font-bold text-primary-app mb-4">Three Steps to Contract Clarity</h2>
            <p className="text-tertiary-app text-lg max-w-xl mx-auto font-grotesk">From upload to negotiation-ready in under 10 seconds.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.number} className="relative animate-fade-in-up" style={{ animationDelay: `${i * 150}ms` }}>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-accent/30 to-transparent z-10 -translate-x-4" />
                )}
                <div className="bg-surface border border-app rounded-2xl p-8 hover:border-accent/50 hover:shadow-app-lg transition-all duration-300 group theme-transition">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="font-display text-5xl font-black text-accent/15 group-hover:text-accent/30 transition-colors leading-none select-none">{step.number}</div>
                    <div className="w-10 h-10 bg-accent/15 rounded-xl flex items-center justify-center border border-accent/20">
                      <step.icon className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <h3 className="font-display text-primary-app font-bold text-xl mb-2">{step.title}</h3>
                  <p className="text-tertiary-app text-sm leading-relaxed font-grotesk">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-surface/30 theme-transition">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3 font-grotesk">Features</p>
            <h2 className="font-display text-4xl font-bold text-primary-app mb-4">Everything You Need to Stay Protected</h2>
            <p className="text-tertiary-app text-lg max-w-xl mx-auto font-grotesk">Built for freelancers, consultants, and independent contractors who can't afford legal surprises.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`rounded-2xl border ${f.border} ${f.bg} p-6 hover:scale-[1.02] hover:shadow-app-lg transition-all duration-300 animate-fade-in-up`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-4 border ${f.border}`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="font-display text-primary-app font-semibold text-base mb-2">{f.title}</h3>
                <p className="text-tertiary-app text-sm leading-relaxed font-grotesk">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3 font-grotesk">Risk Assessment</p>
              <h2 className="font-display text-4xl font-bold text-primary-app mb-5">See Every Risk, Ranked by Severity</h2>
              <p className="text-tertiary-app text-lg mb-8 leading-relaxed font-grotesk">
                Our AI categorizes contract clauses into three risk tiers so you know exactly what to push back on.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { color: 'bg-red-500', label: 'High Risk', desc: 'Clauses that could cost you money, rights, or freedom' },
                  { color: 'bg-amber-500', label: 'Medium Risk', desc: 'Clauses that need negotiation or close monitoring' },
                  { color: 'bg-emerald-500', label: 'Low Risk', desc: 'Standard clauses — good to be aware of' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className={`w-3 h-3 ${item.color} rounded-full mt-1.5 flex-shrink-0`} />
                    <div>
                      <span className="text-primary-app font-medium text-sm font-grotesk">{item.label}:</span>{' '}
                      <span className="text-tertiary-app text-sm font-grotesk">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate('dashboard')}
                className="group flex items-center gap-2 text-accent hover:opacity-80 font-medium transition-colors font-grotesk"
              >
                Try it with your contract
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="space-y-3">
              {[
                { risk: 'HIGH', color: 'border-red-500/40 bg-red-500/5', badge: 'bg-red-500/15 text-red-400 border-red-500/30', title: 'Unlimited Revision Policy', text: '"Client may request unlimited revisions until fully satisfied..."' },
                { risk: 'MEDIUM', color: 'border-amber-500/40 bg-amber-500/5', badge: 'bg-amber-500/15 text-amber-400 border-amber-500/30', title: 'Net-60 Payment Terms', text: '"Client shall remit payment within sixty (60) days of invoice..."' },
                { risk: 'LOW', color: 'border-emerald-500/40 bg-emerald-500/5', badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', title: 'Termination for Convenience', text: '"Either party may terminate this Agreement with 14 days written notice..."' },
              ].map((card, i) => (
                <div
                  key={card.risk}
                  className={`rounded-xl border ${card.color} p-4 animate-slide-in-right theme-transition`}
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-display text-primary-app font-semibold text-sm">{card.title}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${card.badge} ml-3 flex-shrink-0 font-grotesk`}>{card.risk}</span>
                  </div>
                  <p className="text-tertiary-app text-xs italic font-grotesk">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-surface/30 theme-transition">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="w-5 h-5 text-tertiary-app" />
              <span className="text-tertiary-app text-sm font-grotesk">Trusted by freelancers worldwide</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-primary-app">Loved by Independent Professionals</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-7">
            {[
              { quote: "I almost signed a contract with a 12-month non-compete. FreelanceShield caught it immediately and gave me the exact counter-language to write back.", name: 'Maya T.', role: 'UX Designer, California' },
              { quote: "The negotiation email feature alone saved me hours. I copied it, sent it, and the client agreed to Net-30 terms the same day.", name: 'James K.', role: 'Software Developer, UK' },
              { quote: "As someone operating in India with clients in the US, the jurisdiction-aware analysis is a game changer for understanding my rights.", name: 'Priya S.', role: 'Content Strategist, India' },
            ].map((t, i) => (
              <div
                key={t.name}
                className="bg-surface border border-app rounded-2xl p-6 hover:shadow-app-lg transition-shadow duration-300 animate-fade-in-up theme-transition"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <p className="text-secondary-app text-sm leading-relaxed mb-5 font-grotesk">"{t.quote}"</p>
                <div>
                  <div className="font-display text-primary-app font-semibold text-sm">{t.name}</div>
                  <div className="text-muted-app text-xs font-grotesk">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <div className="bg-gradient-to-br from-accent/10 to-surface border border-accent/30 rounded-3xl p-12 relative overflow-hidden theme-transition">
            <div className="absolute top-0 right-0 w-40 h-40 bg-accent opacity-10 rounded-full blur-3xl animate-pulse" />
            <Shield className="w-12 h-12 text-accent mx-auto mb-6 relative" />
            <h2 className="font-display text-4xl font-bold text-primary-app mb-4 relative">Your Contract. Your Rights. Protected.</h2>
            <p className="text-tertiary-app text-lg mb-8 max-w-xl mx-auto font-grotesk relative">
              Don't sign another contract without understanding every clause. Analyze your first contract free — no account needed.
            </p>
            <button
              onClick={() => onNavigate('dashboard')}
              className="group inline-flex items-center gap-2 bg-accent hover:opacity-90 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-lg shadow-glow hover:-translate-y-0.5 font-grotesk relative"
            >
              Analyze Your Contract Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
