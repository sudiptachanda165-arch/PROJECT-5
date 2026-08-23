import React from 'react';
import { AngleMode, ThemeMode } from '../types';
import { Compass } from 'lucide-react';

interface ModeBentoCardProps {
  angleMode: AngleMode;
  onToggleAngleMode: () => void;
  theme: ThemeMode;
}

export const ModeBentoCard: React.FC<ModeBentoCardProps> = ({
  angleMode,
  onToggleAngleMode,
  theme,
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      id="mode-bento-card"
      className={`rounded-3xl border backdrop-blur-md p-4 sm:p-5 shadow-xl transition-all duration-300 ${
        isDark
          ? 'bg-[#181329]/80 border-purple-900/40 text-purple-100 shadow-purple-950/40'
          : 'bg-white/60 border-white/80 text-slate-800 shadow-pink-100/40'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Compass className={`w-3.5 h-3.5 ${isDark ? 'text-purple-300' : 'text-purple-500'}`} />
          <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-purple-300' : 'text-purple-500'}`}>
            Angle Mode
          </span>
        </div>

        {/* DEG / RAD Pill Toggle */}
        <div
          id="deg-rad-bento-pill"
          className={`flex p-1 rounded-full border transition-colors ${
            isDark ? 'bg-purple-950/80 border-purple-800/50' : 'bg-purple-100/80 border-purple-200/60'
          }`}
        >
          <button
            onClick={() => {
              if (angleMode !== 'DEG') onToggleAngleMode();
            }}
            className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all duration-200 ${
              angleMode === 'DEG'
                ? isDark
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-purple-500 text-white shadow-xs'
                : isDark
                ? 'text-purple-300/70 hover:text-purple-100'
                : 'text-purple-400 hover:text-purple-700'
            }`}
          >
            DEG
          </button>
          <button
            onClick={() => {
              if (angleMode !== 'RAD') onToggleAngleMode();
            }}
            className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all duration-200 ${
              angleMode === 'RAD'
                ? isDark
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-purple-500 text-white shadow-xs'
                : isDark
                ? 'text-purple-300/70 hover:text-purple-100'
                : 'text-purple-400 hover:text-purple-700'
            }`}
          >
            RAD
          </button>
        </div>
      </div>
    </div>
  );
};
