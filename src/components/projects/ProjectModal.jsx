import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, Globe } from 'lucide-react';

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
          className="fixed inset-0 bg-stone-900/65 dark:bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-white dark:bg-[#140B06] rounded-3xl border border-stone-200 dark:border-white/15 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col transition-colors duration-300"
        >
          {/* Header bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-white/10 bg-stone-50 dark:bg-[#090402]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-xs font-mono text-slate-500 dark:text-stone-400">
                project-inspect // {project.id}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-600 dark:text-stone-400 hover:text-slate-900 dark:hover:text-white bg-stone-200 dark:bg-white/5 hover:bg-stone-300 dark:hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            {/* Top Media Banner */}
            <div className="relative rounded-2xl overflow-hidden aspect-video border border-stone-200 dark:border-white/10 shadow-lg">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#FF5E1A] text-white shadow">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Title & Tagline */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white mb-2">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-[#EA580C] dark:text-[#FF5E1A] font-medium">
                {project.tagline}
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-stone-300 leading-relaxed">
              {project.description}
            </p>

            {/* Metrics Showcase */}
            {project.stats && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10">
                {Object.entries(project.stats).map(([k, v]) => (
                  <div key={k} className="text-center sm:text-left">
                    <p className="text-[11px] font-mono uppercase text-slate-500 dark:text-stone-400">{k}</p>
                    <p className="text-sm sm:text-base font-bold text-[#EA580C] dark:text-amber-400">{v}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Architectural Highlights */}
            {project.highlights && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-800 dark:text-stone-200 font-mono mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#FF5E1A]" />
                  Key Engineering Highlights
                </h4>
                <div className="space-y-2">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-stone-300">
                      <CheckCircle2 className="w-4 h-4 text-[#FF5E1A] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Pills */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-800 dark:text-stone-200 font-mono mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#FF5E1A]" />
                Technologies &amp; Libraries
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-orange-50 dark:bg-[#FF5E1A]/10 text-[#EA580C] dark:text-orange-300 border border-orange-200 dark:border-[#FF5E1A]/25"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-200 dark:border-white/10">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#FF5E1A] hover:bg-[#EA580C] shadow-lg shadow-orange-600/30 transition-all hover:scale-105"
              >
                <Globe className="w-4 h-4" />
                <span>Launch Live Preview</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200 bg-stone-100 dark:bg-white/5 border border-stone-300 dark:border-white/15 hover:border-[#FF5E1A] transition-all hover:scale-105"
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
