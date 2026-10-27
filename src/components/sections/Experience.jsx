import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { ArrowUpRight } from 'lucide-react';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="w-full bg-[var(--color-paper)] border-b border-[var(--color-rule)]">
      <div className="p-8 lg:p-12 border-b border-[var(--color-rule)] grid grid-cols-1 md:grid-cols-2 gap-8 items-end bg-[var(--color-paper-2)]">
        <div>
          <h2 className="text-4xl lg:text-7xl font-bold tracking-tight uppercase font-display text-[var(--color-ink)] mb-2">
            Revision <br />Schedule
          </h2>
        </div>
        <div className="text-base font-normal text-[var(--color-muted)] max-w-md leading-relaxed">
          Chronological record of commercial engagements, architectural migrations, and production releases.
        </div>
      </div>

      <div className="flex flex-col">
        {experience.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--color-rule)] last:border-b-0 group hover:bg-[var(--color-paper-2)] transition-colors duration-300"
          >
            <div className="lg:col-span-4 p-8 border-b lg:border-b-0 lg:border-r border-[var(--color-rule)] flex flex-col justify-between bg-[var(--color-paper-3)]">
              <div>
                <div className="text-xs text-[var(--color-muted)] flex justify-between items-center mb-4">
                  <span>Entry <span className="font-mono text-[var(--color-ink)]">0{index + 1}</span></span>
                  <span className="font-mono">{job.period}</span>
                </div>
                <div className="text-2xl font-bold font-display text-[var(--color-ink)]">
                  {job.url ? (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 hover:text-[var(--color-muted)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:scale-95"
                    >
                      <span>{job.company}</span>
                      <ArrowUpRight strokeWidth={1.5} size={18} />
                    </a>
                  ) : (
                    job.company
                  )}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[var(--color-rule-2)] text-xs text-[var(--color-muted)]">
                {index === 0 ? (
                  <span className="border border-[var(--color-rule)] px-2.5 py-1 text-xs text-[var(--color-ink)] font-medium bg-[var(--color-paper)]">
                    Current appointment
                  </span>
                ) : (
                  <span>Verified commercial milestone</span>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold font-display uppercase tracking-tight text-[var(--color-ink)] mb-4">
                  {job.position}
                </h3>
                <p className="text-base text-[var(--color-ink-2)] leading-relaxed mb-6">
                  {job.description}
                </p>
              </div>

              <div className="border-t border-[var(--color-rule-2)] pt-6">
                <div className="text-xs text-[var(--color-muted)] font-medium mb-4">
                  Milestone deliverables
                </div>
                <ul className="space-y-3 text-sm text-[var(--color-muted)]">
                  {job.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-[var(--color-rule)] select-none mt-0.5">↳</span>
                      <span className="text-[var(--color-ink-2)] leading-normal">{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
