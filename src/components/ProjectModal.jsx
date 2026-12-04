import React from 'react';
import { X, ExternalLink, Github, Layers, ShieldCheck, Cpu, Terminal, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/sound';

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#091129] border border-gold/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-royal-950/80">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider bg-royal-700/60 text-gold border border-gold/30">
              {project.badge}
            </span>
            <h2 className="text-lg font-bold text-white">{project.title}</h2>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-sm">
          <div>
            <h3 className="text-xl font-bold text-gold-light mb-1">{project.subtitle}</h3>
            <p className="text-sm text-white/75 leading-relaxed font-light">{project.description}</p>
          </div>

          {/* Architecture Highlights */}
          <div className="p-5 rounded-2xl bg-royal-950/70 border border-royal-600/30 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
              <Cpu className="w-4 h-4" />
              <span>Architectural Innovations &amp; Engineering Decisions</span>
            </div>
            <ul className="space-y-2 text-xs text-white/80 font-light">
              {project.details ? (
                project.details.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))
              ) : (
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                  <span>Production-grade containerized implementation with horizontal scaling and zero-lag rendering.</span>
                </li>
              )}
            </ul>
          </div>

          {/* Tech Stack Matrix */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white/60 mb-2.5">
              Verified Technology Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono text-gold-light bg-royal-900/80 border border-royal-500/30"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-gold-100 transition-colors shadow-lg"
            >
              <span>Launch Live Application</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-gold/50 transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-gold" />
              <span>Inspect Source Repository</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
