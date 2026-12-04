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
import TelemetryHUD from './components/TelemetryHUD';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [telemetryData, setTelemetryData] = useState({
    angleDeg: 0,
    frameIndex: 'center',
    isDeadzone: true,
    distancePx: 0,
  });

  useEffect(() => {
    // Check if running on iOS
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    setIsIos(isIosDevice);

    if (isIosDevice && !window.navigator.standalone) {
      setIsInstallable(true);
    }

    // Handle beforeinstallprompt on Chromium browsers (Android, Windows, Mac)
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
    <div className="relative min-h-screen bg-[#0c0c0c] text-white selection:bg-gold-500 selection:text-black">
      {/* Custom Magnetic Trailing Cursor */}
      <CustomCursor />

      {/* Floating Top Navigation Pill */}
      <Navigation
        onOpenContact={handleOpenContact}
        onOpenResume={() => setIsResumeOpen(true)}
        onInstallApp={handleInstallApp}
        isInstallable={isInstallable}
      />

      {/* Fullscreen Hero Section */}
      <div className="relative w-full h-screen overflow-hidden">
        {/* Full Viewport 60-120 FPS Character Canvas with Precision Kinematics */}
        <CharacterCanvas
          onTelemetryUpdate={setTelemetryData}
        />

        {/* Hero Section Overlay Content */}
        <Hero
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenContact={handleOpenContact}
          onInstallApp={handleInstallApp}
          isInstallable={isInstallable}
        />
      </div>

      {/* Live Recruiter Telemetry HUD */}
      <TelemetryHUD telemetryData={telemetryData} />

      {/* Work / Portfolio Section */}
      <div className="relative z-20 bg-gradient-to-b from-[#0c0c0c] via-royal-950 to-[#0c0c0c]">
        <WorkSection onSelectProject={setSelectedProject} />
        <AboutSection />
        <ContactSection />
      </div>

      {/* Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* PWA Install Modal */}
      <InstallModal
        isOpen={isInstallOpen}
        onClose={() => setIsInstallOpen(false)}
        onInstall={handleInstallApp}
        isIos={isIos}
      />

      {/* Project Deep Dive Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
