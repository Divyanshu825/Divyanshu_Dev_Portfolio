import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`relative inline-flex items-center justify-center p-2.5 rounded-full transition-all duration-300 ${
        isDark
          ? 'bg-[#140B06] text-amber-300 hover:bg-[#1F110A] border border-white/15 shadow-inner'
          : 'bg-white text-[#FF5E1A] hover:bg-stone-100 border border-stone-200 shadow-sm'
      } ${className}`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex items-center justify-center"
      >
        {isDark ? (
          <Sun className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-[0_0_8px_rgba(252,211,77,0.5)]" />
        ) : (
          <Moon className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-[0_0_8px_rgba(255,94,26,0.3)]" />
        )}
      </motion.div>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
