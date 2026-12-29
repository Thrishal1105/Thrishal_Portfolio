import React from 'react';
import { SectionId } from '../../types';
import { Code, Database, BrainCircuit, Cloud, Server } from 'lucide-react';

interface HomeProps {
  onNavigate: (id: SectionId) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    section: SectionId
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(section);
  };

  return (
    <section
      aria-labelledby="home-heading"
      className="h-full flex flex-col justify-center px-12 relative overflow-hidden"
    >
      {/* Decorative Circles */}
      <div
        aria-hidden="true"
        className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-neon-green/5 rounded-full blur-3xl pointer-events-none"
      ></div>
      <div
        aria-hidden="true"
        className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none"
      ></div>

      {/* Floating Icons Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[38%] right-[18%] animate-float-delayed text-blue-500/40 hover:text-blue-400 transition-colors duration-500 pointer-events-auto cursor-default">
          <Code size={48} strokeWidth={1.5} />
        </div>
        <div className="absolute top-[15%] right-[10%] animate-float text-orange-500/40 hover:text-orange-400 transition-colors duration-500 pointer-events-auto cursor-default">
          <Database size={36} strokeWidth={1.5} />
        </div>
        <div className="absolute top-[28%] right-[32%] animate-float-slow text-purple-500/40 hover:text-purple-400 transition-colors duration-500 pointer-events-auto cursor-default">
          <BrainCircuit size={32} strokeWidth={1.5} />
        </div>
        <div className="absolute bottom-[25%] right-[15%] animate-float text-emerald-500/40 hover:text-emerald-400 transition-colors duration-500 pointer-events-auto cursor-default">
          <Cloud size={44} strokeWidth={1.5} />
        </div>
        <div className="absolute bottom-[18%] right-[35%] animate-float-delayed text-rose-500/40 hover:text-rose-400 transition-colors duration-500 pointer-events-auto cursor-default">
          <Server size={28} strokeWidth={1.5} />
        </div>
      </div>

      <div className="z-10 animate-fade-in-up">
        <span className="inline-block py-1 px-3 rounded bg-neon-green/10 text-neon-green font-mono text-sm mb-6 border border-neon-green/20">
          Welcome to my portfolio
        </span>

        <h1
          id="home-heading"
          className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-6 text-white relative"
        >
          I Build <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
            Digital
          </span>{' '}
          <br />
          <span className="relative z-10">
            Solutions
            <svg
              aria-hidden="true"
              className="absolute w-full h-3 -bottom-1 left-0 text-neon-green -z-10 opacity-70"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
            >
              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
            </svg>
          </span>
        </h1>

        <p className="font-sans text-gray-400 text-lg max-w-xl leading-relaxed mb-10">
          I am Dharshanoj Thrishal, a Software Engineer building AI, machine learning, RAG, and
          full-stack web applications with Python, React, LangChain, ChromaDB, and AWS.
        </p>

        <div className="flex gap-4">
          <a
            href="/projects"
            onClick={(e) => handleLinkClick(e, 'projects')}
            className="inline-flex items-center justify-center px-8 py-4 bg-neon-green text-navy-panel font-heading font-bold rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-glow"
          >
            View Projects
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-gray-600 text-white font-heading font-semibold rounded-full hover:border-white hover:bg-white/5 transition-all duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};
