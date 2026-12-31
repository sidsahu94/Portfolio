import React from 'react';
import TechnologyConstellation from './TechnologyConstellation';

const timeline = [
  {
    period: '2022 – 2025',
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
    accent: '#B84E35',
    title: 'Architecture & Correctness',
    text: 'Start from clear data boundaries, ACID-safe mutations, and explicit error states before polishing surfaces.',
  },
  {
    index: '02',
    accent: '#315D9B',
    title: 'Real-Time Discipline',
    text: 'Scale sockets horizontally with Pub/Sub, keep UI rendering virtualized, and avoid blocking main-thread loops.',
  },
  {
    index: '03',
    accent: '#65765B',
    title: 'Responsive Craft',
    text: 'Design for both 360px phones and 1920px monitors with accessible contrast, reduced-motion safety, and fast loads.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-5 sm:px-10 md:px-16 bg-[#EAE3D8] text-[#20201E] border-t border-[#20201E]/15 z-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#20201E]/20">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#315D9B]" aria-hidden="true" />
              <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#315D9B]">
                Profile · Timeline · Capabilities
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4.8vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-[#20201E]">
              Architecting Robust <em className="italic font-semibold text-[#B84E35]">Systems</em>
            </h2>
          </div>
          <p className="max-w-md text-[#55524D] text-sm leading-relaxed">
            B.Sc. Information Technology graduate from the University of Mumbai with hands-on experience across Java, MERN, Android development, and relational/NoSQL databases.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left editorial column: bio + education timeline */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#20201E] mb-3">About</h3>
              <p className="text-sm text-[#55524D] leading-relaxed mb-5">
                I am a Full Stack Developer focused on building reliable, maintainable software systems. From low-latency WebRTC pipelines and ACID-compliant MongoDB ledgers to responsive mobile-ready interfaces, I prioritize correctness, speed, and clean architecture.
              </p>
              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#20201E]/15 text-xs">
                <div>
                  <dt className="font-mono uppercase tracking-wider text-[#B84E35] mb-1">Languages</dt>
                  <dd className="text-[#20201E] font-medium">English, Hindi, Marathi, Odia</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-wider text-[#B84E35] mb-1">Location</dt>
                  <dd className="text-[#20201E] font-medium">Mumbai, India</dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-[#20201E] mb-5">Education & Certifications</h3>
              <div className="relative pl-5 border-l border-[#20201E]/25 space-y-6">
                {timeline.map((item, idx) => (
                  <div key={idx} className="relative">
                    <span
                      className="absolute -left-[24px] top-1.5 w-2 h-2 rounded-full bg-[#B84E35]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-mono text-[#B84E35]">{item.period}</span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#315D9B]">
                        {item.badge}
                      </span>
                    </div>
                    <div className="font-display text-base font-bold text-[#20201E]">{item.title}</div>
                    <div className="text-xs text-[#55524D] mb-1.5">{item.org}</div>
                    <p className="text-xs text-[#55524D] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: interactive capability constellation */}
          <div className="lg:col-span-7">
            <TechnologyConstellation />
          </div>
        </div>

        {/* Engineering Approach — open hairline columns (zero nested boxes) */}
        <div className="mt-16 pt-10 border-t border-[#20201E]/20">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl font-bold text-[#20201E]">Engineering Approach</h3>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#55524D]">
              Principles
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {approach.map((item) => (
              <div key={item.index} className="pt-4 border-t-2" style={{ borderColor: item.accent }}>
                <div className="font-mono text-xs mb-2" style={{ color: item.accent }}>
                  {item.index}
                </div>
                <div className="font-display text-lg font-bold text-[#20201E] mb-2">{item.title}</div>
                <p className="text-sm text-[#55524D] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
