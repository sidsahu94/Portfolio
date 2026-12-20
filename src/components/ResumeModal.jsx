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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#060c1d]/90"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#09132e] border border-[#c9a227]/40 rounded-sm flex flex-col overflow-hidden text-[#ede9df]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#c9a227]/20 bg-[#060c1d]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-[#c9a227] text-[#060c1d] font-serif font-bold text-xs flex items-center justify-center">
              SS
            </div>
            <div>
              <h2 id="resume-modal-title" className="text-sm sm:text-base font-bold text-[#ede9df]">
                Curriculum Vitae
              </h2>
              <p className="text-[11px] sm:text-xs text-[#c9a227]">
                Sidhanta Manoj Sahu | Full Stack Developer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              data-interactive="true"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#c9a227] hover:bg-[#d9b648] text-[#060c1d] text-xs font-semibold transition-colors"
            >
              <IconDownload className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={handlePrint}
              data-interactive="true"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#0d1c45] hover:bg-[#12275e] text-xs font-semibold text-[#ede9df] border border-[#c9a227]/30 transition-colors"
            >
              <IconPrint className="w-3.5 h-3.5 text-[#c9a227]" />
              <span>Print</span>
            </button>

            <button
              onClick={onClose}
              data-interactive="true"
              aria-label="Close resume modal"
              className="p-1.5 rounded-sm bg-[#0d1c45] hover:bg-[#12275e] border border-[#c9a227]/30 text-[#ede9df] transition-colors"
            >
              <IconClose className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 text-sm">
          <div className="border-b border-[#c9a227]/25 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#ede9df] uppercase">
                Sidhanta Manoj Sahu
              </h1>
              <div className="text-base font-semibold text-[#c9a227] tracking-wider mt-0.5">
                FULL STACK DEVELOPER
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-[#ede9df]/75 mt-2">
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
                className="px-3 py-1.5 rounded-sm bg-[#0d1c45] border border-[#c9a227]/30 text-[#ede9df] hover:border-[#c9a227]"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/sidsahu94"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-sm bg-[#0d1c45] border border-[#c9a227]/30 text-[#ede9df] hover:border-[#c9a227]"
              >
                GitHub
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#c9a227] mb-2 border-b border-[#c9a227]/15 pb-1">
              About Me
            </h3>
            <p className="text-xs text-[#ede9df]/80 leading-relaxed">
              B.Sc. IT graduate with strong hands-on experience in Android and web development. Skilled in full-stack technologies (MERN), REST APIs, databases, and UI/UX design. Passionate about developing innovative, high-performance applications that solve real-world problems.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#c9a227] mb-3 border-b border-[#c9a227]/15 pb-1">
              Education
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                <div>
                  <span className="font-semibold text-[#ede9df]">B.Sc. (Information Technology)</span>, Vidya Vikas College of Science, Commerce and Arts, University of Mumbai
                </div>
                <div className="font-mono text-[#c9a227] font-medium mt-0.5 sm:mt-0">2022-2025 | CGPA: 7.90</div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-[#ede9df]/75">
                <div>
                  <span className="font-semibold text-[#ede9df]/90">HSC (12th)</span>, Vikas College of Science, Commerce and Arts
                </div>
                <div className="font-mono text-[#ede9df]/55 mt-0.5 sm:mt-0">2020-2022 | 56%</div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-[#ede9df]/75">
                <div>
                  <span className="font-semibold text-[#ede9df]/90">SSC (10th)</span>, Karthika High School
                </div>
                <div className="font-mono text-[#ede9df]/55 mt-0.5 sm:mt-0">2019-2020 | 73%</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#c9a227] mb-3 border-b border-[#c9a227]/15 pb-1">
              Experience and Projects
            </h3>
            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-sm bg-[#060c1d] border border-[#355cc2]/35">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1.5">
                  <span className="font-bold text-[#ede9df] text-sm">Ultimate Social: Scalable Real-Time Network</span>
                  <a href="https://ultimate-social-app.vercel.app" target="_blank" rel="noreferrer" className="text-[#c9a227] inline-flex items-center gap-1 hover:underline text-[11px]">
                    Live App <IconExternal className="w-3 h-3" />
                  </a>
                </div>
                <ul className="list-disc list-inside space-y-1 text-[#ede9df]/80">
                  <li><strong>Scalable Architecture:</strong> Engineered containerized MERN application using Docker and Redis for horizontal scaling and synchronized real-time events.</li>
                  <li><strong>Performance and Media:</strong> Built low-latency messaging and WebRTC video calls, optimizing chat rendering with UI virtualization.</li>
                  <li><strong>Security and Fintech:</strong> Secured auth with HttpOnly cookies and OTPs, and implemented an internal wallet using MongoDB ACID transactions.</li>
                </ul>
                <div className="mt-2 text-[11px] font-mono text-[#c9a227]">
                  Tech Stack: MongoDB (Replica Set), Express, React, Node.js, Redis, Docker, WebRTC, Socket.io
                </div>
              </div>

              <div className="p-3.5 rounded-sm bg-[#060c1d] border border-[#355cc2]/35">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1.5">
                  <span className="font-bold text-[#ede9df] text-sm">Smart Billing System</span>
                  <a href="https://bill-o178.onrender.com" target="_blank" rel="noreferrer" className="text-[#c9a227] inline-flex items-center gap-1 hover:underline text-[11px]">
                    Live App <IconExternal className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-[#ede9df]/80 mb-1">
                  Built a smart billing app with user authentication (Register, Login, OTP Verification), dashboard analytics, product/customer management, invoice generation and sharing, SQLite bill history, responsive UI, and offline support.
                </p>
                <div className="text-[11px] font-mono text-[#c9a227]">
                  Tech Stack: HTML, CSS, JavaScript, Bootstrap, Node.js, Express.js, SQLite, JWT Auth, Render
                </div>
              </div>

              <div className="p-3.5 rounded-sm bg-[#060c1d] border border-[#355cc2]/35">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1.5">
                  <span className="font-bold text-[#ede9df] text-sm">Blockchain Voting System</span>
                  <a href="https://blockchain-voting-zmvn.onrender.com" target="_blank" rel="noreferrer" className="text-[#c9a227] inline-flex items-center gap-1 hover:underline text-[11px]">
                    Live App <IconExternal className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-[#ede9df]/80 mb-1">
                  Created a decentralized voting app ensuring transparency and security using Solidity smart contracts integrated with Web3.js and a Node.js backend.
                </p>
                <div className="text-[11px] font-mono text-[#c9a227]">
                  Tech Stack: HTML, CSS, JS, Solidity, Web3.js, Node.js
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#c9a227] mb-3 border-b border-[#c9a227]/15 pb-1">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div><strong className="text-[#ede9df]">Programming:</strong> <span className="text-[#ede9df]/75">Python, Java, JavaScript</span></div>
              <div><strong className="text-[#ede9df]">Web Dev:</strong> <span className="text-[#ede9df]/75">React.js, Redux Toolkit, Node.js, Express.js, Tailwind CSS, Socket.io, WebRTC, Docker</span></div>
              <div><strong className="text-[#ede9df]">Databases:</strong> <span className="text-[#ede9df]/75">MongoDB, MySQL, SQLite, JDBC</span></div>
              <div><strong className="text-[#ede9df]">Mobile Dev:</strong> <span className="text-[#ede9df]/75">Android Studio, XML, SQLite</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
