import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { ThemeMode } from '../types';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggleTheme }) => {
  const isDark = theme === 'dark';

  return (
    <button
      id="theme-toggle-button"
      onClick={onToggleTheme}
      aria-label={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
      title={`Switch to ${isDark ? 'Cute Light Mode' : 'Cute Dark Mode'}`}
      className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-xs transition-all duration-300 active:scale-95 backdrop-blur-md ${
        isDark
          ? 'bg-[#1f1b33]/90 text-purple-200 border-purple-800/50 hover:border-purple-600 shadow-purple-950/40'
          : 'bg-white/90 text-slate-700 border-pink-200 hover:border-pink-300 shadow-pink-200/40'
      }`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isDark ? (
          <Moon className="w-4 h-4 text-purple-300 animate-in fade-in zoom-in duration-300" />
        ) : (
          <Sun className="w-4 h-4 text-amber-500 animate-in fade-in zoom-in duration-300" />
        )}
      </div>
      <span className="text-xs font-semibold tracking-wide">
        {isDark ? 'Dark Mode' : 'Light Mode'}
      </span>
    </button>
  );
};
