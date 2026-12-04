import React, { useState, useEffect } from 'react';
import { ArrowUpRight, MessageCircle, Sparkles, Download, Smartphone, Laptop, Check } from 'lucide-react';

export default function Hero({ onOpenResume, onOpenContact, onInstallApp, isInstallable }) {
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  useEffect(() => {
    setIsMobileDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const handleDownloadPdf = (e) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = '/Sidhanta_Manoj_Sahu_Resume.pdf';
    link.download = 'Sidhanta_Manoj_Sahu_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative w-full h-full min-h-screen flex flex-col justify-between p-5 sm:p-8 md:p-14 z-20 pointer-events-none select-none">
      {/* Top spacer for navigation pill */}
      <div className="h-14 sm:h-16" />

      {/* Interactive Guide Hint (Desktop: Bottom-Right, Mobile: Subtle Top Hint) */}
      <div className="pointer-events-auto absolute bottom-6 right-6 hidden lg:flex flex-col items-end gap-1.5 text-right">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-gold/25 text-[11px] text-white/80 shadow-gold-glow">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span>Interactive 360° Cursor Tracking</span>
        </div>
        <p className="text-[10px] text-white/50 tracking-wider">
          Hover face center for direct eye contact
        </p>
      </div>

      {/* Hero Typography & CTA (Bottom-Left) */}
      <div className="pointer-events-auto max-w-xl pb-4 sm:pb-6 flex flex-col items-start gap-3 sm:gap-4 animate-fadeIn">
        {/* Modern spaced intro badge */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="w-5 sm:w-6 h-[1.5px] bg-gradient-to-r from-gold to-transparent" />
          <span className="text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-white/90">
            Hi, I'm
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] tracking-widest font-semibold uppercase bg-royal-700/70 text-gold-200 border border-gold/30">
            Full Stack Developer
          </span>
        </div>

        {/* Large Elegant Cursive Name with Soft Drop Shadow & Golden Radiance */}
        <h1 
          className="font-cursive text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-100 to-gold-light leading-[1.08] filter drop-shadow-[0_4px_16px_rgba(212,175,55,0.45)]"
          style={{
            textShadow: '0 8px 30px rgba(0, 0, 0, 0.8), 0 0 40px rgba(212, 175, 55, 0.25)',
          }}
        >
          Sidhanta Sahu
        </h1>

        {/* Compact 3-line bio (max-width ~340px) that does not crowd the character */}
        <p className="max-w-[340px] text-xs sm:text-sm text-white/85 leading-relaxed font-light tracking-wide backdrop-blur-md bg-black/40 p-2.5 rounded-xl border border-white/10 shadow-lg">
          Crafting high-performance MERN &amp; Java architectures. Specializing in real-time WebRTC/Socket systems, scalable microservices, and elegant UI/UX.
        </p>

        {/* Action Buttons: Resume (Downloadable) & Let's Talk */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
          {/* Resume Button Group: Preview & Download */}
          <div className="flex items-center rounded-full bg-white text-black shadow-[0_4px_25px_rgba(255,255,255,0.25)] hover:shadow-[0_4px_30px_rgba(212,175,55,0.45)] transition-all">
            <button
              onClick={onOpenResume}
              data-interactive="true"
              className="flex items-center gap-2 px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold tracking-wider hover:bg-gold-100 rounded-l-full transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-black" />
            </button>
            <button
              onClick={handleDownloadPdf}
              data-interactive="true"
              title="Download Resume PDF"
              className="px-3 py-2.5 sm:py-3 hover:bg-gold-200 border-l border-black/10 rounded-r-full transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-black" />
            </button>
          </div>

          {/* Let's Talk Button: Frosted Glass / White Border */}
          <button
            onClick={onOpenContact}
            data-interactive="true"
            className="group flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold tracking-wider border border-white/30 hover:border-gold/60 backdrop-blur-md transition-all duration-200 shadow-royal-glow transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
            <span>Let's Talk</span>
          </button>

          {/* Install / Download App Button (Mobile, Tablet, Desktop) */}
          {isInstallable && (
            <button
              onClick={onInstallApp}
              data-interactive="true"
              className="flex items-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-full bg-royal-700/70 hover:bg-royal-600 text-gold-light text-xs font-semibold tracking-wider border border-gold/40 backdrop-blur-md shadow-gold-glow transition-all"
            >
              <Download className="w-3.5 h-3.5 text-gold" />
              <span>Install App</span>
            </button>
          )}
        </div>

        {/* Tech Stack Pills from Resume */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1.5 max-w-sm">
          {['Java', 'React.js', 'Node.js', 'Docker', 'Redis', 'WebRTC'].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-md text-[10px] font-mono tracking-wider text-white/80 bg-royal-950/80 border border-royal-500/25"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Mobile touch hint */}
        {isMobileDevice && (
          <div className="text-[10px] text-gold/70 flex items-center gap-1.5 pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
            <span>Drag finger across screen to steer gaze • Tap to make eye contact</span>
          </div>
        )}
      </div>
    </section>
  );
}
