import React from 'react';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import TiltCard from '../motion/TiltCard';
import { MotionReveal, StaggerContainer, StaggerItem } from '../motion/MotionReveal';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <MotionReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-indigo-300 mb-3 border border-indigo-500/30">
              <GraduationCap size={14} />
              <span className="font-mono uppercase tracking-wider">ACADEMIC FOUNDATION & SPECIALIZATION</span>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Theoretical Foundation & <br />
              <span className="gradient-text-accent">Formal Qualifications</span>
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.2}>
            <p className="text-base text-slate-300 mt-4 max-w-xl mx-auto">
              Advanced computer science theory, algorithms, and distributed systems fundamentals.
            </p>
          </MotionReveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {education.degrees.map((edu) => (
            <StaggerItem key={edu.id}>
              <TiltCard className="p-8 border border-white/10 hover:border-cyan-500/30 transition-colors flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-white/10 flex items-center justify-center shrink-0">
                      <GraduationCap size={24} className="text-cyan-400" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300 font-semibold">
                      GPA {edu.gpa}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                    {edu.degree}
                  </h3>

                  <div className="text-sm font-semibold text-slate-300 mb-1">
                    {edu.institution}
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-400 mb-6 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {edu.location}
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {edu.description}
                  </p>

                  <div className="mb-6">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">
                      Core Syllabus Focus:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((c) => (
                        <span
                          key={c}
                          className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 font-mono"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-1.5">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1">
                    Verified Honors:
                  </span>
                  {edu.achievements.slice(0, 2).map((ach, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <Award size={12} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {education.additionalLearning && (
          <MotionReveal delay={0.3}>
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-white/10">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-4">
                CONTINUOUS SPECIALIZATION CREDENTIALS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {education.additionalLearning.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-tight">
                        {item.title}
                      </h4>
                      <span className="text-xs text-slate-400">{item.platform}</span>
                    </div>
                    <span className="text-xs font-mono text-cyan-400 font-medium">
                      {item.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>
        )}
      </div>
    </section>
  );
};

export default Education;
