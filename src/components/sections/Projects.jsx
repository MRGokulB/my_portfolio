import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolio';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Magnetic } from '../ui/Magnetic';

export const Projects = () => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('all');

  const featured = projects.filter((p) => p.featured);

  const filteredProjects = featured.filter((project) => {
    if (filter === 'ai') {
      return (
        project.tags.some((t) => /AI|FastAPI|OpenAI|Compliance/i.test(t)) ||
        project.title.toLowerCase().includes('compliance') ||
        project.title.toLowerCase().includes('gps')
      );
    }
    if (filter === 'fullstack') {
      return project.tags.some((t) => /Node|React|MongoDB|Express/i.test(t));
    }
    return true;
  });

  return (
    <section id="projects" className="w-full bg-background border-b border-black/10">
      <div className="p-8 md:p-14 lg:p-16 border-b border-black/10 bg-white">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-6 h-0.5 bg-accent" />
          <span className="text-xs font-semibold text-accent">
            Featured systems & production code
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

          <div className="flex items-center gap-2 bg-surface p-1.5 rounded-full border border-black/10 self-start md:self-auto">
            {[
              { id: 'all', label: 'All Selected' },
              { id: 'ai', label: 'AI & Cloud' },
              { id: 'fullstack', label: 'Full Stack' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 ${
                  filter === tab.id ? 'text-white' : 'text-secondary hover:text-primary'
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

      <div className="grid grid-cols-1 md:grid-cols-2 w-full border-b border-black/10 bg-white">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className={`relative border-b md:border-b-0 ${
                index % 2 === 0 ? 'md:border-r border-black/10' : ''
              } ${index < 2 ? 'md:border-b border-black/10' : ''}`}
            >
              <SpotlightCard className="p-8 md:p-12 h-full flex flex-col justify-between min-h-[500px] hover:bg-surface/50 transition-colors duration-300">
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-surface border border-black/10 text-secondary">
                    Project 0{index + 1}
                  </span>

                  <div className="flex gap-2.5 items-center">
                    {project.githubUrl && (
                      <Magnetic strength={0.4}>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="View source on GitHub"
                          className="w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center text-primary hover:bg-black hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 shadow-sm"
                        >
                          <Github size={17} strokeWidth={2} />
                        </a>
                      </Magnetic>
                    )}
                    {project.liveUrl && (
                      <Magnetic strength={0.4}>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Visit live application"
                          className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center hover:bg-accent-hover transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 shadow-accent"
                        >
                          <ArrowUpRight size={18} strokeWidth={2.5} />
                        </a>
                      </Magnetic>
                    )}
                  </div>
                </div>

                <div className="relative z-10 mt-auto">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3 leading-tight text-primary">
                    {project.title}
                  </h3>
                  <p className="mb-6 max-w-xl text-secondary text-sm md:text-base leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-surface border border-black/5 text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-5 hover:opacity-10 filter grayscale contrast-125 transition-opacity duration-500"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-10 md:p-14 bg-surface flex flex-col md:flex-row justify-between items-center gap-6">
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
            className="accent-pill px-7 py-3.5 text-sm font-semibold inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-accent active:scale-95 shrink-0"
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
