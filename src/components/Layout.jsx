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
    <div className="min-h-screen bg-[#0c0d0e] text-[#ededed] flex flex-col relative selection:bg-white/20 selection:text-white">
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-[#0c0d0e]/90 backdrop-blur-md border-b border-white/[0.08]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <NavLink
            to="/"
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-white/60"
          >
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-white group-hover:text-white/80 transition-colors">
                {personal.name}
              </span>
              <span className="text-[11px] text-zinc-500 font-mono tracking-normal">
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
                  className={`text-xs tracking-tight transition-colors duration-200 relative py-1 focus-visible:outline-2 focus-visible:outline-white/60 ${
                    isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navDot"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-5">
            <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Available</span>
            </div>

            <NavLink
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-white border border-white/20 px-3.5 py-1.5 rounded-md hover:border-white/50 hover:bg-white/5 transition-all focus-visible:outline-2 focus-visible:outline-white/60"
            >
              <span>Get in touch</span>
              <ArrowUpRight size={13} className="text-zinc-400" />
            </NavLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-400 hover:text-white focus-visible:outline-2 focus-visible:outline-white/60"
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
            className="fixed inset-x-4 top-20 z-50 p-6 rounded-xl bg-[#141518] border border-white/10 md:hidden flex flex-col gap-3 shadow-2xl"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between ${
                    isActive ? 'bg-white/10 text-white font-medium' : 'text-zinc-300 hover:bg-white/5'
                  }`
                }
              >
                <span>{item.name}</span>
                <span className="text-xs font-mono text-zinc-500">0{navItems.indexOf(item) + 1}</span>
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 relative z-10 pt-24 sm:pt-28">
        <Outlet />
      </main>

      <footer className="relative z-10 border-t border-white/[0.08] bg-[#0c0d0e] mt-32">
        <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold tracking-tight text-white">
              {personal.name}
            </span>
            <span className="text-xs text-zinc-400 max-w-md leading-relaxed">
              Full Stack Systems Architect & AI Engineer specializing in distributed backends, PostgreSQL RLS multi-tenancy, and autonomous generative agent pipelines.
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-zinc-400">
            {Object.entries(personal.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="capitalize hover:text-white transition-colors"
              >
                {platform}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
            <span>{time || 'IST'}</span>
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
            className="fixed bottom-6 right-6 z-40 p-2.5 rounded-full bg-[#16171a] border border-white/15 text-zinc-300 hover:text-white hover:border-white/40 transition-all shadow-xl focus-visible:outline-2 focus-visible:outline-white/60"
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
