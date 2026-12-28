export const projects = [
  {
    id: 'sid-algo',
    number: '01',
    title: 'SID ALGO',
    subtitle: 'Algorithmic Trading Platform & Terminal',
    category: 'Fintech',
    badge: 'Trading Platform',
    layout: 'featured',
    accent: '#c9a227',
    liveUrl: 'https://sid-algo-terminal.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    description:
      'Custom web-based trading platform and terminal built for streamlined market monitoring, strategy workflows, and responsive order-screen ergonomics.',
    problem:
      'Conventional retail dashboards scatter execution controls and market context across cluttered screens, slowing decision making during active sessions.',
    architecture:
      'Single-page terminal architecture engineered for clear visual hierarchy, high-contrast tabular layouts, and reliable Render cloud deployment.',
    challenges:
      'Balancing dense market information with zero horizontal overflow across laptop and mobile screens while keeping controls immediately reachable.',
    tech: ['Full Stack', 'JavaScript', 'REST APIs', 'Render', 'Responsive UI'],
    details: [
      'Built a dedicated terminal-style web interface deployed live on Render.',
      'Designed clear, high-contrast data layout tailored for rapid trading workflows.',
      'Optimized responsive behavior across desktop and mobile viewports.',
    ],
  },
  {
    id: 'infinite-heroes',
    number: '02',
    title: 'INFINITE HEROES',
    subtitle: 'Interactive Web Experience',
    category: 'Interactive / Web',
    badge: 'Web Experience',
    layout: 'split-right',
    accent: '#355cc2',
    liveUrl: 'https://infinite-heroes-w3dr.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    description:
      'Interactive web experience deployed on Render, focused on engaging client-side presentation and responsive browser performance.',
    problem:
      'Delivering expressive interactive web storytelling that stays smooth and responsive on mid-range mobile hardware without heavy blocking bundles.',
    architecture:
      'Lightweight client-side web application structured around clean component boundaries and fast static asset delivery on Render.',
    challenges:
      'Maintaining fluid visual responsiveness and clean layout geometry across varying aspect ratios and touch devices.',
    tech: ['Full Stack', 'JavaScript', 'HTML5', 'CSS3', 'Render'],
    details: [
      'Developed and deployed as a live standalone web application on Render.',
      'Structured for smooth interaction and clean responsiveness across devices.',
      'Integrated directly into the portfolio showcase with instant live launch.',
    ],
  },
  {
    id: 'socialverse',
    number: '03',
    title: 'SOCIALVERSE',
    alias: 'Ultimate Social',
    subtitle: 'Scalable Real-Time Network & WebRTC Platform',
    category: 'Real-Time / Systems',
    badge: 'Distributed Systems',
    layout: 'split-left',
    accent: '#c9a227',
    liveUrl: 'https://ultimate-social-app.vercel.app',
    githubUrl: 'https://github.com/sidsahu94',
    description:
      'Containerized real-time social network with horizontally scaled microservices, low-latency virtualized chat, peer-to-peer WebRTC video calling, and an ACID-compliant internal wallet ledger.',
    problem:
      'Standard single-node chat apps break down under concurrent real-time sockets, large message histories stall the DOM, and non-transactional wallets risk race conditions.',
    architecture:
      'Dockerized MERN services synchronized via Redis Pub/Sub for horizontal Socket.io scaling, paired with MongoDB replica-set transactions and WebRTC NAT traversal.',
    challenges:
      'Coordinating multi-instance socket fan-out while preserving strict ledger integrity during simultaneous wallet operations and keeping chat scrolling fluid.',
    tech: ['MERN', 'Docker', 'Redis', 'WebRTC', 'Socket.io', 'MongoDB ACID'],
    details: [
      'Engineered containerized MERN application using Docker and Redis Pub/Sub for horizontal scaling and synchronized real-time events.',
      'Built low-latency messaging and peer-to-peer WebRTC video calling pipelines with NAT traversal.',
      'Optimized chat rendering performance via UI window virtualization for smooth scrolling across large message histories.',
      'Secured authentication with HttpOnly cookies and OTP verification, paired with MongoDB replica set ACID transactions for the internal wallet.',
    ],
  },
  {
    id: 'bill-executive',
    number: '04',
    title: 'BILL EXECUTIVE',
    alias: 'Smart Billing System',
    subtitle: 'Enterprise Invoice Engine & Analytics',
    category: 'Fintech',
    badge: 'Full Stack',
    layout: 'compact-left',
    accent: '#c9a227',
    liveUrl: 'https://bill-o178.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    description:
      'Full-featured invoice generation system with OTP authentication, real-time analytics dashboard, SQLite transaction logs, offline support, and printable invoice sharing.',
    problem:
      'Small businesses often lose billing continuity during intermittent internet connectivity and lack centralized revenue and inventory visibility.',
    architecture:
      'Node.js and Express REST backend with stateless JWT + OTP authentication, SQLite persistent transaction logs, and offline-resilient client workflows.',
    challenges:
      'Ensuring printable invoice fidelity across devices while keeping local billing resilient when network connectivity drops.',
    tech: ['Node.js', 'Express.js', 'SQLite', 'Bootstrap', 'JWT Auth', 'Render'],
    details: [
      'Architected user registration, login, and OTP verification backed by stateless JSON Web Tokens.',
      'Built a revenue analytics view tracking daily billing totals, product stock, and customer records.',
      'Added offline persistence so billing operations stay resilient during intermittent connectivity.',
      'Implemented printable and shareable invoice generation backed by SQLite bill history.',
    ],
  },
  {
    id: 'blockchain-voting',
    number: '05',
    title: 'BLOCKCHAIN VOTING',
    subtitle: 'Decentralized Governance Application',
    category: 'Web3 / Blockchain',
    badge: 'Blockchain',
    layout: 'compact-right',
    accent: '#355cc2',
    liveUrl: 'https://blockchain-voting-zmvn.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    description:
      'Decentralized voting application using Solidity smart contracts to guarantee transparent vote tallying, immutability, and cryptographic voter verification.',
    problem:
      'Centralized digital elections introduce single points of failure and require blind trust in database administrators for tally integrity.',
    architecture:
      'Ethereum Solidity smart contracts enforcing one-vote-per-address rules, connected via Web3.js wallet signatures to a Node.js interface.',
    challenges:
      'Designing deterministic contract state transitions that strictly prevent duplicate voting while keeping the voter UI straightforward.',
    tech: ['Solidity', 'Web3.js', 'Node.js', 'Smart Contracts', 'Ethereum'],
    details: [
      'Authored Solidity smart contracts enforcing one-vote-per-address integrity and transparent tallying.',
      'Integrated Web3.js provider interfaces connecting client wallet signatures with a Node.js backend.',
      'Eliminated single-point database tampering by storing election records on an auditable ledger.',
    ],
  },
];

export const archiveProjects = [
  {
    id: 'newsexplorer',
    number: '06',
    title: 'NEWSEXPLORER',
    subtitle: 'Live News Aggregator & Reader',
    category: 'MERN Stack',
    badge: 'Web Platform',
    liveUrl: 'https://newsexplorer-b8cx.onrender.com',
    githubUrl: 'https://github.com/sidsahu94',
    description:
      'Responsive news discovery application consuming live NewsAPI feeds with keyword search, category filtering, client-side caching, and clean article previews.',
    problem: 'Finding concise stories across categories without cluttered news portals.',
    architecture: 'Client-side REST aggregator backed by live NewsAPI endpoints with repeat-lookup caching.',
    challenges: 'Avoiding redundant API requests during rapid category switching.',
    tech: ['JavaScript', 'REST APIs', 'HTML5', 'CSS3', 'Responsive UI'],
    details: [
      'Implemented keyword search and multi-category filtering against live NewsAPI endpoints.',
      'Built a responsive layout designed for distraction-free article reading across mobile and desktop.',
      'Reduced redundant API calls with client-side caching for repeated category lookups.',
    ],
  },
];
