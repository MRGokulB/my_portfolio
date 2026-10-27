import React from 'react';

const VelocityMarquee = ({ text = "THREE.JS 3D INTERACTION • GSAP SCROLL TRIGGER • ENTERPRISE AI SAAS • STRICT RLS POLICIES • 12-FACTOR NATIVE", reverse = false }) => {
  return (
    <div className="w-full overflow-hidden whitespace-nowrap py-4 border-y border-white/10 bg-[#07070a]/90 backdrop-blur-md select-none pointer-events-none">
      <div className={`inline-flex gap-8 ${reverse ? 'animate-marquee-right' : 'animate-marquee-left'}`}>
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight font-editorial text-white/90 flex items-center gap-6"
          >
            <span>{text}</span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#d4ff32] shrink-0 shadow-[0_0_8px_#d4ff32]" />
          </span>
        ))}
      </div>
    </div>
  );
};

export default VelocityMarquee;
