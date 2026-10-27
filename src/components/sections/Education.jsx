import React from 'react';
import { portfolioData } from '../../data/portfolio';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 max-w-6xl mx-auto px-6 border-t border-white/[0.08]">
      <div className="mb-16">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
          ACADEMIC FOUNDATION
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
          Computer Science Theory & Degrees
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {education.degrees.map((edu) => (
          <div
            key={edu.id}
            className="p-8 rounded-xl bg-[#121316] border border-white/[0.08] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-mono text-zinc-500 block mb-1">
                    {edu.period}
                  </span>
                  <h3 className="text-xl font-medium text-white tracking-tight">
                    {edu.degree}
                  </h3>
                  <span className="text-xs text-zinc-400 block mt-1">
                    {edu.institution} · {edu.location}
                  </span>
                </div>

                <span className="px-2.5 py-1 rounded bg-white/[0.06] border border-white/[0.08] text-xs font-mono text-white shrink-0 font-medium">
                  GPA {edu.gpa}
                </span>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                {edu.description}
              </p>

              <div className="mb-6">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
                  Key Coursework Modules:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {edu.coursework.map((c) => (
                    <span
                      key={c}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-xs font-mono text-zinc-300"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] space-y-1">
              {edu.achievements.slice(0, 2).map((ach, i) => (
                <div key={i} className="text-xs text-zinc-400 flex items-start gap-2">
                  <span className="text-zinc-500">—</span>
                  <span>{ach}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {education.additionalLearning && (
        <div className="p-8 rounded-xl bg-[#121316] border border-white/[0.08]">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-4">
            CONTINUOUS PROFESSIONAL ACCREDITATIONS
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {education.additionalLearning.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-white/[0.04] bg-white/[0.02] flex items-center justify-between"
              >
                <div>
                  <h4 className="text-sm font-medium text-white">
                    {item.title}
                  </h4>
                  <span className="text-xs text-zinc-500">{item.platform}</span>
                </div>
                <span className="text-xs font-mono text-zinc-400">{item.year}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
