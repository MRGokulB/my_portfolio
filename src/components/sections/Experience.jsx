import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import TracingBeam from '../ui/TracingBeam';

const Experience = () => {
  const { experience } = portfolioData;
  const [expandedId, setExpandedId] = useState(experience[0]?.id || 1);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-24 px-6 sm:px-10 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 pb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#d4ff32] mb-3">
            <span>[ 03 / CAREER TELEMETRY ]</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase font-editorial tracking-tight text-white">
            COMMERCIAL <span className="text-[#d4ff32]">EXPERIENCE</span>
          </h2>
        </div>
        <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
          SYSTEMS DELIVERED UNDER PRODUCTION SLAS
        </div>
      </div>

      <TracingBeam>
        <div className="flex flex-col border-t border-white/10">
          {experience.map((exp, index) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div
                key={exp.id || index}
                className="border-b border-white/10 transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(exp.id)}
                  className="w-full py-8 text-left flex flex-col md:flex-row md:items-center justify-between gap-6 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4ff32]"
                >
                  <div className="flex items-start md:items-center gap-6">
                    <span className="text-xs font-mono text-zinc-500 pt-1 md:pt-0">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl sm:text-4xl font-extrabold font-editorial uppercase tracking-tight text-white group-hover:text-[#d4ff32] transition-colors">
                          {exp.company}
                        </h3>
                        {exp.url && (
                          <ArrowUpRight size={18} className="text-zinc-500 group-hover:text-[#d4ff32] transition-colors" />
                        )}
                      </div>
                      <span className="text-sm text-zinc-400 block mt-1">
                        {exp.position}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider px-3.5 py-1 rounded-full border border-white/10">
                      {exp.period}
                    </span>
                    <div className="p-2 rounded-full border border-white/10 group-hover:border-[#d4ff32] text-zinc-400 group-hover:text-[#d4ff32] transition-colors">
                      {isExpanded ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pt-2 pl-0 md:pl-12 max-w-4xl">
                        <p className="text-base text-zinc-300 leading-relaxed mb-6 font-normal">
                          {exp.description}
                        </p>

                        <div className="space-y-3 pt-6 border-t border-white/10">
                          <span className="text-xs font-mono text-[#d4ff32] uppercase tracking-widest block mb-2">
                            VERIFIED PRODUCTION OUTCOMES:
                          </span>
                          {exp.achievements.map((item, i) => (
                            <div key={i} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
                              <span className="text-[#d4ff32] font-mono text-xs mt-1">0{i + 1}</span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </TracingBeam>
    </section>
  );
};

export default Experience;
