import React, { useState } from 'react';

/*
 * Interactive connected TechnologyConstellation replacing plain progress bars / tag walls.
 * Hover or click any technology cluster node to highlight its direct engineering connections.
 */
const CLUSTERS = [
  {
    id: 'core',
    label: 'Core Languages',
    x: 110,
    y: 92,
    skills: ['Java', 'Python', 'JavaScript (ES6+)', 'SQL', 'Solidity'],
    summary: 'Strongly typed backend fundamentals, scripting, relational querying, and smart contracts.',
  },
  {
    id: 'web',
    label: 'Full Stack & UI',
    x: 310,
    y: 78,
    skills: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'Tailwind CSS', 'HTML5 / CSS3'],
    summary: 'Component-driven interfaces paired with layered Node.js and Express API services.',
  },
  {
    id: 'realtime',
    label: 'Real-Time & Systems',
    x: 245,
    y: 196,
    skills: ['WebRTC', 'Socket.io', 'Docker', 'Redis', 'REST APIs', 'Web3.js'],
    summary: 'Containerized scaling, Pub/Sub synchronization, NAT-traversed media pipelines, and Web3.',
  },
  {
    id: 'data',
    label: 'Databases & Storage',
    x: 425,
    y: 190,
    skills: ['MongoDB (Replica Sets)', 'MySQL', 'SQLite', 'JDBC', 'Cloudinary'],
    summary: 'ACID transactions, relational modeling, offline-resilient embedded logs, and asset storage.',
  },
  {
    id: 'cloud',
    label: 'Mobile & Cloud',
    x: 115,
    y: 256,
    skills: ['Android Studio', 'XML', 'Service Workers', 'Git / GitHub', 'Vercel', 'Render'],
    summary: 'Installable PWAs, Android builds, version-controlled delivery, and live cloud hosting.',
  },
];

const EDGES = [
  ['core', 'web'],
  ['core', 'realtime'],
  ['core', 'cloud'],
  ['web', 'realtime'],
  ['web', 'data'],
  ['realtime', 'data'],
  ['realtime', 'cloud'],
];

export default function TechnologyConstellation() {
  const [activeId, setActiveId] = useState('realtime');
  const active = CLUSTERS.find((c) => c.id === activeId) || CLUSTERS[0];

  const isConnected = (id) =>
    id === activeId ||
    EDGES.some(([a, b]) => (a === activeId && b === id) || (b === activeId && a === id));

  return (
    <div className="surface-card card-reticle rounded-sm p-5 sm:p-7 space-y-5" data-interactive="true">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#c9a227]/15 pb-3">
        <div>
          <h3 className="text-xl font-bold text-[#ede9df]">Technology Constellation</h3>
          <p className="text-xs text-[#ede9df]/65">Select a domain node to inspect its connected stack.</p>
        </div>
        <span className="text-[11px] font-mono text-[#c9a227] uppercase tracking-wider">
          Interactive Map
        </span>
      </div>

      {/* Connected SVG Map */}
      <div className="w-full bg-[#060c1d] border border-[#355cc2]/35 rounded-sm p-2">
        <svg viewBox="0 0 540 310" className="w-full h-auto" role="img" aria-label="Interactive technology stack constellation">
          {/* Edges */}
          {EDGES.map(([fromId, toId]) => {
            const a = CLUSTERS.find((c) => c.id === fromId);
            const b = CLUSTERS.find((c) => c.id === toId);
            const hot = fromId === activeId || toId === activeId;
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={hot ? '#c9a227' : '#355cc2'}
                strokeWidth={hot ? 2 : 1.1}
                strokeDasharray={hot ? undefined : '4 5'}
                opacity={hot ? 0.92 : 0.35}
                style={{ transition: 'stroke 200ms ease, opacity 200ms ease' }}
              />
            );
          })}

          {/* Nodes */}
          {CLUSTERS.map((node) => {
            const selected = node.id === activeId;
            const connected = isConnected(node.id);
            return (
              <g
                key={node.id}
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={selected ? 28 : 20}
                  fill={selected ? 'rgba(201, 162, 39, 0.16)' : 'rgba(13, 28, 69, 0.85)'}
                  stroke={selected ? '#c9a227' : connected ? '#355cc2' : '#18347a'}
                  strokeWidth={selected ? 2 : 1.2}
                  style={{ transition: 'all 220ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={selected ? 6 : 4}
                  fill={selected ? '#c9a227' : '#ede9df'}
                  opacity={connected ? 1 : 0.5}
                />
                <text
                  x={node.x}
                  y={node.y < 120 ? node.y - (selected ? 38 : 30) : node.y + (selected ? 44 : 36)}
                  textAnchor="middle"
                  fill={selected ? '#c9a227' : '#ede9df'}
                  fontSize="11"
                  fontFamily="monospace"
                  opacity={connected ? 0.95 : 0.55}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active Node Details */}
      <div className="space-y-3 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-[#c9a227] uppercase tracking-wider">
            {active.label}
          </div>
          <span className="text-[11px] font-mono text-[#ede9df]/60 tabular-nums">
            {active.skills.length} tools
          </span>
        </div>
        <p className="text-xs text-[#ede9df]/75 leading-relaxed">{active.summary}</p>
        <div className="flex flex-wrap gap-2">
          {active.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-sm text-xs font-medium text-[#ede9df] bg-[#060c1d] border border-[#c9a227]/35"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Quick Cluster Switcher Tabs (accessible on mobile) */}
      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#c9a227]/15">
        {CLUSTERS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveId(c.id)}
            className={`px-2.5 py-1 rounded-sm text-[11px] font-mono border transition-colors ${
              c.id === activeId
                ? 'bg-[#c9a227] text-[#060c1d] border-[#c9a227] font-semibold'
                : 'bg-[#060c1d] text-[#ede9df]/70 border-[#355cc2]/30 hover:border-[#c9a227]/45'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
