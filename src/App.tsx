/**
 * ✨ My Cute Scientific Calculator ✨
 * Bento Grid Theme Edition
 * A modern, responsive, and cute scientific calculator built with React & Tailwind CSS.
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AngleMode, ThemeMode, HistoryItem } from './types';
import { evaluateExpression, getLivePreview } from './utils/mathEngine';
import { Display } from './components/Display';
import { Keypad } from './components/Keypad';
import { HistoryDrawer } from './components/HistoryDrawer';
import { HistoryBentoCard } from './components/HistoryBentoCard';
import { ModeBentoCard } from './components/ModeBentoCard';
import { ThemeBentoCard } from './components/ThemeBentoCard';
import { AdvancedUtilsBentoCard } from './components/AdvancedUtilsBentoCard';
import { StatusBentoCard } from './components/StatusBentoCard';
import { ThemeToggle } from './components/ThemeToggle';
import { Toast, ToastMessage } from './components/Toast';
import { BackgroundDecorations } from './components/BackgroundDecorations';
import { Sparkles, Heart } from 'lucide-react';

const STORAGE_KEYS = {
  THEME: 'cute_calc_theme',
  HISTORY: 'cute_calc_history',
  ANGLE_MODE: 'cute_calc_angle_mode',
};

export default function App() {
  // --- State Management ---
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return (saved as ThemeMode) || 'light';
    } catch {
      return 'light';
    }
  });

  const [angleMode, setAngleMode] = useState<AngleMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ANGLE_MODE);
      return (saved as AngleMode) || 'DEG';
    } catch {
      return 'DEG';
    }
  });

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [expression, setExpression] = useState<string>('');
  const [result, setResult] = useState<string>('0');
  const [hasError, setHasError] = useState<boolean>(false);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isSecondFunc, setIsSecondFunc] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Sync theme changes to html class for global styling and localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  // Sync angleMode to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ANGLE_MODE, angleMode);
    } catch {
      // Ignore storage error
    }
  }, [angleMode]);

  // Sync history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    } catch {
      // Ignore storage error
    }
  }, [history]);

  // Live evaluated preview
  const livePreview = useMemo(() => {
    if (isCalculated || hasError || !expression.trim()) return null;
    return getLivePreview(expression, angleMode);
  }, [expression, angleMode, isCalculated, hasError]);

  // Trigger Toast Notification helper
  const showToast = useCallback((text: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ text, type });
  }, []);

  // --- Calculator Operations ---

  // Append token to expression
  const handleInsert = useCallback(
    (text: string) => {
      setHasError(false);

      setExpression((prev) => {
        // If calculation was just executed
        if (isCalculated) {
          setIsCalculated(false);

          // If starting with an operator, continue with previous result
          if (['+', '−', '×', '÷', '^', '%', ' MOD '].includes(text)) {
            return result !== 'Error' ? result + text : text;
          }
          // If starting fresh with a new number or function
          return text;
        }

        // Standard string concatenation
        return prev + text;
      });
    },
    [isCalculated, result]
  );

  // Clear everything (AC)
  const handleClear = useCallback(() => {
    setExpression('');
    setResult('0');
    setHasError(false);
    setIsCalculated(false);
  }, []);

  // Backspace (single token or character deletion)
  const handleBackspace = useCallback(() => {
    if (isCalculated) {
      handleClear();
      return;
    }

    setExpression((prev) => {
      if (!prev) return '';

      // Check for multi-character functions at the end
      const multiTokens = [
        'sin⁻¹(',
        'cos⁻¹(',
        'tan⁻¹(',
        'sin(',
        'cos(',
        'tan(',
        'cot(',
        'sec(',
        'csc(',
        'log(',
        'ln(',
        'abs(',
        ' MOD ',
        'EXP',
        'e^(',
        '∛(',
        '√(',
        '1/(',
        '^2',
        '^3',
      ];

      for (const token of multiTokens) {
        if (prev.endsWith(token)) {
          return prev.slice(0, -token.length);
        }
      }

      return prev.slice(0, -1);
    });
  }, [isCalculated, handleClear]);

  // Evaluate Expression (=)
  const handleCalculate = useCallback(() => {
    if (!expression.trim()) return;

    const evalResult = evaluateExpression(expression, angleMode);

    if (!evalResult.error && evalResult.result !== 'Invalid expression' && !evalResult.result.includes('Error')) {
      const formattedResult = evalResult.result;
      setResult(formattedResult);
      setHasError(false);
      setIsCalculated(true);

      // Save to History (max 50 entries)
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
        expression,
        result: formattedResult,
        timestamp: Date.now(),
        angleMode,
      };

      setHistory((prev) => [newHistoryItem, ...prev.slice(0, 49)]);
    } else {
      setResult(evalResult.result || evalResult.error || 'Syntax Error');
      setHasError(true);
      setIsCalculated(true);
      showToast(evalResult.error || evalResult.result || 'Invalid Expression', 'error');
    }
  }, [expression, angleMode, showToast]);

  // Toggle DEG / RAD Mode
  const handleToggleAngleMode = useCallback(() => {
    setAngleMode((prev) => {
      const next = prev === 'DEG' ? 'RAD' : 'DEG';
      showToast(`Angle mode: ${next}`);
      return next;
    });
  }, [showToast]);

  // Copy result to clipboard
  const handleCopyResult = useCallback(async () => {
    if (!result || result === 'Error' || result === 'Syntax Error') return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(result);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = result;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }

      setCopied(true);
      showToast('✓ Result copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Could not copy result', 'error');
    }
  }, [result, showToast]);

  // History reuse action
  const handleSelectCalculation = useCallback(
    (item: HistoryItem, restoreType: 'expression' | 'result') => {
      if (restoreType === 'expression') {
        setExpression(item.expression);
        setResult(item.result);
        setIsCalculated(true);
        setAngleMode(item.angleMode);
        showToast('✓ Restored expression');
      } else {
        handleInsert(item.result);
        showToast('✓ Inserted result');
      }
      setIsHistoryOpen(false);
    },
    [handleInsert, showToast]
  );

  // Clear History
  const handleClearHistory = useCallback(() => {
    setHistory([]);
    showToast('✓ History cleared', 'info');
  }, [showToast]);

  // --- Physical Keyboard Event Listener ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;

      const key = e.key;

      if (key >= '0' && key <= '9') {
        e.preventDefault();
        handleInsert(key);
      } else if (key === '.') {
        e.preventDefault();
        handleInsert('.');
      } else if (key === '+') {
        e.preventDefault();
        handleInsert('+');
      } else if (key === '-') {
        e.preventDefault();
        handleInsert('−');
      } else if (key === '*') {
        e.preventDefault();
        handleInsert('×');
      } else if (key === '/') {
        e.preventDefault();
        handleInsert('÷');
      } else if (key === '(' || key === ')') {
        e.preventDefault();
        handleInsert(key);
      } else if (key === '^') {
        e.preventDefault();
        handleInsert('^');
      } else if (key === '%') {
        e.preventDefault();
        handleInsert('%');
      } else if (key === '!') {
        e.preventDefault();
        handleInsert('!');
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleCalculate();
      } else if (key === 'Escape') {
        e.preventDefault();
        handleClear();
      } else if (key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (key.toLowerCase() === 's') {
        e.preventDefault();
        handleInsert('sin(');
      } else if (key.toLowerCase() === 'c') {
        e.preventDefault();
        handleInsert('cos(');
      } else if (key.toLowerCase() === 't') {
        e.preventDefault();
        handleInsert('tan(');
      } else if (key.toLowerCase() === 'p') {
        e.preventDefault();
        handleInsert('π');
      } else if (key.toLowerCase() === 'e') {
        e.preventDefault();
        handleInsert('e');
      } else if (key.toLowerCase() === 'l') {
        e.preventDefault();
        handleInsert('log(');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleInsert, handleCalculate, handleClear, handleBackspace]);

  const isDark = theme === 'dark';

  return (
    <div
      id="calculator-app-root"
      className={`min-h-screen w-full flex flex-col items-center justify-center p-3 sm:p-6 lg:p-8 transition-colors duration-500 font-sans ${
        isDark ? 'text-slate-100' : 'text-slate-800'
      }`}
    >
      {/* Dynamic Background Decorations */}
      <BackgroundDecorations theme={theme} />

      {/* Floating Notifications */}
      <Toast toast={toast} theme={theme} />

      {/* Main Bento Grid Container */}
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center gap-4 sm:gap-6 my-auto">
        
        {/* Header Section */}
        <header className="w-full flex items-center justify-between px-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <Sparkles className={`w-5 h-5 ${isDark ? 'text-purple-300' : 'text-purple-500'}`} />
              <h1
                id="main-app-title"
                className={`text-xl sm:text-2xl font-black tracking-tight ${
                  isDark
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-200 to-indigo-200'
                    : 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600'
                }`}
              >
                ✨ My Cute Scientific Calculator ✨
              </h1>
            </div>
            <p
              id="main-app-subtitle"
              className={`text-xs font-semibold tracking-wide mt-0.5 ${
                isDark ? 'text-purple-300/70' : 'text-slate-500'
              }`}
            >
              Smart calculations, made simple.
            </p>
          </div>

          {/* Mobile Theme Toggle (hidden on desktop where Bento theme card is visible) */}
          <div className="lg:hidden">
            <ThemeToggle
              theme={theme}
              onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            />
          </div>
        </header>

        {/* 12-Column Bento Grid Layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT COLUMN: History & Angle Mode (Desktop Bento) */}
          <div className="col-span-12 lg:col-span-3 hidden lg:flex lg:flex-col gap-6">
            {/* History Bento Card */}
            <HistoryBentoCard
              history={history}
              onSelectCalculation={handleSelectCalculation}
              onClearHistory={handleClearHistory}
              onOpenFullHistoryDrawer={() => setIsHistoryOpen(true)}
              theme={theme}
            />

            {/* Angle Mode Bento Card */}
            <ModeBentoCard
              angleMode={angleMode}
              onToggleAngleMode={handleToggleAngleMode}
              theme={theme}
            />
          </div>

          {/* CENTER COLUMN: Main Glass Calculator Card */}
          <section
            id="calculator-main-card"
            className={`col-span-12 lg:col-span-6 w-full rounded-[36px] sm:rounded-[40px] p-5 sm:p-7 backdrop-blur-xl transition-all duration-500 border shadow-2xl flex flex-col justify-between ${
              isDark
                ? 'bg-[#181329]/85 border-purple-800/40 shadow-purple-950/50'
                : 'bg-white/80 border-white/90 shadow-pink-200/40'
            }`}
          >
            {/* LCD Display */}
            <Display
              expression={expression}
              result={result}
              livePreview={livePreview}
              angleMode={angleMode}
              theme={theme}
              hasError={hasError}
              onCopyResult={handleCopyResult}
              copied={copied}
            />

            {/* Subtle Divider */}
            <div className="my-2.5 sm:my-3 border-b border-purple-200/20 dark:border-purple-800/20" />

            {/* Keypad */}
            <Keypad
              onInsert={handleInsert}
              onClear={handleClear}
              onBackspace={handleBackspace}
              onCalculate={handleCalculate}
              angleMode={angleMode}
              onToggleAngleMode={handleToggleAngleMode}
              onOpenHistory={() => setIsHistoryOpen(true)}
              historyCount={history.length}
              theme={theme}
              isSecondFunc={isSecondFunc}
              onToggleSecondFunc={() => setIsSecondFunc(!isSecondFunc)}
            />
          </section>

          {/* RIGHT COLUMN: Theme, Advanced Utils & Status (Desktop Bento) */}
          <div className="col-span-12 lg:col-span-3 hidden lg:flex lg:flex-col gap-6">
            {/* Theme Toggle Bento Card */}
            <ThemeBentoCard
              theme={theme}
              onSetTheme={(newTheme) => setTheme(newTheme)}
            />

            {/* Advanced Utilities Bento Card */}
            <AdvancedUtilsBentoCard
              onInsert={handleInsert}
              isSecondFunc={isSecondFunc}
              onToggleSecondFunc={() => setIsSecondFunc(!isSecondFunc)}
            />

            {/* Active Status Bento Card */}
            <StatusBentoCard theme={theme} />
          </div>
        </div>

        {/* Footer info badge */}
        <footer className="flex items-center justify-center gap-1.5 text-xs text-center select-none pt-2">
          <span className={isDark ? 'text-purple-300/60' : 'text-slate-400'}>
            ✨ Premium Portfolio Edition — BCA Student Project ✨
          </span>
          <Heart className={`w-3.5 h-3.5 fill-current ${isDark ? 'text-purple-400/80' : 'text-purple-400'}`} />
        </footer>
      </div>

      {/* History Slide-Over Drawer (for quick access & mobile) */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectCalculation={handleSelectCalculation}
        onClearHistory={handleClearHistory}
        theme={theme}
      />
    </div>
  );
}
