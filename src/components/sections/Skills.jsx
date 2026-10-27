import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Check } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import TiltCard from '../motion/TiltCard';
import { MotionReveal } from '../motion/MotionReveal';

const Skills = () => {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <MotionReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-cyan-300 mb-3 border border-cyan-500/30">
              <Cpu size={14} />
              <span className="font-mono uppercase tracking-wider">ENGINEERING TOOLKIT & COMPETENCIES</span>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Systems & Technology <br />
              <span className="gradient-text-accent">Arsenal</span>
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.2}>
            <p className="text-base text-slate-300 mt-4 max-w-xl mx-auto">
              Production-tested frameworks, database engines, and runtime infrastructure deployed across real-world commercial systems.
            </p>
          </MotionReveal>
        </div>

        <MotionReveal delay={0.3} className="flex justify-center mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl glass-card border border-white/10 max-w-full">
            {skills.map((category, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={category.category}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSkillTab"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/30 via-indigo-500/30 to-purple-500/30 border border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{category.category}</span>
                </button>
              );
            })}
          </div>
        </MotionReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skills[activeTab].items.map((skill, index) => (
              <TiltCard
                key={skill.name}
                className="p-6 border border-white/10 hover:border-cyan-500/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-base font-bold text-white tracking-tight">
                      {skill.name}
                    </span>
                    <span className="text-xs font-mono text-cyan-400 font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-white/5 border border-white/10 overflow-hidden mb-4">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.05, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 shadow-[0_0_10px_rgba(6,182,212,0.6)]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono">
                  <Check size={12} className="text-emerald-400" />
                  <span>Production verified</span>
                </div>
              </TiltCard>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
