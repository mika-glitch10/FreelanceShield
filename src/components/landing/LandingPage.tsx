import {
  Shield, ScanSearch, BarChart3, Lock, ArrowRight, CheckCircle2,
  AlertTriangle, FileText, Zap, Globe, Users, ChevronRight,
} from 'lucide-react';
import type { Page } from '../../types';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

const features = [
  { icon: ScanSearch, title: 'Instant Document Scan', description: 'Upload a PDF, DOCX, or paste text. Our AI engine extracts every clause and obligation in seconds.', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-550/5 dark:bg-blue-950/20', border: 'border-blue-100 dark:border-blue-500/20' },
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
    <div className="min-h-screen text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        
        {/* Subtle top-mesh light glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center animate-fade-in-up">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-full px-5 py-1.5 mb-8 transition-colors">
            <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full animate-pulse" />
            <span className="text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-wider uppercase font-sans">
              AI-Powered Contract Intelligence
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-semibold tracking-tight mb-8 leading-[1.1] text-slate-900 dark:text-white">
            Stop Signing Contracts
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 font-serif italic font-medium">
              You Don't Understand
            </span>
          </h1>

          {/* Description */}
          <p className="text-slate-650 dark:text-slate-400 text-lg sm:text-xl max-w-3xl mx-auto mb-12 leading-relaxed font-sans">
            FreelanceShield scans independent contract agreements for hidden liabilities, explains terms in plain English, and provides customized negotiation talking points — in under 10 seconds.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 text-base shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-0.5"
            >
              Analyze Your Contract Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold px-8 py-4 rounded-2xl transition-all duration-300 text-base border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm"
            >
              View Sample Analysis
            </button>
          </div>

          {/* Small Assurances */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mt-12">
            {['No account required', 'Free to analyze', 'Private & secure'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-slate-500 dark:text-slate-455 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                {item}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="border-y border-slate-200/80 dark:border-slate-850 bg-white/50 dark:bg-slate-900/30 backdrop-blur-sm transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-2">{value}</div>
                <div className="text-slate-500 dark:text-slate-455 text-xs sm:text-sm font-semibold tracking-wider uppercase">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">Workflow</p>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900 dark:text-white mb-4">Three Steps to Legal Clarity</h2>
          <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">From document upload to negotiation-ready in under 10 seconds.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.number} className="relative group">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent z-10 -translate-x-6" />
              )}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-8 hover:border-blue-500/40 dark:hover:border-blue-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/2 dark:hover:shadow-none flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-5xl font-serif font-black text-slate-100 dark:text-slate-800/60 group-hover:text-blue-100 dark:group-hover:text-blue-900/30 transition-colors select-none">
                    {step.number}
                  </div>
                  <div className="w-12 h-12 bg-blue-50 dark:bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-100 dark:border-blue-500/20">
                    <step.icon className="w-5 h-5 text-blue-600 dark:text-blue-455" />
                  </div>
                </div>
                <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed flex-1">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-slate-100/50 dark:bg-slate-900/10 border-y border-slate-200/60 dark:border-slate-800/40 transition-colors">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">Features</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900 dark:text-white mb-4">Protecting Your Independent Career</h2>
            <p className="text-slate-550 dark:text-slate-455 text-base sm:text-lg max-w-2xl mx-auto">Everything you need to review contracts, secure intellectual property, and negotiate terms.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div 
                key={f.title} 
                className={`rounded-3xl border ${f.border} ${f.bg} p-7 hover:scale-[1.015] hover:shadow-md transition-all duration-300 flex flex-col h-full group`}
              >
                <div className={`w-11 h-11 ${f.bg} rounded-2xl flex items-center justify-center mb-5 border ${f.border} shadow-sm group-hover:scale-105 transition-transform`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="text-slate-900 dark:text-white font-bold text-base mb-2">{f.title}</h3>
                <p className="text-slate-550 dark:text-slate-400 text-sm leading-relaxed flex-1">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Preview Section */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="animate-fade-in-up">
            <p className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">Risk Assessment</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900 dark:text-white mb-5 leading-tight">
              Know Exactly What You're Agreeing To
            </h2>
            <p className="text-slate-650 dark:text-slate-450 text-base leading-relaxed mb-8">
              FreelanceShield maps contract clauses into standard legal risk categories, so you can immediately address unbalanced clauses.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                { color: 'bg-red-500', darkColor: 'bg-red-400', label: 'High Risk', desc: 'Clauses that transfer core intellectual property without payment, or mandate uncapped liability' },
                { color: 'bg-amber-500', darkColor: 'bg-amber-455', label: 'Medium Risk', desc: 'Extended payment terms (Net-60/90), broad revisions, or unbalanced termination clauses' },
                { color: 'bg-emerald-500', darkColor: 'bg-emerald-455', label: 'Low Risk', desc: 'Standard business terms, boilerplate clauses, or mutual obligations' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className={`w-3.5 h-3.5 ${item.color} dark:${item.darkColor} rounded-full mt-1.5 flex-shrink-0 shadow-sm`} />
                  <div>
                    <span className="text-slate-900 dark:text-white font-semibold text-sm">{item.label}:</span>{' '}
                    <span className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('dashboard')}
              className="group flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold transition-all hover:text-blue-705 dark:hover:text-blue-300"
            >
              Analyze Your Agreement
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Cards Stack */}
          <div className="space-y-4 font-mono">
            {[
              { risk: 'HIGH', border: 'border-red-100 dark:border-red-500/20 bg-red-50/50 dark:bg-red-950/10', textcolor: 'text-red-700 dark:text-red-400', badge: 'bg-red-100/70 dark:bg-red-500/10 text-red-750 dark:text-red-400 border-red-200 dark:border-red-500/25', title: 'Intellectual Property Grab', text: '"All works created under this agreement shall belong exclusively to Client immediately upon creation, irrespective of payment status..."' },
              { risk: 'MEDIUM', border: 'border-amber-100 dark:border-amber-500/20 bg-amber-50/50 dark:bg-amber-950/10', textcolor: 'text-amber-700 dark:text-amber-400', badge: 'bg-amber-100/70 dark:bg-amber-500/10 text-amber-755 dark:text-amber-400 border-amber-200 dark:border-amber-500/25', title: 'Net-90 Payment Terms', text: '"Client shall remit payment to Freelancer within ninety (90) days of receipt of invoice..."' },
              { risk: 'LOW', border: 'border-emerald-100 dark:border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/10', textcolor: 'text-emerald-700 dark:text-emerald-405', badge: 'bg-emerald-100/70 dark:bg-emerald-500/10 text-emerald-755 dark:text-emerald-405 border-emerald-200 dark:border-emerald-500/25', title: 'Termination Notice', text: '"Either party may terminate this agreement with fourteen (14) days written notice..."' },
            ].map((card) => (
              <div key={card.risk} className={`rounded-2xl border ${card.border} p-5 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-300`}>
                <div className="flex items-center justify-between mb-3 gap-3">
                  <span className="text-slate-900 dark:text-white font-sans font-bold text-sm">{card.title}</span>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${card.badge} flex-shrink-0`}>{card.risk}</span>
                </div>
                <p className={`text-xs italic leading-relaxed ${card.textcolor}`}>{card.text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-slate-100/50 dark:bg-slate-900/10 border-t border-slate-200/60 dark:border-slate-800/40 transition-colors">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="w-5 h-5 text-slate-500" />
              <span className="text-slate-500 dark:text-slate-455 text-xs font-semibold uppercase tracking-wider">Testimonials</span>
            </div>
            <h2 className="text-3xl font-serif font-semibold text-slate-900 dark:text-white">Loved by Independent Professionals</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-7">
            {[
              { quote: "I almost signed a contract with a 12-month non-compete. FreelanceShield caught it immediately and gave me the exact counter-language to write back.", name: 'Maya T.', role: 'UX Designer, California' },
              { quote: "The negotiation email feature alone saved me hours. I copied it, sent it, and the client agreed to Net-30 terms the same day.", name: 'James K.', role: 'Software Developer, UK' },
              { quote: "As someone operating in India with clients in the US, the jurisdiction-aware analysis is a game changer for understanding cross-border rights.", name: 'Priya S.', role: 'Content Strategist, India' },
            ].map((t) => (
              <div key={t.name} className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-7 shadow-sm hover:border-blue-500/20 dark:hover:border-blue-500/10 transition-colors flex flex-col justify-between">
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 font-serif italic">"{t.quote}"</p>
                <div>
                  <div className="text-slate-900 dark:text-white font-bold text-sm">{t.name}</div>
                  <div className="text-slate-500 dark:text-slate-505 text-xs font-medium">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-blue-50 to-slate-50 dark:from-blue-950/20 dark:to-slate-900/60 border border-blue-100 dark:border-blue-900/20 rounded-[36px] p-12 text-center transition-all relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-500/5 dark:bg-blue-600/5 rounded-full blur-2xl pointer-events-none" />

          <Shield className="w-14 h-14 text-blue-600 dark:text-blue-450 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-slate-900 dark:text-white mb-4">Empower Your Freelance Career</h2>
          <p className="text-slate-550 dark:text-slate-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-sans">
            Don't sign another contract without scanning it. Analyze your first document free of charge, with complete privacy.
          </p>
          <button
            onClick={() => onNavigate('dashboard')}
            className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 text-base shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-0.5"
          >
            Analyze Your Contract Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </section>

    </div>
  );
}
