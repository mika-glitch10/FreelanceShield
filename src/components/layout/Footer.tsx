import { Shield, AlertTriangle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-700/50 bg-slate-900">
      <div className="bg-amber-950/60 border-b border-amber-700/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-amber-200/80 text-xs leading-relaxed">
              <span className="font-semibold text-amber-300">Legal Disclaimer:</span>{' '}
              FreelanceShield provides AI-driven educational analysis and is not a substitute for
              professional legal advice. The information provided does not constitute legal counsel.
              Consult a licensed attorney in your jurisdiction for guidance on specific legal matters.
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-blue-600/80 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-400 font-semibold text-sm">
              Freelance<span className="text-blue-400">Shield</span>
            </span>
          </div>
          <p className="text-slate-500 text-xs text-center">
            &copy; {new Date().getFullYear()} FreelanceShield. Empowering freelancers with knowledge.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-slate-600 text-xs">Privacy Policy</span>
            <span className="text-slate-600 text-xs">Terms of Service</span>
            <span className="text-slate-600 text-xs">Contact</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
