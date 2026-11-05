import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Layers, Wand2, Compass, Move, Zap, Check, Eye, Film } from 'lucide-react';
import { Magnetic } from '../ui/Magnetic';
import { SpotlightCard } from '../ui/SpotlightCard';
import { HaikeiContours } from '../ui/HaikeiBackground';

export const DesignSystemShowcase = () => {
  const [activeTab, setActiveTab] = useState('palette');
  const [copiedToken, setCopiedToken] = useState(null);
  const [selectedModel, setSelectedModel] = useState('katana');
  const [selectedMotion, setSelectedMotion] = useState('orbit');
  const [aspectRatio, setAspectRatio] = useState('16:9');

  const models = [
    { id: 'katana', name: 'Katana Pacing', desc: 'Reference edit timing & cuts' },
    { id: 'kling', name: 'Kling 1.5 Pro', desc: 'Fluid cinematic realism' },
    { id: 'wan', name: 'Wan 2.1 Cine', desc: 'Visual narrative depth' },
    { id: 'soul', name: 'Soul ID', desc: 'Persistent character identity' },
  ];

  const motions = [
    { id: 'orbit', label: 'Orbit 360°' },
    { id: 'dolly', label: 'Dolly Zoom' },
    { id: 'pan', label: 'Horizontal Pan' },
    { id: 'crane', label: 'Crane Rise' },
  ];

  const palettes = [
    {
      role: '60% Canvas Base',
      name: 'Deep Graphite Obsidian',
      token: '--bg-primary',
      value: '#090a0f',
      contrast: '17.5:1 WCAG AAA',
      description: 'Cinematic deep obsidian ground that eliminates glare, creates spatial atmospheric depth, and lets 3D geometry glow.',
      bgClass: 'bg-background',
      borderClass: 'border-white/20',
      textClass: 'text-primary',
    },
    {
      role: '30% Structural Secondary',
      name: 'Frosted Slate Silver',
      token: '--text-secondary',
      value: '#9098a9',
      contrast: '6.8:1 WCAG AA',
      description: 'Grounds containers, architectural grids, and secondary technical hierarchy with calibrated clarity.',
      bgClass: 'bg-surface',
      borderClass: 'border-white/10',
      textClass: 'text-secondary',
    },
    {
      role: '10% Unexpected Accent',
      name: 'Electric Sunshine Gold',
      token: '--accent',
      value: '#ffc82a',
      contrast: '14.2:1 WCAG AAA',
      description: 'The single high-voltage trigger that electrifies compositions and pulls immediate focus to primary actions.',
      bgClass: 'bg-accent',
      borderClass: 'border-transparent',
      textClass: 'text-background',
    },
  ];

  const haikeiAssets = [
    {
      name: 'Layered Waves',
      file: 'haikei-layered-waves.svg',
      algorithm: 'Stacked Bezier Harmonics',
      usage: 'Architectural section dividers',
      size: '1.8 KB',
    },
    {
      name: 'Volumetric Blob Mesh',
      file: 'haikei-blob-mesh.svg',
      algorithm: 'Parametric Fourier Harmonics',
      usage: '3D Portrait ambient glow',
      size: '1.8 KB',
    },
    {
      name: 'Cyber Poly Grid',
      file: 'haikei-poly-grid.svg',
      algorithm: 'Isometric Perspective Projection',
      usage: 'Bento Matrix wireframe ground',
      size: '6.2 KB',
    },
    {
      name: 'Scatter Constellation',
      file: 'haikei-scatter-matrix.svg',
      algorithm: 'Nearest-Neighbor Delaunay Nodes',
      usage: 'Coordinate network depth',
      size: '9.7 KB',
    },
    {
      name: 'Elevation Contours',
      file: 'haikei-contour-lines.svg',
      algorithm: 'Quadratic Spline Isolines',
      usage: 'Topographical blueprint layers',
      size: '12 KB',
    },
    {
      name: 'Aurora Backdrop',
      file: 'haikei-aurora-glow.svg',
      algorithm: 'Multi-stop Chromatic Dispersion',
      usage: 'Atmospheric viewport ambiance',
      size: '1.4 KB',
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
      description: 'Topological contour meshes, generative bezier curves, and precision coordinate matrices.',
      icon: Wand2,
      badge: 'Zero Network Cost',
    },
    {
      name: 'Realtime Colors',
      category: 'Token Calibration',
      description: 'Strict 60-30-10 palette architecture, real-time contrast validation, and pure CSS token variables.',
      icon: Compass,
      badge: 'WCAG AAA Compliant',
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
    <section id="design-system" className="w-full bg-background border-b border-white/10 relative overflow-hidden">
      <div className="p-8 md:p-14 lg:p-16 border-b border-white/10 bg-surface/50 backdrop-blur-md relative z-10">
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

        <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('palette')}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
              activeTab === 'palette'
                ? 'bg-accent text-background font-bold shadow-sm'
                : 'bg-surface text-secondary hover:text-primary hover:bg-white/5'
            }`}
          >
            60-30-10 Palette Matrix
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('haikei')}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
              activeTab === 'haikei'
                ? 'bg-accent text-background font-bold shadow-sm'
                : 'bg-surface text-secondary hover:text-primary hover:bg-white/5'
            }`}
          >
            Haikei Assets (6)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tools')}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
              activeTab === 'tools'
                ? 'bg-accent text-background font-bold shadow-sm'
                : 'bg-surface text-secondary hover:text-primary hover:bg-white/5'
            }`}
          >
            4 Essential Design Tools
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('playground')}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
              activeTab === 'playground'
                ? 'bg-accent text-background font-bold shadow-sm'
                : 'bg-surface text-secondary hover:text-primary hover:bg-white/5'
            }`}
          >
            Physics Playground
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('higgsfield')}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
              activeTab === 'higgsfield'
                ? 'bg-accent text-background font-bold shadow-sm'
                : 'bg-surface text-secondary hover:text-primary hover:bg-white/5'
            }`}
          >
            Higgsfield AI Studio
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
                  className="p-8 rounded-3xl bg-surface/80 border border-white/10 flex flex-col justify-between min-h-[320px] shadow-sm hover:border-accent/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-semibold text-secondary">{p.role}</span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface border border-white/10 text-muted">
                        {p.contrast}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-2xl ${p.bgClass} ${p.borderClass} border flex items-center justify-center shrink-0`}>
                        <Sparkles size={20} className={p.textClass === 'text-background' ? 'text-background' : 'text-accent'} />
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

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs font-mono text-muted">{p.token}</span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(p.token, p.value)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {copiedToken === p.token ? (
                        <>
                          <Check size={14} className="text-emerald-400" />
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

          {activeTab === 'haikei' && (
            <motion.div
              key="haikei"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {haikeiAssets.map((asset, idx) => (
                <SpotlightCard
                  key={idx}
                  className="p-6 rounded-3xl bg-surface/80 border border-white/10 flex flex-col justify-between shadow-sm min-h-[360px] hover:border-accent/40 transition-colors"
                >
                  <div>
                    <div className="h-44 w-full rounded-2xl bg-background/80 border border-white/10 overflow-hidden mb-5 relative flex items-center justify-center p-3">
                      <img
                        src={`${import.meta.env.BASE_URL}assets/${asset.file}`}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-contain"
                      />
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-surface border border-white/10 text-muted">
                        {asset.size}
                      </span>
                    </div>

                    <span className="text-xs font-mono text-accent block mb-1">
                      {asset.file}
                    </span>
                    <h3 className="text-lg font-bold text-primary mb-2">
                      {asset.name}
                    </h3>
                    <p className="text-xs text-secondary leading-relaxed mb-4">
                      {asset.usage}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-muted">
                    <span className="font-mono">{asset.algorithm}</span>
                    <a
                      href={`${import.meta.env.BASE_URL}assets/${asset.file}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline font-semibold"
                    >
                      Inspect
                    </a>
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
                    className="p-8 rounded-3xl bg-surface/80 border border-white/10 flex flex-col justify-between min-h-[300px] shadow-sm hover:border-accent/40 transition-colors"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-surface border border-white/10 flex items-center justify-center text-accent mb-6">
                        <IconComponent size={22} strokeWidth={2} />
                      </div>
                      <span className="text-xs font-medium text-accent block mb-1">{t.category}</span>
                      <h3 className="text-xl font-bold text-primary mb-3">{t.name}</h3>
                      <p className="text-sm text-secondary leading-relaxed">
                        {t.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/5">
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
              <div className="lg:col-span-6 p-8 md:p-10 rounded-3xl bg-surface/80 border border-white/10 flex flex-col justify-between">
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
                        className="accent-pill px-6 py-3.5 text-sm font-bold text-background inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Zap size={16} />
                        <span>Magnetic Primary</span>
                      </button>
                    </Magnetic>

                    <Magnetic strength={0.45}>
                      <button
                        type="button"
                        className="px-6 py-3.5 text-sm font-semibold rounded-full bg-surface border border-white/15 text-primary hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span>Magnetic Secondary</span>
                      </button>
                    </Magnetic>

                    <Magnetic strength={0.6}>
                      <div className="w-12 h-12 rounded-full bg-accent text-background flex items-center justify-center cursor-pointer">
                        <Sparkles size={18} />
                      </div>
                    </Magnetic>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex justify-between items-center text-xs text-muted">
                  <span>Spring Mass: 0.1</span>
                  <span>Stiffness: 150</span>
                  <span>Damping: 15</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <SpotlightCard className="p-8 md:p-10 rounded-3xl bg-surface/80 border border-white/10 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-accent block mb-2">Radial Spotlight Shader</span>
                    <h3 className="text-2xl font-bold text-primary mb-3">Live Spotlight Inspection</h3>
                    <p className="text-sm text-secondary leading-relaxed mb-6">
                      Move your mouse across this card. A hardware-accelerated radial spotlight dynamically computes coordinates relative to card bounds, revealing subtle depth without jarring scale shifts.
                    </p>

                    <div className="p-6 rounded-2xl bg-surface/90 border border-white/5 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-secondary font-medium">Spotlight Radius</span>
                        <span className="text-primary font-bold">500px</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-secondary font-medium">Render Surface</span>
                        <span className="text-primary font-bold">CSS Radial Gradient</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-secondary font-medium">Latency</span>
                        <span className="text-emerald-400 font-bold">Sub-millisecond</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex items-center gap-2 text-xs text-secondary">
                    <Eye size={15} className="text-accent" />
                    <span>Tactile physical feedback grounded in motion design invariants</span>
                  </div>
                </SpotlightCard>
              </div>
            </motion.div>
          )}

          {activeTab === 'higgsfield' && (
            <motion.div
              key="higgsfield"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-5 p-8 md:p-10 rounded-3xl bg-surface/80 border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-accent flex items-center gap-1.5">
                      <Film size={14} />
                      <span>MCP Generative Engine</span>
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-surface border border-white/10 text-emerald-400">
                      mcp.higgsfield.ai
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-primary mb-2">
                    Higgsfield AI Video Studio
                  </h3>
                  <p className="text-sm text-secondary leading-relaxed mb-6">
                    Connects Claude and agent assistants to Higgsfield’s foundational video synthesis, camera control, and Katana reference pacing models.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-muted block mb-2">Synthesis Model</span>
                      <div className="grid grid-cols-2 gap-2">
                        {models.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setSelectedModel(m.id)}
                            className={`p-3 rounded-2xl text-left border text-xs font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                              selectedModel === m.id
                                ? 'bg-accent text-background border-accent font-bold'
                                : 'bg-surface border-white/10 text-secondary hover:text-primary hover:bg-white/5'
                            }`}
                          >
                            <span className="block text-primary font-bold">{m.name}</span>
                            <span className="text-[10px] opacity-80">{m.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-semibold text-muted block mb-2">Camera Motion Vector</span>
                      <div className="flex flex-wrap gap-2">
                        {motions.map((motion) => (
                          <button
                            key={motion.id}
                            type="button"
                            onClick={() => setSelectedMotion(motion.id)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                              selectedMotion === motion.id
                                ? 'bg-accent text-background border-accent font-bold'
                                : 'bg-surface border-white/10 text-secondary hover:text-primary hover:bg-white/5'
                            }`}
                          >
                            {motion.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-semibold text-muted block mb-2">Aspect Ratio</span>
                      <div className="flex gap-2">
                        {['16:9', '9:16', '1:1'].map((ratio) => (
                          <button
                            key={ratio}
                            type="button"
                            onClick={() => setAspectRatio(ratio)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                              aspectRatio === ratio
                                ? 'bg-accent text-background border-accent font-bold'
                                : 'bg-surface border-white/10 text-secondary hover:text-primary'
                            }`}
                          >
                            {ratio}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between">
                  <span className="text-xs text-muted">MCP Protocol: Streamable HTTP</span>
                  <span className="text-xs font-semibold text-emerald-400">OAuth 2.0 PKCE Ready</span>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-6">
                <SpotlightCard className="p-8 rounded-3xl bg-surface/80 border border-white/10 flex flex-col justify-between min-h-[380px]">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-secondary flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Live Preview Canvas</span>
                      </span>
                      <span className="text-xs font-semibold text-accent">60 FPS Render Pipeline</span>
                    </div>

                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-background border border-white/10 flex items-center justify-center">
                      <img
                        src={`${import.meta.env.BASE_URL}assets/haikei-aurora-glow.svg`}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover opacity-60"
                      />
                      <img
                        src={`${import.meta.env.BASE_URL}assets/haikei-contour-lines.svg`}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover opacity-35"
                      />

                      <div className="relative z-10 text-center p-6 space-y-3">
                        <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent/40 mx-auto flex items-center justify-center text-accent">
                          <Film size={28} />
                        </div>
                        <h4 className="text-lg font-bold text-primary">
                          {selectedModel === 'katana' ? 'Katana Shot Pacing Synthesis' : selectedModel === 'kling' ? 'Kling 1.5 Cinematic Video' : selectedModel === 'wan' ? 'Wan 2.1 Visual Storyboard' : 'Soul ID Character Consistency'}
                        </h4>
                        <p className="text-xs text-secondary max-w-md mx-auto">
                          Camera vector {selectedMotion}, {aspectRatio} format, real-time generative latent diffusion
                        </p>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 glass-pill px-4 py-2 rounded-xl flex items-center justify-between text-xs text-muted">
                        <span>Timecode: 00:04.2 / 00:06.0</span>
                        <span className="text-accent font-semibold">Higgsfield Latent Video</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 mt-4">
                    <span className="text-xs text-muted block mb-1.5">MCP Tool Signature</span>
                    <code className="text-xs font-mono text-secondary block bg-background/80 p-3 rounded-xl border border-white/5 overflow-x-auto">
                      {`higgsfield.generate_video(prompt="Cinematic architectural flythrough", model="${selectedModel}", camera="${selectedMotion}", aspect_ratio="${aspectRatio}")`}
                    </code>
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
