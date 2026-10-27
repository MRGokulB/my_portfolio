import React from 'react';
import { portfolioData } from '../../data/portfolio';

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="w-full bg-[var(--color-paper)] border-b border-[var(--color-rule)]">
      <div className="p-8 lg:p-12 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)]">
        <h2 className="text-4xl lg:text-7xl font-bold tracking-tight uppercase font-display text-[var(--color-ink)] mb-4">
          Systems and <br />
          Architectural Toolkit
        </h2>
        <p className="text-base text-[var(--color-muted)] max-w-2xl leading-relaxed">
          Comprehensive specification of technologies, frameworks, and database engines deployed across commercial production environments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 w-full border-b border-[var(--color-rule)]">
        {skills.map((category, catIdx) => (
          <div
            key={category.category}
            className="border-b lg:border-b-0 lg:border-r border-[var(--color-rule)] last:border-r-0 flex flex-col justify-between bg-[var(--color-paper)]"
          >
            <div className="bg-[var(--color-paper-2)] p-6 border-b border-[var(--color-rule)] flex justify-between items-center">
              <h3 className="text-xl font-bold font-display uppercase tracking-tight text-[var(--color-ink)]">
                {category.category}
              </h3>
              <span className="text-xs text-[var(--color-muted)]">Division 0{catIdx + 1}</span>
            </div>

            <div className="p-6 lg:p-8 space-y-5 flex-1">
              {category.items.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[var(--color-ink)] font-medium">{skill.name}</span>
                    <span className="text-[var(--color-muted)] font-mono">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[var(--color-paper-3)] border border-[var(--color-rule-2)] overflow-hidden">
                    <div
                      className="h-full bg-[var(--color-ink)] motion-safe:transition-transform motion-reduce:transition-none duration-1000 origin-left"
                      style={{ transform: `scaleX(${skill.level / 100})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 lg:p-12 bg-[var(--color-paper-3)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="text-xs text-[var(--color-muted)] font-medium mb-1 block">Architecture note</span>
          <p className="text-base text-[var(--color-ink-2)] max-w-2xl leading-relaxed">
            Every library is chosen based on strict evaluation of memory footprint, tree-shakeability, ecosystem longevity, and security vulnerability profiles.
          </p>
        </div>
        <div className="border border-[var(--color-rule)] px-4 py-2 text-xs text-[var(--color-ink)] bg-[var(--color-paper)]">
          Standard: 12-factor native
        </div>
      </div>
    </section>
  );
};

export default Skills;
