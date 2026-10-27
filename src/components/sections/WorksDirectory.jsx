import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { ArrowUpRight, Github, ExternalLink, Sparkles } from 'lucide-react';
import TiltCard from '../motion/TiltCard';
import { MotionReveal } from '../motion/MotionReveal';

const WorksDirectory = () => {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Full Stack', 'Frontend', 'AI / ML', 'Mobile'];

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

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <MotionReveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-cyan-300 mb-3 border border-cyan-500/30">
                <Sparkles size={14} />
                <span className="font-mono uppercase tracking-wider">PORTFOLIO ARCHIVE</span>
              </div>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
                All Works & <br />
                <span className="gradient-text-accent">Architectural Archive</span>
              </h1>
            </MotionReveal>
            <MotionReveal delay={0.2}>
              <p className="text-base text-slate-300 mt-4 max-w-xl">
                Comprehensive directory of full-stack platforms, client portals, AI agent systems, and open-source packages.
              </p>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.3} className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterTab"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/30 to-indigo-500/30 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </MotionReveal>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <TiltCard className="p-5 border border-white/10 hover:border-cyan-500/40 transition-colors flex flex-col justify-between h-full group">
                  <div>
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-5 bg-slate-900 border border-white/10">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-transparent opacity-80" />
                      
                      <div className="absolute top-2.5 right-2.5">
                        <span className="px-2 py-0.5 rounded-full bg-black/60 border border-white/20 text-[10px] font-mono text-slate-300 backdrop-blur-md">
                          #{project.id.toString().padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white tracking-tight mb-2 group-hover:text-cyan-300 transition-colors">
                      {project.title.split('(')[0].trim()}
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-300 font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="p-16 text-center rounded-2xl glass-card border border-white/10 text-slate-400 text-sm">
            No projects found under this classification.
          </div>
        )}
      </div>
    </section>
  );
};

export default WorksDirectory;
