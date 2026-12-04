import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Briefcase, Code, Sparkles, Terminal, FileDown, CheckCircle2, UserCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalData } from '../../data/portfolioData';

// Animated Number Counter Component
function Counter({ value, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = parseInt(value, 10);
    const stepTime = Math.abs(Math.floor((duration * 1000) / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-display font-extrabold text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
      {count}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const [copiedResume, setCopiedResume] = useState(false);

  const handleDownloadCV = () => {
    setCopiedResume(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#8B5CF6', '#06B6D4', '#EC4899']
    });

    // Create a mock resume trigger or direct download
    setTimeout(() => {
      setCopiedResume(false);
    }, 3000);
  };

  return (
    <section
      id="about"
      className="relative py-28 bg-[#0B0F1D] dark:bg-[#0B0F1D] light:bg-[#F1F5F9] text-white dark:text-white light:text-slate-900 overflow-hidden"
    >
      {/* Background radial glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 dark:bg-purple-500/10 light:bg-purple-100 border border-purple-500/20 text-purple-400 dark:text-purple-400 light:text-purple-700 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>GET TO KNOW ME</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white dark:text-white light:text-slate-900"
          >
            Passionate About Crafting{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              Scalable &amp; Interactive
            </span>{' '}
            Software
          </motion.h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Left Column: Interactive Developer Profile Visual (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            {/* Holographic Card Frame */}
            <div className="relative mx-auto max-w-md rounded-3xl p-1 bg-gradient-to-b from-purple-500/40 via-cyan-500/20 to-transparent shadow-2xl">
              <div className="rounded-[22px] bg-[#101626] dark:bg-[#101626] light:bg-white p-6 sm:p-8 overflow-hidden relative border border-white/5 dark:border-white/5 light:border-slate-200">
                {/* Ambient glow inside */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />

                {/* Developer Avatar / Card Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-[2px] shadow-lg shadow-purple-600/30">
                    <div className="w-full h-full bg-[#080B14] rounded-2xl flex items-center justify-center font-display font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
                      {personalData.initials}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-900 flex items-center gap-1.5 font-display">
                      {personalData.name}
                      <UserCheck className="w-4 h-4 text-cyan-400" />
                    </h3>
                    <p className="text-xs text-purple-400 font-mono">Full Stack Engineer</p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-400 light:text-slate-500 mt-0.5">Based in {personalData.location}</p>
                  </div>
                </div>

                {/* Simulated Interactive Terminal */}
                <div className="rounded-xl bg-[#080B14] p-4 border border-white/10 font-mono text-xs text-slate-300 space-y-2 mb-6">
                  <div className="flex items-center justify-between pb-2 border-b border-white/10 text-slate-500 text-[10px]">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3 h-3 text-cyan-400" />
                      dev-environment.ts
                    </span>
                    <span className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-red-500/80 inline-block" />
                      <span className="w-2 h-2 rounded-full bg-amber-500/80 inline-block" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500/80 inline-block" />
                    </span>
                  </div>
                  <div className="text-purple-400">
                    const <span className="text-cyan-300">developer</span> = {'{'}
                  </div>
                  <div className="pl-4 text-slate-400">
                    name: <span className="text-emerald-300">"{personalData.name}"</span>,
                  </div>
                  <div className="pl-4 text-slate-400">
                    stack: [<span className="text-amber-300">"React"</span>, <span className="text-amber-300">"Node"</span>, <span className="text-amber-300">"Mongo"</span>, <span className="text-amber-300">"React Native"</span>],
                  </div>
                  <div className="pl-4 text-slate-400">
                    mission: <span className="text-emerald-300">"Build blazing-fast 3D digital experiences"</span>,
                  </div>
                  <div className="pl-4 text-slate-400">
                    status: <span className="text-cyan-300">"{personalData.status}"</span>
                  </div>
                  <div className="text-purple-400">{'}'};</div>
                </div>

                {/* Floating Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {['React.js', 'Node.js', 'React Native', 'MongoDB', 'Express', 'Tailwind CSS'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-purple-500/10 dark:bg-purple-500/10 light:bg-slate-100 text-purple-300 dark:text-purple-300 light:text-purple-700 border border-purple-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Narrative & Resume Action (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white dark:text-white light:text-slate-900 mb-6">
              Engineering with empathy, architecture, and aesthetic precision.
            </h3>

            <div className="space-y-4 text-slate-300 dark:text-slate-300 light:text-slate-600 text-base leading-relaxed mb-8">
              {personalData.aboutBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:opacity-95 shadow-lg shadow-purple-600/30 transition-all hover:scale-105 active:scale-95"
              >
                {copiedResume ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>CV Ready!</span>
                  </>
                ) : (
                  <>
                    <FileDown className="w-4 h-4" />
                    <span>Download CV / Resume</span>
                  </>
                )}
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 dark:text-slate-200 light:text-slate-800 bg-slate-900/60 dark:bg-slate-900/60 light:bg-white border border-white/10 dark:border-white/10 light:border-slate-300 hover:border-purple-500/50 shadow transition-all hover:scale-105"
              >
                <span>Hire Me Directly</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Animated Number Counters Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {personalData.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="p-6 rounded-2xl bg-[#101626]/80 dark:bg-[#101626]/80 light:bg-white border border-white/5 dark:border-white/5 light:border-slate-200 shadow-xl text-center relative group hover:border-purple-500/40 transition-all"
            >
              <div className="mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <h4 className="text-sm font-semibold text-white dark:text-white light:text-slate-900 mb-1">
                {stat.label}
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
