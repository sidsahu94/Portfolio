import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const auraRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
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

      const target = e.target;
      const isInteractive = target.closest('button, a, input, textarea, [data-interactive="true"], [role="button"]');
      setIsHovered(!!isInteractive);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const loop = () => {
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
        className={`fixed -left-1 -top-1 w-2 h-2 rounded-full ${
          isHovered ? 'bg-[#c9a227]' : 'bg-[#ede9df]'
        }`}
        style={{ willChange: 'transform' }}
      />

      {/* Clean Trailing Hairline Ring */}
      <div
        ref={auraRef}
        className={`fixed rounded-full pointer-events-none transition-[width,height,border-color] duration-150 ${
          isHovered
            ? 'w-11 h-11 -left-[22px] -top-[22px] border border-[#c9a227]'
            : 'w-8 h-8 -left-4 -top-4 border border-[#ede9df]/50'
        }`}
        style={{ willChange: 'transform' }}
      />
    </div>
  );
}
