import { useEffect, useRef } from 'react';
import { Award, BadgeCheck, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS_LIST, CERTIFICATIONS_SECTION_CONTENT } from '../../data/certifications';
import { gsap } from '../../lib/gsap';

const ICON_MAP = {
  award: Award,
  badge: BadgeCheck,
  graduation: GraduationCap,
};

const ACCENT_MAP = {
  emerald: {
    nodeGlow: 'bg-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.95)]',
    iconWrap:
      'border-emerald-400/30 bg-emerald-500/12 text-emerald-300 shadow-[0_0_24px_-6px_rgba(16,185,129,0.45)]',
    badgeClass: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
    cardHover:
      'hover:border-emerald-400/40 hover:shadow-[0_18px_46px_-16px_rgba(16,185,129,0.32),inset_0_1px_0_0_rgba(255,255,255,0.08)]',
    topStreak: 'group-hover:via-emerald-400/55',
    orb: 'bg-emerald-500/[0.06] group-hover:bg-emerald-400/[0.13]',
  },
  cyan: {
    nodeGlow: 'bg-cyan-400 shadow-[0_0_16px_rgba(6,182,212,0.95)]',
    iconWrap:
      'border-cyan-400/30 bg-cyan-500/12 text-cyan-300 shadow-[0_0_24px_-6px_rgba(6,182,212,0.45)]',
    badgeClass: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300',
    cardHover:
      'hover:border-cyan-400/40 hover:shadow-[0_18px_46px_-16px_rgba(6,182,212,0.32),inset_0_1px_0_0_rgba(255,255,255,0.08)]',
    topStreak: 'group-hover:via-cyan-400/55',
    orb: 'bg-cyan-500/[0.06] group-hover:bg-cyan-400/[0.13]',
  },
  teal: {
    nodeGlow: 'bg-teal-400 shadow-[0_0_16px_rgba(45,212,191,0.95)]',
    iconWrap:
      'border-teal-400/30 bg-teal-500/12 text-teal-300 shadow-[0_0_24px_-6px_rgba(45,212,191,0.45)]',
    badgeClass: 'border-teal-400/25 bg-teal-500/10 text-teal-300',
    cardHover:
      'hover:border-teal-400/40 hover:shadow-[0_18px_46px_-16px_rgba(45,212,191,0.32),inset_0_1px_0_0_rgba(255,255,255,0.08)]',
    topStreak: 'group-hover:via-teal-400/55',
    orb: 'bg-teal-500/[0.06] group-hover:bg-teal-400/[0.13]',
  },
};

/**
 * Certifications & Education vertical neon timeline section with GSAP ScrollTrigger reveals.
 */
export default function Certifications() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-cert-header]', {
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

      gsap.from('[data-timeline-line]', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 1.05,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '[data-cert-timeline]',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-cert-item]', {
        y: 38,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-cert-timeline]',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative w-full px-4 py-24 sm:px-6 sm:py-28 lg:px-8"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[24rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.04] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p
            data-cert-header
            className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
            {CERTIFICATIONS_SECTION_CONTENT.eyebrow}
          </p>
          <h2
            data-cert-header
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
          >
            {CERTIFICATIONS_SECTION_CONTENT.heading}
          </h2>
          <p
            data-cert-header
            className="mt-3.5 text-sm leading-relaxed text-zinc-400 sm:text-base"
          >
            {CERTIFICATIONS_SECTION_CONTENT.subtitle}
          </p>
        </div>

        {/* Neon Timeline Layout */}
        <div data-cert-timeline className="relative pl-7 sm:pl-12">
          {/* Vertical glowing spine */}
          <div
            data-timeline-line
            aria-hidden="true"
            className="absolute bottom-4 left-[11px] top-4 w-px bg-gradient-to-b from-emerald-400/70 via-cyan-400/45 to-white/10 sm:left-[19px]"
          />

          <div className="space-y-7">
            {CERTIFICATIONS_LIST.map((item) => {
              const Icon = ICON_MAP[item.icon] ?? Award;
              const accent = ACCENT_MAP[item.accent] ?? ACCENT_MAP.emerald;

              return (
                <div key={item.id} data-cert-item className="relative">
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-zinc-900 bg-zinc-950 sm:-left-[36px]"
                  >
                    <span className={`h-2 w-2 rounded-full ${accent.nodeGlow}`} />
                  </span>

                  {/* Glowing Dark Glassmorphism Card */}
                  <article
                    className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121215]/90 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 sm:p-7 ${accent.cardHover}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-60 transition-all duration-500 group-hover:opacity-100 ${accent.topStreak}`}
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full blur-3xl transition-all duration-500 ${accent.orb}`}
                    />

                    <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                      {/* Visual Icon Badge */}
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accent.iconWrap}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      {/* Card Content */}
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2.5">
                          <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                            {item.type} • {item.institution}
                          </span>

                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${accent.badgeClass}`}
                          >
                            {item.isActive && (
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-300" />
                            )}
                            {item.badge}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-[1.35rem]">
                          {item.title}
                        </h3>

                        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                          {item.highlight}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.topics.map((topic) => (
                            <span
                              key={topic}
                              className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors duration-300 group-hover:border-white/15"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
