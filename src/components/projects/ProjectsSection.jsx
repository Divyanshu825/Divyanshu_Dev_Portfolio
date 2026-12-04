import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Sparkles, Layers, Eye, Smartphone, Monitor } from 'lucide-react';
import { projectsData } from '../../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Full Stack', 'Mobile', 'Web & Mobile'];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <section
      id="projects"
      className="relative py-28 bg-[#0B0F1D] dark:bg-[#0B0F1D] light:bg-[#F1F5F9] text-white dark:text-white light:text-slate-900 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 dark:bg-purple-500/10 light:bg-purple-100 border border-purple-500/20 text-purple-400 dark:text-purple-400 light:text-purple-700 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white dark:text-white light:text-slate-900 mb-4"
          >
            Featured Engineering{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">
              Projects
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-base max-w-2xl mx-auto"
          >
            Production-grade web platforms and mobile apps built with modern full-stack architectures, intuitive interactions, and clean code.
          </motion.p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'text-white font-semibold shadow-lg shadow-purple-600/25'
                    : 'text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-black bg-[#101626]/70 dark:bg-[#101626]/70 light:bg-white border border-white/5 dark:border-white/5 light:border-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeProjectTab"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group rounded-3xl bg-[#101626]/80 dark:bg-[#101626]/80 light:bg-white border border-white/5 dark:border-white/5 light:border-slate-200 overflow-hidden shadow-xl hover:border-purple-500/50 transition-all duration-500 flex flex-col hover:shadow-2xl hover:shadow-purple-900/10"
              >
                {/* Browser Mockup Top Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#080B14]/80 dark:bg-[#080B14]/80 light:bg-slate-100 border-b border-white/5 dark:border-white/5 light:border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="px-3 py-0.5 rounded-md bg-white/5 dark:bg-white/5 light:bg-white text-[10px] font-mono text-slate-400 dark:text-slate-400 light:text-slate-500 border border-white/5 dark:border-white/5 light:border-slate-200 truncate max-w-[180px]">
                    {project.liveUrl.replace('https://', '')}
                  </div>
                  <div className="text-[10px] font-mono text-purple-400">
                    {project.category.includes('Mobile') ? <Smartphone className="w-3.5 h-3.5" /> : <Monitor className="w-3.5 h-3.5" />}
                  </div>
                </div>

                {/* Mockup Preview Image with Hover Zoom */}
                <div className="relative aspect-video overflow-hidden bg-slate-900 cursor-pointer" onClick={() => setSelectedProject(project)}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101626] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Hover Overlay Pill */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 text-slate-900 text-xs font-semibold shadow-lg">
                      <Eye className="w-3.5 h-3.5 text-purple-600" />
                      View Project Details
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Category & Stats pill */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-purple-500/10 dark:bg-purple-500/10 light:bg-purple-100 text-purple-300 dark:text-purple-300 light:text-purple-700 border border-purple-500/20">
                        {project.category}
                      </span>
                      {project.stats && (
                        <span className="text-[11px] font-mono text-cyan-400 dark:text-cyan-400 light:text-cyan-700 font-semibold">
                          {Object.values(project.stats)[0]}
                        </span>
                      )}
                    </div>

                    {/* Project Title */}
                    <h3 className="text-lg font-bold font-display text-white dark:text-white light:text-slate-900 mb-2 group-hover:text-purple-300 dark:group-hover:text-purple-300 light:group-hover:text-purple-700 transition-colors line-clamp-1">
                      {project.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-white/5 dark:border-white/5 light:border-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-400">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 dark:border-white/5 light:border-slate-200">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-purple-400 dark:text-purple-400 light:text-purple-600 hover:text-purple-300 flex items-center gap-1 group-hover:underline underline-offset-4"
                    >
                      <span>Details</span>
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 border border-white/5 dark:border-white/5 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-purple-400 hover:border-purple-500/50 transition-all"
                        aria-label="View source code on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:opacity-95 shadow-md shadow-purple-600/20 transition-all hover:scale-105"
                        aria-label="View live project demo"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Deep-Dive Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
