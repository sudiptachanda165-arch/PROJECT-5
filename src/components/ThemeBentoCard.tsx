import React from 'react';
import { Sun, Moon, Palette } from 'lucide-react';
import { ThemeMode } from '../types';

interface ThemeBentoCardProps {
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
}

export const ThemeBentoCard: React.FC<ThemeBentoCardProps> = ({ theme, onSetTheme }) => {
  const isDark = theme === 'dark';

  return (
    <div
      id="theme-bento-card"
      className={`rounded-3xl border backdrop-blur-md p-4 sm:p-5 shadow-xl transition-all duration-300 ${
        isDark
          ? 'bg-[#181329]/80 border-purple-900/40 text-purple-100 shadow-purple-950/40'
          : 'bg-white/60 border-white/80 text-slate-800 shadow-pink-100/40'
      }`}
    >
      <div className="flex items-center gap-1.5 mb-3">
        <Palette className={`w-3.5 h-3.5 ${isDark ? 'text-purple-300' : 'text-purple-500'}`} />
        <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-purple-300' : 'text-purple-500'}`}>
          Theme Toggle
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onSetTheme('light')}
          className={`rounded-2xl p-2.5 sm:p-3 flex flex-col items-center gap-1 transition-all duration-200 active:scale-95 ${
            !isDark
              ? 'bg-white border-2 border-purple-300 shadow-sm text-slate-800'
              : 'bg-[#151124] border border-purple-900/40 text-purple-400 hover:bg-[#201a35]'
          }`}
        >
          <Sun className="w-5 h-5 text-amber-500" />
          <span className="text-[10px] font-bold tracking-wider">LIGHT</span>
        </button>

        <button
          onClick={() => onSetTheme('dark')}
          className={`rounded-2xl p-2.5 sm:p-3 flex flex-col items-center gap-1 transition-all duration-200 active:scale-95 ${
            isDark
              ? 'bg-purple-900/60 border-2 border-purple-400 shadow-sm text-purple-100'
              : 'bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200/80'
          }`}
        >
          <Moon className="w-5 h-5 text-purple-300" />
          <span className="text-[10px] font-bold tracking-wider">DARK</span>
        </button>
      </div>
    </div>
  );
};
