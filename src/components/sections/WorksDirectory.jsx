import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { ArrowUpRight, Github, Filter } from 'lucide-react';

const WorksDirectory = () => {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const allCategories = ['All', 'Full Stack', 'Frontend', 'AI / ML', 'Mobile'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => {
      if (activeFilter === 'Full Stack') {
        return project.tags.some((t) => ['Node.js', 'Express.js', 'Firebase', 'Next.js', 'PostgreSQL'].includes(t));
      }
      if (activeFilter === 'Frontend') {
        return project.tags.some((t) => ['React.js', 'Tailwind CSS', 'Redux'].includes(t));
      }
      if (activeFilter === 'AI / ML') {
        return project.tags.some((t) => ['OpenAI TTS', 'DALL·E API', 'FastAPI', 'Gemini API', 'LLM'].includes(t)) ||
          project.title.includes('AI') || project.title.includes('IntraIntel') || project.title.includes('Enclavia');
      }
      if (activeFilter === 'Mobile') {
        return project.tags.some((t) => ['React Native', 'Expo'].includes(t));
      }
      return true;
    });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="min-h-dvh bg-[var(--color-paper)] pt-24 lg:pt-32 pb-24 relative overflow-hidden border-b border-[var(--color-rule)]">
      <div className="px-6 lg:px-12 flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 lg:mb-16 gap-8 max-w-7xl mx-auto">
        <div>
          <div className="flex items-center gap-3 text-xs text-[var(--color-muted)] mb-3">
            <span>Drawing Index</span>
            <span className="w-8 h-px bg-[var(--color-rule)]" />
            <span>Complete Architectural Project Archive</span>
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-[var(--color-ink)]">
            Drawing Register
          </h1>
        </div>

        <div className="flex flex-col gap-2 w-full lg:w-auto">
          <div className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
            <Filter size={14} />
            <span>Filter by discipline</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {allCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`text-xs px-4 py-2 border transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] active:opacity-80 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                  activeFilter === category
                    ? 'bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)] font-semibold'
                    : 'bg-[var(--color-paper-2)] text-[var(--color-ink-2)] border-[var(--color-rule)] hover:bg-[var(--color-paper-3)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="w-full border-t border-[var(--color-rule)]">
          <div className="hidden lg:grid grid-cols-12 py-3 px-6 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] text-xs text-[var(--color-muted)]">
            <span className="col-span-1">Plate</span>
            <span className="col-span-4">Specification and system name</span>
            <span className="col-span-5">Allocated technology stack</span>
            <span className="col-span-2 text-right">Access links</span>
          </div>

          {filteredProjects.map((project, index) => {
            const plateNumber = (projects.findIndex((p) => p.id === project.id) + 1).toString().padStart(2, '0');
            return (
              <div
                key={project.id}
                className="group flex flex-col lg:grid lg:grid-cols-12 items-start lg:items-center p-6 lg:px-6 lg:py-6 border-b border-[var(--color-rule)] transition-colors duration-200 hover:bg-[var(--color-paper-2)]"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="lg:col-span-1 flex items-center gap-3 mb-2 lg:mb-0">
                  <span className="text-xs text-[var(--color-muted)] font-mono">
                    #{plateNumber}
                  </span>
                </div>

                <div className="lg:col-span-4 mb-3 lg:mb-0">
                  <h3 className="font-display text-xl lg:text-2xl font-bold uppercase tracking-tight text-[var(--color-ink)]">
                    {project.title.split('(')[0].trim()}
                  </h3>
                  <p className="text-xs text-[var(--color-muted)] line-clamp-1 mt-1">
                    {project.description}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-wrap gap-1.5 mb-4 lg:mb-0">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs border border-[var(--color-rule-2)] bg-[var(--color-paper-3)] text-[var(--color-ink-2)] px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="lg:col-span-2 flex justify-start lg:justify-end items-center gap-4 w-full">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View source repository"
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-2)] hover:text-[var(--color-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <span>Code</span>
                    <Github size={16} />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="View live platform"
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--color-accent)] hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]"
                    >
                      <span>Deploy</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}

          {filteredProjects.length === 0 && (
            <div className="p-12 text-center text-xs text-[var(--color-muted)] bg-[var(--color-paper-2)]">
              No architectural records cataloged under this discipline.
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              x: smoothX,
              y: smoothY,
              translateX: '32px',
              translateY: '-120px',
              pointerEvents: 'none',
              zIndex: 50,
            }}
            className="hidden lg:block w-72 h-44 blueprint-fig bg-[var(--color-paper-3)] overflow-hidden shadow-2xl"
          >
            <img
              src={projects.find((p) => p.id === hoveredProject)?.image}
              alt="Architectural drawing plate preview"
              className="w-full h-full object-cover grayscale contrast-125"
              style={{ filter: 'brightness(0.9) contrast(1.2) hue-rotate(190deg) saturate(1.6)' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default WorksDirectory;
