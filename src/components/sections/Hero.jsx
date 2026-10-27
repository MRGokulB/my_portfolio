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
            className="flex items-center gap-2.5 text-xs font-mono text-zinc-400 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>FULL STACK SYSTEMS ARCHITECT & AI ENGINEER</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-[4.75rem] font-serif leading-[1.08] text-white tracking-tight mb-8"
          >
            Engineering scalable systems at the intersection of architecture, security, and intelligence.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed mb-10 font-normal"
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
              className="px-6 py-3 rounded-md bg-white text-black text-xs font-medium tracking-tight hover:bg-zinc-200 transition-colors flex items-center gap-2"
            >
              <span>Selected Works</span>
              <ArrowDown size={14} />
            </a>

            <a
              href="#about"
              className="px-6 py-3 rounded-md border border-white/20 text-white text-xs font-medium tracking-tight hover:border-white/50 hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              <span>Systems Philosophy</span>
              <ArrowUpRight size={14} className="text-zinc-400" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/[0.08]"
          >
            <div className="flex flex-col gap-1">
              <span className="text-xs text-zinc-500 font-mono">CORE TENET</span>
              <span className="text-sm font-medium text-white">Multi-Tenant Isolation</span>
              <span className="text-xs text-zinc-400">PostgreSQL RLS policies</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-zinc-500 font-mono">INFRASTRUCTURE</span>
              <span className="text-sm font-medium text-white">High Concurrency</span>
              <span className="text-xs text-zinc-400">Node.js, Next.js & WebSockets</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-zinc-500 font-mono">APPLIED AI</span>
              <span className="text-sm font-medium text-white">Autonomous Agents</span>
              <span className="text-xs text-zinc-400">Vector search & RAG pipelines</span>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full max-w-xs sm:max-w-sm rounded-xl overflow-hidden border border-white/10 bg-[#141518] p-3 shadow-2xl"
          >
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-zinc-900 relative">
              <img
                src={myPhoto}
                alt={personal.name}
                className="w-full h-full object-cover object-top filter grayscale contrast-115 hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-xs font-mono text-zinc-300 flex justify-between items-center">
                <span>{personal.name}</span>
                <span className="text-emerald-400">Online</span>
              </div>
            </div>

            <div className="pt-3 px-1 flex flex-col gap-1.5 text-xs font-mono text-zinc-400">
              <div className="flex justify-between items-center">
                <span>Location</span>
                <span className="text-zinc-200">Nanded / Remote</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Focus</span>
                <span className="text-zinc-200">Full Stack & AI</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
