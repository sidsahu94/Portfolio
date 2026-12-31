import React, { useState, useEffect, useCallback } from 'react';
import CharacterCanvas from './components/CharacterCanvas';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import SunsetFinale from './components/SunsetFinale';
import ResumeModal from './components/ResumeModal';
import InstallModal from './components/InstallModal';
import ProjectModal from './components/ProjectModal';
import LegalModal from './components/LegalModal';
import CustomCursor from './components/CustomCursor';
import PaintBrushesOverlay from './components/PaintBrushesOverlay';
import PaintControlTray from './components/PaintControlTray';
import ProgressMarker from './components/ProgressMarker';
import { paintSound } from './utils/PaintSound';
import { projects, archiveProjects } from './data/projects';

const SPEEDS = [1, 2, 0.5];

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);
  const [selectedProjectState, setSelectedProjectState] = useState({ project: null, tab: 'specs' });
  const [legalType, setLegalType] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [paintPaused, setPaintPaused] = useState(false);
  const [paintSpeed, setPaintSpeed] = useState(1);
  const [paintSoundOn, setPaintSoundOn] = useState(false);
  const [paintReplayKey, setPaintReplayKey] = useState(0);
  const [paintProgress, setPaintProgress] = useState([0, 0]);
  const [isInputFocused, setIsInputFocused] = useState(false);

  // Yield fixed floating PaintControlTray when a mobile/desktop input is focused (Mistake 09)
  useEffect(() => {
    const onFocusIn = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        setIsInputFocused(true);
      }
    };
    const onFocusOut = () => setIsInputFocused(false);
    window.addEventListener('focusin', onFocusIn);
    window.addEventListener('focusout', onFocusOut);
    return () => {
      window.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const handleTogglePause = useCallback(() => setPaintPaused((p) => !p), []);
  const handleCycleSpeed = useCallback(() => {
    setPaintSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length]);
  }, []);
  const handleToggleSound = useCallback(() => {
    setPaintSoundOn(paintSound.toggle());
  }, []);
  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPaintPaused(false);
    setPaintReplayKey((k) => k + 1);
  }, []);
  const handleToggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }, []);
  const handlePaintActivity = useCallback((activity, t) => {
    paintSound.update(activity, t);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key.toLowerCase();
      if (k === ' ' && (tag === 'BODY' || tag === 'HTML')) {
        e.preventDefault();
        handleTogglePause();
      } else if (k === 's') {
        handleCycleSpeed();
      } else if (k === 'm') {
        handleToggleSound();
      } else if (k === 'r') {
        handleReplay();
      } else if (k === 'f') {
        handleToggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleTogglePause, handleCycleSpeed, handleToggleSound, handleReplay, handleToggleFullscreen]);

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

  // Direct URL hash support for case studies (#project=sid-algo) + browser Back/Forward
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
    <div className="relative min-h-screen bg-[#0c0c0c] text-[#ede9df] selection:bg-[#B84E35] selection:text-[#FFFEFB]">
      <ProgressMarker />
      <PaintBrushesOverlay
        paused={paintPaused}
        speed={paintSpeed}
        replayKey={paintReplayKey}
        onProgress={setPaintProgress}
        onActivity={handlePaintActivity}
      />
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

        {/* Gallery Exhibition Sections (Pigment / Archive / Signal paper system) */}
        <div className="relative z-20 bg-[#F7F3EC] text-[#20201E]">
          <WorkSection onSelectProject={handleOpenProject} />
          <AboutSection />
          <ContactSection onOpenLegal={(type) => setLegalType(type)} />
          <SunsetFinale onBackToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        </div>
      </main>

      <PaintControlTray
        progress={paintProgress}
        paused={paintPaused}
        speed={paintSpeed}
        soundOn={paintSoundOn}
        hidden={isInputFocused}
        onTogglePause={handleTogglePause}
        onCycleSpeed={handleCycleSpeed}
        onToggleSound={handleToggleSound}
        onReplay={handleReplay}
        onToggleFullscreen={handleToggleFullscreen}
      />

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
        onClose={handleCloseProject}
      />

      <LegalModal
        type={legalType}
        isOpen={!!legalType}
        onClose={() => setLegalType(null)}
      />
    </div>
  );
}
