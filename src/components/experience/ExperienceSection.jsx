import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles, ChevronRight } from 'lucide-react';
import { experienceData } from '../../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-28 bg-[#080B14] dark:bg-[#080B14] light:bg-[#F8FAFC] text-white dark:text-white light:text-slate-900 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 dark:bg-purple-500/10 light:bg-purple-100 border border-purple-500/20 text-purple-400 dark:text-purple-400 light:text-purple-700 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>CAREER PATH &amp; MILESTONES</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white dark:text-white light:text-slate-900 mb-4"
          >
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">
              Experience &amp; Journey
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-base max-w-2xl mx-auto"
          >
            A timeline of continuous evolution—from architecting frontend micro-frontends to scaling distributed cloud backends.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Timeline Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-purple-500 via-cyan-400 to-purple-600/20" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {experienceData.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Dot with Pulse */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#080B14] dark:bg-[#080B14] light:bg-white border-2 border-cyan-400 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(6,182,212,0.6)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400" />
                  </div>

                  {/* Spacer for Desktop symmetry */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Content Card */}
                  <div
                    className={`ml-12 sm:ml-0 sm:w-1/2 ${
                      isEven ? 'sm:pr-12' : 'sm:pl-12'
                    } w-full`}
                  >
                    <div className="p-6 rounded-3xl bg-[#101626]/80 dark:bg-[#101626]/80 light:bg-white border border-white/5 dark:border-white/5 light:border-slate-200 shadow-xl hover:border-purple-500/40 transition-all duration-300 group">
                      {/* Period Badge & Company */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-500/10 dark:bg-purple-500/10 light:bg-purple-100 text-purple-300 dark:text-purple-300 light:text-purple-700 border border-purple-500/20">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.period}</span>
                        </span>
                        <span className="flex items-center gap-1 text-xs text-slate-400 font-mono">
                          <MapPin className="w-3 h-3 text-cyan-400" />
                          {item.location}
                        </span>
                      </div>

                      {/* Role & Company Name */}
                      <h3 className="text-lg sm:text-xl font-bold font-display text-white dark:text-white light:text-slate-900 mb-1 group-hover:text-purple-300 dark:group-hover:text-purple-300 light:group-hover:text-purple-700 transition-colors">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-cyan-400 dark:text-cyan-400 light:text-cyan-700 mb-3">
                        {item.company}
                      </p>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mb-4 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Key Achievements */}
                      {item.achievements && (
                        <div className="space-y-2 mb-5">
                          {item.achievements.map((ach, aIdx) => (
                            <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{ach}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tech Skills Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5 dark:border-white/5 light:border-slate-200">
                        {item.skills.map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-0.5 rounded-lg text-[11px] font-mono bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-white/5"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
