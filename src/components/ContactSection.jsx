import React, { useState } from 'react';
import { IconDownload, IconExternal } from './Icons';

export default function ContactSection({ onOpenLegal }) {
  const [copyStatus, setCopyStatus] = useState('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('sidhantas786@gmail.com');
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    setTimeout(() => setCopyStatus('idle'), 2500);
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Sidhanta_Manoj_Sahu_Resume.pdf';
    link.download = 'Sidhanta_Manoj_Sahu_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyLabel =
    copyStatus === 'copied' ? 'Copied to clipboard' : copyStatus === 'error' ? 'Select email manually' : 'Copy Email';

  return (
    <section
      id="contact"
      className="relative contact-jewel-bg text-[#F5F0E8] py-24 px-5 sm:px-10 md:px-16 border-t border-[#C9A34E]/35 z-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-16 border-b border-[#F5F0E8]/15">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#C9A34E]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E3C982]">
                Contact · Mumbai, India
              </span>
            </div>
            <h2 className="font-display font-bold tracking-tight leading-[1.04] text-[#FFFCF7] text-[clamp(2.35rem,5.4vw,4.5rem)]">
              Let&apos;s Build Something <em className="italic font-semibold text-gold-accent">Enduring.</em>
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-[#F5F0E8]/78 leading-relaxed">
              Open to Java Full Stack Developer roles, backend &amp; full-stack opportunities, and engineering collaborations. Reach out directly via email, LinkedIn, or GitHub.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="mailto:sidhantas786@gmail.com"
                className="btn-vfx inline-flex items-center gap-2 px-6 py-3 bg-[#C9A34E] text-[#17151A] hover:bg-[#E3C982] text-sm font-semibold rounded-[2px]"
              >
                <span>sidhantas786@gmail.com</span>
                <IconExternal className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="px-4 py-3 text-xs font-mono uppercase tracking-wider text-[#F5F0E8] border border-[#E3C982]/40 hover:border-[#E3C982] rounded-[2px] transition-colors"
              >
                {copyLabel}
              </button>
              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-wider text-[#F5F0E8] border border-[#F5F0E8]/25 hover:border-[#C9A34E] rounded-[2px] transition-colors"
              >
                <IconDownload className="w-3.5 h-3.5 text-[#E3C982]" />
                <span>Resume PDF</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 divide-y divide-[#F5F0E8]/15 border-t border-b border-[#F5F0E8]/15">
            <a
              href="tel:+917738681754"
              className="flex items-center justify-between py-4 hover:text-[#E3C982] transition-colors"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E3C982]">Phone</span>
              <span className="text-sm font-medium tabular-nums">+91 7738681754</span>
            </a>
            <a
              href="https://wa.me/917738681754"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-4 hover:text-[#E3C982] transition-colors"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E3C982]">WhatsApp</span>
              <span className="text-sm font-medium">Direct Message ↗</span>
            </a>
            <a
              href="https://linkedin.com/in/sidhanta-sahu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-4 hover:text-[#E3C982] transition-colors"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E3C982]">LinkedIn</span>
              <span className="text-sm font-medium">sidhanta-sahu ↗</span>
            </a>
            <a
              href="https://github.com/sidsahu94"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-4 hover:text-[#E3C982] transition-colors"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E3C982]">GitHub</span>
              <span className="text-sm font-medium">sidsahu94 ↗</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F5F0E8]/68 gap-4">
          <div>
            Copyright {new Date().getFullYear()} Sidhanta Manoj Sahu. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal && onOpenLegal('privacy')}
              className="link-draw text-[#E3C982]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal && onOpenLegal('terms')}
              className="link-draw text-[#E3C982]"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="link-draw text-[#FFFCF7]"
            >
              Back to Top ↑
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
