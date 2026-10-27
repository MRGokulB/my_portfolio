import React, { useState } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, LayoutGrid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolio';

const Projects = () => {
  const { projects } = portfolioData;
  const [viewMode, setViewMode] = useState('list');
  const [hoveredProject, setHoveredProject] = useState(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 200 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 200 });

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <section id="projects" className="py-28 px-6 sm:px-10 max-w-7xl mx-auto relative z-10" onMouseMove={handleMouseMove}>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 pb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#d4ff32] mb-3">
            <span>[ 01 / SELECTED WORKS ]</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase font-editorial tracking-tight text-white">
            PROVEN <span className="text-[#d4ff32]">DEPLOYMENTS</span>
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center p-1 rounded-full border border-white/10 editorial-card">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-full transition-colors ${
                viewMode === 'list' ? 'bg-[#d4ff32] text-black' : 'text-zinc-400 hover:text-white'
              }`}
              aria-label="List view"
            >
              <List size={16} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-full transition-colors ${
                viewMode === 'grid' ? 'bg-[#d4ff32] text-black' : 'text-zinc-400 hover:text-white'
              }`}
              aria-label="Grid view"
            >
              <LayoutGrid size={16} />
            </button>
          </div>

          <Link
            to="/works"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-xs font-mono uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all"
          >
            <span>Full Archive</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="flex flex-col border-t border-white/10">
          {projects.slice(0, 5).map((project, index) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group py-10 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-all duration-300 hover:px-4 cursor-pointer"
            >
              <div className="flex items-start lg:items-center gap-6">
                <span className="text-xs font-mono text-zinc-500 pt-1 lg:pt-0">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-3xl sm:text-5xl font-extrabold font-editorial uppercase tracking-tight text-white group-hover:text-[#d4ff32] transition-colors">
                    {project.title.split('(')[0].trim()}
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-xl mt-2 line-clamp-1">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-[#d4ff32] transition-colors"
                    aria-label="GitHub Repository"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={16} />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-[#d4ff32] hover:text-black text-xs font-mono font-medium transition-all"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Live Site</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.slice(0, 4).map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-white/10 editorial-card overflow-hidden group hover:border-[#d4ff32]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900 border-b border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter grayscale contrast-125 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-white">
                    <span>PLATE #{project.id.toString().padStart(2, '0')}</span>
                    {project.featured && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#d4ff32] text-black font-semibold">
                        FLAGSHIP
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-editorial uppercase tracking-tight text-white mb-3 group-hover:text-[#d4ff32] transition-colors">
                    {project.title.split('(')[0].trim()}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 pt-0 flex items-center justify-between border-t border-white/10 mt-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  <Github size={16} />
                  <span>Code</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#d4ff32] hover:underline"
                  >
                    <span>Launch Project</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {hoveredProject && viewMode === 'list' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              x: smoothX,
              y: smoothY,
              translateX: '30px',
              translateY: '-120px',
              pointerEvents: 'none',
              zIndex: 50,
            }}
            className="hidden lg:block w-80 h-52 rounded-xl overflow-hidden border border-white/20 shadow-2xl bg-zinc-950"
          >
            <img
              src={hoveredProject.image}
              alt={hoveredProject.title}
              className="w-full h-full object-cover filter contrast-125"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
