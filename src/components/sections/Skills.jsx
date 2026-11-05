import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { HaikeiContours } from '../ui/HaikeiBackground';

export const Skills = () => {
  const { skills } = portfolioData;

  const SkillBar = ({ skill, index }) => {
    return (
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        viewport={{ once: true }}
        className="flex items-center group py-3.5 border-b border-black/5 last:border-b-0 hover:bg-surface/50 transition-colors duration-200 px-3 -mx-3 rounded-lg"
      >
        <div className="flex-1 text-sm font-medium flex items-center gap-3 text-secondary group-hover:text-primary transition-colors">
          <span className="text-xl font-mono">
            {skill.icon}
          </span>
          <span>{skill.name}</span>
        </div>
        <div className="w-1/3 md:w-1/2 flex items-center gap-4">
          <div className="w-full h-1 bg-surface border border-black/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-transform duration-1000 origin-left"
              style={{ transform: `scaleX(${skill.level / 100})` }}
            />
          </div>
          <span className="font-mono text-xs font-semibold w-10 text-right text-muted group-hover:text-primary transition-colors">
            {skill.level}%
          </span>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="w-full bg-background border-b border-black/10 relative overflow-hidden">
      <HaikeiContours className="opacity-[0.03] text-primary" />

      <div className="p-8 md:p-14 lg:p-16 border-b border-black/10 bg-white relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-6 h-0.5 bg-accent" />
          <span className="text-xs font-semibold text-accent">
            Technical competencies & operational range
          </span>
        </div>

        <h2 className="font-serif font-black text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase text-primary">
          Systems & <br />
          <span className="text-accent italic font-normal">Architecture.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 w-full border-b border-black/10 bg-white relative z-10">
        {skills.map((category) => (
          <div
            key={category.category}
            className="border-b lg:border-b-0 lg:border-r border-black/10 last:border-r-0 flex flex-col"
          >
            <div className="bg-surface/60 text-primary p-6 border-b border-black/10">
              <h3 className="text-xl font-serif font-bold tracking-tight text-primary">
                {category.category}
              </h3>
            </div>
            <div className="p-6 md:p-8 flex-1 bg-white">
              {category.items.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  index={skillIndex}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-black/10 bg-surface/40 relative z-10">
        <div className="md:col-span-5 p-8 md:p-12 border-b md:border-b-0 md:border-r border-black/10 flex items-center justify-center">
          <span className="font-serif font-black text-3xl md:text-5xl uppercase tracking-tight text-primary">
            Always <span className="text-accent italic font-normal">Learning.</span>
          </span>
        </div>
        <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center text-secondary text-base md:text-lg font-medium leading-relaxed">
          <p>
            Constantly expanding capabilities with direct focus on distributed cloud architectures, autonomous multi-agent AI pipelines, pgvector retrieval engines, and high-concurrency microservices.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
