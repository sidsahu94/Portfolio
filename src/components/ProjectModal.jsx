import React, { useState, useEffect } from 'react';
import { IconClose, IconExternal } from './Icons';
import ProjectArtwork from './ProjectArtwork';

export default function ProjectModal({ project, initialTab = 'specs', isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [checkedStep, setCheckedStep] = useState(0);

  useEffect(() => {
    setActiveTab(initialTab || 'specs');
    setCheckedStep(0);
  }, [project, initialTab]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#17151A]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] modal-shell flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#17151A]/15 bg-[#F5F0E8]">
          <div className="flex items-center gap-3">
            {project.number && (
              <span className="font-display text-lg font-bold text-[#801B35] tabular-nums">{project.number}</span>
            )}
            <h2 id="project-modal-title" className="font-display text-xl font-bold text-[#17151A]">
              {project.id === 'blockchain-voting' ? 'SECURECHAIN LEDGER' : project.title}
            </h2>
            <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-[#625C61]">
              · {project.badge}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`text-xs font-semibold pb-0.5 border-b-2 transition-colors ${
                activeTab === 'specs'
                  ? 'text-[#801B35] border-[#801B35]'
                  : 'text-[#625C61] border-transparent hover:text-[#17151A]'
              }`}
            >
              Case Study
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('demo')}
              className={`text-xs font-semibold pb-0.5 border-b-2 transition-colors ${
                activeTab === 'demo'
                  ? 'text-[#801B35] border-[#801B35]'
                  : 'text-[#625C61] border-transparent hover:text-[#17151A]'
              }`}
            >
              Live Launch
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="ml-2 p-1.5 text-[#17151A] border border-[#17151A]/20 hover:bg-[#801B35] hover:text-[#FFFCF7] hover:border-[#801B35] transition-colors"
            >
              <IconClose className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm bg-[#FFFCF7] text-[#17151A]">
          {/* Project Visual Scene */}
          <div className="w-full rounded-sm overflow-hidden border border-[#355cc2]/35 bg-[#060c1d] max-h-[240px]">
            <ProjectArtwork projectId={project.id} className="max-h-[240px] object-contain" />
          </div>

          {activeTab === 'demo' ? (
            <div className="p-5 sm:p-6 rounded-sm bg-[#060c1d] border border-[#c9a227]/35 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#c9a227]/20 pb-4">
                <div className="space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded-sm text-[10px] font-mono uppercase tracking-wider bg-[#0d1c45] text-[#c9a227] border border-[#c9a227]/30">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-[#ede9df]">{project.title}</h3>
                  <p className="text-xs font-mono text-[#c9a227] break-all">{project.liveUrl}</p>
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-vfx inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-bold bg-[#c9a227] text-[#060c1d] hover:bg-[#d9b648]"
                >
                  <span>Open Live Site</span>
                  <IconExternal className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(project.details || []).map((detail, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setCheckedStep(idx)}
                    className={`text-left p-3.5 rounded-sm border transition-colors ${
                      checkedStep === idx
                        ? 'bg-[#0d1c45] border-[#c9a227]/60 text-[#ede9df]'
                        : 'bg-[#09132e] border-[#355cc2]/30 text-[#ede9df]/75 hover:border-[#c9a227]/35'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-[#c9a227] mb-1">
                      HIGHLIGHT 0{idx + 1}
                    </div>
                    <p className="text-xs leading-relaxed">{detail}</p>
                  </button>
                ))}
              </div>

              <p className="text-[11px] text-[#ede9df]/60">
                Embedded iframe previews are disabled by host security headers (X-Frame-Options / CSP), so launching directly in a new tab opens the full live application. Free hosting tiers may take a few seconds to wake on first request.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <h3 className="text-xl font-bold text-[#c9a227] mb-1">{project.subtitle}</h3>
                <p className="text-sm text-[#ede9df]/80 leading-relaxed">{project.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.problem && (
                  <div className="p-4 rounded-sm bg-[#060c1d] border border-[#355cc2]/35 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#c9a227]">Problem Solved</div>
                    <p className="text-xs text-[#ede9df]/80 leading-relaxed">{project.problem}</p>
                  </div>
                )}
                {project.architecture && (
                  <div className="p-4 rounded-sm bg-[#060c1d] border border-[#355cc2]/35 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#c9a227]">Architecture</div>
                    <p className="text-xs text-[#ede9df]/80 leading-relaxed">{project.architecture}</p>
                  </div>
                )}
                {project.challenges && (
                  <div className="p-4 rounded-sm bg-[#060c1d] border border-[#355cc2]/35 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#c9a227]">Challenges</div>
                    <p className="text-xs text-[#ede9df]/80 leading-relaxed">{project.challenges}</p>
                  </div>
                )}
              </div>

              <div className="p-5 rounded-sm bg-[#060c1d] border border-[#355cc2]/35 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#c9a227]">
                  Key Engineering Details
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
            </div>
          )}

          <div className="pt-4 border-t border-[#c9a227]/20 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-vfx flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-bold bg-[#ede9df] text-[#060c1d] hover:bg-[#d9d2c4]"
            >
              <span>Launch Live Application</span>
              <IconExternal className="w-3.5 h-3.5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-vfx flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-bold bg-[#0d1c45] hover:bg-[#12275e] text-[#ede9df] border border-[#c9a227]/35"
            >
              <span>Inspect GitHub Profile</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
