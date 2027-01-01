import React, { useState } from 'react';
import TiltCard from './TiltCard';

export default function ContactSection({ onOpenLegal }) {
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle' | 'copied' | 'error'
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('sidhantas786@gmail.com');
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    setTimeout(() => setCopyStatus('idle'), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const copyLabel =
    copyStatus === 'copied' ? 'Copied' : copyStatus === 'error' ? 'Select email' : 'Copy';

  return (
    <section id="contact" className="relative py-24 px-5 sm:px-10 md:px-16 max-w-6xl mx-auto z-20">
      <div className="flex flex-col items-start mb-12 border-b border-[#c9a227]/20 pb-8">
        <span className="text-xs font-semibold tracking-[0.28em] uppercase text-[#c9a227] mb-2">
          Get in Touch
        </span>
        <h2 className="text-[clamp(1.75rem,4.5vw,3rem)] font-bold tracking-tight text-[#ede9df] mb-3 leading-[1.12]">
          Let&apos;s Build Something <span className="text-emerald-gold font-serif">Reliable</span>
        </h2>
        <p className="max-w-xl text-[#ede9df]/75 text-xs sm:text-sm leading-relaxed">
          Open to full-time software engineering roles, full-stack projects, and technical collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Direct Contact Channels — flat hairline rows (no nested cards-inside-cards) */}
        <TiltCard as="div" className="flex flex-col justify-between rounded-sm p-6 sm:p-7" data-interactive="true" maxTilt={2.5}>
          <div>
            <h3 className="text-xl font-bold text-[#ede9df] mb-5">Direct Channels</h3>

            <div className="divide-y divide-[#355cc2]/25 border-t border-b border-[#355cc2]/25">
              <button
                type="button"
                onClick={copyEmail}
                className="w-full text-left flex items-center justify-between py-4 hover:bg-white/[0.03] px-1 -mx-1 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227]"
                title="Copy email address"
                aria-label="Copy email address sidhantas786@gmail.com"
              >
                <div>
                  <div className="text-[11px] text-[#c9a227] uppercase tracking-wider font-mono">Email</div>
                  <div className="text-xs sm:text-sm font-semibold text-[#ede9df] break-all">
                    sidhantas786@gmail.com
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#c9a227] shrink-0 ml-3">
                  {copyLabel}
                </span>
              </button>

              <a
                href="tel:+917738681754"
                className="flex items-center justify-between py-4 hover:bg-white/[0.03] px-1 -mx-1 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227]"
              >
                <div>
                  <div className="text-[11px] text-[#c9a227] uppercase tracking-wider font-mono">Phone</div>
                  <div className="text-xs sm:text-sm font-semibold text-[#ede9df] tabular-nums">
                    +91 7738681754
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#ede9df]/70 shrink-0 ml-3">
                  Call
                </span>
              </a>

              <a
                href="https://wa.me/917738681754"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 hover:bg-white/[0.03] px-1 -mx-1 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227]"
              >
                <div>
                  <div className="text-[11px] text-[#c9a227] uppercase tracking-wider font-mono">WhatsApp</div>
                  <div className="text-xs sm:text-sm font-semibold text-[#ede9df]">
                    Direct Message
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#ede9df]/70 shrink-0 ml-3">
                  Message
                </span>
              </a>

              <div className="py-4 px-1 -mx-1">
                <div className="text-[11px] text-[#c9a227] uppercase tracking-wider font-mono">Location</div>
                <div className="text-xs sm:text-sm font-semibold text-[#ede9df]">
                  Mumbai, Maharashtra, India
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6">
            <div className="text-xs text-[#ede9df]/70 mb-3">Profiles</div>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com/in/sidhanta-sahu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-vfx flex-1 text-center py-2.5 rounded-sm bg-[#0d1c45] hover:bg-[#12275e] border border-[#c9a227]/35 text-xs font-semibold text-[#ede9df] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227]"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/sidsahu94"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-vfx flex-1 text-center py-2.5 rounded-sm bg-[#0d1c45] hover:bg-[#12275e] border border-[#c9a227]/35 text-xs font-semibold text-[#ede9df] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227]"
              >
                GitHub
              </a>
            </div>
          </div>
        </TiltCard>

        {/* Contact Form — iOS-safe 16px mobile inputs + scroll-mt-24 for keyboard visibility */}
        <TiltCard as="div" className="rounded-sm p-6 sm:p-7" data-interactive="true" maxTilt={2}>
          <h3 className="text-xl font-bold text-[#ede9df] mb-2">Send Direct Inquiry</h3>
          <p className="text-xs text-[#ede9df]/70 mb-6">
            Hiring for an engineering role or project? Send a short note below.
          </p>

          {submitted ? (
            <div
              className="py-10 px-4 border-t border-b border-[#c9a227]/40 text-left space-y-2"
              role="status"
              aria-live="polite"
            >
              <div className="text-lg font-bold text-[#c9a227]">Message Received</div>
              <p className="text-xs sm:text-sm text-[#ede9df]/80 max-w-sm">
                Thank you for reaching out. Your inquiry has been noted and I will respond promptly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs font-semibold text-[#c9a227] underline underline-offset-4 hover:text-[#ede9df]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-[11px] font-medium text-[#ede9df]/80 mb-1.5 uppercase tracking-wider font-mono">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="scroll-mt-24 w-full px-4 py-3 rounded-sm bg-[#060c1d] border border-[#355cc2]/40 text-[#ede9df] placeholder-[#ede9df]/40 text-base sm:text-sm focus:outline-none focus:border-[#c9a227] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[11px] font-medium text-[#ede9df]/80 mb-1.5 uppercase tracking-wider font-mono">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="scroll-mt-24 w-full px-4 py-3 rounded-sm bg-[#060c1d] border border-[#355cc2]/40 text-[#ede9df] placeholder-[#ede9df]/40 text-base sm:text-sm focus:outline-none focus:border-[#c9a227] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[11px] font-medium text-[#ede9df]/80 mb-1.5 uppercase tracking-wider font-mono">
                  Role or Project Details
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Share details about the role, team, or technical challenge..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="scroll-mt-24 w-full px-4 py-3 rounded-sm bg-[#060c1d] border border-[#355cc2]/40 text-[#ede9df] placeholder-[#ede9df]/40 text-base sm:text-sm focus:outline-none focus:border-[#c9a227] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-vfx w-full py-3.5 rounded-sm bg-[#c9a227] hover:bg-[#d9b648] text-[#060c1d] font-semibold text-xs uppercase tracking-wider focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ede9df]"
              >
                Send Message
              </button>
            </form>
          )}
        </TiltCard>
      </div>

      {/* Footer with Privacy Policy & Terms of Service */}
      <footer className="mt-20 pt-8 border-t border-[#c9a227]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#ede9df]/75 gap-4">
        <div>
          Copyright {new Date().getFullYear()} Sidhanta Manoj Sahu. All rights reserved.
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onOpenLegal && onOpenLegal('privacy')}
            className="text-[#c9a227] hover:underline focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227]"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal && onOpenLegal('terms')}
            className="text-[#c9a227] hover:underline focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227]"
          >
            Terms of Service
          </button>
          <span>Mumbai, India</span>
        </div>
      </footer>
    </section>
  );
}
