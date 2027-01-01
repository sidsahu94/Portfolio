import React, { useEffect, useRef } from 'react';

/*
 * Painterly Sunset Finale inspired by Paint_Brush_Portfolio (js/sunset.js).
 * Generates strokes following the glowing sun rings and layered hills,
 * painted progressively when scrolled into view.
 */
export default function SunsetFinale({ onBackToTop }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let started = false;
    let rafId = 0;
    let strokes = [];
    let cursor = 0;

    const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const rgbStr = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
    const sm = (a, b, x) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };

    const buildPlan = (W, H) => {
      let seed = 17;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const SKY = [
        [0, '#060c1d'],
        [0.24, '#0d1c45'],
        [0.48, '#3b2458'],
        [0.68, '#8a3448'],
        [0.84, '#c97a27'],
        [1, '#e6b84c'],
      ].map(([t, c]) => [t, hexToRgb(c)]);
      const hz = H * 0.58;
      const sun = { x: W * (W < 700 ? 0.65 : 0.72), y: hz - H * 0.04, r: Math.min(W * 0.16, H * 0.17) };
      const hills = [
        { y: (x) => hz - H * 0.032 * Math.sin((x / W) * 5 + 0.4) + H * 0.01, c: ['#3f254f', '#6b3152'] },
        { y: (x) => hz + H * 0.08 + H * 0.035 * Math.sin((x / W) * 6.2 + 2.3), c: ['#16204c', '#262b63'] },
        { y: (x) => hz + H * 0.18 + H * 0.03 * Math.sin((x / W) * 4.2 + 5.0), c: ['#060c1d', '#0d1c45'] },
      ];

      const layerOf = (x, y) => {
        let k = -1;
        hills.forEach((h, i) => {
          if (y > h.y(x)) k = i;
        });
        return k;
      };

      const colorAt = (x, y) => {
        const k = layerOf(x, y);
        if (k >= 0) {
          const d = (y - hills[k].y(x)) / H;
          let c = mix(hexToRgb(hills[k].c[1]), hexToRgb(hills[k].c[0]), sm(0, 0.06, d));
          if (k === 2) c = mix(c, hexToRgb('#050812'), sm(0.03, 0.18, d));
          return mix(c, hexToRgb('#c9a227'), 0.4 * sm(0.025, 0, d) * sm(W * 0.45, 0, Math.abs(x - sun.x)));
        }
        const d = Math.hypot(x - sun.x, y - sun.y);
        if (d < sun.r) return mix(hexToRgb('#fff3c4'), hexToRgb('#d9a227'), sm(0.15, 0.95, d / sun.r));
        const t = Math.max(0, Math.min(1, y / hz + 0.015 * Math.sin(x / 85)));
        let c = SKY[SKY.length - 1][1];
        for (let i = 0; i < SKY.length - 1; i++) {
          if (t >= SKY[i][0] && t < SKY[i + 1][0]) {
            c = mix(SKY[i][1], SKY[i + 1][1], (t - SKY[i][0]) / (SKY[i + 1][0] - SKY[i][0]));
            break;
          }
        }
        return mix(c, hexToRgb('#e09b32'), 0.55 * Math.exp(-(d - sun.r) / (sun.r * 0.95)));
      };

      const angleAt = (x, y) => {
        const k = layerOf(x, y);
        if (k >= 0) {
          const f = hills[k].y;
          return Math.atan2(f(x + 8) - f(x - 8), 16);
        }
        const dx = x - sun.x;
        const dy = y - sun.y;
        const d = Math.hypot(dx, dy);
        const ring = Math.atan2(dx, -dy);
        const wave = 0.28 * Math.sin((x / W) * 7 + (y / H) * 8);
        const m = Math.exp(-Math.max(0, d - sun.r) / (sun.r * 1.4));
        return Math.atan2(Math.sin(ring) * m + Math.sin(wave) * (1 - m), Math.cos(ring) * m + Math.cos(wave) * (1 - m));
      };

      const out = [];
      const k = Math.max(0.65, Math.min(1.2, Math.sqrt(W * H) / 980));

      // Layer 1: Broad sky & hill block-in strokes
      const rowStep = 44 * k;
      for (let y = 0; y < H + rowStep; y += rowStep) {
        for (let x = -40; x < W + 40; x += 150 * k) {
          const len = (175 + rnd() * 90) * k;
          const a = 0.08 * Math.sin(x / 180 + y / 120);
          out.push({
            x,
            y: y + (rnd() - 0.5) * 14,
            dx: Math.cos(a) * len,
            dy: Math.sin(a) * len,
            w: 66 * k,
            c: colorAt(x + len * 0.5, y),
            alpha: 0.94,
          });
        }
      }

      // Layer 2: Directional brush strokes following hills & sun halo
      const gx = W < 640 ? 64 : 58;
      const gy = W < 640 ? 28 : 24;
      for (let y = 10; y < H; y += gy * k) {
        for (let x = 0; x < W; x += gx * k) {
          const px = x + (rnd() - 0.5) * gx * 0.7;
          const py = y + (rnd() - 0.5) * gy * 0.7;
          const a = angleAt(px, py);
          const len = (54 + rnd() * 42) * k;
          out.push({
            x: px - Math.cos(a) * len * 0.4,
            y: py - Math.sin(a) * len * 0.4,
            dx: Math.cos(a) * len,
            dy: Math.sin(a) * len,
            w: (16 + rnd() * 11) * k,
            c: colorAt(px, py),
            alpha: 0.88,
          });
        }
      }

      // Layer 3: Concentric golden sun strokes
      for (let r = sun.r * 0.14; r < sun.r * 1.15; r += sun.r * 0.17) {
        const n = Math.max(4, Math.round(r / 12));
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + r * 0.1;
          const px = sun.x + Math.cos(a) * r;
          const py = sun.y + Math.sin(a) * r;
          const tang = a + Math.PI / 2;
          const len = r * 0.95 + 12;
          out.push({
            x: px - Math.cos(tang) * len * 0.5,
            y: py - Math.sin(tang) * len * 0.5,
            dx: Math.cos(tang) * len,
            dy: Math.sin(tang) * len,
            w: sun.r * 0.22,
            c: colorAt(px, py),
            alpha: 0.92,
          });
        }
      }

      // Layer 4: Warm gold marigold highlights along foreground hill
      const marigolds = Math.round(W < 640 ? 48 : 88);
      for (let i = 0; i < marigolds; i++) {
        const x = rnd() * W;
        const y = hills[2].y(x) + H * (0.008 + rnd() * rnd() * 0.09);
        const s = (7 + ((y - hills[2].y(x)) / H) * 140) * k;
        out.push({
          x,
          y,
          dx: s * 0.7,
          dy: -s * 0.35,
          w: Math.max(3.5, s * 0.45),
          c: hexToRgb(['#c9a227', '#e5b93a', '#d98a2b', '#ede9df'][i % 4]),
          alpha: 0.9,
        });
      }

      return out;
    };

    const drawStroke = (s) => {
      ctx.save();
      ctx.strokeStyle = rgbStr(s.c, s.alpha);
      ctx.lineWidth = s.w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.quadraticCurveTo(s.x + s.dx * 0.5, s.y + s.dy * 0.5 - s.w * 0.08, s.x + s.dx, s.y + s.dy);
      ctx.stroke();
      ctx.restore();
    };

    const setup = () => {
      const rect = section.getBoundingClientRect();
      const W = Math.max(320, Math.round(rect.width));
      const H = Math.max(420, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#060c1d';
      ctx.fillRect(0, 0, W, H);
      strokes = buildPlan(W, H);
      cursor = 0;
    };

    setup();

    const paintLoop = () => {
      const batch = Math.max(12, Math.ceil(strokes.length / 95));
      for (let i = 0; i < batch && cursor < strokes.length; i++) {
        drawStroke(strokes[cursor++]);
      }
      if (cursor < strokes.length) {
        rafId = requestAnimationFrame(paintLoop);
      }
    };

    const startPainting = () => {
      if (started) return;
      started = true;
      if (reducedMotion) {
        strokes.forEach(drawStroke);
        cursor = strokes.length;
      } else {
        rafId = requestAnimationFrame(paintLoop);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startPainting();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(section);

    let lastWidth = Math.round(section.getBoundingClientRect().width);
    const onResize = () => {
      const nextWidth = Math.round(section.getBoundingClientRect().width);
      // Ignore mobile URL bar height jitter so the finale never flashes/redraws on scroll
      if (Math.abs(nextWidth - lastWidth) < 12) return;
      lastWidth = nextWidth;
      cancelAnimationFrame(rafId);
      setup();
      if (started) {
        strokes.forEach(drawStroke);
        cursor = strokes.length;
      }
    };
    window.addEventListener('resize', onResize);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="relative w-full">
      {/* Smooth editorial transition band from warm canvas (#F3F0E8) into the painted finale */}
      <div className="w-full h-14 bg-gradient-to-b from-[#F3F0E8] to-[#171817]" aria-hidden="true" />
      <section
        id="finale"
        ref={sectionRef}
        className="relative w-full min-h-[68svh] overflow-hidden bg-[#171817] flex flex-col justify-between px-5 sm:px-10 md:px-16 py-20"
      >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col items-start gap-3">
        <span className="text-xs font-semibold tracking-[0.28em] uppercase text-[#ede9df]/90">
          Finale
        </span>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#ede9df]">
          Thanks for <span className="font-cursive text-[#c9a227] font-bold">Visiting</span>
        </h2>
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto pt-16 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-sm sm:text-base text-[#ede9df]/90 max-w-md leading-relaxed">
            Built by Sidhanta Manoj Sahu in Mumbai. Open to full-time software engineering roles and meaningful collaborations.
          </p>
          <p className="text-xs font-mono text-[#c9a227]">sidhantas786@gmail.com</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/sidsahu94"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-[2px] bg-[#171817]/85 hover:bg-[#315C9B] border border-[#F3F0E8]/35 text-xs font-semibold text-[#F3F0E8] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/sidhanta-sahu"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-[2px] bg-[#171817]/85 hover:bg-[#315C9B] border border-[#F3F0E8]/35 text-xs font-semibold text-[#F3F0E8] transition-colors"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={onBackToTop}
            className="px-4 py-2.5 rounded-[2px] bg-[#C6A64B] hover:bg-[#D65A3B] hover:text-[#F3F0E8] text-[#171817] text-xs font-semibold transition-colors"
          >
            Back to Top
          </button>
        </div>
      </div>
    </section>
    </div>
  );
}
