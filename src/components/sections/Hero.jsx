import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { GITHUB_PROFILE_URL } from '../../data/navigation';
import { gsap } from '../../lib/gsap';
import GitHubIcon from '../ui/GitHubIcon';
import HorizonWaveCanvas from '../ui/HorizonWaveCanvas';

/**
 * High-impact Hero section with animated grid/radial glows,
 * interactive Glowing Horizon Wave canvas, and staggered GSAP entrance.
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const emeraldGlowRef = useRef(null);
  const cyanGlowRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // Ambient background entrance
      tl.fromTo(
        [gridRef.current, emeraldGlowRef.current, cyanGlowRef.current],
        { opacity: 0, scale: 0.94 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: 0.12,
          clearProps: 'transform',
        },
        0
      )
        // Badge reveal
        .from(
          '[data-hero-badge]',
          {
            y: 22,
            opacity: 0,
            duration: 0.75,
            clearProps: 'transform,opacity',
          },
          0.18
        )
        // Headline masked line-by-line entrance
        .from(
          '[data-hero-line]',
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          0.28
        )
        // Subheadline reveal
        .from(
          '[data-hero-sub]',
          {
            y: 24,
            opacity: 0,
            duration: 0.8,
            clearProps: 'transform,opacity',
          },
          0.55
        )
        // CTA buttons reveal
        .from(
          '[data-hero-cta]',
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          0.68
        )
        // Horizon wave canvas & scroll indicator reveal
        .from(
          '[data-hero-horizon]',
          {
            opacity: 0,
            y: 18,
            duration: 1.0,
            clearProps: 'transform,opacity',
          },
          0.72
        )
        .from(
          '[data-hero-scroll]',
          {
            opacity: 0,
            y: 10,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          0.9
        );

      // Continuous subtle ambient breathing for radial glows
      gsap.to(emeraldGlowRef.current, {
        x: 24,
        y: -18,
        scale: 1.06,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(cyanGlowRef.current, {
        x: -24,
        y: 18,
        scale: 1.08,
        duration: 8.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // ScrollTrigger-driven subtle parallax as the user scrolls past the hero
      gsap.to(gridRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleViewProjects = (event) => {
    event.preventDefault();
    scrollTo('#projects');
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-5.25rem)] w-full flex-col items-center justify-center overflow-hidden px-4 pb-36 pt-14 sm:px-6 sm:pb-44 sm:pt-20 lg:px-8"
    >
      {/* Background: Animated architectural grid + emerald/cyan radial glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={gridRef} className="bg-hero-grid absolute inset-0 opacity-90" />

        <div
          ref={emeraldGlowRef}
          className="absolute left-1/2 top-[22%] h-[28rem] w-[28rem] -translate-x-[65%] -translate-y-1/2 rounded-full bg-emerald-500/16 blur-[130px] sm:h-[36rem] sm:w-[36rem]"
        />

        <div
          ref={cyanGlowRef}
          className="absolute left-1/2 top-[34%] h-[24rem] w-[24rem] -translate-x-[20%] -translate-y-1/2 rounded-full bg-cyan-500/14 blur-[130px] sm:h-[32rem] sm:w-[32rem]"
        />

        {/* Subtle bottom edge vignette blending cleanly into #09090b */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090b] to-transparent" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Eyebrow Pill */}
        <div
          data-hero-badge
          className="glass-panel mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-zinc-300 shadow-[0_0_24px_-6px_rgba(16,185,129,0.3)] sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span>Data Science • AI Agents • Modern Web</span>
        </div>

        {/* Main Display Headline */}
        <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
          <span className="block overflow-hidden pb-1">
            <span data-hero-line className="block">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
                Krishna
              </span>{' '}
              —
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span data-hero-line className="block text-zinc-100">
              Data Science &amp; AI Developer.
            </span>
          </span>
        </h1>

        {/* Subheadline */}
        <p
          data-hero-sub
          className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg md:text-xl"
        >
          Building intelligent AI agents, machine learning models, and modern web experiences.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-5">
          <a
            href="#projects"
            onClick={handleViewProjects}
            data-hero-cta
            className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_32px_-4px_rgba(16,185,129,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_44px_0px_rgba(6,182,212,0.7)] focus:outline-none focus:ring-2 focus:ring-emerald-400/60 focus:ring-offset-2 focus:ring-offset-[#09090b] sm:text-base"
          >
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-hero-cta
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-white/[0.07] hover:text-white hover:shadow-[0_0_24px_-6px_rgba(16,185,129,0.35)] focus:outline-none focus:ring-2 focus:ring-white/25 sm:text-base"
          >
            <GitHubIcon className="h-4 w-4 text-zinc-300 transition-colors group-hover:text-emerald-300" />
            <span>GitHub Profile</span>
          </a>
        </div>
      </div>

      {/* Signature Interactive Glowing Horizon Wave Canvas */}
      <div
        data-hero-horizon
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-40 sm:h-52 lg:h-60"
      >
        <HorizonWaveCanvas containerRef={sectionRef} />
      </div>

      {/* Minimal Scroll Indicator */}
      <div
        data-hero-scroll
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500"
      >
        <span>Scroll</span>
        <span className="h-5 w-[1px] bg-gradient-to-b from-emerald-400/70 via-cyan-400/30 to-transparent" />
      </div>
    </section>
  );
}
