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

const PIGMENTS = {
  'sid-algo': '#B84E35',        // oxide
  'infinite-heroes': '#315D9B', // cobalt
  socialverse: '#65765B',       // moss
  'bill-executive': '#C58B36',  // ochre
  'blockchain-voting': '#315D9B',
};

function ProjectActions({ project, onSelectProject }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#20201E]/15">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onSelectProject && onSelectProject(project, 'demo')}
          className="btn-vfx px-4 py-2 text-xs font-semibold bg-[#20201E] text-[#FFFEFB] hover:bg-[#B84E35] transition-colors"
        >
          Live Launch
        </button>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-vfx flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#20201E] border border-[#20201E]/25 hover:border-[#20201E] bg-transparent transition-colors"
        >
          <span>Open Site</span>
          <IconExternal className="w-3.5 h-3.5" />
        </a>
      </div>
      <button
        type="button"
        onClick={() => onSelectProject && onSelectProject(project, 'specs')}
        className="link-draw text-xs font-semibold text-[#315D9B] hover:text-[#20201E]"
      >
        Read Case Study
      </button>
    </div>
  );
}

export default function WorkSection({ onSelectProject }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Fintech', 'Interactive / Web', 'Real-Time / Systems', 'Web3 / Blockchain'];

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const featured =
    filter === 'All' && filteredProjects.some((p) => p.id === 'sid-algo')
      ? filteredProjects[0]
      : null;
  const rest = featured ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section id="work" className="relative py-24 px-5 sm:px-10 md:px-16 bg-[#F7F3EC] text-[#20201E] z-20">
      <div className="max-w-6xl mx-auto">
        {/* Editorial Exhibition Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#20201E]/20">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#B84E35]" aria-hidden="true" />
              <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#B84E35]">
                Selected Works · 01–06
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.25rem,5.2vw,4rem)] font-bold tracking-tight leading-[1.06] text-[#20201E]">
              Curated <em className="italic font-semibold text-[#315D9B]">Exhibition</em>
            </h2>
          </div>

          <p className="max-w-md text-[#55524D] text-sm leading-relaxed">
            Five flagship engineering builds presented with architectural schematics, real problem narratives, and verified live deployments — plus an archived reader.
          </p>
        </div>

        {/* Minimal Print-Style Filter Bar */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-12">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                data-interactive="true"
                className={`pb-1.5 text-xs sm:text-sm font-medium transition-colors border-b-2 ${
                  active
                    ? 'text-[#20201E] border-[#B84E35] font-semibold'
                    : 'text-[#55524D] border-transparent hover:text-[#20201E]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured Exhibit 01: Full-width editorial spread */}
        {featured && (() => {
          const FeaturedIcon = PROJECT_ICONS[featured.id] || IconTrade;
          return (
            <article
              className="group exhibit-surface p-6 sm:p-8 lg:p-10 mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              data-interactive="true"
            >
              <div className="lg:col-span-7 overflow-hidden border border-[#20201E]/15 bg-[#060c1d]">
                <ProjectArtwork projectId={featured.id} />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="p-2 border border-[#20201E]/15 text-[#FFFEFB]"
                        style={{ backgroundColor: PIGMENTS[featured.id] }}
                      >
                        <FeaturedIcon className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#55524D]">
                        {featured.badge}
                      </span>
                    </div>
                    <span className="font-display text-4xl font-bold text-[#B84E35]/85 leading-none tabular-nums">
                      {featured.number}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#20201E] mb-1">
                    {featured.title}
                  </h3>
                  <p className="text-xs font-mono text-[#315D9B] mb-4 tracking-wide">
                    {featured.subtitle}
                  </p>
                  <p className="text-sm text-[#55524D] leading-relaxed mb-5">
                    {featured.description}
                  </p>

                  <div className="pl-4 border-l-2 border-[#B84E35] text-xs text-[#20201E]/85 leading-relaxed mb-5">
                    <span className="font-mono text-[#B84E35] uppercase tracking-wider text-[10px] block mb-1">
                      Problem Solved
                    </span>
                    {featured.problem}
                  </div>

                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 mb-6 text-[11px] font-mono text-[#55524D]">
                    {featured.tech.map((t, i) => (
                      <span key={t}>
                        {t}
                        {i < featured.tech.length - 1 ? <span className="ml-3 text-[#20201E]/25">·</span> : null}
                      </span>
                    ))}
                  </div>
                </div>

                <ProjectActions project={featured} onSelectProject={onSelectProject} />
              </div>
            </article>
          );
        })()}

        {/* Asymmetric Exhibition Spreads 02–05 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {rest.map((project, idx) => {
            const ProjectIcon = PROJECT_ICONS[project.id] || IconLayers;
            const pigment = PIGMENTS[project.id] || '#315D9B';
            const spanClass =
              idx === 0 ? 'lg:col-span-7' : idx === 1 ? 'lg:col-span-5' : idx === 2 ? 'lg:col-span-5' : 'lg:col-span-7';
            return (
              <article
                key={project.id}
                className={`group exhibit-surface p-5 sm:p-7 flex flex-col justify-between gap-5 ${spanClass}`}
                data-interactive="true"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="p-1.5 text-[#FFFEFB]"
                        style={{ backgroundColor: pigment }}
                      >
                        <ProjectIcon className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#55524D]">
                        {project.badge}
                      </span>
                    </div>
                    <span
                      className="font-display text-3xl font-bold leading-none tabular-nums"
                      style={{ color: pigment }}
                    >
                      {project.number}
                    </span>
                  </div>

                  <div className="mb-5 overflow-hidden border border-[#20201E]/12 bg-[#060c1d] aspect-[16/9]">
                    <ProjectArtwork projectId={project.id} />
                  </div>

                  <div className="flex flex-wrap items-baseline gap-2 mb-1">
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#20201E]">
                      {project.title}
                    </h3>
                    {project.alias && (
                      <span className="text-[11px] font-mono text-[#55524D]">({project.alias})</span>
                    )}
                  </div>
                  <p className="text-xs font-mono mb-3 tracking-wide" style={{ color: pigment }}>
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-[#55524D] leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-x-2.5 gap-y-1 mb-5 text-[11px] font-mono text-[#55524D]">
                    {project.tech.map((t, i) => (
                      <span key={t}>
                        {t}
                        {i < project.tech.length - 1 ? <span className="ml-2.5 text-[#20201E]/25">·</span> : null}
                      </span>
                    ))}
                  </div>
                  <ProjectActions project={project} onSelectProject={onSelectProject} />
                </div>
              </article>
            );
          })}
        </div>

        {/* Archive Build Rule Strip */}
        {filter === 'All' && archiveProjects.map((item) => (
          <div
            key={item.id}
            className="mt-12 pt-6 border-t border-b border-[#20201E]/20 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            data-interactive="true"
          >
            <div className="flex items-start sm:items-center gap-4">
              <span className="font-display text-2xl font-bold text-[#65765B] tabular-nums">{item.number}</span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-lg font-bold text-[#20201E]">{item.title}</span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#65765B]">
                    Archive Build
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#55524D] mt-0.5">
                  {item.subtitle} — {item.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw flex items-center gap-1.5 text-xs font-semibold text-[#20201E]"
              >
                <span>Open Site</span>
                <IconExternal className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onSelectProject && onSelectProject(item, 'specs')}
                className="link-draw text-xs font-semibold text-[#315D9B]"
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
