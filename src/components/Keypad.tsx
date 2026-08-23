import React, { useState } from 'react';
import { AngleMode, ThemeMode } from '../types';
import { History, Delete, Sparkles } from 'lucide-react';

interface KeypadProps {
  onInsert: (text: string) => void;
  onClear: () => void;
  onBackspace: () => void;
  onCalculate: () => void;
  angleMode: AngleMode;
  onToggleAngleMode: () => void;
  onOpenHistory: () => void;
  historyCount: number;
  theme: ThemeMode;
  isSecondFunc?: boolean;
  onToggleSecondFunc?: () => void;
}

export const Keypad: React.FC<KeypadProps> = ({
  onInsert,
  onClear,
  onBackspace,
  onCalculate,
  angleMode,
  onToggleAngleMode,
  onOpenHistory,
  historyCount,
  theme,
  isSecondFunc: externalIsSecondFunc,
  onToggleSecondFunc: externalToggleSecondFunc,
}) => {
  const isDark = theme === 'dark';
  const [internalIsSecondFunc, setInternalIsSecondFunc] = useState(false);

  const isSecond = externalIsSecondFunc !== undefined ? externalIsSecondFunc : internalIsSecondFunc;
  const toggleSecond = externalToggleSecondFunc || (() => setInternalIsSecondFunc(!internalIsSecondFunc));

  const handleButtonClick = (action: () => void) => {
    action();
  };

  return (
    <div id="calculator-keypad-container" className="w-full flex flex-col gap-2.5 sm:gap-3 select-none">
      {/* Top Function Toolbar */}
      <div className="flex items-center justify-between gap-2 px-0.5">
        {/* DEG / RAD Toggle */}
        <div
          id="deg-rad-toggle-group"
          className={`flex items-center p-0.5 rounded-xl border backdrop-blur-md transition-colors ${
            isDark
              ? 'bg-[#1e1a30]/80 border-purple-900/60'
              : 'bg-white/80 border-purple-200/60 shadow-xs'
          }`}
        >
          <button
            id="toggle-deg-btn"
            onClick={() => {
              if (angleMode !== 'DEG') onToggleAngleMode();
            }}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all duration-200 ${
              angleMode === 'DEG'
                ? isDark
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-purple-500 text-white shadow-xs'
                : isDark
                ? 'text-purple-300/70 hover:text-purple-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            DEG
          </button>
          <button
            id="toggle-rad-btn"
            onClick={() => {
              if (angleMode !== 'RAD') onToggleAngleMode();
            }}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all duration-200 ${
              angleMode === 'RAD'
                ? isDark
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-purple-500 text-white shadow-xs'
                : isDark
                ? 'text-purple-300/70 hover:text-purple-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            RAD
          </button>
        </div>

        {/* 2nd Function Toggle & Mobile History */}
        <div className="flex items-center gap-1.5">
          {/* 2nd Function modifier button */}
          <button
            id="second-func-toggle-btn"
            onClick={toggleSecond}
            title="Toggle inverse & secondary scientific functions"
            className={`flex items-center gap-1 px-3 py-1 text-xs font-bold rounded-xl border transition-all active:scale-95 ${
              isSecond
                ? isDark
                  ? 'bg-amber-400/20 text-amber-300 border-amber-400/40 shadow-xs'
                  : 'bg-amber-100 text-amber-800 border-amber-300 shadow-xs'
                : isDark
                ? 'bg-[#1e1a30]/80 text-purple-300 border-purple-900/60 hover:bg-purple-900/40'
                : 'bg-white/80 text-slate-600 border-purple-200/60 hover:bg-purple-50'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>2nd {isSecond ? 'ON' : ''}</span>
          </button>

          {/* History Button (Especially useful on mobile screens) */}
          <button
            id="open-history-btn"
            onClick={onOpenHistory}
            aria-label="View history"
            title="Calculation History"
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-xl border transition-all active:scale-95 ${
              isDark
                ? 'bg-[#1e1a30]/80 text-purple-200 border-purple-900/60 hover:bg-purple-900/40'
                : 'bg-white/80 text-slate-700 border-purple-200/60 hover:bg-purple-50 shadow-xs'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">History</span>
            {historyCount > 0 && (
              <span
                className={`w-4 h-4 text-[10px] font-bold rounded-full flex items-center justify-center ${
                  isDark ? 'bg-purple-500 text-white' : 'bg-purple-500 text-white'
                }`}
              >
                {historyCount > 9 ? '9+' : historyCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Scientific Functions Grid (6 Columns) */}
      <div
        id="scientific-functions-grid"
        className={`grid grid-cols-6 gap-1 sm:gap-1.5 p-1.5 sm:p-2 rounded-2xl border transition-colors ${
          isDark
            ? 'bg-[#151221]/70 border-purple-900/40'
            : 'bg-white/60 border-purple-100/80 shadow-xs'
        }`}
      >
        {/* Row 1: Trig Primary / Inverses */}
        <button
          id="btn-sin"
          onClick={() => handleButtonClick(() => onInsert(isSecond ? 'sin⁻¹(' : 'sin('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40 hover:border-purple-600/60'
              : 'bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-100 hover:border-purple-200'
          }`}
        >
          {isSecond ? 'sin⁻¹' : 'sin'}
        </button>

        <button
          id="btn-cos"
          onClick={() => handleButtonClick(() => onInsert(isSecond ? 'cos⁻¹(' : 'cos('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40 hover:border-purple-600/60'
              : 'bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-100 hover:border-purple-200'
          }`}
        >
          {isSecond ? 'cos⁻¹' : 'cos'}
        </button>

        <button
          id="btn-tan"
          onClick={() => handleButtonClick(() => onInsert(isSecond ? 'tan⁻¹(' : 'tan('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40 hover:border-purple-600/60'
              : 'bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-100 hover:border-purple-200'
          }`}
        >
          {isSecond ? 'tan⁻¹' : 'tan'}
        </button>

        <button
          id="btn-cot"
          onClick={() => handleButtonClick(() => onInsert('cot('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40 hover:border-purple-600/60'
              : 'bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-100 hover:border-purple-200'
          }`}
        >
          cot
        </button>

        <button
          id="btn-sec"
          onClick={() => handleButtonClick(() => onInsert('sec('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40 hover:border-purple-600/60'
              : 'bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-100 hover:border-purple-200'
          }`}
        >
          sec
        </button>

        <button
          id="btn-csc"
          onClick={() => handleButtonClick(() => onInsert('csc('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40 hover:border-purple-600/60'
              : 'bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-100 hover:border-purple-200'
          }`}
        >
          csc
        </button>

        {/* Row 2: Roots, Powers & Inverses */}
        <button
          id="btn-sqrt"
          onClick={() => handleButtonClick(() => onInsert(isSecond ? '∛(' : '√('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-100 hover:border-blue-200'
          }`}
        >
          {isSecond ? '∛' : '√'}
        </button>

        <button
          id="btn-sqr"
          onClick={() => handleButtonClick(() => onInsert(isSecond ? '^3' : '^2'))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-100 hover:border-blue-200'
          }`}
        >
          {isSecond ? 'x³' : 'x²'}
        </button>

        <button
          id="btn-pow"
          onClick={() => handleButtonClick(() => onInsert('^'))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-100 hover:border-blue-200'
          }`}
        >
          xʸ
        </button>

        <button
          id="btn-inv"
          onClick={() => handleButtonClick(() => onInsert('1/('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-100 hover:border-blue-200'
          }`}
        >
          1/x
        </button>

        <button
          id="btn-log"
          onClick={() => handleButtonClick(() => onInsert('log('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-100 hover:border-blue-200'
          }`}
        >
          log
        </button>

        <button
          id="btn-ln"
          onClick={() => handleButtonClick(() => onInsert(isSecond ? 'e^(' : 'ln('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-100 hover:border-blue-200'
          }`}
        >
          {isSecond ? 'eˣ' : 'ln'}
        </button>

        {/* Row 3: Constants & Functions */}
        <button
          id="btn-pi"
          onClick={() => handleButtonClick(() => onInsert('π'))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-100'
          }`}
        >
          π
        </button>

        <button
          id="btn-e"
          onClick={() => handleButtonClick(() => onInsert('e'))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-100'
          }`}
        >
          e
        </button>

        <button
          id="btn-theta"
          onClick={() => handleButtonClick(() => onInsert('θ'))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-100'
          }`}
        >
          θ
        </button>

        <button
          id="btn-abs"
          onClick={() => handleButtonClick(() => onInsert('abs('))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-100'
          }`}
        >
          abs
        </button>

        <button
          id="btn-factorial"
          onClick={() => handleButtonClick(() => onInsert('!'))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-100'
          }`}
        >
          x!
        </button>

        <button
          id="btn-mod"
          onClick={() => handleButtonClick(() => onInsert(' MOD '))}
          className={`py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-xl transition-all duration-150 active:scale-90 ${
            isDark
              ? 'bg-[#221c38]/90 hover:bg-purple-800/50 text-purple-200 border border-purple-800/40'
              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-100'
          }`}
        >
          MOD
        </button>
      </div>

      {/* Main Standard Keypad Grid (4 Columns) */}
      <div id="standard-calculator-grid" className="grid grid-cols-4 gap-1.5 sm:gap-2">
        {/* Row 1: AC, ⌫, %, ÷ */}
        <button
          id="btn-clear-all"
          onClick={() => handleButtonClick(onClear)}
          className={`py-3 sm:py-3.5 text-base sm:text-lg font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 border border-rose-800/40'
              : 'bg-rose-100 hover:bg-rose-200 text-rose-600 border border-rose-200 shadow-xs'
          }`}
        >
          AC
        </button>

        <button
          id="btn-backspace"
          onClick={() => handleButtonClick(onBackspace)}
          aria-label="Backspace"
          className={`flex items-center justify-center py-3 sm:py-3.5 text-base sm:text-lg font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-pink-950/50 hover:bg-pink-900/60 text-pink-300 border border-pink-800/40'
              : 'bg-pink-100 hover:bg-pink-200 text-pink-600 border border-pink-200 shadow-xs'
          }`}
        >
          <Delete className="w-5 h-5" />
        </button>

        <button
          id="btn-percentage"
          onClick={() => handleButtonClick(() => onInsert('%'))}
          className={`py-3 sm:py-3.5 text-base sm:text-lg font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-pink-950/50 hover:bg-pink-900/60 text-pink-300 border border-pink-800/40'
              : 'bg-pink-100 hover:bg-pink-200 text-pink-600 border border-pink-200 shadow-xs'
          }`}
        >
          %
        </button>

        <button
          id="btn-divide"
          onClick={() => handleButtonClick(() => onInsert('÷'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-indigo-950/50 hover:bg-indigo-900/60 text-indigo-300 border border-indigo-800/40'
              : 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700 border border-indigo-200 shadow-xs'
          }`}
        >
          ÷
        </button>

        {/* Row 2: 7, 8, 9, × */}
        <button
          id="btn-num-7"
          onClick={() => handleButtonClick(() => onInsert('7'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          7
        </button>

        <button
          id="btn-num-8"
          onClick={() => handleButtonClick(() => onInsert('8'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          8
        </button>

        <button
          id="btn-num-9"
          onClick={() => handleButtonClick(() => onInsert('9'))}
          className={`py-3.5 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          9
        </button>

        <button
          id="btn-multiply"
          onClick={() => handleButtonClick(() => onInsert('×'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-indigo-950/50 hover:bg-indigo-900/60 text-indigo-300 border border-indigo-800/40'
              : 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700 border border-indigo-200 shadow-xs'
          }`}
        >
          ×
        </button>

        {/* Row 3: 4, 5, 6, − */}
        <button
          id="btn-num-4"
          onClick={() => handleButtonClick(() => onInsert('4'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          4
        </button>

        <button
          id="btn-num-5"
          onClick={() => handleButtonClick(() => onInsert('5'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          5
        </button>

        <button
          id="btn-num-6"
          onClick={() => handleButtonClick(() => onInsert('6'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          6
        </button>

        <button
          id="btn-subtract"
          onClick={() => handleButtonClick(() => onInsert('−'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-indigo-950/50 hover:bg-indigo-900/60 text-indigo-300 border border-indigo-800/40'
              : 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700 border border-indigo-200 shadow-xs'
          }`}
        >
          −
        </button>

        {/* Row 4: 1, 2, 3, + */}
        <button
          id="btn-num-1"
          onClick={() => handleButtonClick(() => onInsert('1'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          1
        </button>

        <button
          id="btn-num-2"
          onClick={() => handleButtonClick(() => onInsert('2'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          2
        </button>

        <button
          id="btn-num-3"
          onClick={() => handleButtonClick(() => onInsert('3'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          3
        </button>

        <button
          id="btn-add"
          onClick={() => handleButtonClick(() => onInsert('+'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-indigo-950/50 hover:bg-indigo-900/60 text-indigo-300 border border-indigo-800/40'
              : 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700 border border-indigo-200 shadow-xs'
          }`}
        >
          +
        </button>

        {/* Row 5: Parentheses Toggle / 0, ., = */}
        <div className="grid grid-cols-2 gap-1">
          <button
            id="btn-paren-open"
            onClick={() => handleButtonClick(() => onInsert('('))}
            className={`py-3 sm:py-3.5 text-sm sm:text-base font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
              isDark
                ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-purple-200 border border-purple-900/40'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-purple-100'
            }`}
          >
            (
          </button>
          <button
            id="btn-paren-close"
            onClick={() => handleButtonClick(() => onInsert(')'))}
            className={`py-3 sm:py-3.5 text-sm sm:text-base font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
              isDark
                ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-purple-200 border border-purple-900/40'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-purple-100'
            }`}
          >
            )
          </button>
        </div>

        <button
          id="btn-num-0"
          onClick={() => handleButtonClick(() => onInsert('0'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-semibold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          0
        </button>

        <button
          id="btn-decimal"
          onClick={() => handleButtonClick(() => onInsert('.'))}
          className={`py-3 sm:py-3.5 text-lg sm:text-xl font-bold rounded-2xl transition-all duration-150 active:scale-95 ${
            isDark
              ? 'bg-[#201a35]/80 hover:bg-[#2c2448] text-white border border-purple-900/40 shadow-xs'
              : 'bg-white hover:bg-slate-50 text-slate-800 border border-white/80 shadow-xs hover:border-purple-100'
          }`}
        >
          .
        </button>

        {/* Equals Button - Prominent Gradient & Soft Glow */}
        <button
          id="btn-equals"
          onClick={() => handleButtonClick(onCalculate)}
          aria-label="Calculate equals"
          className="py-3 sm:py-3.5 text-xl sm:text-2xl font-bold rounded-2xl transition-all duration-200 active:scale-95 shadow-md bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-purple-200 dark:shadow-purple-950/60 hover:opacity-95"
        >
          =
        </button>
      </div>
    </div>
  );
};
