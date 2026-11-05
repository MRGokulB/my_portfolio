import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Compass, Eye, User, Box, Move } from 'lucide-react';
import { ArchitecturalCanvas } from './ArchitecturalCanvas';
import { HolographicPortrait } from './HolographicPortrait';
import { Magnetic } from '../ui/Magnetic';

export const Interactive3DShowcase = () => {
  const [activeView, setActiveView] = useState('sculpture');
  const [sculptureMode, setSculptureMode] = useState('chrome');

  const views = [
    { id: 'sculpture', label: '3D Spatial Sculpture', icon: Box },
    { id: 'portrait', label: 'Holographic Portrait', icon: User },
  ];

  const modes = [
    { id: 'chrome', label: 'Liquid Chrome' },
    { id: 'wireframe', label: 'Cybernetic CAD' },
    { id: 'core', label: 'Obsidian Core' },
  ];

  return (
    <div className="relative w-full h-full min-h-[520px] lg:min-h-full bg-surface/80 flex flex-col justify-between overflow-hidden">
      <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/90 border border-black/10 shadow-sm">
          {views.map((v) => {
            const Icon = v.icon;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setActiveView(v.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 ${
                  activeView === v.id
                    ? 'bg-accent text-white shadow-sm'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                <Icon size={13} />
                <span>{v.label}</span>
              </button>
            );
          })}
        </div>

        {activeView === 'sculpture' && (
          <div className="hidden sm:flex items-center gap-1 text-[11px] font-semibold text-muted bg-white/80 px-2.5 py-1 rounded-full border border-black/10">
            <Move size={12} className="text-accent" />
            <span>Drag to rotate</span>
          </div>
        )}
      </div>

      <div className="relative w-full h-full flex-1 flex items-center justify-center min-h-[440px] z-10 pt-12 pb-16">
        <AnimatePresence mode="wait">
          {activeView === 'sculpture' ? (
            <motion.div
              key="sculpture"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative w-full h-full min-h-[420px] flex items-center justify-center"
            >
              <ArchitecturalCanvas
                mode={sculptureMode}
                className="w-full h-full min-h-[420px]"
              />
            </motion.div>
          ) : (
            <motion.div
              key="portrait"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative w-full h-full min-h-[440px] flex items-center justify-center"
            >
              <HolographicPortrait className="w-full h-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {activeView === 'sculpture' && (
        <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/90 border border-black/10 shadow-sm">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSculptureMode(m.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 ${
                  sculptureMode === m.id
                    ? 'bg-primary text-white'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-black/10 text-[11px] font-medium text-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>WebGL 60 FPS</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Interactive3DShowcase;
