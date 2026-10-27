import React, { useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

const SpatialBackground = () => {
  const mouseX = useSpring(0, { damping: 30, stiffness: 150 });
  const mouseY = useSpring(0, { damping: 30, stiffness: 150 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#07080d]" />
      
      <div className="absolute inset-0 grid-pattern opacity-40" />

      <div className="absolute inset-0 spatial-mesh-bg opacity-70" />

      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(6, 182, 212, 0.06) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 left-1/4 w-[28rem] h-[28rem] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />
    </div>
  );
};

export default SpatialBackground;
