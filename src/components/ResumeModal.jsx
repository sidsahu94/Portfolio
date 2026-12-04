import React from 'react';
import { X, Download, Printer, ExternalLink, Mail, Phone, MapPin, Linkedin, Github, CheckCircle } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#0c1328] border border-gold/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-white/10 bg-royal-950/90">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-dark text-black font-serif font-bold text-xs flex items-center justify-center shadow-gold-glow">
              SS
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white">Curriculum Vitae</h2>
              <p className="text-[11px] sm:text-xs text-gold/90">Sidhanta Manoj Sahu • Full Stack Developer</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Download PDF button */}
            <button
              onClick={handleDownload}
              data-interactive="true"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gold hover:bg-gold-light text-black text-xs font-semibold transition-all shadow-[0_0_12px_rgba(212,175,55,0.4)]"
            >
              <Download className="w-3.5 h-3.5 text-black" />
              <span className="hidden xs:inline">Download PDF</span>
            </button>

            {/* Print button */}
            <button
              onClick={handlePrint}
              data-interactive="true"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors border border-white/10"
            >
              <Printer className="w-3.5 h-3.5 text-gold" />
              <span>Print</span>
            </button>

            {/* Close button */}
            <button
              onClick={onClose}
              data-interactive="true"
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content (Resume View) */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 text-sm">
          {/* Header Bar */}
          <div className="border-b border-gold/30 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white uppercase">
                Sidhanta Manoj Sahu
              </h1>
              <div className="text-base font-semibold text-gold tracking-wider mt-0.5">
                FULL STACK DEVELOPER
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-white/70 mt-2">
                <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-gold" /> +91 7738681754</span>
                <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-gold" /> sidhantas786@gmail.com</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-gold" /> Mumbai, Maharashtra</span>
              </div>
            </div>

            <div className="flex gap-2 text-xs">
              <a
                href="https://linkedin.com/in/sidhanta-sahu"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-lg bg-royal-700/60 border border-gold/30 text-white flex items-center gap-1 hover:bg-royal-600"
              >
                <Linkedin className="w-3 h-3 text-gold" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/sidsahu94"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-lg bg-royal-700/60 border border-gold/30 text-white flex items-center gap-1 hover:bg-royal-600"
              >
                <Github className="w-3 h-3 text-gold" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* About Me Summary */}
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-gold mb-2 border-b border-white/10 pb-1">
              About Me
            </h3>
            <p className="text-xs text-white/80 leading-relaxed font-light">
              B.Sc. IT graduate with strong hands-on experience in Android and web development. Skilled in full-stack technologies (MERN), REST APIs, databases, and UI/UX design. Passionate about developing innovative, high-performance applications that solve real-world problems.
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-gold mb-3 border-b border-white/10 pb-1">
              Education
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                <div>
                  <span className="font-semibold text-white">B.Sc. (Information Technology)</span> — Vidya Vikas College of Science, Commerce &amp; Arts, University of Mumbai
                </div>
                <div className="font-mono text-gold font-medium mt-0.5 sm:mt-0">2022–2025 | CGPA: 7.90</div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-white/70">
                <div>
                  <span className="font-semibold text-white/90">HSC (12th)</span> — Vikas College of Science, Commerce &amp; Arts
                </div>
                <div className="font-mono text-white/50 mt-0.5 sm:mt-0">2020–2022 | 56%</div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-white/70">
                <div>
                  <span className="font-semibold text-white/90">SSC (10th)</span> — Karthika High School
                </div>
                <div className="font-mono text-white/50 mt-0.5 sm:mt-0">2019–2020 | 73%</div>
              </div>
            </div>
          </div>

          {/* Experience & Projects */}
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-gold mb-3 border-b border-white/10 pb-1">
              Experience &amp; Projects
            </h3>
            <div className="space-y-4 text-xs">
              {/* Project 1 */}
              <div className="p-3.5 rounded-xl bg-royal-950/60 border border-royal-600/30">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1.5">
                  <span className="font-bold text-white text-sm">Ultimate Social — Scalable Real-Time Network</span>
                  <a href="https://ultimate-social-app.vercel.app" target="_blank" rel="noreferrer" className="text-gold flex items-center gap-1 hover:underline text-[11px]">
                    Live App <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <ul className="list-disc list-inside space-y-1 text-white/75 font-light">
                  <li><strong>Scalable Architecture:</strong> Engineered containerized MERN application using Docker and Redis for horizontal scaling and synchronized real-time events.</li>
                  <li><strong>Performance &amp; Media:</strong> Built low-latency messaging/video calls (WebRTC) and optimized chat performance using UI virtualization for zero-lag rendering.</li>
                  <li><strong>Security &amp; Fintech:</strong> Secured auth with HttpOnly cookies/OTPs and implemented an internal wallet using MongoDB ACID transactions.</li>
                </ul>
                <div className="mt-2 text-[11px] font-mono text-gold/90">
                  Tech Stack: MongoDB (Replica Set), Express, React, Node.js, Redis, Docker, WebRTC, Socket.io
                </div>
              </div>

              {/* Project 2 */}
              <div className="p-3.5 rounded-xl bg-royal-950/60 border border-royal-600/30">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1.5">
                  <span className="font-bold text-white text-sm">Smart Billing System</span>
                  <a href="https://bill-o178.onrender.com" target="_blank" rel="noreferrer" className="text-gold flex items-center gap-1 hover:underline text-[11px]">
                    Live App <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-white/75 font-light mb-1">
                  Built a full-featured smart billing app with user authentication (Register, Login, OTP Verification), dashboard analytics, product/customer management, invoice generation &amp; sharing, SQLite bill history, responsive UI, offline support.
                </p>
                <div className="text-[11px] font-mono text-gold/90">
                  Tech Stack: HTML, CSS, JavaScript, Bootstrap, Node.js, Express.js, SQLite, JWT Auth, Render
                </div>
              </div>

              {/* Project 3 */}
              <div className="p-3.5 rounded-xl bg-royal-950/60 border border-royal-600/30">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1.5">
                  <span className="font-bold text-white text-sm">Blockchain Voting System</span>
                  <a href="https://blockchain-voting-zmvn.onrender.com" target="_blank" rel="noreferrer" className="text-gold flex items-center gap-1 hover:underline text-[11px]">
                    Live App <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-white/75 font-light mb-1">
                  Created a decentralized voting app ensuring transparency and security using blockchain technology. Integrated Solidity smart contracts with Web3.js and Node.js backend.
                </p>
                <div className="text-[11px] font-mono text-gold/90">
                  Tech Stack: HTML, CSS, JS, Solidity, Web3.js, Node.js
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-gold mb-3 border-b border-white/10 pb-1">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div><strong className="text-white">Programming:</strong> <span className="text-white/70">Python, Java, JavaScript</span></div>
              <div><strong className="text-white">Web Dev:</strong> <span className="text-white/70">React.js, Redux Toolkit, Node.js, Express.js, Tailwind CSS, Socket.io, WebRTC, Docker</span></div>
              <div><strong className="text-white">Databases:</strong> <span className="text-white/70">MongoDB, MySQL, SQLite, JDBC</span></div>
              <div><strong className="text-white">Mobile Dev:</strong> <span className="text-white/70">Android Studio, XML, SQLite</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
