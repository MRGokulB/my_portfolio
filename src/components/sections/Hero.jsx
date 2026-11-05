import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { Magnetic } from '../ui/Magnetic';
import { HolographicPortrait } from '../3d/HolographicPortrait';

export const Hero = () => {
  const { personal } = portfolioData;
  const firstName = personal.name.split(' ')[0];
  const lastName = personal.name.split(' ').slice(1).join(' ');

  return (
    <section id="hero" className="w-full relative overflow-hidden z-10 border-b border-white/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 overflow-hidden w-full text-center">
        <span className="text-[17vw] font-black uppercase text-white/[0.03] leading-none tracking-tighter block whitespace-nowrap">
          {firstName} {lastName}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[85vh] border-b border-white/10 relative z-10">
        <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/10 p-8 md:p-14 lg:p-16 flex flex-col justify-between bg-surface/40 backdrop-blur-sm">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface border border-white/10 text-primary">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for architecture & AI
              </span>
              <span className="text-xs text-muted hidden sm:inline-block">
                Distributed Systems | AI Pipelines | Cloud Infrastructure
              </span>
            </div>

            <motion.h1
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[13vw] md:text-[5.2rem] lg:text-[6.2rem] font-black leading-[0.9] tracking-tighter uppercase text-primary"
            >
              {firstName} <br />
              <span className="text-accent inline-block relative">
                {lastName}
              </span> <br />
              <span className="text-secondary font-serif italic font-normal tracking-tight text-[10vw] md:text-[4.2rem] lg:text-[5rem]">
                Architect & AI.
              </span>
            </motion.h1>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <p className="max-w-xl text-base md:text-lg font-medium leading-relaxed text-secondary">
              {personal.tagline}
            </p>

            <div className="flex items-center gap-3 shrink-0">
              <Magnetic strength={0.35}>
                <a
                  href="#projects"
                  className="accent-pill px-6 py-3.5 text-sm font-bold tracking-wide inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span>Explore Works</span>
                  <ArrowRight size={16} strokeWidth={2.5} className="transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>

              <Magnetic strength={0.4}>
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-pill px-5 py-3.5 text-sm font-semibold text-primary rounded-full inline-flex items-center gap-2 hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-accent"
                  aria-label="View Resume"
                >
                  <span>Resume</span>
                  <ArrowUpRight size={16} strokeWidth={2} />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex flex-col justify-center items-center p-6 md:p-10 min-h-[500px] lg:min-h-full bg-surface/20">
          <HolographicPortrait />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-white/10 bg-surface/60 backdrop-blur-md">
        <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between hover:bg-surface/80 transition-colors duration-300">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-accent">01</span>
              <span className="text-xs text-muted">Distributed Systems</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold leading-snug tracking-tight text-primary mb-3">
              Resilient Cloud & Concurrency
            </h3>
            <p className="text-sm text-secondary leading-relaxed">
              Durable asynchronous pipelines, containerized Cloud Run microservices, and high-throughput background processing.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-xs text-muted">
            <span>Architecture</span>
            <span className="text-primary font-semibold">Zero-single-point-of-failure</span>
          </div>
        </div>

        <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between hover:bg-surface/80 transition-colors duration-300">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-accent">02</span>
              <span className="text-xs text-muted">AI Pipelines & RAG</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold leading-snug tracking-tight text-primary mb-3">
              Autonomous Intelligence
            </h3>
            <p className="text-sm text-secondary leading-relaxed">
              Production LLM orchestration with pgvector embeddings, validation guardrails, and compliance-ready agent workflows.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-xs text-muted">
            <span>Vector storage</span>
            <span className="text-primary font-semibold">pgvector</span>
          </div>
        </div>

        <div className="p-8 md:p-10 flex flex-col justify-between hover:bg-surface/80 transition-colors duration-300">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-accent">03</span>
              <span className="text-xs text-muted">High-Performance Frontend</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold leading-snug tracking-tight text-primary mb-3">
              Kinetic Modern Interfaces
            </h3>
            <p className="text-sm text-secondary leading-relaxed">
              Prerendered SEO architectures, micro-interactions with Framer Motion, and pixel-precise aesthetic systems.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-xs text-muted">
            <span>Core framework</span>
            <span className="text-primary font-semibold">React 19 + Three.js</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
