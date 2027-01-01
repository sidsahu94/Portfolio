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
      <header className="fixed top-0 left-0 right-0 z-40 surface-nav">
        <nav className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-8 h-16">
          {/* Monogram */}
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2.5 text-left group"
            data-interactive="true"
          >
            <span className="w-7 h-7 bg-[#171817] text-[#F3F0E8] font-display font-bold text-xs flex items-center justify-center rounded-[2px] group-hover:bg-[#D65A3B] transition-colors">
              SS
            </span>
            <span className="font-sans text-[13px] font-semibold tracking-tight text-[#171817]">
              Sidhanta Sahu
            </span>
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-7">
            {[
              { id: 'work', label: 'Projects' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  data-interactive="true"
                  className={`text-[13px] font-medium pb-0.5 border-b transition-colors ${
                    isActive
                      ? 'text-[#171817] border-[#D65A3B]'
                      : 'text-[#52504A] border-transparent hover:text-[#171817]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDirectDownloadResume}
              data-interactive="true"
              title="Download Resume PDF"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium text-[#171817] border border-[#DAD5CA] hover:border-[#171817] rounded-[2px] transition-colors"
            >
              <IconDownload className="w-3.5 h-3.5 text-[#315C9B]" />
              <span>Resume</span>
            </button>

            {isInstallable && (
              <button
                type="button"
                onClick={onInstallApp}
                data-interactive="true"
                className="hidden lg:inline-flex items-center px-3 py-1.5 text-[13px] font-medium text-[#315C9B] border border-[#315C9B]/40 hover:border-[#315C9B] rounded-[2px] transition-colors"
              >
                Get App
              </button>
            )}

            <button
              type="button"
              onClick={onOpenContact}
              data-interactive="true"
              className="btn-vfx px-4 py-1.5 text-[13px] font-semibold bg-[#171817] text-[#F3F0E8] hover:bg-[#D65A3B] rounded-[2px]"
            >
              Say Hi
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden p-1.5 text-[#171817] border border-[#DAD5CA] rounded-[2px]"
            >
              {mobileMenuOpen ? <IconClose className="w-4 h-4" /> : <IconMenu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#DAD5CA] bg-[#F3F0E8] px-5 py-4 space-y-3">
            {[
              { id: 'work', label: 'Projects' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left py-2 text-sm font-medium text-[#171817] border-b border-[#DAD5CA]/70 last:border-b-0"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleDirectDownloadResume();
              }}
              className="inline-flex items-center gap-2 pt-1 text-xs font-mono uppercase tracking-wider text-[#315C9B]"
            >
              <IconDownload className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
}
