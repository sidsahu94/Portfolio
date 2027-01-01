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
import TiltCard from './TiltCard';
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

function ProjectActions({ project, onSelectProject }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#c9a227]/15">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onSelectProject && onSelectProject(project, 'demo')}
          className="btn-vfx px-3.5 py-2 rounded-sm text-xs font-semibold bg-[#ede9df] text-[#060c1d] hover:bg-[#d9d2c4]"
        >
          Live Launch
        </button>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-vfx flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs font-semibold bg-[#0d1c45] hover:bg-[#12275e] text-[#ede9df] border border-[#c9a227]/35"
        >
          <span>Open Site</span>
          <IconExternal className="w-3.5 h-3.5 text-[#c9a227]" />
        </a>
      </div>
      <button
        type="button"
        onClick={() => onSelectProject && onSelectProject(project, 'specs')}
        className="text-xs font-semibold text-[#c9a227] hover:text-[#ede9df] underline underline-offset-4 transition-colors"
      >
        Case Study
      </button>
    </div>
  );
}

export default function WorkSection({ onSelectProject }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Fintech', 'Interactive / Web', 'Real-Time / Systems', 'Web3 / Blockchain'];

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const featured = filteredProjects.find((p) => p.id === 'sid-algo') && filter === 'All'
    ? filteredProjects[0]
    : null;
  const rest = featured ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section id="work" className="relative py-24 px-5 sm:px-10 md:px-16 max-w-6xl mx-auto z-20">
      <div className="flex flex-col items-start mb-14 border-b border-[#c9a227]/20 pb-8">
        <span className="text-xs font-semibold tracking-[0.28em] uppercase text-[#c9a227] mb-2">
          Selected Works // 01–06
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#ede9df] mb-3">
          Individually Crafted <span className="text-emerald-gold font-serif">Systems</span>
        </h2>
        <p className="max-w-2xl text-[#ede9df]/70 text-xs sm:text-sm leading-relaxed">
          Five flagship engineering builds presented with bespoke architectural schematics, problem statements, and verified live deployments — plus an archived web reader.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              data-interactive="true"
              className={`btn-vfx px-3.5 py-1.5 rounded-sm text-xs font-medium border ${
                filter === cat
                  ? 'bg-[#c9a227] text-[#060c1d] border-[#c9a227] font-semibold'
                  : 'bg-[#09132e] text-[#ede9df]/75 hover:text-[#ede9df] border-[#355cc2]/35 hover:border-[#c9a227]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Stage 01: Full-width asymmetric composition */}
      {featured && (() => {
        const FeaturedIcon = PROJECT_ICONS[featured.id] || IconTrade;
        return (
          <TiltCard
            as="article"
            maxTilt={2.2}
            className="group rounded-sm p-5 sm:p-7 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
            data-interactive="true"
          >
            <div className="lg:col-span-7 border border-[#355cc2]/35 rounded-sm overflow-hidden bg-[#060c1d]">
              <ProjectArtwork projectId={featured.id} />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-sm bg-[#060c1d] border border-[#c9a227]/40 text-[#c9a227]">
                      <FeaturedIcon className="w-4 h-4" />
                    </span>
                    <span className="px-2.5 py-1 rounded-sm text-[10px] font-semibold tracking-wider uppercase bg-[#0d1c45] text-[#c9a227] border border-[#c9a227]/30">
                      {featured.badge}
                    </span>
                  </div>
                  <span className="text-sm font-mono text-[#c9a227] tabular-nums">{featured.number}</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#ede9df] mb-1 group-hover:text-[#c9a227] transition-colors">
                  {featured.title}
                </h3>
                <p className="text-xs font-medium text-[#c9a227] mb-3 tracking-wide">{featured.subtitle}</p>
                <p className="text-xs sm:text-sm text-[#ede9df]/80 leading-relaxed mb-4">{featured.description}</p>
                <div className="p-3.5 rounded-sm bg-[#060c1d] border-l-2 border-[#c9a227] text-xs text-[#ede9df]/75 leading-relaxed mb-5">
                  <span className="font-mono text-[#c9a227] uppercase tracking-wider text-[10px] block mb-1">Problem Solved</span>
                  {featured.problem}
                </div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {featured.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-sm text-[11px] font-mono text-[#ede9df]/85 bg-[#060c1d] border border-[#355cc2]/35">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <ProjectActions project={featured} onSelectProject={onSelectProject} />
            </div>
          </TiltCard>
        );
      })()}

      {/* Asymmetric Editorial Stages 02–05 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {rest.map((project, idx) => {
          const ProjectIcon = PROJECT_ICONS[project.id] || IconLayers;
          const spanClass =
            idx === 0 ? 'lg:col-span-7' : idx === 1 ? 'lg:col-span-5' : idx === 2 ? 'lg:col-span-5' : 'lg:col-span-7';
          return (
            <TiltCard
              key={project.id}
              as="article"
              maxTilt={3}
              className={`group rounded-sm p-5 sm:p-6 flex flex-col justify-between gap-5 ${spanClass}`}
              data-interactive="true"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-sm bg-[#060c1d] border border-[#c9a227]/35 text-[#c9a227]">
                      <ProjectIcon className="w-4 h-4" />
                    </span>
                    <span className="px-2.5 py-1 rounded-sm text-[10px] font-semibold tracking-wider uppercase bg-[#0d1c45] text-[#c9a227] border border-[#c9a227]/30">
                      {project.badge}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#ede9df]/70 tabular-nums">{project.number}</span>
                </div>

                <div className="mb-5 border border-[#355cc2]/30 rounded-sm overflow-hidden bg-[#060c1d] aspect-[16/9]">
                  <ProjectArtwork projectId={project.id} />
                </div>

                <div className="flex flex-wrap items-baseline gap-2 mb-1">
                  <h3 className="text-2xl font-bold text-[#ede9df] group-hover:text-[#c9a227] transition-colors">
                    {project.title}
                  </h3>
                  {project.alias && (
                    <span className="text-[11px] font-mono text-[#ede9df]/55">({project.alias})</span>
                  )}
                </div>
                <p className="text-xs font-medium text-[#c9a227] mb-3 tracking-wide">{project.subtitle}</p>
                <p className="text-xs sm:text-sm text-[#ede9df]/75 leading-relaxed mb-5">{project.description}</p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-sm text-[11px] font-mono text-[#ede9df]/85 bg-[#060c1d] border border-[#355cc2]/35">
                      {t}
                    </span>
                  ))}
                </div>
                <ProjectActions project={project} onSelectProject={onSelectProject} />
              </div>
            </TiltCard>
          );
        })}
      </div>

      {/* Archive Build Strip (preserves NewsExplorer live link) */}
      {filter === 'All' && archiveProjects.map((item) => (
        <div
          key={item.id}
          className="mt-10 surface-card rounded-sm px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          data-interactive="true"
        >
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="p-2 rounded-sm bg-[#060c1d] border border-[#355cc2]/40 text-[#c9a227]">
              <IconFeed className="w-4 h-4" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-[#c9a227] tabular-nums">{item.number}</span>
                <span className="text-sm font-bold text-[#ede9df]">{item.title}</span>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-[#0d1c45] text-[#ede9df]/75 border border-[#355cc2]/30">
                  Archive Build
                </span>
              </div>
              <p className="text-xs text-[#ede9df]/65 mt-0.5">{item.subtitle} — {item.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-vfx flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs font-semibold bg-[#0d1c45] hover:bg-[#12275e] text-[#ede9df] border border-[#c9a227]/35"
            >
              <span>Open Site</span>
              <IconExternal className="w-3.5 h-3.5 text-[#c9a227]" />
            </a>
            <button
              type="button"
              onClick={() => onSelectProject && onSelectProject(item, 'specs')}
              className="text-xs font-semibold text-[#c9a227] hover:underline"
            >
              Notes
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
