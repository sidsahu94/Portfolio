import React, { useState, useEffect, useCallback } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import AboutSection from './components/AboutSection';
import TrainingSection from './components/TrainingSection';
import ContactSection from './components/ContactSection';
import ProgressMarker from './components/ProgressMarker';
import ResumeModal from './components/ResumeModal';
import InstallModal from './components/InstallModal';
import ProjectModal from './components/ProjectModal';
import LegalModal from './components/LegalModal';
import CustomCursor from './components/CustomCursor';
import { projects, archiveProjects } from './data/projects';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);
  const [selectedProjectState, setSelectedProjectState] = useState({ project: null, tab: 'specs' });
  const [legalType, setLegalType] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isIos, setIsIos] = useState(false);

  // Direct URL hash support for case studies (#project=sid-algo)
  useEffect(() => {
    const allProjects = [...projects, ...archiveProjects];
    const syncFromHash = () => {
      const m = window.location.hash.match(/^#project=([a-z0-9-]+)$/);
      if (m) {
        const found = allProjects.find((p) => p.id === m[1]);
        if (found) setSelectedProjectState({ project: found, tab: 'specs' });
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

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
      if (outcome === 'accepted') setIsInstallable(false);
      setDeferredPrompt(null);
    } else {
      setIsInstallOpen(true);
    }
  };

  const handleOpenContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleOpenProject = useCallback((project, tab = 'specs') => {
    setSelectedProjectState({ project, tab });
    if (project?.id) {
      window.history.replaceState(null, '', `#project=${project.id}`);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProjectState({ project: null, tab: 'specs' });
    if (window.location.hash.startsWith('#project=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F5F0E8] text-[#17151A] selection:bg-[#801B35] selection:text-[#FFFCF7]">
      <ProgressMarker />
      <CustomCursor />

      <Navigation
        onOpenContact={handleOpenContact}
        onInstallApp={handleInstallApp}
        isInstallable={isInstallable}
      />

      <main>
        <Hero
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenContact={handleOpenContact}
          onInstallApp={handleInstallApp}
          isInstallable={isInstallable}
        />
        <WorkSection onSelectProject={handleOpenProject} />
        <AboutSection />
        <TrainingSection />
        <ContactSection onOpenLegal={(type) => setLegalType(type)} />
      </main>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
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
        onClose={handleCloseProject}
      />
      <LegalModal type={legalType} isOpen={!!legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
