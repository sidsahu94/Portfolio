import React, { useState } from 'react';

/*
 * Interactive TechnologyConstellation adapted to the Pigment / Archive / Signal
 * gallery paper aesthetic (#FFFEFB surface, charcoal ink, oxide/cobalt/ochre/moss nodes).
 */
const CLUSTERS = [
  {
    id: 'core',
    label: 'Core Languages',
    x: 115,
    y: 96,
    color: '#B84E35',
    skills: ['Java', 'Python', 'JavaScript (ES6+)', 'SQL', 'Solidity'],
    summary: 'Strongly typed backend fundamentals, scripting, relational querying, and smart contracts.',
  },
  {
    id: 'web',
    label: 'Full Stack & UI',
    x: 320,
    y: 84,
    color: '#315D9B',
    skills: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'Tailwind CSS', 'HTML5 / CSS3'],
    summary: 'Component-driven interfaces paired with layered Node.js and Express API services.',
  },
  {
    id: 'realtime',
    label: 'Real-Time & Systems',
    x: 245,
    y: 196,
    color: '#C58B36',
    skills: ['WebRTC', 'Socket.io', 'Docker', 'Redis', 'REST APIs', 'Web3.js'],
    summary: 'Containerized scaling, Pub/Sub synchronization, NAT-traversed media pipelines, and Web3.',
  },
  {
    id: 'data',
    label: 'Databases & Storage',
    x: 425,
    y: 190,
    color: '#65765B',
    skills: ['MongoDB (Replica Sets)', 'MySQL', 'SQLite', 'JDBC', 'Cloudinary'],
    summary: 'ACID transactions, relational modeling, offline-resilient embedded logs, and asset storage.',
  },
  {
    id: 'cloud',
    label: 'Mobile & Cloud',
    x: 115,
    y: 256,
    color: '#B84E35',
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
    <div className="exhibit-surface p-6 sm:p-8 space-y-5" data-interactive="true">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#20201E]/15 pb-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#20201E]">Capability Map</h3>
          <p className="text-xs text-[#55524D]">Select a node to explore its connected engineering stack.</p>
        </div>
        <span className="text-[11px] font-mono text-[#B84E35] uppercase tracking-[0.18em]">
          Interactive
        </span>
      </div>

      {/* Connected SVG Map on paper ground */}
      <div className="w-full bg-[#F7F3EC] border border-[#20201E]/12 p-2">
        <svg viewBox="0 0 540 310" className="w-full h-auto" role="img" aria-label="Interactive technology capability map">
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
                stroke={hot ? active.color : '#20201E'}
                strokeWidth={hot ? 2 : 1}
                strokeDasharray={hot ? undefined : '4 5'}
                opacity={hot ? 0.9 : 0.22}
                style={{ transition: 'stroke 200ms ease, opacity 200ms ease' }}
              />
            );
          })}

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
                  r={selected ? 26 : 18}
                  fill={selected ? node.color : '#FFFEFB'}
                  fillOpacity={selected ? 0.16 : 1}
                  stroke={selected ? node.color : connected ? '#20201E' : '#55524D'}
                  strokeWidth={selected ? 2.2 : 1.2}
                  style={{ transition: 'all 220ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={selected ? 6 : 4}
                  fill={selected ? node.color : '#20201E'}
                  opacity={connected ? 1 : 0.45}
                />
                <text
                  x={node.x}
                  y={node.y < 120 ? node.y - (selected ? 36 : 28) : node.y + (selected ? 42 : 34)}
                  textAnchor="middle"
                  fill={selected ? node.color : '#20201E'}
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight={selected ? '700' : '500'}
                  opacity={connected ? 1 : 0.55}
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
          <div className="text-xs font-mono uppercase tracking-[0.16em] font-semibold" style={{ color: active.color }}>
            {active.label}
          </div>
          <span className="text-[11px] font-mono text-[#55524D] tabular-nums">
            {active.skills.length} capabilities
          </span>
        </div>
        <p className="text-sm text-[#55524D] leading-relaxed">{active.summary}</p>
        <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs font-semibold text-[#20201E]">
          {active.skills.map((skill, i) => (
            <span key={skill} className="inline-flex items-center">
              <span
                className="w-1.5 h-1.5 rounded-full mr-2"
                style={{ backgroundColor: active.color }}
                aria-hidden="true"
              />
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Quick Accessible Tabs */}
      <div className="flex flex-wrap gap-x-4 gap-y-2 pt-3 border-t border-[#20201E]/15">
        {CLUSTERS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveId(c.id)}
            className={`text-[11px] font-mono pb-0.5 border-b transition-colors ${
              c.id === activeId
                ? 'font-semibold text-[#20201E] border-[#20201E]'
                : 'text-[#55524D] border-transparent hover:text-[#20201E]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
