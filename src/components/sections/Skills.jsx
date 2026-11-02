import React from 'react';
import { portfolioData } from '../../data/portfolio';

const Skills = () => {
  const { skills } = portfolioData;

  const domainStyles = {
    Frontend: {
      bar: 'bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500',
      badge: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
      border: 'border-cyan-500/25 hover:border-cyan-400/50',
      percent: 'text-cyan-400',
    },
    Backend: {
      bar: 'bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500',
      badge: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
      border: 'border-emerald-500/25 hover:border-emerald-400/50',
      percent: 'text-emerald-400',
    },
    'Tools & Others': {
      bar: 'bg-gradient-to-r from-violet-400 via-fuchsia-500 to-pink-500',
      badge: 'bg-violet-500/15 border-violet-500/30 text-violet-300',
      border: 'border-violet-500/25 hover:border-violet-400/50',
      percent: 'text-violet-400',
    },
  };

  return (
    <section id="skills" className="py-24 max-w-6xl mx-auto px-6 border-t border-indigo-500/15">
      <div className="mb-16">
        <span className="text-xs font-mono text-fuchsia-400 uppercase tracking-widest block mb-2 font-medium">
          ENGINEERING TOOLKIT
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
          Production Technologies &{' '}
          <span className="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
            Capabilities
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skills.map((category) => {
          const style = domainStyles[category.category] || domainStyles.Frontend;
          return (
            <div
              key={category.category}
              className={`p-8 rounded-2xl bg-gradient-to-b from-[#0e1428] to-[#080b14] border ${style.border} flex flex-col justify-between shadow-lg transition-all duration-300`}
            >
              <div>
                <span
                  className={`inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full border uppercase tracking-wider mb-5 ${style.badge}`}
                >
                  DOMAIN // {category.category}
                </span>
                <h3 className="text-xl font-semibold text-white tracking-tight mb-6">
                  {category.category}
                </h3>

                <div className="space-y-4">
                  {category.items.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-200 font-medium flex items-center gap-2">
                          <span>{skill.icon}</span>
                          <span>{skill.name}</span>
                        </span>
                        <span className={`font-mono text-xs font-semibold ${style.percent}`}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800/80 rounded-full overflow-hidden p-[1px]">
                        <div
                          className={`h-full ${style.bar} rounded-full`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-indigo-500/15 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-indigo-400/80">STANDARDS</span>
                <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  12-FACTOR NATIVE
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
