import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUp, Code2 } from 'lucide-react';
import ScrollProgress from './motion/ScrollProgress';
import SpatialBackground from './motion/SpatialBackground';
import { portfolioData } from '../data/portfolio';

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const { personal } = portfolioData;

  const navItems = [
    { name: 'Overview', path: '/' },
    { name: 'Works', path: '/works' },
    { name: 'Architecture', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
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
    <div className="min-h-screen bg-[#07080d] text-[#f8fafc] flex flex-col relative selection:bg-cyan-500/30 selection:text-cyan-200">
      <ScrollProgress />
      <SpatialBackground />

      <header className={`fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 py-4 transition-all duration-300 pointer-events-none ${scrolled ? 'backdrop-blur-sm' : ''}`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
          <NavLink
            to="/"
            className="flex items-center gap-3 px-3.5 py-2 rounded-full glass-card hover:border-cyan-500/40 transition-colors group focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)] animate-pulse" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                {personal.name}
              </span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
                Systems Architect
              </span>
            </div>
          </NavLink>

          <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full glass-card">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 border border-white/20 shadow-[0_0_15px_rgba(99,102,241,0.25)]"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for hire</span>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full glass-card text-slate-300 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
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
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-50 p-6 rounded-2xl glass-card border border-white/10 md:hidden flex flex-col gap-3 shadow-2xl"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-white border border-cyan-500/30'
                      : 'text-slate-300 hover:bg-white/5'
                  }`
                }
              >
                <span>{item.name}</span>
                <span className="text-xs text-slate-500 font-mono">0{navItems.indexOf(item) + 1}</span>
              </NavLink>
            ))}
            <div className="mt-2 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>IST (UTC+05:30)</span>
              </div>
              <span className="font-mono text-cyan-400">v3.0.0</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 relative z-10 pt-20">
        <Outlet />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#07080d]/80 backdrop-blur-xl mt-24">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-sm font-semibold tracking-tight text-white flex items-center gap-2">
              <Code2 size={16} className="text-cyan-400" />
              {personal.name}
            </span>
            <span className="text-xs text-slate-400">
              Architecting resilient full-stack systems and production AI applications.
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            {Object.entries(personal.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="capitalize hover:text-cyan-300 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                {platform}
              </a>
            ))}
          </div>

          <div className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} · Kinetic Spatial Edition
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
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full glass-card hover:border-cyan-400/50 text-slate-300 hover:text-white transition-colors shadow-lg focus-visible:outline-2 focus-visible:outline-cyan-400 cursor-pointer"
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
