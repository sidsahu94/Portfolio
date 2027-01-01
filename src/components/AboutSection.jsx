import React from 'react';
import TiltCard from './TiltCard';
import TechnologyConstellation from './TechnologyConstellation';

const timeline = [
  {
    period: '2022 - 2025',
    title: 'B.Sc. (Information Technology)',
    org: 'Vidya Vikas College of Science, Commerce and Arts, University of Mumbai',
    badge: 'CGPA: 7.90',
    desc: 'Graduated in Information Technology with hands-on projects in database systems, Android development, and full-stack web engineering.',
  },
  {
    period: '2024',
    title: 'Introduction to Artificial Intelligence',
    org: 'Infosys Springboard',
    badge: 'Certified',
    desc: 'Completed foundational coursework covering artificial intelligence concepts, data pipelines, and applied machine learning workflows.',
  },
  {
    period: 'June 2025',
    title: 'Cyber and Technology Job Simulations',
    org: 'Deloitte',
    badge: 'Dual Simulation',
    desc: 'Completed both Deloitte Cyber Job Simulation and Technology Job Simulation, analyzing security posture and enterprise architecture trade-offs.',
  },
];

const approach = [
  {
    index: '01',
    title: 'Architecture & Correctness',
    text: 'Start from clear data boundaries, ACID-safe mutations, and explicit error states before polishing surfaces.',
  },
  {
    index: '02',
    title: 'Real-Time Discipline',
    text: 'Scale sockets horizontally with Pub/Sub, keep UI rendering virtualized, and avoid blocking main-thread loops.',
  },
  {
    index: '03',
    title: 'Responsive Craft',
    text: 'Design for both 375px phones and 1440px+ monitors with accessible contrast, reduced-motion safety, and fast loads.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-5 sm:px-10 md:px-16 max-w-6xl mx-auto z-20">
      <div className="flex flex-col items-start mb-12 border-b border-[#c9a227]/20 pb-8">
        <span className="text-xs font-semibold tracking-[0.28em] uppercase text-[#c9a227] mb-2">
          Profile, Timeline & Stack
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#ede9df] mb-3">
          Architecting Robust <span className="text-emerald-gold font-serif">Solutions</span>
        </h2>
        <p className="max-w-2xl text-[#ede9df]/70 text-xs sm:text-sm leading-relaxed">
          B.Sc. Information Technology graduate from the University of Mumbai with hands-on experience across Java, MERN, Android development, and relational/NoSQL databases.
        </p>
      </div>

      {/* Asymmetric Editorial Layout: Story + Timeline (5 cols) | Interactive Constellation (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <TiltCard as="div" className="rounded-sm p-6 sm:p-7" data-interactive="true" maxTilt={2.5}>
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

          <TiltCard as="div" className="rounded-sm p-6 sm:p-7" data-interactive="true" maxTilt={2.5}>
            <h3 className="text-xl font-bold text-[#ede9df] mb-5">Education & Certifications</h3>
            <div className="relative pl-5 border-l border-[#c9a227]/35 space-y-6">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative">
                  <span
                    className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full bg-[#c9a227] border-2 border-[#060c1d]"
                    aria-hidden="true"
                  />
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

        <div className="lg:col-span-7">
          <TechnologyConstellation />
        </div>
      </div>

      {/* Engineering Approach Strip */}
      <div className="mt-12 pt-10 border-t border-[#c9a227]/20">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h3 className="text-lg sm:text-xl font-bold text-[#ede9df]">Engineering Approach</h3>
          <span className="text-[11px] font-mono text-[#c9a227] uppercase tracking-wider">Principles</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {approach.map((item) => (
            <div
              key={item.index}
              className="p-5 rounded-sm bg-[#09132e] border-t-2 border-[#c9a227]/55 border-x border-b border-x-[#355cc2]/25 border-b-[#355cc2]/25"
            >
              <div className="text-xs font-mono text-[#c9a227] mb-2">{item.index}</div>
              <div className="text-sm font-bold text-[#ede9df] mb-1.5">{item.title}</div>
              <p className="text-xs text-[#ede9df]/75 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
