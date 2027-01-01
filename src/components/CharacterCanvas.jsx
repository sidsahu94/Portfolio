import React, { useEffect, useRef, useState } from 'react';

// Shortest-path circular angular lerp (~0.26 factor for ~35ms tracking)
function lerpAngle(current, target, factor) {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * factor;
}

export default function CharacterCanvas({ onLoaded }) {
  const canvasRef = useRef(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const framesRef = useRef(new Array(64).fill(null));
  const centerFrameRef = useRef(null);
  const lastDrawnFrameRef = useRef(null);

  const cursorRef = useRef({
    x: 0,
    y: 0,
    active: false,
    hasMovedDeliberately: false,
    firstX: null,
    firstY: null,
    readyTimestamp: 0,
    source: 'none',
  });

  const gyroBaseRef = useRef({ beta: null, gamma: null });

  const animStateRef = useRef({
    currentAngle: 0,
    targetAngle: 0,
    inDeadzone: true,
  });

  // Progressive Tier 1 (Center + 8 anchors) -> Tier 2 (56 intermediate frames)
  useEffect(() => {
    let loadedCount = 0;
    const totalFrames = 64;
    const anchorIndices = [0, 8, 16, 24, 32, 40, 48, 56];

    const centerImg = new Image();
    centerImg.decoding = 'async';
    centerImg.src = '/center.webp';
    centerImg.onload = () => {
      centerFrameRef.current = centerImg;
      loadedCount++;
      setLoadProgress(14);
      loadTier1();
    };
    centerImg.onerror = () => {
      centerImg.src = '/frames/center.webp';
    };

    let isMounted = true;
    let tier2Started = false;
    let tier2Timer = null;

    function startTier2Once() {
      if (!isMounted || tier2Started) return;
      tier2Started = true;
      window.removeEventListener('mousemove', startTier2Once);
      window.removeEventListener('touchstart', startTier2Once);
      loadTier2();
    }

    function loadTier1() {
      let tier1Count = 0;
      anchorIndices.forEach((idx) => {
        const img = new Image();
        img.decoding = 'async';
        const pad = idx.toString().padStart(2, '0');
        img.src = `/frames/frame_${pad}.webp`;
        img.onload = () => {
          if (!isMounted) return;
          framesRef.current[idx] = img;
          loadedCount++;
          tier1Count++;
          setLoadProgress(Math.floor((loadedCount / totalFrames) * 100));
          if (tier1Count >= anchorIndices.length) {
            cursorRef.current.readyTimestamp = performance.now();
            setIsReady(true);
            if (onLoaded) onLoaded();
            window.addEventListener('mousemove', startTier2Once, { once: true, passive: true });
            window.addEventListener('touchstart', startTier2Once, { once: true, passive: true });
            tier2Timer = setTimeout(startTier2Once, 5000);
          }
        };
        img.onerror = () => {
          if (!isMounted) return;
          tier1Count++;
          if (tier1Count >= anchorIndices.length) {
            cursorRef.current.readyTimestamp = performance.now();
            setIsReady(true);
            window.addEventListener('mousemove', startTier2Once, { once: true, passive: true });
            window.addEventListener('touchstart', startTier2Once, { once: true, passive: true });
            tier2Timer = setTimeout(startTier2Once, 5000);
          }
        };
      });
    }

    function loadTier2() {
      for (let i = 0; i < totalFrames; i++) {
        if (anchorIndices.includes(i)) continue;
        const img = new Image();
        img.decoding = 'async';
        const pad = i.toString().padStart(2, '0');
        img.src = `/frames/frame_${pad}.webp`;
        img.onload = () => {
          if (!isMounted) return;
          framesRef.current[i] = img;
          loadedCount++;
          setLoadProgress(Math.floor((loadedCount / totalFrames) * 100));
        };
      }
    }

    return () => {
      isMounted = false;
      if (tier2Timer) clearTimeout(tier2Timer);
      window.removeEventListener('mousemove', startTier2Once);
      window.removeEventListener('touchstart', startTier2Once);
    };
  }, [onLoaded]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawnFrameRef.current = null;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const handleMouseMove = (e) => {
      // Ignore synthetic/stray mouse events during initial 350ms page settle so initial gaze stays centered
      if (performance.now() - cursorRef.current.readyTimestamp < 350) {
        cursorRef.current.firstX = e.clientX;
        cursorRef.current.firstY = e.clientY;
        return;
      }

      if (cursorRef.current.firstX === null) {
        cursorRef.current.firstX = e.clientX;
        cursorRef.current.firstY = e.clientY;
        return;
      }

      // Require deliberate movement (> 18px) after page open before leaving center eye contact
      if (!cursorRef.current.hasMovedDeliberately) {
        const moveDist = Math.hypot(
          e.clientX - cursorRef.current.firstX,
          e.clientY - cursorRef.current.firstY
        );
        if (moveDist < 18) return;
        cursorRef.current.hasMovedDeliberately = true;
      }

      cursorRef.current.x = e.clientX;
      cursorRef.current.y = e.clientY;
      cursorRef.current.active = true;
      cursorRef.current.source = 'mouse';
    };

    const handleMouseLeave = () => {
      cursorRef.current.active = false;
    };

    const handleTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        cursorRef.current.x = e.touches[0].clientX;
        cursorRef.current.y = e.touches[0].clientY;
        cursorRef.current.active = true;
        cursorRef.current.hasMovedDeliberately = true;
        cursorRef.current.source = 'touch';
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        cursorRef.current.x = e.touches[0].clientX;
        cursorRef.current.y = e.touches[0].clientY;
        cursorRef.current.active = true;
        cursorRef.current.hasMovedDeliberately = true;
        cursorRef.current.source = 'touch';
      }
    };

    const handleTouchEnd = () => {
      setTimeout(() => {
        if (cursorRef.current.source === 'touch') {
          cursorRef.current.active = false;
        }
      }, 350);
    };

    // Calibrated gyroscope tilt strictly for mobile/coarse pointer devices
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    const handleOrientation = (e) => {
      if (!isTouchDevice) return;
      if (cursorRef.current.source === 'touch' && cursorRef.current.active) return;
      if (e.gamma === null || e.beta === null) return;

      if (gyroBaseRef.current.beta === null) {
        gyroBaseRef.current.beta = e.beta;
        gyroBaseRef.current.gamma = e.gamma;
        return;
      }

      const dGamma = e.gamma - gyroBaseRef.current.gamma;
      const dBeta = e.beta - gyroBaseRef.current.beta;
      if (Math.hypot(dGamma, dBeta) < 8) return;

      cursorRef.current.x = width / 2 + (dGamma / 25) * (width * 0.4);
      cursorRef.current.y = height / 2 + (dBeta / 25) * (height * 0.35);
      cursorRef.current.active = true;
      cursorRef.current.source = 'gyro';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    if (isTouchDevice) {
      window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    }

    const getBestAvailableFrame = (idealIdx) => {
      const frames = framesRef.current;
      if (frames[idealIdx]) return frames[idealIdx];
      for (let offset = 1; offset < 32; offset++) {
        const up = (idealIdx + offset) % 64;
        if (frames[up]) return frames[up];
        const down = (idealIdx - offset + 64) % 64;
        if (frames[down]) return frames[down];
      }
      return centerFrameRef.current;
    };

    let animId;

    const render = () => {
      animId = requestAnimationFrame(render);
      if (!isReady || !centerFrameRef.current) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const isPortrait = ch >= cw;
      const imgAspect = 1280 / 720;

      // Refined balanced character sizing so the face complements the typography instead of dominating
      let drawW, drawH, drawX, drawY;
      if (!isPortrait) {
        drawH = Math.min(ch * 0.58, cw * 0.36);
        drawW = drawH * imgAspect;
        drawX = cw * 0.64 - drawW / 2;
        drawY = (ch - drawH) * 0.46;
      } else {
        drawW = cw * 0.78;
        drawH = drawW / imgAspect;
        drawX = (cw - drawW) / 2;
        drawY = ch * 0.13;
      }

      // Face center in canvas coordinates (normalized 0.5027, 0.4118)
      const faceCanvasX = drawX + drawW * 0.5027;
      const faceCanvasY = drawY + drawH * 0.4118;

      let cursorCanvasX, cursorCanvasY;
      if (cursorRef.current.active && cursorRef.current.hasMovedDeliberately) {
        cursorCanvasX = cursorRef.current.x * dpr;
        cursorCanvasY = cursorRef.current.y * dpr;
      } else {
        cursorCanvasX = faceCanvasX;
        cursorCanvasY = faceCanvasY;
      }

      const dx = cursorCanvasX - faceCanvasX;
      const dy = cursorCanvasY - faceCanvasY;
      const dist = Math.hypot(dx, dy);

      // 12% viewport radius eye-contact deadzone with hysteresis
      const minDimension = Math.min(cw, ch);
      const enterDeadzone = minDimension * 0.12;
      const exitDeadzone = minDimension * 0.15;

      const state = animStateRef.current;

      if (!cursorRef.current.active || !cursorRef.current.hasMovedDeliberately) {
        state.inDeadzone = true;
      } else if (state.inDeadzone) {
        if (dist > exitDeadzone) {
          state.inDeadzone = false;
        }
      } else if (dist < enterDeadzone) {
        state.inDeadzone = true;
      }

      let frameToDraw;
      if (state.inDeadzone) {
        frameToDraw = centerFrameRef.current;
      } else {
        const cursorRad = Math.atan2(dy, dx);
        let targetClockwiseAngle = cursorRad + Math.PI / 2;
        if (targetClockwiseAngle < 0) {
          targetClockwiseAngle += Math.PI * 2;
        }

        state.targetAngle = targetClockwiseAngle;
        state.currentAngle = lerpAngle(state.currentAngle, state.targetAngle, 0.26);

        const normalizedAngle = ((state.currentAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const frameIndex = Math.round((normalizedAngle / (Math.PI * 2)) * 64) % 64;
        frameToDraw = getBestAvailableFrame(frameIndex);
      }

      if (frameToDraw === lastDrawnFrameRef.current) {
        return;
      }

      // Seamless #0c0c0c background
      ctx.fillStyle = '#0c0c0c';
      ctx.fillRect(0, 0, cw, ch);

      // Draw EXACTLY ONE crisp frame at 100% opacity (zero alpha blending / ghosting)
      if (frameToDraw && frameToDraw.complete && frameToDraw.naturalWidth !== 0) {
        ctx.globalAlpha = 1.0;
        ctx.drawImage(frameToDraw, drawX, drawY, drawW, drawH);
        lastDrawnFrameRef.current = frameToDraw;

        // Clean linear edge feathering into #0c0c0c so scaled frame blends seamlessly
        // and hides corner artifacts without touching the face or using radial orbs
        const featherX = drawW * 0.18;
        const featherTop = drawH * 0.15;
        const featherBottom = drawH * 0.24;

        const leftGrad = ctx.createLinearGradient(drawX, 0, drawX + featherX, 0);
        leftGrad.addColorStop(0, '#0c0c0c');
        leftGrad.addColorStop(1, 'rgba(12, 12, 12, 0)');
        ctx.fillStyle = leftGrad;
        ctx.fillRect(drawX - 2, drawY - 2, featherX + 2, drawH + 4);

        const rightGrad = ctx.createLinearGradient(drawX + drawW - featherX, 0, drawX + drawW, 0);
        rightGrad.addColorStop(0, 'rgba(12, 12, 12, 0)');
        rightGrad.addColorStop(1, '#0c0c0c');
        ctx.fillStyle = rightGrad;
        ctx.fillRect(drawX + drawW - featherX, drawY - 2, featherX + 2, drawH + 4);

        const topGrad = ctx.createLinearGradient(0, drawY, 0, drawY + featherTop);
        topGrad.addColorStop(0, '#0c0c0c');
        topGrad.addColorStop(1, 'rgba(12, 12, 12, 0)');
        ctx.fillStyle = topGrad;
        ctx.fillRect(drawX - 2, drawY - 2, drawW + 4, featherTop + 2);

        const bottomGrad = ctx.createLinearGradient(0, drawY + drawH - featherBottom, 0, drawY + drawH);
        bottomGrad.addColorStop(0, 'rgba(12, 12, 12, 0)');
        bottomGrad.addColorStop(1, '#0c0c0c');
        ctx.fillStyle = bottomGrad;
        ctx.fillRect(drawX - 2, drawY + drawH - featherBottom, drawW + 4, featherBottom + 2);

        // Mask out bottom-right corner sparkle watermark cleanly into #0c0c0c
        ctx.fillStyle = '#0c0c0c';
        ctx.fillRect(drawX + drawW * 0.86, drawY + drawH * 0.74, drawW * 0.15, drawH * 0.27);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      if (isTouchDevice) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
    };
  }, [isReady]);

  const [posterFailed, setPosterFailed] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0c0c0c] touch-none">
      {/* Instant first-paint hero portrait (zero blocking percentage loader!) */}
      {!posterFailed ? (
        <img
          src="/center.webp"
          alt="Portrait of Sidhanta Manoj Sahu, Java Full Stack Developer"
          fetchPriority="high"
          decoding="async"
          onError={() => {
            setPosterFailed(true);
            if (import.meta.env.DEV) {
              console.warn('Hero portrait /center.webp failed to load; showing monogram fallback.');
            }
          }}
          className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${
            isReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#101E3B] text-[#E3C982]">
          <span className="font-display text-6xl font-bold tracking-wider">SM</span>
          <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5F0E8]/70">
            Sidhanta Manoj Sahu
          </span>
        </div>
      )}

      {/* Interactive 360° canvas cross-fades in seamlessly once background frames finish */}
      <canvas
        ref={canvasRef}
        className={`block w-full h-full transition-opacity duration-500 ${
          isReady ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: 'none',
          filter: 'none',
        }}
      />
    </div>
  );
}
