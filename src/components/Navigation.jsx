import React, { useState, useEffect } from 'react';
import { IconDownload, IconMenu, IconClose } from './Icons';

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'training', label: 'Training' },
  { id: 'contact', label: 'Contact' },
];

export default function Navigation({ onOpenContact, onInstallApp, isInstallable }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY + 180;
      let current = 'hero';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) current = item.id;
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Sidhanta_Manoj_Sahu_Resume.pdf';
    link.download = 'Sidhanta_Manoj_Sahu_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 surface-nav">
      <nav className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-8 h-16" aria-label="Primary navigation">
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2.5 text-left group"
          data-interactive="true"
        >
          <span className="w-7 h-7 bg-[#801B35] text-[#FFFCF7] font-display font-bold text-xs flex items-center justify-center rounded-[2px] group-hover:bg-[#193B70] transition-colors">
            SM
          </span>
          <span className="font-sans text-[13px] font-semibold tracking-tight text-[#17151A]">
            Sidhanta Sahu
          </span>
        </button>

        <div className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                data-interactive="true"
                className={`text-[13px] font-medium pb-0.5 border-b-2 transition-colors ${
                  active
                    ? 'text-[#801B35] border-[#801B35] font-semibold'
                    : 'text-[#625C61] border-transparent hover:text-[#17151A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadResume}
            data-interactive="true"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[#17151A] border border-[#17151A]/20 hover:border-[#193B70] hover:text-[#193B70] rounded-[2px] transition-colors"
          >
            <IconDownload className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          {isInstallable && (
            <button
              type="button"
              onClick={onInstallApp}
              data-interactive="true"
              className="hidden lg:inline-flex items-center px-3 py-1.5 text-[12px] font-medium text-[#193B70] border border-[#193B70]/40 hover:border-[#193B70] rounded-[2px] transition-colors"
            >
              Install App
            </button>
          )}

          <button
            type="button"
            onClick={onOpenContact}
            data-interactive="true"
            className="btn-vfx px-4 py-1.5 text-[12px] font-semibold bg-[#801B35] text-[#FFFCF7] hover:bg-[#193B70] rounded-[2px]"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-1.5 text-[#17151A] border border-[#17151A]/20 rounded-[2px]"
          >
            {mobileMenuOpen ? <IconClose className="w-4 h-4" /> : <IconMenu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#17151A]/12 bg-[#F5F0E8] px-5 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`block w-full text-left py-2.5 text-sm font-medium border-b border-[#17151A]/10 last:border-b-0 ${
                activeSection === item.id ? 'text-[#801B35] font-semibold' : 'text-[#17151A]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              handleDownloadResume();
            }}
            className="inline-flex items-center gap-2 pt-3 text-xs font-mono uppercase tracking-wider text-[#193B70]"
          >
            <IconDownload className="w-3.5 h-3.5" />
            <span>Download Resume</span>
          </button>
        </div>
      )}
    </header>
  );
}
