import React from 'react';
import { ArrowUpRight, Shield, Database, Cpu } from 'lucide-react';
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
      icon: Shield,
      palette: {
        border: 'border-emerald-500/25 hover:border-emerald-400/60',
        bg: 'bg-gradient-to-b from-emerald-950/20 via-[#0e1428] to-[#080b14]',
        badge: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
        iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
        dot: 'bg-emerald-400',
      },
    },
    {
      title: 'Autonomous AI Orchestration',
      focus: 'Multi-Agent & RAG Systems',
      description:
        'Deploying retrieval-augmented generation (RAG) pipelines, semantic embeddings, and function-calling agents with strict input validation and auditable prompt lineage.',
      traits: ['Vector Search (pgvector)', 'Streaming Inference', 'HIPAA Alignment'],
      icon: Cpu,
      palette: {
        border: 'border-violet-500/25 hover:border-violet-400/60',
        bg: 'bg-gradient-to-b from-violet-950/20 via-[#0e1428] to-[#080b14]',
        badge: 'bg-violet-500/15 border-violet-500/30 text-violet-300',
        iconBg: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
        dot: 'bg-violet-400',
      },
    },
    {
      title: 'High-Concurrency Concurrency',
      focus: 'Real-time WebSocket & Queues',
      description:
        'Architecting bidirectional state sync with Socket.io and background worker pools to decouple compute-heavy workloads from customer-facing request threads.',
      traits: ['Zero-Downtime Migration', 'AWS S3 Versioning', '12-Factor Native'],
      icon: Database,
      palette: {
        border: 'border-cyan-500/25 hover:border-cyan-400/60',
        bg: 'bg-gradient-to-b from-cyan-950/20 via-[#0e1428] to-[#080b14]',
        badge: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
        iconBg: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
        dot: 'bg-cyan-400',
      },
    },
  ];

  return (
    <section id="about" className="py-24 max-w-6xl mx-auto px-6 border-t border-indigo-500/15">
      <div className="mb-16">
        <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-2 font-medium">
          SYSTEMS DOCTRINE
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight max-w-3xl leading-[1.15]">
          Architectural principles governing{' '}
          <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
            production decisions
          </span>
          .
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {principles.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`p-8 rounded-2xl ${item.palette.bg} border ${item.palette.border} flex flex-col justify-between transition-all duration-300 shadow-lg`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${item.palette.badge}`}
                  >
                    0{idx + 1} // {item.focus}
                  </span>
                  <div className={`p-2 rounded-lg border ${item.palette.iconBg}`}>
                    <Icon size={18} />
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-2">
                {item.traits.map((trait) => (
                  <div key={trait} className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                    <span className={`w-1.5 h-1.5 rounded-full ${item.palette.dot}`} />
                    <span>{trait}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-[#0e1428] to-violet-950/40 border border-indigo-500/25 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-xl backdrop-blur-xl">
        <div>
          <span className="text-xs font-mono text-violet-400 uppercase tracking-widest block mb-1 font-medium">
            EXECUTIVE CREDENTIALS
          </span>
          <h4 className="text-xl font-semibold text-white tracking-tight flex items-center gap-2">
            <span>{personal.name}</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30 font-normal">
              Systems Architect
            </span>
          </h4>
          <p className="text-xs text-slate-300 max-w-xl mt-1.5 leading-relaxed">
            Graduate of M.E. Society’s IMCC (MCA, CGPA 7.98) and S.S.B.E’s ITM (BCA, CGPA 9.51 Distinction). Experienced in commercial AI SaaS delivery and scalable system design.
          </p>
        </div>

        <a
          href="#contact"
          className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-xs font-medium text-white transition-all shrink-0 flex items-center gap-1.5 shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/40"
        >
          <span>Initiate Inquiry</span>
          <ArrowUpRight size={13} />
        </a>
      </div>
    </section>
  );
};

export default About;
