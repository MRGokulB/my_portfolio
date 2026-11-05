import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolio';
import { ArrowRight, ArrowUpRight, Github, Terminal, Layers, Cpu } from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Magnetic } from '../ui/Magnetic';

export const Projects = () => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('all');

  const featured = projects.filter((p) => p.featured);

  const filteredProjects = featured.filter((project) => {
    if (filter === 'ai') {
      return (
        project.tags.some((t) => /AI|FastAPI|OpenAI|Compliance|pgvector/i.test(t)) ||
        project.title.toLowerCase().includes('compliance') ||
        project.title.toLowerCase().includes('enclavia')
      );
    }
    if (filter === 'visualizers') {
      return project.tags.some((t) => /GSAP|TypeScript|Internals|Structures/i.test(t));
    }
    return true;
  });

  return (
    <section id="projects" className="w-full relative z-10 border-b border-white/10 overflow-hidden">
      <div className="w-full h-12 md:h-16 overflow-hidden pointer-events-none -mb-1">
        <img
          src={`${import.meta.env.BASE_URL}assets/haikei-layered-waves.svg`}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="p-8 md:p-14 lg:p-16 border-b border-white/10 bg-surface/50 backdrop-blur-md relative">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-6 h-0.5 bg-accent" />
          <span className="text-xs font-semibold text-accent">
            Featured systems & production architectures
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif font-black text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase mb-4 text-primary">
              Selected <span className="text-accent italic font-normal">Works.</span>
            </h2>
            <p className="text-base md:text-lg font-medium max-w-2xl text-secondary leading-relaxed">
              Technical architectures spanning distributed cloud infrastructure, autonomous agent pipelines, and high-concurrency microservices.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-surface p-1.5 rounded-full border border-white/10 self-start md:self-auto">
            {[
              { id: 'all', label: 'All Architectures' },
              { id: 'ai', label: 'AI & Cloud' },
              { id: 'visualizers', label: 'Engine Visualizers' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                  filter === tab.id ? 'text-background font-bold' : 'text-secondary hover:text-primary'
                }`}
              >
                {filter === tab.id && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    className="absolute inset-0 bg-accent rounded-full -z-10 shadow-sm"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 md:p-10 lg:p-14 relative">
        <img
          src={`${import.meta.env.BASE_URL}assets/haikei-poly-grid.svg`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none -z-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isLarge = index === 0 || index === 3;
              const colSpan = isLarge ? 'lg:col-span-8' : 'lg:col-span-4';

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className={`${colSpan} w-full`}
                >
                  <SpotlightCard className="p-8 md:p-10 rounded-3xl bg-surface/80 border border-white/10 h-full flex flex-col justify-between shadow-sm min-h-[440px] hover:border-accent/40 transition-colors duration-300">
                    <div>
                      <div className="flex justify-between items-start mb-6">
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-surface border border-white/10 text-secondary">
                          Architecture 0{index + 1}
                        </span>

                        <div className="flex gap-2.5 items-center">
                          {project.githubUrl && (
                            <Magnetic strength={0.35}>
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="View source on GitHub"
                                className="w-10 h-10 rounded-full border border-white/15 bg-surface flex items-center justify-center text-primary hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95"
                              >
                                <Github size={17} strokeWidth={2} />
                              </a>
                            </Magnetic>
                          )}
                          {project.liveUrl && (
                            <Magnetic strength={0.35}>
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Visit live application"
                                className="w-10 h-10 rounded-full bg-accent text-background flex items-center justify-center hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-accent active:scale-95 shadow-accent"
                              >
                                <ArrowUpRight size={18} strokeWidth={2.5} />
                              </a>
                            </Magnetic>
                          )}
                        </div>
                      </div>

                      <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3 leading-snug text-primary">
                        {project.title}
                      </h3>

                      <p className="text-sm md:text-base leading-relaxed text-secondary mb-6 max-w-2xl">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/5">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-mono px-3 py-1 rounded-full bg-surface border border-white/5 text-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="p-10 md:p-14 bg-surface/70 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-primary mb-1">
            Want to explore the complete technical catalog?
          </h3>
          <p className="text-sm text-secondary">
            Inspect 15+ distributed architectures, AI agent workflows, and production deployments.
          </p>
        </div>

        <Magnetic strength={0.35}>
          <Link
            to="/works"
            className="accent-pill px-7 py-3.5 text-sm font-bold text-background inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-accent active:scale-95 shrink-0"
          >
            <span>All Works Directory</span>
            <ArrowRight size={16} strokeWidth={2.5} />
          </Link>
        </Magnetic>
      </div>
    </section>
  );
};

export default Projects;
