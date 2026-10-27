import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-50 pointer-events-none bg-white/[0.05]">
      <motion.div
        className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-emerald-400 origin-left shadow-[0_0_12px_rgba(99,102,241,0.6)]"
        style={{ scaleX }}
      />
    </div>
  );
};

export default ScrollProgress;
