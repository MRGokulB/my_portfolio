import React, { useState } from 'react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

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
    <section className="py-16 sm:py-24 max-w-6xl mx-auto px-6 min-h-screen">
      <div className="mb-12">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
          ARCHITECTURAL ARCHIVE
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif text-white tracking-tight">
          Complete Index of Works
        </h1>
        <p className="text-sm text-zinc-400 mt-3 max-w-xl">
          A comprehensive record of commercial engagements, open-source repositories, and autonomous AI systems.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveFilter(category)}
            className={`px-3.5 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
              activeFilter === category
                ? 'bg-white text-black font-medium'
                : 'bg-[#121316] border border-white/[0.08] text-zinc-400 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 group"
          >
            <div className="flex items-start lg:items-center gap-6">
              <span className="text-xs font-mono text-zinc-600 pt-1 lg:pt-0">
                {(index + 1).toString().padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-white group-hover:text-zinc-300 transition-colors">
                  {project.title.split('(')[0].trim()}
                </h3>
                <p className="text-xs text-zinc-400 max-w-xl mt-1 line-clamp-1">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-zinc-400"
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
                  className="text-xs font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
                >
                  <Github size={13} />
                  <span>Code</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-white hover:underline flex items-center gap-1"
                  >
                    <span>Live</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorksDirectory;
