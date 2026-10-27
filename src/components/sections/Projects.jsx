import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolio';
import { ArrowUpRight, Github } from 'lucide-react';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="w-full bg-[var(--color-paper)] border-b border-[var(--color-rule)]">
      <div className="p-8 lg:p-12 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)]">
        <h2 className="text-4xl lg:text-7xl font-bold tracking-tight uppercase font-display text-[var(--color-ink)] mb-4">
          Selected <br />
          Plates and Systems
        </h2>
        <p className="text-lg font-normal max-w-2xl text-[var(--color-muted)] leading-relaxed">
          Architectural registry of production platforms, distributed workflows, and multi-agent compliance systems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 w-full border-b border-[var(--color-rule)]">
        {projects.filter(p => p.featured).slice(0, 4).map((project, index) => {
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="p-8 lg:p-10 border-b lg:border-b-0 border-[var(--color-rule)] lg:[&:nth-child(2n+1)]:border-r flex flex-col justify-between min-h-[480px] bg-[var(--color-paper)] hover:bg-[var(--color-paper-2)] transition-colors duration-300"
            >
              <div>
                <div className="flex justify-between items-center mb-6 pb-3 border-b border-[var(--color-rule-2)] text-xs text-[var(--color-muted)]">
                  <span>Plate <span className="font-mono text-[var(--color-ink)]">0{index + 1}</span></span>
                  <div className="flex gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="View source repository"
                      className="text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:scale-95"
                    >
                      <Github strokeWidth={1.5} size={18} />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Visit live system"
                        className="text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:scale-95"
                      >
                        <ArrowUpRight strokeWidth={1.5} size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="blueprint-fig aspect-[16/9] w-full mb-6 overflow-hidden bg-[var(--color-paper-3)]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover filter contrast-125 brightness-95 grayscale hover:grayscale-0 transition-[filter] duration-500"
                  />
                </div>

                <h3 className="text-2xl font-bold font-display text-[var(--color-ink)] mb-3 leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--color-rule-2)]">
                {project.tags.slice(0, 4).map(tag => (
                  <span
                    key={tag}
                    className="text-xs border border-[var(--color-rule-2)] bg-[var(--color-paper-3)] text-[var(--color-ink)] px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 bg-[var(--color-paper-2)]">
        <div className="p-8 lg:p-12 border-b md:border-b-0 md:border-r border-[var(--color-rule)] flex flex-col justify-between">
          <span className="text-xs text-[var(--color-muted)] font-medium">Drawing archive</span>
          <p className="text-2xl font-bold font-display uppercase tracking-tight text-[var(--color-ink)] my-6">
            Complete architectural registry across all production builds
          </p>
          <Link
            to="/works"
            className="w-fit bg-[var(--color-ink)] text-[var(--color-paper)] px-6 py-3 text-xs font-medium transition-colors hover:bg-[var(--color-muted)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:scale-95"
          >
            Open works register
          </Link>
        </div>

        <div className="p-8 lg:p-12 flex flex-col justify-between bg-[var(--color-paper-3)]">
          <span className="text-xs text-[var(--color-muted)] font-medium">Drafting standard</span>
          <p className="text-base text-[var(--color-ink-2)] leading-relaxed my-6">
            “Every system must expose unambiguous contracts, verified through executable continuous integration tests and strict multi-tenancy boundaries.”
          </p>
          <div className="text-xs text-[var(--color-muted)]">
            Verified against 12-factor cloud standards
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
