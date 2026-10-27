import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const About = () => {
  const { personal } = portfolioData;

  const tenets = [
    {
      code: '01',
      title: 'MULTI-TENANT ISOLATION',
      body: 'Zero cross-tenant leakage. Strict PostgreSQL Row-Level Security (RLS) enforcement at the engine layer ensures ironclad compliance across enterprise cohorts.',
    },
    {
      code: '02',
      title: 'AUTONOMOUS AI SAAS PIPELINES',
      body: 'Production RAG, function-calling agent swarms, and streaming LLM integrations designed for low-latency inference and auditable traceability.',
    },
    {
      code: '03',
      title: 'ZERO-COMPROMISE PERFORMANCE',
      body: 'Optimizing payload budgets, indexing relational models, leveraging edge networks, and engineering fluid, accessible frontends that never drop a frame.',
    },
  ];

  return (
    <section id="about" className="py-28 px-6 sm:px-10 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 pb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#d4ff32] mb-3">
            <span>[ 03 / DOCTRINE ]</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase font-editorial tracking-tight text-white">
            SYSTEMS <span className="text-[#d4ff32]">PHILOSOPHY</span>
          </h2>
        </div>
        <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
          DISCIPLINE OVER INTUITION · RESILIENCE OVER CLEVERNESS
        </div>
      </div>

      <div className="mb-20">
        <h3 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-editorial uppercase tracking-tight text-zinc-200 leading-[1.1] max-w-5xl">
          “THE BEST ARCHITECTURE IS THE ONE THAT <span className="text-[#d4ff32]">NEVER AWAKENS THE ON-CALL ENGINEER</span> AT 3 AM.”
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {tenets.map((tenet) => (
          <div
            key={tenet.code}
            className="p-8 rounded-2xl border border-white/10 editorial-card flex flex-col justify-between group hover:border-[#d4ff32]/50 transition-colors"
          >
            <div>
              <span className="text-xs font-mono text-[#d4ff32] uppercase tracking-widest block mb-6">
                TENET // {tenet.code}
              </span>
              <h4 className="text-xl font-bold font-editorial uppercase tracking-tight text-white mb-4">
                {tenet.title}
              </h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {tenet.body}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>STATUS: MANDATORY</span>
              <span className="text-[#d4ff32]">ENFORCED</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-10 rounded-2xl border border-white/10 editorial-card flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        <div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2">
            PROFILE SUMMARY
          </span>
          <h4 className="text-2xl font-bold font-editorial uppercase text-white mb-2">
            {personal.name}
          </h4>
          <p className="text-sm text-zinc-300 max-w-2xl leading-relaxed">
            Full-stack engineer with hands-on mastery in React, Next.js, Node.js, Express, PostgreSQL, Supabase, and Generative AI SDKs. Proven delivery across enterprise client portals, AI platforms, and compliance systems.
          </p>
        </div>

        <a
          href="#contact"
          className="px-6 py-3 rounded-full bg-white text-black font-editorial font-bold text-xs uppercase tracking-widest hover:bg-[#d4ff32] transition-colors shrink-0 flex items-center gap-2"
        >
          <span>Initiate Consultation</span>
          <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
};

export default About;
