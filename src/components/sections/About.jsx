import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';
import { HaikeiContours } from '../ui/HaikeiBackground';

export const About = () => {
  const { personal, skills } = portfolioData;
  const allSkills = skills.flatMap((s) => s.items).slice(0, 8);

  return (
    <section id="about" className="w-full bg-background border-b border-white/10 relative overflow-hidden">
      <HaikeiContours className="opacity-[0.03] text-primary" />

      <div className="grid grid-cols-1 md:grid-cols-12 relative z-10">
        <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between bg-surface/50 backdrop-blur-md">
          <div className="p-8 md:p-14 lg:p-16 flex-1 border-b border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-0.5 bg-accent" />
              <span className="text-xs font-semibold text-accent">
                Engineering philosophy & origin
              </span>
            </div>
            <h2 className="font-serif font-black text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase text-primary">
              Building <br />
              The Digital <br />
              <span className="text-accent italic font-normal">Future.</span>
            </h2>
          </div>

          <div className="h-64 bg-accent text-background font-bold p-8 md:p-14 flex items-end">
            <div className="text-2xl md:text-3xl font-serif leading-snug">
              “Obsessed with<br />the architectural details.”
            </div>
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col bg-surface/30">
          <div className="p-8 md:p-14 border-b border-white/10 text-base md:text-lg font-medium leading-relaxed text-secondary space-y-6">
            <p>
              I’m <span className="text-primary font-bold font-sans">{personal.name}</span>, a {personal.title} based in {personal.location.split('|')[0]}.
              My journey is a continuous loop of learning, building, and refining production software.
            </p>
            <p>
              {personal.bio}
            </p>
            <p>
              I specialize in full-stack architecture, high-concurrency systems, and autonomous AI agents.
              Whether optimizing render cycles in React 19 or architecting scalable relational schemas with PostgreSQL and pgvector,
              I focus on the foundational elements that transform good software into reliable production platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
            {allSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="border-b sm:border-r sm:last:border-r-0 sm:[&:nth-child(2n)]:border-r-0 border-white/10"
              >
                <SpotlightCard className="p-8 h-full flex flex-col justify-between aspect-[3/2] bg-surface/60 hover:bg-surface/90 transition-colors duration-200">
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-3xl font-mono">
                      {skill.icon}
                    </div>
                    <span className="font-mono text-xs text-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className="font-bold text-lg font-sans mb-2 text-primary">
                      {skill.name}
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="h-[2px] w-full bg-surface border border-white/5 overflow-hidden rounded-full">
                        <div
                          className="h-full bg-accent transition-transform duration-1000 origin-left"
                          style={{ transform: `scaleX(${skill.level / 100})` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-semibold w-8 text-right text-secondary">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
