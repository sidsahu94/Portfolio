/*
 * Single source of truth for QSpiders Java Full Stack Development training,
 * credential status, experience, education, and verified certifications.
 * Update `status` and `certificate` fields here once the official document is issued.
 */

export const qspidersTraining = {
  institution: 'QSpiders',
  program: 'Java Full Stack Development',
  status: 'In Progress', // 'In Progress' | 'Completed'
  summary:
    'Structured professional training focused on core Java engineering, object-oriented design, JDBC database connectivity, REST API development, relational databases, and full-stack web architecture.',
  verifiedTechnologies: [
    'Java',
    'OOP',
    'JDBC',
    'REST APIs',
    'MySQL',
    'SQLite',
    'JavaScript',
    'React.js',
    'HTML5',
    'CSS3',
  ],
  certificate: {
    status: 'pending', // 'pending' | 'issued'
    officialTitle: 'Training / Internship Certificate',
    note: 'Pending official issuance by QSpiders. No credential image or download is displayed until the genuine document is received.',
    fileUrl: null, // Set to verified PDF/image URL once issued
  },
};

export const careerTimeline = [
  {
    id: 'education-bsc',
    kind: 'Education',
    period: '2022 – 2025',
    title: 'B.Sc. (Information Technology)',
    org: 'Vidya Vikas College of Science, Commerce and Arts, University of Mumbai',
    badge: 'CGPA: 7.90',
    accent: '#193B70',
    desc: 'Graduated in Information Technology with hands-on coursework and projects spanning database systems, Android development, and full-stack web engineering.',
  },
  {
    id: 'cert-infosys',
    kind: 'Certification',
    period: '2024',
    title: 'Introduction to Artificial Intelligence',
    org: 'Infosys Springboard',
    badge: 'Certified',
    accent: '#27866C',
    desc: 'Completed foundational coursework covering artificial intelligence concepts, data pipelines, and applied machine learning workflows.',
  },
  {
    id: 'cert-deloitte',
    kind: 'Simulation',
    period: 'June 2025',
    title: 'Cyber and Technology Job Simulations',
    org: 'Deloitte',
    badge: 'Dual Simulation',
    accent: '#C9A34E',
    desc: 'Completed both Deloitte Cyber Job Simulation and Technology Job Simulation, analyzing security posture and enterprise architecture trade-offs.',
  },
  {
    id: 'exp-dmart',
    kind: 'Experience',
    period: 'Verified Role',
    title: 'Avenue Supermart Limited (DMart)',
    org: 'Retail Operations',
    badge: 'Experience',
    accent: '#801B35',
    desc: 'Hands-on operational experience contributing within a high-volume retail environment. Dates and role-specific responsibilities will be updated to match official employment records.',
  },
  {
    id: 'training-qspiders',
    kind: 'Training',
    period: 'Current',
    title: 'Java Full Stack Development',
    org: 'QSpiders',
    badge: 'In Progress',
    accent: '#801B35',
    desc: 'Active professional training strengthening core Java, OOP, JDBC, SQL databases, REST APIs, and full-stack application engineering.',
  },
];

export const skillGroups = [
  {
    id: 'java',
    title: 'Java Development',
    accent: '#801B35',
    summary: 'Object-oriented backend foundations and database connectivity.',
    items: ['Java', 'OOP', 'JDBC'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    accent: '#193B70',
    summary: 'Layered services, real-time sockets, and transactional workflows.',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.io', 'WebRTC'],
  },
  {
    id: 'database',
    title: 'Database Engineering',
    accent: '#27866C',
    summary: 'Relational modeling, embedded offline logs, and ACID replica-set ledgers.',
    items: ['MySQL', 'SQLite', 'MongoDB (Replica Sets)'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    accent: '#C9A34E',
    summary: 'Responsive component architecture and accessible interactive UI.',
    items: ['JavaScript (ES6+)', 'React.js', 'Redux Toolkit', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'additional',
    title: 'Android, Web3 & Cloud',
    accent: '#4C1025',
    summary: 'Mobile development, smart contracts, containers, and live hosting.',
    items: ['Android Studio', 'XML', 'Solidity', 'Web3.js', 'Docker', 'Redis', 'Git / GitHub', 'Vercel', 'Render'],
  },
];
