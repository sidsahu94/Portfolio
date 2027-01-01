import React, { useEffect, useRef } from 'react';

/*
 * True choreographed "blank-to-painted" 12-brush engine inspired directly by
 * Paint_Brush_Portfolio (js/brushes.js + js/crew.js + js/main.js).
 *
 * - Starts on the portfolio's own dark canvas base (#0c0c0c)
 * - 12 3D WebGL2 brushes (1 wide hake + 2 pencils + 9 flat/round brushes) fly in,
 *   rule pencil guide lines, scrub open the real hero portrait, and wash/paint
 *   every real DOM element into existence stroke by stroke.
 * - Scroll down and the crew follows you to paint each section (#work, #about, #contact).
 * - Leaves zero stray lines once painted, and never alters any photo, color, font, or layout.
 */

const BRUSH_VS = `#version 300 es
in vec4 aA; in vec3 aB;       // t, angle, half-width, half-depth | part, slope, dome
uniform vec2 uView; uniform vec3 uPos,uAxis,uSide,uThird; uniform vec2 uBend,uShift;
uniform float uLen,uSize,uFerrule,uShadow,uScale;
out vec3 vN; out vec2 vT; flat out int vPart; out float vAng;
void main(){
  float t=aA.x, ca=cos(aA.y), sa=sin(aA.y); int part=int(aB.x+.5);
  float along = t*uLen;
  vec3 p = uAxis*along + uSide*(ca*aA.z*uSize) + uThird*(sa*aA.w*uSize);
  float bl=uFerrule*uLen, k=clamp(1.-along/bl,0.,1.);
  p.xy += uBend*(1.-k*k);
  p.z = max(p.z, 0.);
  p*=uScale; p += uPos;
  vN = normalize(uSide*ca*aA.w + uThird*sa*aA.z - uAxis*aB.y*.6);
  vT = vec2(t, clamp(along/bl,0.,1.)); vPart=part; vAng=aA.y;
  vec2 q = p.xy;
  if(uShadow>0.){ q += vec2(.55,.62)*p.z*.5 + uShift*(1.2+p.z*.08); }
  gl_Position = vec4(q.x/uView.x*2.-1., 1.-q.y/uView.y*2., uShadow>0.?0.:-p.z/2400., 1.);
}`;

const BRUSH_FS = `#version 300 es
precision highp float;
in vec3 vN; in vec2 vT; flat in int vPart; in float vAng; out vec4 o;
uniform vec3 uPaint,uHandle,uTip,uHair; uniform float uShadow,uLoad,uAlpha;
float h1(float x){ return fract(sin(x*91.7)*43758.5); }
float n1(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(h1(i),h1(i+1.),f); }
void main(){
  if(uShadow>0.){ o=vec4(vec3(.03,.03,.10)*uShadow,uShadow)*uAlpha; return; }
  vec3 n=normalize(vN), L=normalize(vec3(-.45,-.62,.72)), H=normalize(L+vec3(0,0,1));
  float d=max(dot(n,L),0.), s=max(dot(n,H),0.), rim=pow(1.-max(n.z,0.),2.5); vec3 c;
  if(vPart==0){
    float st=n1(vAng*14.)*.6+n1(vAng*37.+vT.x*8.)*.4;
    float lv=uLoad+.16*(n1(vAng*9.+3.)-.5);
    float m=smoothstep(lv+.05,lv-.05,vT.y);
    vec3 hair=uHair*(.62+.6*st)*(.45+.75*d);
    vec3 pt=uPaint*(.34+.85*d)*(.82+.32*st)+pow(s,38.)*.75+pow(s,8.)*.10;
    c=mix(hair*mix(1.,.72,smoothstep(.8,1.,vT.y)),pt,m);
  } else if(vPart==1){
    float r=n.x*.55+n.y*.75;
    float e=.42+.40*sin(r*5.2+1.1)+.35*smoothstep(.55,.75,-r)-.25*smoothstep(.35,.8,r);
    float ring=smoothstep(.0,.5,abs(fract(vT.x*46.)-.5));
    c=vec3(.93,.92,.90)*clamp(e,.12,1.15)*(.82+.18*ring)+pow(s,60.)*.8;
  } else {
    vec3 b=vPart==2?uHandle:(vPart==3?uTip:(vPart==4?vec3(.86,.68,.46):vec3(.12,.12,.14)));
    c=b*(.30+.80*d)+pow(s,70.)*.85+pow(s,10.)*.10+rim*vec3(.55,.62,.75)*.22;
  }
  o=vec4(c,1.)*uAlpha;
}`;

/* Exact 3D brush profiles from Paint_Brush_Portfolio */
const FLAT = [
  [0, .40, .015, 0], [.02, .47, .05, 0], [.08, .52, .10, 0], [.16, .52, .135, 0], [.225, .49, .13, 0],
  [.225, .505, .145, 1], [.25, .50, .15, 1], [.31, .36, .17, 1], [.36, .20, .185, 1],
  [.36, .17, .17, 2], [.42, .185, .185, 2], [.50, .165, .165, 2], [.66, .115, .115, 2], [.84, .085, .085, 2], [.90, .082, .082, 2],
  [.90, .084, .084, 3], [.97, .078, .078, 3], [.992, .05, .05, 3], [1, 0, 0, 3],
];
const ROUND = [
  [0, .0, .0, 0], [.02, .16, .13, 0], [.07, .33, .28, 0], [.13, .43, .39, 0], [.19, .41, .39, 0], [.225, .36, .35, 0],
  [.225, .375, .375, 1], [.26, .365, .365, 1], [.37, .29, .29, 1],
  [.37, .26, .26, 2], [.45, .31, .31, 2], [.54, .27, .27, 2], [.70, .17, .17, 2], [.88, .11, .11, 2],
  [.88, .115, .115, 3], [.96, .10, .10, 3], [.99, .06, .06, 3], [1, 0, 0, 3],
];
const WIDE = [
  [0, .47, .012, 0], [.03, .50, .035, 0], [.12, .515, .062, 0], [.24, .505, .07, 0], [.30, .495, .07, 0],
  [.30, .51, .082, 1], [.34, .51, .085, 1], [.41, .505, .085, 1],
  [.41, .49, .072, 2], [.47, .47, .075, 2], [.53, .32, .078, 2], [.59, .13, .078, 2], [.70, .095, .075, 2], [.86, .115, .075, 2],
  [.86, .118, .078, 3], [.96, .115, .072, 3], [.99, .08, .05, 3], [1, 0, 0, 3],
];
const PENCIL = [
  [0, 0, 0, 5], [.03, .16, .16, 5], [.03, .16, .16, 4], [.105, .5, .5, 4], [.105, .5, .5, 2], [.90, .5, .5, 2],
  [.90, .52, .52, 1], [.95, .52, .52, 1], [.95, .48, .48, 3], [.99, .44, .44, 3], [1, 0, 0, 3],
];
const KIND = { flat: [FLAT, .225, 28], round: [ROUND, .225, 24], wide: [WIDE, .30, 28], pencil: [PENCIL, .03, 6] };

const HANDLES = [
  ['#B3201A', '#17161A'],
  ['#17161A', '#FFC20E'],
  ['#0B6B50', '#F4F2EA'],
  ['#D9A05B', '#B3201A'],
  ['#1C2FA8', '#FFC20E'],
  ['#E9E4D6', '#17161A'],
  ['#7A2A16', '#E5B24A'],
  ['#E8A300', '#17161A'],
];

const TOTAL_BRUSHES = 12;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
const hexToRgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

function washElement(el, f) {
  if (!el) return;
  if (f >= 1) {
    el.classList.remove('paint-unpainted', 'paint-unpainted-hidden');
    el.style.removeProperty('--paint-w');
    el.dataset.paintDone = 'true';
  } else {
    el.classList.remove('paint-unpainted-hidden');
    el.classList.add('paint-unpainted');
    el.style.setProperty('--paint-w', (f * 118).toFixed(1));
  }
}

export default function PaintBrushesOverlay({
  paused = false,
  speed = 1,
  replayKey = 0,
  onProgress,
  onActivity,
}) {
  const coverCanvasRef = useRef(null);
  const glCanvasRef = useRef(null);
  const pausedRef = useRef(paused);
  const speedRef = useRef(speed);
  const onProgressRef = useRef(onProgress);
  const onActivityRef = useRef(onActivity);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);
  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);
  useEffect(() => {
    onActivityRef.current = onActivity;
  }, [onActivity]);

  useEffect(() => {
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const coverCanvas = coverCanvasRef.current;
    const glCanvas = glCanvasRef.current;
    if (!coverCanvas || !glCanvas) return undefined;

    const coverCtx = coverCanvas.getContext('2d');
    const gl = glCanvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
    });
    if (!coverCtx || !gl) return undefined;

    let prog = null;
    let U = {};
    const mesh = {};
    let lost = false;

    const buildProgram = () => {
      prog = gl.createProgram();
      for (const [type, src] of [
        [gl.VERTEX_SHADER, BRUSH_VS],
        [gl.FRAGMENT_SHADER, BRUSH_FS],
      ]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
          throw new Error(gl.getShaderInfoLog(shader) || 'Brush shader compile failed');
        }
        gl.attachShader(prog, shader);
      }
      gl.bindAttribLocation(prog, 0, 'aA');
      gl.bindAttribLocation(prog, 1, 'aB');
      gl.linkProgram(prog);

      U = {};
      const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS) || 0;
      for (let i = 0; i < count; i++) {
        const name = gl.getActiveUniform(prog, i).name;
        U[name] = gl.getUniformLocation(prog, name);
      }

      for (const key in KIND) {
        const [pf, fer, seg] = KIND[key];
        const v = [];
        for (let i = 0; i < pf.length - 1; i++) {
          const a = pf[i];
          const b = pf[i + 1];
          if (a[3] !== b[3] || (a[0] === b[0] && a[1] === b[1])) continue;
          const sl = ((b[1] - a[1]) / Math.max(0.004, b[0] - a[0])) * 0.12;
          for (let s = 0; s < seg; s++) {
            const p = (s / seg) * Math.PI * 2;
            const q = ((s + 1) / seg) * Math.PI * 2;
            const push = (r, g) => v.push(r[0], g, r[1], r[2], a[3], sl, 0);
            push(a, p);
            push(b, p);
            push(a, q);
            push(a, q);
            push(b, p);
            push(b, q);
          }
        }
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
        mesh[key] = { buf, n: v.length / 7, fer };
      }
    };

    try {
      buildProgram();
    } catch (err) {
      console.error('PaintBrushesOverlay init error:', err);
      return undefined;
    }

    let w = document.documentElement.clientWidth || window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let heroCoverDone = false;
    let heroCoverFaded = false;

    const fillCanvasBase = () => {
      coverCtx.save();
      coverCtx.globalCompositeOperation = 'source-over';
      coverCtx.fillStyle = '#F3F0E8';
      coverCtx.fillRect(0, 0, w, h);

      // Subtle warm-paper weave grain on the blank Atelier canvas before painting begins
      coverCtx.strokeStyle = 'rgba(23, 24, 23, 0.04)';
      coverCtx.lineWidth = 1;
      for (let x = 0; x < w; x += 18) {
        coverCtx.beginPath();
        coverCtx.moveTo(x, 0);
        coverCtx.lineTo(x, h);
        coverCtx.stroke();
      }
      for (let y = 0; y < h; y += 18) {
        coverCtx.beginPath();
        coverCtx.moveTo(0, y);
        coverCtx.lineTo(w, y);
        coverCtx.stroke();
      }
      coverCtx.restore();
    };

    const resize = () => {
      w = document.documentElement.clientWidth || window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      glCanvas.width = Math.round(w * dpr);
      glCanvas.height = Math.round(h * dpr);
      glCanvas.style.width = `${w}px`;
      glCanvas.style.height = `${h}px`;

      if (!heroCoverDone) {
        coverCanvas.width = Math.round(w * dpr);
        coverCanvas.height = Math.round(h * dpr);
        coverCanvas.style.width = `${w}px`;
        coverCanvas.style.height = `${h}px`;
        coverCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fillCanvasBase();
      }
    };

    resize();

    const onContextLost = (e) => {
      e.preventDefault();
      lost = true;
    };
    const onContextRestored = () => {
      lost = false;
      buildProgram();
    };
    glCanvas.addEventListener('webglcontextlost', onContextLost);
    glCanvas.addEventListener('webglcontextrestored', onContextRestored);

    // ------------------------------------------------------------------
    // Build the choreographed task list from the REAL portfolio elements
    // ------------------------------------------------------------------
    const tasks = [];
    const registeredEls = new Set();

    const addTask = (task) => {
      tasks.push(
        Object.assign(
          {
            kind: 'brush',
            needs: [],
            order: 1,
            done: false,
            busy: false,
            top: 0,
            bottom: 0,
            x: w * 0.5,
            dur: 0.7,
            paint: '#c9a227',
            size: 28,
            onStart: null,
            onProgress: null,
            onDone: null,
            getPos: () => [w * 0.5, h * 0.5],
          },
          task
        )
      );
      return tasks[tasks.length - 1];
    };

    const pageRect = (el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left + window.scrollX,
        y: r.top + window.scrollY,
        w: Math.max(20, r.width),
        h: Math.max(16, r.height),
      };
    };

    // Hide real elements initially until their brush paints them into view
    const markUnpainted = (el) => {
      if (!el || registeredEls.has(el)) return false;
      registeredEls.add(el);
      el.classList.add('paint-unpainted', 'paint-unpainted-hidden');
      el.style.setProperty('--paint-w', '0');
      return true;
    };

    // Bristle-reveal eraser on the hero cover canvas (reveals the REAL 360° portrait underneath!)
    const carveCover = (x0, y0, x1, y1, brushWidth, softEdge = false) => {
      if (heroCoverDone) return;
      const dist = Math.hypot(x1 - x0, y1 - y0);
      if (dist > 300) return;

      coverCtx.save();
      coverCtx.globalCompositeOperation = 'destination-out';
      coverCtx.lineCap = 'round';
      coverCtx.lineJoin = 'round';
      coverCtx.strokeStyle = softEdge ? 'rgba(0,0,0,0.88)' : 'rgba(0,0,0,1)';
      coverCtx.lineWidth = brushWidth;
      coverCtx.beginPath();
      coverCtx.moveTo(x0, y0);
      coverCtx.lineTo(x1, y1);
      coverCtx.stroke();

      // Ragged bristle fringes along the carved opening
      const steps = Math.max(1, Math.round(brushWidth / 14));
      for (let i = 0; i < steps; i++) {
        const off = ((i / Math.max(1, steps - 1)) - 0.5) * brushWidth * 1.12;
        const nx = dist > 0.1 ? -(y1 - y0) / dist : 0;
        const ny = dist > 0.1 ? (x1 - x0) / dist : 1;
        coverCtx.lineWidth = Math.max(4, brushWidth * 0.22);
        coverCtx.beginPath();
        coverCtx.moveTo(x0 + nx * off, y0 + ny * off);
        coverCtx.lineTo(x1 + nx * off, y1 + ny * off);
        coverCtx.stroke();
      }
      coverCtx.restore();
    };

    // Subtle graphite guide line on the hero cover canvas before brushes paint headings/portrait
    const drawPencilGuide = (x0, y0, x1, y1) => {
      if (heroCoverDone) return;
      coverCtx.save();
      coverCtx.globalCompositeOperation = 'source-over';
      coverCtx.strokeStyle = 'rgba(237, 233, 223, 0.22)';
      coverCtx.lineWidth = 1.4;
      coverCtx.beginPath();
      coverCtx.moveTo(x0, y0);
      coverCtx.lineTo(x1, y1);
      coverCtx.stroke();
      coverCtx.restore();
    };

    // Helper: create a smooth wash-reveal task for any real DOM element
    const washTask = (el, o = {}) => {
      if (!markUnpainted(el)) return null;
      const b = pageRect(el);
      const paint = o.paint || '#c9a227';
      const dur = o.dur ?? clamp(b.w / 620, 0.42, 1.05);
      const waveFreq = o.waveFreq ?? 14;
      const isHeading = el.tagName === 'H1' || el.tagName === 'H2';

      let prevNeeds = o.needs || [];
      if (isHeading && o.withGuide) {
        const guide = addTask({
          kind: 'pencil',
          order: (o.order ?? 1) - 0.5,
          top: b.y,
          bottom: b.y + b.h,
          x: b.x,
          dur: 0.42,
          paint: '#ede9df',
          size: 10,
          needs: prevNeeds,
          getPos: (f) => {
            const x = f < 0.5 ? b.x - 20 + (b.w + 40) * (f * 2) : b.x + b.w + 20 - (b.w + 40) * ((f - 0.5) * 2);
            const y = f < 0.5 ? b.y + 4 : b.y + b.h - 4;
            return [x, y - window.scrollY];
          },
          onProgress: (f, px, py, nx, ny) => {
            if (b.y < h) drawPencilGuide(px, py, nx, ny);
          },
        });
        prevNeeds = [guide];
      }

      return addTask({
        kind: o.kind || 'brush',
        order: o.order ?? 1,
        top: b.y,
        bottom: b.y + b.h,
        x: b.x,
        dur,
        paint,
        size: o.size ?? clamp(b.h * 0.48, 22, 46),
        needs: prevNeeds,
        getPos: (f) => {
          const x = b.x + b.w * f;
          const y = b.y + b.h * (0.5 + 0.36 * Math.sin(f * waveFreq)) - window.scrollY;
          return [x, y];
        },
        onStart: () => washElement(el, 0.01),
        onProgress: (f) => washElement(el, f),
        onDone: () => washElement(el, 1),
      });
    };

    // ------------------------------------------------------------------
    // STAGE 1: Hero Cover (Wide hake sweeps + Portrait pencil & paint!)
    // ------------------------------------------------------------------
    const portraitX0 = w < 768 ? 0 : w * 0.42;
    const portraitW = w - portraitX0;
    const portraitY0 = w < 768 ? 0 : h * 0.08;
    const portraitH = w < 768 ? h * 0.55 : h * 0.88;

    // 1a. Pencils sketch guide lines across the portrait first
    const portraitSketch = [0, 1].map((idx) =>
      addTask({
        kind: 'pencil',
        order: 0,
        top: 0,
        bottom: h * 0.6,
        x: portraitX0 + portraitW * 0.5,
        dur: 0.72,
        paint: '#ede9df',
        size: 10,
        getPos: (f) => {
          const y = portraitY0 + portraitH * (0.25 + idx * 0.35) + Math.sin(f * 10 + idx) * 26;
          const x = idx === 0
            ? portraitX0 + portraitW * (0.08 + 0.84 * f)
            : portraitX0 + portraitW * (0.92 - 0.84 * f);
          return [x, y];
        },
        onProgress: (f, px, py, nx, ny) => drawPencilGuide(px, py, nx, ny),
      })
    );

    // 1b. Wide hake brush sweeps horizontally to paint open the hero backdrop (fast & crisp)
    const heroSweepRows = w < 768 ? 5 : 4;
    const sweepTasks = [];
    let prevSweep = [];
    for (let i = 0; i < heroSweepRows; i++) {
      const yBase = ((i + 0.5) / heroSweepRows) * h;
      const dir = i % 2 === 0 ? 1 : -1;
      const t = addTask({
        kind: 'wide',
        order: 0,
        top: 0,
        bottom: h,
        x: dir > 0 ? 0 : w,
        dur: 0.34,
        paint: i % 2 === 0 ? '#09132e' : '#0c0c0c',
        size: clamp((h / heroSweepRows) * 0.46, 52, 92),
        needs: prevSweep,
        getPos: (f) => {
          const x = dir > 0 ? -40 + (w + 80) * f : w + 40 - (w + 80) * f;
          const y = yBase + Math.sin(f * Math.PI * 2 + i) * 14;
          return [x, y];
        },
        onProgress: (f, px, py, nx, ny) => carveCover(px, py, nx, ny, (h / heroSweepRows) * 1.48, true),
      });
      sweepTasks.push(t);
      prevSweep = [t];
    }

    // 1c. Multiple brushes scrub diagonally across Sidhanta's real portrait to paint it in!
    const portraitPaints = [];
    const strips = 6;
    for (let i = 0; i < strips; i++) {
      const sy = portraitY0 + (i / strips) * portraitH;
      const sh = portraitH / strips;
      const dir = i % 2 === 0 ? 1 : -1;
      const t = addTask({
        kind: 'brush',
        order: 0.4,
        top: sy,
        bottom: sy + sh,
        x: portraitX0 + portraitW * 0.5,
        dur: 0.52,
        paint: i % 2 === 0 ? '#c9a227' : '#ede9df',
        size: clamp(sh * 0.55, 22, 42),
        needs: portraitSketch,
        getPos: (f) => {
          const x = dir > 0
            ? portraitX0 + portraitW * (0.04 + 0.92 * f)
            : portraitX0 + portraitW * (0.96 - 0.92 * f);
          const y = sy + sh * 0.5 + Math.sin(f * 12 + i) * (sh * 0.28);
          return [x, y];
        },
        onProgress: (f, px, py, nx, ny) => carveCover(px, py, nx, ny, sh * 1.55, false),
      });
      portraitPaints.push(t);
    }

    const dismissCover = (instant = false) => {
      if (heroCoverDone) return;
      heroCoverDone = true;
      if (instant) {
        heroCoverFaded = true;
        coverCanvas.style.opacity = '0';
        coverCanvas.style.display = 'none';
        return;
      }
      coverCanvas.style.transition = 'opacity 0.35s ease-out';
      coverCanvas.style.opacity = '0';
      setTimeout(() => {
        heroCoverFaded = true;
        coverCanvas.style.display = 'none';
      }, 380);
    };

    // Finalize cover cleanly once portrait & backdrop sweeps complete
    addTask({
      kind: 'brush',
      order: 0.85,
      top: 0,
      bottom: h,
      x: w * 0.5,
      dur: 0.04,
      needs: [...sweepTasks, ...portraitPaints],
      onDone: dismissCover,
    });

    // ------------------------------------------------------------------
    // STAGE 2: Hero real DOM elements (nav, heading, bio, buttons, tags)
    // ------------------------------------------------------------------
    const headerEl = document.querySelector('header nav');
    if (headerEl) {
      washTask(headerEl, { order: 0.6, paint: '#09132e', dur: 0.65, size: 32, waveFreq: 8 });
    }

    const heroSection = document.querySelector('main section');
    if (heroSection) {
      const h1 = heroSection.querySelector('h1');
      if (h1) {
        washTask(h1, { order: 0.65, paint: '#c9a227', dur: 0.85, size: 40, withGuide: true, needs: [portraitSketch[0]] });
      }
      const eyebrow = h1?.previousElementSibling;
      if (eyebrow) {
        washTask(eyebrow, { order: 0.7, paint: '#ede9df', dur: 0.45, size: 22 });
      }
      const bio = heroSection.querySelector('p');
      if (bio) {
        washTask(bio, { order: 0.8, paint: '#09132e', dur: 0.65, size: 30, waveFreq: 16 });
      }
      const actionRow = heroSection.querySelector('button')?.parentElement?.parentElement;
      if (actionRow) {
        washTask(actionRow, { order: 0.9, paint: '#ede9df', dur: 0.58, size: 28, waveFreq: 10 });
      }
      const tags = heroSection.querySelectorAll('span.font-mono');
      tags.forEach((tag, i) => {
        if (i === 0) washTask(tag.parentElement, { order: 1.0, paint: '#18347a', dur: 0.5, size: 24, waveFreq: 8 });
      });
      const hint = heroSection.querySelector('.lg\\:flex');
      if (hint) {
        washTask(hint, { order: 1.1, paint: '#09132e', dur: 0.5, size: 24, waveFreq: 6 });
      }
    }

    // ------------------------------------------------------------------
    // STAGE 3: Scroll-triggered sections (#work, #about, #contact)
    // ------------------------------------------------------------------
    const sectionIds = ['work', 'about', 'contact'];
    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      const headingBlock = sec.querySelector('h2')?.parentElement;
      const h2 = sec.querySelector('h2');
      let hTask = null;
      if (h2) {
        hTask = washTask(h2, { order: 1, paint: '#c9a227', dur: 0.78, size: 38, withGuide: true });
      }
      if (headingBlock) {
        const sub = headingBlock.querySelector('p');
        if (sub) washTask(sub, { order: 1.1, paint: '#ede9df', dur: 0.55, size: 24, needs: hTask ? [hTask] : [] });
      }

      const cards = sec.querySelectorAll('article, .surface-card');
      cards.forEach((card, i) => {
        washTask(card, {
          order: 1.05 + i * 0.04,
          paint: i % 2 === 0 ? '#09132e' : '#18347a',
          dur: 0.72,
          size: 38,
          waveFreq: 16,
        });
      });

      const footer = sec.querySelector('footer');
      if (footer) {
        washTask(footer, { order: 1.5, paint: '#c9a227', dur: 0.65, size: 26, waveFreq: 8 });
      }
    });

    // ------------------------------------------------------------------
    // Exact 12-brush crew (1 wide hake + 2 pencils + 9 flat/round brushes)
    // ------------------------------------------------------------------
    const viewScale = clamp(w / 1200, 0.52, 1);
    const agents = Array.from({ length: TOTAL_BRUSHES }, (_, i) => {
      const want = i === 0 ? 'wide' : i <= 2 ? 'pencil' : 'brush';
      const kind = want === 'brush' ? (i % 3 === 1 ? 'round' : 'flat') : want;
      const hPair = HANDLES[(i * 5 + 1) % HANDLES.length];
      const f = (i * 0.618 + 0.2) % 1;
      const side = want === 'wide' ? 0 : i % 4;
      const hx = side === 0 ? -360 : side === 1 ? w + 180 : w * f;
      const hy = side === 2 ? -180 : side === 3 ? h + 320 : h * (0.2 + f * 0.65);

      return {
        i,
        want,
        kind,
        handle: want === 'pencil' ? '#FFC20E' : want === 'wide' ? '#D9A668' : hPair[0],
        tip: want === 'pencil' ? '#E98E9C' : want === 'wide' ? '#B3201A' : hPair[1],
        hair: want === 'wide' ? '#E6D3AE' : ['#C08F55', '#8A5A30', '#E0C48E'][i % 3],
        paint: want === 'pencil' ? '#ede9df' : i % 2 === 0 ? '#c9a227' : '#18347a',
        load: 0.75,
        size: (want === 'pencil' ? 10 : want === 'wide' ? 76 : 26) * viewScale,
        targetSize: (want === 'pencil' ? 10 : want === 'wide' ? 76 : 26) * viewScale,
        len: (want === 'pencil' ? 185 : 220) * clamp(viewScale + 0.15, 0.58, 1),
        az: -0.9 + ((i % 5) - 2) * 0.09,
        az0: -0.9 + ((i % 5) - 2) * 0.09,
        tilt: 0.65,
        roll: 0.4,
        hx,
        hy,
        x: hx,
        y: hy,
        prevX: hx,
        prevY: hy,
        z: 55,
        bx: 0,
        by: 0,
        vx: 0,
        vy: 0,
        state: 'idle',
        wait: 0.02,
        t: 0,
        flyDur: 0.35,
        arc: 60,
        bulge: 24,
        from: { x: hx, y: hy, z: 55 },
        to: { x: w * 0.5, y: h * 0.5 },
        task: null,
        alpha: 1,
      };
    });

    const completeTask = (t) => {
      if (t.done) return;
      t.done = true;
      t.busy = false;
      if (t.onDone) t.onDone();
    };

    const instantTask = (t) => {
      if (t.done) return;
      t.needs.forEach(instantTask);
      if (t.onProgress) {
        const [x0, y0] = t.getPos(0);
        const [x1, y1] = t.getPos(1);
        t.onProgress(1, x0, y0, x1, y1);
      }
      completeTask(t);
    };

    const takeTask = (a, t) => {
      a.task = t;
      t.busy = true;
      const [tx, ty] = t.getPos(0);
      const d = Math.hypot(tx - a.x, ty - a.y);
      a.from = { x: a.x, y: a.y, z: a.z };
      a.to = { x: tx, y: ty };
      a.targetSize = (t.size || 28) * viewScale;
      a.paint = t.paint || a.paint;
      a.t = 0;
      a.flyDur = clamp(d / 1600, 0.18, 0.5);
      a.arc = clamp(d * 0.25, 22, 85);
      a.bulge = (a.i % 2 ? 1 : -1) * clamp(d * 0.1, 10, 48);
      a.load = 0.78;
      a.state = 'fly';
    };

    const drawBrushes = (list) => {
      if (lost || !prog) return;
      gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (!list.length) return;

      gl.useProgram(prog);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enableVertexAttribArray(0);
      gl.enableVertexAttribArray(1);
      gl.uniform2f(U.uView, w, h);

      const bindBrush = (b) => {
        const m = mesh[b.kind];
        gl.bindBuffer(gl.ARRAY_BUFFER, m.buf);
        gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 28, 0);
        gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 16);
        const ct = Math.cos(b.tilt);
        const ax = [Math.cos(b.az) * ct, Math.sin(b.az) * ct, Math.sin(b.tilt)];
        const pr = [-Math.sin(b.roll), Math.cos(b.roll), 0];
        const dt = pr[0] * ax[0] + pr[1] * ax[1];
        const side = unit([pr[0] - ax[0] * dt, pr[1] - ax[1] * dt, -ax[2] * dt]);
        gl.uniform3f(U.uPos, b.x, b.y, b.z);
        gl.uniform3fv(U.uAxis, ax);
        gl.uniform3fv(U.uSide, side);
        gl.uniform3fv(U.uThird, cross(ax, side));
        gl.uniform2f(U.uBend, b.bx || 0, b.by || 0);
        gl.uniform1f(U.uLen, b.len);
        gl.uniform1f(U.uSize, b.size);
        gl.uniform1f(U.uFerrule, m.fer);
        gl.uniform1f(U.uScale, 1 + b.z / 1500);
        gl.uniform1f(U.uAlpha, b.alpha ?? 1);
        return m.n;
      };

      const soft = 10;
      gl.disable(gl.DEPTH_TEST);
      gl.uniform1f(U.uShadow, 0.34 / soft);
      for (const b of list) {
        const n = bindBrush(b);
        for (let j = 0; j < soft; j++) {
          const ang = j * 2.4;
          const r = Math.sqrt((j + 0.5) / soft);
          gl.uniform2f(U.uShift, Math.cos(ang) * r, Math.sin(ang) * r);
          gl.drawArrays(gl.TRIANGLES, 0, n);
        }
      }

      gl.uniform1f(U.uShadow, 0);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      for (const b of list) {
        gl.clear(gl.DEPTH_BUFFER_BIT);
        const n = bindBrush(b);
        gl.uniform3fv(U.uPaint, hexToRgb(b.paint));
        gl.uniform3fv(U.uHandle, hexToRgb(b.handle));
        gl.uniform3fv(U.uTip, hexToRgb(b.tip));
        gl.uniform3fv(U.uHair, hexToRgb(b.hair));
        gl.uniform1f(U.uLoad, b.load ?? 0.62);
        gl.drawArrays(gl.TRIANGLES, 0, n);
      }
    };

    let rafId = 0;
    let lastTime = performance.now();
    let lastDoneCount = -1;
    let lastProgressPush = 0;
    let smoothActivity = 0;

    // Ensure cover canvas is visible on replay
    coverCanvas.style.display = 'block';
    coverCanvas.style.opacity = '1';
    coverCanvas.style.transition = 'none';

    const frame = (now) => {
      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (pausedRef.current) {
        if (onActivityRef.current) onActivityRef.current(0, now / 1000);
        rafId = requestAnimationFrame(frame);
        return;
      }

      const dt = rawDt * (speedRef.current || 1);
      const top = window.scrollY;
      const vh = window.innerHeight;
      const atEnd = top + vh >= document.documentElement.scrollHeight - 10;

      // Never let the hero cover canvas obscure scrolled-down sections
      if (top > vh * 0.15 && !heroCoverDone) {
        dismissCover(true);
      }

      // Dispatch ready tasks that are inside the viewport (or already scrolled past!)
      const open = [];
      for (const t of tasks) {
        if (t.done) continue;
        if (t.bottom < top - 100 && !t.busy) {
          instantTask(t);
          continue;
        }
        if (t.top > top + vh * 0.98) continue;
        if (t.busy) continue;
        if (!t.needs.every((n) => n.done)) continue;
        open.push(t);
      }
      open.sort((a, b) => a.order - b.order || a.top - b.top);

      const free = agents.filter((a) => a.state === 'idle' && a.wait <= 0);
      for (const t of open) {
        let best = null;
        let bd = 1e9;
        for (const a of free) {
          if (a.want !== t.kind || a.task) continue;
          const d = Math.hypot(a.x - t.x, a.y - (t.top - top));
          if (d < bd) {
            bd = d;
            best = a;
          }
        }
        if (best) takeTask(best, t);
      }

      // Step every brush
      let activePress = 0;
      for (const a of agents) {
        const px = a.x;
        const py = a.y;
        let press = 0;

        if (a.state === 'fly' && a.task) {
          a.t += dt / a.flyDur;
          const t = clamp(a.t, 0, 1);
          const e = ease(t);
          const [tx, ty] = a.task.getPos(0);
          const dx = tx - a.from.x;
          const dy = ty - a.from.y;
          const d = Math.hypot(dx, dy) || 1;
          const k = Math.sin(e * Math.PI) * a.bulge;
          a.x = a.from.x + dx * e - (dy / d) * k;
          a.y = a.from.y + dy * e + (dx / d) * k;
          a.z = a.from.z * (1 - e) + Math.sin(e * Math.PI) * a.arc;
          a.size += (a.targetSize - a.size) * Math.min(1, e * 1.4);
          if (t >= 1) {
            a.state = 'work';
            a.t = 0;
            a.z = 0;
            a.prevX = a.x;
            a.prevY = a.y;
            if (a.task.onStart) a.task.onStart();
          }
        } else if (a.state === 'work' && a.task) {
          press = 1;
          activePress += a.want === 'wide' ? 2.5 : 1;
          a.t += dt / a.task.dur;
          const f = clamp(a.t, 0, 1);
          const [nx, ny] = a.task.getPos(f);
          if (a.task.onProgress) a.task.onProgress(f, a.prevX, a.prevY, nx, ny);
          a.prevX = nx;
          a.prevY = ny;
          a.x = nx;
          a.y = ny;
          a.z = 0;
          a.load = Math.max(0.3, 0.78 - f * 0.42);
          if (f >= 1) {
            const finished = a.task;
            a.task = null;
            a.state = 'idle';
            a.wait = 0.04;
            completeTask(finished);
          }
        } else {
          // Idle: drift cleanly off-screen just like Paint_Brush_Portfolio
          a.wait -= dt;
          if (a.wait < -0.2) {
            const k = 1 - Math.exp(-dt * 2.2);
            a.x += (a.hx - a.x) * k;
            a.y += (a.hy - a.y) * k;
            a.z += (65 - a.z) * k;
          } else {
            a.z += (34 - a.z) * Math.min(1, dt * 5);
          }
        }

        // Bristle bend & handle tilt physics
        const ix = 1 / Math.max(dt, 0.004);
        const k = 1 - Math.exp(-dt * 16);
        a.vx += ((a.x - px) * ix - a.vx) * k;
        a.vy += ((a.y - py) * ix - a.vy) * k;
        const v = Math.hypot(a.vx, a.vy);
        const B = a.len * 0.2 * press * clamp(v / 700, 0.15, 1);
        a.bx += ((v > 5 ? (a.vx / v) * B : 0) - a.bx) * k;
        a.by += ((v > 5 ? (a.vy / v) * B : 0) - a.by) * k;
        a.len += (
          ((a.want === 'pencil' ? 185 : a.want === 'wide' ? clamp(a.size * 2.5, 210, 420) : clamp(120 + a.size * 2.35, 160, 320)) *
            clamp(viewScale + 0.15, 0.58, 1)) -
          a.len
        ) * Math.min(1, dt * 12);
        a.az += (a.az0 + clamp(a.vx / 2600, -0.32, 0.32) - a.az) * k * 0.5;
        a.tilt += ((press ? 0.82 : 0.52) - a.tilt) * k * 0.5;
        if (v > 60 && press) {
          const r = Math.atan2(a.vy, a.vx);
          const d = (((r - a.roll) % Math.PI) + Math.PI * 1.5) % Math.PI - Math.PI / 2;
          a.roll += d * k * 0.7;
        }
      }

      const visible = agents
        .filter((a) => a.x > -420 && a.x < w + 260 && a.y > -260 && a.y < h + 420)
        .sort((a, b) => a.y - b.y);
      drawBrushes(visible);

      smoothActivity += (Math.min(1, activePress / 5) - smoothActivity) * Math.min(1, rawDt * 10);
      if (onActivityRef.current) onActivityRef.current(smoothActivity, now / 1000);

      const doneCount = tasks.reduce((acc, t) => acc + (t.done ? 1 : 0), 0);
      if (
        doneCount !== lastDoneCount &&
        (doneCount === tasks.length || now - lastProgressPush > 180)
      ) {
        lastDoneCount = doneCount;
        lastProgressPush = now;
        if (onProgressRef.current) onProgressRef.current([doneCount, tasks.length]);
      }

      rafId = requestAnimationFrame(frame);
    };

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      glCanvas.removeEventListener('webglcontextlost', onContextLost);
      glCanvas.removeEventListener('webglcontextrestored', onContextRestored);
      // Safety: ensure every element is fully visible on unmount
      registeredEls.forEach((el) => washElement(el, 1));
    };
  }, [replayKey]);

  return (
    <>
      <canvas
        ref={coverCanvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 34 }}
      />
      <canvas
        ref={glCanvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 36 }}
      />
    </>
  );
}
