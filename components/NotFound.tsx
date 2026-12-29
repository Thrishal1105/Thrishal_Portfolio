import React from 'react';
import {
  Home,
  User,
  FileText,
  Briefcase,
  Trophy,
  Mail,
  Code,
  Compass,
  Terminal,
  ArrowRight,
} from 'lucide-react';
import { ROUTE_LIST } from '../seo';
import type { SectionId } from '../types';

const SECTION_ICONS: Record<SectionId, React.ReactNode> = {
  home: <Home size={15} aria-hidden="true" />,
  about: <User size={15} aria-hidden="true" />,
  resume: <FileText size={15} aria-hidden="true" />,
  projects: <Briefcase size={15} aria-hidden="true" />,
  achievements: <Trophy size={15} aria-hidden="true" />,
  contact: <Mail size={15} aria-hidden="true" />,
};

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-teal-start to-teal-end flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="absolute top-[-10%] right-[-5%] w-[480px] h-[480px] bg-neon-green/10 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-12%] left-[-8%] w-[380px] h-[380px] bg-navy-panel/60 rounded-full blur-3xl pointer-events-none"
      />

      {/* Floating Decorative Icons */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hidden sm:block absolute top-[18%] left-[12%] animate-float text-white/15">
          <Compass size={44} strokeWidth={1.5} />
        </div>
        <div className="hidden sm:block absolute top-[24%] right-[14%] animate-float-delayed text-neon-green/20">
          <Code size={42} strokeWidth={1.5} />
        </div>
        <div className="hidden sm:block absolute bottom-[20%] left-[16%] animate-float-slow text-neon-green/15">
          <Terminal size={36} strokeWidth={1.5} />
        </div>
      </div>

      {/* Main 404 Card */}
      <main className="relative z-10 max-w-2xl w-full bg-dark-card rounded-[36px] md:rounded-[40px] border border-white/10 shadow-2xl overflow-hidden">
        {/* Top Accent Strip */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-neon-green via-teal-start to-transparent opacity-80"
        />

        <div className="px-6 py-12 md:px-14 md:py-16 text-center">
          {/* Status Badge */}
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-neon-green/10 text-neon-green font-mono text-xs md:text-sm tracking-wider uppercase border border-neon-green/20 mb-8">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-neon-green" />
            Error 404 · Route Not Found
          </span>

          {/* Oversized 404 Display */}
          <div
            aria-hidden="true"
            className="font-heading font-extrabold text-7xl sm:text-8xl md:text-9xl leading-none tracking-tight mb-4 select-none"
          >
            <span className="text-white">4</span>
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-b from-neon-green to-teal-start mx-1">
              0
              <svg
                className="absolute w-full h-3 -bottom-1 left-0 text-neon-green opacity-70"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
            <span className="text-white">4</span>
          </div>

          {/* Primary Heading */}
          <h1 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-white mb-4">
            Page Not Found
          </h1>

          {/* Description */}
          <p className="font-sans text-gray-400 text-base md:text-lg max-w-md mx-auto leading-relaxed mb-10">
            The page you requested doesn&apos;t exist or may have moved. Choose a section below to
            return to Dharshanoj Thrishal&apos;s portfolio.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-neon-green text-navy-panel font-heading font-bold rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-glow"
            >
              <Home size={18} aria-hidden="true" />
              Back to Home
            </a>
            <a
              href="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent border border-gray-600 text-white font-heading font-semibold rounded-full hover:border-neon-green hover:text-neon-green hover:bg-white/5 transition-all duration-300"
            >
              View Projects
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          {/* Section Quick Links */}
          <div className="border-t border-white/10 pt-8">
            <p className="font-sans text-xs uppercase tracking-widest text-gray-500 mb-4">
              Explore Portfolio Sections
            </p>
            <nav aria-label="Portfolio sections" className="flex flex-wrap justify-center gap-2.5">
              {ROUTE_LIST.map((route) => (
                <a
                  key={route.id}
                  href={route.path}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy-panel border border-white/10 text-gray-200 hover:border-neon-green/50 hover:text-neon-green text-sm font-medium transition-colors duration-200"
                >
                  {SECTION_ICONS[route.id]}
                  <span>{route.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Brand Footer */}
          <p className="mt-8 text-xs text-gray-500 font-sans">
            Dharshanoj Thrishal · Software Engineer
          </p>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
