import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, MessageSquare, Heart } from 'lucide-react';
import { personalData } from '../../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-100 dark:bg-[#05070D] text-slate-600 dark:text-slate-400 pt-16 pb-12 border-t border-slate-200 dark:border-white/10 overflow-hidden transition-colors duration-300">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-purple-600/5 dark:bg-purple-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-200 dark:border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1.5px]">
                <div className="w-full h-full bg-white dark:bg-[#080B14] rounded-[10px] flex items-center justify-center font-display font-extrabold text-sm text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-600 dark:from-purple-400 dark:to-cyan-400">
                  {personalData.initials}
                </div>
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight font-display">
                {personalData.name}
              </span>
            </div>
            <p className="text-sm max-w-md leading-relaxed text-slate-600 dark:text-slate-400">
              {personalData.subtitle}
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
              <span>{personalData.status}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4 font-mono">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">About &amp; Experience</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Tech Stack</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Featured Projects</a>
              </li>
              <li>
                <a href="#services" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Services</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Socials & Connect */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4 font-mono">
              Connect
            </h4>
            <div className="flex flex-wrap gap-2.5 mb-4">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/50 transition-all hover:scale-105 shadow-sm dark:shadow-none"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/50 transition-all hover:scale-105 shadow-sm dark:shadow-none"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalData.whatsappLink}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp chat"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/50 transition-all hover:scale-105 shadow-sm dark:shadow-none"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-500/50 transition-all hover:scale-105 shadow-sm dark:shadow-none"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              {personalData.location}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
            <span>© {new Date().getFullYear()} {personalData.name}. Crafted with precision &amp;</span>
            <Heart className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 fill-purple-600 dark:fill-purple-400 inline" />
            <span>using React, Three.js &amp; Tailwind.</span>
          </div>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-purple-500/50 text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all group shadow-sm dark:shadow-none"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
