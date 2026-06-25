import { Shield, FileText, Settings, LayoutDashboard, Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import type { Page } from '../../types';
import ThemeToggle from '../ui/ThemeToggle';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
<<<<<<< HEAD
  theme: 'dark' | 'light';
=======
  theme: 'light' | 'dark';
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
  onToggleTheme: () => void;
}

export default function Header({ currentPage, onNavigate, theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { page: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard },
    { page: 'settings' as Page, label: 'Settings', icon: Settings },
  ];

  return (
<<<<<<< HEAD
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/80 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Brand */}
          <button 
            id="header-logo-btn"
            onClick={() => onNavigate('landing')} 
            className="flex items-center gap-2.5 group"
          >
            <div className="relative">
              <div className="w-9 h-9 bg-blue-600 dark:bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-500 transition-colors shadow-sm shadow-blue-500/10">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-amber-400 dark:bg-amber-500 rounded-full" />
            </div>
            <span className="font-cinzel font-bold text-lg tracking-widest text-slate-900 dark:text-white uppercase transition-colors">
              Freelance<span className="text-blue-600 dark:text-blue-400 font-extrabold">Shield</span>
=======
    <header className="fixed top-0 left-0 right-0 z-50 bg-glass border-b border-app theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2.5 group"
          >
            <div className="relative">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-glow">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-amber-400 rounded-full animate-pulse" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-primary-app">
              Freelance<span className="text-accent">Shield</span>
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5">
            {currentPage !== 'landing' &&
              navItems.map(({ page, label, icon: Icon }) => (
                <button
                  key={page}
                  id={`nav-${page}`}
                  onClick={() => onNavigate(page)}
<<<<<<< HEAD
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    currentPage === page
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10'
                      : 'text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
=======
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentPage === page
                      ? 'bg-accent text-white shadow-glow'
                      : 'text-secondary-app hover:bg-surface-2 hover:text-primary-app'
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}

            {currentPage !== 'landing' && (
              <button
                id="nav-analyze-btn"
                onClick={() => onNavigate('dashboard')}
<<<<<<< HEAD
                className="flex items-center gap-2 ml-2 px-4 py-2 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/15 hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5"
=======
                className="flex items-center gap-2 ml-2 px-4 py-2 rounded-lg text-sm font-medium bg-accent hover:opacity-90 text-white transition-all duration-200 hover:scale-105"
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
              >
                <FileText className="w-4 h-4" />
                Analyze Contract
              </button>
            )}
<<<<<<< HEAD

            <div className="w-px h-5 bg-slate-200 dark:bg-slate-800 mx-2" />

            {/* Theme Toggle Button */}
            <button
              id="theme-toggle-btn"
              onClick={onToggleTheme}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white transition-all relative overflow-hidden group"
              aria-label="Toggle theme"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-amber-400 rotate-0 transition-transform duration-500" />
                ) : (
                  <Moon className="w-5 h-5 text-blue-600 rotate-0 transition-transform duration-500" />
                )}
              </div>
            </button>
          </nav>

          {/* Mobile Right Bar */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              id="theme-toggle-mobile"
              onClick={onToggleTheme}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-600" />}
            </button>
            
            <button
              id="mobile-menu-btn"
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
=======
            <div className="ml-2">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              className="p-2 text-secondary-app hover:text-primary-app transition-colors"
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
<<<<<<< HEAD
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900 transition-colors">
=======
        <div className="md:hidden border-t border-app bg-surface theme-transition animate-fade-in">
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
          <div className="px-4 py-3 space-y-1">
            {navItems.map(({ page, label, icon: Icon }) => (
              <button
                key={page}
                id={`mobile-nav-${page}`}
                onClick={() => { onNavigate(page); setMenuOpen(false); }}
                className={`flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  currentPage === page
<<<<<<< HEAD
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-650 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white'
=======
                    ? 'bg-accent text-white'
                    : 'text-secondary-app hover:bg-surface-2 hover:text-primary-app'
>>>>>>> 814b7c6f19f46ac9fc72c66f484b2b66a5ff1eaa
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
