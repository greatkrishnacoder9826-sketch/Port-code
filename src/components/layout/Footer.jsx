import { ArrowUp } from 'lucide-react';
import { FOOTER_CONTENT } from '../../data/contact';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

/**
 * Minimalist dark footer with copyright and smooth Lenis Back to Top action.
 */
export default function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#09090b] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-center text-xs text-zinc-400 sm:text-left sm:text-sm">
          {FOOTER_CONTENT.copyright}
        </p>

        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:bg-emerald-500/10 hover:text-emerald-200 hover:shadow-[0_0_20px_-6px_rgba(16,185,129,0.45)] sm:text-sm"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
