import { Shield, AlertTriangle } from 'lucide-react';

export default function Footer() {
  return (
<<<<<<< HEAD
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900 transition-colors duration-300 relative z-10">
      
      {/* Legal Disclaimer */}
      <div className="bg-amber-50/60 dark:bg-amber-950/20 border-b border-amber-100 dark:border-amber-900/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-500 dark:text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-amber-800 dark:text-amber-200/80 text-xs leading-relaxed">
              <span className="font-bold text-amber-900 dark:text-amber-300">Legal Disclaimer:</span>{' '}
=======
    <footer className="border-t border-app bg-surface theme-transition">
      <div className="bg-amber-500/5 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-amber-200/80 text-xs leading-relaxed font-grotesk">
              <span className="font-semibold text-amber-300">Legal Disclaimer:</span>{' '}
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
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
<<<<<<< HEAD
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
              <Shield className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-cinzel font-bold text-xs tracking-wider text-slate-700 dark:text-slate-400">
              Freelance<span className="text-blue-600 dark:text-blue-400 font-extrabold">Shield</span>
            </span>
          </div>

          <p className="text-slate-500 dark:text-slate-500 text-xs text-center">
            &copy; {new Date().getFullYear()} FreelanceShield. Empowering freelancers with knowledge.
          </p>

          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-500 text-xs">
            <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</button>
            <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms of Service</button>
            <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</button>
=======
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
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
          </div>

        </div>
      </div>
    </footer>
  );
}
