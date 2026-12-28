import React, { useState } from 'react';
import TiltCard from './TiltCard';

export default function ContactSection({ onOpenLegal }) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('sidhantas786@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 px-5 sm:px-10 md:px-16 max-w-6xl mx-auto z-20">
      <div className="flex flex-col items-start mb-12 border-b border-white/10 pb-8">
        <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase text-emerald-200 bg-emerald-500/15 border border-emerald-400/35 mb-4">
          Get in Touch
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f5f1e8] mb-3">
          Let&apos;s Build Something <span className="text-gold-gradient font-serif">Reliable</span>
        </h2>
        <p className="max-w-xl text-[#f5f1e8]/75 text-xs sm:text-sm leading-relaxed">
          Open to full-time software engineering roles, full-stack projects, and technical collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Direct Contact Channels */}
        <TiltCard as="div" className="flex flex-col justify-between rounded-2xl p-6 sm:p-7" data-interactive="true" maxTilt={3}>
          <div>
            <h3 className="text-xl font-bold text-[#f5f1e8] mb-5">Direct Channels</h3>

            <div className="space-y-3">
              <button
                type="button"
                onClick={copyEmail}
                className="w-full text-left flex items-center justify-between p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#f6d87d]/50 hover:bg-white/[0.08] transition-all"
                title="Copy email address"
              >
                <div>
                  <div className="text-[11px] text-[#f6d87d] uppercase tracking-wider font-semibold">Email</div>
                  <div className="text-xs sm:text-sm font-semibold text-[#f5f1e8]">
                    sidhantas786@gmail.com
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#f6d87d] px-3 py-1 rounded-full bg-[#e2b94e]/15 border border-[#e2b94e]/35">
                  {copied ? 'Copied' : 'Copy'}
                </span>
              </button>

              <a
                href="tel:+917738681754"
                className="flex items-center justify-between p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-sky-400/50 hover:bg-white/[0.08] transition-all"
              >
                <div>
                  <div className="text-[11px] text-sky-300 uppercase tracking-wider font-semibold">Phone</div>
                  <div className="text-xs sm:text-sm font-semibold text-[#f5f1e8]">
                    +91 7738681754
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-sky-200 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/35">
                  Call
                </span>
              </a>

              <a
                href="https://wa.me/917738681754"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-emerald-400/50 hover:bg-white/[0.08] transition-all"
              >
                <div>
                  <div className="text-[11px] text-emerald-300 uppercase tracking-wider font-semibold">WhatsApp</div>
                  <div className="text-xs sm:text-sm font-semibold text-[#f5f1e8]">
                    Direct Message
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-emerald-200 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35">
                  Message
                </span>
              </a>

              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="text-[11px] text-indigo-300 uppercase tracking-wider font-semibold">Location</div>
                <div className="text-xs sm:text-sm font-semibold text-[#f5f1e8]">
                  Mumbai, Maharashtra, India
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 mt-6">
            <div className="text-xs text-[#f5f1e8]/70 mb-3">Profiles</div>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com/in/sidhanta-sahu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-vfx flex-1 text-center py-2.5 rounded-full bg-[#2d5bd1]/25 hover:bg-[#2d5bd1]/45 border border-[#5b87f5]/40 text-xs font-semibold text-[#dbe6ff]"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/sidsahu94"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-vfx flex-1 text-center py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-xs font-semibold text-[#f5f1e8]"
              >
                GitHub
              </a>
            </div>
          </div>
        </TiltCard>

        {/* Contact Form */}
        <TiltCard as="div" className="rounded-2xl p-6 sm:p-7" data-interactive="true" maxTilt={2.5}>
          <h3 className="text-xl font-bold text-[#f5f1e8] mb-2">Send Direct Inquiry</h3>
          <p className="text-xs text-[#f5f1e8]/65 mb-6">
            Hiring for an engineering role or project? Send a short note below.
          </p>

          {submitted ? (
            <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-400/35 text-center space-y-2">
              <div className="text-lg font-bold text-emerald-300">Message Received</div>
              <p className="text-xs text-[#f5f1e8]/80 max-w-sm mx-auto">
                Thank you for reaching out. Your inquiry has been noted and I will respond promptly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-[11px] font-semibold text-[#f5f1e8]/80 mb-1.5 uppercase tracking-wider">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-[#f5f1e8] placeholder-[#f5f1e8]/35 text-xs sm:text-sm focus:outline-none focus:border-[#f6d87d] focus:ring-2 focus:ring-[#f6d87d]/25 transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[11px] font-semibold text-[#f5f1e8]/80 mb-1.5 uppercase tracking-wider">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-[#f5f1e8] placeholder-[#f5f1e8]/35 text-xs sm:text-sm focus:outline-none focus:border-[#f6d87d] focus:ring-2 focus:ring-[#f6d87d]/25 transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[11px] font-semibold text-[#f5f1e8]/80 mb-1.5 uppercase tracking-wider">
                  Role or Project Details
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Share details about the role, team, or technical challenge..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-[#f5f1e8] placeholder-[#f5f1e8]/35 text-xs sm:text-sm focus:outline-none focus:border-[#f6d87d] focus:ring-2 focus:ring-[#f6d87d]/25 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-vfx btn-gold w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider"
              >
                Send Message
              </button>
            </form>
          )}
        </TiltCard>
      </div>

      {/* Footer with Privacy Policy & Terms of Service */}
      <footer className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#f5f1e8]/75 gap-4">
        <div>
          Copyright {new Date().getFullYear()} Sidhanta Manoj Sahu. All rights reserved.
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onOpenLegal && onOpenLegal('privacy')}
            className="text-[#f6d87d] hover:underline"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal && onOpenLegal('terms')}
            className="text-[#f6d87d] hover:underline"
          >
            Terms of Service
          </button>
          <span>Mumbai, India</span>
        </div>
      </footer>
    </section>
  );
}
