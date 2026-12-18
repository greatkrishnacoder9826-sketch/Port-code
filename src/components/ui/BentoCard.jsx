import { useRef } from 'react';

/**
 * Dark #121215 glassmorphism Bento card with subtle 1px border,
 * soft hover glow, and GPU-friendly mouse-tracking radial spotlight.
 */
export default function BentoCard({ children, className = '', ...props }) {
  const cardRef = useRef(null);

  const handlePointerMove = (event) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      {...props}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121215]/90 p-6 backdrop-blur-xl transition-all duration-500 hover:border-emerald-400/35 hover:shadow-[0_0_40px_-14px_rgba(16,185,129,0.35),inset_0_1px_0_0_rgba(255,255,255,0.08)] sm:p-7 ${className}`}
    >
      {/* Mouse-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(16, 185, 129, 0.11), rgba(6, 182, 212, 0.04) 45%, transparent 75%)',
        }}
      />

      {/* Soft top-edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-60 transition-opacity duration-500 group-hover:via-emerald-400/50 group-hover:opacity-100"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
