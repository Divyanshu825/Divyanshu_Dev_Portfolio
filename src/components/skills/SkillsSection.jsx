import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code, Sparkles, Layers, Server, Cpu, Database, HardDrive,
  Smartphone, Zap, Bot, GitBranch, Github, Send, Terminal,
  Figma, KeyRound, Network, FileCode2, Palette, Atom, Boxes
} from 'lucide-react';
import { skillsData } from '../../data/portfolioData';

// Map icon name string to Lucide component
const ICON_MAP = {
  Atom, Boxes, FileCode2, Palette, Layers, Code, Sparkles,
  Server, Cpu, Network, KeyRound, Database, HardDrive,
  Smartphone, Zap, Bot, GitBranch, Github, Send, Terminal, Figma
};

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
    { id: 'mobile', label: 'Mobile App' },
    { id: 'tools', label: 'Tools & DevOps' }
  ];

  // Aggregate items based on selected tab
  const getFilteredSkills = () => {
    if (activeTab === 'all') {
      return [
        ...skillsData.frontend.map(s => ({ ...s, category: 'Frontend' })),
        ...skillsData.backend.map(s => ({ ...s, category: 'Backend' })),
        ...skillsData.database.map(s => ({ ...s, category: 'Database' })),
        ...skillsData.mobile.map(s => ({ ...s, category: 'Mobile' })),
        ...skillsData.tools.map(s => ({ ...s, category: 'Tools' }))
      ];
    }
    return (skillsData[activeTab] || []).map(s => ({ ...s, category: activeTab }));
  };

  const currentSkills = getFilteredSkills();

  return (
    <section
      id="skills"
      className="relative py-28 bg-[#080B14] dark:bg-[#080B14] light:bg-[#F8FAFC] text-white dark:text-white light:text-slate-900 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-100 border border-cyan-500/20 text-cyan-400 dark:text-cyan-400 light:text-cyan-700 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>ARSENAL &amp; CAPABILITIES</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white dark:text-white light:text-slate-900 mb-4"
          >
            My Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
              Tech Stack &amp; Skills
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-base max-w-2xl mx-auto"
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
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'text-white font-semibold shadow-lg shadow-purple-600/25'
                    : 'text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-black bg-[#101626]/70 dark:bg-[#101626]/70 light:bg-slate-200/80 border border-white/5 dark:border-white/5 light:border-slate-300'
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

        {/* Skills Cards Grid with 3D Tilt Effect */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          <AnimatePresence>
            {currentSkills.map((skill, index) => {
              const IconComponent = ICON_MAP[skill.icon] || Code;
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="group relative p-5 rounded-2xl bg-[#101626]/70 dark:bg-[#101626]/70 light:bg-white border border-white/5 dark:border-white/5 light:border-slate-200 hover:border-purple-500/50 dark:hover:border-purple-500/50 light:hover:border-purple-400 shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Subtle top accent gradient */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `linear-gradient(90deg, transparent, ${skill.color || '#8B5CF6'}, transparent)` }}
                  />

                  {/* Icon & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-inner"
                      style={{
                        backgroundColor: `${skill.color || '#8B5CF6'}18`,
                        border: `1px solid ${skill.color || '#8B5CF6'}33`,
                      }}
                    >
                      <IconComponent
                        className="w-6 h-6 transition-transform duration-300 group-hover:rotate-6"
                        style={{ color: skill.color || '#8B5CF6' }}
                      />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-400 light:text-slate-500 px-2 py-0.5 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-100 border border-white/5 dark:border-white/5 light:border-slate-200">
                      {skill.tag}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="font-bold text-sm sm:text-base text-white dark:text-white light:text-slate-900 group-hover:text-purple-300 dark:group-hover:text-purple-300 light:group-hover:text-purple-700 transition-colors mb-3">
                    {skill.name}
                  </h3>

                  {/* Level Progress Indicator */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[11px] font-mono text-slate-400">
                      <span>Proficiency</span>
                      <span className="font-bold text-cyan-400">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400"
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
