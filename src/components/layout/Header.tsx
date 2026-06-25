import { Shield, FileText, Settings, LayoutDashboard, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Page } from '../../types';
import ThemeToggle from '../ui/ThemeToggle';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Header({ currentPage, onNavigate, theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { page: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard },
    { page: 'settings' as Page, label: 'Settings', icon: Settings },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-glass border-b border-app theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            id="header-logo-btn"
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
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentPage === page
                      ? 'bg-accent text-white shadow-glow'
                      : 'text-secondary-app hover:bg-surface-2 hover:text-primary-app'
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
                className="flex items-center gap-2 ml-2 px-4 py-2 rounded-lg text-sm font-medium bg-accent hover:opacity-90 text-white transition-all duration-200 hover:scale-105"
              >
                <FileText className="w-4 h-4" />
                Analyze Contract
              </button>
            )}

            <div className="ml-2">
              <ThemeToggle id="theme-toggle-btn" theme={theme} onToggle={onToggleTheme} />
            </div>
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle id="theme-toggle-mobile" theme={theme} onToggle={onToggleTheme} />
            <button
              id="mobile-menu-btn"
              className="p-2 text-secondary-app hover:text-primary-app transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-app bg-surface theme-transition animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {navItems.map(({ page, label, icon: Icon }) => (
              <button
                key={page}
                id={`mobile-nav-${page}`}
                onClick={() => { onNavigate(page); setMenuOpen(false); }}
                className={`flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  currentPage === page
                    ? 'bg-accent text-white'
                    : 'text-secondary-app hover:bg-surface-2 hover:text-primary-app'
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
