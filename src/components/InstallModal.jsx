import React from 'react';
import { IconClose, IconDownload } from './Icons';

export default function InstallModal({ isOpen, onClose, onInstall, isIos }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/75 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
    >
      <div
        className="relative w-full max-w-md modal-shell rounded-3xl p-6 text-[#f5f1e8]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close install dialog"
          className="absolute top-4 right-4 p-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-[#f5f1e8] transition-colors"
        >
          <IconClose className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl btn-gold font-serif font-bold text-base flex items-center justify-center">
            SS
          </div>
          <div>
            <h3 id="install-modal-title" className="text-lg font-bold text-[#f5f1e8]">Install Portfolio App</h3>
            <p className="text-xs text-[#f6d87d]">Access across Mobile, Tablet, and Desktop</p>
          </div>
        </div>

        {isIos ? (
          <div className="space-y-3 py-2 text-xs text-[#f5f1e8]/85">
            <p>To install on iPhone or iPad:</p>
            <div className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10">
              1. Tap the <strong>Share</strong> button in Safari.
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10">
              2. Scroll down and select <strong>&quot;Add to Home Screen&quot;</strong>.
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-2">
            <p className="text-xs text-[#f5f1e8]/75 leading-relaxed">
              Install this portfolio as an offline-capable Progressive Web App for instant launch and standalone viewing.
            </p>

            <button
              onClick={() => {
                onInstall();
                onClose();
              }}
              className="btn-vfx btn-gold w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <IconDownload className="w-4 h-4" />
              <span>Install to Device</span>
            </button>
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-[#f5f1e8]/55">
          <span>Mobile and Tablet</span>
          <span>Windows and macOS</span>
        </div>
      </div>
    </div>
  );
}
