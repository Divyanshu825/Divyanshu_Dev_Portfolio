import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileDown } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { personalData } from '../../data/portfolioData';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);

      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-[#FAF8F6]/85 dark:bg-[#090503]/85 backdrop-blur-xl border-b border-stone-200 dark:border-white/10 shadow-sm'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Wordmark */}
            <a
              href="#home"
              className="font-display font-bold text-xl sm:text-2xl tracking-tight text-slate-900 dark:text-white focus:outline-none"
              aria-label="Divyanshu Home"
            >
              divyanshu<span className="text-[#FF5E1A]">.</span>
            </a>

            {/* Centered Outlined Pill Navigation */}
            <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/85 dark:bg-[#120A05]/80 border border-stone-200 dark:border-white/15 backdrop-blur-md shadow-sm dark:shadow-none">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 ${
                      isActive
                        ? 'text-[#FF5E1A] font-semibold'
                        : 'text-slate-600 dark:text-stone-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 rounded-full bg-[#FF5E1A]/10 border border-[#FF5E1A]/30"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right Actions: Theme Toggle + Resume / Connect Pill */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <ThemeToggle />

              <a
                href="#about"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full text-slate-800 dark:text-stone-200 bg-white/80 dark:bg-[#120A05]/80 border border-[#FF5E1A]/45 hover:bg-[#FF5E1A] hover:text-white hover:border-[#FF5E1A] transition-all duration-300"
              >
                <FileDown className="w-3.5 h-3.5 text-[#FF5E1A] group-hover:text-white" />
                <span>Download Resume</span>
              </a>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-stone-200 bg-white dark:bg-[#140B06] border border-stone-200 dark:border-white/15 shadow-sm"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-20 z-40 lg:hidden p-5 rounded-2xl bg-white/95 dark:bg-[#120905]/95 backdrop-blur-2xl border border-stone-200 dark:border-white/15 shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#FF5E1A]/15 text-[#FF5E1A] border border-[#FF5E1A]/30'
                        : 'text-slate-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#FF5E1A]" />}
                  </a>
                );
              })}
              <div className="pt-3 mt-1 border-t border-stone-200 dark:border-white/10">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold text-white bg-[#FF5E1A] hover:bg-[#EA580C] shadow-lg shadow-orange-600/25"
                >
                  <span>Hire me</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
