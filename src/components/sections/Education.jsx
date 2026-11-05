import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { GraduationCap } from 'lucide-react';

export const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="w-full bg-background border-b border-black/10">
      <div className="p-8 md:p-14 lg:p-16 border-b border-black/10 bg-white">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-6 h-0.5 bg-accent" />
          <span className="text-xs font-semibold text-accent">
            Academic foundations & continuous study
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7">
            <h2 className="font-serif font-black text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase text-primary">
              Academic <span className="text-accent italic font-normal">Theory.</span>
            </h2>
          </div>
          <div className="md:col-span-5 text-base md:text-lg font-medium text-secondary leading-relaxed">
            Structured computer science fundamentals, engineering systems, and architectural reasoning.
          </div>
        </div>
      </div>

      <div className="flex flex-col bg-white">
        {education.degrees.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-12 border-b border-black/10 last:border-b-0 hover:bg-surface/50 transition-colors duration-200"
          >
            <div className="lg:col-span-4 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-black/10 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-surface border border-black/10 text-secondary mb-4 inline-block">
                  {edu.period}
                </span>
                <div className="font-serif text-2xl font-bold text-primary mt-2">
                  {edu.institution}
                  <div className="text-sm font-sans font-normal text-muted mt-1">
                    {edu.location}
                  </div>
                </div>
              </div>

              <div className="mt-8 text-xs text-muted">
                Degree 0{index + 1}
              </div>
            </div>

            <div className="lg:col-span-8 p-8 md:p-12 flex flex-col">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <h3 className="font-sans text-2xl md:text-3xl font-bold uppercase tracking-tight text-primary flex items-center gap-3">
                  <GraduationCap strokeWidth={2} size={28} className="text-accent shrink-0" />
                  {edu.degree}
                </h3>
                <span className="px-3 py-1 rounded-full bg-surface border border-black/10 text-xs font-semibold self-start text-secondary">
                  GPA: {edu.gpa}
                </span>
              </div>

              <p className="text-base md:text-lg leading-relaxed mb-6 text-secondary">
                {edu.description}
                <span className="mt-2 block font-semibold text-primary">Major: {edu.major}</span>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-black/5 pt-6">
                <div>
                  <h4 className="text-xs font-semibold text-secondary mb-3">
                    Key coursework
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span key={course} className="text-xs font-mono px-2.5 py-1 rounded-full bg-surface border border-black/5 text-secondary">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-secondary mb-3">
                    Key focus & accomplishments
                  </h4>
                  <ul className="space-y-2 text-sm text-secondary">
                    {edu.achievements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-accent shrink-0 font-bold">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {education.additionalLearning && education.additionalLearning.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-12 border-t border-black/10 bg-surface/40">
          <div className="md:col-span-4 p-8 md:p-12 border-b md:border-b-0 md:border-r border-black/10 flex items-center">
            <h3 className="font-serif font-black text-2xl md:text-3xl uppercase tracking-tight text-primary">
              Continuous <br />
              <span className="text-accent italic font-normal">Expansion.</span>
            </h3>
          </div>
          <div className="md:col-span-8 p-8 md:p-12 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {education.additionalLearning.map((learn, i) => (
                <div key={i} className="flex flex-col p-4 rounded-xl border border-black/5 bg-surface/30">
                  <span className="font-bold text-base text-primary">{learn.title}</span>
                  <div className="flex justify-between items-center mt-2 text-xs text-secondary">
                    <span>{learn.platform}</span>
                    <span className="font-mono text-muted">{learn.year}</span>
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
