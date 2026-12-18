import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { gsap } from '../../lib/gsap';

/**
 * Cinematic 16:9 Developer Showcase banner seamlessly embedded into #09090b
 * directly below the Hero section's glowing horizon arc.
 */
export default function DeveloperShowcase() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const card = cardRef.current;
      const image = imageRef.current;
      if (!card || !image) return;

      gsap.fromTo(
        card,
        {
          scale: 0.92,
          y: 50,
          opacity: 0,
        },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            end: 'top 50%',
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        image,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToProjects = (event) => {
    event.preventDefault();
    scrollTo('#projects');
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative w-full px-4 pb-16 pt-6 sm:px-6 sm:pb-24 sm:pt-10 lg:px-8"
    >
      {/* Soft ambient outer glow behind the showcase banner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.08] blur-[140px]"
      />

      <div
        ref={cardRef}
        className="group relative mx-auto aspect-video min-h-[270px] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/[0.08] bg-[#09090b] shadow-[0_0_90px_-24px_rgba(16,185,129,0.28),0_28px_70px_-20px_rgba(0,0,0,0.9)] transition-[border-color,box-shadow] duration-500 hover:border-emerald-400/35 hover:shadow-[0_0_100px_-18px_rgba(6,182,212,0.34),0_28px_70px_-20px_rgba(0,0,0,0.92)] sm:min-h-0"
      >
        {/* Parallax Portrait Image */}
        <img
          ref={imageRef}
          src="/krishna-showcase.png"
          alt="Krishna — Data Analyst & Machine Learning Engineer"
          loading="eager"
          className="pointer-events-none absolute -top-[8%] left-0 h-[116%] w-full select-none object-cover object-[50%_20%] brightness-[0.86] contrast-[1.06] saturate-[0.82] transition-[filter] duration-700 group-hover:brightness-[0.92]"
        />

        {/* Subtle emerald/cyan atmospheric tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-emerald-500/[0.08] via-transparent to-cyan-500/[0.07]"
        />

        {/* Soft radial edge vignette melting edges into #09090b */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 84% 78% at 50% 42%, transparent 34%, rgba(9, 9, 11, 0.68) 78%, #09090b 100%)',
          }}
        />

        {/* Smooth bottom-to-top dark gradient fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, #09090b 0%, rgba(9, 9, 11, 0.5) 28%, transparent 65%)',
          }}
        />

        {/* Top inner hairline shimmer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-70 transition-opacity duration-500 group-hover:via-emerald-400/50 group-hover:opacity-100"
        />

        {/* Bottom Overlay: Left Headline + Right Glowing Arrow CTA */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 sm:p-8 lg:p-10">
          <div className="max-w-xl">
            <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/12 bg-zinc-950/65 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-300 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
              Developer Showcase
            </span>
            <h2 className="font-display text-lg font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
              Meet Krishna — Building AI &amp; Data Systems
            </h2>
          </div>

          <a
            href="#projects"
            onClick={handleScrollToProjects}
            aria-label="Scroll to Featured Projects"
            title="Explore Projects"
            className="group/arrow inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-400/40 bg-zinc-950/75 text-emerald-200 shadow-[0_0_24px_-4px_rgba(16,185,129,0.55)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/65 hover:bg-emerald-500/20 hover:text-white hover:shadow-[0_0_34px_0px_rgba(6,182,212,0.65)] sm:h-12 sm:w-12"
          >
            <ArrowDownRight className="h-5 w-5 transition-transform duration-300 group-hover/arrow:translate-x-0.5 group-hover/arrow:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
