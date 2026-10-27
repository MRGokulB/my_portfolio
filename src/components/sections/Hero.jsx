import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import HeroScene from '../three/HeroScene';
import VelocityMarquee from '../interactive/VelocityMarquee';

const Hero = () => {
  const { personal } = portfolioData;

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-6 sm:pt-12 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-[#d4ff32] mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#d4ff32] animate-pulse shadow-[0_0_8px_#d4ff32]" />
              <span>{personal.name.toUpperCase()} // SYSTEMS ARCHITECT</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-7xl lg:text-[6.8rem] font-extrabold uppercase font-editorial tracking-tighter leading-[0.92] text-white mb-8"
            >
              ENGINEERING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-600">
                RESILIENT
              </span> <br />
              <span className="text-[#d4ff32]">
                INTELLIGENCE.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-zinc-300 max-w-xl leading-relaxed mb-10 font-normal"
            >
              Architecting distributed enterprise backends, PostgreSQL multi-tenant isolation policies, and autonomous generative AI agent swarms.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <a
                href="#projects"
                className="px-8 py-4 rounded-full bg-[#d4ff32] text-black font-extrabold text-xs uppercase tracking-widest font-editorial hover:bg-white hover:scale-105 transition-all shadow-[0_0_30px_rgba(212,255,50,0.35)] flex items-center gap-2 group cursor-pointer"
              >
                <span>Explore Works</span>
                <ArrowDown size={15} className="group-hover:translate-y-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-8 py-4 rounded-full border border-white/20 text-white font-mono text-xs uppercase tracking-widest hover:border-[#d4ff32] hover:text-[#d4ff32] transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>Direct Dispatch</span>
                <ArrowUpRight size={14} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 font-mono text-xs"
            >
              <div>
                <span className="text-zinc-500 block">EXPERIENCE:</span>
                <span className="text-white text-base font-bold">2+ YRS PROD</span>
              </div>
              <div>
                <span className="text-zinc-500 block">AI SYSTEMS:</span>
                <span className="text-[#d4ff32] text-base font-bold">10+ DEPLOYED</span>
              </div>
              <div>
                <span className="text-zinc-500 block">SECURITY:</span>
                <span className="text-emerald-400 text-base font-bold">HIPAA NATIVE</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="w-full relative flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-radial-gradient-glow from-[#d4ff32]/10 via-transparent to-transparent blur-3xl pointer-events-none" />
              
              <div className="w-full aspect-square max-w-[480px] rounded-3xl border border-white/10 bg-[#0c0c12]/60 backdrop-blur-xl relative overflow-hidden shadow-2xl">
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-black/60 backdrop-blur-md text-[10px] font-mono text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4ff32] animate-pulse" />
                  <span>THREE.JS WEBGL RENDERER // 60 FPS</span>
                </div>

                <HeroScene />

                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-3 border-t border-white/10">
                  <span>GYROSCOPIC COORD</span>
                  <span className="text-[#d4ff32]">INTERACTIVE MOUSE TRACK</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <VelocityMarquee text="THREE.JS 3D INTERACTION • GSAP SCROLL TRIGGER • ENTERPRISE AI SAAS • STRICT RLS POLICIES • 12-FACTOR NATIVE" />
    </section>
  );
};

export default Hero;
