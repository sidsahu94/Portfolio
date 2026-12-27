import React, { useState, useEffect } from 'react';
import CharacterCanvas from './components/CharacterCanvas';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import InstallModal from './components/InstallModal';
import ProjectModal from './components/ProjectModal';
import LegalModal from './components/LegalModal';
import CustomCursor from './components/CustomCursor';
import PaintBrushesOverlay from './components/PaintBrushesOverlay';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);
  const [selectedProjectState, setSelectedProjectState] = useState({ project: null, tab: 'specs' });
  const [legalType, setLegalType] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    setIsIos(isIosDevice);

    if (isIosDevice && !window.navigator.standalone) {
      setIsInstallable(true);
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', () => {
      setIsInstallable(false);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstallable(false);
      }
      setDeferredPrompt(null);
    } else {
      setIsInstallOpen(true);
    }
  };

  const handleOpenContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0c0c0c] text-[#ede9df] selection:bg-[#c9a227] selection:text-[#060c1d]">
      <PaintBrushesOverlay />
      <CustomCursor />

      <Navigation
        onOpenContact={handleOpenContact}
        onInstallApp={handleInstallApp}
        isInstallable={isInstallable}
      />

      {/* Fullscreen Hero Section */}
      <main>
        <div className="relative w-full h-screen overflow-hidden bg-[#0c0c0c]">
          <CharacterCanvas />
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenContact={handleOpenContact}
            onInstallApp={handleInstallApp}
            isInstallable={isInstallable}
          />
        </div>

        {/* Lower Portfolio Sections (Solid Royal Blue & #0c0c0c Separation) */}
        <div className="relative z-20 bg-[#060c1d] border-t border-[#c9a227]/20">
          <WorkSection
            onSelectProject={(project, tab = 'specs') =>
              setSelectedProjectState({ project, tab })
            }
          />
          <AboutSection />
          <ContactSection onOpenLegal={(type) => setLegalType(type)} />
        </div>
      </main>

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <InstallModal
        isOpen={isInstallOpen}
        onClose={() => setIsInstallOpen(false)}
        onInstall={handleInstallApp}
        isIos={isIos}
      />

      <ProjectModal
        project={selectedProjectState.project}
        initialTab={selectedProjectState.tab}
        isOpen={!!selectedProjectState.project}
        onClose={() => setSelectedProjectState({ project: null, tab: 'specs' })}
      />

      <LegalModal
        type={legalType}
        isOpen={!!legalType}
        onClose={() => setLegalType(null)}
      />
    </div>
  );
}
