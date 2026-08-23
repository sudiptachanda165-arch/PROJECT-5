import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { History as HistoryIcon, Trash2, X, ArrowRight, CornerDownLeft, Clock } from 'lucide-react';
import { HistoryItem, ThemeMode } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelectCalculation: (item: HistoryItem, restoreType: 'expression' | 'result') => void;
  onClearHistory: () => void;
  theme: ThemeMode;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectCalculation,
  onClearHistory,
  theme,
}) => {
  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            id="history-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40"
          />

          {/* Drawer container */}
          <motion.div
            id="history-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            className={`fixed top-0 right-0 bottom-0 w-full sm:w-80 md:w-96 z-50 p-5 flex flex-col shadow-2xl backdrop-blur-2xl border-l transition-colors duration-300 ${
              isDark
                ? 'bg-[#181428]/95 border-purple-900/50 text-purple-100'
                : 'bg-white/95 border-pink-100 text-slate-800'
            }`}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-purple-200/30 dark:border-purple-800/30">
              <div className="flex items-center gap-2">
                <div
                  className={`p-2 rounded-xl ${
                    isDark ? 'bg-purple-900/40 text-purple-300' : 'bg-pink-100 text-pink-600'
                  }`}
                >
                  <HistoryIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base tracking-tight">Calculation History</h3>
                  <p className={`text-xs ${isDark ? 'text-purple-300/70' : 'text-slate-500'}`}>
                    {history.length} {history.length === 1 ? 'entry' : 'entries'} saved
                  </p>
                </div>
              </div>

              <button
                id="close-history-drawer-btn"
                onClick={onClose}
                aria-label="Close history drawer"
                className={`p-1.5 rounded-full transition-colors ${
                  isDark
                    ? 'hover:bg-purple-900/50 text-purple-300'
                    : 'hover:bg-slate-100 text-slate-500'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List of History Items */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
              {history.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                      isDark ? 'bg-purple-950/60 text-purple-400' : 'bg-pink-50 text-pink-400'
                    }`}
                  >
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">No calculations yet</h4>
                    <p className={`text-xs mt-1 max-w-[200px] ${isDark ? 'text-purple-300/60' : 'text-slate-400'}`}>
                      Your calculated formulas will appear here automatically.
                    </p>
                  </div>
                </div>
              ) : (
                history.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`group relative p-3.5 rounded-xl border transition-all duration-200 ${
                      isDark
                        ? 'bg-purple-950/40 hover:bg-purple-900/40 border-purple-800/40 hover:border-purple-700/60'
                        : 'bg-pink-50/50 hover:bg-pink-100/60 border-pink-100 hover:border-pink-200'
                    }`}
                  >
                    {/* Timestamp & Angle mode */}
                    <div className="flex items-center justify-between text-[11px] font-mono mb-1 text-slate-400 dark:text-purple-400/70">
                      <span>{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span className="px-1.5 py-0.2 rounded bg-purple-100/60 dark:bg-purple-900/60 font-sans font-semibold text-[10px]">
                        {item.angleMode}
                      </span>
                    </div>

                    {/* Expression */}
                    <div className="font-mono text-sm break-all font-medium text-slate-600 dark:text-purple-300/90">
                      {item.expression} =
                    </div>

                    {/* Result */}
                    <div className="font-mono text-lg font-bold text-slate-800 dark:text-purple-100 mt-0.5">
                      {item.result}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-purple-200/30 dark:border-purple-800/30">
                      <button
                        onClick={() => onSelectCalculation(item, 'expression')}
                        title="Reuse full expression"
                        className={`flex-1 flex items-center justify-center gap-1.5 py-1 px-2 rounded-lg text-xs font-medium transition-colors ${
                          isDark
                            ? 'bg-purple-900/60 hover:bg-purple-800 text-purple-200'
                            : 'bg-white hover:bg-pink-100 text-pink-700 border border-pink-200/60'
                        }`}
                      >
                        <CornerDownLeft className="w-3.5 h-3.5" />
                        <span>Use Expr</span>
                      </button>

                      <button
                        onClick={() => onSelectCalculation(item, 'result')}
                        title="Insert result into current expression"
                        className={`flex-1 flex items-center justify-center gap-1.5 py-1 px-2 rounded-lg text-xs font-medium transition-colors ${
                          isDark
                            ? 'bg-purple-800/60 hover:bg-purple-700 text-purple-100'
                            : 'bg-pink-200/70 hover:bg-pink-300 text-pink-900'
                        }`}
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                        <span>Use Result</span>
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer / Clear History Button */}
            {history.length > 0 && (
              <div className="pt-3 border-t border-purple-200/30 dark:border-purple-800/30">
                <button
                  id="clear-history-button"
                  onClick={onClearHistory}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-rose-500 hover:text-rose-600 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all active:scale-[0.98]"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Clear History</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
