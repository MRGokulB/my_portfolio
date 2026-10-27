import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, ExternalLink, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import TiltCard from '../motion/TiltCard';
import { MotionReveal, StaggerContainer, StaggerItem } from '../motion/MotionReveal';

const Projects = () => {
  const { projects } = portfolioData;
  const featured = projects.slice(0, 4);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <MotionReveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-cyan-300 mb-3 border border-cyan-500/30">
                <Sparkles size={14} />
                <span className="font-mono uppercase tracking-wider">FEATURED REPOSITORIES & SYSTEMS</span>
              </div>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Selected Works & <br />
                <span className="gradient-text-accent">Production Deployments</span>
              </h2>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.2}>
            <Link
              to="/works"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card hover:border-cyan-400/50 text-sm font-medium text-white transition-all group focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <span>View All Projects</span>
              <ArrowUpRight size={16} className="text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </MotionReveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map((project) => (
            <StaggerItem key={project.id}>
              <TiltCard className="p-5 border border-white/10 flex flex-col justify-between h-full group hover:border-cyan-500/40 transition-colors">
                <div>
                  <div className="relative aspect-video rounded-xl overflow-hidden mb-6 bg-slate-900 border border-white/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-transparent opacity-80" />
                    
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      {project.featured && (
                        <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-[11px] font-mono text-cyan-300 backdrop-blur-md">
                          Flagship
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-white tracking-tight mb-2 group-hover:text-cyan-300 transition-colors">
                      {project.title.split('(')[0].trim()}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 font-mono"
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
                    className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <Github size={16} />
                    <span>Source Repository</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
                    >
                      <span>Live Production</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Projects;
