import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 max-w-6xl mx-auto px-6 border-t border-white/[0.08]">
      <div className="mb-16">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
          CAREER TELEMETRY
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
          Commercial Experience & Track Record
        </h2>
      </div>

      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {experience.map((exp) => (
          <div key={exp.id} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-medium text-white tracking-tight">
                  {exp.company}
                </h3>
                {exp.url && (
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-500 hover:text-white transition-colors"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
              <span className="text-xs text-zinc-400 block mt-1">
                {exp.position}
              </span>
              <span className="text-xs font-mono text-zinc-500 block mt-2">
                {exp.period}
              </span>
            </div>

            <div className="lg:col-span-8">
              <p className="text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
                {exp.description}
              </p>

              <div className="space-y-2.5">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
                  Key Outcomes & Deliverables:
                </span>
                {exp.achievements.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs text-zinc-400 leading-relaxed">
                    <span className="text-zinc-500 font-mono select-none">—</span>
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
