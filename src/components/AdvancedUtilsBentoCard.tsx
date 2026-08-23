import React from 'react';
import { Sparkles, Cpu } from 'lucide-react';

interface AdvancedUtilsBentoCardProps {
  onInsert: (text: string) => void;
  isSecondFunc: boolean;
  onToggleSecondFunc: () => void;
}

export const AdvancedUtilsBentoCard: React.FC<AdvancedUtilsBentoCardProps> = ({
  onInsert,
  isSecondFunc,
  onToggleSecondFunc,
}) => {
  return (
    <div
      id="advanced-utils-bento-card"
      className="bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 rounded-3xl p-5 text-white shadow-xl flex-1 relative overflow-hidden flex flex-col justify-between select-none"
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-purple-200" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-100">
              Advanced Utils
            </h3>
          </div>
          <button
            onClick={onToggleSecondFunc}
            className={`text-[9px] font-bold px-2 py-0.5 rounded-full border transition-all active:scale-95 ${
              isSecondFunc
                ? 'bg-amber-300 text-slate-900 border-amber-200 shadow-xs'
                : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
            }`}
          >
            2nd {isSecondFunc ? 'ON' : 'OFF'}
          </button>
        </div>

        <ul className="space-y-2.5">
          <li>
            <button
              onClick={() => onInsert(' MOD ')}
              className="w-full flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/15 transition-all text-left group"
            >
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-xs font-mono font-bold group-hover:bg-white/30 group-hover:scale-105 transition-all">
                mod
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold leading-tight">Modulo ops</span>
                <span className="text-[10px] text-purple-200/80">Remainder math (a % b)</span>
              </div>
            </button>
          </li>

          <li>
            <button
              onClick={() => onInsert('EXP')}
              className="w-full flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/15 transition-all text-left group"
            >
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-xs font-mono font-bold group-hover:bg-white/30 group-hover:scale-105 transition-all">
                exp
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold leading-tight">Exponentiation</span>
                <span className="text-[10px] text-purple-200/80">Scientific $10^x$ notation</span>
              </div>
            </button>
          </li>

          <li>
            <button
              onClick={() => onInsert('abs(')}
              className="w-full flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/15 transition-all text-left group"
            >
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-xs font-mono font-bold group-hover:bg-white/30 group-hover:scale-105 transition-all">
                abs
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold leading-tight">Absolute val</span>
                <span className="text-[10px] text-purple-200/80">Magnitude |x| function</span>
              </div>
            </button>
          </li>

          <li>
            <button
              onClick={() => onInsert('!')}
              className="w-full flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/15 transition-all text-left group"
            >
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-xs font-mono font-bold group-hover:bg-white/30 group-hover:scale-105 transition-all">
                x!
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold leading-tight">Factorials</span>
                <span className="text-[10px] text-purple-200/80">Permutations & gamma</span>
              </div>
            </button>
          </li>
        </ul>
      </div>

      {/* Decorative glass glow circle in background */}
      <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/15 rounded-full pointer-events-none blur-xl" />
    </div>
  );
};
