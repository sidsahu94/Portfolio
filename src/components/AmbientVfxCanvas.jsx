import React, { useEffect, useRef } from 'react';

/*
 * Subtle ambient warm-gold dust / pigment motes VFX layer for depth.
 * Ultra-lightweight (24 motes), pointer-events: none, respects prefers-reduced-motion.
 */
export default function AmbientVfxCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let mx = 0;
    let my = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = w < 640 ? 12 : 24;
    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + (i % 4) * 0.55,
      vy: 6 + Math.random() * 14,
      vx: (Math.random() - 0.5) * 6,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.1 + Math.random() * 0.22,
      depth: 0.3 + Math.random() * 0.7,
    }));

    const onMove = (e) => {
      mx = (e.clientX / Math.max(1, w) - 0.5) * 26;
      my = (e.clientY / Math.max(1, h) - 0.5) * 18;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });

    let rafId = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (const m of motes) {
        m.y -= m.vy * dt;
        m.x += (m.vx + Math.sin(now * 0.0008 + m.phase) * 5) * dt;
        if (m.y < -12) {
          m.y = h + 12;
          m.x = Math.random() * w;
        }
        if (m.x < -12) m.x = w + 12;
        if (m.x > w + 12) m.x = -12;

        const px = m.x - mx * m.depth;
        const py = m.y - my * m.depth;
        const twinkle = 0.65 + 0.35 * Math.sin(now * 0.0018 + m.phase);

        ctx.fillStyle = `rgba(201, 162, 39, ${(m.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 12 }}
    />
  );
}
