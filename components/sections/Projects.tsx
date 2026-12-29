import React from 'react';
import { PROJECTS } from '../../constants';
import { ExternalLink, Github, Eye } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <section
      aria-labelledby="projects-heading"
      className="h-full overflow-y-auto custom-scrollbar p-12"
    >
      <h1 id="projects-heading" className="text-4xl font-heading font-bold mb-2">
        Projects
      </h1>
      <div aria-hidden="true" className="w-20 h-1.5 bg-neon-green rounded-full mb-6"></div>
      <p className="text-gray-400 text-sm md:text-base max-w-2xl leading-relaxed mb-8">
        Personal builds, academic projects, and interactive prototypes across AI, full-stack
        development, IoT, and data science—distinct from paid client engagements. Source code and
        live demos are linked on each card where publicly available.
      </p>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group bg-navy-panel rounded-2xl overflow-hidden border border-white/5 hover:-translate-y-2 transition-transform duration-300 shadow-lg flex flex-col h-full"
          >
            <div className="relative overflow-hidden h-48 bg-gray-900/50">
              <img
                src={project.image}
                alt={`${project.title} — ${project.category} project by Dharshanoj Thrishal`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm"
              >
                {/* GitHub Link */}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    className="p-3 bg-white rounded-full text-navy-panel hover:bg-neon-green hover:scale-110 transition-all duration-300"
                    title="View Code"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <Github size={20} aria-hidden="true" />
                  </a>
                )}

                {/* Live Preview Link */}
                {project.previewLink && (
                  <a
                    href={project.previewLink}
                    target={project.previewLink === '#' ? undefined : '_blank'}
                    rel={project.previewLink === '#' ? undefined : 'noopener noreferrer'}
                    tabIndex={-1}
                    className="p-3 bg-white rounded-full text-navy-panel hover:bg-neon-green hover:scale-110 transition-all duration-300"
                    title={project.previewLink === '#' ? 'Preview coming soon' : 'Live Preview'}
                    aria-label={`Open ${project.title} live preview`}
                    onClick={(e) => project.previewLink === '#' && e.preventDefault()}
                  >
                    <Eye size={20} aria-hidden="true" />
                  </a>
                )}

                {/* Fallback Single Link */}
                {!project.githubLink && !project.previewLink && project.link && (
                  <a
                    href={project.link}
                    tabIndex={-1}
                    className="p-3 bg-neon-green rounded-full text-navy-panel hover:scale-110 transition-transform"
                    aria-label={`Open ${project.title}`}
                  >
                    <ExternalLink size={24} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <span className="text-neon-green text-xs font-bold uppercase tracking-wider mb-2">
                {project.category}
              </span>
              <h2 className="text-xl font-bold mb-3 group-hover:text-neon-green transition-colors">
                {project.title}
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-white/5 text-xs font-medium">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-gray-300 hover:text-neon-green transition-colors"
                  >
                    <Github size={14} aria-hidden="true" />
                    Source Code
                  </a>
                )}
                {project.previewLink && project.previewLink !== '#' && (
                  <a
                    href={project.previewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-gray-300 hover:text-neon-green transition-colors"
                  >
                    <Eye size={14} aria-hidden="true" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
