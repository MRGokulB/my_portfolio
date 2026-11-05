import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { ArrowUpRight, Github } from 'lucide-react';
import { Magnetic } from '../ui/Magnetic';
import { HaikeiContours } from '../ui/HaikeiBackground';

export const WorksDirectory = () => {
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
          return (
            project.tags.some((t) => ['OpenAI TTS', 'DALL·E API', 'FastAPI', 'Gemini API', 'LLM'].includes(t)) ||
            project.title.includes('AI') ||
            project.title.includes('IntraIntel') ||
            project.title.includes('Enclavia')
          );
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
    <section className="min-h-dvh bg-background pt-20 md:pt-28 pb-24 relative overflow-hidden">
      <HaikeiContours className="opacity-[0.03] text-primary" />

      <div className="px-8 md:px-14 lg:px-16 mb-12 md:mb-16 max-w-screen-2xl mx-auto relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-6 h-0.5 bg-accent" />
          <span className="text-xs font-semibold text-accent">
            Architecture catalog & production artifacts
          </span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pb-8 border-b border-white/10">
          <div>
            <h1 className="font-serif font-black text-5xl md:text-7xl lg:text-8xl tracking-tight uppercase text-primary">
              All <span className="text-accent italic font-normal">Works.</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {allCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                  activeFilter === category
                    ? 'text-background font-bold'
                    : 'text-secondary bg-surface border border-white/10 hover:text-primary hover:bg-white/5'
                }`}
              >
                {activeFilter === category && (
                  <motion.span
                    layoutId="activeDirectoryFilter"
                    className="absolute inset-0 bg-accent rounded-full -z-10 shadow-sm"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-12 relative z-10">
        <div className="w-full border-t border-white/10 bg-surface/50 backdrop-blur-md">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className={`group flex flex-col md:flex-row items-start md:items-center justify-between p-8 md:px-12 border-b border-white/10 transition-colors duration-200 hover:bg-surface/80 cursor-pointer ${
                hoveredProject && hoveredProject !== project.id ? 'opacity-40' : 'opacity-100'
              }`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="flex items-center gap-6 md:gap-12 w-full md:w-1/2 mb-4 md:mb-0">
                <span className="font-mono text-xs text-muted block w-8">
                  {(projects.findIndex((p) => p.id === project.id) + 1).toString().padStart(2, '0')}
                </span>
                <h3 className="font-serif text-2xl md:text-4xl font-bold text-primary group-hover:text-accent transition-colors">
                  {project.title.split('(')[0].trim()}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 w-full md:w-1/3 mb-6 md:mb-0">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-surface border border-white/5 text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex justify-start md:justify-end gap-3 w-full md:w-auto relative z-20">
                {project.githubUrl && (
                  <Magnetic strength={0.4}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="View source code on GitHub"
                      className="w-10 h-10 rounded-full border border-white/15 bg-surface flex items-center justify-center text-primary hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github strokeWidth={2} size={17} />
                    </a>
                  </Magnetic>
                )}
                {project.liveUrl && (
                  <Magnetic strength={0.4}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="View live deployment"
                      className="w-10 h-10 rounded-full bg-accent text-background flex items-center justify-center hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-accent active:scale-95"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ArrowUpRight strokeWidth={2.5} size={18} />
                    </a>
                  </Magnetic>
                )}
              </div>
            </motion.div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="p-12 text-center text-sm font-medium text-secondary">
              No projects found for this category.
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              x: smoothX,
              y: smoothY,
              translateX: '40px',
              translateY: '-140px',
              pointerEvents: 'none',
              zIndex: 50,
            }}
            className="hidden md:block w-80 h-48 rounded-2xl border border-white/20 overflow-hidden bg-surface"
          >
            <img
              src={projects.find((p) => p.id === hoveredProject)?.image}
              alt="Project preview"
              className="w-full h-full object-cover filter grayscale contrast-125"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default WorksDirectory;
