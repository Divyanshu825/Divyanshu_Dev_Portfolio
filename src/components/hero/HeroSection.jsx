import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Github, Linkedin, Instagram, Code2, Server, Database, Smartphone, Figma } from 'lucide-react';
import { personalData } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ORBIT_BADGES = [
  {
    name: 'React',
    short: 'REACT',
    bg: '#0EA5E9',
    color: '#FFFFFF',
    icon: Code2,
    position: 'top-[22%] left-[8%] sm:left-[12%]',
    depth: 18,
    float: { y: -8, x: 3, rotation: -6, duration: 3.1 },
  },
  {
    name: 'Node.js',
    short: 'NODE',
    bg: '#16A34A',
    color: '#FFFFFF',
    icon: Server,
    position: 'bottom-[24%] left-[4%] sm:left-[7%]',
    depth: -16,
    float: { y: 8, x: -3, rotation: 5, duration: 3.6 },
  },
  {
    name: 'MongoDB',
    short: 'MONGO',
    bg: '#059669',
    color: '#FFFFFF',
    icon: Database,
    position: 'bottom-[6%] left-[24%] sm:left-[26%]',
    depth: 14,
    float: { y: -6, x: 4, rotation: -4, duration: 4.0 },
  },
  {
    name: 'React Native',
    short: 'NATIVE',
    bg: '#FF5E1A',
    color: '#FFFFFF',
    icon: Smartphone,
    position: 'top-[42%] right-[4%] sm:right-[6%]',
    depth: -20,
    float: { y: 9, x: -4, rotation: 6, duration: 3.4 },
  },
  {
    name: 'Figma',
    short: 'UI/UX',
    bg: '#1E1E1E',
    color: '#FFFFFF',
    icon: Figma,
    position: 'top-[14%] right-[16%] sm:right-[14%]',
    depth: 15,
    float: { y: -7, x: -3, rotation: 5, duration: 3.8 },
  },
];

export default function HeroSection() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const heroRef = useRef(null);
  const badgeParallaxRef = useRef([]);
  const boltParallaxRef = useRef(null);
  const avatarParallaxRef = useRef(null);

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
                '.hero-intro-line',
                '.hero-main-title',
                '.hero-sub-copy',
                '.hero-cta-row',
                '.hero-divider-line',
                '.hero-quote-card',
                '.hero-orbit-ring',
                '.hero-avatar-figure',
                '.hero-orbit-badge-wrap',
                '.hero-bolt-accent',
              ],
              { opacity: 1, scaleX: 1, clearProps: 'transform' }
            );
            return;
          }

          /* ---------------------------------------------------------------- */
          /* 1. MASTER GSAP HERO ENTRANCE TIMELINE                            */
          /* ---------------------------------------------------------------- */
          const tl = gsap.timeline({
            delay: 0.62,
            defaults: { ease: 'power3.out' },
          });

          tl.fromTo(
            '.hero-intro-line',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55 },
            0
          )
            .fromTo(
              '.hero-main-title',
              { opacity: 0, y: 28 },
              { opacity: 1, y: 0, duration: 0.78, ease: 'power4.out' },
              0.1
            )
            .fromTo(
              '.hero-sub-copy',
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0, duration: 0.6 },
              0.24
            )
            .fromTo(
              '.hero-cta-row',
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0, duration: 0.55 },
              0.36
            )
            .fromTo(
              '.hero-divider-line',
              { scaleX: 0, opacity: 0 },
              { scaleX: 1, opacity: 1, duration: 0.7, ease: 'power2.inOut' },
              0.45
            )
            .fromTo(
              '.hero-quote-card',
              { opacity: 0, y: 24, scale: 0.96 },
              { opacity: 1, y: 0, scale: 1, duration: 0.7 },
              0.52
            )
            .fromTo(
              '.hero-orbit-ring',
              { opacity: 0, scale: 0.8 },
              { opacity: 1, scale: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' },
              0.18
            )
            .fromTo(
              '.hero-avatar-figure',
              { opacity: 0, y: 36, scale: 0.94 },
              { opacity: 1, y: 0, scale: 1, duration: 0.95, ease: 'power3.out' },
              0.24
            )
            .fromTo(
              '.hero-orbit-badge-wrap',
              { opacity: 0, scale: 0.65, y: 16 },
              { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.09, ease: 'back.out(1.6)' },
              0.55
            )
            .fromTo(
              '.hero-bolt-accent',
              { opacity: 0, scale: 0.7, rotation: -12 },
              { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.4)' },
              0.42
            );

          /* ---------------------------------------------------------------- */
          /* 2. CONTINUOUS FLOATING & ORBITAL ANIMATIONS                      */
          /* ---------------------------------------------------------------- */

          // Subtle avatar breathing float
          gsap.to('.hero-avatar-float', {
            y: -8,
            duration: 3.4,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });

          // Subtle ring rotation
          gsap.to('.hero-orbit-ring-spin', {
            rotation: 360,
            duration: 45,
            ease: 'none',
            repeat: -1,
          });

          // Independent floating tech badges
          gsap.utils.toArray('.hero-orbit-badge-card').forEach((card, i) => {
            const cfg = ORBIT_BADGES[i]?.float;
            if (!cfg) return;
            gsap.to(card, {
              y: cfg.y,
              x: isDesktop ? cfg.x : cfg.x * 0.4,
              rotation: cfg.rotation,
              duration: cfg.duration,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              delay: i * 0.22,
            });
          });

          // Glossy lightning bolt float
          gsap.to('.hero-bolt-float', {
            y: -12,
            rotation: 4,
            duration: 3.2,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });

          /* ---------------------------------------------------------------- */
          /* 3. DESKTOP MOUSE PARALLAX                                        */
          /* ---------------------------------------------------------------- */
          badgeParallaxRef.current = [];
          boltParallaxRef.current = null;
          avatarParallaxRef.current = null;

          if (isDesktop) {
            badgeParallaxRef.current = gsap.utils
              .toArray('.hero-orbit-badge-wrap')
              .map((el, idx) => ({
                depth: ORBIT_BADGES[idx]?.depth || 16,
                xTo: gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' }),
                yTo: gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' }),
              }));

            const avatarEl = heroEl.querySelector('.hero-avatar-figure');
            if (avatarEl) {
              avatarParallaxRef.current = {
                xTo: gsap.quickTo(avatarEl, 'x', { duration: 0.8, ease: 'power3.out' }),
                yTo: gsap.quickTo(avatarEl, 'y', { duration: 0.8, ease: 'power3.out' }),
              };
            }

            const boltEl = heroEl.querySelector('.hero-bolt-accent');
            if (boltEl) {
              boltParallaxRef.current = {
                xTo: gsap.quickTo(boltEl, 'x', { duration: 0.7, ease: 'power3.out' }),
                yTo: gsap.quickTo(boltEl, 'y', { duration: 0.7, ease: 'power3.out' }),
              };
            }
          }

          /* ---------------------------------------------------------------- */
          /* 4. SCROLLTRIGGER PARALLAX                                        */
          /* ---------------------------------------------------------------- */
          gsap.to('.hero-scroll-layer', {
            y: isDesktop ? -40 : -18,
            opacity: 0.3,
            ease: 'none',
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });
        }
      );
    }, heroRef);

    return () => {
      badgeParallaxRef.current = [];
      boltParallaxRef.current = null;
      avatarParallaxRef.current = null;
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleMouseMove = (e) => {
    if (reducedMotion || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    badgeParallaxRef.current.forEach(({ depth, xTo, yTo }) => {
      xTo(nx * depth);
      yTo(ny * depth * 0.75);
    });
    avatarParallaxRef.current?.xTo(nx * 10);
    avatarParallaxRef.current?.yTo(ny * 6);
    boltParallaxRef.current?.xTo(nx * -18);
    boltParallaxRef.current?.yTo(ny * -14);
  };

  const handleMouseLeave = () => {
    if (reducedMotion || isMobile) return;
    badgeParallaxRef.current.forEach(({ xTo, yTo }) => {
      xTo(0);
      yTo(0);
    });
    avatarParallaxRef.current?.xTo(0);
    avatarParallaxRef.current?.yTo(0);
    boltParallaxRef.current?.xTo(0);
    boltParallaxRef.current?.yTo(0);
  };

  const scrollToSection = (e, selector) => {
    e.preventDefault();
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-24 pb-10 sm:pt-28 lg:pb-0 overflow-hidden bg-[#FAF8F6] dark:bg-[#090402] text-slate-900 dark:text-white transition-colors duration-300"
    >
      {/* Warm Atmospheric Studio Lighting Glows (Matching Screenshot's Warm Orange/Espresso Vibe) */}
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#FF5E1A]/20 dark:bg-[#FF5E1A]/25 blur-[95px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[480px] h-[480px] rounded-full bg-[#FF5E1A]/10 dark:bg-[#C2410C]/20 blur-[140px] pointer-events-none" />

      {/* Top-Right 3D Glossy Orange Lightning Bolt Accent */}
      <div className="hero-bolt-accent hidden sm:block absolute top-16 sm:top-20 -right-8 lg:right-4 z-20 pointer-events-none will-change-transform">
        <div className="hero-bolt-float">
          <svg
            width="138"
            height="190"
            viewBox="0 0 120 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_18px_36px_rgba(255,94,26,0.45)]"
          >
            <defs>
              <linearGradient id="boltGrad" x1="10" y1="10" x2="105" y2="160" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF9F6E" />
                <stop offset="45%" stopColor="#FF5E1A" />
                <stop offset="100%" stopColor="#B91C1C" />
              </linearGradient>
              <linearGradient id="boltEdge" x1="0" y1="0" x2="120" y2="170" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF7ED" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FF5E1A" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M74 6L16 92H56L44 164L106 74H64L74 6Z"
              fill="url(#boltGrad)"
              stroke="url(#boltEdge)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M70 18L28 84H56"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="hero-scroll-layer max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT COLUMN: Editorial Text, CTAs & Glass Quote Card (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left pb-4 lg:pb-12">
            {/* Greeting */}
            <p className="hero-intro-line text-sm sm:text-base font-medium text-slate-700 dark:text-stone-300 mb-2">
              Hey, I am{' '}
              <span className="text-[#FF5E1A] font-semibold">Divyanshu</span>
            </p>

            {/* Clean Display Heading */}
            <h1 className="hero-main-title text-4xl sm:text-5xl xl:text-[3.75rem] font-display font-semibold tracking-[-0.025em] leading-[1.08] text-slate-900 dark:text-white mb-4">
              Web &amp; Mobile
              <br />
              Developer
            </h1>

            {/* Subtitle */}
            <p className="hero-sub-copy text-xs sm:text-sm text-slate-600 dark:text-stone-400 max-w-md leading-relaxed mb-7">
              Full Stack MERN &amp; React Native Developer crafting fast, scalable web applications and intuitive mobile experiences.
            </p>

            {/* Primary Pill CTA + Circular Icon Buttons */}
            <div className="hero-cta-row flex flex-wrap items-center gap-3 mb-7">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#FF5E1A] hover:bg-[#EA580C] shadow-lg shadow-orange-600/30 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                Hire me
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                aria-label="Send email or message"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-stone-300 dark:border-white/25 bg-white/80 dark:bg-white/[0.04] hover:border-[#FF5E1A] text-slate-800 dark:text-white hover:text-[#FF5E1A] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={personalData.socials?.github || 'https://github.com'}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-stone-300 dark:border-white/20 bg-white/80 dark:bg-white/[0.04] hover:border-[#FF5E1A] text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={personalData.socials?.linkedin || 'https://linkedin.com'}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-stone-300 dark:border-white/20 bg-white/80 dark:bg-white/[0.04] hover:border-[#FF5E1A] text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={personalData.socials?.instagram || 'https://instagram.com'}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-stone-300 dark:border-white/20 bg-white/80 dark:bg-white/[0.04] hover:border-[#FF5E1A] text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>

            {/* Thin Horizontal Divider */}
            <div className="hero-divider-line h-px w-full max-w-md bg-stone-200 dark:bg-white/15 mb-7 origin-left" />

            {/* Frosted Glassmorphism Quote / Engineering Card (Matching Screenshot) */}
            <div className="hero-quote-card relative max-w-sm rounded-2xl bg-white/85 dark:bg-white/[0.06] border border-stone-200 dark:border-white/15 backdrop-blur-xl p-5 sm:p-6 shadow-xl dark:shadow-black/40">
              <div className="text-4xl font-display font-bold leading-none text-[#FF5E1A] dark:text-white mb-2 select-none">
                &ldquo;
              </div>
              <p className="text-xs sm:text-[13px] text-slate-700 dark:text-stone-200 leading-relaxed mb-4">
                Transforming complex ideas into scalable MERN web platforms and seamless React Native mobile apps with clean architecture.
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-stone-200 dark:border-white/10">
                <span className="text-[11px] font-mono text-slate-500 dark:text-stone-400">
                  MERN · React Native · APIs
                </span>
                <a
                  href="#projects"
                  onClick={(e) => scrollToSection(e, '#projects')}
                  className="text-[11px] font-semibold text-[#FF5E1A] hover:underline underline-offset-4"
                >
                  View Projects &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D Avatar + Concentric Orbital Rings + Floating Tech Badges (6 cols) */}
          <div className="lg:col-span-6 relative h-[390px] sm:h-[480px] lg:h-[580px] flex items-end justify-center">
            {/* Concentric Orbital Circular Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="hero-orbit-ring hero-orbit-ring-spin w-[290px] h-[290px] sm:w-[370px] sm:h-[370px] lg:w-[440px] lg:h-[440px] rounded-full border border-dashed border-stone-300/80 dark:border-white/15" />
              <div className="hero-orbit-ring absolute w-[225px] h-[225px] sm:w-[290px] sm:h-[290px] lg:w-[345px] lg:h-[345px] rounded-full border border-stone-300/70 dark:border-white/15" />
              <div className="hero-orbit-ring absolute w-[160px] h-[160px] sm:w-[210px] sm:h-[210px] lg:w-[250px] lg:h-[250px] rounded-full border border-[#FF5E1A]/30 dark:border-[#FF5E1A]/35" />
            </div>

            {/* Warm Center Glow Behind 3D Avatar */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#FF5E1A]/20 dark:bg-[#FF5E1A]/25 blur-[75px] pointer-events-none" />

            {/* 3D Stylized Developer Character Cutout */}
            <div className="hero-avatar-figure relative z-10 w-[290px] sm:w-[360px] lg:w-[430px] max-w-full flex items-end justify-center will-change-transform">
              <img
                src="/hero-developer-3d.png"
                alt="Divyanshu Gupta 3D Developer Avatar"
                className="hero-avatar-float w-full h-auto object-contain select-none drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] will-change-transform"
              />
            </div>

            {/* Floating Glossy Tech Badges Positioned Along the Orbital Rings */}
            {ORBIT_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.name}
                  className={`hero-orbit-badge-wrap absolute ${badge.position} z-20 will-change-transform`}
                >
                  <div
                    title={badge.name}
                    className="hero-orbit-badge-card flex items-center gap-2 px-2.5 py-2 sm:px-3 sm:py-2 rounded-xl shadow-xl border border-white/25 backdrop-blur-md cursor-default transition-transform hover:scale-110 will-change-transform"
                    style={{ backgroundColor: badge.bg, color: badge.color }}
                  >
                    <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0" />
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-wider">
                      {badge.short}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
