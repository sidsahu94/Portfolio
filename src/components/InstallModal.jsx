import React from 'react';
import { X, Download, Smartphone, Laptop, Share, PlusSquare } from 'lucide-react';

export default function InstallModal({ isOpen, onClose, onInstall, isInstalled, isIos }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-md bg-[#0a122c] border border-gold/40 rounded-3xl shadow-2xl p-6 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold to-gold-dark text-black font-serif font-bold text-lg flex items-center justify-center shadow-gold-glow">
            SS
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Install Portfolio App</h3>
            <p className="text-xs text-gold/90">Instant Access on Mobile, Tablet &amp; Desktop</p>
          </div>
        </div>

        {isIos ? (
          <div className="space-y-3 py-2 text-xs text-white/80">
            <p>To install on iPhone or iPad:</p>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-royal-950/60 border border-royal-600/30">
              <Share className="w-5 h-5 text-gold shrink-0" />
              <span>1. Tap the <strong>Share</strong> button at the bottom of Safari.</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-royal-950/60 border border-royal-600/30">
              <PlusSquare className="w-5 h-5 text-gold shrink-0" />
              <span>2. Scroll down and select <strong>"Add to Home Screen"</strong>.</span>
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-2">
            <p className="text-xs text-white/70 leading-relaxed font-light">
              Install this portfolio as a native app on your device for zero-lag 60 FPS offline access, instant launch, and immersive fullscreen view.
            </p>

            <button
              onClick={() => {
                onInstall();
                onClose();
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-light via-gold to-gold-dark text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow hover:brightness-110 transition-all"
            >
              <Download className="w-4 h-4 text-black" />
              <span>Install to Device</span>
            </button>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
          <span className="flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5 text-gold" /> Mobile &amp; Tablet
          </span>
          <span className="flex items-center gap-1.5">
            <Laptop className="w-3.5 h-3.5 text-gold" /> Windows &amp; Mac
          </span>
        </div>
      </div>
    </div>
  );
}
