import { Shield, AlertTriangle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900 transition-colors duration-300 relative z-10">
      
      {/* Legal Disclaimer */}
      <div className="bg-amber-50/60 dark:bg-amber-950/20 border-b border-amber-100 dark:border-amber-900/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-500 dark:text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-amber-800 dark:text-amber-200/80 text-xs leading-relaxed">
              <span className="font-bold text-amber-900 dark:text-amber-300">Legal Disclaimer:</span>{' '}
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
          </div>

        </div>
      </div>
    </footer>
  );
}
