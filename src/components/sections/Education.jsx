import React from 'react';
import { portfolioData } from '../../data/portfolio';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-28 px-6 sm:px-10 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 pb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#d4ff32] mb-3">
            <span>[ 05 / FOUNDATIONS ]</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase font-editorial tracking-tight text-white">
            ACADEMIC <span className="text-[#d4ff32]">THEORY</span>
          </h2>
        </div>
        <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
          COMPUTATIONAL RIGOR & FORMAL FOUNDATIONS
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {education.degrees.map((edu, index) => (
          <div
            key={edu.id || index}
            className="p-8 sm:p-10 rounded-2xl border border-white/10 editorial-card flex flex-col justify-between group hover:border-[#d4ff32]/50 transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                    DEGREE 0{index + 1} // {edu.period}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-editorial uppercase tracking-tight text-white">
                    {edu.degree}
                  </h3>
                  <span className="text-xs font-mono text-zinc-400 block mt-1">
                    {edu.institution} · {edu.location}
                  </span>
                </div>

                <span className="px-3 py-1 rounded-full bg-[#d4ff32]/10 border border-[#d4ff32]/30 text-xs font-mono text-[#d4ff32] shrink-0 font-semibold">
                  GPA {edu.gpa}
                </span>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed mb-8">
                {edu.description}
              </p>

              <div className="mb-6">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-3">
                  PRIMARY SYLLABUS MODULES:
                </span>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-zinc-300"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-2">
              <span className="text-xs font-mono text-[#d4ff32] uppercase tracking-widest block">
                NOTABLE ACHIEVEMENTS:
              </span>
              {edu.achievements.slice(0, 2).map((ach, i) => (
                <div key={i} className="text-xs text-zinc-400 flex items-start gap-2">
                  <span className="text-[#d4ff32] font-mono">■</span>
                  <span>{ach}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {education.additionalLearning && (
        <div className="p-8 rounded-2xl border border-white/10 editorial-card">
          <span className="text-xs font-mono text-[#d4ff32] uppercase tracking-widest block mb-4">
            SPECIALIZED INDUSTRY ACCREDITATIONS
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {education.additionalLearning.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-between"
              >
                <div>
                  <h4 className="text-sm font-bold font-editorial text-white uppercase">
                    {item.title}
                  </h4>
                  <span className="text-xs font-mono text-zinc-400">{item.platform}</span>
                </div>
                <span className="text-xs font-mono text-[#d4ff32]">{item.year}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
