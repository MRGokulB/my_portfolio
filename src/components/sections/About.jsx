import React from 'react';
import { Shield, Cpu, Database, Terminal } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import TiltCard from '../motion/TiltCard';
import { MotionReveal, StaggerContainer, StaggerItem } from '../motion/MotionReveal';

const About = () => {
  const { personal } = portfolioData;

  const pillars = [
    {
      icon: Database,
      title: 'Data Isolation & RLS',
      description: 'Strict multi-tenancy enforcement at the schema and row level. Zero data leakage across customer boundaries.',
      color: 'from-cyan-500/20 to-blue-500/20',
      border: 'border-cyan-500/30',
      iconColor: 'text-cyan-400',
    },
    {
      icon: Cpu,
      title: 'Autonomous AI Orchestration',
      description: 'Engineering RAG pipelines, function-calling agents, and real-time streaming architectures using modern foundational models.',
      color: 'from-indigo-500/20 to-purple-500/20',
      border: 'border-indigo-500/30',
      iconColor: 'text-indigo-400',
    },
    {
      icon: Shield,
      title: 'Zero-Trust Security & Compliance',
      description: 'End-to-end token validation, CSRF mitigations, encrypted payloads, and HIPAA/GDPR alignment from line one.',
      color: 'from-emerald-500/20 to-teal-500/20',
      border: 'border-emerald-500/30',
      iconColor: 'text-emerald-400',
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <MotionReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-cyan-300 mb-3 border border-cyan-500/30">
              <Terminal size={14} />
              <span className="font-mono uppercase tracking-wider">ENGINEERING DOCTRINE & PHILOSOPHY</span>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Systems Architecture & <br />
              <span className="gradient-text-accent">Production Philosophy</span>
            </h2>
          </MotionReveal>
          <MotionReveal delay={0.2}>
            <p className="text-base text-slate-300 mt-4 max-w-2xl mx-auto leading-relaxed">
              Software engineering is the discipline of managing complexity. Every interface, database index, and API contract is engineered for deterministic reliability.
            </p>
          </MotionReveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={index}>
                <TiltCard className={`p-6 sm:p-8 h-full border ${pillar.border} flex flex-col justify-between`}>
                  <div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} border border-white/10 flex items-center justify-center mb-6`}>
                      <Icon size={24} className={pillar.iconColor} />
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>PRINCIPLE 0{index + 1}</span>
                    <span className="text-cyan-400">ACTIVE</span>
                  </div>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <MotionReveal delay={0.3}>
          <div className="p-8 sm:p-12 rounded-2xl glass-card border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-2">
                EXECUTIVE SUMMARY
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
                Gangaprasad Boddawar
              </h3>
              <p className="text-base text-slate-300 leading-relaxed mb-6">
                Full Stack Developer with a proven record in shipping enterprise AI SaaS solutions, real-time collaboration engines, and customer-facing digital applications. Experienced in architecting end-to-end architectures from scalable relational data schemas to reactive, spatial user interfaces.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-300">
                <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                  Location: {personal.location}
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                  Education: MCA & BCA (Distinction)
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                  Status: Available for immediate hire
                </span>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};

export default About;
