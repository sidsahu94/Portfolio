import React, { useState, useEffect } from 'react';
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
    <section className="relative w-full h-full min-h-screen flex flex-col justify-between p-5 sm:p-8 md:p-14 z-20 pointer-events-none select-none">
      {/* Top spacer for floating nav */}
      <div className="h-14 sm:h-16" />

      {/* Subtle Desktop Guidance */}
      <div className="pointer-events-auto absolute bottom-8 right-8 hidden lg:flex flex-col items-end gap-1 text-right">
        <div className="px-3.5 py-1.5 rounded-sm bg-[#09132e] border border-[#c9a227]/30 text-[11px] text-[#ede9df]/85">
          Interactive 360° Head Tracking
        </div>
        <p className="text-[10px] text-[#ede9df]/75 tracking-wider">
          Move cursor near face center for direct eye contact
        </p>
      </div>

      {/* Hero Typography & Actions (Bottom-Left) */}
      <div className="pointer-events-auto max-w-xl pb-4 sm:pb-6 flex flex-col items-start gap-3.5">
        <div className="flex items-center gap-2.5">
          <span className="text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-[#ede9df]/85">
            Hi, I'm
          </span>
          <span className="px-2.5 py-0.5 rounded-sm text-[10px] tracking-widest font-semibold uppercase bg-[#0d1c45] text-[#c9a227] border border-[#c9a227]/35">
            Full Stack Developer
          </span>
        </div>

        <h1 className="font-cursive text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-wide text-[#c9a227] leading-[1.08]">
          Sidhanta Sahu
        </h1>

        <p className="max-w-[340px] text-xs sm:text-sm text-[#ede9df]/85 leading-relaxed font-normal tracking-wide bg-[#09132e]/95 p-3 rounded-sm border border-[#c9a227]/25">
          Building high-performance Java and MERN architectures. Focused on real-time WebRTC/Socket systems, scalable APIs, and responsive UI engineering.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
          <div className="flex items-center rounded-sm bg-[#ede9df] text-[#060c1d] border border-[#c9a227]/40">
            <button
              onClick={onOpenResume}
              data-interactive="true"
              className="flex items-center gap-2 px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold tracking-wider hover:bg-[#d9d2c4] rounded-l-sm transition-colors"
            >
              <span>Resume</span>
              <IconArrowUpRight className="w-3.5 h-3.5 text-[#060c1d]" />
            </button>
            <button
              onClick={handleDownloadPdf}
              data-interactive="true"
              title="Download Resume PDF"
              aria-label="Download Resume PDF"
              className="px-3 py-2.5 sm:py-3 hover:bg-[#d9d2c4] border-l border-[#060c1d]/15 rounded-r-sm transition-colors"
            >
              <IconDownload className="w-3.5 h-3.5 text-[#060c1d]" />
            </button>
          </div>

          <button
            onClick={onOpenContact}
            data-interactive="true"
            className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-sm bg-[#09132e] hover:bg-[#0d1c45] text-[#ede9df] text-xs sm:text-sm font-semibold tracking-wider border border-[#c9a227]/45 transition-colors"
          >
            Let's Talk
          </button>

          {isInstallable && (
            <button
              onClick={onInstallApp}
              data-interactive="true"
              className="flex items-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-sm bg-[#12275e] hover:bg-[#18347a] text-[#c9a227] text-xs font-semibold tracking-wider border border-[#c9a227]/40 transition-colors"
            >
              <IconDownload className="w-3.5 h-3.5 text-[#c9a227]" />
              <span>Install App</span>
            </button>
          )}
        </div>

        {/* Core Tech Stack Tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 max-w-sm">
          {['Java', 'React.js', 'Node.js', 'Docker', 'Redis', 'WebRTC'].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-sm text-[10px] font-mono tracking-wider text-[#ede9df]/80 bg-[#060c1d] border border-[#355cc2]/35"
            >
              {tech}
            </span>
          ))}
        </div>

        {isMobileDevice && (
          <p className="text-[10px] text-[#c9a227]/85 pt-0.5">
            Drag finger across screen to steer gaze | Release for center eye contact
          </p>
        )}
      </div>
    </section>
  );
}
