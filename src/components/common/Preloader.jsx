import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 600);
          }, 300);
          return 100;
        }
        const inc = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + inc, 100);
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#090402] text-white select-none"
        >
          {/* Subtle warm background glow */}
          <div className="absolute w-96 h-96 rounded-full bg-[#FF5E1A]/15 blur-[110px] pointer-events-none" />
          <div className="absolute w-72 h-72 rounded-full bg-amber-500/10 blur-[90px] pointer-events-none" />

          {/* Logo brand icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative mb-8"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#FF5E1A] via-orange-500 to-amber-400 p-[2px] shadow-2xl shadow-orange-600/30">
              <div className="w-full h-full bg-[#090402] rounded-2xl flex items-center justify-center font-display font-extrabold text-2xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#FF5E1A] to-amber-300">
                DG
              </div>
            </div>
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="absolute -inset-2 rounded-3xl border border-[#FF5E1A]/40 pointer-events-none"
            />
          </motion.div>

          {/* Name & Title */}
          <motion.h1
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-2xl font-bold tracking-tight text-stone-100"
          >
            Divyanshu Gupta
          </motion.h1>

          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-sm font-mono text-[#FF5E1A] mt-1 uppercase tracking-widest"
          >
            Full Stack &amp; Mobile Engineer
          </motion.p>

          {/* Progress bar and counter */}
          <div className="w-64 max-w-[80vw] mt-8">
            <div className="flex justify-between items-center text-xs font-mono text-stone-400 mb-2">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5E1A] animate-ping inline-block" />
                INITIALIZING PORTFOLIO
              </span>
              <span className="text-[#FF5E1A] font-bold">{progress}%</span>
            </div>

            <div className="h-1.5 w-full bg-stone-800 rounded-full overflow-hidden p-[1px]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#FF5E1A] via-orange-400 to-amber-400 shadow-[0_0_12px_rgba(255,94,26,0.8)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
