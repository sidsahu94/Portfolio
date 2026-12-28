import React from 'react';
import { IconClose } from './Icons';

export default function LegalModal({ type, isOpen, onClose }) {
  if (!isOpen || !type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#030712]/75 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] modal-shell rounded-3xl flex flex-col overflow-hidden text-[#f5f1e8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.03]">
          <div>
            <h2 id="legal-modal-title" className="text-base font-bold text-[#f5f1e8] tracking-wide uppercase">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h2>
            <p className="text-xs text-[#f6d87d] mt-0.5">
              Effective Date: December 2026 | Sidhanta Manoj Sahu
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close legal dialog"
            className="p-2 bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-[#f5f1e8] rounded-full transition-colors"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs sm:text-sm leading-relaxed text-[#f5f1e8]/80">
          {isPrivacy ? (
            <>
              <section className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f6d87d]">1. Data Collection and Tracking</h3>
                <p>
                  This portfolio operates without third-party advertising cookies, behavioral profiling trackers, or hidden analytics beacons. Pointer coordinates used for the interactive character canvas are processed strictly in-memory inside your browser session and are never transmitted or stored.
                </p>
              </section>
              <section className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f6d87d]">2. Contact Form and Inquiries</h3>
                <p>
                  Information you enter in the contact inquiry form (name, email address, and project message) or send via direct email (`sidhantas786@gmail.com`) is used solely to respond to recruitment, engineering, or collaboration requests.
                </p>
              </section>
              <section className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f6d87d]">3. Offline Caching and PWA Storage</h3>
                <p>
                  When enabled, the service worker (`sw.js`) caches static portfolio assets (WebP frames, application scripts, and the resume PDF) locally on your device to deliver fast offline access. You may clear this cache at any time through your browser site settings.
                </p>
              </section>
              <section className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f6d87d]">4. External Links and Live Demos</h3>
                <p>
                  Embedded project demos and external links (GitHub, LinkedIn, Vercel, Render) are governed by their respective platforms&apos; privacy notices once opened or interacted with.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f6d87d]">1. Acceptance of Terms</h3>
                <p>
                  By accessing or using this portfolio website, downloading the resume PDF, or installing the Progressive Web App, you agree to comply with these Terms of Service.
                </p>
              </section>
              <section className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f6d87d]">2. Intellectual Property</h3>
                <p>
                  All original portrait media, extracted animation frames, interface design, custom source code, and written project documentation are the intellectual property of Sidhanta Manoj Sahu unless otherwise licensed in linked open-source repositories.
                </p>
              </section>
              <section className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f6d87d]">3. Acceptable Use</h3>
                <p>
                  You may view, print, and download the Curriculum Vitae for legitimate hiring, evaluation, or collaboration purposes. Automated scraping, redistribution of portrait assets, or misuse of contact channels for spam is prohibited.
                </p>
              </section>
              <section className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f6d87d]">4. Disclaimer of Warranties</h3>
                <p>
                  Live project demonstrations hosted on third-party tiers (Vercel and Render) are provided &quot;as is&quot; for showcase purposes and may experience cold-start latency or temporary unavailability.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
