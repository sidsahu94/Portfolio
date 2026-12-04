import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const auraRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on desktop/pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let auraX = mouseX;
    let auraY = mouseY;
    let animId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Check if hovering interactive element
      const target = e.target;
      const isInteractive = target.closest('button, a, input, textarea, [data-interactive="true"], [role="button"]');
      setIsHovered(!!isInteractive);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    const loop = () => {
      // Smooth lerp for trailing aura
      auraX += (mouseX - auraX) * 0.18;
      auraY += (mouseY - auraY) * 0.18;

      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${auraX}px, ${auraY}px, 0)`;
      }

      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Crisp Center Dot */}
      <div
        ref={dotRef}
        className={`fixed -left-1 -top-1 w-2 h-2 rounded-full transition-transform duration-75 ease-out
          ${isHovered ? 'bg-gold-light scale-150 shadow-[0_0_12px_#ffd700]' : 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]'}
        `}
        style={{ willChange: 'transform' }}
      />

      {/* Trailing Aura Ring */}
      <div
        ref={auraRef}
        className={`fixed -left-5 -top-5 rounded-full pointer-events-none transition-all duration-300 ease-out flex items-center justify-center
          ${isHovered 
            ? 'w-16 h-16 -left-8 -top-8 border-2 border-gold/80 bg-royal-600/15 shadow-[0_0_30px_rgba(212,175,55,0.4)] scale-110' 
            : 'w-10 h-10 border border-white/40 bg-royal-400/5 shadow-[0_0_20px_rgba(37,99,235,0.25)] scale-100'}
        `}
        style={{ willChange: 'transform' }}
      >
        {isHovered && (
          <div className="w-2 h-2 rounded-full bg-gold/40 animate-ping" />
        )}
      </div>
    </div>
  );
}
