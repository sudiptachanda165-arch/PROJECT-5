import React, { useRef, useEffect } from 'react';
import { Copy, Check, Sparkles } from 'lucide-react';
import { AngleMode, ThemeMode } from '../types';

interface DisplayProps {
  expression: string;
  result: string;
  livePreview: string | null;
  angleMode: AngleMode;
  theme: ThemeMode;
  hasError: boolean;
  onCopyResult: () => void;
  copied: boolean;
}

export const Display: React.FC<DisplayProps> = ({
  expression,
  result,
  livePreview,
  angleMode,
  theme,
  hasError,
  onCopyResult,
  copied,
}) => {
  const isDark = theme === 'dark';
  const exprScrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the end of expression when typing
  useEffect(() => {
    if (exprScrollRef.current) {
      exprScrollRef.current.scrollLeft = exprScrollRef.current.scrollWidth;
    }
  }, [expression]);

  return (
    <div
      id="calculator-display-container"
      className={`relative w-full rounded-3xl p-4 sm:p-5 transition-all duration-300 backdrop-blur-md border flex flex-col justify-between overflow-hidden shadow-inner ${
        isDark
          ? 'bg-[#100d1b]/90 border-purple-900/30 text-purple-100 shadow-black/40'
          : 'bg-slate-900/5 border-white/50 text-slate-800 shadow-slate-900/5'
      }`}
    >
      {/* Top indicator bar with angle mode and copy */}
      <div className="flex items-center justify-between gap-2 mb-1.5 select-none">
        <div className="flex items-center gap-2">
          {/* Angle Mode Badge */}
          <span
            id="display-angle-mode-badge"
            className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-md tracking-wider transition-colors ${
              isDark
                ? angleMode === 'DEG'
                  ? 'bg-purple-800/60 text-purple-200 border border-purple-700/50'
                  : 'bg-indigo-900/60 text-indigo-200 border border-indigo-700/50'
                : angleMode === 'DEG'
                ? 'bg-purple-100 text-purple-700 border border-purple-200'
                : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
            }`}
          >
            {angleMode}
          </span>

          {/* Cute status indicator */}
          <span
            className={`flex items-center gap-1 text-[11px] font-medium transition-colors ${
              isDark ? 'text-purple-400/80' : 'text-purple-400'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Smart Math</span>
          </span>
        </div>

        {/* Copy Result Button */}
        <button
          id="copy-result-button"
          onClick={onCopyResult}
          title="Copy result to clipboard"
          aria-label="Copy result to clipboard"
          className={`flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full transition-all duration-200 active:scale-95 ${
            copied
              ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-400/30'
              : isDark
              ? 'bg-purple-900/30 hover:bg-purple-900/50 text-purple-300 border border-purple-800/40 hover:text-purple-100'
              : 'bg-white/80 hover:bg-white text-purple-600 border border-purple-200 hover:text-purple-800 shadow-xs'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-500" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Expression Area with horizontal scrolling */}
      <div
        id="display-expression-scroll"
        ref={exprScrollRef}
        className="w-full overflow-x-auto overflow-y-hidden scrollbar-none py-1 text-right font-mono transition-all select-text"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div
          id="display-expression-text"
          className={`inline-block whitespace-nowrap text-base sm:text-lg font-medium tracking-wide ${
            isDark ? 'text-purple-300/80' : 'text-slate-500'
          }`}
        >
          {expression || '0'}
        </div>
      </div>

      {/* Result Display with Live Preview / Error state */}
      <div className="flex items-baseline justify-end gap-2 mt-0.5 min-h-[38px]">
        {livePreview && !hasError && (
          <span
            id="display-live-preview"
            className={`text-xs sm:text-sm font-mono transition-opacity select-none ${
              isDark ? 'text-purple-400/50' : 'text-slate-400'
            }`}
          >
            = {livePreview}
          </span>
        )}

        <div
          id="display-result-text"
          className={`text-2xl sm:text-3xl font-bold font-mono tracking-tight text-right select-text break-all transition-colors ${
            hasError
              ? 'text-rose-500'
              : isDark
              ? 'text-white drop-shadow-[0_0_10px_rgba(216,180,254,0.3)]'
              : 'text-slate-800 drop-shadow-[0_1px_2px_rgba(216,180,254,0.2)]'
          }`}
        >
          {result}
        </div>
      </div>
    </div>
  );
};
