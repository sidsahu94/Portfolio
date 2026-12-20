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
        <nav className="pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 py-2.5 rounded-sm surface-nav max-w-5xl w-full sm:w-auto">
          {/* Monogram */}
          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2.5 text-left"
            data-interactive="true"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-[#c9a227] flex items-center justify-center text-[#060c1d] font-serif font-bold text-xs" aria-hidden="true">
              SS
            </div>
            <span className="font-sans text-xs tracking-wider uppercase font-semibold text-[#ede9df]">
              Sidhanta
            </span>
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {[
              { id: 'work', label: 'WORK' },
              { id: 'about', label: 'ABOUT' },
              { id: 'contact', label: 'CONTACT' },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  data-interactive="true"
                  className={`px-3.5 py-1.5 rounded-sm text-xs font-semibold tracking-wider transition-colors ${
                    isActive
                      ? 'text-[#ede9df] bg-[#12275e] border border-[#c9a227]/50'
                      : 'text-[#ede9df]/70 hover:text-[#c9a227]'
                  }`}
                >
                  [{item.label}]
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleDirectDownloadResume}
              data-interactive="true"
              title="Download Resume PDF"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#0d1c45] hover:bg-[#12275e] border border-[#c9a227]/35 text-[#ede9df] text-[11px] font-medium transition-colors"
            >
              <IconDownload className="w-3.5 h-3.5 text-[#c9a227]" />
              <span>Resume PDF</span>
            </button>

            {isInstallable && (
              <button
                onClick={onInstallApp}
                data-interactive="true"
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#12275e] hover:bg-[#18347a] border border-[#c9a227]/40 text-[#c9a227] text-[11px] font-medium transition-colors"
              >
                <span>Get App</span>
              </button>
            )}

            <button
              onClick={onOpenContact}
              data-interactive="true"
              className="px-3.5 py-1.5 rounded-sm text-xs font-semibold text-[#060c1d] bg-[#c9a227] hover:bg-[#d9b648] transition-colors"
            >
              Say Hi
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-interactive="true"
              className="md:hidden p-1.5 rounded-sm text-[#ede9df] hover:text-[#c9a227] border border-[#c9a227]/25 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <IconClose className="w-4 h-4" /> : <IconMenu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-20 z-40 p-5 rounded-sm surface-card md:hidden flex flex-col gap-2.5">
          {[
            { id: 'work', label: 'WORK' },
            { id: 'about', label: 'ABOUT' },
            { id: 'contact', label: 'CONTACT' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="w-full text-left px-4 py-2.5 rounded-sm text-sm font-semibold tracking-wider text-[#ede9df] hover:text-[#c9a227] bg-[#0d1c45]"
            >
              [{item.label}]
            </button>
          ))}

          <div className="pt-3 border-t border-[#c9a227]/20 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleDirectDownloadResume();
              }}
              className="w-full py-2.5 rounded-sm text-xs font-semibold bg-[#ede9df] text-[#060c1d] flex items-center justify-center gap-2"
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
                className="w-full py-2.5 rounded-sm text-xs font-semibold bg-[#12275e] text-[#c9a227] border border-[#c9a227]/40 text-center"
              >
                Install Portfolio App
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenContact) onOpenContact();
              }}
              className="w-full py-2.5 rounded-sm text-xs font-semibold bg-[#0d1c45] text-[#ede9df] border border-[#c9a227]/25 text-center"
            >
              Let's Talk
            </button>
          </div>
        </div>
      )}
    </>
  );
}
