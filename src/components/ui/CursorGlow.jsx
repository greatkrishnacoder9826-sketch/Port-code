import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';

/**
 * Lightweight desktop-only ambient cursor glow using GPU-composited GSAP quickTo.
 */
export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = glowRef.current;

    if (!hasFinePointer || prefersReducedMotion || !el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    let isVisible = false;

    const onPointerMove = (event) => {
      if (!isVisible) {
        isVisible = true;
        gsap.to(el, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      }
      xTo(event.clientX);
      yTo(event.clientY);
    };

    const onPointerLeave = () => {
      isVisible = false;
      gsap.to(el, { opacity: 0, duration: 0.35, ease: 'power2.out' });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 will-change-transform md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(16, 185, 129, 0.11) 0%, rgba(6, 182, 212, 0.05) 42%, transparent 72%)',
      }}
    />
  );
}
