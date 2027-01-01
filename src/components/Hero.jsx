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

  return (
    <section
      id="hero"
      className="relative w-full min-h-[96svh] bg-[#F5F0E8] text-[#17151A] pt-24 pb-16 px-5 sm:px-8 md:px-12 flex items-center border-b border-[#17151A]/12"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Instant First-Paint Professional Identity (7 cols) */}
        <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col items-start gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-8 h-[2px] bg-[#801B35]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#801B35] font-medium">
              Sidhanta Manoj Sahu · Java Full Stack Developer
            </span>
          </div>

          <h1 className="font-display font-bold tracking-[-0.025em] leading-[1.02] text-[#17151A] text-[clamp(2.6rem,6vw,5.1rem)]">
            Engineering Ideas
            <br />
            Into <em className="italic font-semibold text-[#193B70]">Experiences.</em>
          </h1>

          <p className="max-w-xl font-sans text-[16px] sm:text-[18px] leading-relaxed text-[#625C61]">
            Java Full Stack Developer building scalable applications, reliable backend systems and thoughtful digital experiences — with strengths in MERN, REST APIs, Android development, and real-time web architecture.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-[2px] overflow-hidden border border-[#801B35]">
              <button
                type="button"
                onClick={onOpenResume}
                data-interactive="true"
                className="btn-vfx inline-flex items-center gap-2 px-5 py-3 bg-[#801B35] text-[#FFFCF7] hover:bg-[#4C1025] text-sm font-semibold"
              >
                <span>Resume</span>
                <IconArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleDownloadPdf}
                data-interactive="true"
                title="Download Resume PDF"
                aria-label="Download Resume PDF"
                className="px-3.5 py-3 bg-[#FFFCF7] text-[#801B35] hover:bg-[#EAE3D8] transition-colors border-l border-[#801B35]/30"
              >
                <IconDownload className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              data-interactive="true"
              className="btn-vfx px-6 py-3 rounded-[2px] bg-[#193B70] text-[#FFFCF7] hover:bg-[#101E3B] text-sm font-semibold"
            >
              Get in Touch
            </button>

            {isInstallable && (
              <button
                type="button"
                onClick={onInstallApp}
                data-interactive="true"
                className="px-4 py-3 text-xs font-mono uppercase tracking-wider text-[#17151A] border border-[#17151A]/25 hover:border-[#C9A34E] rounded-[2px] transition-colors"
              >
                Install App
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-6 mt-2 border-t border-[#17151A]/15 w-full max-w-lg font-mono text-[11px] uppercase tracking-[0.12em] text-[#625C61]">
            {['Java', 'JDBC', 'REST APIs', 'React', 'MySQL', 'Android'].map((item, i) => (
              <span key={item}>
                {item}
                {i < 5 ? <span className="ml-4 text-[#C9A34E]">·</span> : null}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Real Portrait (Immediate First Paint, Zero Blocking Loader) */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-stretch">
          <div className="relative w-full aspect-[4/4.35] max-h-[520px] bg-[#0c0c0c] rounded-[2px] overflow-hidden border-2 border-[#C9A34E]/60">
            <CharacterCanvas />
            <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 bg-[#101E3B]/90 border border-[#C9A34E]/45 text-[#E3C982] font-mono text-[10px] uppercase tracking-[0.16em]">
              360° Interactive
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#625C61]">
            <span>Sidhanta Manoj Sahu · Mumbai</span>
            <span className="hidden sm:inline">{isMobileDevice ? 'Drag to steer gaze' : 'Move cursor for eye contact'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
