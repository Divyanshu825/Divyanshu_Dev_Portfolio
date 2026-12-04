import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageSquare, Github, Linkedin, Mail, Sparkles, ChevronDown, Download } from 'lucide-react';
import HeroScene3D from './HeroScene3D';
import MagneticButton from '../common/MagneticButton';
import { personalData } from '../../data/portfolioData';

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.rolesRotator.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#080B14] dark:bg-[#080B14] light:bg-[#F8FAFC]"
    >
      {/* Background radial glows and grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/15 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-cyan-500/15 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-140px)]">
          {/* Left Column: Text & CTAs (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-purple-500/10 dark:bg-purple-500/10 light:bg-purple-50 border border-purple-500/25 dark:border-purple-500/25 light:border-purple-200 text-purple-300 dark:text-purple-300 light:text-purple-700 text-xs font-mono font-medium mb-6 w-fit backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{personalData.status}</span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight font-display text-white dark:text-white light:text-slate-900 leading-[1.08] mb-6">
              Crafting Digital Experiences{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">
                That Inspire.
              </span>
            </h1>

            {/* Dynamic Animated Role Rotator */}
            <div className="h-10 sm:h-12 mb-6 flex items-center gap-3 text-lg sm:text-2xl font-semibold">
              <span className="text-slate-400 dark:text-slate-400 light:text-slate-600 font-mono text-sm sm:text-base">
                &gt; I am a
              </span>
              <div className="relative overflow-hidden h-full flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 underline decoration-cyan-500/40 underline-offset-4"
                  >
                    {personalData.rolesRotator[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 dark:text-slate-300 light:text-slate-600 max-w-2xl leading-relaxed mb-8">
              {personalData.subtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <MagneticButton>
                <a
                  href="#projects"
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:opacity-95 shadow-xl shadow-purple-600/30 transition-all hover:scale-105 active:scale-95 group"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 dark:text-slate-200 light:text-slate-800 bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-white/10 dark:border-white/10 light:border-slate-300 hover:border-purple-500/60 shadow-lg transition-all hover:scale-105 active:scale-95 backdrop-blur-md"
                >
                  <MessageSquare className="w-4 h-4 text-purple-400" />
                  <span>Let's Talk</span>
                </a>
              </MagneticButton>
            </div>

            {/* Social Icons Bar */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-500 light:text-slate-400 mr-2">
                Follow me:
              </span>
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-white/5 dark:border-white/5 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-purple-400 hover:border-purple-500/40 transition-all hover:-translate-y-1"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-white/5 dark:border-white/5 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/40 transition-all hover:-translate-y-1"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalData.whatsappLink}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="p-2.5 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-white/5 dark:border-white/5 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-emerald-400 hover:border-emerald-500/40 transition-all hover:-translate-y-1"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-white/5 dark:border-white/5 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-purple-400 hover:border-purple-500/40 transition-all hover:-translate-y-1"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D Interactive Canvas Scene (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 h-[420px] sm:h-[500px] lg:h-[600px] w-full relative flex items-center justify-center"
          >
            {/* 3D Scene Viewport */}
            <div className="w-full h-full relative">
              <HeroScene3D />
            </div>

            {/* Subtle floating 3D tech badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -bottom-2 -left-2 sm:bottom-6 sm:left-4 px-4 py-2 rounded-xl bg-[#101626]/85 dark:bg-[#101626]/85 light:bg-white/90 backdrop-blur-xl border border-white/10 dark:border-white/10 light:border-slate-200 shadow-xl flex items-center gap-3 z-20 pointer-events-none"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                MERN
              </div>
              <div className="text-left">
                <p className="text-[11px] font-mono text-slate-400">Full Stack Ready</p>
                <p className="text-xs font-bold text-slate-200 dark:text-slate-200 light:text-slate-800">React + Node + Mongo</p>
              </div>
            </motion.div>

            {/* Mobile App badge */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="absolute top-4 right-0 sm:top-8 sm:right-4 px-4 py-2 rounded-xl bg-[#101626]/85 dark:bg-[#101626]/85 light:bg-white/90 backdrop-blur-xl border border-white/10 dark:border-white/10 light:border-slate-200 shadow-xl flex items-center gap-3 z-20 pointer-events-none"
            >
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-400/40 flex items-center justify-center text-xs font-bold">
                📱
              </div>
              <div className="text-left">
                <p className="text-[11px] font-mono text-cyan-400">Cross-Platform</p>
                <p className="text-xs font-bold text-slate-200 dark:text-slate-200 light:text-slate-800">React Native & Expo</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-[10px] font-mono tracking-widest text-slate-500 dark:text-slate-500 light:text-slate-400 uppercase">
            Scroll to explore
          </span>
          <div className="w-5 h-9 rounded-full border-2 border-slate-600/60 dark:border-slate-600/60 light:border-slate-400 flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
