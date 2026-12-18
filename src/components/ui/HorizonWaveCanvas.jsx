import { useEffect, useRef } from 'react';

const SAMPLE_COUNT = 140;

/**
 * Interactive 60fps HTML5 Canvas "Glowing Horizon Wave" with 1D wave-spring physics,
 * mouse-reactive ripples, additive neon glow layers, and DPI-aware resizing.
 */
export default function HorizonWaveCanvas({ containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef?.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = true;
    let lastTime = performance.now();

    // 1D wave spring simulation buffers
    const disp = new Float32Array(SAMPLE_COUNT);
    const vel = new Float32Array(SAMPLE_COUNT);
    const nextDisp = new Float32Array(SAMPLE_COUNT);

    // Pointer tracking state
    const pointer = {
      active: false,
      x: 0.5, // normalized 0..1
      y: 0.5,
      prevX: 0.5,
      vx: 0,
      energy: 0,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      const dx = nx - pointer.x;

      pointer.prevX = pointer.x;
      pointer.x = nx;
      pointer.y = ny;
      pointer.vx = dx;
      pointer.active = true;

      // Boost excitation proportional to horizontal velocity and vertical proximity to lower half
      const proximityBoost = 0.55 + Math.max(0, ny - 0.25) * 1.15;
      const impulse = Math.min(1.6, Math.abs(dx) * 48 * proximityBoost + 0.14 * proximityBoost);
      pointer.energy = Math.min(1.8, pointer.energy + impulse);

      if (!prefersReducedMotion) {
        const centerIdx = Math.round(nx * (SAMPLE_COUNT - 1));
        const radius = 12;
        const dir = dx >= 0 ? 1 : -1;
        for (let offset = -radius; offset <= radius; offset++) {
          const idx = centerIdx + offset;
          if (idx <= 1 || idx >= SAMPLE_COUNT - 2) continue;
          const falloff = Math.exp(-(offset * offset) / 26);
          const waveShape = Math.sin(offset * 0.72 + performance.now() * 0.025);
          vel[idx] += falloff * impulse * (145 * waveShape + 55 * dir);
        }
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const getBaseY = (t) => {
      // Smooth upward planetary horizon arc spanning full width
      const edgeY = height * 0.9;
      const archLift = Math.min(height * 0.44, Math.max(46, width * 0.068));
      const curve = Math.sin(Math.PI * t);
      return edgeY - archLift * Math.pow(curve, 1.15);
    };

    const buildPoints = (timeSec, amplitudeScale = 1) => {
      const points = new Array(SAMPLE_COUNT);
      for (let i = 0; i < SAMPLE_COUNT; i++) {
        const t = i / (SAMPLE_COUNT - 1);
        const x = t * width;
        const edgeFade = Math.sin(Math.PI * t);

        // Gentle idle breathing / shimmer along the arc
        const idleWave = prefersReducedMotion
          ? 0
          : (Math.sin(timeSec * 1.35 + t * 8.5) * 2.1 +
              Math.cos(timeSec * 0.85 - t * 14.0) * 1.15) *
            edgeFade;

        const y = getBaseY(t) + (disp[i] * amplitudeScale + idleWave);
        points[i] = { x, y };
      }
      return points;
    };

    const traceSmoothPath = (points) => {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) * 0.5;
        const yc = (points[i].y + points[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      const last = points[points.length - 1];
      ctx.lineTo(last.x, last.y);
    };

    const stepPhysics = (dt) => {
      // Normalized 60fps steps for stable spring-wave propagation
      const stepScale = Math.min(2, dt * 60);
      const springK = 0.078;
      const spread = 0.24;
      const damping = Math.pow(0.935, stepScale);

      // Subtle continuous disturbance when cursor rests near the arc
      if (pointer.active && pointer.energy > 0.02) {
        const idx = Math.round(pointer.x * (SAMPLE_COUNT - 1));
        const t = performance.now() * 0.008;
        for (let offset = -7; offset <= 7; offset++) {
          const k = idx + offset;
          if (k > 1 && k < SAMPLE_COUNT - 2) {
            const g = Math.exp(-(offset * offset) / 14);
            vel[k] += Math.sin(t + offset * 0.85) * g * pointer.energy * 14 * stepScale;
          }
        }
      }
      pointer.energy *= Math.pow(0.9, stepScale);

      for (let i = 1; i < SAMPLE_COUNT - 1; i++) {
        const left = disp[i - 1];
        const right = disp[i + 1];
        const laplacian = left + right - 2 * disp[i];
        const force = -springK * disp[i] + spread * laplacian;
        vel[i] = (vel[i] + force * stepScale) * damping;
        nextDisp[i] = Math.max(-44, Math.min(44, disp[i] + vel[i] * stepScale));
      }

      // Pin endpoints softly to zero
      disp[0] = 0;
      disp[SAMPLE_COUNT - 1] = 0;
      for (let i = 1; i < SAMPLE_COUNT - 1; i++) {
        disp[i] = nextDisp[i];
      }
    };

    const renderFrame = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const timeSec = now * 0.001;

      if (!prefersReducedMotion) {
        stepPhysics(dt);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (width <= 0 || height <= 0) {
        if (!prefersReducedMotion) {
          rafId = requestAnimationFrame(renderFrame);
        }
        return;
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // 1. Subtle radial ambient bloom radiating upward from the center of the arc
      const centerX = width * 0.5 + (pointer.active ? (pointer.x - 0.5) * 45 : 0);
      const crestY = getBaseY(0.5);
      const bloomRadius = Math.max(width * 0.42, 260);
      const ambientBloom = ctx.createRadialGradient(
        centerX,
        crestY + 24,
        8,
        centerX,
        crestY - 12,
        bloomRadius
      );
      ambientBloom.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
      ambientBloom.addColorStop(0.35, 'rgba(6, 182, 212, 0.11)');
      ambientBloom.addColorStop(0.7, 'rgba(16, 185, 129, 0.03)');
      ambientBloom.addColorStop(1, 'rgba(9, 9, 11, 0)');

      ctx.fillStyle = ambientBloom;
      ctx.fillRect(0, 0, width, height);

      // Shared emerald -> cyan -> teal neon gradient across width
      const shimmerShift = prefersReducedMotion ? 0 : Math.sin(timeSec * 0.65) * 0.08;
      const neonGrad = ctx.createLinearGradient(0, 0, width, 0);
      neonGrad.addColorStop(0, 'rgba(16, 185, 129, 0.05)');
      neonGrad.addColorStop(Math.max(0.08, 0.22 + shimmerShift), 'rgba(16, 185, 129, 0.85)');
      neonGrad.addColorStop(0.5, 'rgba(34, 211, 238, 0.95)');
      neonGrad.addColorStop(Math.min(0.92, 0.78 - shimmerShift), 'rgba(6, 182, 212, 0.85)');
      neonGrad.addColorStop(1, 'rgba(6, 182, 212, 0.05)');

      const primaryPoints = buildPoints(timeSec, 1);

      // 2. Secondary subtle plasma echo filament (visible when ripples travel)
      const echoPoints = buildPoints(timeSec - 0.18, 0.55);
      traceSmoothPath(echoPoints);
      ctx.strokeStyle = neonGrad;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.28;
      ctx.shadowBlur = 14;
      ctx.shadowColor = 'rgba(6, 182, 212, 0.75)';
      ctx.stroke();

      // 3. Wide outer neon aura pass
      traceSmoothPath(primaryPoints);
      ctx.strokeStyle = neonGrad;
      ctx.lineWidth = 14;
      ctx.globalAlpha = 0.24;
      ctx.shadowBlur = 32;
      ctx.shadowColor = 'rgba(16, 185, 129, 0.85)';
      ctx.stroke();

      // 4. Mid vibrant emerald/cyan glow pass
      traceSmoothPath(primaryPoints);
      ctx.strokeStyle = neonGrad;
      ctx.lineWidth = 4.5;
      ctx.globalAlpha = 0.75;
      ctx.shadowBlur = 18;
      ctx.shadowColor = 'rgba(34, 211, 238, 0.9)';
      ctx.stroke();

      // 5. Crisp bright white core filament
      const coreGrad = ctx.createLinearGradient(0, 0, width, 0);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      coreGrad.addColorStop(0.18, 'rgba(236, 253, 245, 0.85)');
      coreGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.98)');
      coreGrad.addColorStop(0.82, 'rgba(236, 254, 255, 0.85)');
      coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      traceSmoothPath(primaryPoints);
      ctx.strokeStyle = coreGrad;
      ctx.lineWidth = 1.65;
      ctx.globalAlpha = 0.98;
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(167, 243, 208, 0.95)';
      ctx.stroke();

      // 6. Interactive cursor energy halo when hovering near the arc
      if (pointer.active && pointer.energy > 0.03) {
        const px = pointer.x * width;
        const py = getBaseY(pointer.x);
        const halo = ctx.createRadialGradient(px, py, 2, px, py, 85);
        halo.addColorStop(0, `rgba(167, 243, 208, ${Math.min(0.45, pointer.energy * 0.35)})`);
        halo.addColorStop(0.5, `rgba(34, 211, 238, ${Math.min(0.18, pointer.energy * 0.14)})`);
        halo.addColorStop(1, 'rgba(6, 182, 212, 0)');
        ctx.fillStyle = halo;
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(px, py, 85, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) {
        renderFrame(performance.now());
      }
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion && rafId === null) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    lastTime = performance.now();
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none block h-full w-full"
    />
  );
}
