import { useEffect, useRef } from 'react';
import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react';
import { FEATURED_PROJECTS, PROJECTS_SECTION_CONTENT } from '../../data/projects';
import { gsap } from '../../lib/gsap';
import GitHubIcon from '../ui/GitHubIcon';
import ProjectCard from '../ui/ProjectCard';

/**
 * Featured Projects section with responsive 3-column dark glassmorphism cards,
 * GitHub contributions bar, and GSAP ScrollTrigger stagger animations.
 */
export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-projects-header]', {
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

      gsap.from('[data-project-card]', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-projects-grid]',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-projects-cta]', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-projects-cta]',
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full px-4 py-24 sm:px-6 sm:py-28 lg:px-8"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[28rem] w-[46rem] -translate-x-1/2 rounded-full bg-cyan-500/[0.045] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <p
            data-projects-header
            className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
            {PROJECTS_SECTION_CONTENT.eyebrow}
          </p>
          <h2
            data-projects-header
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
          >
            {PROJECTS_SECTION_CONTENT.heading}
          </h2>
          <p
            data-projects-header
            className="mt-3.5 text-sm leading-relaxed text-zinc-400 sm:text-base"
          >
            {PROJECTS_SECTION_CONTENT.subtitle}
          </p>
        </div>

        {/* Responsive 3-Column Project Cards Grid */}
        <div data-projects-grid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Dark GitHub Contributions Stat Bar & Explore Repositories CTA */}
        <div
          data-projects-cta
          className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#121215]/90 px-6 py-4 backdrop-blur-xl transition-colors duration-300 hover:border-emerald-400/25 sm:flex-row"
        >
          <div className="inline-flex items-center gap-3 text-center sm:text-left">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/12 text-emerald-300 shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]">
              <GitCommitHorizontal className="h-4 w-4" />
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
              <span className="font-display text-sm font-semibold tracking-tight text-zinc-100 sm:text-base">
                {PROJECTS_SECTION_CONTENT.contributionStat}
              </span>
            </div>
          </div>

          <a
            href={PROJECTS_SECTION_CONTENT.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-200 shadow-[0_0_24px_-6px_rgba(16,185,129,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-emerald-500/20 hover:text-white hover:shadow-[0_0_32px_-2px_rgba(6,182,212,0.55)] sm:w-auto"
          >
            <GitHubIcon className="h-4 w-4 text-emerald-300 transition-transform duration-300 group-hover:scale-110 group-hover:text-cyan-300" />
            <span>{PROJECTS_SECTION_CONTENT.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 opacity-80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
