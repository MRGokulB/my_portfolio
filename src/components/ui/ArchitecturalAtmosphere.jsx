import React, { useEffect, useState } from 'react';

export const ArchitecturalAtmosphere = () => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-background">
      <div className="absolute inset-0 architectural-grid opacity-70" />

      <img
        src={`${import.meta.env.BASE_URL}assets/haikei-aurora-glow.svg`}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-screen"
      />

      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 200, 42, 0.05), transparent 75%)`,
        }}
      />
    </div>
  );
};

export default ArchitecturalAtmosphere;
