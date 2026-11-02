import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Layout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [time, setTime] = useState('');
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
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
        }) + ' IST'
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#080b14] text-[#f1f5f9] flex flex-col relative selection:bg-rose-500/30 selection:text-rose-200">
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute top-[35%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[550px] h-[550px] rounded-full bg-rose-500/10 blur-[150px]" />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#080b14]/85 backdrop-blur-md border-b border-indigo-500/15 shadow-lg shadow-indigo-950/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <NavLink
            to="/"
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-indigo-400"
          >
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-white group-hover:text-indigo-300 transition-colors">
                {personal.name}
              </span>
              <span className="text-[11px] text-indigo-300/70 font-mono tracking-normal">
                Systems Architect & AI Engineer
              </span>
            </div>
          </NavLink>

          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`text-xs tracking-tight transition-colors duration-200 relative py-1 focus-visible:outline-2 focus-visible:outline-indigo-400 ${
                    isActive ? 'text-white font-medium' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navDot"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]" />
              </span>
              <span>Available for Hire</span>
            </div>

            <NavLink
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-indigo-200 bg-indigo-500/10 border border-indigo-500/30 px-3.5 py-1.5 rounded-md hover:bg-gradient-to-r hover:from-violet-600 hover:to-indigo-600 hover:text-white hover:border-transparent transition-all shadow-sm focus-visible:outline-2 focus-visible:outline-indigo-400"
            >
              <span>Get in touch</span>
              <ArrowUpRight size={13} className="text-indigo-300" />
            </NavLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white focus-visible:outline-2 focus-visible:outline-indigo-400"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-4 top-20 z-50 p-6 rounded-xl bg-[#0e1428] border border-indigo-500/20 md:hidden flex flex-col gap-3 shadow-2xl backdrop-blur-xl"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600/30 to-indigo-600/30 text-white font-medium border border-indigo-500/30'
                      : 'text-slate-300 hover:bg-white/5'
                  }`
                }
              >
                <span>{item.name}</span>
                <span className="text-xs font-mono text-indigo-400">0{navItems.indexOf(item) + 1}</span>
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 relative z-10 pt-24 sm:pt-28">
        <Outlet />
      </main>

      <footer className="relative z-10 border-t border-indigo-500/15 bg-[#080b14] mt-32">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold tracking-tight text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
              {personal.name}
            </span>
            <span className="text-xs text-slate-400 max-w-md leading-relaxed">
              Full Stack Systems Architect & AI Engineer specializing in distributed backends, PostgreSQL RLS multi-tenancy, and autonomous generative agent pipelines.
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            {Object.entries(personal.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="capitalize hover:text-indigo-300 transition-colors"
              >
                {platform}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span className="px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
              {time || 'IST'}
            </span>
            <span>·</span>
            <span>Nanded, India</span>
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
            className="fixed bottom-6 right-6 z-40 p-2.5 rounded-full bg-[#0e1630] border border-indigo-500/30 text-indigo-300 hover:text-white hover:border-violet-400 transition-all shadow-[0_0_20px_rgba(99,102,241,0.25)] focus-visible:outline-2 focus-visible:outline-indigo-400"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Layout;
