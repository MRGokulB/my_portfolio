import React from 'react';
import { ArrowUpRight, Terminal, Layers, Cpu, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import TiltCard from '../motion/TiltCard';
import { MotionReveal } from '../motion/MotionReveal';
const Hero = () => {
  const { personal } = portfolioData;
  const myPhoto = `${import.meta.env.BASE_URL}profile.jpg`;

  const highlights = [
    { label: 'Production Engineering', value: '2+ Yrs', icon: Layers, color: 'text-cyan-400' },
    { label: 'AI & Full Stack Systems', value: '10+ Deployed', icon: Cpu, color: 'text-indigo-400' },
    { label: 'Enterprise Security & RLS', value: 'HIPAA Native', icon: ShieldCheck, color: 'text-emerald-400' },
  ];

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-12 lg:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <MotionReveal delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs text-slate-300 mb-6 w-fit border border-cyan-500/20">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-mono text-cyan-300">SYSTEM ARCHITECTURE & AI ENGINEERING</span>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.2}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-6">
                Architecting <br />
                <span className="gradient-text-accent">
                  Resilient Systems
                </span> <br />
                & Intelligent Apps.
              </h1>
            </MotionReveal>

            <MotionReveal delay={0.3}>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed mb-8">
                {personal.tagline || 'Full Stack Architect specializing in high-throughput cloud systems, distributed databases, and generative AI agents with strict multi-tenant isolation.'}
              </p>
            </MotionReveal>

            <MotionReveal delay={0.4}>
              <div className="flex flex-wrap items-center gap-4 mb-12">
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-sm shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-cyan-400 flex items-center gap-2"
                >
                  <span>Explore Featured Works</span>
                  <ArrowUpRight size={18} />
                </a>

                <a
                  href="#contact"
                  className="px-6 py-3 rounded-xl glass-card hover:border-white/30 text-white font-medium text-sm transition-all transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-cyan-400 flex items-center gap-2"
                >
                  <Terminal size={16} className="text-cyan-400" />
                  <span>Initiate Dispatch</span>
                </a>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.5}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
                {highlights.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex flex-col">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={16} className={item.color} />
                        <span className="text-xl font-bold font-mono text-white tracking-tight">
                          {item.value}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400 font-medium">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </MotionReveal>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <MotionReveal delay={0.3} className="w-full max-w-sm sm:max-w-md">
              <TiltCard className="p-3 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden group">
                  <img
                    src={myPhoto}
                    alt={personal.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-transparent opacity-80" />

                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-card border border-white/15">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-bold text-white tracking-tight">
                        {personal.name}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Online
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">
                      Based in {personal.location.split('|')[0]} · Open to Principal & Architectural Engagements
                    </p>
                  </div>
                </div>
              </TiltCard>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
