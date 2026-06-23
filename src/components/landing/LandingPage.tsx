import {
  Shield, ScanSearch, BarChart3, Lock, ArrowRight, CheckCircle2,
  AlertTriangle, FileText, Zap, Globe, Users, ChevronRight,
} from 'lucide-react';
import type { Page } from '../../types';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

const features = [
  { icon: ScanSearch, title: 'Instant Document Scan', description: 'Upload a PDF, DOCX, or paste text. Our AI engine extracts every clause and obligation in seconds.', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  { icon: BarChart3, title: 'Plain-Language Summaries', description: 'No more deciphering legalese. Get every clause translated into clear, actionable language you can actually use.', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  { icon: AlertTriangle, title: 'Red-Flag Detection', description: 'Automatically identifies High, Medium, and Low risk clauses — non-competes, IP grabs, unpaid revision traps.', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
  { icon: Lock, title: 'Jurisdiction-Aware Analysis', description: 'Set your home and client jurisdiction to get legally contextualized insights specific to your locale.', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  { icon: Zap, title: 'AI Negotiation Draft', description: 'Automatically generates a professional counter-offer email targeting every high-risk clause found.', color: 'text-blue-300', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  { icon: Globe, title: 'Multi-Format Support', description: 'Accepts PDF, DOCX, PNG, JPG, and raw text. Analyze contracts wherever you receive them.', color: 'text-slate-300', bg: 'bg-slate-500/10', border: 'border-slate-500/20' },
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
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="relative pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-8">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            <span className="text-blue-300 text-sm font-medium">AI-Powered Contract Intelligence</span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.05]">
            Stop Signing Contracts
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              You Don't Understand
            </span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            FreelanceShield scans freelance and gig contracts for hidden risks, explains every clause in plain English, and helps you negotiate better terms — in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-lg shadow-lg shadow-blue-900/40 hover:shadow-blue-800/60 hover:-translate-y-0.5"
            >
              Analyze Your Contract Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium px-8 py-4 rounded-xl transition-all duration-200 text-lg border border-slate-700 hover:border-slate-600"
            >
              View Sample Analysis
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-10">
            {['No account required', 'Free to analyze', 'Private & secure'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-slate-400 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-800 bg-slate-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-4xl font-extrabold text-white mb-1">{value}</div>
                <div className="text-slate-400 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">How It Works</p>
            <h2 className="text-4xl font-bold text-white mb-4">Three Steps to Contract Clarity</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">From upload to negotiation-ready in under 10 seconds.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.number} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-slate-700 to-transparent z-10 -translate-x-4" />
                )}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-700/50 transition-colors group">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="text-5xl font-black text-slate-800 group-hover:text-blue-900/60 transition-colors leading-none select-none">{step.number}</div>
                    <div className="w-10 h-10 bg-blue-600/15 rounded-xl flex items-center justify-center border border-blue-600/20">
                      <step.icon className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Features</p>
            <h2 className="text-4xl font-bold text-white mb-4">Everything You Need to Stay Protected</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Built for freelancers, consultants, and independent contractors who can't afford legal surprises.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className={`rounded-2xl border ${f.border} ${f.bg} p-6 hover:scale-[1.02] transition-transform`}>
                <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-4 border ${f.border}`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Risk Assessment</p>
              <h2 className="text-4xl font-bold text-white mb-5">See Every Risk, Ranked by Severity</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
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
                      <span className="text-white font-medium text-sm">{item.label}:</span>{' '}
                      <span className="text-slate-400 text-sm">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate('dashboard')}
                className="group flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
              >
                Try it with your contract
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="space-y-3">
              {[
                { risk: 'HIGH', color: 'border-red-500/40 bg-red-950/20', badge: 'bg-red-500/15 text-red-400 border-red-500/30', title: 'Unlimited Revision Policy', text: '"Client may request unlimited revisions until fully satisfied..."' },
                { risk: 'MEDIUM', color: 'border-amber-500/40 bg-amber-950/20', badge: 'bg-amber-500/15 text-amber-400 border-amber-500/30', title: 'Net-60 Payment Terms', text: '"Client shall remit payment within sixty (60) days of invoice..."' },
                { risk: 'LOW', color: 'border-emerald-500/40 bg-emerald-950/20', badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', title: 'Termination for Convenience', text: '"Either party may terminate this Agreement with 14 days written notice..."' },
              ].map((card) => (
                <div key={card.risk} className={`rounded-xl border ${card.color} p-4`}>
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-white font-semibold text-sm">{card.title}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${card.badge} ml-3 flex-shrink-0`}>{card.risk}</span>
                  </div>
                  <p className="text-slate-500 text-xs italic">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="w-5 h-5 text-slate-400" />
              <span className="text-slate-400 text-sm">Trusted by freelancers worldwide</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: "I almost signed a contract with a 12-month non-compete. FreelanceShield caught it immediately and gave me the exact language to push back.", name: 'Maya T.', role: 'UX Designer, California' },
              { quote: "The negotiation email feature alone saved me hours. I copied it, sent it, and the client agreed to Net-30 terms the same day.", name: 'James K.', role: 'Software Developer, UK' },
              { quote: "As someone operating in India with clients in the US, the jurisdiction-aware analysis is a game changer for understanding my rights.", name: 'Priya S.', role: 'Content Strategist, India' },
            ].map((t) => (
              <div key={t.name} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <p className="text-slate-300 text-sm leading-relaxed mb-5">"{t.quote}"</p>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-br from-blue-950/60 to-slate-900 border border-blue-800/40 rounded-3xl p-12">
            <Shield className="w-12 h-12 text-blue-400 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">Your Contract. Your Rights. Protected.</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
              Don't sign another contract without understanding every clause. Analyze your first contract free — no account needed.
            </p>
            <button
              onClick={() => onNavigate('dashboard')}
              className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-lg shadow-lg shadow-blue-900/40 hover:-translate-y-0.5"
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
