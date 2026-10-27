import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const TracingBeam = ({ children, className = '' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const y1 = useTransform(smoothProgress, [0, 1], [50, 1200]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, 1150]);

  return (
    <div ref={ref} className={`relative w-full ${className}`}>
      <div className="absolute -left-4 md:-left-8 top-3 bottom-0 w-8 pointer-events-none hidden sm:block">
        <svg
          viewBox="0 0 20 1200"
          width="20"
          height="100%"
          className="w-full h-full block"
          aria-hidden="true"
        >
          <line
            x1="10"
            y1="0"
            x2="10"
            y2="1200"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="2"
          />
          <motion.line
            x1="10"
            y1={y2}
            x2="10"
            y2={y1}
            stroke="#d4ff32"
            strokeWidth="3"
            strokeLinecap="round"
            className="filter drop-shadow-[0_0_8px_#d4ff32]"
          />
          <motion.circle
            cx="10"
            cy={y1}
            r="4"
            fill="#d4ff32"
            className="filter drop-shadow-[0_0_10px_#d4ff32]"
          />
        </svg>
      </div>
      <div className="w-full pl-0 sm:pl-4">
        {children}
      </div>
    </div>
  );
};

export default TracingBeam;
