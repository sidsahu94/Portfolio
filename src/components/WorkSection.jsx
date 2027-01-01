import React, { useState } from 'react';
import {
  IconExternal,
  IconTrade,
  IconLayers,
  IconNetwork,
  IconLedger,
  IconChain,
  IconFeed,
} from './Icons';
import ProjectArtwork from './ProjectArtwork';
import { projects, archiveProjects } from '../data/projects';

const PROJECT_ICONS = {
  'sid-algo': IconTrade,
  'infinite-heroes': IconLayers,
  socialverse: IconNetwork,
  'bill-executive': IconLedger,
  'blockchain-voting': IconChain,
  newsexplorer: IconFeed,
};

// Distinct visual identity per project per §6 of the brief
const PROJECT_THEME = {
  'sid-algo': {
    surface: 'bg-[#101E3B] text-[#F5F0E8] border-[#C9A34E]/35',
    title: 'text-[#FFFCF7]',
    sub: 'text-[#E3C982]',
    body: 'text-[#F5F0E8]/78',
    rule: 'border-[#C9A34E]/25',
    num: 'text-[#C9A34E]',
    accent: '#C9A34E',
    cta: 'bg-[#C9A34E] text-[#17151A] hover:bg-[#E3C982]',
    ctaSec: 'border-[#E3C982]/35 text-[#F5F0E8] hover:border-[#E3C982]',
    link: 'text-[#E3C982] hover:text-[#FFFCF7]',
    tag: 'text-[#F5F0E8]/70',
    iconBg: '#193B70',
  },
  'infinite-heroes': {
    surface: 'bg-[#17151A] text-[#F5F0E8] border-[#801B35]/55',
    title: 'text-[#FFFCF7]',
    sub: 'text-[#E3C982]',
    body: 'text-[#F5F0E8]/76',
    rule: 'border-[#801B35]/40',
    num: 'text-[#801B35]',
    accent: '#801B35',
    cta: 'bg-[#801B35] text-[#FFFCF7] hover:bg-[#4C1025]',
    ctaSec: 'border-[#F5F0E8]/25 text-[#F5F0E8] hover:border-[#E3C982]',
    link: 'text-[#E3C982] hover:text-[#FFFCF7]',
    tag: 'text-[#F5F0E8]/70',
    iconBg: '#801B35',
  },
  socialverse: {
    surface: 'bg-[#FFFCF7] text-[#17151A] border-[#17151A]/16',
    title: 'text-[#17151A]',
    sub: 'text-[#801B35]',
    body: 'text-[#625C61]',
    rule: 'border-[#17151A]/15',
    num: 'text-[#801B35]',
    accent: '#801B35',
    cta: 'bg-[#801B35] text-[#FFFCF7] hover:bg-[#4C1025]',
    ctaSec: 'border-[#17151A]/25 text-[#17151A] hover:border-[#801B35]',
    link: 'text-[#193B70] hover:text-[#801B35]',
    tag: 'text-[#625C61]',
    iconBg: '#801B35',
  },
  'bill-executive': {
    surface: 'bg-[#FFFCF7] text-[#17151A] border-[#C9A34E]/45',
    title: 'text-[#17151A]',
    sub: 'text-[#801B35]',
    body: 'text-[#625C61]',
    rule: 'border-[#C9A34E]/35',
    num: 'text-[#C9A34E]',
    accent: '#C9A34E',
    cta: 'bg-[#17151A] text-[#FFFCF7] hover:bg-[#801B35]',
    ctaSec: 'border-[#17151A]/25 text-[#17151A] hover:border-[#17151A]',
    link: 'text-[#801B35] hover:text-[#17151A]',
    tag: 'text-[#625C61]',
    iconBg: '#C9A34E',
  },
  'blockchain-voting': {
    surface: 'bg-[#101E3B] text-[#F5F0E8] border-[#27866C]/45',
    title: 'text-[#FFFCF7]',
    sub: 'text-[#6ee7b7]',
    body: 'text-[#F5F0E8]/78',
    rule: 'border-[#27866C]/35',
    num: 'text-[#27866C]',
    accent: '#27866C',
    cta: 'bg-[#27866C] text-[#FFFCF7] hover:bg-[#1e6a55]',
    ctaSec: 'border-[#F5F0E8]/25 text-[#F5F0E8] hover:border-[#6ee7b7]',
    link: 'text-[#E3C982] hover:text-[#FFFCF7]',
    tag: 'text-[#F5F0E8]/70',
    iconBg: '#27866C',
  },
};

function ProjectActions({ project, theme, onSelectProject }) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 pt-4 border-t ${theme.rule}`}>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onSelectProject && onSelectProject(project, 'demo')}
          className={`btn-vfx px-4 py-2 text-xs font-semibold rounded-[2px] ${theme.cta}`}
        >
          Live Launch
        </button>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-vfx inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-[2px] border transition-colors ${theme.ctaSec}`}
        >
          <span>Open Site</span>
          <IconExternal className="w-3.5 h-3.5" />
        </a>
      </div>
      <button
        type="button"
        onClick={() => onSelectProject && onSelectProject(project, 'specs')}
        className={`link-draw text-xs font-semibold ${theme.link}`}
      >
        Case Study
      </button>
    </div>
  );
}

export default function WorkSection({ onSelectProject }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Fintech', 'Interactive / Web', 'Real-Time / Systems', 'Web3 / Blockchain'];

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  const featured = filter === 'All' ? filtered.find((p) => p.id === 'sid-algo') : null;
  const rest = featured ? filtered.filter((p) => p.id !== 'sid-algo') : filtered;

  return (
    <section id="work" className="relative py-24 px-5 sm:px-10 md:px-16 bg-[#F5F0E8] text-[#17151A] z-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#17151A]/15">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#193B70]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#193B70]">
                Project Exhibition · 01–06
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,5vw,3.8rem)] font-bold tracking-tight leading-[1.06] text-[#17151A]">
              Selected <em className="italic font-semibold text-[#801B35]">Work</em>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#625C61] leading-relaxed">
            Individually art-directed showcases featuring architectural schematics, problem statements, and verified live deployments.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              data-interactive="true"
              className={`pb-1.5 text-xs sm:text-sm font-medium border-b-2 transition-colors ${
                filter === cat
                  ? 'text-[#801B35] border-[#801B35] font-semibold'
                  : 'text-[#625C61] border-transparent hover:text-[#17151A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Exhibit 01 — Deep Sapphire & Antique Gold */}
        {featured && (() => {
          const theme = PROJECT_THEME[featured.id];
          const Icon = PROJECT_ICONS[featured.id] || IconTrade;
          return (
            <article
              className={`group rounded-[2px] border p-6 sm:p-8 lg:p-10 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center ${theme.surface}`}
              data-interactive="true"
            >
              <div className="lg:col-span-7 overflow-hidden border border-[#C9A34E]/30 bg-[#060c1d]">
                <ProjectArtwork projectId={featured.id} />
              </div>
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="p-2 text-[#FFFCF7]" style={{ backgroundColor: theme.iconBg }}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E3C982]">
                        {featured.badge}
                      </span>
                    </div>
                    <span className={`font-display text-4xl font-bold leading-none tabular-nums ${theme.num}`}>
                      {featured.number}
                    </span>
                  </div>
                  <h3 className={`font-display text-3xl sm:text-4xl font-bold mb-1 ${theme.title}`}>
                    {featured.title}
                  </h3>
                  <p className={`text-xs font-mono mb-4 tracking-wide ${theme.sub}`}>{featured.subtitle}</p>
                  <p className={`text-sm leading-relaxed mb-5 ${theme.body}`}>{featured.description}</p>
                  <div className="pl-4 border-l-2 border-[#C9A34E] text-xs text-[#F5F0E8]/85 leading-relaxed mb-5">
                    <span className="font-mono text-[#E3C982] uppercase tracking-wider text-[10px] block mb-1">
                      Problem Solved
                    </span>
                    {featured.problem}
                  </div>
                  <div className={`flex flex-wrap gap-x-3 gap-y-1 mb-6 text-[11px] font-mono ${theme.tag}`}>
                    {featured.tech.map((t, i) => (
                      <span key={t}>
                        {t}
                        {i < featured.tech.length - 1 ? <span className="ml-3 opacity-35">·</span> : null}
                      </span>
                    ))}
                  </div>
                </div>
                <ProjectActions project={featured} theme={theme} onSelectProject={onSelectProject} />
              </div>
            </article>
          );
        })()}

        {/* Asymmetric Exhibits 02–05 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8">
          {rest.map((project, idx) => {
            const theme = PROJECT_THEME[project.id] || PROJECT_THEME.socialverse;
            const Icon = PROJECT_ICONS[project.id] || IconLayers;
            const spanClass =
              idx === 0 ? 'lg:col-span-7' : idx === 1 ? 'lg:col-span-5' : idx === 2 ? 'lg:col-span-5' : 'lg:col-span-7';
            return (
              <article
                key={project.id}
                className={`group rounded-[2px] border p-5 sm:p-7 flex flex-col justify-between gap-5 transition-shadow hover:shadow-lg ${theme.surface} ${spanClass}`}
                data-interactive="true"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="p-1.5 text-[#FFFCF7]" style={{ backgroundColor: theme.iconBg }}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className={`font-mono text-[11px] uppercase tracking-[0.16em] ${theme.tag}`}>
                        {project.badge}
                      </span>
                    </div>
                    <span className={`font-display text-3xl font-bold leading-none tabular-nums ${theme.num}`}>
                      {project.number}
                    </span>
                  </div>

                  <div className="mb-5 overflow-hidden border border-black/15 bg-[#060c1d] aspect-[16/9]">
                    <ProjectArtwork projectId={project.id} />
                  </div>

                  <div className="flex flex-wrap items-baseline gap-2 mb-1">
                    <h3 className={`font-display text-2xl sm:text-[1.75rem] font-bold ${theme.title}`}>
                      {project.id === 'blockchain-voting' ? 'SECURECHAIN LEDGER' : project.title}
                    </h3>
                    {project.id === 'blockchain-voting' && (
                      <span className={`text-[11px] font-mono ${theme.tag}`}>(Blockchain Voting)</span>
                    )}
                    {project.alias && (
                      <span className={`text-[11px] font-mono ${theme.tag}`}>({project.alias})</span>
                    )}
                  </div>
                  <p className={`text-xs font-mono mb-3 tracking-wide ${theme.sub}`}>{project.subtitle}</p>
                  <p className={`text-sm leading-relaxed mb-5 ${theme.body}`}>{project.description}</p>
                </div>

                <div>
                  <div className={`flex flex-wrap gap-x-2.5 gap-y-1 mb-5 text-[11px] font-mono ${theme.tag}`}>
                    {project.tech.map((t, i) => (
                      <span key={t}>
                        {t}
                        {i < project.tech.length - 1 ? <span className="ml-2.5 opacity-35">·</span> : null}
                      </span>
                    ))}
                  </div>
                  <ProjectActions project={project} theme={theme} onSelectProject={onSelectProject} />
                </div>
              </article>
            );
          })}
        </div>

        {/* Archive Build Strip */}
        {filter === 'All' && archiveProjects.map((item) => (
          <div
            key={item.id}
            className="mt-10 py-5 border-t border-b border-[#17151A]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            data-interactive="true"
          >
            <div className="flex items-start sm:items-center gap-4">
              <span className="font-display text-2xl font-bold text-[#193B70] tabular-nums">{item.number}</span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-lg font-bold text-[#17151A]">{item.title}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#625C61]">Archive Build</span>
                </div>
                <p className="text-xs sm:text-sm text-[#625C61] mt-0.5">{item.subtitle} — {item.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw inline-flex items-center gap-1.5 text-xs font-semibold text-[#17151A]"
              >
                <span>Open Site</span>
                <IconExternal className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onSelectProject && onSelectProject(item, 'specs')}
                className="link-draw text-xs font-semibold text-[#801B35]"
              >
                Notes
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
