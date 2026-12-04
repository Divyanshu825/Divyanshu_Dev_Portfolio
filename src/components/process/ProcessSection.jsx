import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Network, Palette, Code2, ShieldCheck, Rocket, Sparkles } from 'lucide-react';
import { processData } from '../../data/portfolioData';

const PROCESS_ICONS = {
  Compass,
  Network,
  Palette,
  Code2,
  ShieldCheck,
  Rocket
};

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative py-28 bg-[#F8F8FA] dark:bg-[#080B14] text-slate-900 dark:text-white overflow-hidden transition-colors duration-300"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 rounded-full bg-purple-600/5 dark:bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-500/5 dark:bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-purple-700 dark:text-purple-400 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>HOW I WORK</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Agile &amp; Transparent{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 dark:from-purple-400 dark:via-pink-400 dark:to-cyan-400">
              Development Workflow
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto"
          >
            A battle-tested 6-step engineering methodology engineered to deliver high-quality, scalable digital solutions on schedule.
          </motion.p>
        </div>

        {/* Workflow Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processData.map((step, idx) => {
            const IconComponent = PROCESS_ICONS[step.icon] || Sparkles;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative p-8 rounded-3xl bg-white dark:bg-[#101626]/80 border border-slate-200 dark:border-white/10 shadow-md dark:shadow-xl hover:border-cyan-500/50 dark:hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Step Number with Glowing Background */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display font-extrabold text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-600 dark:from-purple-400 dark:to-cyan-400 group-hover:scale-105 transition-transform">
                    {step.step}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 flex items-center justify-center group-hover:bg-cyan-100 dark:group-hover:bg-cyan-500/20 group-hover:border-cyan-400/40 transition-all">
                    <IconComponent className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-3 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {step.desc}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="space-y-2 pt-4 border-t border-slate-200 dark:border-white/10">
                    {step.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-400 inline-block" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
