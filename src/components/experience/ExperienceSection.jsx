import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { experienceData } from '../../data/portfolioData';

export default function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#FAF8F6] dark:bg-[#090402] text-slate-900 dark:text-white overflow-x-clip transition-colors duration-300"
    >
      {/* Warm background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-[#FF5E1A]/5 dark:bg-[#FF5E1A]/10 blur-[110px] sm:blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-amber-500/5 dark:bg-amber-500/10 blur-[110px] sm:blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 dark:bg-[#FF5E1A]/10 border border-orange-200 dark:border-[#FF5E1A]/25 text-[#EA580C] dark:text-[#FF5E1A] text-[11px] sm:text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>CAREER PATH &amp; MILESTONES</span>
          </motion.div>
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.08 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white mb-4 leading-tight"
          >
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5E1A] to-amber-500 dark:from-[#FF5E1A] dark:to-amber-300">
              Experience &amp; Journey
            </span>
          </motion.h2>
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.14 }}
            className="text-slate-600 dark:text-stone-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
          >
            A timeline of continuous evolution—from architecting frontend micro-frontends to scaling distributed cloud backends.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 sm:left-4 md:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#FF5E1A] via-amber-500 to-[#FF5E1A]/20"
          />

          {/* Timeline Nodes */}
          <div className="space-y-8 sm:space-y-10 lg:space-y-12">
            {experienceData.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={`${item.company}-${item.period}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : Math.min(index * 0.08, 0.24),
                    ease: 'easeOut',
                  }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Dot with Warm Glow */}
                  <div
                    aria-hidden="true"
                    className="absolute top-5 md:top-6 left-3.5 sm:left-4 md:left-1/2 -translate-x-1/2 w-7 h-7 md:w-8 md:h-8 rounded-full bg-white dark:bg-[#090402] border-2 border-[#FF5E1A] flex items-center justify-center z-10 shadow-[0_0_15px_rgba(255,94,26,0.45)] dark:shadow-[0_0_15px_rgba(255,94,26,0.6)]"
                  >
                    <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-gradient-to-r from-[#FF5E1A] to-amber-400" />
                  </div>

                  {/* Spacer for Tablet & Desktop Symmetry */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content Card Wrapper (uses padding-left on mobile so w-full never overflows) */}
                  <div
                    className={`w-full min-w-0 pl-10 sm:pl-12 md:pl-0 md:w-1/2 ${
                      isEven ? 'md:pr-8 lg:pr-12' : 'md:pl-8 lg:pl-12'
                    }`}
                  >
                    <div className="w-full min-w-0 p-4 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#140B06]/85 border border-stone-200 dark:border-white/10 shadow-md dark:shadow-xl hover:border-[#FF5E1A]/60 transition-all duration-300 group">
                      {/* Period Badge & Location */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono font-medium bg-orange-100 dark:bg-[#FF5E1A]/15 text-[#EA580C] dark:text-orange-300 border border-orange-200 dark:border-[#FF5E1A]/25">
                          <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span>{item.period}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs text-slate-500 dark:text-stone-400 font-mono">
                          <MapPin className="w-3 h-3 text-[#FF5E1A] shrink-0" />
                          <span className="break-words">{item.location}</span>
                        </span>
                      </div>

                      {/* Role & Company Name */}
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold font-display text-slate-900 dark:text-white mb-1 group-hover:text-[#FF5E1A] transition-colors leading-snug break-words">
                        {item.role}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#EA580C] dark:text-amber-400 mb-3 break-words">
                        {item.company}
                      </p>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-300 mb-4 leading-relaxed break-words">
                        {item.description}
                      </p>

                      {/* Key Achievements */}
                      {item.achievements && (
                        <div className="space-y-2 mb-4 sm:mb-5">
                          {item.achievements.map((ach, aIdx) => (
                            <div
                              key={aIdx}
                              className="flex items-start gap-2 text-xs text-slate-600 dark:text-stone-400 leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5E1A] shrink-0 mt-0.5" />
                              <span className="min-w-0 break-words">{ach}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tech Skills Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-stone-200 dark:border-white/10">
                        {item.skills.map((s) => (
                          <span
                            key={s}
                            className="px-2 sm:px-2.5 py-0.5 rounded-lg text-[10.5px] sm:text-[11px] font-mono bg-stone-100 dark:bg-white/5 text-slate-700 dark:text-stone-300 border border-stone-200 dark:border-white/5"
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
