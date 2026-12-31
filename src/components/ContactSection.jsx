import React, { useState } from 'react';

export default function ContactSection({ onOpenLegal }) {
  const [copyStatus, setCopyStatus] = useState('idle');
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
    <section id="contact" className="relative py-24 px-5 sm:px-10 md:px-16 bg-[#F7F3EC] text-[#20201E] border-t border-[#20201E]/15 z-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#20201E]/20">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#65765B]" aria-hidden="true" />
              <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#65765B]">
                Contact Studio
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[#20201E]">
              Let&apos;s Build Something <em className="italic font-semibold text-[#B84E35]">Reliable</em>
            </h2>
          </div>
          <p className="max-w-md text-[#55524D] text-sm leading-relaxed">
            Open to full-time software engineering roles, full-stack projects, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Channels — open editorial ledger rows */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-2xl font-bold text-[#20201E]">Direct Channels</h3>

            <div className="divide-y divide-[#20201E]/15 border-t border-b border-[#20201E]/15">
              <button
                type="button"
                onClick={copyEmail}
                className="w-full text-left flex items-center justify-between py-4 hover:bg-[#EAE3D8]/60 px-2 -mx-2 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#B84E35]"
                aria-label="Copy email address sidhantas786@gmail.com"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B84E35]">Email</div>
                  <div className="text-sm font-semibold text-[#20201E] break-all">
                    sidhantas786@gmail.com
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#315D9B] shrink-0 ml-3">{copyLabel}</span>
              </button>

              <a
                href="tel:+917738681754"
                className="flex items-center justify-between py-4 hover:bg-[#EAE3D8]/60 px-2 -mx-2 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#B84E35]"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B84E35]">Phone</div>
                  <div className="text-sm font-semibold text-[#20201E] tabular-nums">+91 7738681754</div>
                </div>
                <span className="text-[11px] font-mono text-[#55524D] shrink-0 ml-3">Call</span>
              </a>

              <a
                href="https://wa.me/917738681754"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 hover:bg-[#EAE3D8]/60 px-2 -mx-2 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#B84E35]"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B84E35]">WhatsApp</div>
                  <div className="text-sm font-semibold text-[#20201E]">Direct Message</div>
                </div>
                <span className="text-[11px] font-mono text-[#55524D] shrink-0 ml-3">Message</span>
              </a>

              <div className="py-4 px-2 -mx-2">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B84E35]">Location</div>
                <div className="text-sm font-semibold text-[#20201E]">Mumbai, Maharashtra, India</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              <a
                href="https://linkedin.com/in/sidhanta-sahu"
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw text-sm font-semibold text-[#315D9B]"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/sidsahu94"
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw text-sm font-semibold text-[#20201E]"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Inquiry Form on crisp paper sheet */}
          <div className="lg:col-span-7 exhibit-surface p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-[#20201E] mb-1.5">Send Direct Inquiry</h3>
            <p className="text-xs text-[#55524D] mb-6">
              Hiring for an engineering role or project? Send a short note below.
            </p>

            {submitted ? (
              <div className="py-10 border-t border-b border-[#65765B]/45 space-y-2" role="status" aria-live="polite">
                <div className="font-display text-2xl font-bold text-[#65765B]">Message Received</div>
                <p className="text-sm text-[#55524D] max-w-md">
                  Thank you for reaching out. Your inquiry has been noted and I will respond promptly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="link-draw mt-2 text-xs font-semibold text-[#20201E]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#55524D] mb-1.5">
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
                      className="scroll-mt-24 w-full px-3.5 py-2.5 bg-[#F7F3EC] border border-[#20201E]/25 text-[#20201E] placeholder-[#55524D]/60 text-base sm:text-sm focus:outline-none focus:border-[#B84E35] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#55524D] mb-1.5">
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
                      className="scroll-mt-24 w-full px-3.5 py-2.5 bg-[#F7F3EC] border border-[#20201E]/25 text-[#20201E] placeholder-[#55524D]/60 text-base sm:text-sm focus:outline-none focus:border-[#B84E35] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#55524D] mb-1.5">
                    Role or Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Share details about the role, team, or technical challenge..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="scroll-mt-24 w-full px-3.5 py-2.5 bg-[#F7F3EC] border border-[#20201E]/25 text-[#20201E] placeholder-[#55524D]/60 text-base sm:text-sm focus:outline-none focus:border-[#B84E35] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-vfx px-7 py-3 bg-[#20201E] hover:bg-[#B84E35] text-[#FFFEFB] font-semibold text-xs uppercase tracking-[0.16em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B84E35]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-[#20201E]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#55524D] gap-4">
          <div>
            Copyright {new Date().getFullYear()} Sidhanta Manoj Sahu. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal && onOpenLegal('privacy')}
              className="link-draw text-[#20201E] font-medium"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal && onOpenLegal('terms')}
              className="link-draw text-[#20201E] font-medium"
            >
              Terms of Service
            </button>
            <span>Mumbai, India</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
