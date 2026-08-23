import React from 'react';
import { ThemeMode } from '../types';

interface StatusBentoCardProps {
  theme: ThemeMode;
}

export const StatusBentoCard: React.FC<StatusBentoCardProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <div
      id="status-bento-card"
      className={`p-3.5 sm:p-4 rounded-2xl flex items-center gap-3 border backdrop-blur-md transition-colors ${
        isDark
          ? 'bg-[#181329]/60 border-purple-900/40 text-purple-200 shadow-purple-950/20'
          : 'bg-white/40 border-white/60 text-purple-700 shadow-pink-100/30'
      }`}
    >
      <div className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-bold uppercase tracking-widest leading-none">
          Scientific Engine Active
        </span>
        <span className={`text-[9px] mt-0.5 ${isDark ? 'text-purple-400/60' : 'text-purple-400'}`}>
          High precision & instant parsing
        </span>
      </div>
    </div>
  );
};
