import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="w-full bg-[var(--color-paper)] border-b border-[var(--color-rule)]">
      <div className="p-8 lg:p-12 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3 text-xs text-[var(--color-muted)] mb-3">
            <span>Schedule 04</span>
            <span className="w-8 h-px bg-[var(--color-rule)]" />
            <span>Academic Theory and Formal Qualifications</span>
          </div>
          <h2 className="text-4xl lg:text-7xl font-bold tracking-tight uppercase font-display text-[var(--color-ink)]">
            Academic <br className="hidden md:block" />
            Qualifications
          </h2>
        </div>
        <div className="lg:col-span-4 text-base text-[var(--color-muted)] leading-relaxed">
          Structured computer science theory, systems architecture fundamentals, and computational engineering foundations.
        </div>
      </div>

      <div className="flex flex-col">
        {education.degrees.map((edu, index) => (
          <div
            key={edu.id || index}
            className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--color-rule)] last:border-b-0 bg-[var(--color-paper)]"
          >
            <div className="lg:col-span-3 p-8 border-b lg:border-b-0 lg:border-r border-[var(--color-rule)] flex flex-col justify-between bg-[var(--color-paper-2)]">
              <div>
                <span className="text-xs text-[var(--color-muted)] block mb-1">
                  Plate AC-0{index + 1}
                </span>
                <span className="text-sm text-[var(--color-ink)] font-mono">{edu.period}</span>
              </div>
              <div className="mt-8 lg:mt-0">
                <div className="text-lg font-bold text-[var(--color-ink)] font-display uppercase tracking-tight">
                  {edu.institution}
                </div>
                <div className="text-xs text-[var(--color-muted)] mt-1">
                  {edu.location}
                </div>
              </div>
            </div>

            <div className="lg:col-span-9 p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-[var(--color-rule)]">
                  <div className="flex items-center gap-3">
                    <GraduationCap strokeWidth={1.5} size={28} className="text-[var(--color-accent)] shrink-0" />
                    <h3 className="font-display text-2xl lg:text-3xl font-bold uppercase tracking-tight text-[var(--color-ink)]">
                      {edu.degree}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="px-3 py-1 border border-[var(--color-rule)] text-xs text-[var(--color-ink)] bg-[var(--color-paper-3)]">
                      GPA <span className="font-mono font-medium">{edu.gpa}</span>
                    </span>
                  </div>
                </div>

                <p className="text-base text-[var(--color-ink-2)] leading-relaxed mb-6 max-w-3xl">
                  {edu.description}
                </p>

                <div className="text-xs text-[var(--color-muted)] mb-6">
                  Primary specialization: <span className="text-[var(--color-ink)] font-medium">{edu.major}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[var(--color-rule)]">
                  <div>
                    <h4 className="text-xs font-semibold text-[var(--color-ink)] mb-3">
                      Coursework syllabus
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="text-xs border border-[var(--color-rule-2)] px-2.5 py-1 text-[var(--color-ink-2)] bg-[var(--color-paper-2)]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-[var(--color-ink)] mb-3">
                      Verified records and achievements
                    </h4>
                    <ul className="space-y-2 text-xs text-[var(--color-ink-2)]">
                      {edu.achievements.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-[var(--color-accent)] shrink-0 select-none">■</span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {education.additionalLearning && education.additionalLearning.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-[var(--color-rule)] bg-[var(--color-paper-3)]">
          <div className="lg:col-span-4 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-[var(--color-rule)] flex flex-col justify-between">
            <div>
              <span className="text-xs text-[var(--color-muted)] block mb-1">
                Supplementary record
              </span>
              <h3 className="font-display text-2xl lg:text-3xl font-bold uppercase tracking-tight text-[var(--color-ink)]">
                Continuous Technical Accreditations
              </h3>
            </div>
            <p className="text-xs text-[var(--color-muted)] mt-4 leading-relaxed">
              Targeted modules in full-stack architecture and machine learning applied foundations.
            </p>
          </div>
          <div className="lg:col-span-8 p-8 lg:p-12 bg-[var(--color-paper)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {education.additionalLearning.map((learn, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between p-5 border border-[var(--color-rule)] bg-[var(--color-paper-2)]"
                >
                  <span className="font-semibold text-base text-[var(--color-ink)]">{learn.title}</span>
                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-[var(--color-rule-2)] text-xs text-[var(--color-muted)]">
                    <span>{learn.platform}</span>
                    <span className="text-[var(--color-ink)] font-mono">{learn.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
