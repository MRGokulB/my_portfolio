import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ShieldCheck, Database, Cpu } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const Hero = () => {
  const { personal } = portfolioData;
  const myPhoto = `${import.meta.env.BASE_URL}profile.jpg`;

  return (
    <section className="relative pt-12 sm:pt-20 pb-20 max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-violet-500/10 via-indigo-500/10 to-cyan-500/10 border border-violet-500/30 text-xs font-mono text-violet-300 mb-6 shadow-[0_0_15px_rgba(139,92,246,0.15)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="tracking-wide">FULL STACK SYSTEMS ARCHITECT & AI ENGINEER</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-[4.75rem] font-serif leading-[1.08] text-white tracking-tight mb-8"
          >
            Engineering scalable systems at the intersection of{' '}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-pink-400 bg-clip-text text-transparent">
              architecture
            </span>
            ,{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              security
            </span>
            , and{' '}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
              intelligence
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-10 font-normal"
          >
            I am Gangaprasad Boddawar, a full-stack engineer and systems architect specializing in high-concurrency cloud applications, multi-tenant PostgreSQL databases with Row-Level Security, and enterprise generative AI pipelines.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-16"
          >
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 text-white text-xs font-semibold tracking-tight hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>Selected Works</span>
              <ArrowDown size={14} />
            </a>

            <a
              href="#about"
              className="px-6 py-3.5 rounded-lg border border-indigo-400/30 bg-indigo-950/30 text-indigo-200 text-xs font-medium tracking-tight hover:border-indigo-400/60 hover:bg-indigo-900/40 hover:text-white transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Systems Philosophy</span>
              <ArrowUpRight size={14} className="text-indigo-400" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-indigo-500/15"
          >
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/25 flex flex-col gap-1.5 hover:border-emerald-500/40 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-emerald-400/80 font-mono">01 // SECURITY</span>
                <ShieldCheck size={16} className="text-emerald-400" />
              </div>
              <span className="text-sm font-semibold text-white">Multi-Tenant Isolation</span>
              <span className="text-xs text-slate-400">PostgreSQL RLS policies</span>
            </div>

            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/25 flex flex-col gap-1.5 hover:border-cyan-500/40 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-cyan-400/80 font-mono">02 // SCALE</span>
                <Database size={16} className="text-cyan-400" />
              </div>
              <span className="text-sm font-semibold text-white">High Concurrency</span>
              <span className="text-xs text-slate-400">Node.js, Next.js & WebSockets</span>
            </div>

            <div className="p-4 rounded-xl bg-violet-950/20 border border-violet-500/25 flex flex-col gap-1.5 hover:border-violet-500/40 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-violet-400/80 font-mono">03 // INTELLIGENCE</span>
                <Cpu size={16} className="text-violet-400" />
              </div>
              <span className="text-sm font-semibold text-white">Autonomous Agents</span>
              <span className="text-xs text-slate-400">Vector search & RAG pipelines</span>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full max-w-xs sm:max-w-sm rounded-2xl p-[1px] bg-gradient-to-br from-violet-500/50 via-indigo-500/30 to-cyan-500/50 shadow-2xl shadow-indigo-950/60"
          >
            <div className="bg-[#0c1224] rounded-2xl p-3.5 backdrop-blur-xl">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-slate-900 relative group">
                <img
                  src={myPhoto}
                  alt={personal.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 text-xs font-mono text-slate-200 flex justify-between items-center bg-[#080b14]/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="font-medium text-white">{personal.name}</span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online
                  </span>
                </div>
              </div>

              <div className="pt-3 px-1 flex flex-col gap-1.5 text-xs font-mono text-slate-400">
                <div className="flex justify-between items-center py-1 border-b border-indigo-500/10">
                  <span className="text-indigo-300/70">Location</span>
                  <span className="text-slate-200">Nanded / Remote (US Overlap)</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-indigo-300/70">Discipline</span>
                  <span className="text-violet-300 font-medium">Full Stack & AI Systems</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
