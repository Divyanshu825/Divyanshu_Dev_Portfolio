import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  MessageSquare,
  Github,
  Linkedin,
  Instagram,
  ChevronDown,
} from 'lucide-react';
import HeroScene3D from './HeroScene3D';
import { useTheme } from '../../context/ThemeContext';
import { personalData } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const HERO_ROLES = [
  'MERN Stack Developer',
  'Full Stack Developer',
  'Mobile App Developer',
  'Creative Developer',
];

const INTRO_WORDS =
  "I'm Divyanshu, a Full Stack MERN Developer and Mobile App Developer focused on building scalable web applications and intuitive mobile experiences.".split(
    ' '
  );

const TECH_STRIP = ['React', 'Node.js', 'MongoDB', 'Express', 'React Native'];

const FLOATING_LABELS = [
  {
    name: 'React',
    code: '01',
    accent: '#06B6D4',
    position: 'top-3 left-2 sm:top-6 sm:left-3 lg:top-8 lg:left-2',
    depth: 16,
    float: { y: -7, x: 3, rotation: -1.2, duration: 3.3 },
  },
  {
    name: 'Node.js',
    code: '02',
    accent: '#A1A1AA',
    position: 'top-3 right-2 sm:top-8 sm:right-3 lg:top-10 lg:right-2',
    depth: -20,
    float: { y: 8, x: -3, rotation: 1.4, duration: 3.8 },
  },
  {
    name: 'MongoDB',
    code: '03',
    accent: '#8B5CF6',
    position: 'bottom-4 left-2 sm:bottom-8 sm:left-3 lg:bottom-12 lg:left-2',
    depth: -14,
    float: { y: -6, x: -3, rotation: 1.1, duration: 4.2 },
  },
  {
    name: 'React Native',
    code: '04',
    accent: '#22D3EE',
    position: 'bottom-4 right-2 sm:bottom-6 sm:right-3 lg:bottom-10 lg:right-2',
    depth: 22,
    float: { y: 7, x: 3, rotation: -1.3, duration: 3.5 },
  },
];

export default function HeroSection() {
  const { isDark } = useTheme();
  const [roleIndex, setRoleIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const heroRef = useRef(null);
  const roleContainerRef = useRef(null);
  const hasRoleMountedRef = useRef(false);
  const sceneParallaxRef = useRef(null);
  const labelParallaxSettersRef = useRef([]);
  const magneticCleanupsRef = useRef([]);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 1023px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMobile = () => setIsMobile(mobileQuery.matches);
    const updateMotion = () => setReducedMotion(motionQuery.matches);

    updateMobile();
    updateMotion();

    mobileQuery.addEventListener('change', updateMobile);
    motionQuery.addEventListener('change', updateMotion);
    return () => {
      mobileQuery.removeEventListener('change', updateMobile);
      motionQuery.removeEventListener('change', updateMotion);
    };
  }, []);

  const handleRegisterSceneParallax = useCallback((fn) => {
    sceneParallaxRef.current = fn;
  }, []);

  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isMobileView: '(max-width: 1023px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions;

          if (reduceMotion) {
            gsap.set(
              [
                '.hero-bg-grid',
                '.hero-tech-lines',
                '.hero-badge',
                '.hero-line-inner',
                '.hero-role-row',
                '.hero-sub-word',
                '.hero-divider',
                '.hero-strip-item',
                '.hero-cta-item',
                '.hero-social-label',
                '.hero-social-item',
                '.hero-visual-stage',
                '.hero-label-wrap',
                '.hero-scroll-cue-inner',
              ],
              { opacity: 1, scaleX: 1, clearProps: 'transform' }
            );
            return;
          }

          /* ---------------------------------------------------------------- */
          /* 1. MASTER EDITORIAL ENTRANCE TIMELINE                            */
          /* ---------------------------------------------------------------- */
          const masterTl = gsap.timeline({
            delay: 0.72,
            defaults: { ease: 'power4.out' },
          });

          // Technical hairline grid & studio registration lines
          masterTl.fromTo(
            '.hero-bg-grid',
            { opacity: 0 },
            { opacity: 1, duration: 1.0, ease: 'power2.out' },
            0
          );
          masterTl.fromTo(
            '.hero-tech-lines',
            { opacity: 0 },
            { opacity: 1, duration: 0.9, ease: 'power2.out' },
            0.1
          );

          // Availability indicator
          masterTl.fromTo(
            '.hero-badge',
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
            0.12
          );

          // Custom SplitText-style line-by-line heading reveal
          masterTl.fromTo(
            '.hero-line-inner',
            { yPercent: 112, opacity: 0, rotateX: 10 },
            {
              yPercent: 0,
              opacity: 1,
              rotateX: 0,
              duration: 0.88,
              stagger: 0.13,
              ease: 'power4.out',
            },
            0.22
          );

          // Animated professional role row
          masterTl.fromTo(
            '.hero-role-row',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
            0.52
          );

          // Introduction staggered word reveal
          masterTl.fromTo(
            '.hero-sub-word',
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.015,
              ease: 'power3.out',
            },
            0.56
          );

          // CTA buttons entrance
          masterTl.fromTo(
            '.hero-cta-item',
            { opacity: 0, y: 20, scale: 0.92 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              stagger: 0.12,
              ease: 'power3.out',
            },
            0.76
          );

          // Thin horizontal divider & compact tech strip
          masterTl.fromTo(
            '.hero-divider',
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 0.7, ease: 'power3.inOut' },
            0.86
          );
          masterTl.fromTo(
            '.hero-strip-item',
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out' },
            0.94
          );

          // Social links staggered entrance
          masterTl.fromTo(
            '.hero-social-label',
            { opacity: 0, x: -10 },
            { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' },
            1.02
          );
          masterTl.fromTo(
            '.hero-social-item',
            { opacity: 0, y: 12, scale: 0.88 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.48,
              stagger: 0.09,
              ease: 'back.out(1.4)',
            },
            1.06
          );

          // 3D visual smooth entrance
          masterTl.fromTo(
            '.hero-visual-stage',
            {
              opacity: 0,
              scale: 0.86,
              rotationY: 12,
              rotationX: -5,
              transformPerspective: 1100,
            },
            {
              opacity: 1,
              scale: 1,
              rotationY: 0,
              rotationX: 0,
              duration: 1.15,
              ease: 'power3.out',
            },
            0.25
          );

          // Independent floating technology labels entrance
          masterTl.fromTo(
            '.hero-label-wrap',
            { opacity: 0, scale: 0.8, y: 16 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: 'back.out(1.4)',
            },
            0.68
          );

          // Scroll cue entrance
          masterTl.fromTo(
            '.hero-scroll-cue-inner',
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
            1.15
          );

          /* ---------------------------------------------------------------- */
          /* 2. CONTINUOUS AMBIENT & INDEPENDENT FLOAT ANIMATIONS             */
          /* ---------------------------------------------------------------- */

          // Green availability dot ping
          gsap.fromTo(
            '.hero-status-ping',
            { scale: 1, opacity: 0.8 },
            {
              scale: 2.3,
              opacity: 0,
              duration: 1.6,
              ease: 'power2.out',
              repeat: -1,
            }
          );

          // Scroll dot bounce
          gsap.to('.hero-scroll-dot', {
            y: 7,
            duration: 0.9,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });

          // Independent floating technology labels
          const labelCards = gsap.utils.toArray('.hero-label-card');
          labelCards.forEach((card, i) => {
            const cfg = FLOATING_LABELS[i]?.float;
            if (!cfg) return;
            gsap.to(card, {
              y: cfg.y,
              x: isDesktop ? cfg.x : cfg.x * 0.5,
              rotation: isDesktop ? cfg.rotation : 0,
              duration: cfg.duration,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              delay: i * 0.28,
            });
          });

          /* ---------------------------------------------------------------- */
          /* 3. DESKTOP MOUSE PARALLAX & MAGNETIC CTA BUTTONS                 */
          /* ---------------------------------------------------------------- */
          labelParallaxSettersRef.current = [];
          magneticCleanupsRef.current = [];

          if (isDesktop) {
            const labelWraps = gsap.utils.toArray('.hero-label-wrap');
            labelParallaxSettersRef.current = labelWraps.map((wrap, idx) => ({
              depth: FLOATING_LABELS[idx]?.depth || 14,
              xTo: gsap.quickTo(wrap, 'x', { duration: 0.65, ease: 'power3.out' }),
              yTo: gsap.quickTo(wrap, 'y', { duration: 0.65, ease: 'power3.out' }),
            }));

            const magneticButtons = gsap.utils.toArray('.hero-magnetic-btn');
            magneticButtons.forEach((btn) => {
              const xTo = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'power3.out' });
              const yTo = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'power3.out' });
              const inner = btn.querySelector('.hero-magnetic-inner');
              const innerXTo = inner
                ? gsap.quickTo(inner, 'x', { duration: 0.45, ease: 'power3.out' })
                : null;
              const innerYTo = inner
                ? gsap.quickTo(inner, 'y', { duration: 0.45, ease: 'power3.out' })
                : null;
              const shine = btn.querySelector('.hero-cta-shine');

              const onMove = (e) => {
                const rect = btn.getBoundingClientRect();
                const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
                xTo(dx * 13);
                yTo(dy * 9);
                innerXTo?.(dx * 4);
                innerYTo?.(dy * 3);
              };

              const onEnter = () => {
                gsap.to(btn, { scale: 1.025, duration: 0.3, ease: 'power2.out' });
                if (shine) {
                  gsap.fromTo(
                    shine,
                    { xPercent: -120 },
                    { xPercent: 220, duration: 0.7, ease: 'power2.inOut' }
                  );
                }
              };

              const onLeave = () => {
                xTo(0);
                yTo(0);
                innerXTo?.(0);
                innerYTo?.(0);
                gsap.to(btn, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.55)' });
              };

              btn.addEventListener('mousemove', onMove);
              btn.addEventListener('mouseenter', onEnter);
              btn.addEventListener('mouseleave', onLeave);
              magneticCleanupsRef.current.push(() => {
                btn.removeEventListener('mousemove', onMove);
                btn.removeEventListener('mouseenter', onEnter);
                btn.removeEventListener('mouseleave', onLeave);
              });
            });
          }

          /* ---------------------------------------------------------------- */
          /* 4. SCROLLTRIGGER PARALLAX & SMOOTH TRANSITION                    */
          /* ---------------------------------------------------------------- */
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: 'bottom top',
              scrub: isDesktop ? 0.85 : 0.6,
              invalidateOnRefresh: true,
            },
          });

          scrollTl
            .to(
              '.hero-content-parallax',
              {
                y: isDesktop ? -60 : -28,
                opacity: 0.25,
                ease: 'none',
              },
              0
            )
            .to(
              '.hero-visual-parallax',
              {
                y: isDesktop ? -105 : -36,
                scale: 0.94,
                opacity: 0.35,
                ease: 'none',
              },
              0
            )
            .to(
              '.hero-bg-grid',
              {
                y: isDesktop ? 55 : 20,
                ease: 'none',
              },
              0
            )
            .to(
              '.hero-scroll-cue',
              {
                opacity: 0,
                y: 12,
                duration: 0.25,
                ease: 'none',
              },
              0
            );
        }
      );
    }, heroRef);

    return () => {
      magneticCleanupsRef.current.forEach((fn) => fn());
      magneticCleanupsRef.current = [];
      labelParallaxSettersRef.current = [];
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Animated professional role cycling via GSAP
  useEffect(() => {
    const interval = setInterval(() => {
      if (reducedMotion || !roleContainerRef.current) {
        setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
        return;
      }

      const chars = roleContainerRef.current.querySelectorAll('.hero-role-char');
      if (!chars.length) {
        setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
        return;
      }

      gsap.to(chars, {
        y: -12,
        opacity: 0,
        duration: 0.22,
        stagger: 0.012,
        ease: 'power2.in',
        onComplete: () => {
          setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
        },
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  useLayoutEffect(() => {
    if (!hasRoleMountedRef.current) {
      hasRoleMountedRef.current = true;
      return;
    }
    if (reducedMotion || !roleContainerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-role-char',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.016,
          ease: 'power3.out',
        }
      );
    }, roleContainerRef);

    return () => ctx.revert();
  }, [roleIndex, reducedMotion]);

  const handleSectionMouseMove = (e) => {
    if (reducedMotion || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    sceneParallaxRef.current?.(nx, ny);

    labelParallaxSettersRef.current.forEach(({ depth, xTo, yTo }) => {
      xTo(nx * depth);
      yTo(ny * depth * 0.75);
    });
  };

  const handleSectionMouseLeave = () => {
    if (reducedMotion || isMobile) return;
    sceneParallaxRef.current?.(0, 0);

    labelParallaxSettersRef.current.forEach(({ xTo, yTo }) => {
      xTo(0);
      yTo(0);
    });
  };

  const handleLabelEnter = (e) => {
    if (reducedMotion) return;
    gsap.to(e.currentTarget, { scale: 1.07, duration: 0.28, ease: 'power3.out' });
  };

  const handleLabelLeave = (e) => {
    if (reducedMotion) return;
    gsap.to(e.currentTarget, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.55)' });
  };

  const handleSocialEnter = (e) => {
    if (reducedMotion) return;
    gsap.to(e.currentTarget, { y: -3, scale: 1.07, duration: 0.22, ease: 'power2.out' });
  };

  const handleSocialLeave = (e) => {
    if (reducedMotion) return;
    gsap.to(e.currentTarget, { y: 0, scale: 1, duration: 0.3, ease: 'power3.out' });
  };

  const scrollToSection = (e, selector) => {
    e.preventDefault();
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const socialLinks = [
    {
      label: 'GitHub',
      href: personalData.socials?.github || 'https://github.com',
      icon: Github,
    },
    {
      label: 'LinkedIn',
      href: personalData.socials?.linkedin || 'https://linkedin.com',
      icon: Linkedin,
    },
    {
      label: 'Instagram',
      href: personalData.socials?.instagram || 'https://instagram.com',
      icon: Instagram,
    },
  ];

  const currentRoleText = HERO_ROLES[roleIndex];

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-center pt-24 pb-16 sm:pt-28 lg:pb-24 overflow-hidden bg-[#F8F8FA] dark:bg-[#000000] text-[#111827] dark:text-[#FFFFFF] transition-colors duration-300"
    >
      {/* Subtle Monochrome Technical Grid (Pure Black #000000 in Dark Mode, #F8F8FA in Light Mode) */}
      <div className="hero-bg-grid absolute inset-0 pointer-events-none will-change-transform">
        <div className="w-full h-full bg-grid-pattern opacity-80 dark:opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_82%)]" />
      </div>

      {/* Subtle Editorial Technical Line Details & Registration Marks */}
      <div className="hero-tech-lines absolute inset-0 pointer-events-none max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:block absolute top-24 left-8 text-[10px] font-mono tracking-[0.22em] text-slate-400 dark:text-zinc-600 uppercase">
          00 // STUDIO PORTFOLIO
        </div>
        <div className="hidden lg:block absolute top-24 right-8 text-[10px] font-mono tracking-[0.22em] text-slate-400 dark:text-zinc-600 uppercase">
          MERN · NATIVE · 3D
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* LEFT SECTION: ASYMMETRIC EDITORIAL CONTENT (6 cols) */}
          <div className="hero-content-parallax lg:col-span-6 flex flex-col justify-center text-left order-1 will-change-transform">
            {/* 1. Availability Indicator */}
            <div className="hero-badge mb-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/15 shadow-sm dark:shadow-none">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="hero-status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[10.5px] font-mono font-semibold tracking-[0.16em] uppercase text-slate-700 dark:text-zinc-300">
                  AVAILABLE FOR NEW OPPORTUNITIES
                </span>
              </div>
            </div>

            {/* 2. Large Oversized Editorial Typography */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.35rem] font-extrabold font-display tracking-[-0.035em] leading-[1.04] text-[#111827] dark:text-[#FFFFFF] mb-5">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block will-change-transform">
                  I Build <span className="text-cyan-600 dark:text-cyan-400">Digital</span>
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block will-change-transform">
                  Products That
                </span>
              </span>
              <span className="block overflow-hidden pb-1.5">
                <span className="hero-line-inner block will-change-transform">
                  Make A <span className="text-violet-600 dark:text-violet-400">Difference.</span>
                </span>
              </span>
            </h1>

            {/* 3. Animated Professional Role Indicator */}
            <div className="hero-role-row flex items-center gap-3 mb-5 min-h-[2rem]">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-slate-400 dark:text-zinc-500">
                Role /
              </span>
              <div
                ref={roleContainerRef}
                className="relative flex items-center overflow-hidden py-0.5"
                aria-live="polite"
              >
                <span className="text-sm sm:text-base font-mono font-semibold text-cyan-700 dark:text-cyan-400 tracking-wide">
                  {currentRoleText.split('').map((char, cIdx) => (
                    <span
                      key={`${roleIndex}-${cIdx}`}
                      className="hero-role-char inline-block will-change-transform"
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
                </span>
              </div>
            </div>

            {/* 4. Professional Introduction */}
            <p className="text-base sm:text-[17px] text-slate-600 dark:text-zinc-400 max-w-xl leading-[1.68] mb-8">
              {INTRO_WORDS.map((word, wIdx) => (
                <span key={wIdx} className="inline-block overflow-hidden align-bottom mr-[0.27em]">
                  <span className="hero-sub-word inline-block will-change-transform">
                    {word}
                  </span>
                </span>
              ))}
            </p>

            {/* 5. Premium Magnetic CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-8">
              <div className="hero-cta-item">
                <div className="hero-magnetic-btn inline-block will-change-transform">
                  <a
                    href="#projects"
                    onClick={(e) => scrollToSection(e, '#projects')}
                    className="group relative inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-xs sm:text-sm bg-[#111827] dark:bg-[#FFFFFF] text-white dark:text-[#000000] hover:bg-zinc-800 dark:hover:bg-zinc-200 shadow-lg shadow-slate-900/10 dark:shadow-white/5 transition-colors duration-300 overflow-hidden"
                  >
                    <span className="hero-cta-shine absolute inset-y-0 left-0 w-1/2 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/25 dark:via-black/15 to-transparent skew-x-[-20deg] pointer-events-none" />
                    <span className="hero-magnetic-inner relative z-10 inline-flex items-center gap-2.5">
                      <span>Explore Selected Work</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </a>
                </div>
              </div>

              <div className="hero-cta-item">
                <div className="hero-magnetic-btn inline-block will-change-transform">
                  <a
                    href="#contact"
                    onClick={(e) => scrollToSection(e, '#contact')}
                    className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-900 dark:text-white bg-white dark:bg-zinc-950 border border-slate-300 dark:border-white/20 hover:border-violet-600 dark:hover:border-cyan-400 shadow-sm dark:shadow-none transition-colors duration-300"
                  >
                    <span className="hero-magnetic-inner inline-flex items-center gap-2.5">
                      <MessageSquare className="w-4 h-4 text-violet-600 dark:text-cyan-400 group-hover:scale-110 transition-transform" />
                      <span>Let&apos;s Connect</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Thin Horizontal Divider */}
            <div className="hero-divider h-px w-full bg-slate-200 dark:bg-white/10 mb-5 origin-left" />

            {/* Compact Technology Strip & Social Links */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              {/* Compact Tech Strip */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                {TECH_STRIP.map((tech, idx) => (
                  <React.Fragment key={tech}>
                    <span className="hero-strip-item text-xs font-mono font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-white transition-colors">
                      {tech}
                    </span>
                    {idx < TECH_STRIP.length - 1 && (
                      <span className="hero-strip-item text-slate-300 dark:text-zinc-700 text-xs select-none">
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Minimal Social Links (GitHub, LinkedIn, Instagram) */}
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="hero-social-label text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-zinc-500 mr-1">
                  Social
                </span>
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      onMouseEnter={handleSocialEnter}
                      onMouseLeave={handleSocialLeave}
                      className="hero-social-item p-2 rounded-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-zinc-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/60 shadow-sm dark:shadow-none transition-colors duration-200 will-change-transform"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT SECTION: MONOCHROME STUDIO 3D DEVELOPER WORKSPACE (6 cols) */}
          <div className="hero-visual-parallax lg:col-span-6 relative h-[360px] sm:h-[450px] lg:h-[550px] w-full order-2 will-change-transform">
            <div className="hero-visual-stage relative w-full h-full flex items-center justify-center will-change-transform">
              {/* Ultra-subtle neutral lighting halo strictly behind 3D laptop (no multicolor gradients) */}
              <div className="absolute inset-16 rounded-full bg-slate-300/20 dark:bg-white/[0.03] blur-3xl pointer-events-none" />

              {/* 3D Canvas Viewport */}
              <div className="w-full h-full relative z-10">
                <HeroScene3D
                  isDark={isDark}
                  isMobile={isMobile}
                  reducedMotion={reducedMotion}
                  onRegisterParallax={handleRegisterSceneParallax}
                />
              </div>

              {/* Floating Technology Labels */}
              {FLOATING_LABELS.map((label) => (
                <div
                  key={label.name}
                  className={`hero-label-wrap absolute ${label.position} z-20 will-change-transform`}
                >
                  <div
                    onMouseEnter={handleLabelEnter}
                    onMouseLeave={handleLabelLeave}
                    className="hero-label-card cursor-default flex items-center gap-2.5 px-3 py-2 sm:px-3.5 sm:py-2 rounded-xl bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md border border-slate-200 dark:border-white/15 hover:border-cyan-500/60 dark:hover:border-cyan-400/50 shadow-sm dark:shadow-[0_12px_30px_rgba(0,0,0,0.65)] transition-colors duration-200 will-change-transform"
                  >
                    <span className="text-[10px] font-mono text-slate-400 dark:text-zinc-500">
                      {label.code}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: label.accent }}
                    />
                    <span className="text-[11px] sm:text-xs font-semibold tracking-tight text-slate-900 dark:text-white">
                      {label.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Small Scroll Indicator */}
      <div className="hero-scroll-cue mt-8 lg:mt-0 lg:absolute lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2 flex justify-center z-20 will-change-transform">
        <a
          href="#about"
          onClick={(e) => scrollToSection(e, '#about')}
          aria-label="Scroll to About section"
          className="hero-scroll-cue-inner group flex flex-col items-center gap-1.5 text-slate-400 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors will-change-transform"
        >
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase">
            Scroll
          </span>
          <div className="w-5 h-7 rounded-full border border-slate-300 dark:border-zinc-700 group-hover:border-slate-900 dark:group-hover:border-white flex justify-center pt-1.5 transition-colors">
            <div className="hero-scroll-dot w-1 h-1.5 rounded-full bg-slate-700 dark:bg-zinc-300 will-change-transform" />
          </div>
          <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:translate-y-0.5 transition-transform" />
        </a>
      </div>
    </section>
  );
}
