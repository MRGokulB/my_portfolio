import React from 'react';
import { portfolioData } from '../../data/portfolio';

const Education = () => {
  const { education } = portfolioData;

  const cardThemes = [
    {
      border: 'border-cyan-500/25 hover:border-cyan-400/50',
      bg: 'bg-gradient-to-b from-cyan-950/20 via-[#0e1428] to-[#080b14]',
      gpa: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
      pill: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-200',
      dot: 'text-cyan-400',
    },
    {
      border: 'border-amber-500/25 hover:border-amber-400/50',
      bg: 'bg-gradient-to-b from-amber-950/20 via-[#0e1428] to-[#080b14]',
      gpa: 'bg-amber-500/15 border-amber-500/30 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.2)]',
      pill: 'bg-amber-500/10 border-amber-500/20 text-amber-200',
      dot: 'text-amber-400',
    },
  ];

  return (
    <section id="education" className="py-24 max-w-6xl mx-auto px-6 border-t border-indigo-500/15">
      <div className="mb-16">
        <span className="text-xs font-mono text-amber-400 uppercase tracking-widest block mb-2 font-medium">
          ACADEMIC FOUNDATION
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
          Computer Science{' '}
          <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-300 bg-clip-text text-transparent">
            Theory & Degrees
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {education.degrees.map((edu, idx) => {
          const theme = cardThemes[idx % cardThemes.length];
          return (
            <div
              key={edu.id}
              className={`p-8 rounded-2xl ${theme.bg} border ${theme.border} flex flex-col justify-between shadow-lg transition-all duration-300`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span className="text-xs font-mono text-indigo-400 block mb-1">
                      {edu.period}
                    </span>
                    <h3 className="text-xl font-semibold text-white tracking-tight">
                      {edu.degree}
                    </h3>
                    <span className="text-xs text-slate-300 block mt-1">
                      {edu.institution} · {edu.location}
                    </span>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full border text-xs font-mono shrink-0 font-semibold ${theme.gpa}`}
                  >
                    GPA {edu.gpa}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-6 font-normal">
                  {edu.description}
                </p>

                <div className="mb-6">
                  <span className="text-xs font-mono text-indigo-400/80 uppercase tracking-widest block mb-2.5 font-medium">
                    Key Coursework Modules:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((c) => (
                      <span
                        key={c}
                        className={`px-2.5 py-1 rounded-md border text-xs font-mono ${theme.pill}`}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-indigo-500/15 space-y-1.5">
                {edu.achievements.slice(0, 2).map((ach, i) => (
                  <div key={i} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className={`${theme.dot} font-mono select-none`}>▸</span>
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {education.additionalLearning && (
        <div className="p-8 rounded-2xl bg-gradient-to-r from-[#0e1428] to-[#121833] border border-indigo-500/20 shadow-xl">
          <span className="text-xs font-mono text-violet-400 uppercase tracking-widest block mb-5 font-medium">
            CONTINUOUS PROFESSIONAL ACCREDITATIONS
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {education.additionalLearning.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-indigo-500/20 bg-indigo-950/20 flex items-center justify-between hover:border-indigo-400/40 transition-colors"
              >
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    {item.title}
                  </h4>
                  <span className="text-xs text-slate-400">{item.platform}</span>
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/30">
                  {item.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
