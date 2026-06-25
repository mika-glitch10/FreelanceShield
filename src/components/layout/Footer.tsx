import { Shield, AlertTriangle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-app bg-surface theme-transition relative z-10">
      
      {/* Legal Disclaimer */}
      <div className="bg-amber-500/5 dark:bg-amber-950/20 border-b border-amber-100 dark:border-amber-900/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-amber-800 dark:text-amber-200/80 text-xs leading-relaxed font-grotesk">
              <span className="font-semibold text-amber-900 dark:text-amber-300">Legal Disclaimer:</span>{' '}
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
            <span className="font-cinzel font-bold text-xs tracking-wider text-secondary-app">
              Freelance<span className="text-accent font-extrabold">Shield</span>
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
