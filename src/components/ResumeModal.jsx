import React from 'react';
import { IconClose, IconDownload, IconExternal, IconPrint } from './Icons';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Sidhanta_Manoj_Sahu_Resume.pdf';
    link.download = 'Sidhanta_Manoj_Sahu_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#030712]/75 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] modal-shell rounded-3xl flex flex-col overflow-hidden text-[#f5f1e8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/10 bg-white/[0.03]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full btn-gold font-serif font-bold text-xs flex items-center justify-center">
              SS
            </div>
            <div>
              <h2 id="resume-modal-title" className="text-sm sm:text-base font-bold text-[#f5f1e8]">
                Curriculum Vitae
              </h2>
              <p className="text-[11px] sm:text-xs text-[#f6d87d]">
                Sidhanta Manoj Sahu | Full Stack Developer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              data-interactive="true"
              className="btn-vfx btn-gold flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold"
            >
              <IconDownload className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={handlePrint}
              data-interactive="true"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] text-xs font-semibold text-[#f5f1e8] border border-white/15 transition-colors"
            >
              <IconPrint className="w-3.5 h-3.5 text-[#f6d87d]" />
              <span>Print</span>
            </button>

            <button
              onClick={onClose}
              data-interactive="true"
              aria-label="Close resume modal"
              className="p-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-[#f5f1e8] transition-colors"
            >
              <IconClose className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 text-sm">
          <div className="border-b border-white/10 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#f5f1e8] uppercase">
                Sidhanta Manoj Sahu
              </h1>
              <div className="text-base font-semibold text-gold-gradient tracking-wider mt-0.5">
                FULL STACK DEVELOPER
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-[#f5f1e8]/75 mt-2">
                <span>+91 7738681754</span>
                <span>sidhantas786@gmail.com</span>
                <span>Mumbai, Maharashtra</span>
              </div>
            </div>

            <div className="flex gap-2 text-xs">
              <a
                href="https://linkedin.com/in/sidhanta-sahu"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#2d5bd1]/25 border border-[#5b87f5]/40 text-[#dbe6ff] hover:bg-[#2d5bd1]/40 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/sidsahu94"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/15 text-[#f5f1e8] hover:border-[#f6d87d]/50 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#f6d87d] mb-2 border-b border-white/10 pb-1">
              About Me
            </h3>
            <p className="text-xs text-[#f5f1e8]/80 leading-relaxed">
              B.Sc. IT graduate with strong hands-on experience in Android and web development. Skilled in full-stack technologies (MERN), REST APIs, databases, and UI/UX design. Passionate about developing innovative, high-performance applications that solve real-world problems.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#f6d87d] mb-3 border-b border-white/10 pb-1">
              Education
            </h3>
            <div className="space-y-2.5 text-xs">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                <div>
                  <span className="font-semibold text-[#f5f1e8]">B.Sc. (Information Technology)</span>, Vidya Vikas College of Science, Commerce and Arts, University of Mumbai
                </div>
                <div className="font-mono text-[#f6d87d] font-medium mt-0.5 sm:mt-0">2022-2025 | CGPA: 7.90</div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-[#f5f1e8]/75">
                <div>
                  <span className="font-semibold text-[#f5f1e8]/90">HSC (12th)</span>, Vikas College of Science, Commerce and Arts
                </div>
                <div className="font-mono text-[#f5f1e8]/55 mt-0.5 sm:mt-0">2020-2022 | 56%</div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-[#f5f1e8]/75">
                <div>
                  <span className="font-semibold text-[#f5f1e8]/90">SSC (10th)</span>, Karthika High School
                </div>
                <div className="font-mono text-[#f5f1e8]/55 mt-0.5 sm:mt-0">2019-2020 | 73%</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#f6d87d] mb-3 border-b border-white/10 pb-1">
              Experience and Projects
            </h3>
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1.5">
                  <span className="font-bold text-[#f5f1e8] text-sm">Ultimate Social: Scalable Real-Time Network</span>
                  <a href="https://ultimate-social-app.vercel.app" target="_blank" rel="noreferrer" className="text-sky-300 inline-flex items-center gap-1 hover:underline text-[11px]">
                    Live App <IconExternal className="w-3 h-3" />
                  </a>
                </div>
                <ul className="list-disc list-inside space-y-1 text-[#f5f1e8]/80">
                  <li><strong>Scalable Architecture:</strong> Engineered containerized MERN application using Docker and Redis for horizontal scaling and synchronized real-time events.</li>
                  <li><strong>Performance and Media:</strong> Built low-latency messaging and WebRTC video calls, optimizing chat rendering with UI virtualization.</li>
                  <li><strong>Security and Fintech:</strong> Secured auth with HttpOnly cookies and OTPs, and implemented an internal wallet using MongoDB ACID transactions.</li>
                </ul>
                <div className="mt-2 text-[11px] font-mono text-sky-300">
                  Tech Stack: MongoDB (Replica Set), Express, React, Node.js, Redis, Docker, WebRTC, Socket.io
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1.5">
                  <span className="font-bold text-[#f5f1e8] text-sm">Smart Billing System</span>
                  <a href="https://bill-o178.onrender.com" target="_blank" rel="noreferrer" className="text-teal-300 inline-flex items-center gap-1 hover:underline text-[11px]">
                    Live App <IconExternal className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-[#f5f1e8]/80 mb-1">
                  Built a smart billing app with user authentication (Register, Login, OTP Verification), dashboard analytics, product/customer management, invoice generation and sharing, SQLite bill history, responsive UI, and offline support.
                </p>
                <div className="text-[11px] font-mono text-teal-300">
                  Tech Stack: HTML, CSS, JavaScript, Bootstrap, Node.js, Express.js, SQLite, JWT Auth, Render
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1.5">
                  <span className="font-bold text-[#f5f1e8] text-sm">Blockchain Voting System</span>
                  <a href="https://blockchain-voting-zmvn.onrender.com" target="_blank" rel="noreferrer" className="text-indigo-300 inline-flex items-center gap-1 hover:underline text-[11px]">
                    Live App <IconExternal className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-[#f5f1e8]/80 mb-1">
                  Created a decentralized voting app ensuring transparency and security using Solidity smart contracts integrated with Web3.js and a Node.js backend.
                </p>
                <div className="text-[11px] font-mono text-indigo-300">
                  Tech Stack: HTML, CSS, JS, Solidity, Web3.js, Node.js
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#f6d87d] mb-3 border-b border-white/10 pb-1">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div><strong className="text-[#f5f1e8]">Programming:</strong> <span className="text-[#f5f1e8]/75">Python, Java, JavaScript</span></div>
              <div><strong className="text-[#f5f1e8]">Web Dev:</strong> <span className="text-[#f5f1e8]/75">React.js, Redux Toolkit, Node.js, Express.js, Tailwind CSS, Socket.io, WebRTC, Docker</span></div>
              <div><strong className="text-[#f5f1e8]">Databases:</strong> <span className="text-[#f5f1e8]/75">MongoDB, MySQL, SQLite, JDBC</span></div>
              <div><strong className="text-[#f5f1e8]">Mobile Dev:</strong> <span className="text-[#f5f1e8]/75">Android Studio, XML, SQLite</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
