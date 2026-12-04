import React, { useState } from 'react';
import { Award, BookOpen, Code, Cpu, Database, Globe, Smartphone, Sparkles, Terminal, Calendar, GraduationCap } from 'lucide-react';
import { sound } from '../utils/sound';

const skillCategories = [
  {
    name: "Core Languages",
    icon: Code,
    skills: ["Java", "Python", "JavaScript (ES6+)", "SQL", "Solidity"]
  },
  {
    name: "Full Stack & Web",
    icon: Globe,
    skills: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "Tailwind CSS", "HTML5/CSS3"]
  },
  {
    name: "Real-Time & Architecture",
    icon: Cpu,
    skills: ["WebRTC", "Socket.io", "Docker", "Redis", "REST APIs", "Web3.js"]
  },
  {
    name: "Databases & Storage",
    icon: Database,
    skills: ["MongoDB (Replica Sets)", "MySQL", "SQLite", "JDBC", "Cloudinary"]
  },
  {
    name: "Mobile & Platforms",
    icon: Smartphone,
    skills: ["Android Studio", "XML", "Service Workers", "Git / GitHub", "Vercel", "Render"]
  }
];

const timeline = [
  {
    period: "2022 – 2025",
    title: "B.Sc. (Information Technology)",
    org: "Vidya Vikas College, University of Mumbai",
    badge: "CGPA: 7.90",
    desc: "Graduated with honors in Information Technology. Specialized in database systems, software engineering, Android development, and web frameworks.",
    icon: GraduationCap,
    accent: "gold"
  },
  {
    period: "2024",
    title: "Introduction to Artificial Intelligence",
    org: "Infosys Springboard",
    badge: "Certified",
    desc: "Completed comprehensive training on AI fundamentals, machine learning workflows, and practical application pipelines.",
    icon: Award,
    accent: "royal"
  },
  {
    period: "June 2025",
    title: "Cyber & Tech Simulations",
    org: "Deloitte",
    badge: "Dual Simulation",
    desc: "Successfully finished Deloitte Cyber Job Simulation and Technology Job Simulation, evaluating enterprise vulnerability vectors and software scalability.",
    icon: Award,
    accent: "gold"
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-5 sm:px-10 md:px-16 max-w-7xl mx-auto z-20">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-gold" />
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-gold">
            Profile &amp; Expertise
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Architecting Robust <span className="text-gold-gradient font-serif">Solutions</span>
        </h2>
        <p className="max-w-2xl text-white/60 text-xs sm:text-sm leading-relaxed">
          B.Sc. Information Technology graduate from the University of Mumbai with deep hands-on expertise across MERN, Java, distributed architecture, and responsive UI engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Bio & Education Timeline (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Bio Card */}
          <div 
            className="glass-card rounded-3xl p-7 sm:p-8 relative overflow-hidden" 
            data-interactive="true"
            onMouseEnter={() => sound.playHover()}
          >
            <h3 className="text-xl font-bold text-white mb-3">
              About Me
            </h3>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-light mb-4">
              I am a Full Stack Developer passionate about solving real-world challenges through elegant, resilient engineering. From building low-latency real-time video communications to deploying decentralized smart contracts, I obsess over performance, clean code, and delightful user experiences.
            </p>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10 text-xs text-white/60">
              <span className="font-medium text-gold">Languages:</span>
              <span>English, Hindi, Marathi, Odia</span>
            </div>
            <div className="pt-2 text-xs text-white/60">
              <span className="font-medium text-gold">Location:</span> Mumbai, Maharashtra, India
            </div>
          </div>

          {/* Interactive Journey Timeline */}
          <div 
            className="glass-card rounded-3xl p-7 sm:p-8" 
            data-interactive="true"
            onMouseEnter={() => sound.playHover()}
          >
            <div className="flex items-center gap-2.5 mb-6">
              <Calendar className="w-5 h-5 text-gold" />
              <h3 className="text-xl font-bold text-white">Journey &amp; Milestones</h3>
            </div>
            <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-gold before:via-royal-500 before:to-transparent">
              {timeline.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="relative pl-8">
                    <div className="absolute left-1.5 top-1 w-3 h-3 rounded-full bg-gold shadow-gold-glow -translate-x-1/2" />
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-mono text-gold-light">{item.period}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-royal-700/60 text-gold border border-gold/30">
                        {item.badge}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white">{item.title}</div>
                    <div className="text-xs text-white/60 mb-1">{item.org}</div>
                    <p className="text-xs text-white/70 font-light leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Skills Matrix (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div 
            className="glass-card rounded-3xl p-7 sm:p-8" 
            data-interactive="true"
            onMouseEnter={() => sound.playHover()}
          >
            <div className="flex items-center justify-between gap-2.5 mb-6">
              <div className="flex items-center gap-2.5">
                <Terminal className="w-5 h-5 text-gold" />
                <h3 className="text-xl font-bold text-white">Technical Arsenal</h3>
              </div>
              <span className="text-[11px] font-mono text-gold/70">Verified Competency</span>
            </div>
            <div className="space-y-6">
              {skillCategories.map((cat) => {
                const IconComponent = cat.icon;
                return (
                  <div key={cat.name} className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-gold tracking-wider uppercase">
                      <IconComponent className="w-3.5 h-3.5" />
                      <span>{cat.name}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          onMouseEnter={() => sound.playHover()}
                          className="px-3 py-1.5 rounded-xl text-xs font-medium text-white/90 bg-royal-900/60 border border-royal-500/30 hover:border-gold/50 hover:bg-royal-800/70 hover:scale-105 transition-all shadow-sm cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
