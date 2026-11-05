import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Layers, Wand2, Compass, Move, Zap, Check, Eye } from 'lucide-react';
import { Magnetic } from '../ui/Magnetic';
import { SpotlightCard } from '../ui/SpotlightCard';
import { HaikeiContours } from '../ui/HaikeiBackground';

export const DesignSystemShowcase = () => {
  const [activeTab, setActiveTab] = useState('palette');
  const [copiedToken, setCopiedToken] = useState(null);

  const palettes = [
    {
      role: '60% Canvas Base',
      name: 'Warm Ivory Paper',
      token: '--bg-primary',
      value: '#faf8f5',
      contrast: 'Base ground',
      description: 'Warm editorial canvas that eliminates eye strain and establishes atmospheric lighting.',
      bgClass: 'bg-[#faf8f5]',
      borderClass: 'border-black/10',
      textClass: 'text-primary',
    },
    {
      role: '30% Structural Secondary',
      name: 'Platinum Slate',
      token: '--text-secondary',
      value: '#4b515d',
      contrast: '4.8:1 WCAG AA',
      description: 'Grounds containers, editorial grids, and secondary technical hierarchy with disciplined clarity.',
      bgClass: 'bg-[#4b515d]',
      borderClass: 'border-transparent',
      textClass: 'text-white',
    },
    {
      role: '10% Unexpected Accent',
      name: 'Electric Vermilion',
      token: '--accent',
      value: '#dc2626',
      contrast: '5.1:1 WCAG AA',
      description: 'The single high-voltage trigger that electrifies compositions and pulls focus to primary actions.',
      bgClass: 'bg-[#dc2626]',
      borderClass: 'border-transparent',
      textClass: 'text-white',
    },
  ];

  const tools = [
    {
      name: 'Motion Primitives',
      category: 'Kinetic Physics',
      description: 'Spring physics (stiffness 150, damping 15), magnetic cursor pull, and continuous layout morphing.',
      icon: Move,
      badge: 'Framer Motion 12',
    },
    {
      name: 'Haikei Engine',
      category: 'Mathematical SVG',
      description: 'Dynamic topological contour meshes, generative Bézier curves, and precision coordinate matrices.',
      icon: Wand2,
      badge: 'Zero Network Cost',
    },
    {
      name: 'Realtime Colors',
      category: 'Token Calibration',
      description: 'Strict 60-30-10 palette architecture, real-time contrast validation, and pure CSS token variables.',
      icon: Compass,
      badge: 'WCAG AA Compliant',
    },
    {
      name: 'Component Craft',
      category: 'Micro-Interactions',
      description: 'Tactile radial spotlight illumination, frosted glass capsules, and layered z-index depth.',
      icon: Layers,
      badge: '60 FPS GPU Pipeline',
    },
  ];

  const copyToClipboard = (token, val) => {
    navigator.clipboard?.writeText(val);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  return (
    <section id="design-system" className="w-full bg-background border-b border-black/10 relative overflow-hidden">
      <HaikeiContours className="opacity-[0.03] text-primary" />

      <div className="p-8 md:p-14 lg:p-16 border-b border-black/10 bg-white relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-6 h-0.5 bg-accent" />
          <span className="text-xs font-semibold text-accent">
            Design engineering & aesthetic architecture
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7">
            <h2 className="font-serif font-black text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase text-primary">
              UI/UX <span className="text-accent italic font-normal">Craft.</span>
            </h2>
          </div>
          <div className="md:col-span-5 text-base md:text-lg font-medium text-secondary leading-relaxed">
            A production implementation of the Unexpected Accent rule, Motion Primitives physics, and Haikei mathematical SVG geometry.
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-black/5">
          <button
            type="button"
            onClick={() => setActiveTab('palette')}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 ${
              activeTab === 'palette'
                ? 'bg-accent text-white shadow-sm'
                : 'bg-surface text-secondary hover:text-primary hover:bg-black/5'
            }`}
          >
            60-30-10 Palette Matrix
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tools')}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 ${
              activeTab === 'tools'
                ? 'bg-accent text-white shadow-sm'
                : 'bg-surface text-secondary hover:text-primary hover:bg-black/5'
            }`}
          >
            4 Essential Design Tools
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('playground')}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 ${
              activeTab === 'playground'
                ? 'bg-accent text-white shadow-sm'
                : 'bg-surface text-secondary hover:text-primary hover:bg-black/5'
            }`}
          >
            Physics Playground
          </button>
        </div>
      </div>

      <div className="p-8 md:p-14 lg:p-16 relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'palette' && (
            <motion.div
              key="palette"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {palettes.map((p, idx) => (
                <SpotlightCard
                  key={idx}
                  className="p-8 rounded-2xl bg-white border border-black/10 flex flex-col justify-between min-h-[320px] shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-semibold text-secondary">{p.role}</span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface border border-black/10 text-muted">
                        {p.contrast}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-xl ${p.bgClass} ${p.borderClass} border shadow-inner flex items-center justify-center shrink-0`}>
                        <Sparkles size={20} className={p.textClass === 'text-white' ? 'text-white' : 'text-primary'} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-primary">{p.name}</h3>
                        <p className="text-xs font-mono text-muted">{p.value}</p>
                      </div>
                    </div>

                    <p className="text-sm text-secondary leading-relaxed mb-6">
                      {p.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                    <span className="text-xs font-mono text-muted">{p.token}</span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(p.token, p.value)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent transition-colors"
                    >
                      {copiedToken === p.token ? (
                        <>
                          <Check size={14} className="text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <span>Copy token</span>
                      )}
                    </button>
                  </div>
                </SpotlightCard>
              ))}
            </motion.div>
          )}

          {activeTab === 'tools' && (
            <motion.div
              key="tools"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {tools.map((t, idx) => {
                const IconComponent = t.icon;
                return (
                  <SpotlightCard
                    key={idx}
                    className="p-8 rounded-2xl bg-white border border-black/10 flex flex-col justify-between min-h-[300px] shadow-sm"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-surface border border-black/10 flex items-center justify-center text-accent mb-6 shadow-sm">
                        <IconComponent size={22} strokeWidth={2} />
                      </div>
                      <span className="text-xs font-medium text-accent block mb-1">{t.category}</span>
                      <h3 className="text-xl font-bold text-primary mb-3">{t.name}</h3>
                      <p className="text-sm text-secondary leading-relaxed">
                        {t.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-black/5">
                      <span className="text-xs font-medium text-muted">{t.badge}</span>
                    </div>
                  </SpotlightCard>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'playground' && (
            <motion.div
              key="playground"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-6 p-8 md:p-10 rounded-2xl bg-white border border-black/10 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-accent block mb-2">Magnetic Attraction Physics</span>
                  <h3 className="text-2xl font-bold text-primary mb-3">Cursor Magnetism</h3>
                  <p className="text-sm text-secondary leading-relaxed mb-8">
                    Hover over these interactive targets. Each button dynamically computes cursor trajectory with calibrated spring stiffness and mass.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 py-4">
                    <Magnetic strength={0.4}>
                      <button
                        type="button"
                        className="accent-pill px-6 py-3.5 text-sm font-semibold inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-accent active:scale-95"
                      >
                        <Zap size={16} />
                        <span>Magnetic Primary</span>
                      </button>
                    </Magnetic>

                    <Magnetic strength={0.45}>
                      <button
                        type="button"
                        className="px-6 py-3.5 text-sm font-semibold rounded-full bg-surface border border-black/10 text-primary hover:bg-black hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95"
                      >
                        <span>Magnetic Secondary</span>
                      </button>
                    </Magnetic>

                    <Magnetic strength={0.6}>
                      <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center cursor-pointer shadow-accent">
                        <Sparkles size={18} />
                      </div>
                    </Magnetic>
                  </div>
                </div>

                <div className="pt-6 border-t border-black/5 flex justify-between items-center text-xs text-muted">
                  <span>Spring Mass: 0.1</span>
                  <span>Stiffness: 150</span>
                  <span>Damping: 15</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <SpotlightCard className="p-8 md:p-10 rounded-2xl bg-white border border-black/10 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-accent block mb-2">Radial Spotlight Shader</span>
                    <h3 className="text-2xl font-bold text-primary mb-3">Live Spotlight Inspection</h3>
                    <p className="text-sm text-secondary leading-relaxed mb-6">
                      Move your mouse across this card. A hardware-accelerated radial spotlight dynamically computes coordinates relative to card bounds, revealing subtle depth without jarring scale shifts.
                    </p>

                    <div className="p-6 rounded-xl bg-surface border border-black/5 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-secondary font-medium">Spotlight Radius</span>
                        <span className="text-primary font-bold">500px</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-secondary font-medium">Render Surface</span>
                        <span className="text-primary font-bold">CSS Radial Gradient</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-secondary font-medium">Reflex & Latency</span>
                        <span className="text-emerald-700 font-bold">Sub-millisecond</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-black/5 flex items-center gap-2 text-xs text-secondary">
                    <Eye size={15} className="text-accent" />
                    <span>Tactile physical feedback grounded in motion design invariants</span>
                  </div>
                </SpotlightCard>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DesignSystemShowcase;
