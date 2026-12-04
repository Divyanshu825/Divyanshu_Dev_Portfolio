import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, BarChart3, Globe } from 'lucide-react';

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-[#101626] dark:bg-[#101626] light:bg-white rounded-3xl border border-white/10 dark:border-white/10 light:border-slate-200 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 dark:border-white/10 light:border-slate-200 bg-[#0B0F1D]/60 dark:bg-[#0B0F1D]/60 light:bg-slate-50">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-xs font-mono text-slate-400">
                project-inspect // {project.id}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white dark:hover:text-white light:hover:text-black bg-white/5 dark:bg-white/5 light:bg-slate-200 hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            {/* Top Media Banner */}
            <div className="relative rounded-2xl overflow-hidden aspect-video border border-white/10 shadow-lg">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101626] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-purple-600/80 text-white backdrop-blur-md shadow">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Title & Tagline */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white dark:text-white light:text-slate-900 mb-2">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-purple-400 dark:text-purple-400 light:text-purple-600 font-medium">
                {project.tagline}
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-600 leading-relaxed">
              {project.description}
            </p>

            {/* Metrics Showcase */}
            {project.stats && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 dark:bg-white/5 light:bg-slate-100 border border-white/5 dark:border-white/5 light:border-slate-200">
                {Object.entries(project.stats).map(([k, v]) => (
                  <div key={k} className="text-center sm:text-left">
                    <p className="text-[11px] font-mono uppercase text-slate-400">{k}</p>
                    <p className="text-sm sm:text-base font-bold text-cyan-400 dark:text-cyan-400 light:text-cyan-700">{v}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Architectural Highlights */}
            {project.highlights && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200 dark:text-slate-200 light:text-slate-800 font-mono mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  Key Engineering Highlights
                </h4>
                <div className="space-y-2">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Pills */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200 dark:text-slate-200 light:text-slate-800 font-mono mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                Technologies &amp; Libraries
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-purple-500/10 dark:bg-purple-500/10 light:bg-slate-200 text-purple-300 dark:text-purple-300 light:text-purple-800 border border-purple-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10 dark:border-white/10 light:border-slate-200">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:opacity-90 shadow-lg shadow-purple-600/30 transition-all hover:scale-105"
              >
                <Globe className="w-4 h-4" />
                <span>Launch Live Preview</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800 bg-white/5 dark:bg-white/5 light:bg-slate-200 border border-white/10 dark:border-white/10 light:border-slate-300 hover:border-purple-500/50 transition-all hover:scale-105"
              >
                <Github className="w-4 h-4" />
                <span>Inspect Source Code</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
