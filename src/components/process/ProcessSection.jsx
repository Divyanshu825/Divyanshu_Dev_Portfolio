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
      className="relative py-28 bg-[#FAF8F6] dark:bg-[#090402] text-slate-900 dark:text-white overflow-hidden transition-colors duration-300"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 rounded-full bg-[#FF5E1A]/5 dark:bg-[#FF5E1A]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-amber-500/5 dark:bg-amber-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 dark:bg-[#FF5E1A]/10 border border-orange-200 dark:border-[#FF5E1A]/25 text-[#EA580C] dark:text-[#FF5E1A] text-xs font-mono mb-4"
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5E1A] to-amber-500 dark:from-[#FF5E1A] dark:to-amber-300">
              Development Workflow
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-stone-400 text-base max-w-2xl mx-auto"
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
                className="group relative p-8 rounded-3xl bg-white dark:bg-[#140B06]/85 border border-stone-200 dark:border-white/10 shadow-md dark:shadow-xl hover:border-[#FF5E1A]/60 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Step Number */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display font-extrabold text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-[#FF5E1A] to-amber-500 dark:from-[#FF5E1A] dark:to-amber-300 group-hover:scale-105 transition-transform">
                    {step.step}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-[#FF5E1A]/10 border border-orange-200 dark:border-[#FF5E1A]/25 flex items-center justify-center group-hover:bg-orange-100 dark:group-hover:bg-[#FF5E1A]/20 group-hover:border-[#FF5E1A]/50 transition-all">
                    <IconComponent className="w-6 h-6 text-[#FF5E1A]" />
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-3 group-hover:text-[#FF5E1A] transition-colors">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-400 mb-6 leading-relaxed">
                    {step.desc}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="space-y-2 pt-4 border-t border-stone-200 dark:border-white/10">
                    {step.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2 text-xs text-slate-600 dark:text-stone-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E1A] inline-block" />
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
