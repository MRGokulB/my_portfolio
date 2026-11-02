import React from 'react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolio';

const Projects = () => {
  const { projects } = portfolioData;

  const projectThemes = [
    {
      border: 'border-violet-500/25 hover:border-violet-400/60',
      bg: 'bg-gradient-to-br from-violet-950/20 via-[#0e1428] to-[#080b14]',
      badge: 'bg-violet-500/15 border-violet-500/30 text-violet-300',
      tag: 'bg-violet-500/10 border-violet-500/20 text-violet-200',
      shadow: 'hover:shadow-[0_15px_40px_-10px_rgba(139,92,246,0.25)]',
      accentText: 'text-violet-400',
    },
    {
      border: 'border-emerald-500/25 hover:border-emerald-400/60',
      bg: 'bg-gradient-to-br from-emerald-950/20 via-[#0e1428] to-[#080b14]',
      badge: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
      tag: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200',
      shadow: 'hover:shadow-[0_15px_40px_-10px_rgba(16,185,129,0.25)]',
      accentText: 'text-emerald-400',
    },
    {
      border: 'border-cyan-500/25 hover:border-cyan-400/60',
      bg: 'bg-gradient-to-br from-cyan-950/20 via-[#0e1428] to-[#080b14]',
      badge: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
      tag: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-200',
      shadow: 'hover:shadow-[0_15px_40px_-10px_rgba(6,182,212,0.25)]',
      accentText: 'text-cyan-400',
    },
    {
      border: 'border-amber-500/25 hover:border-amber-400/60',
      bg: 'bg-gradient-to-br from-amber-950/20 via-[#0e1428] to-[#080b14]',
      badge: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
      tag: 'bg-amber-500/10 border-amber-500/20 text-amber-200',
      shadow: 'hover:shadow-[0_15px_40px_-10px_rgba(245,158,11,0.25)]',
      accentText: 'text-amber-400',
    },
  ];

  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6 border-t border-indigo-500/15">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-xs font-mono text-violet-400 uppercase tracking-widest block mb-2 font-medium">
            SELECTED ARCHITECTURE
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
            Commercial Systems &{' '}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              Production Work
            </span>
          </h2>
        </div>

        <Link
          to="/works"
          className="inline-flex items-center gap-2 text-xs font-mono text-indigo-300 hover:text-white transition-colors px-3 py-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20"
        >
          <span>Complete Archive (10+ Projects)</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="space-y-12">
        {projects.slice(0, 4).map((project, index) => {
          const theme = projectThemes[index % projectThemes.length];
          return (
            <div
              key={project.id}
              className={`p-8 sm:p-10 rounded-2xl ${theme.bg} border ${theme.border} ${theme.shadow} transition-all duration-300 backdrop-blur-xl`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono text-indigo-400/80 font-semibold">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <span className="w-6 h-px bg-indigo-500/30" />
                    <span
                      className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${theme.badge}`}
                    >
                      {project.featured ? 'Flagship Architecture' : 'Production Deployment'}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">
                    {project.title.split('(')[0].trim()}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 rounded-md text-xs font-mono border ${theme.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-5 pt-6 border-t border-indigo-500/15">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${theme.accentText} hover:underline`}
                      >
                        <span>Visit Live Platform</span>
                        <ExternalLink size={13} />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                    >
                      <Github size={14} />
                      <span>View Repository</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="aspect-[16/10] rounded-xl overflow-hidden border border-indigo-500/20 bg-slate-900 group shadow-lg">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
