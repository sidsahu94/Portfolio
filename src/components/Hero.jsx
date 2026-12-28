import React, { useState, useEffect } from 'react';
import { IconArrowUpRight, IconDownload } from './Icons';

const HERO_TAGS = [
  { label: 'Java', cls: 'bg-amber-500/15 text-amber-200 border-amber-400/35' },
  { label: 'React.js', cls: 'bg-sky-500/15 text-sky-200 border-sky-400/35' },
  { label: 'Node.js', cls: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35' },
  { label: 'Docker', cls: 'bg-blue-500/15 text-blue-200 border-blue-400/35' },
  { label: 'Redis', cls: 'bg-rose-500/15 text-rose-200 border-rose-400/35' },
  { label: 'WebRTC', cls: 'bg-indigo-500/15 text-indigo-200 border-indigo-400/35' },
];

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
      {/* Top spacer for floating nav */}
      <div className="h-14 sm:h-16" />

      {/* Subtle Desktop Guidance */}
      <div className="pointer-events-auto absolute bottom-8 right-8 hidden lg:flex flex-col items-end gap-1.5 text-right">
        <div className="px-4 py-1.5 rounded-full bg-[#0a1636]/75 backdrop-blur-md border border-white/15 shadow-glass text-[11px] font-medium text-[#f5f1e8]/90 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span>Interactive 360° Head Tracking</span>
        </div>
        <p className="text-[11px] text-[#f5f1e8]/70 tracking-wide pr-2">
          Move cursor near face center for direct eye contact
        </p>
      </div>

      {/* Hero Typography & Actions (Bottom-Left) */}
      <div className="pointer-events-auto max-w-xl pb-4 sm:pb-6 flex flex-col items-start gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#f5f1e8]/90 drop-shadow">
            Hi, I&apos;m
          </span>
          <span className="px-3 py-1 rounded-full text-[11px] tracking-wider font-semibold uppercase bg-gradient-to-r from-[#2d5bd1]/35 to-[#e2b94e]/25 backdrop-blur-md text-[#f6d87d] border border-[#f6d87d]/40">
            Full Stack Developer
          </span>
        </div>

        <h1 className="font-cursive text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-wide text-gold-gradient leading-[1.08] drop-shadow-[0_6px_24px_rgba(226,185,78,0.28)]">
          Sidhanta Sahu
        </h1>

        <p className="max-w-[380px] text-xs sm:text-sm text-[#f5f1e8]/90 leading-relaxed font-normal tracking-wide bg-[#0a1636]/70 backdrop-blur-lg p-4 rounded-2xl border border-white/15 shadow-glass">
          Building high-performance Java and MERN architectures. Focused on real-time WebRTC/Socket systems, scalable APIs, and responsive UI engineering.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
          <div className="flex items-center rounded-full btn-gold overflow-hidden">
            <button
              onClick={onOpenResume}
              data-interactive="true"
              className="btn-vfx flex items-center gap-2 px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold tracking-wide text-[#070d1f]"
            >
              <span>Resume</span>
              <IconArrowUpRight className="w-4 h-4 text-[#070d1f]" />
            </button>
            <button
              onClick={handleDownloadPdf}
              data-interactive="true"
              title="Download Resume PDF"
              aria-label="Download Resume PDF"
              className="px-3.5 py-2.5 sm:py-3 hover:bg-black/10 border-l border-[#070d1f]/15 transition-colors"
            >
              <IconDownload className="w-4 h-4 text-[#070d1f]" />
            </button>
          </div>

          <button
            onClick={onOpenContact}
            data-interactive="true"
            className="btn-vfx px-6 py-2.5 sm:py-3 rounded-full bg-[#0c1a40]/75 hover:bg-[#132963]/85 backdrop-blur-md text-[#f5f1e8] text-xs sm:text-sm font-semibold tracking-wide border border-white/20 hover:border-[#f6d87d]/55 shadow-glass"
          >
            Let&apos;s Talk
          </button>

          {isInstallable && (
            <button
              onClick={onInstallApp}
              data-interactive="true"
              className="btn-vfx flex items-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-full bg-[#2d5bd1]/30 hover:bg-[#2d5bd1]/50 backdrop-blur-md text-[#dbe6ff] text-xs font-semibold tracking-wide border border-[#5b87f5]/45"
            >
              <IconDownload className="w-3.5 h-3.5 text-[#f6d87d]" />
              <span>Install App</span>
            </button>
          )}
        </div>

        {/* Core Tech Stack Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-1 max-w-md">
          {HERO_TAGS.map((tech) => (
            <span
              key={tech.label}
              className={`px-3 py-1 rounded-full text-[11px] font-medium tracking-wide backdrop-blur-md border ${tech.cls}`}
            >
              {tech.label}
            </span>
          ))}
        </div>

        {isMobileDevice && (
          <p className="text-[11px] text-[#f6d87d]/90 pt-0.5">
            Drag finger across screen to steer gaze | Release for center eye contact
          </p>
        )}
      </div>
    </section>
  );
}
