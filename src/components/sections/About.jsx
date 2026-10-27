import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';

const About = () => {
  const { personal, skills } = portfolioData;
  const allSkills = skills.flatMap(s => s.items).slice(0, 8);

  return (
    <section id="about" className="w-full bg-[var(--color-paper)] border-b border-[var(--color-rule)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--color-rule)] flex flex-col justify-between bg-[var(--color-paper-2)]">
          <div className="p-8 lg:p-12 border-b border-[var(--color-rule)]">
            <div className="text-xs text-[var(--color-muted)] mb-4 font-medium">
              Sheet 03: Section note
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold uppercase tracking-tight font-display text-[var(--color-ink)] mb-6">
              Engineering <br />
              Discipline and <br />
              Methodology
            </h2>
            <p className="text-base text-[var(--color-muted)] leading-relaxed">
              Software engineering treated not as ad-hoc code assembly, but as structured drafting with contract-first APIs and deterministic data models.
            </p>
          </div>

          <div className="p-8 lg:p-12 bg-[var(--color-paper-3)] border-t border-[var(--color-rule)]">
            <div className="text-xs text-[var(--color-muted)] mb-2 font-medium">
              Architectural maxim
            </div>
            <div className="text-xl font-display text-[var(--color-ink)]">
              “Strip away the non-essential to expose the verified core of the platform.”
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col bg-[var(--color-paper)]">
          <div className="p-8 lg:p-12 border-b border-[var(--color-rule)] text-base font-normal leading-relaxed text-[var(--color-ink-2)] space-y-5">
            <p>
              I am <span className="text-[var(--color-ink)] font-bold">{personal.name}</span>, a {personal.title} based in {personal.location.split('|')[0].trim()}.
              My engineering discipline is grounded in the Twelve-Factor methodology, end-to-end type safety, and zero-trust cloud security.
            </p>
            <p>
              {personal.bio}
            </p>
            <p>
              From database normalization with Row-Level Security in PostgreSQL to high-throughput asynchronous job workers in Node.js, I build systems engineered for auditability, high availability, and long-term maintainability.
            </p>
          </div>

          <div className="p-8 lg:p-12">
            <div className="text-xs text-[var(--color-muted)] font-medium mb-6 pb-2 border-b border-[var(--color-rule-2)] flex justify-between">
              <span>Primary competency schedule</span>
              <span>Verification level</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {allSkills.map((skill, idx) => (
                <div
                  key={skill.name}
                  className="border border-[var(--color-rule)] p-4 bg-[var(--color-paper-2)] flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs text-[var(--color-muted)]">REF 0{idx + 1}</span>
                    <span className="text-xs font-mono text-[var(--color-ink)] font-medium">{skill.level}%</span>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[var(--color-ink)] mb-3">
                      {skill.name}
                    </div>
                    <div className="h-1 w-full bg-[var(--color-paper-3)] border border-[var(--color-rule-2)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--color-ink)] motion-safe:transition-transform motion-reduce:transition-none duration-1000 origin-left"
                        style={{ transform: `scaleX(${skill.level / 100})` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
