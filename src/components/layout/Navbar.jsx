import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { GITHUB_PROFILE_URL, NAV_LINKS } from '../../data/navigation';
import { gsap } from '../../lib/gsap';
import GitHubIcon from '../ui/GitHubIcon';

/**
 * Sticky glassmorphism navigation bar with brand mark, section links, and GitHub CTA.
 */
export default function Navbar() {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-nav-item]', {
        y: -14,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    setIsMobileOpen(false);
    scrollTo(href);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-8 transition-all duration-300"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3.5 transition-all duration-300 ${
          isScrolled
            ? 'glass-panel shadow-[0_12px_40px_-10px_rgba(0,0,0,0.75),0_0_24px_-8px_rgba(16,185,129,0.2)] border-white/12'
            : 'bg-zinc-950/55 backdrop-blur-xl border border-white/[0.07]'
        }`}
      >
        {/* Left: Brand */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          data-nav-item
          className="group inline-flex items-center gap-2.5 focus:outline-none"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-400 shadow-[0_0_12px_rgba(16,185,129,0.9)]" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-emerald-300">
            Krishna
          </span>
        </a>

        {/* Right: Desktop Links + GitHub CTA */}
        <div className="hidden md:flex items-center gap-7">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                data-nav-item
                className="group relative text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-nav-item
            className="group relative inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300 shadow-[0_0_20px_-4px_rgba(16,185,129,0.45)] transition-all duration-300 hover:border-cyan-400/60 hover:bg-emerald-500/20 hover:text-white hover:shadow-[0_0_28px_-2px_rgba(6,182,212,0.55)]"
          >
            <GitHubIcon className="h-4 w-4 text-emerald-400 transition-transform duration-300 group-hover:scale-110 group-hover:text-cyan-300" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileOpen}
          className="inline-flex md:hidden items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-2 text-zinc-300 transition-colors hover:border-emerald-400/40 hover:text-white"
        >
          {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {isMobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl glass-panel p-4 md:hidden shadow-2xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 border-t border-white/10 pt-3">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-200 shadow-[0_0_20px_-4px_rgba(16,185,129,0.45)] transition-colors hover:bg-emerald-500/25"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
