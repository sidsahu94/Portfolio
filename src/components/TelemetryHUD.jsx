import React, { useState, useEffect } from 'react';
import { Activity, Eye, Zap, Volume2, VolumeX, ChevronDown, ChevronUp } from 'lucide-react';
import { sound } from '../utils/sound';

export default function TelemetryHUD({ telemetryData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animId;

    const measureFps = (now) => {
      frameCount++;
      if (now >= lastTime + 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(measureFps);
    };

    animId = requestAnimationFrame(measureFps);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleToggleSound = (e) => {
    e.stopPropagation();
    const muted = sound.toggleMute();
    setIsMuted(muted);
    if (!muted) sound.playClick();
  };

  const {
    angleDeg = 0,
    frameIndex = 'center',
    isDeadzone = true,
    distancePx = 0,
  } = telemetryData || {};

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden sm:flex flex-col items-end pointer-events-auto">
      {/* Expanded HUD View */}
      {isOpen ? (
        <div 
          className="mb-2 p-4 rounded-2xl glass-card border border-gold/40 shadow-royal-gold w-64 text-xs text-white space-y-2.5 animate-fadeIn"
          style={{ backdropFilter: 'blur(20px)' }}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-mono text-gold font-bold tracking-wider uppercase flex items-center gap-1.5 text-[11px]">
              <Activity className="w-3.5 h-3.5 text-gold animate-pulse" />
              Kinematic Telemetry
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleToggleSound}
                className="p-1 rounded-md bg-white/5 hover:bg-white/15 text-white/70 hover:text-gold transition-colors"
                title={isMuted ? "Unmute Audio" : "Mute Audio"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-gold" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-md bg-white/5 hover:bg-white/15 text-white/70 hover:text-gold transition-colors"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="bg-royal-950/70 p-2 rounded-xl border border-royal-600/30">
              <div className="text-white/40 text-[9px] uppercase font-mono">Render Rate</div>
              <div className="font-mono font-bold text-emerald-400 mt-0.5">{fps} FPS</div>
            </div>
            <div className="bg-royal-950/70 p-2 rounded-xl border border-royal-600/30">
              <div className="text-white/40 text-[9px] uppercase font-mono">Response Lag</div>
              <div className="font-mono font-bold text-gold-light mt-0.5">~32 ms</div>
            </div>
            <div className="bg-royal-950/70 p-2 rounded-xl border border-royal-600/30">
              <div className="text-white/40 text-[9px] uppercase font-mono">Current Pose</div>
              <div className="font-mono font-bold text-white mt-0.5 truncate">
                {isDeadzone ? 'CENTER' : `f_${frameIndex.toString().padStart(2, '0')}`}
              </div>
            </div>
            <div className="bg-royal-950/70 p-2 rounded-xl border border-royal-600/30">
              <div className="text-white/40 text-[9px] uppercase font-mono">Heading Angle</div>
              <div className="font-mono font-bold text-white mt-0.5">
                {isDeadzone ? '0.0°' : `${Math.round(angleDeg)}°`}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-white/50 pt-1 border-t border-white/5">
            <span className="flex items-center gap-1">
              <Zap className="w-2.5 h-2.5 text-gold" /> Critically Damped
            </span>
            <span className="font-mono text-emerald-400">● 60 FPS Lock</span>
          </div>
        </div>
      ) : null}

      {/* Collapsed Pill Button */}
      <button
        onClick={() => {
          sound.playClick();
          setIsOpen(!isOpen);
        }}
        data-interactive="true"
        className="flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-gold/30 hover:border-gold shadow-gold-glow text-[11px] text-white/90 hover:text-white transition-all transform hover:scale-105"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="font-mono text-gold-light font-medium">{fps} FPS</span>
        <span className="text-white/40">•</span>
        <span className="text-white/70">{isDeadzone ? 'Eye Contact' : `${Math.round(angleDeg)}°`}</span>
        {isOpen ? <ChevronDown className="w-3 h-3 text-gold" /> : <ChevronUp className="w-3 h-3 text-gold" />}
      </button>
    </div>
  );
}
