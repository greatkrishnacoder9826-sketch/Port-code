import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Check,
  Copy,
  Cpu,
  Database,
  Eye,
  GraduationCap,
  Layers3,
  Mail,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { ABOUT_CONTENT, TECH_STACK_CATEGORIES } from '../../data/about';
import { gsap } from '../../lib/gsap';
import BentoCard from '../ui/BentoCard';
import GitHubIcon from '../ui/GitHubIcon';
import LinkedInIcon from '../ui/LinkedInIcon';

const CATEGORY_ICON_MAP = {
  'languages-db': Database,
  'genai-agents': Sparkles,
  'machine-learning': BrainCircuit,
  'deep-learning': Cpu,
  'cv-nlp': Eye,
  'data-bi': BarChart3,
  'tools-frameworks': Wrench,
};

const ACCENT_STYLES = {
  emerald: {
    dotClass: 'bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.85)]',
    badgeHover:
      'hover:border-emerald-400/50 hover:bg-emerald-500/12 hover:text-emerald-200 hover:shadow-[0_0_20px_-4px_rgba(16,185,129,0.5)]',
  },
  cyan: {
    dotClass: 'bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.85)]',
    badgeHover:
      'hover:border-cyan-400/50 hover:bg-cyan-500/12 hover:text-cyan-200 hover:shadow-[0_0_20px_-4px_rgba(6,182,212,0.5)]',
  },
  teal: {
    dotClass: 'bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.85)]',
    badgeHover:
      'hover:border-teal-400/50 hover:bg-teal-500/12 hover:text-teal-200 hover:shadow-[0_0_20px_-4px_rgba(45,212,191,0.5)]',
  },
};

/**
 * About & Tech Stack Bento Grid section with mouse-spotlight glass cards,
 * quick-connect bar, count-up stats, and ScrollTrigger animations.
 */
export default function About() {
  const sectionRef = useRef(null);
  const stackGridRef = useRef(null);
  const statsRowRef = useRef(null);
  const copyTimerRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleCategories =
    activeCategory === 'all'
      ? TECH_STACK_CATEGORIES
      : TECH_STACK_CATEGORIES.filter((cat) => cat.id === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-about-header]', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-bento-card]', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-bento-grid]',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-skill-badge]', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.018,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: stackGridRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Smooth count-up animation for stat numbers
      const statCounters = sectionRef.current?.querySelectorAll('[data-stat-target]') ?? [];
      statCounters.forEach((el) => {
        const target = Number(el.dataset.statTarget || 0);
        const suffix = el.dataset.statSuffix || '';
        const counter = { value: 0 };

        gsap.to(counter, {
          value: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRowRef.current,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => {
      window.clearTimeout(copyTimerRef.current);
      ctx.revert();
    };
  }, []);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    requestAnimationFrame(() => {
      if (!stackGridRef.current) return;
      const badges = stackGridRef.current.querySelectorAll('[data-skill-badge]');
      if (!badges.length) return;
      gsap.fromTo(
        badges,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.015,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    });
  };

  const handleCopyEmail = async () => {
    const email = ABOUT_CONTENT.quickConnect.email;
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full px-4 py-24 sm:px-6 sm:py-28 lg:px-8"
    >
      {/* Subtle ambient section glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.045] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <p
            data-about-header
            className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2
            data-about-header
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
          >
            {ABOUT_CONTENT.heading}
          </h2>
        </div>

        {/* Bento Grid (natural left column stack avoids vertical middle voids) */}
        <div data-bento-grid className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Card 1: About Me */}
            <BentoCard data-bento-card>
              <div className="flex flex-col gap-5">
                {/* Top Status Row */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
                    <GraduationCap className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{ABOUT_CONTENT.roleBadge}</span>
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 shadow-[0_0_16px_-6px_rgba(16,185,129,0.45)]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span>{ABOUT_CONTENT.availabilityBadge}</span>
                  </span>
                </div>

                {/* Headline & Bio */}
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {ABOUT_CONTENT.cardHeadline}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                    {ABOUT_CONTENT.bio}
                  </p>
                </div>

                {/* Core Focus Highlight Pills */}
                <div className="flex flex-wrap gap-2">
                  {ABOUT_CONTENT.coreFocusPills.map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:bg-emerald-500/12 hover:text-emerald-200 hover:shadow-[0_0_18px_-5px_rgba(16,185,129,0.5)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                      <span>{pill}</span>
                    </span>
                  ))}
                </div>

                {/* Interactive Quick-Connect Bar */}
                <div className="flex flex-wrap items-center gap-2.5 border-y border-white/[0.07] py-4">
                  <a
                    href={ABOUT_CONTENT.quickConnect.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/12 hover:text-cyan-200 hover:shadow-[0_0_20px_-6px_rgba(6,182,212,0.5)]"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-cyan-400" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      title={`Copy ${ABOUT_CONTENT.quickConnect.email}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/55 hover:bg-emerald-500/20 hover:text-white hover:shadow-[0_0_20px_-6px_rgba(16,185,129,0.55)]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Mail className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Email Me</span>
                          <Copy className="h-3 w-3 opacity-70" />
                        </>
                      )}
                    </button>

                    {copiedEmail && (
                      <span
                        role="status"
                        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-emerald-400/40 bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-emerald-300 shadow-lg"
                      >
                        Copied!
                      </span>
                    )}
                  </div>

                  <a
                    href={ABOUT_CONTENT.quickConnect.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    title="GitHub Profile"
                    className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:bg-white/[0.08] hover:text-white hover:shadow-[0_0_18px_-5px_rgba(16,185,129,0.45)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                </div>

                {/* Animated Stats Row */}
                <div ref={statsRowRef} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {ABOUT_CONTENT.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-white/[0.08] bg-zinc-950/75 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/40 hover:shadow-[0_0_24px_-8px_rgba(16,185,129,0.5)]"
                    >
                      <p
                        data-stat-target={stat.target}
                        data-stat-suffix={stat.suffix}
                        className="font-display text-xl font-bold tracking-tight text-emerald-300"
                      >
                        {stat.target}
                        {stat.suffix}
                      </p>
                      <p className="mt-1 text-[11px] font-medium leading-snug text-zinc-400">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </BentoCard>

            {/* Card 3: Core Engineering Focus */}
            <BentoCard data-bento-card>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
                    Core Engineering Focus
                  </h3>
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.85)]" />
                </div>

                <div className="space-y-3">
                  {ABOUT_CONTENT.focusAreas.map((focus) => (
                    <div
                      key={focus.title}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-colors duration-300 hover:border-cyan-400/30"
                    >
                      <p className="font-display text-sm font-semibold text-zinc-100">
                        {focus.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                        {focus.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </BentoCard>
          </div>

          {/* Right Column: Tech Stack & Skills */}
          <BentoCard data-bento-card className="lg:col-span-7">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="mb-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
                    <Layers3 className="h-3.5 w-3.5" />
                    <span>Capabilities</span>
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    Tech Stack &amp; Skills
                  </h3>
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="flex flex-wrap gap-2 border-b border-white/[0.07] pb-4"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'all'}
                  onClick={() => handleCategoryChange('all')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    activeCategory === 'all'
                      ? 'border border-emerald-400/45 bg-emerald-500/15 text-emerald-200 shadow-[0_0_18px_-6px_rgba(16,185,129,0.5)]'
                      : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                  }`}
                >
                  All (7)
                </button>
                {TECH_STACK_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      activeCategory === cat.id
                        ? 'border border-cyan-400/45 bg-cyan-500/15 text-cyan-200 shadow-[0_0_18px_-6px_rgba(6,182,212,0.5)]'
                        : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                ))}
              </div>

              {/* Categorized Skill Pills */}
              <div ref={stackGridRef} className="space-y-4">
                {visibleCategories.map((category) => {
                  const style = ACCENT_STYLES[category.accent] ?? ACCENT_STYLES.emerald;
                  const Icon = CATEGORY_ICON_MAP[category.id] ?? Layers3;

                  return (
                    <div
                      key={category.id}
                      className="rounded-xl border border-white/[0.06] bg-zinc-950/55 p-4 transition-colors duration-300 hover:border-white/12"
                    >
                      <div className="mb-3 flex items-center gap-2">
                        <Icon className="h-4 w-4 text-zinc-400" />
                        <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-zinc-300">
                          {category.title}
                        </h4>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            data-skill-badge
                            tabIndex={0}
                            className={`group/badge inline-flex cursor-default items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 focus:outline-none ${style.badgeHover}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover/badge:scale-125 ${style.dotClass}`}
                            />
                            <span>{skill}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
