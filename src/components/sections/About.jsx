import React from 'react';
import { ArrowUpRight, Shield, Database, Cpu, CheckCircle } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const About = () => {
  const { personal } = portfolioData;

  const principles = [
    {
      title: 'Multi-Tenant Data Isolation',
      focus: 'PostgreSQL Row-Level Security',
      description:
        'Ensuring zero cross-tenant data leakage by enforcing tenant-scoped policies directly within the database engine layer. Queries are automatically isolated regardless of application-layer complexity.',
      traits: ['Schema & Row Isolation', 'JWT Tenant Claims', 'Audit Trails'],
    },
    {
      title: 'Autonomous AI Orchestration',
      focus: 'Multi-Agent & RAG Systems',
      description:
        'Deploying retrieval-augmented generation (RAG) pipelines, semantic embeddings, and function-calling agents with strict input validation and auditable prompt lineage.',
      traits: ['Vector Search (pgvector)', 'Streaming Inference', 'HIPAA Alignment'],
    },
    {
      title: 'High-Concurrency Concurrency',
      focus: 'Real-time WebSocket & Queues',
      description:
        'Architecting bidirectional state sync with Socket.io and background worker pools to decouple compute-heavy workloads from customer-facing request threads.',
      traits: ['Zero-Downtime Migration', 'AWS S3 Versioning', '12-Factor Native'],
    },
  ];

  return (
    <section id="about" className="py-24 max-w-6xl mx-auto px-6 border-t border-white/[0.08]">
      <div className="mb-16">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
          SYSTEMS DOCTRINE
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight max-w-3xl leading-[1.15]">
          Architectural principles governing production decisions.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {principles.map((item, idx) => (
          <div
            key={idx}
            className="p-8 rounded-xl bg-[#121316] border border-white/[0.08] flex flex-col justify-between hover:border-white/20 transition-colors"
          >
            <div>
              <span className="text-xs font-mono text-zinc-500 block mb-4">
                0{idx + 1} // {item.focus}
              </span>
              <h3 className="text-xl font-medium text-white mb-3 tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                {item.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.06] space-y-1.5">
              {item.traits.map((trait) => (
                <div key={trait} className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                  <span className="w-1 h-1 rounded-full bg-zinc-500" />
                  <span>{trait}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 sm:p-10 rounded-xl bg-[#121316] border border-white/[0.08] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-1">
            EXECUTIVE CREDENTIALS
          </span>
          <h4 className="text-xl font-medium text-white tracking-tight">
            {personal.name} — Full Stack Architect
          </h4>
          <p className="text-xs text-zinc-400 max-w-xl mt-1 leading-relaxed">
            Graduate of M.E. Society’s IMCC (MCA, CGPA 7.98) and S.S.B.E’s ITM (BCA, CGPA 9.51 Distinction). Experienced in commercial AI SaaS delivery and scalable system design.
          </p>
        </div>

        <a
          href="#contact"
          className="px-5 py-2.5 rounded-md border border-white/20 text-xs font-medium text-white hover:bg-white hover:text-black transition-all shrink-0 flex items-center gap-1.5"
        >
          <span>Initiate Inquiry</span>
          <ArrowUpRight size={13} />
        </a>
      </div>
    </section>
  );
};

export default About;
