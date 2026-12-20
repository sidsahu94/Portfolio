import React, { useState, useEffect } from 'react';
import { IconClose, IconExternal } from './Icons';

export default function ProjectModal({ project, initialTab = 'specs', isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [iframeLoading, setIframeLoading] = useState(true);

  useEffect(() => {
    setActiveTab(initialTab || 'specs');
    setIframeLoading(true);
  }, [project, initialTab]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#060c1d]/90"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#09132e] border border-[#c9a227]/40 rounded-sm flex flex-col overflow-hidden text-[#ede9df]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#c9a227]/20 bg-[#060c1d]">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-sm text-[10px] font-semibold tracking-wider uppercase bg-[#0d1c45] text-[#c9a227] border border-[#c9a227]/30">
              {project.badge}
            </span>
            <h2 id="project-modal-title" className="text-lg font-bold text-[#ede9df]">
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-3 py-1.5 rounded-sm text-xs font-semibold border transition-colors ${
                activeTab === 'specs'
                  ? 'bg-[#c9a227] text-[#060c1d] border-[#c9a227]'
                  : 'bg-[#0d1c45] text-[#ede9df]/80 border-[#355cc2]/35'
              }`}
            >
              Architecture
            </button>
            <button
              onClick={() => {
                setIframeLoading(true);
                setActiveTab('demo');
              }}
              className={`px-3 py-1.5 rounded-sm text-xs font-semibold border transition-colors ${
                activeTab === 'demo'
                  ? 'bg-[#c9a227] text-[#060c1d] border-[#c9a227]'
                  : 'bg-[#0d1c45] text-[#ede9df]/80 border-[#355cc2]/35'
              }`}
            >
              Live Product Demo
            </button>
            <button
              onClick={onClose}
              aria-label="Close project modal"
              className="p-1.5 rounded-sm bg-[#0d1c45] hover:bg-[#12275e] border border-[#c9a227]/30 text-[#ede9df] transition-colors"
            >
              <IconClose className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm">
          {activeTab === 'demo' ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#ede9df]/75">
                <span className="font-mono">{project.liveUrl}</span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#c9a227] hover:underline font-semibold"
                >
                  <span>Open in New Tab</span>
                  <IconExternal className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative w-full h-[460px] bg-[#060c1d] border border-[#c9a227]/30 rounded-sm overflow-hidden">
                {iframeLoading && (
                  <div className="absolute inset-0 z-10 p-6 flex flex-col gap-4 bg-[#060c1d] animate-pulse">
                    <div className="h-6 w-1/3 bg-[#0d1c45]" />
                    <div className="h-4 w-2/3 bg-[#09132e]" />
                    <div className="flex-1 bg-[#09132e] border border-[#355cc2]/25" />
                  </div>
                )}
                <iframe
                  title={`${project.title} Live Product Demo`}
                  src={project.liveUrl}
                  onLoad={() => setIframeLoading(false)}
                  className="w-full h-full border-0 bg-[#0c0c0c]"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />
              </div>
              <p className="text-[11px] text-[#ede9df]/55">
                Note: Free hosting tiers may take a few seconds to wake on first load. Use "Open in New Tab" if the target host restricts iframe embedding.
              </p>
            </div>
          ) : (
            <>
              <div>
                <h3 className="text-xl font-bold text-[#c9a227] mb-1">{project.subtitle}</h3>
                <p className="text-sm text-[#ede9df]/80 leading-relaxed">{project.description}</p>
              </div>

              <div className="p-5 rounded-sm bg-[#060c1d] border border-[#355cc2]/35 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#c9a227]">
                  Architectural Decisions and Engineering Details
                </div>
                <ol className="space-y-2.5 text-xs sm:text-sm text-[#ede9df]/80 list-decimal list-inside">
                  {(project.details || []).map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#ede9df]/65 mb-2.5">
                  Technology Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-sm text-xs font-mono text-[#c9a227] bg-[#060c1d] border border-[#355cc2]/35"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-[#c9a227]/20 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-bold bg-[#ede9df] text-[#060c1d] hover:bg-[#d9d2c4] transition-colors"
            >
              <span>Launch Live Application</span>
              <IconExternal className="w-3.5 h-3.5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-bold bg-[#0d1c45] hover:bg-[#12275e] text-[#ede9df] border border-[#c9a227]/35 transition-colors"
            >
              <span>Inspect GitHub Profile</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
