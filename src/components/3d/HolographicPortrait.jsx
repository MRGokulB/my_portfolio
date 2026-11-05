import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Terminal, Cpu } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export const HolographicPortrait = ({ className = '' }) => {
  const { personal } = portfolioData;
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['9deg', '-9deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-9deg', '9deg']);

  const sheenX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const sheenY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center p-4 md:p-8 perspective-1000 ${className}`}
      style={{ perspective: 1000 }}
    >
      <img
        src={`${import.meta.env.BASE_URL}assets/haikei-blob-mesh.svg`}
        alt=""
        aria-hidden="true"
        className="absolute -top-12 -right-12 w-96 h-96 opacity-70 pointer-events-none -z-10"
      />
      <img
        src={`${import.meta.env.BASE_URL}assets/haikei-scatter-matrix.svg`}
        alt=""
        aria-hidden="true"
        className="absolute -bottom-12 -left-12 w-80 h-80 opacity-40 pointer-events-none -z-10"
      />
      <img
        src={`${import.meta.env.BASE_URL}assets/haikei-contour-lines.svg`}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none -z-10"
      />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full min-h-[460px] lg:min-h-[540px] rounded-3xl overflow-hidden border border-white/15 bg-surface/90 flex flex-col justify-between p-6 md:p-8"
      >
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{ transform: 'translateZ(0px)' }}
        >
          <img
            src={`${import.meta.env.BASE_URL}profile.jpg?v=20261102b`}
            alt="Gangaprasad Boddawar"
            className="w-full h-full object-cover filter grayscale contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
        </div>

        <motion.div
          className="absolute inset-0 z-10 pointer-events-none opacity-20"
          style={{
            background: `radial-gradient(400px circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.8), transparent 80%)`,
          }}
        />

        <div
          className="relative z-20 flex justify-between items-start"
          style={{ transform: 'translateZ(30px)' }}
        >
          <div className="glass-pill px-3.5 py-1.5 text-xs font-medium rounded-full text-primary shadow-sm inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Fig. 01: {personal.title.split('&')[0].trim()}</span>
          </div>

          <div className="px-3 py-1 rounded-full text-[11px] font-semibold bg-surface text-primary border border-white/10 flex items-center gap-1.5 shadow-sm">
            <Cpu size={13} className="text-accent" />
            <span>3D Spatial Depth</span>
          </div>
        </div>

        <div
          className="relative z-20 text-primary max-w-sm"
          style={{ transform: 'translateZ(45px)' }}
        >
          <div className="p-4 rounded-xl bg-surface/90 border border-white/15 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-accent flex items-center gap-1.5">
                <Terminal size={13} />
                <span>Production stack</span>
              </span>
              <span className="text-[10px] text-muted font-medium">60 FPS WebGL</span>
            </div>
            <p className="text-xs md:text-sm font-medium text-secondary leading-relaxed">
              React 19, TypeScript, Three.js, FastAPI, PostgreSQL, Cloud Run
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HolographicPortrait;
