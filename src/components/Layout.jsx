import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Magnetic } from './ui/Magnetic';
import { CursorTracker } from './ui/CursorTracker';

export const Layout = () => {
  const { personal } = portfolioData;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const firstName = personal.name.split(' ')[0].toUpperCase();
  const lastName = personal.name.split(' ').slice(1).join(' ').toUpperCase();

  const navItems = [
    { name: 'Index', path: '/' },
    { name: 'Works', path: '/works' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-background text-primary flex flex-col relative overflow-x-clip selection:bg-accent selection:text-background">
      <CursorTracker />
      <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl">
        <div className="glass-pill px-5 py-3 rounded-full flex items-center justify-between border border-white/10">
          <NavLink
            to="/"
            className="flex items-center gap-2.5 font-bold text-sm text-primary focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{firstName}</span>
            <span className="text-accent">{lastName}</span>
          </NavLink>

          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent active:scale-95 ${
                    isActive
                      ? 'bg-accent text-background font-bold'
                      : 'text-secondary hover:text-primary hover:bg-white/5'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Magnetic strength={0.25}>
              <a
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 text-xs font-semibold rounded-full border border-white/15 text-primary hover:bg-white/10 transition-colors inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-accent"
                aria-label="View Resume"
              >
                <span>Resume</span>
                <ArrowUpRight size={13} strokeWidth={2.2} />
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            className="md:hidden text-xs font-semibold px-3 py-1.5 rounded-full border border-white/15 bg-surface text-primary transition-colors focus-visible:outline-2 focus-visible:outline-accent active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden mt-2 p-4 rounded-2xl glass-pill flex flex-col gap-2 border border-white/10">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive ? 'bg-accent text-background' : 'text-primary hover:bg-white/5'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <a
              href={personal.resume}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-accent hover:bg-white/5 flex items-center justify-between border-t border-white/10 mt-1"
            >
              <span>Resume</span>
              <ArrowUpRight size={14} />
            </a>
          </nav>
        )}
      </header>

      <main className="w-full min-h-screen relative pt-20">
        <Outlet />
      </main>

      <footer className="w-full relative z-10 border-t border-white/10 py-10 px-8 bg-surface/80">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-muted">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-secondary font-medium">Available for architecture & AI systems</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="hover:text-primary transition-colors"
            >
              Email
            </a>
          </div>

          <p>© {new Date().getFullYear()} {personal.name}</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
