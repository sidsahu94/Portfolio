import React, { useState, useEffect } from 'react';
import { IconDownload, IconMenu, IconClose } from './Icons';

export default function Navigation({ onOpenContact, onInstallApp, isInstallable }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const workEl = document.getElementById('work');
      const aboutEl = document.getElementById('about');
      const contactEl = document.getElementById('contact');

      if (contactEl && scrollY >= contactEl.offsetTop - 250) {
        setActiveSection('contact');
      } else if (aboutEl && scrollY >= aboutEl.offsetTop - 250) {
        setActiveSection('about');
      } else if (workEl && scrollY >= workEl.offsetTop - 250) {
        setActiveSection('work');
      } else {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDirectDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Sidhanta_Manoj_Sahu_Resume.pdf';
    link.download = 'Sidhanta_Manoj_Sahu_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <header className="fixed top-4 sm:top-6 left-0 right-0 z-40 flex items-center justify-center px-3 sm:px-6 pointer-events-none">
        <nav className="pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 px-3.5 sm:px-5 py-2 rounded-full surface-nav max-w-5xl w-full sm:w-auto">
          {/* Monogram */}
          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2.5 text-left group"
            data-interactive="true"
          >
            <div
              className="w-8 h-8 rounded-full btn-gold flex items-center justify-center text-[#070d1f] font-serif font-bold text-xs shadow-gold-glow transition-transform group-hover:scale-105"
              aria-hidden="true"
            >
              SS
            </div>
            <span className="font-sans text-xs tracking-wider uppercase font-semibold text-[#f5f1e8] group-hover:text-[#f6d87d] transition-colors">
              Sidhanta
            </span>
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.04] p-1 rounded-full border border-white/10">
            {[
              { id: 'work', label: 'Work' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  data-interactive="true"
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'text-[#070d1f] bg-gradient-to-r from-[#f6d87d] to-[#e2b94e] shadow-sm'
                      : 'text-[#f5f1e8]/75 hover:text-[#f5f1e8] hover:bg-white/[0.07]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleDirectDownloadResume}
              data-interactive="true"
              title="Download Resume PDF"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 hover:border-[#f6d87d]/45 text-[#f5f1e8] text-[11px] font-medium transition-all"
            >
              <IconDownload className="w-3.5 h-3.5 text-[#f6d87d]" />
              <span>Resume</span>
            </button>

            {isInstallable && (
              <button
                onClick={onInstallApp}
                data-interactive="true"
                className="hidden lg:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2d5bd1]/25 hover:bg-[#2d5bd1]/40 border border-[#5b87f5]/45 text-[#c8d8ff] text-[11px] font-medium transition-all"
              >
                <span>Get App</span>
              </button>
            )}

            <button
              onClick={onOpenContact}
              data-interactive="true"
              className="btn-vfx btn-gold px-4 py-1.5 rounded-full text-xs font-bold tracking-wide"
            >
              Say Hi
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-interactive="true"
              className="md:hidden p-2 rounded-full text-[#f5f1e8] hover:text-[#f6d87d] bg-white/[0.06] border border-white/15 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <IconClose className="w-4 h-4" /> : <IconMenu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-20 z-40 p-4 rounded-2xl surface-card md:hidden flex flex-col gap-2">
          {[
            { id: 'work', label: 'Work' },
            { id: 'about', label: 'About' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-wide text-[#f5f1e8] hover:text-[#f6d87d] bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 transition-colors"
            >
              {item.label}
            </button>
          ))}

          <div className="pt-3 mt-1 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleDirectDownloadResume();
              }}
              className="w-full py-2.5 rounded-xl text-xs font-bold btn-gold flex items-center justify-center gap-2"
            >
              <IconDownload className="w-3.5 h-3.5" />
              <span>Download Resume PDF</span>
            </button>

            {isInstallable && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onInstallApp();
                }}
                className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[#2d5bd1]/30 text-[#d8e3ff] border border-[#5b87f5]/40 text-center"
              >
                Install Portfolio App
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenContact) onOpenContact();
              }}
              className="w-full py-2.5 rounded-xl text-xs font-semibold bg-white/[0.07] text-[#f5f1e8] border border-white/15 text-center"
            >
              Let&apos;s Talk
            </button>
          </div>
        </div>
      )}
    </>
  );
}
