import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Building } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { MotionReveal } from '../motion/MotionReveal';
import TiltCard from '../motion/TiltCard';

const Experience = () => {
  const { experience } = portfolioData;
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <MotionReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-indigo-300 mb-3 border border-indigo-500/30">
              <Briefcase size={14} />
              <span className="font-mono uppercase tracking-wider">CAREER TIMELINE & DELIVERABLES</span>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Engineering <span className="gradient-text-accent">Experience</span>
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.2}>
            <p className="text-base text-slate-400 mt-4 max-w-xl mx-auto">
              Track record of architecting distributed systems, production AI platforms, and high-performance client web portals.
            </p>
          </MotionReveal>
        </div>

        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          <div className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-white/10" />

          <motion.div
            className="absolute left-2 sm:left-3 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-400 via-indigo-500 to-purple-500 origin-top shadow-[0_0_12px_rgba(6,182,212,0.8)]"
            style={{ scaleY }}
          />

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <MotionReveal key={exp.id || index} delay={index * 0.1} className="relative">
                <div className="absolute -left-[27px] sm:-left-[39px] top-6 w-5 h-5 rounded-full bg-[#07080d] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                </div>

                <TiltCard className="p-6 sm:p-8 border border-white/10 hover:border-cyan-500/30 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {exp.position}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-cyan-300 font-medium mt-1">
                        <Building size={14} />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-400 self-start sm:self-auto">
                      <Calendar size={12} />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-white/10">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2">
                      Key Engineering Outcomes:
                    </span>
                    {exp.achievements.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                        <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
