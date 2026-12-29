import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navigation } from './components/Navigation';
import { Home } from './components/sections/Home';
import { About } from './components/sections/About';
import { Resume } from './components/sections/Resume';
import { Projects } from './components/sections/Projects';
import { Achievements } from './components/sections/Achievements';
import { SectionId } from './types';
import { ROUTES, ROUTE_LIST, pathToSection, CONTACT_EMAIL } from './seo';
import { Menu, X } from 'lucide-react';

interface AppProps {
  initialSection?: SectionId;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const App: React.FC<AppProps> = ({ initialSection = 'home' }) => {
  const [activeSection, setActiveSection] = useState<SectionId>(initialSection);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastTrackedPathRef = useRef<string | null>(null);

  const navigate = useCallback((section: SectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);

    if (typeof window !== 'undefined') {
      const targetPath = ROUTES[section].path;
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ section }, '', targetPath);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = () => {
      setActiveSection(pathToSection(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = ROUTES[activeSection];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', meta.canonical);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', meta.title);

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', meta.description);

    // Track SPA route changes in dataLayer without duplicating the initial page load
    if (lastTrackedPathRef.current === null) {
      lastTrackedPathRef.current = meta.path;
    } else if (lastTrackedPathRef.current !== meta.path) {
      lastTrackedPathRef.current = meta.path;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'page_view',
        page_path: meta.path,
        page_title: meta.title,
        page_location: meta.canonical,
      });
    }
  }, [activeSection]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    section: SectionId
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    navigate(section);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'about':
        return <About />;
      case 'resume':
        return <Resume />;
      case 'projects':
        return <Projects />;
      case 'achievements':
        return <Achievements />;
      case 'contact':
        return (
          <section
            aria-labelledby="contact-heading"
            className="h-full flex items-center justify-center flex-col p-12 text-center"
          >
            <h1 id="contact-heading" className="text-4xl font-heading font-bold mb-4">
              Contact Me
            </h1>
            <p className="text-gray-400 mb-8 max-w-md">
              Currently available for freelance work and full-time software engineering opportunities in AI and full-stack development.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-neon-green text-xl md:text-2xl font-bold hover:underline break-all"
            >
              {CONTACT_EMAIL}
            </a>
            <nav
              aria-label="Verified profile links"
              className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-400"
            >
              <a
                href="https://www.linkedin.com/in/dharshanojthrishal/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neon-green transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-gray-600">·</span>
              <a
                href="https://github.com/Thrishal1105"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neon-green transition-colors"
              >
                GitHub
              </a>
              <span aria-hidden="true" className="text-gray-600">·</span>
              <a
                href="https://www.hackerrank.com/profile/dharshanojthris1"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neon-green transition-colors"
              >
                HackerRank
              </a>
              <span aria-hidden="true" className="text-gray-600">·</span>
              <a
                href="https://leetcode.com/u/Dharshanoj_Thrishal/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neon-green transition-colors"
              >
                LeetCode
              </a>
            </nav>
          </section>
        );
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-b from-teal-start to-teal-end flex items-center justify-center p-4 md:p-8 overflow-hidden relative">
      {/* Mobile Header (Visible only on small screens) */}
      <header className="lg:hidden absolute top-4 left-4 right-4 z-50 flex justify-between items-center bg-navy-panel/90 backdrop-blur rounded-full px-6 py-3 shadow-lg">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-heading font-bold text-white"
        >
          Dharshanoj Thrishal
        </a>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-white"
          aria-label={mobileMenuOpen ? 'Close profile sidebar' : 'Open profile sidebar'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </header>

      {/* Main Layout Grid */}
      <div className="max-w-[1600px] w-full h-full flex gap-6 relative">
        {/* Left Sidebar (Desktop) */}
        <div
          className={`
          fixed inset-0 z-40 lg:relative lg:inset-auto lg:z-0 lg:block lg:w-[320px] lg:h-full
          transition-transform duration-300 transform 
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          bg-gray-900/95 lg:bg-transparent backdrop-blur-lg lg:backdrop-blur-0 p-4 lg:p-0
        `}
        >
          <div className="h-full max-w-sm mx-auto lg:max-w-none">
            <Sidebar />
          </div>
          {/* Close button for mobile menu inside sidebar */}
          <button
            type="button"
            className="lg:hidden absolute top-6 right-6 text-white bg-red-500/20 p-2 rounded-full"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close profile sidebar"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Center Content Card */}
        <main className="flex-1 h-full bg-dark-card rounded-[40px] shadow-2xl relative overflow-hidden mt-16 lg:mt-0 transition-all duration-500 border border-white/5">
          <div className="h-full w-full animate-fade-in">{renderSection()}</div>
        </main>

        {/* Right Navigation (Desktop) */}
        <div className="hidden lg:block w-20 h-full py-12">
          <Navigation activeSection={activeSection} onNavigate={navigate} />
        </div>

        {/* Mobile Bottom Navigation */}
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm"
        >
          <div className="bg-navy-panel/90 backdrop-blur-md rounded-full shadow-2xl border border-white/10 px-6 py-4 flex justify-between">
            {ROUTE_LIST.map((route) => {
              const isActive = activeSection === route.id;
              return (
                <a
                  key={route.id}
                  href={route.path}
                  onClick={(e) => handleLinkClick(e, route.id)}
                  aria-label={route.label}
                  aria-current={isActive ? 'page' : undefined}
                  className={`p-2 rounded-full ${
                    isActive ? 'bg-neon-green text-navy-panel' : 'text-gray-400'
                  }`}
                >
                  <span className="sr-only">{route.label}</span>
                  <div
                    aria-hidden="true"
                    className={`w-3 h-3 rounded-full ${
                      isActive ? 'bg-navy-panel' : 'bg-current'
                    }`}
                  ></div>
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default App;
