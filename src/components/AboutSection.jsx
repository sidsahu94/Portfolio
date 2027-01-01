import React, { useState } from 'react';
import { skillGroups } from '../data/training';

export default function AboutSection() {
  const [activeSkillGroup, setActiveSkillGroup] = useState(skillGroups[0].id);

  return (
    <section
      id="about"
      className="relative py-24 px-5 sm:px-10 md:px-16 bg-[#101E3B] text-[#F5F0E8] border-t border-[#C9A34E]/25 z-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* About Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-20 border-b border-[#C9A34E]/20 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#C9A34E]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E3C982]">
                About · Engineering Philosophy
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[#FFFCF7]">
              Software Built With <em className="italic font-semibold text-gold-accent">Discipline</em>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-[17px] leading-relaxed text-[#F5F0E8]/82">
            <p>
              I am <strong className="text-[#FFFCF7] font-semibold">Sidhanta Manoj Sahu</strong>, a Java Full Stack Developer based in Mumbai and a B.Sc. Information Technology graduate from the University of Mumbai. I focus on building reliable, maintainable software systems spanning backend APIs, relational and NoSQL databases, real-time web communication, and Android applications.
            </p>
            <p>
              Whether structuring JDBC database operations in Java, synchronizing horizontal Socket.io clusters through Redis Pub/Sub, or designing responsive React interfaces, I start from correctness, clear data boundaries, and readable architecture before layering visual craft.
            </p>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-5 pt-5 border-t border-[#F5F0E8]/15 text-xs font-mono">
              <div>
                <dt className="text-[#E3C982] uppercase tracking-wider mb-1">Primary Focus</dt>
                <dd className="text-[#FFFCF7] font-sans text-sm font-medium">Java Full Stack</dd>
              </div>
              <div>
                <dt className="text-[#E3C982] uppercase tracking-wider mb-1">Languages</dt>
                <dd className="text-[#FFFCF7] font-sans text-sm font-medium">English, Hindi, Marathi, Odia</dd>
              </div>
              <div>
                <dt className="text-[#E3C982] uppercase tracking-wider mb-1">Base</dt>
                <dd className="text-[#FFFCF7] font-sans text-sm font-medium">Mumbai, India</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Skills Landscape (#skills) — structured by real capability, zero arbitrary percentages */}
        <div id="skills" className="pt-20 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-[#801B35]" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E3C982]">
                  Technical Landscape
                </span>
              </div>
              <h2 className="font-display text-[clamp(1.9rem,4vw,3.1rem)] font-bold tracking-tight text-[#FFFCF7]">
                Verified <em className="italic font-semibold text-[#E3C982]">Capabilities</em>
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#F5F0E8]/70 leading-relaxed">
              Grouped strictly by technologies demonstrated in coursework, QSpiders training, and live deployed projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillGroups.map((group) => {
              const selected = activeSkillGroup === group.id;
              return (
                <button
                  type="button"
                  key={group.id}
                  onClick={() => setActiveSkillGroup(group.id)}
                  data-interactive="true"
                  className={`text-left p-6 rounded-[2px] border transition-colors ${
                    selected
                      ? 'bg-[#193B70]/55 border-[#C9A34E]'
                      : 'bg-[#17151A]/45 border-[#F5F0E8]/14 hover:border-[#C9A34E]/55'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: group.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E3C982]/85 tabular-nums">
                      {group.items.length} skills
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#FFFCF7] mb-1.5">
                    {group.title}
                  </h3>
                  <p className="text-xs text-[#F5F0E8]/70 leading-relaxed mb-4">
                    {group.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-[11px] font-mono text-[#FFFCF7]/90 bg-[#0d1629] border border-[#F5F0E8]/15"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
