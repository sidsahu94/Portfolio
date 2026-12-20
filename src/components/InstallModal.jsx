import React from 'react';
import { IconClose, IconDownload } from './Icons';

export default function InstallModal({ isOpen, onClose, onInstall, isIos }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060c1d]/90"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
    >
      <div
        className="relative w-full max-w-md bg-[#09132e] border border-[#c9a227]/40 rounded-sm p-6 text-[#ede9df]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close install dialog"
          className="absolute top-4 right-4 p-1.5 rounded-sm bg-[#0d1c45] hover:bg-[#12275e] border border-[#c9a227]/30 text-[#ede9df] transition-colors"
        >
          <IconClose className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-sm bg-[#c9a227] text-[#060c1d] font-serif font-bold text-base flex items-center justify-center">
            SS
          </div>
          <div>
            <h3 id="install-modal-title" className="text-lg font-bold text-[#ede9df]">Install Portfolio App</h3>
            <p className="text-xs text-[#c9a227]">Access across Mobile, Tablet, and Desktop</p>
          </div>
        </div>

        {isIos ? (
          <div className="space-y-3 py-2 text-xs text-[#ede9df]/80">
            <p>To install on iPhone or iPad:</p>
            <div className="p-3 rounded-sm bg-[#060c1d] border border-[#355cc2]/35">
              1. Tap the <strong>Share</strong> button in Safari.
            </div>
            <div className="p-3 rounded-sm bg-[#060c1d] border border-[#355cc2]/35">
              2. Scroll down and select <strong>"Add to Home Screen"</strong>.
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-2">
            <p className="text-xs text-[#ede9df]/75 leading-relaxed">
              Install this portfolio as an offline-capable Progressive Web App for instant launch and standalone viewing.
            </p>

            <button
              onClick={() => {
                onInstall();
                onClose();
              }}
              className="w-full py-3 rounded-sm bg-[#c9a227] hover:bg-[#d9b648] text-[#060c1d] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <IconDownload className="w-4 h-4" />
              <span>Install to Device</span>
            </button>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-[#c9a227]/20 flex items-center justify-between text-[11px] text-[#ede9df]/55">
          <span>Mobile and Tablet</span>
          <span>Windows and macOS</span>
        </div>
      </div>
    </div>
  );
}
