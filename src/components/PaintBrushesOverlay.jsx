import React, { useEffect, useRef } from 'react';

/*
 * 3D WebGL2 brush renderer ported directly from Paint_Brush_Portfolio (js/brushes.js)
 * with 12 ongoing brushes sweeping across the existing portfolio.
 * Leaves all portfolio photos, colors, layout, and interactions completely untouched.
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

/* Exact brush profiles from Paint_Brush_Portfolio: [t, half-width, half-depth, part] */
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

/* Exact handle palettes from Paint_Brush_Portfolio */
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

/* Loaded bristle paint colors sampled strictly from this portfolio's existing palette */
const PORTFOLIO_PAINTS = [
  '#c9a227', // gold accent
  '#d9b648', // warm gold
  '#18347a', // royal blue mid
  '#0d1c45', // royal elevated
  '#355cc2', // royal highlight
  '#ede9df', // ivory text
  '#09132e', // royal surface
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

function makeStrokePath(rect, seed) {
  const pad = 8;
  const x0 = rect.x - pad;
  const y0 = rect.y - pad;
  const w = Math.max(60, rect.w + pad * 2);
  const h = Math.max(28, rect.h + pad * 2);
  const mode = seed % 3;
  const pts = [];

  if (mode === 0) {
    // Sweeping horizontal zig-zag strokes across element
    const rows = clamp(Math.round(h / 55), 2, 4);
    for (let i = 0; i < rows; i++) {
      const y = y0 + ((i + 0.5) / rows) * h;
      const dir = i % 2 === 0 ? 1 : -1;
      const a = dir > 0 ? x0 : x0 + w;
      const b = dir > 0 ? x0 + w : x0;
      const midY = y + Math.sin(seed + i * 1.9) * Math.min(14, h * 0.12);
      pts.push([a, y], [a + (b - a) * 0.5, midY], [b, y + (i % 2 ? 4 : -4)]);
    }
  } else if (mode === 1) {
    // Diagonal painterly strokes
    const cols = clamp(Math.round(w / 95), 2, 4);
    for (let i = 0; i < cols; i++) {
      const fx = i / Math.max(1, cols - 1);
      const bx = x0 + fx * w * 0.85;
      const by = y0 + (i % 2 ? h : 0);
      const ex = bx + Math.min(w * 0.4, 140);
      const ey = y0 + (i % 2 ? 0 : h);
      pts.push([bx, by], [(bx + ex) * 0.5 + 12, (by + ey) * 0.5], [ex, ey]);
    }
  } else {
    // Loose figure-eight / spiral accent sweep
    const cx = x0 + w * 0.5;
    const cy = y0 + h * 0.5;
    const rx = Math.min(w * 0.48, 260);
    const ry = Math.min(h * 0.45, 110);
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2 + seed;
      pts.push([cx + Math.cos(t) * rx, cy + Math.sin(t * 2) * ry * 0.7]);
    }
  }

  return pts;
}

function samplePolyline(pts, f) {
  const n = pts.length - 1;
  if (n <= 0) return pts[0] || [0, 0];
  const scaled = clamp(f, 0, 1) * n;
  const i = Math.min(n - 1, Math.floor(scaled));
  const t = scaled - i;
  const a = pts[i];
  const b = pts[i + 1];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

export default function PaintBrushesOverlay() {
  const glCanvasRef = useRef(null);
  const trailCanvasRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const glCanvas = glCanvasRef.current;
    const trailCanvas = trailCanvasRef.current;
    if (!glCanvas || !trailCanvas) return undefined;

    const gl = glCanvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
    });
    const ctx = trailCanvas.getContext('2d');
    if (!gl || !ctx) return undefined;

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

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = document.documentElement.clientWidth || window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      glCanvas.width = Math.round(w * dpr);
      glCanvas.height = Math.round(h * dpr);
      glCanvas.style.width = `${w}px`;
      glCanvas.style.height = `${h}px`;

      trailCanvas.width = Math.round(w * dpr);
      trailCanvas.height = Math.round(h * dpr);
      trailCanvas.style.width = `${w}px`;
      trailCanvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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
    window.addEventListener('resize', resize);

    // Collect real visible portfolio element rects so the 12 brushes paint the actual portfolio
    const collectTargets = () => {
      const selectors = 'h1, h2, h3, article, .surface-card, footer, section button, main section';
      const nodes = document.querySelectorAll(selectors);
      const list = [];
      nodes.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width < 36 || r.height < 20) return;
        if (r.bottom < -40 || r.top > h + 40) return;
        if (r.right < 0 || r.left > w) return;
        // Clamp huge hero section to visible window box
        const x = Math.max(0, r.left);
        const y = Math.max(0, r.top);
        const rw = Math.min(w, r.right) - x;
        const rh = Math.min(h, r.bottom) - y;
        if (rw < 30 || rh < 16) return;
        list.push({
          x,
          y,
          w: rw,
          h: rh,
          cx: x + rw * 0.5,
          cy: y + rh * 0.5,
          priority: el.tagName === 'H1' || el.tagName === 'H2' ? 0 : el.tagName === 'ARTICLE' ? 1 : 2,
        });
      });

      if (!list.length) {
        // Fallback regions spanning viewport
        for (let i = 0; i < 6; i++) {
          const rw = w * 0.38;
          const rh = h * 0.28;
          const x = (i % 2) * (w * 0.48) + w * 0.06;
          const y = Math.floor(i / 2) * (h * 0.3) + h * 0.06;
          list.push({ x, y, w: rw, h: rh, cx: x + rw * 0.5, cy: y + rh * 0.5, priority: 2 });
        }
      }
      return list;
    };

    // Build exact 12 brushes crew: 1 wide hake + 2 pencils + 9 flat/round brushes
    const scaleForView = () => clamp(w / 1150, 0.48, 1);
    const viewScale = scaleForView();

    const agents = Array.from({ length: TOTAL_BRUSHES }, (_, i) => {
      const want = i === 0 ? 'wide' : i <= 2 ? 'pencil' : 'brush';
      const kind = want === 'brush' ? (i % 3 === 1 ? 'round' : 'flat') : want;
      const hPair = HANDLES[(i * 5 + 1) % HANDLES.length];
      const rawSize = want === 'pencil' ? 10 : want === 'wide' ? 78 : 22 + (i % 3) * 6;
      const baseSize = rawSize * viewScale;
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
        paint: want === 'pencil' ? '#ede9df' : PORTFOLIO_PAINTS[i % PORTFOLIO_PAINTS.length],
        load: 0.72,
        size: baseSize,
        rawSize,
        baseSize,
        len: (want === 'pencil' ? 185 : want === 'wide' ? clamp(rawSize * 2.4, 210, 380) : clamp(110 + rawSize * 2.3, 150, 290)) * clamp(viewScale + 0.15, 0.58, 1),
        az: -0.9 + ((i % 5) - 2) * 0.09,
        az0: -0.9 + ((i % 5) - 2) * 0.09,
        tilt: 0.65,
        roll: 0.4,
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
        wait: 0.04 + i * 0.16,
        t: 0,
        flyDur: 0.45,
        workDur: 2.2,
        arc: 70,
        bulge: 30,
        from: { x: hx, y: hy, z: 55 },
        to: { x: w * 0.5, y: h * 0.5 },
        path: [],
        seed: i * 17 + 3,
        alpha: 0.92,
      };
    });

    const assignTask = (a, targets) => {
      if (!targets.length) return;
      // Spread the 12 brushes across distinct viewport quadrants/targets to avoid bunching
      const slot = a.i % 4;
      const qx = slot % 2 === 0 ? w * 0.25 : w * 0.75;
      const qy = slot < 2 ? h * 0.3 : h * 0.72;
      const near = targets.filter((t) => Math.hypot(t.cx - qx, t.cy - qy) < Math.max(w, h) * 0.48);
      const pool = near.length ? near : targets;
      const idx = (a.seed + Math.floor(Math.random() * pool.length)) % pool.length;
      const target = pool[idx];
      a.seed += 7;
      a.path = makeStrokePath(target, a.seed);
      const start = a.path[0];
      const d = Math.hypot(start[0] - a.x, start[1] - a.y);

      a.from = { x: a.x, y: a.y, z: a.z };
      a.to = { x: start[0], y: start[1] };
      a.t = 0;
      a.flyDur = clamp(d / 1150, 0.32, 0.95);
      a.workDur = a.want === 'wide' ? 2.4 + Math.random() * 1.4 : a.want === 'pencil' ? 1.8 + Math.random() * 1.2 : 1.7 + Math.random() * 1.6;
      a.arc = clamp(d * 0.22, 24, 95);
      a.bulge = (a.i % 2 ? 1 : -1) * clamp(d * 0.12, 14, 70);
      a.paint = a.want === 'pencil' ? '#ede9df' : PORTFOLIO_PAINTS[(a.seed + a.i) % PORTFOLIO_PAINTS.length];
      a.load = 0.78;
      a.state = 'fly';
    };

    const drawTrailSegment = (a, x0, y0, x1, y1) => {
      const dist = Math.hypot(x1 - x0, y1 - y0);
      if (dist < 0.8 || dist > 180) return;

      ctx.save();
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';

      if (a.want === 'pencil') {
        ctx.strokeStyle = 'rgba(237, 233, 223, 0.28)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      } else {
        const strokeW = a.want === 'wide' ? Math.max(18, a.size * 0.55) : clamp(a.size * 0.65, 8, 22);
        const alpha = a.want === 'wide' ? 0.045 : 0.11;
        const nx = -(y1 - y0) / dist;
        const ny = (x1 - x0) / dist;
        const strands = a.want === 'wide' ? 9 : 4;
        ctx.strokeStyle = a.paint;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(1.2, strokeW / strands * 1.35);
        for (let s = 0; s < strands; s++) {
          const off = ((s / Math.max(1, strands - 1)) - 0.5) * strokeW;
          ctx.beginPath();
          ctx.moveTo(x0 + nx * off, y0 + ny * off);
          ctx.lineTo(x1 + nx * off, y1 + ny * off);
          ctx.stroke();
        }
      }
      ctx.restore();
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

      // Soft closing contact shadows
      const soft = 10;
      gl.disable(gl.DEPTH_TEST);
      gl.uniform1f(U.uShadow, 0.32 / soft);
      for (const b of list) {
        const n = bindBrush(b);
        for (let j = 0; j < soft; j++) {
          const ang = j * 2.4;
          const r = Math.sqrt((j + 0.5) / soft);
          gl.uniform2f(U.uShift, Math.cos(ang) * r, Math.sin(ang) * r);
          gl.drawArrays(gl.TRIANGLES, 0, n);
        }
      }

      // 3D lacquered handles, ferrules, and bristles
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

    let targets = collectTargets();
    let targetRefreshTimer = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const onScroll = () => {
      // Shift existing trails slightly or gently clear on rapid scroll so paint stays aligned
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      targetRefreshTimer = 0.25;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const frame = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      targetRefreshTimer += dt;
      if (targetRefreshTimer >= 0.25) {
        targetRefreshTimer = 0;
        targets = collectTargets();
      }

      // Slowly dry / fade painted bristle trails so portfolio remains 100% crisp & readable
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0, 0, 0, ${clamp(dt * 0.42, 0.006, 0.03)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      for (const a of agents) {
        const px = a.x;
        const py = a.y;
        let press = 0;

        if (a.state === 'idle') {
          a.wait -= dt;
          a.z += (48 - a.z) * Math.min(1, dt * 4);
          if (a.wait <= 0) {
            assignTask(a, targets);
          }
        } else if (a.state === 'fly') {
          a.t += dt / a.flyDur;
          const t = clamp(a.t, 0, 1);
          const e = ease(t);
          const dx = a.to.x - a.from.x;
          const dy = a.to.y - a.from.y;
          const d = Math.hypot(dx, dy) || 1;
          const k = Math.sin(e * Math.PI) * a.bulge;
          a.x = a.from.x + dx * e - (dy / d) * k;
          a.y = a.from.y + dy * e + (dx / d) * k;
          a.z = a.from.z * (1 - e) + Math.sin(e * Math.PI) * a.arc;
          if (t >= 1) {
            a.state = 'work';
            a.t = 0;
            a.z = 0;
            a.prevX = a.x;
            a.prevY = a.y;
          }
        } else if (a.state === 'work') {
          press = 1;
          a.t += dt / a.workDur;
          const f = clamp(a.t, 0, 1);
          const [nx, ny] = samplePolyline(a.path, ease(f));
          drawTrailSegment(a, a.prevX, a.prevY, nx, ny);
          a.prevX = nx;
          a.prevY = ny;
          a.x = nx;
          a.y = ny;
          a.z = 0;
          a.load = Math.max(0.28, 0.78 - f * 0.45);
          if (f >= 1) {
            a.state = 'idle';
            a.wait = 0.08 + Math.random() * 0.28;
          }
        }

        // Bristle bend & handle tilt physics directly from Paint_Brush_Portfolio
        const ix = 1 / Math.max(dt, 0.004);
        const k = 1 - Math.exp(-dt * 16);
        a.vx += ((a.x - px) * ix - a.vx) * k;
        a.vy += ((a.y - py) * ix - a.vy) * k;
        const v = Math.hypot(a.vx, a.vy);
        const B = a.len * 0.2 * press * clamp(v / 700, 0.15, 1);
        a.bx += ((v > 5 ? (a.vx / v) * B : 0) - a.bx) * k;
        a.by += ((v > 5 ? (a.vy / v) * B : 0) - a.by) * k;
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

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      glCanvas.removeEventListener('webglcontextlost', onContextLost);
      glCanvas.removeEventListener('webglcontextrestored', onContextRestored);
    };
  }, []);

  return (
    <>
      <canvas
        ref={trailCanvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 35 }}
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
