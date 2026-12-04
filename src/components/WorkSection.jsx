import React, { useState } from 'react';
import { ExternalLink, Github, Layers, Shield, Zap, Sparkles, Terminal, Info } from 'lucide-react';
import { sound } from '../utils/sound';

const projects = [
  {
    id: "ultimate-social",
    title: "Ultimate Social",
    category: "Real-Time / Systems",
    subtitle: "Scalable Real-Time Network & WebRTC Platform",
    description: "Containerized real-time network with horizontally scaled microservices. Features zero-lag virtualized chat, peer-to-peer WebRTC video calling, and ACID-compliant internal wallet ledger.",
    tech: ["MERN", "Docker", "Redis", "WebRTC", "Socket.io", "MongoDB ACID"],
    liveUrl: "https://ultimate-social-app.vercel.app",
    githubUrl: "https://github.com/sidsahu94",
    highlight: "Featured Project",
    badge: "Distributed Systems",
    details: [
      "Engineered containerized MERN application using Docker and Redis for horizontal scaling and synchronized real-time pub/sub events.",
      "Built low-latency messaging and peer-to-peer WebRTC video calling pipelines with STUN/TURN NAT traversal.",
      "Optimized chat rendering performance via UI window virtualization, achieving consistent 60 FPS zero-lag scrolling under 10,000+ messages.",
      "Secured authentication pipeline with HttpOnly cookies/OTPs and implemented an internal financial wallet using MongoDB replica set multi-document ACID transactions."
    ]
  },
  {
    id: "smart-billing",
    title: "Smart Billing System",
    category: "Fintech",
    subtitle: "Enterprise Invoice Engine & Analytics",
    description: "Full-featured invoice generation engine with OTP authentication, real-time analytics dashboard, SQLite transaction logs, offline mode, and printable PDF invoice sharing.",
    tech: ["Node.js", "Express.js", "SQLite", "Bootstrap", "JWT Auth", "Render"],
    liveUrl: "https://bill-o178.onrender.com",
    githubUrl: "https://github.com/sidsahu94",
    highlight: "Fintech & POS",
    badge: "Full Stack",
    details: [
      "Architected secure user authentication with multi-factor OTP verification and stateless JSON Web Tokens.",
      "Designed real-time revenue analytics dashboard tracking daily sales velocity, inventory turnover, and customer retention metrics.",
      "Engineered offline caching layer ensuring retail transactions continue seamlessly during network disruptions.",
      "Built instant printable and shareable invoice PDF rendering engine with SQLite persistent bill history."
    ]
  },
  {
    id: "blockchain-voting",
    title: "Blockchain Voting System",
    category: "Web3 / Blockchain",
    subtitle: "Decentralized Governance DApp",
    description: "Tamper-proof voting application leveraging Ethereum smart contracts to ensure verifiable elections, transparent vote counting, and cryptographic voter eligibility.",
    tech: ["Solidity", "Web3.js", "Node.js", "Smart Contracts", "Ethereum"],
    liveUrl: "https://blockchain-voting-zmvn.onrender.com",
    githubUrl: "https://github.com/sidsahu94",
    highlight: "Web3 Innovation",
    badge: "Blockchain",
    details: [
      "Authored gas-optimized Solidity smart contracts implementing cryptographic election tallying and double-voting prevention.",
      "Integrated Web3.js provider interfaces connecting client MetaMask signatures with Node.js backend verification.",
      "Achieved 100% election auditability with public on-chain verifiable ledger state."
    ]
  },
  {
    id: "newsexplorer",
    title: "NewsExplorer",
    category: "MERN Stack",
    subtitle: "Global Intelligence & News Aggregator",
    description: "High-performance news discovery portal consuming live NewsAPI feeds with instant multi-category filtering, keyword searching, and responsive reading view.",
    tech: ["JavaScript", "REST APIs", "HTML5", "CSS3", "Responsive UI"],
    liveUrl: "https://newsexplorer-b8cx.onrender.com",
    githubUrl: "https://github.com/sidsahu94",
    highlight: "API Integration",
    badge: "Web Platform",
    details: [
      "Implemented debounced keyword search against global NewsAPI endpoints with multi-tier category filtering.",
      "Engineered responsive modern reading interface with dynamic theme switching and high-DPI image optimizations.",
      "Built client-side caching mechanism minimizing rate limit usage by 60%."
    ]
  }
];

export default function WorkSection({ onSelectProject }) {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Real-Time / Systems", "MERN Stack", "Fintech", "Web3 / Blockchain"];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative py-28 px-5 sm:px-10 md:px-16 max-w-7xl mx-auto z-20">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-gold" />
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-gold">
            Selected Works
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Engineered for <span className="text-gold-gradient font-serif">Performance</span> &amp; Scale
        </h2>
        <p className="max-w-xl text-white/60 text-xs sm:text-sm leading-relaxed">
          Production systems spanning distributed real-time WebRTC networks, cryptographic blockchain dapps, and enterprise analytics pipelines.
        </p>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sound.playClick();
                setFilter(cat);
              }}
              onMouseEnter={() => sound.playHover()}
              data-interactive="true"
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                filter === cat
                  ? 'bg-gradient-to-r from-gold-light via-gold to-gold-dark text-black font-semibold shadow-gold-glow'
                  : 'bg-royal-950/70 text-white/70 hover:text-white border border-royal-600/30 hover:border-gold/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.id}
            onMouseEnter={() => sound.playHover()}
            className="group relative rounded-3xl p-7 sm:p-8 glass-card transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden"
            data-interactive="true"
          >
            {/* Ambient Glow */}
            <div className="absolute -right-20 -top-20 w-52 h-52 bg-royal-600/20 rounded-full blur-3xl group-hover:bg-gold/20 transition-all duration-500 pointer-events-none" />

            <div>
              {/* Top Meta */}
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider bg-royal-700/50 text-gold border border-gold/30">
                  {project.badge}
                </span>
                <span className="text-xs font-mono text-white/40">
                  0{idx + 1}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-2xl font-bold text-white group-hover:text-gold-light transition-colors mb-1">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-gold/80 mb-3 tracking-wide">
                {project.subtitle}
              </p>

              {/* Description */}
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-6 font-light">
                {project.description}
              </p>
            </div>

            <div>
              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-white/80 bg-royal-950/80 border border-royal-500/25"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center gap-2.5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick()}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-black hover:bg-gold-100 transition-colors shadow-md"
                  >
                    <span>Live App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick()}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-gold/40 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-gold" />
                    <span>Code</span>
                  </a>
                </div>

                {/* Deep Dive Modal Trigger */}
                <button
                  onClick={() => {
                    sound.playClick();
                    if (onSelectProject) onSelectProject(project);
                  }}
                  className="flex items-center gap-1 text-xs font-semibold text-gold-light hover:text-white transition-colors"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Details</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
