import React from 'react';
import { ArrowUp, Github, Linkedin, Instagram, Mail, MessageSquare, Heart } from 'lucide-react';
import { personalData } from '../../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#F3EEE9] dark:bg-[#060301] text-slate-600 dark:text-stone-400 pt-16 pb-12 border-t border-stone-200 dark:border-white/10 overflow-hidden transition-colors duration-300">
      {/* Background warm ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#FF5E1A]/5 dark:bg-[#FF5E1A]/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-stone-200 dark:border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight font-display">
                divyanshu<span className="text-[#FF5E1A]">.</span>
              </span>
            </div>
            <p className="text-sm max-w-md leading-relaxed text-slate-600 dark:text-stone-400">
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
                <a href="#home" className="hover:text-[#FF5E1A] transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FF5E1A] transition-colors">About &amp; Experience</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-[#FF5E1A] transition-colors">Tech Stack</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#FF5E1A] transition-colors">Featured Projects</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5E1A] transition-colors">Services</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FF5E1A] transition-colors">Contact</a>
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
                className="p-2.5 rounded-full bg-white dark:bg-[#140B06] border border-stone-200 dark:border-white/15 text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] hover:border-[#FF5E1A] transition-all hover:scale-105 shadow-sm dark:shadow-none"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 rounded-full bg-white dark:bg-[#140B06] border border-stone-200 dark:border-white/15 text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] hover:border-[#FF5E1A] transition-all hover:scale-105 shadow-sm dark:shadow-none"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram profile"
                className="p-2.5 rounded-full bg-white dark:bg-[#140B06] border border-stone-200 dark:border-white/15 text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] hover:border-[#FF5E1A] transition-all hover:scale-105 shadow-sm dark:shadow-none"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={personalData.whatsappLink}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp chat"
                className="p-2.5 rounded-full bg-white dark:bg-[#140B06] border border-stone-200 dark:border-white/15 text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] hover:border-[#FF5E1A] transition-all hover:scale-105 shadow-sm dark:shadow-none"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-full bg-white dark:bg-[#140B06] border border-stone-200 dark:border-white/15 text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] hover:border-[#FF5E1A] transition-all hover:scale-105 shadow-sm dark:shadow-none"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <p className="text-xs text-slate-500 dark:text-stone-400 font-mono">
              {personalData.location}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-1 text-slate-600 dark:text-stone-400">
            <span>© {new Date().getFullYear()} {personalData.name}. Crafted with precision &amp;</span>
            <Heart className="w-3.5 h-3.5 text-[#FF5E1A] fill-[#FF5E1A] inline" />
            <span>using React, GSAP &amp; Tailwind.</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#140B06] border border-stone-200 dark:border-white/15 hover:border-[#FF5E1A] text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] transition-all group shadow-sm dark:shadow-none"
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
