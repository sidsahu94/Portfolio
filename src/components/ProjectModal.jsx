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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#20201E]/70 backdrop-blur-sm"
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
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#20201E]/15 bg-[#EAE3D8]">
          <div className="flex items-center gap-3">
            {project.number && (
              <span className="font-display text-lg font-bold text-[#B84E35] tabular-nums">{project.number}</span>
            )}
            <h2 id="project-modal-title" className="font-display text-xl font-bold text-[#20201E]">
              {project.title}
            </h2>
            <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.16em] text-[#55524D]">
              · {project.badge}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`text-xs font-semibold pb-0.5 border-b-2 transition-colors ${
                activeTab === 'specs'
                  ? 'text-[#20201E] border-[#B84E35]'
                  : 'text-[#55524D] border-transparent hover:text-[#20201E]'
              }`}
            >
              Case Study
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('demo')}
              className={`text-xs font-semibold pb-0.5 border-b-2 transition-colors ${
                activeTab === 'demo'
                  ? 'text-[#20201E] border-[#B84E35]'
                  : 'text-[#55524D] border-transparent hover:text-[#20201E]'
              }`}
            >
              Live Launch
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="ml-2 p-1.5 text-[#20201E] border border-[#20201E]/25 hover:bg-[#20201E] hover:text-[#FFFEFB] transition-colors"
            >
              <IconClose className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm bg-[#FFFEFB] text-[#20201E]">
          <div className="w-full overflow-hidden border border-[#20201E]/15 bg-[#060c1d] max-h-[240px]">
            <ProjectArtwork projectId={project.id} className="max-h-[240px] object-contain" />
          </div>

          {activeTab === 'demo' ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#20201E]/15 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#315D9B]">
                    {project.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#20201E]">{project.title}</h3>
                  <p className="text-xs font-mono text-[#B84E35] break-all">{project.liveUrl}</p>
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-vfx inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#B84E35] text-[#FFFEFB] hover:bg-[#20201E]"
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
                    className={`text-left p-4 border transition-colors ${
                      checkedStep === idx
                        ? 'bg-[#EAE3D8] border-[#B84E35] text-[#20201E]'
                        : 'bg-[#F7F3EC] border-[#20201E]/12 text-[#55524D] hover:border-[#20201E]/35'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-[#B84E35] mb-1">
                      HIGHLIGHT 0{idx + 1}
                    </div>
                    <p className="text-xs leading-relaxed text-[#20201E]">{detail}</p>
                  </button>
                ))}
              </div>

              <p className="text-[11px] text-[#55524D]">
                Embedded iframe previews are blocked by target host security headers (X-Frame-Options / CSP), so launching directly opens the full live application. Free hosting tiers may take a few seconds to wake on first request.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#315D9B] mb-1">{project.subtitle}</h3>
                <p className="text-sm text-[#55524D] leading-relaxed">{project.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#20201E]/15">
                {project.problem && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B84E35] mb-1.5">Problem Solved</div>
                    <p className="text-xs text-[#20201E]/85 leading-relaxed">{project.problem}</p>
                  </div>
                )}
                {project.architecture && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#315D9B] mb-1.5">Architecture</div>
                    <p className="text-xs text-[#20201E]/85 leading-relaxed">{project.architecture}</p>
                  </div>
                )}
                {project.challenges && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#65765B] mb-1.5">Challenges</div>
                    <p className="text-xs text-[#20201E]/85 leading-relaxed">{project.challenges}</p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#20201E]/15">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#20201E] mb-3">
                  Key Engineering Details
                </div>
                <ol className="space-y-2 text-xs sm:text-sm text-[#55524D] list-decimal list-inside">
                  {(project.details || []).map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-2 text-[11px] font-mono text-[#55524D]">
                {project.tech.map((t, i) => (
                  <span key={t}>
                    {t}
                    {i < project.tech.length - 1 ? <span className="ml-3 text-[#20201E]/25">·</span> : null}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#20201E]/15 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-vfx inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#20201E] text-[#FFFEFB] hover:bg-[#B84E35]"
            >
              <span>Launch Live Application</span>
              <IconExternal className="w-3.5 h-3.5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#20201E] border border-[#20201E]/25 hover:border-[#20201E]"
            >
              <span>Inspect GitHub Profile</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
