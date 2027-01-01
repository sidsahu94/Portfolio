import React, { useState, useEffect } from 'react';
import CharacterCanvas from './CharacterCanvas';
import { IconArrowUpRight, IconDownload } from './Icons';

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

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] bg-[#F3F0E8] text-[#171817] pt-24 sm:pt-28 pb-16 px-5 sm:px-8 md:px-12 flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Headline & Positioning (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-5 order-2 lg:order-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-8 h-[2px] bg-[#D65A3B]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#315C9B]">
              Full Stack Developer · Mumbai
            </span>
          </div>

          <h1 className="font-display font-bold tracking-[-0.025em] leading-[0.98] text-[#171817] text-[clamp(3rem,7.2vw,6.25rem)]">
            Sidhanta
            <br />
            <span className="italic font-semibold text-[#315C9B]">Sahu</span>
          </h1>

          <p className="max-w-lg font-sans text-[16px] sm:text-[18px] leading-relaxed text-[#52504A]">
            Building high-performance Java and MERN architectures. Focused on real-time WebRTC/Socket systems, scalable APIs, and responsive UI engineering.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={scrollToWork}
              data-interactive="true"
              className="btn-vfx inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#171817] text-[#F3F0E8] hover:bg-[#D65A3B] text-sm font-semibold"
            >
              <span>Selected Work</span>
              <IconArrowUpRight className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center rounded-[2px] border border-[#171817]/25 bg-[#FFFEFB]">
              <button
                type="button"
                onClick={onOpenResume}
                data-interactive="true"
                className="btn-vfx px-4 py-3 text-sm font-medium text-[#171817] hover:bg-[#EAE5DA]"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={handleDownloadPdf}
                data-interactive="true"
                title="Download Resume PDF"
                aria-label="Download Resume PDF"
                className="px-3 py-3 border-l border-[#DAD5CA] text-[#315C9B] hover:bg-[#EAE5DA] transition-colors"
              >
                <IconDownload className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              data-interactive="true"
              className="link-draw px-2 py-2 text-sm font-medium text-[#315C9B] hover:text-[#171817]"
            >
              Let&apos;s Talk
            </button>

            {isInstallable && (
              <button
                type="button"
                onClick={onInstallApp}
                data-interactive="true"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#171817] border border-[#DAD5CA] rounded-[2px] hover:border-[#171817]"
              >
                <IconDownload className="w-3.5 h-3.5 text-[#C6A64B]" />
                <span>Install</span>
              </button>
            )}
          </div>

          {/* Quiet Mono Index */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-6 mt-2 border-t border-[#DAD5CA] w-full max-w-lg font-mono text-[11px] uppercase tracking-[0.12em] text-[#52504A]">
            {['Java', 'React.js', 'Node.js', 'Docker', 'Redis', 'WebRTC'].map((tech, i) => (
              <span key={tech}>
                {tech}
                {i < 5 ? <span className="ml-4 text-[#C6A64B]">·</span> : null}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Real 360° Interactive Portrait framed inside Architectural Ink Frame (5 cols) */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-stretch">
          <div className="relative w-full aspect-[4/4.35] max-h-[540px] bg-[#0c0c0c] rounded-[2px] overflow-hidden border border-[#171817]/20">
            <CharacterCanvas />
            {/* Small architectural plate caption */}
            <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 bg-[#171817]/80 text-[#F3F0E8] font-mono text-[10px] uppercase tracking-[0.16em]">
              Interactive 360°
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#52504A]">
            <span>Plate 01 — Sidhanta Sahu</span>
            <span className="hidden sm:inline">{isMobileDevice ? 'Drag to steer gaze' : 'Move cursor for eye contact'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
