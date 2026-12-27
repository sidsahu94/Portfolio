import React from 'react';
import TiltCard from './TiltCard';

const skillCategories = [
  {
    name: 'Core Languages',
    skills: ['Java', 'Python', 'JavaScript (ES6+)', 'SQL', 'Solidity']
  },
  {
    name: 'Full Stack and Web',
    skills: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'Tailwind CSS', 'HTML5 / CSS3']
  },
  {
    name: 'Real-Time and Architecture',
    skills: ['WebRTC', 'Socket.io', 'Docker', 'Redis', 'REST APIs', 'Web3.js']
  },
  {
    name: 'Databases and Storage',
    skills: ['MongoDB (Replica Sets)', 'MySQL', 'SQLite', 'JDBC', 'Cloudinary']
  },
  {
    name: 'Mobile and Platforms',
    skills: ['Android Studio', 'XML', 'Service Workers', 'Git / GitHub', 'Vercel', 'Render']
  }
];

const timeline = [
  {
    period: '2022 - 2025',
    title: 'B.Sc. (Information Technology)',
    org: 'Vidya Vikas College of Science, Commerce and Arts, University of Mumbai',
    badge: 'CGPA: 7.90',
    desc: 'Graduated in Information Technology with hands-on projects in database systems, Android development, and full-stack web engineering.'
  },
  {
    period: '2024',
    title: 'Introduction to Artificial Intelligence',
    org: 'Infosys Springboard',
    badge: 'Certified',
    desc: 'Completed foundational coursework covering artificial intelligence concepts, data pipelines, and applied machine learning workflows.'
  },
  {
    period: 'June 2025',
    title: 'Cyber and Technology Job Simulations',
    org: 'Deloitte',
    badge: 'Dual Simulation',
    desc: 'Completed both Deloitte Cyber Job Simulation and Technology Job Simulation, analyzing security posture and enterprise architecture trade-offs.'
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-5 sm:px-10 md:px-16 max-w-6xl mx-auto z-20">
      <div className="flex flex-col items-start mb-12 border-b border-[#c9a227]/20 pb-8">
        <span className="text-xs font-semibold tracking-[0.28em] uppercase text-[#c9a227] mb-2">
          Profile and Expertise
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#ede9df] mb-3">
          Architecting Robust <span className="text-[#c9a227] font-serif">Solutions</span>
        </h2>
        <p className="max-w-2xl text-[#ede9df]/70 text-xs sm:text-sm leading-relaxed">
          B.Sc. Information Technology graduate from the University of Mumbai with hands-on experience across Java, MERN, Android development, and relational/NoSQL databases.
        </p>
      </div>

      {/* Symmetrical Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col gap-6">
          <TiltCard as="div" className="rounded-sm p-6 sm:p-7" data-interactive="true" maxTilt={3}>
            <h3 className="text-xl font-bold text-[#ede9df] mb-3">About Me</h3>
            <p className="text-xs sm:text-sm text-[#ede9df]/80 leading-relaxed mb-4">
              I am a Full Stack Developer focused on building reliable, maintainable software systems. From low-latency WebRTC pipelines and ACID-compliant MongoDB ledgers to responsive mobile-ready interfaces, I prioritize correctness, speed, and clean architecture.
            </p>
            <div className="pt-3 border-t border-[#c9a227]/15 text-xs text-[#ede9df]/70 space-y-1.5">
              <div>
                <span className="font-semibold text-[#c9a227]">Languages:</span> English, Hindi, Marathi, Odia
              </div>
              <div>
                <span className="font-semibold text-[#c9a227]">Location:</span> Mumbai, Maharashtra, India
              </div>
            </div>
          </TiltCard>

          <TiltCard as="div" className="rounded-sm p-6 sm:p-7" data-interactive="true" maxTilt={3}>
            <h3 className="text-xl font-bold text-[#ede9df] mb-5">Education and Certifications</h3>
            <div className="space-y-5">
              {timeline.map((item, idx) => (
                <div key={idx} className="pb-4 border-b border-[#355cc2]/25 last:border-b-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-mono text-[#c9a227]">{item.period}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-sm bg-[#0d1c45] text-[#c9a227] border border-[#c9a227]/30">
                      {item.badge}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#ede9df]">{item.title}</div>
                  <div className="text-xs text-[#ede9df]/60 mb-1.5">{item.org}</div>
                  <p className="text-xs text-[#ede9df]/75 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </TiltCard>
        </div>

        <TiltCard as="div" className="rounded-sm p-6 sm:p-7" data-interactive="true" maxTilt={3}>
          <div className="flex items-center justify-between gap-2 mb-6 border-b border-[#c9a227]/15 pb-3">
            <h3 className="text-xl font-bold text-[#ede9df]">Technical Stack</h3>
            <span className="text-[11px] font-mono text-[#c9a227]">Core Competencies</span>
          </div>
          <div className="space-y-5">
            {skillCategories.map((cat) => (
              <div key={cat.name} className="space-y-2">
                <div className="text-xs font-semibold text-[#c9a227] tracking-wider uppercase">
                  {cat.name}
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-sm text-xs font-medium text-[#ede9df]/90 bg-[#060c1d] border border-[#355cc2]/35 hover:border-[#c9a227]/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
