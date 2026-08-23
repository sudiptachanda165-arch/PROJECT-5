import React from 'react';
import { motion } from 'motion/react';
import { ThemeMode } from '../types';

interface BackgroundDecorationsProps {
  theme: ThemeMode;
}

export const BackgroundDecorations: React.FC<BackgroundDecorationsProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden select-none -z-10">
      {/* Background base gradient following Bento design */}
      <div
        className="absolute inset-0 transition-colors duration-700"
        style={{
          background: isDark
            ? 'radial-gradient(circle at top left, #1a162b, #120e20, #0d0a17)'
            : 'radial-gradient(circle at top left, #fdf2f8, #f5f3ff, #ecfeff)',
        }}
      />

      {/* Top-left ambient pink blob */}
      <motion.div
        animate={{
          x: [0, 25, -20, 0],
          y: [0, -30, 15, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`absolute -top-24 -left-24 w-80 sm:w-96 h-80 sm:h-96 rounded-full blur-3xl transition-colors duration-700 ${
          isDark ? 'bg-purple-900/30' : 'bg-pink-200/40'
        }`}
      />

      {/* Bottom-right ambient purple blob */}
      <motion.div
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 25, -25, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`absolute -bottom-24 -right-24 w-96 sm:w-[460px] h-96 sm:h-[460px] rounded-full blur-3xl transition-colors duration-700 ${
          isDark ? 'bg-indigo-900/25' : 'bg-purple-200/40'
        }`}
      />

      {/* Twinkling star elements for cute vibe */}
      <svg className="absolute inset-0 w-full h-full opacity-40 sm:opacity-70" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <g id="sparkle-star">
            <path
              d="M0 -7 C0 -2 2 0 7 0 C2 0 0 2 0 7 C0 2 -2 0 -7 0 C-2 0 0 -2 0 -7 Z"
              fill={isDark ? '#d8b4fe' : '#f472b6'}
            />
          </g>
          <g id="sparkle-star-sm">
            <path
              d="M0 -4.5 C0 -1.5 1.5 0 4.5 0 C1.5 0 0 1.5 0 4.5 C0 1.5 -1.5 0 -4.5 0 C-1.5 0 0 -1.5 0 -4.5 Z"
              fill={isDark ? '#c084fc' : '#c084fc'}
            />
          </g>
        </defs>

        <motion.g
          transform="translate(100, 80)"
          animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.9, 1.2, 0.9] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <use href="#sparkle-star" opacity="0.65" />
        </motion.g>

        <motion.g
          transform="translate(940, 110)"
          animate={{ opacity: [0.2, 0.85, 0.2], scale: [0.8, 1.15, 0.8] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <use href="#sparkle-star" opacity="0.55" />
        </motion.g>

        <motion.g
          transform="translate(220, 680)"
          animate={{ opacity: [0.2, 0.75, 0.2], scale: [0.85, 1.1, 0.85] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          <use href="#sparkle-star-sm" opacity="0.6" />
        </motion.g>

        <motion.g
          transform="translate(1120, 620)"
          animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.9, 1.2, 0.9] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
        >
          <use href="#sparkle-star-sm" opacity="0.7" />
        </motion.g>
      </svg>
    </div>
  );
};
