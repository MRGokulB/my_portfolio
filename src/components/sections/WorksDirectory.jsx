import React, { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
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
        <span className="text-xs font-mono text-violet-400 uppercase tracking-widest block mb-2 font-medium">
          ARCHITECTURAL ARCHIVE
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif text-white tracking-tight">
          Complete{' '}
          <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
            Index of Works
          </span>
        </h1>
        <p className="text-sm text-slate-300 mt-3 max-w-xl font-normal">
          A comprehensive record of commercial engagements, open-source repositories, and autonomous AI systems.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              activeFilter === category
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-md shadow-indigo-500/30 border border-violet-400/40'
                : 'bg-[#0e1428] border border-indigo-500/20 text-slate-300 hover:text-white hover:border-indigo-400/50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="divide-y divide-indigo-500/15 border-y border-indigo-500/15">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 group hover:bg-indigo-950/10 px-4 -mx-4 rounded-xl transition-colors"
          >
            <div className="flex items-start lg:items-center gap-6">
              <span className="text-xs font-mono text-indigo-400 pt-1 lg:pt-0 font-semibold">
                {(index + 1).toString().padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white group-hover:text-violet-300 transition-colors">
                  {project.title.split('(')[0].trim()}
                </h3>
                <p className="text-xs text-slate-300 max-w-xl mt-1 line-clamp-1 font-normal">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-[11px] font-mono text-indigo-200"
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
                  className="text-xs font-mono text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                >
                  <Github size={13} />
                  <span>Code</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium"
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
