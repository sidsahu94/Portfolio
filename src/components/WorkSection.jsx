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

const PROJECT_ICONS = {
  'sid-algo-terminal': IconTrade,
  'infinite-heroes': IconLayers,
  'ultimate-social': IconNetwork,
  'smart-billing': IconLedger,
  'blockchain-voting': IconChain,
  newsexplorer: IconFeed,
};

const projects = [
  {
    id: 'sid-algo-terminal',
    title: 'Sid Algo Terminal',
    category: 'Fintech',
    subtitle: 'Algorithmic Trading Platform & Terminal',
    description:
      'Custom web-based trading platform and terminal built for streamlined market monitoring, strategy workflows, and responsive order-screen ergonomics.',
    tech: ['Full Stack', 'JavaScript', 'REST APIs', 'Render', 'Responsive UI'],
    liveUrl: 'https://sid-algo-terminal.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    badge: 'Trading Platform',
    details: [
      'Built a dedicated terminal-style web interface deployed live on Render.',
      'Designed clear, high-contrast data layout tailored for rapid trading workflows.',
      'Optimized responsive behavior across desktop and mobile viewports.'
    ]
  },
  {
    id: 'infinite-heroes',
    title: 'Infinite Heroes',
    category: 'Interactive / Web',
    subtitle: 'Interactive Web Application',
    description:
      'Interactive web experience deployed on Render, focused on engaging client-side presentation and responsive browser performance.',
    tech: ['Full Stack', 'JavaScript', 'HTML5', 'CSS3', 'Render'],
    liveUrl: 'https://infinite-heroes-w3dr.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    badge: 'Web Experience',
    details: [
      'Developed and deployed as a live standalone web application on Render.',
      'Structured for smooth interaction and clean responsiveness across devices.',
      'Integrated directly into the portfolio showcase with instant live launch.'
    ]
  },
  {
    id: 'ultimate-social',
    title: 'Ultimate Social',
    category: 'Real-Time / Systems',
    subtitle: 'Scalable Real-Time Network and WebRTC Platform',
    description:
      'Containerized real-time network with horizontally scaled microservices. Features low-latency virtualized chat, peer-to-peer WebRTC video calling, and an ACID-compliant internal wallet ledger.',
    tech: ['MERN', 'Docker', 'Redis', 'WebRTC', 'Socket.io', 'MongoDB ACID'],
    liveUrl: 'https://ultimate-social-app.vercel.app',
    githubUrl: 'https://github.com/sidsahu94',
    badge: 'Distributed Systems',
    details: [
      'Engineered containerized MERN application using Docker and Redis Pub/Sub for horizontal scaling and synchronized real-time events.',
      'Built low-latency messaging and peer-to-peer WebRTC video calling pipelines with NAT traversal.',
      'Optimized chat rendering performance via UI window virtualization for smooth scrolling across large message histories.',
      'Secured authentication with HttpOnly cookies and OTP verification, paired with MongoDB replica set ACID transactions for the internal wallet.'
    ]
  },
  {
    id: 'smart-billing',
    title: 'Smart Billing System',
    category: 'Fintech',
    subtitle: 'Enterprise Invoice Engine and Analytics',
    description:
      'Full-featured invoice generation system with OTP authentication, real-time analytics dashboard, SQLite transaction logs, offline support, and printable invoice sharing.',
    tech: ['Node.js', 'Express.js', 'SQLite', 'Bootstrap', 'JWT Auth', 'Render'],
    liveUrl: 'https://bill-o178.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    badge: 'Full Stack',
    details: [
      'Architected user registration, login, and OTP verification backed by stateless JSON Web Tokens.',
      'Built a revenue analytics view tracking daily billing totals, product stock, and customer records.',
      'Added offline persistence so billing operations stay resilient during intermittent connectivity.',
      'Implemented printable and shareable invoice generation backed by SQLite bill history.'
    ]
  },
  {
    id: 'blockchain-voting',
    title: 'Blockchain Voting System',
    category: 'Web3 / Blockchain',
    subtitle: 'Decentralized Governance Application',
    description:
      'Decentralized voting application using Solidity smart contracts to guarantee transparent vote tallying, immutability, and cryptographic voter verification.',
    tech: ['Solidity', 'Web3.js', 'Node.js', 'Smart Contracts', 'Ethereum'],
    liveUrl: 'https://blockchain-voting-zmvn.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    badge: 'Blockchain',
    details: [
      'Authored Solidity smart contracts enforcing one-vote-per-address integrity and transparent tallying.',
      'Integrated Web3.js provider interfaces connecting client wallet signatures with a Node.js backend.',
      'Eliminated single-point database tampering by storing election records on an auditable ledger.'
    ]
  },
  {
    id: 'newsexplorer',
    title: 'NewsExplorer',
    category: 'MERN Stack',
    subtitle: 'Live News Aggregator and Reader',
    description:
      'Responsive news discovery application consuming live NewsAPI feeds with keyword search, category filtering, and clean article previews.',
    tech: ['JavaScript', 'REST APIs', 'HTML5', 'CSS3', 'Responsive UI'],
    liveUrl: 'https://newsexplorer-b8cx.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    badge: 'Web Platform',
    details: [
      'Implemented keyword search and multi-category filtering against live NewsAPI endpoints.',
      'Built a responsive layout designed for distraction-free article reading across mobile and desktop.',
      'Reduced redundant API calls with client-side caching for repeated category lookups.'
    ]
  }
];

export default function WorkSection({ onSelectProject }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Fintech', 'Interactive / Web', 'Real-Time / Systems', 'MERN Stack', 'Web3 / Blockchain'];

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative py-24 px-5 sm:px-10 md:px-16 max-w-6xl mx-auto z-20">
      <div className="flex flex-col items-start mb-12 border-b border-[#c9a227]/20 pb-8">
        <span className="text-xs font-semibold tracking-[0.28em] uppercase text-[#c9a227] mb-2">
          Selected Works
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#ede9df] mb-3">
          Engineered for <span className="text-[#c9a227] font-serif">Performance</span> and Scale
        </h2>
        <p className="max-w-2xl text-[#ede9df]/70 text-xs sm:text-sm leading-relaxed">
          Production applications spanning real-time WebRTC networks, decentralized voting contracts, and enterprise billing systems. Launch any interactive live demo directly inside the details view.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              data-interactive="true"
              className={`px-3.5 py-1.5 rounded-sm text-xs font-medium border transition-colors ${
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

      {/* 2-Column Structured Project List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => {
          const ProjectIcon = PROJECT_ICONS[project.id] || IconLayers;
          return (
            <TiltCard
              key={project.id}
              as="article"
              className="group rounded-sm p-6 sm:p-7 flex flex-col justify-between"
              data-interactive="true"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-sm bg-[#060c1d] border border-[#c9a227]/35 text-[#c9a227] group-hover:border-[#c9a227]/80 transition-colors">
                      <ProjectIcon className="w-4 h-4" />
                    </span>
                    <span className="px-2.5 py-1 rounded-sm text-[10px] font-semibold tracking-wider uppercase bg-[#0d1c45] text-[#c9a227] border border-[#c9a227]/30">
                      {project.badge}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#ede9df]/70 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#ede9df] mb-1 group-hover:text-[#c9a227] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-[#c9a227] mb-3 tracking-wide">
                  {project.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-[#ede9df]/75 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-sm text-[11px] font-mono text-[#ede9df]/85 bg-[#060c1d] border border-[#355cc2]/35 group-hover:border-[#355cc2]/65 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#c9a227]/15">
                  <div className="flex items-center gap-2.5">
                    <button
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
                    onClick={() => onSelectProject && onSelectProject(project, 'specs')}
                    className="text-xs font-semibold text-[#c9a227] hover:text-[#ede9df] underline underline-offset-4 transition-colors"
                  >
                    Architecture Notes
                  </button>
                </div>
              </div>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
