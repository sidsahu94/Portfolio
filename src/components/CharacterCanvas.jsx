import React, { useEffect, useRef, useState } from 'react';
import { sound } from '../utils/sound';

// Shortest path circular angle difference
function diffAngle(target, current) {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export default function CharacterCanvas({ onLoaded, onTelemetryUpdate }) {
  const canvasRef = useRef(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Animation references
  const framesRef = useRef(new Array(64).fill(null));
  const centerFrameRef = useRef(null);
  const lastDrawnFrameRef = useRef(null);
  const cursorRef = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 600,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
    active: false,
    source: 'none',
  });

  // Spring physics state for organic head kinematics
  const physicsRef = useRef({
    currentAngle: 0,
    targetAngle: 0,
    angularVelocity: 0,
    inDeadzone: true,
    idleTime: 0,
    wasDeadzone: true,
  });

  // Background floating golden starlight particles
  const particlesRef = useRef([]);

  useEffect(() => {
    // Generate 32 delicate golden particles
    const pts = [];
    for (let i = 0; i < 32; i++) {
      pts.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0003,
        vy: -0.0002 - Math.random() * 0.0004,
        size: 0.8 + Math.random() * 1.5,
        alpha: 0.15 + Math.random() * 0.45,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }
    particlesRef.current = pts;
  }, []);

  // Progressive image preloading: Tier 1 (Center + 8 Anchors) then Tier 2 (Remainder)
  useEffect(() => {
    let loadedCount = 0;
    const totalFrames = 64;
    const anchorIndices = [0, 8, 16, 24, 32, 40, 48, 56];

    const centerImg = new Image();
    centerImg.src = '/center.webp';
    centerImg.onload = () => {
      centerFrameRef.current = centerImg;
      loadedCount++;
      setLoadProgress(12);
      loadTier1();
    };
    centerImg.onerror = () => {
      centerImg.src = '/frames/center.webp';
    };

    function loadTier1() {
      let tier1Count = 0;
      anchorIndices.forEach((idx) => {
        const img = new Image();
        const pad = idx.toString().padStart(2, '0');
        img.src = `/frames/frame_${pad}.webp`;
        img.onload = () => {
          framesRef.current[idx] = img;
          loadedCount++;
          tier1Count++;
          setLoadProgress(Math.floor((loadedCount / totalFrames) * 100));
          if (tier1Count >= anchorIndices.length) {
            setIsReady(true);
            if (onLoaded) onLoaded();
            loadTier2();
          }
        };
        img.onerror = () => {
          tier1Count++;
          if (tier1Count >= anchorIndices.length) {
            setIsReady(true);
            loadTier2();
          }
        };
      });
    }

    function loadTier2() {
      for (let i = 0; i < totalFrames; i++) {
        if (anchorIndices.includes(i)) continue;
        const img = new Image();
        const pad = i.toString().padStart(2, '0');
        img.src = `/frames/frame_${pad}.webp`;
        img.onload = () => {
          framesRef.current[i] = img;
          loadedCount++;
          setLoadProgress(Math.floor((loadedCount / totalFrames) * 100));
        };
      }
    }
  }, [onLoaded]);

  // Main Canvas Render & Spring Physics Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });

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
        cursorRef.current.source = 'touch';
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        cursorRef.current.x = e.touches[0].clientX;
        cursorRef.current.y = e.touches[0].clientY;
        cursorRef.current.active = true;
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

    const handleOrientation = (e) => {
      if (cursorRef.current.source === 'touch' && cursorRef.current.active) return;
      if (e.gamma !== null && e.beta !== null) {
        const tiltX = (e.gamma / 28);
        const tiltY = ((e.beta - 40) / 28);

        cursorRef.current.x = width / 2 + tiltX * (width * 0.4);
        cursorRef.current.y = height / 2 + tiltY * (height * 0.35);
        cursorRef.current.active = true;
        cursorRef.current.source = 'gyro';
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation, { passive: true });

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

    // Master 60 FPS Render Loop
    let animId;
    let lastTimestamp = performance.now();
    let telemetryThrottle = 0;

    const render = (now) => {
      animId = requestAnimationFrame(render);
      if (!isReady || !centerFrameRef.current) return;

      const dt = Math.min((now - lastTimestamp) / 1000, 0.05); // Cap dt to 50ms
      lastTimestamp = now;

      const cw = canvas.width;
      const ch = canvas.height;
      const isPortrait = ch > cw;

      // Video native dimensions: 1280 x 720
      const imgAspect = 1280 / 720;
      const canvasAspect = cw / ch;

      let drawW, drawH, drawX, drawY;
      if (canvasAspect > imgAspect) {
        drawW = cw;
        drawH = cw / imgAspect;
        drawX = 0;
        drawY = (ch - drawH) / 2;
      } else {
        drawH = ch;
        drawW = ch * imgAspect;
        drawX = (cw - drawW) / 2;
        drawY = isPortrait ? (ch - drawH) * 0.18 : 0;
      }

      // Exact Face Center from OpenCV landmark analysis: (0.5027, 0.4118)
      const faceCanvasX = drawX + drawW * 0.5027;
      const faceCanvasY = drawY + drawH * 0.4118;

      let cursorCanvasX, cursorCanvasY;
      const physics = physicsRef.current;

      if (cursorRef.current.active) {
        cursorCanvasX = cursorRef.current.x * dpr;
        cursorCanvasY = cursorRef.current.y * dpr;
        physics.idleTime = 0;
      } else {
        // Idle alive mode: gentle human breathing micro-gaze
        physics.idleTime += dt;
        cursorCanvasX = faceCanvasX;
        cursorCanvasY = faceCanvasY;
      }

      const dx = cursorCanvasX - faceCanvasX;
      const dy = cursorCanvasY - faceCanvasY;
      const dist = Math.hypot(dx, dy);

      // Deadzone: 12% of screen dimension for direct eye contact with hysteresis
      const minDimension = Math.min(cw, ch);
      const enterDeadzone = minDimension * 0.12;
      const exitDeadzone = minDimension * 0.16;

      if (physics.inDeadzone) {
        if (dist > exitDeadzone && cursorRef.current.active) {
          physics.inDeadzone = false;
        }
      } else {
        if (dist < enterDeadzone || !cursorRef.current.active) {
          physics.inDeadzone = true;
          // Play subtle eye contact harmonic when entering deadzone
          if (!physics.wasDeadzone) {
            sound.playEyeContact();
          }
        }
      }
      physics.wasDeadzone = physics.inDeadzone;

      let frameToDraw;
      let activeAngleDeg = 0;
      let activeFrameIdx = 0;

      if (physics.inDeadzone) {
        frameToDraw = centerFrameRef.current;
        activeFrameIdx = 'center';
      } else {
        // Math.atan2(dy, dx) returns angle where Right is 0, Down is +π/2, Left is ±π, Up is -π/2
        const cursorRad = Math.atan2(dy, dx);

        // Convert to clockwise angle starting from UP:
        let targetClockwiseAngle = cursorRad + Math.PI / 2;
        if (targetClockwiseAngle < 0) {
          targetClockwiseAngle += Math.PI * 2;
        }

        // Alive mode breathing drift if idle for > 2.5s
        if (physics.idleTime > 2.5) {
          const breathingDrift = Math.sin(now * 0.0015) * 0.05;
          targetClockwiseAngle = (targetClockwiseAngle + breathingDrift) % (Math.PI * 2);
        }

        physics.targetAngle = targetClockwiseAngle;

        // Second-order critically damped angular spring physics
        // Stiffness k = 32, damping c = 11.5 for organic neck acceleration & zero jitter
        const angleDelta = diffAngle(physics.targetAngle, physics.currentAngle);
        const springForce = angleDelta * 32.0;
        const dampingForce = -physics.angularVelocity * 11.5;
        const angularAccel = springForce + dampingForce;

        physics.angularVelocity += angularAccel * dt;
        physics.currentAngle += physics.angularVelocity * dt;

        // Keep currentAngle normalized in [0, 2π)
        physics.currentAngle = ((physics.currentAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

        // Map to 64 discrete frames (0..63)
        const frameIndex = Math.round((physics.currentAngle / (Math.PI * 2)) * 64) % 64;
        frameToDraw = getBestAvailableFrame(frameIndex);
        activeFrameIdx = frameIndex;
        activeAngleDeg = (physics.currentAngle * 180) / Math.PI;
      }

      // Telemetry update (throttled to 10Hz to save CPU)
      telemetryThrottle++;
      if (telemetryThrottle % 6 === 0 && onTelemetryUpdate) {
        onTelemetryUpdate({
          angleDeg: activeAngleDeg,
          frameIndex: activeFrameIdx,
          isDeadzone: physics.inDeadzone,
          distancePx: Math.round(dist / dpr),
        });
      }

      // Clear Canvas to seamless video background #0c0c0c
      ctx.fillStyle = '#0c0c0c';
      ctx.fillRect(0, 0, cw, ch);

      // Draw exactly ONE crisp frame at 100% opacity (no alpha blending = zero ghosting)
      if (frameToDraw && frameToDraw.complete && frameToDraw.naturalWidth !== 0) {
        ctx.globalAlpha = 1.0;
        ctx.drawImage(frameToDraw, drawX, drawY, drawW, drawH);
        lastDrawnFrameRef.current = frameToDraw;
      }

      // Render subtle golden starlight particles in the outer atmospheric vignette (away from face)
      const pts = particlesRef.current;
      const safeRadius = minDimension * 0.34;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) p.y = 1;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;

        const px = p.x * cw;
        const py = p.y * ch;
        if (Math.hypot(px - faceCanvasX, py - faceCanvasY) < safeRadius) continue;

        const pulse = 0.5 + 0.5 * Math.sin(now * p.pulseSpeed + p.pulseOffset);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha * pulse * 0.45})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size * dpr, 0, Math.PI * 2);
        ctx.fill();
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
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [isReady, onTelemetryUpdate]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#0c0c0c] touch-none">
      {/* Quick Loading Indicator */}
      {!isReady && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0c0c0c]">
          <div className="relative mb-6">
            <div className="w-16 h-16 rounded-full border-2 border-gold/20 border-t-gold animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center font-serif text-gold font-bold text-sm">
              SS
            </div>
          </div>
          <div className="text-gold-light font-medium tracking-widest text-xs uppercase mb-2">
            Loading Experience
          </div>
          <div className="w-48 h-1 bg-royal-900 rounded-full overflow-hidden border border-gold/20">
            <div
              className="h-full bg-gradient-to-r from-gold to-gold-light transition-all duration-150"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Rock-Solid Canvas: NO CSS 3D transforms, NO perspective, NO rotateX/Y */}
      <canvas
        ref={canvasRef}
        className="block w-full h-full object-cover"
        style={{
          transform: 'none',
          filter: 'none',
        }}
      />

      {/* Royal Blue Ambient Lighting & Vignette */}
      <div 
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: 'radial-gradient(circle at 50% 35%, transparent 20%, rgba(6, 13, 36, 0.4) 65%, rgba(12, 12, 12, 0.88) 100%)',
        }}
      />

      {/* Royal Blue & Gold Atmospheric Glow Spots */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full blur-[100px] sm:blur-[140px] opacity-35 bg-royal-600" />
      <div className="pointer-events-none absolute -top-24 -right-24 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full blur-[100px] sm:blur-[140px] opacity-20 bg-gold-500" />
    </div>
  );
}
