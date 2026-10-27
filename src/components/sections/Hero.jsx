import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Terminal, Shield, ArrowDown, Disc } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import VelocityMarquee from '../interactive/VelocityMarquee';

const Hero = () => {
  const { personal } = portfolioData;
  const myPhoto = `${import.meta.env.BASE_URL}profile.jpg`;

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between pt-8 sm:pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full mb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#d4ff32] mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#d4ff32] animate-pulse" />
              <span>GANGAPRASAD BODDAWAR / ARCHITECTURAL PORTFOLIO</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl sm:text-7xl lg:text-[7.5rem] font-extrabold uppercase font-editorial tracking-tighter leading-[0.9] text-white mb-8"
            >
              SYSTEMS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-zinc-600">
                ARCHITECT
              </span> <br />
              <span className="text-[#d4ff32]">
                & AI BUILDER
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed mb-10 font-normal"
            >
              Building resilient, distributed enterprise backends, generative AI multi-agent pipelines, and high-precision spatial web interfaces.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-5"
            >
              <a
                href="#projects"
                className="px-8 py-4 rounded-full bg-[#d4ff32] text-black font-extrabold text-sm uppercase tracking-wider font-editorial hover:bg-white hover:scale-105 transition-all shadow-[0_0_25px_rgba(212,255,50,0.4)] flex items-center gap-2 group"
              >
                <span>View Selected Works</span>
                <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-8 py-4 rounded-full border border-white/20 text-white font-mono text-xs uppercase tracking-widest hover:border-[#d4ff32] hover:text-[#d4ff32] transition-colors flex items-center gap-2"
              >
                <span>Direct Transmission</span>
                <ArrowUpRight size={14} />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-80 shrink-0"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 editorial-card p-3 shadow-2xl">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-zinc-900">
                <img
                  src={myPhoto}
                  alt={personal.name}
                  className="w-full h-full object-cover object-top filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#d4ff32]">
                  [ STATION : IN ]
                </div>
              </div>

              <div className="p-4 pt-4 flex flex-col gap-2 font-mono text-xs text-zinc-400">
                <div className="flex justify-between items-center">
                  <span>LOCATION:</span>
                  <span className="text-zinc-200">NANDED / REMOTE</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>ENGINEERING:</span>
                  <span className="text-[#d4ff32] font-semibold">2+ YRS PROD</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>DEPLOYMENTS:</span>
                  <span className="text-zinc-200">10+ ENTERPRISE</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <VelocityMarquee text="FULL STACK ARCHITECT • ENTERPRISE AI SAAS • DISTRIBUTED SYSTEMS • POSTGRESQL & RLS • HIGH THROUGHPUT" />
    </section>
  );
};

export default Hero;
