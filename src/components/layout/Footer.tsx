import { Shield, AlertTriangle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-app bg-surface theme-transition">
      <div className="bg-amber-500/5 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-amber-200/80 text-xs leading-relaxed font-grotesk">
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
            <div className="w-7 h-7 bg-accent rounded-lg flex items-center justify-center shadow-glow">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-secondary-app font-semibold text-sm font-display">
              Freelance<span className="text-accent">Shield</span>
            </span>
          </div>
          <p className="text-muted-app text-xs text-center font-grotesk">
            &copy; {new Date().getFullYear()} FreelanceShield. Empowering freelancers with knowledge.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-muted-app text-xs hover:text-accent transition-colors cursor-pointer font-grotesk">Privacy Policy</span>
            <span className="text-muted-app text-xs hover:text-accent transition-colors cursor-pointer font-grotesk">Terms of Service</span>
            <span className="text-muted-app text-xs hover:text-accent transition-colors cursor-pointer font-grotesk">Contact</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
