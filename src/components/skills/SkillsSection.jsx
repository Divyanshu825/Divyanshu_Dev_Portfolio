import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code, Sparkles, Layers, Server, Cpu, Database, HardDrive,
  Smartphone, Zap, Bot, GitBranch, Github, Send, Terminal,
  Figma, KeyRound, Network, FileCode2, Palette, Atom, Boxes
} from 'lucide-react';
import { skillsData } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';

const ICON_MAP = {
  Atom, Boxes, FileCode2, Palette, Layers, Code, Sparkles,
  Server, Cpu, Network, KeyRound, Database, HardDrive,
  Smartphone, Zap, Bot, GitBranch, Github, Send, Terminal, Figma
};

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');
  const { isDark } = useTheme();

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
    { id: 'mobile', label: 'Mobile App' },
    { id: 'tools', label: 'Tools & DevOps' }
  ];

  const getFilteredSkills = () => {
    if (activeTab === 'all') {
      return [
        ...skillsData.frontend.map((s) => ({ ...s, category: 'Frontend' })),
        ...skillsData.backend.map((s) => ({ ...s, category: 'Backend' })),
        ...skillsData.database.map((s) => ({ ...s, category: 'Database' })),
        ...skillsData.mobile.map((s) => ({ ...s, category: 'Mobile' })),
        ...skillsData.tools.map((s) => ({ ...s, category: 'Tools' }))
      ];
    }
    return (skillsData[activeTab] || []).map((s) => ({ ...s, category: activeTab }));
  };

  const currentSkills = getFilteredSkills();

  return (
    <section
      id="skills"
      className="relative py-28 bg-[#F8F8FA] dark:bg-[#080B14] text-slate-900 dark:text-white overflow-hidden transition-colors duration-300"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-600/5 dark:bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/5 dark:bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-400 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>ARSENAL &amp; CAPABILITIES</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white mb-4"
          >
            My Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 dark:from-purple-400 dark:via-pink-400 dark:to-cyan-400">
              Tech Stack &amp; Skills
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto"
          >
            Specialized in the modern JavaScript ecosystem, full-stack cloud backends, and high-performance native-grade mobile apps.
          </motion.p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'text-white font-semibold shadow-lg shadow-purple-600/25'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-[#101626]/70 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          <AnimatePresence>
            {currentSkills.map((skill, index) => {
              const IconComponent = ICON_MAP[skill.icon] || Code;
              const resolvedColor =
                !isDark && skill.color?.toUpperCase() === '#FFFFFF'
                  ? '#0F172A'
                  : skill.color || '#8B5CF6';

              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="group relative p-5 rounded-2xl bg-white dark:bg-[#101626]/70 border border-slate-200 dark:border-white/10 hover:border-purple-400 dark:hover:border-purple-500/50 shadow-md dark:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Subtle top accent gradient */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `linear-gradient(90deg, transparent, ${resolvedColor}, transparent)` }}
                  />

                  {/* Icon & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-inner"
                      style={{
                        backgroundColor: `${resolvedColor}18`,
                        border: `1px solid ${resolvedColor}33`,
                      }}
                    >
                      <IconComponent
                        className="w-6 h-6 transition-transform duration-300 group-hover:rotate-6"
                        style={{ color: resolvedColor }}
                      />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                      {skill.tag}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors mb-3">
                    {skill.name}
                  </h3>

                  {/* Level Progress Indicator */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>Proficiency</span>
                      <span className="font-bold text-cyan-700 dark:text-cyan-400">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800/80 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 dark:from-purple-500 dark:to-cyan-400"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
