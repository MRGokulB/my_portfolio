import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const Experience = () => {
  const { experience } = portfolioData;

  const getCompanyBadge = (company) => {
    if (company.includes('Enclavia')) {
      return 'bg-violet-500/15 border-violet-500/30 text-violet-300';
    }
    if (company.includes('Freelance')) {
      return 'bg-amber-500/15 border-amber-500/30 text-amber-300';
    }
    if (company.includes('GCON')) {
      return 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300';
    }
    if (company.includes('Herbs')) {
      return 'bg-pink-500/15 border-pink-500/30 text-pink-300';
    }
    return 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300';
  };

  return (
    <section id="experience" className="py-24 max-w-6xl mx-auto px-6 border-t border-indigo-500/15">
      <div className="mb-16">
        <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-2 font-medium">
          CAREER TELEMETRY
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
          Commercial Experience &{' '}
          <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
            Track Record
          </span>
        </h2>
      </div>

      <div className="divide-y divide-indigo-500/15 border-y border-indigo-500/15">
        {experience.map((exp) => (
          <div key={exp.id} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-mono border font-medium ${getCompanyBadge(
                    exp.company
                  )}`}
                >
                  {exp.company}
                </span>
                {exp.url && (
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
              <span className="text-sm font-semibold text-white block mt-3">
                {exp.position}
              </span>
              <span className="inline-block mt-2 px-2.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-xs font-mono text-indigo-300">
                {exp.period}
              </span>
            </div>

            <div className="lg:col-span-8">
              <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                {exp.description}
              </p>

              <div className="space-y-2.5">
                <span className="text-xs font-mono text-indigo-400/80 uppercase tracking-widest block mb-2 font-medium">
                  Key Outcomes & Deliverables:
                </span>
                {exp.achievements.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs text-slate-300 leading-relaxed">
                    <span className="text-cyan-400 font-mono select-none">▸</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
