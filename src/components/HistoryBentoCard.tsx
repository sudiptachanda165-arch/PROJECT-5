import React from 'react';
import { History as HistoryIcon, Trash2, ArrowRight, CornerDownLeft, Clock } from 'lucide-react';
import { HistoryItem, ThemeMode } from '../types';

interface HistoryBentoCardProps {
  history: HistoryItem[];
  onSelectCalculation: (item: HistoryItem, restoreType: 'expression' | 'result') => void;
  onClearHistory: () => void;
  onOpenFullHistoryDrawer: () => void;
  theme: ThemeMode;
}

export const HistoryBentoCard: React.FC<HistoryBentoCardProps> = ({
  history,
  onSelectCalculation,
  onClearHistory,
  onOpenFullHistoryDrawer,
  theme,
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      id="history-bento-card"
      className={`rounded-3xl border backdrop-blur-md p-4 sm:p-5 shadow-xl flex flex-col justify-between transition-all duration-300 ${
        isDark
          ? 'bg-[#181329]/80 border-purple-900/40 text-purple-100 shadow-purple-950/40'
          : 'bg-white/60 border-white/80 text-slate-800 shadow-pink-100/40'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <HistoryIcon className={`w-3.5 h-3.5 ${isDark ? 'text-purple-300' : 'text-purple-500'}`} />
          <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-purple-300' : 'text-purple-500'}`}>
            History
          </h3>
        </div>
        
        {history.length > 0 && (
          <button
            id="history-bento-clear-btn"
            onClick={onClearHistory}
            className={`text-[10px] px-2 py-0.5 rounded-lg font-bold transition-colors ${
              isDark
                ? 'bg-purple-950/60 hover:bg-rose-950/80 text-purple-300 hover:text-rose-300 border border-purple-800/40'
                : 'bg-purple-100 hover:bg-rose-100 text-purple-700 hover:text-rose-600'
            }`}
          >
            Clear
          </button>
        )}
      </div>

      {/* History Items List */}
      <div className="space-y-2 flex-1 overflow-y-auto max-h-[220px] pr-1 scrollbar-thin">
        {history.length === 0 ? (
          <div className="h-full min-h-[140px] flex flex-col items-center justify-center text-center p-3">
            <Clock className={`w-6 h-6 mb-1 ${isDark ? 'text-purple-400/40' : 'text-purple-300/60'}`} />
            <p className={`text-[11px] font-medium ${isDark ? 'text-purple-300/60' : 'text-slate-400'}`}>
              No calculations yet
            </p>
            <span className={`text-[9px] mt-0.5 ${isDark ? 'text-purple-400/40' : 'text-slate-400'}`}>
              Recent math operations appear here
            </span>
          </div>
        ) : (
          history.slice(0, 5).map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectCalculation(item, 'expression')}
              title="Click to reuse expression"
              className={`p-2.5 rounded-xl border transition-all duration-150 cursor-pointer group select-none ${
                isDark
                  ? 'bg-purple-950/40 hover:bg-purple-900/50 border-purple-800/30 hover:border-purple-700/60'
                  : 'bg-white/50 hover:bg-white/90 border-white/60 hover:border-purple-200 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] mb-0.5">
                <span className={`font-mono ${isDark ? 'text-purple-400/70' : 'text-slate-400'}`}>
                  {item.angleMode}
                </span>
                <span className={`font-mono truncate max-w-[130px] ${isDark ? 'text-purple-300/80' : 'text-slate-500'}`}>
                  {item.expression}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className={`text-xs font-bold font-mono tracking-tight ${isDark ? 'text-purple-200' : 'text-purple-700'}`}>
                  = {item.result}
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCalculation(item, 'result');
                    }}
                    title="Insert result into formula"
                    className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${
                      isDark ? 'bg-purple-800 text-purple-100' : 'bg-pink-100 text-pink-700'
                    }`}
                  >
                    + Use
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer / Expand Button */}
      {history.length > 5 && (
        <button
          onClick={onOpenFullHistoryDrawer}
          className={`mt-2 w-full text-center text-[10px] font-semibold py-1 rounded-lg transition-colors ${
            isDark
              ? 'text-purple-300 hover:bg-purple-900/30'
              : 'text-purple-600 hover:bg-purple-50'
          }`}
        >
          View all ({history.length}) →
        </button>
      )}
    </div>
  );
};
