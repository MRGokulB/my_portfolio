import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';

const Skills = () => {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="py-28 px-6 sm:px-10 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 pb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#d4ff32] mb-3">
            <span>[ 04 / TOOLKIT ]</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase font-editorial tracking-tight text-white">
            PRODUCTION <span className="text-[#d4ff32]">COMPETENCIES</span>
          </h2>
        </div>
        <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
          STANDARDS: 12-FACTOR NATIVE · DISTRIBUTED RESILIENCE
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-12">
        {skills.map((category, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={category.category}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-3 rounded-full text-xs font-mono uppercase tracking-widest transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4ff32] ${
                isActive
                  ? 'bg-[#d4ff32] text-black font-bold shadow-[0_0_15px_rgba(212,255,50,0.3)]'
                  : 'editorial-card border border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
              }`}
            >
              {category.category}
            </button>
          );
        })}
      </div>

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
            <div
              key={skill.name}
              className="p-6 rounded-2xl border border-white/10 editorial-card flex flex-col justify-between group hover:border-[#d4ff32]/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold font-editorial uppercase tracking-tight text-white group-hover:text-[#d4ff32] transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-xs font-mono text-[#d4ff32]">
                    {skill.level}%
                  </span>
                </div>

                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-4">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, delay: index * 0.05 }}
                    className="h-full bg-[#d4ff32]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-2 border-t border-white/5">
                <span>VERIFICATION</span>
                <span className="text-zinc-300">PRODUCTION READY</span>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default Skills;
