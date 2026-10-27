import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Menu, X, ArrowUpRight } from 'lucide-react';
import ParticleCanvas from './interactive/ParticleCanvas';
import MagneticCursor from './interactive/MagneticCursor';
import SystemTelemetry from './interactive/SystemTelemetry';
import { portfolioData } from '../data/portfolio';

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const { personal } = portfolioData;

  const navItems = [
    { name: 'Index', path: '/' },
    { name: 'Selected Works', path: '/works' },
    { name: 'Architecture', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col relative selection:bg-[#d4ff32] selection:text-black noise-overlay">
      <ParticleCanvas />
      <MagneticCursor />
      <SystemTelemetry />

      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 sm:px-10 py-5 transition-all duration-300 pointer-events-none ${
          scrolled ? 'backdrop-blur-md bg-[#09090b]/80 border-b border-white/5' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
          <NavLink
            to="/"
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#d4ff32]"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#d4ff32] shadow-[0_0_8px_#d4ff32] group-hover:scale-125 transition-transform" />
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-tight font-editorial text-white group-hover:text-[#d4ff32] transition-colors">
                GOKUL BODDAWAR
              </span>
              <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">
                Systems Architect
              </span>
            </div>
          </NavLink>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`text-xs font-mono uppercase tracking-widest transition-colors duration-200 relative py-1 focus-visible:outline-2 focus-visible:outline-[#d4ff32] ${
                    isActive ? 'text-[#d4ff32] font-semibold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4ff32]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <NavLink
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-xs font-mono tracking-wider uppercase text-white hover:bg-[#d4ff32] hover:text-black hover:border-[#d4ff32] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#d4ff32]"
            >
              <span>Initiate Contact</span>
              <ArrowUpRight size={14} />
            </NavLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-400 hover:text-white focus-visible:outline-2 focus-visible:outline-[#d4ff32]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 top-24 z-50 p-6 rounded-2xl editorial-card border border-white/10 md:hidden flex flex-col gap-4 shadow-2xl"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-editorial uppercase tracking-wider flex items-center justify-between ${
                    isActive
                      ? 'bg-[#d4ff32] text-black font-bold'
                      : 'text-zinc-300 hover:bg-white/5'
                  }`
                }
              >
                <span>{item.name}</span>
                <span className="text-xs font-mono opacity-60">0{navItems.indexOf(item) + 1}</span>
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 relative z-10 pt-28">
        <Outlet />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#09090b] mt-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-2xl font-extrabold font-editorial tracking-tight text-white">
              GOKUL BODDAWAR
            </span>
            <span className="text-xs text-zinc-400 max-w-sm">
              Architecting high-concurrency systems, multi-agent AI pipelines, and zero-compromise web applications.
            </span>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-mono uppercase tracking-wider text-zinc-400">
            {Object.entries(personal.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#d4ff32] transition-colors focus-visible:outline-2 focus-visible:outline-[#d4ff32]"
              >
                {platform}
              </a>
            ))}
          </div>

          <div className="text-xs font-mono text-zinc-500">
            © {new Date().getFullYear()} · STUDIO EDITION
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full editorial-card border border-white/20 text-white hover:bg-[#d4ff32] hover:text-black hover:border-[#d4ff32] transition-all shadow-xl focus-visible:outline-2 focus-visible:outline-[#d4ff32]"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Layout;
