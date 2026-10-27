import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ShieldCheck, Database, Cpu, Activity, ArrowUpRight, Play, CheckCircle } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';

const BentoShowcase = () => {
  const [activeQuery, setActiveQuery] = useState('rls');
  const [queryOutput, setQueryOutput] = useState({
    status: '200 OK',
    latency: '14ms',
    tenant: 'org_acme_corp',
    isolation: 'ROW_LEVEL_SECURITY_ENFORCED',
    records: 42,
  });

  const runSimulation = (type) => {
    setActiveQuery(type);
    if (type === 'rls') {
      setQueryOutput({
        status: '200 OK',
        latency: '12ms',
        tenant: 'org_enclavia_clinical',
        isolation: 'ROW_LEVEL_SECURITY_ENFORCED',
        records: 128,
      });
    } else if (type === 'rag') {
      setQueryOutput({
        status: '200 OK',
        latency: '48ms',
        tenant: 'vector_search_hybrid',
        isolation: 'EMBEDDING_COSINE_0.94',
        records: 5,
      });
    } else {
      setQueryOutput({
        status: '200 OK',
        latency: '19ms',
        tenant: 'compliance_audit_log',
        isolation: 'HIPAA_IMMUTABLE_CHAIN',
        records: 840,
      });
    }
  };

  return (
    <section className="py-24 px-6 sm:px-10 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 pb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#d4ff32] mb-3">
            <span>[ 02 / ARCHITECTURAL BENTO ]</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase font-editorial tracking-tight text-white">
            SYSTEMS <span className="text-[#d4ff32]">ANATOMY</span>
          </h2>
        </div>
        <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
          INTERACTIVE PROOF OF ENGINEERING DEPTH
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8">
          <SpotlightCard className="p-8 sm:p-10 flex flex-col justify-between h-full min-h-[440px]">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#d4ff32]/10 border border-[#d4ff32]/30 text-[#d4ff32]">
                    <Cpu size={22} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-editorial uppercase text-white tracking-tight">
                      Enclavia.ai — Enterprise AI Core
                    </h3>
                    <span className="text-xs font-mono text-zinc-400">
                      Medical Compliance & Agentic Orchestration Engine
                    </span>
                  </div>
                </div>
                <a
                  href="https://Enclavia.ai"
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 text-xs font-mono text-[#d4ff32] hover:bg-[#d4ff32] hover:text-black transition-all"
                >
                  <span>Live Platform</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed mb-8 max-w-2xl">
                Engineered from the ground up for strict HIPAA-compliant healthcare data intelligence. Combines Supabase PostgreSQL row-level isolation policies with high-throughput LLM agent swarms.
              </p>

              <div className="rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs mb-6">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-zinc-400 text-[11px]">
                  <span className="flex items-center gap-2">
                    <Terminal size={14} className="text-[#d4ff32]" />
                    <span>INTERACTIVE ENGINE TERMINAL</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => runSimulation('rls')}
                      className={`px-2.5 py-1 rounded text-[10px] transition-colors ${
                        activeQuery === 'rls' ? 'bg-[#d4ff32] text-black font-bold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      RLS Isolation
                    </button>
                    <button
                      type="button"
                      onClick={() => runSimulation('rag')}
                      className={`px-2.5 py-1 rounded text-[10px] transition-colors ${
                        activeQuery === 'rag' ? 'bg-[#d4ff32] text-black font-bold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      RAG Search
                    </button>
                    <button
                      type="button"
                      onClick={() => runSimulation('audit')}
                      className={`px-2.5 py-1 rounded text-[10px] transition-colors ${
                        activeQuery === 'audit' ? 'bg-[#d4ff32] text-black font-bold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Audit Trail
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[11px]">
                  <div>
                    <span className="text-zinc-500 block">STATUS:</span>
                    <span className="text-emerald-400 font-bold">{queryOutput.status}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">LATENCY:</span>
                    <span className="text-cyan-400">{queryOutput.latency}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">SCOPE:</span>
                    <span className="text-zinc-200 truncate block">{queryOutput.tenant}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">POLICY:</span>
                    <span className="text-[#d4ff32] truncate block">{queryOutput.isolation}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10 text-xs font-mono text-zinc-400">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Next.js 15</span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">PostgreSQL</span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Supabase RLS</span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Vector RAG</span>
            </div>
          </SpotlightCard>
        </div>

        <div className="md:col-span-4 flex flex-col gap-6">
          <SpotlightCard className="p-8 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="text-xl font-bold font-editorial uppercase text-white tracking-tight">
                  Security Posture
                </h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                Zero-Trust architecture with automated JWT revocation, CSRF token rotators, and end-to-end cryptographic payload signing.
              </p>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between p-2 rounded-lg bg-black/40 border border-white/5">
                  <span className="text-zinc-400">MULTI-TENANCY:</span>
                  <span className="text-emerald-400">ISOLATED</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-black/40 border border-white/5">
                  <span className="text-zinc-400">RBAC ROLES:</span>
                  <span className="text-[#d4ff32]">6+ ENFORCED</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-black/40 border border-white/5">
                  <span className="text-zinc-400">AVAILABILITY:</span>
                  <span className="text-cyan-400">99.9% UPTIME</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>STANDARDS COMPLIANCE</span>
              <span className="text-[#d4ff32]">VERIFIED</span>
            </div>
          </SpotlightCard>
        </div>

        <div className="md:col-span-6">
          <SpotlightCard className="p-8 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400">
                    <Activity size={20} />
                  </div>
                  <h4 className="text-xl font-bold font-editorial uppercase text-white tracking-tight">
                    Mane Mess — Logistics Core
                  </h4>
                </div>
                <a
                  href="https://manemess.in"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-[#d4ff32] hover:underline"
                >
                  manemess.in
                </a>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                Digital transformation engine for high-volume daily meal distribution. Features QR-code contactless attendance verification and real-time order tracking.
              </p>

              <div className="grid grid-cols-3 gap-3 text-center font-mono">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-lg font-bold text-white block">100%</span>
                  <span className="text-[10px] text-zinc-500">ACCURACY</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-lg font-bold text-[#d4ff32] block">QR</span>
                  <span className="text-[10px] text-zinc-500">SCANNER</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-lg font-bold text-cyan-400 block">i18n</span>
                  <span className="text-[10px] text-zinc-500">LOCALIZED</span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        <div className="md:col-span-6">
          <SpotlightCard className="p-8 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                  <Database size={20} />
                </div>
                <h4 className="text-xl font-bold font-editorial uppercase text-white tracking-tight">
                  High-Throughput Relational Systems
                </h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                Specialized in relational schema modeling, database indexing strategies, WebSocket pub/sub streams, and AWS S3 multi-version asset coordination.
              </p>

              <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
                <span className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">WebSockets (Socket.io)</span>
                <span className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">Prisma ORM</span>
                <span className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">AWS S3 Versioning</span>
                <span className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">Redis Cache Tier</span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default BentoShowcase;
