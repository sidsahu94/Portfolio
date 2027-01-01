import React, { useRef } from 'react';
import { qspidersTraining, careerTimeline } from '../data/training';

/*
 * Dedicated QSpiders Java Full Stack Development section & factual career timeline.
 * Enforces strict accuracy: `Certificate Pending` neutral frame until the genuine
 * official document is issued and configured in src/data/training.js.
 */
export default function TrainingSection() {
  const frameRef = useRef(null);

  const handleMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 5).toFixed(2)}deg) rotateY(${((px - 0.5) * 5).toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const isIssued =
    qspidersTraining.certificate.status === 'issued' && Boolean(qspidersTraining.certificate.fileUrl);

  return (
    <section
      id="training"
      className="relative py-24 px-5 sm:px-10 md:px-16 bg-[#F5F0E8] text-[#17151A] border-t border-[#17151A]/12 z-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#17151A]/15">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#C9A34E]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#801B35]">
                Professional Training &amp; Development
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold tracking-tight leading-[1.08] text-[#17151A]">
              QSpiders &amp; <em className="italic font-semibold text-[#193B70]">Career Timeline</em>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#625C61] leading-relaxed">
            Factual chronology distinguishing academic education, professional training, employment, and verified simulations.
          </p>
        </div>

        {/* Two-column Credential Showcase + Career Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: QSpiders Training & Certificate Pending Frame (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-jewel p-6 sm:p-7 text-[#F5F0E8] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E3C982]">
                  {qspidersTraining.institution}
                </span>
                <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[#801B35] text-[#FFFCF7] border border-[#E3C982]/40">
                  {qspidersTraining.status}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-[#FFFCF7]">
                  {qspidersTraining.program}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#F5F0E8]/80 leading-relaxed">
                  {qspidersTraining.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#C9A34E]/25">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E3C982] mb-2.5">
                  Verified Study Technologies
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {qspidersTraining.verifiedTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono text-[#F5F0E8]/90 bg-[#101E3B]/80 border border-[#C9A34E]/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Metallic-gold Certificate Presentation Frame */}
            <div
              ref={frameRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              className="exhibit-surface p-6 border-2 border-[#C9A34E]/55 transition-transform duration-200 ease-out"
              data-interactive="true"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#801B35]">
                  {qspidersTraining.certificate.officialTitle}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#625C61]">
                  {isIssued ? 'Verified' : 'Pending'}
                </span>
              </div>

              {isIssued ? (
                <div className="space-y-4">
                  <img
                    src={qspidersTraining.certificate.fileUrl}
                    alt={`Official ${qspidersTraining.certificate.officialTitle}`}
                    className="w-full h-auto border border-[#17151A]/15"
                    loading="lazy"
                  />
                  <a
                    href={qspidersTraining.certificate.fileUrl}
                    download
                    className="btn-vfx inline-flex px-4 py-2 text-xs font-semibold bg-[#801B35] text-[#FFFCF7]"
                  >
                    Download Certificate
                  </a>
                </div>
              ) : (
                <div className="py-10 px-4 border border-dashed border-[#C9A34E]/65 bg-[#F5F0E8] text-center space-y-2">
                  <div className="font-display text-xl font-bold text-[#17151A]">
                    Certificate Pending
                  </div>
                  <p className="text-xs text-[#625C61] max-w-xs mx-auto leading-relaxed">
                    {qspidersTraining.certificate.note}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Editorial Career Timeline (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative pl-6 sm:pl-8 border-l-2 border-[#C9A34E]/65 space-y-8">
              {careerTimeline.map((item) => (
                <article key={item.id} className="relative pb-6 border-b border-[#17151A]/12 last:border-b-0 last:pb-0">
                  <span
                    className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full border-2 border-[#F5F0E8]"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#801B35]">
                        {item.kind}
                      </span>
                      <span className="text-[#17151A]/25">·</span>
                      <span className="font-mono text-[11px] text-[#625C61]">{item.period}</span>
                    </div>
                    <span
                      className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#FFFCF7]"
                      style={{ backgroundColor: item.accent }}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#17151A]">
                    {item.title}
                  </h3>
                  <div className="text-xs font-medium text-[#193B70] mt-0.5 mb-2">{item.org}</div>
                  <p className="text-sm text-[#625C61] leading-relaxed">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
