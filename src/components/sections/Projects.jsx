import React from 'react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolio';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6 border-t border-white/[0.08]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            SELECTED ARCHITECTURE
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
            Commercial Systems & Production Work
          </h2>
        </div>

        <Link
          to="/works"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
        >
          <span>Complete Archive (10+ Projects)</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="space-y-16">
        {projects.slice(0, 4).map((project, index) => (
          <div
            key={project.id}
            className="p-8 sm:p-10 rounded-xl bg-[#121316] border border-white/[0.08] hover:border-white/20 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono text-zinc-500">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="w-6 h-px bg-white/10" />
                  <span className="text-xs font-mono text-zinc-400 uppercase">
                    {project.featured ? 'Flagship System' : 'Production Deployment'}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-3">
                  {project.title.split('(')[0].trim()}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.06] text-xs font-mono text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-5 pt-6 border-t border-white/[0.08]">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:underline"
                    >
                      <span>Visit Live Platform</span>
                      <ExternalLink size={13} />
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                  >
                    <Github size={14} />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[16/10] rounded-lg overflow-hidden border border-white/[0.08] bg-zinc-900 group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover filter grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
