import React, { useState, useEffect } from 'react';
import { Menu, X, Download, FileText, Send, Smartphone } from 'lucide-react';

export default function Navigation({ onOpenContact, onOpenResume, onInstallApp, isInstallable }) {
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
        {/* Floating frosted-glass navigation pill */}
        <nav
          className="pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full glass-pill shadow-royal-gold transition-all duration-300 max-w-5xl w-full sm:w-auto"
          style={{
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          {/* Monogram / Brand Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2 group text-left transition-transform hover:scale-105"
            data-interactive="true"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-black font-serif font-bold text-[11px] sm:text-xs shadow-[0_0_12px_rgba(212,175,55,0.5)]">
              SS
            </div>
            <span className="hidden xs:inline font-sans text-xs tracking-wider uppercase font-semibold text-white/90 group-hover:text-gold transition-colors">
              Sidhanta
            </span>
          </button>

          {/* Navigation Items (Desktop & Tablet) */}
          <div className="hidden md:flex items-center gap-1 sm:gap-1.5">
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
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200
                    ${isActive 
                      ? 'text-white bg-royal-600/70 shadow-[0_0_15px_rgba(37,99,235,0.4)] border border-gold/40' 
                      : 'text-white/70 hover:text-gold-light hover:bg-white/5'}
                  `}
                >
                  [{item.label}]
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_6px_#ffd700]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Download Resume Quick Icon */}
            <button
              onClick={handleDirectDownloadResume}
              data-interactive="true"
              title="Download Resume PDF"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-medium transition-all"
            >
              <Download className="w-3 h-3 text-gold" />
              <span>Resume PDF</span>
            </button>

            {/* Install App Button if available */}
            {isInstallable && (
              <button
                onClick={onInstallApp}
                data-interactive="true"
                title="Install Portfolio as App"
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-royal-700/60 hover:bg-royal-600 border border-gold/30 text-gold-light text-[11px] font-medium transition-all"
              >
                <Smartphone className="w-3 h-3 text-gold" />
                <span>Get App</span>
              </button>
            )}

            {/* Say Hi Button */}
            <button
              onClick={onOpenContact}
              data-interactive="true"
              className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium text-black bg-gradient-to-r from-gold-light via-gold to-gold-dark hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.35)] transition-all transform hover:scale-105"
            >
              <Send className="w-3 h-3 text-black" />
              <span className="hidden xs:inline">Say Hi</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-interactive="true"
              className="md:hidden p-1.5 rounded-full text-white/80 hover:text-gold hover:bg-white/10 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-x-4 top-20 z-40 p-5 rounded-2xl glass-card border border-gold/30 shadow-royal-gold md:hidden flex flex-col gap-3"
          style={{ backdropFilter: 'blur(24px)' }}
        >
          {[
            { id: 'work', label: 'WORK' },
            { id: 'about', label: 'ABOUT' },
            { id: 'contact', label: 'CONTACT' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold tracking-wider text-white hover:text-gold hover:bg-white/5 transition-all"
            >
              [{item.label}]
            </button>
          ))}

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleDirectDownloadResume();
              }}
              className="w-full py-2.5 rounded-xl text-xs font-semibold bg-white text-black flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5 text-black" />
              <span>Download Resume PDF</span>
            </button>

            {isInstallable && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onInstallApp();
                }}
                className="w-full py-2.5 rounded-xl text-xs font-semibold bg-royal-700 text-gold-light border border-gold/40 flex items-center justify-center gap-2"
              >
                <Smartphone className="w-3.5 h-3.5 text-gold" />
                <span>Install Portfolio App</span>
              </button>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenContact) onOpenContact();
              }}
              className="w-full py-2.5 rounded-xl text-xs font-semibold bg-white/10 text-white border border-white/20 text-center"
            >
              Let's Talk
            </button>
          </div>
        </div>
      )}
    </>
  );
}
