import React from 'react';
import { portfolioData } from '../../data/portfolio';

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-24 max-w-6xl mx-auto px-6 border-t border-white/[0.08]">
      <div className="mb-16">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
          ENGINEERING TOOLKIT
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
          Production Technologies & Capabilities
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skills.map((category) => (
          <div
            key={category.category}
            className="p-8 rounded-xl bg-[#121316] border border-white/[0.08] flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-4">
                DOMAIN
              </span>
              <h3 className="text-xl font-medium text-white tracking-tight mb-6">
                {category.category}
              </h3>

              <div className="space-y-4">
                {category.items.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-300 font-medium">{skill.name}</span>
                      <span className="text-zinc-500 font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1 bg-white/[0.06] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white/70 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>STANDARDS</span>
              <span>12-FACTOR NATIVE</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
