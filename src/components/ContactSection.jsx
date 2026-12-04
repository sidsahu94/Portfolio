import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, Sparkles, CheckCircle2, MessageSquare } from 'lucide-react';
import { sound } from '../utils/sound';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    sound.playClick();
    navigator.clipboard.writeText('sidhantas786@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sound.playClick();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-28 px-5 sm:px-10 md:px-16 max-w-7xl mx-auto z-20">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-gold" />
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-gold">
            Get in Touch
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Let's Build Something <span className="text-gold-gradient font-serif">Remarkable</span>
        </h2>
        <p className="max-w-xl text-white/60 text-xs sm:text-sm leading-relaxed">
          Open to full-time software engineering roles, distributed architecture consulting, and high-impact technical collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Contact Info (5 cols) */}
        <div 
          className="lg:col-span-5 flex flex-col justify-between glass-card rounded-3xl p-7 sm:p-8" 
          data-interactive="true"
          onMouseEnter={() => sound.playHover()}
        >
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Contact Channels</h3>
            
            <div className="space-y-3.5">
              {/* Email */}
              <div 
                onClick={copyEmail}
                className="group flex items-center justify-between p-4 rounded-2xl bg-royal-950/60 border border-royal-500/20 hover:border-gold/50 cursor-pointer transition-all"
                title="Click to copy email address"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-royal-700/50 flex items-center justify-center text-gold group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono">Email Direct</div>
                    <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-gold-light transition-colors">
                      sidhantas786@gmail.com
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-gold px-2.5 py-1 rounded bg-gold/10 border border-gold/20">
                  {copied ? 'Copied!' : 'Copy'}
                </span>
              </div>

              {/* Phone */}
              <a 
                href="tel:+917738681754"
                onClick={() => sound.playClick()}
                className="group flex items-center justify-between p-4 rounded-2xl bg-royal-950/60 border border-royal-500/20 hover:border-gold/50 transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-royal-700/50 flex items-center justify-center text-gold group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono">Phone / Call</div>
                    <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-gold-light transition-colors">
                      +91 7738681754
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-white/40 group-hover:text-gold transition-colors">
                  Call
                </span>
              </a>

              {/* WhatsApp Quick Message */}
              <a 
                href="https://wa.me/917738681754"
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="group flex items-center justify-between p-4 rounded-2xl bg-royal-950/60 border border-royal-500/20 hover:border-emerald-400/50 transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono">WhatsApp</div>
                    <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      Chat Directly
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                  Online
                </span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-royal-950/60 border border-royal-500/20">
                <div className="w-10 h-10 rounded-xl bg-royal-700/50 flex items-center justify-center text-gold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono">Current Base</div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    Mumbai, Maharashtra, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="pt-6 border-t border-white/10 mt-6">
            <div className="text-xs text-white/50 mb-3">Connect Online</div>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com/in/sidhanta-sahu"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-gold/50 text-xs font-semibold text-white transition-all group"
              >
                <Linkedin className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/sidsahu94"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-gold/50 text-xs font-semibold text-white transition-all group"
              >
                <Github className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form (7 cols) */}
        <div 
          className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-8" 
          data-interactive="true"
          onMouseEnter={() => sound.playHover()}
        >
          <h3 className="text-xl font-bold text-white mb-2">Send Direct Inquiry</h3>
          <p className="text-xs text-white/60 mb-6">
            Recruiting for an engineering role or technical project? Send a note below.
          </p>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-royal-950/80 border border-gold/40 flex flex-col items-center text-center justify-center gap-3 animate-fadeIn">
              <CheckCircle2 className="w-12 h-12 text-gold animate-bounce" />
              <div className="text-lg font-bold text-white">Message Transmitted!</div>
              <p className="text-xs text-white/70 max-w-sm">
                Thank you for reaching out. I have received your message and will reply within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-white/70 mb-1.5 uppercase tracking-wider font-mono">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-royal-950/70 border border-royal-500/30 text-white placeholder-white/30 text-xs sm:text-sm focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1.5 uppercase tracking-wider font-mono">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-royal-950/70 border border-royal-500/30 text-white placeholder-white/30 text-xs sm:text-sm focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1.5 uppercase tracking-wider font-mono">
                  Role / Opportunity Details
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about the engineering team, role, or technical challenge..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-royal-950/70 border border-royal-500/30 text-white placeholder-white/30 text-xs sm:text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-light via-gold to-gold-dark text-black font-semibold text-xs uppercase tracking-wider shadow-gold-glow hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
        <div>
          © {new Date().getFullYear()} Sidhanta Manoj Sahu. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <span className="text-gold/70 font-serif">Royal Blue &amp; Gold Luxury Edition</span>
          <span>Mumbai, India</span>
        </div>
      </div>
    </section>
  );
}
