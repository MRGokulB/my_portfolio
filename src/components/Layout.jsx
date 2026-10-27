import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';

const Layout = () => {
  const { personal } = portfolioData;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const firstName = personal.name.split(' ')[0].toUpperCase();
  const lastName = personal.name.split(' ').slice(1).join(' ').toUpperCase();

  const navItems = [
    { name: 'Sheet 01: Overview', path: '/' },
    { name: 'Sheet 02: Works', path: '/works' },
    { name: 'Sheet 03: Theory', path: '/about' },
    { name: 'Sheet 04: Specification', path: '/contact' }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)] flex flex-col md:flex-row blueprint-sheet selection:bg-[var(--color-ink)] selection:text-[var(--color-paper)]">
      <aside className="hidden md:flex w-72 fixed top-0 left-0 h-screen border-r border-[var(--color-rule)] bg-[var(--color-paper-2)] z-50 flex-col justify-between p-6">
        <div>
          <div className="border border-[var(--color-rule)] p-4 mb-8 bg-[var(--color-paper-3)]">
            <div className="text-xs text-[var(--color-muted)] mb-2 font-medium">
              Drawing title block
            </div>
            <h1 className="text-2xl font-bold tracking-tight uppercase leading-none font-display">
              {firstName} <br />
              {lastName}
            </h1>
            <div className="mt-3 pt-3 border-t border-[var(--color-rule-2)] text-xs text-[var(--color-muted)] flex justify-between">
              <span>Discipline</span>
              <span className="text-[var(--color-ink)] font-medium">Systems architect</span>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 py-2.5 text-xs font-medium border border-transparent transition-colors hover:border-[var(--color-rule)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:scale-95 flex items-center justify-between ${isActive
                    ? 'bg-[var(--color-paper-3)] border-[var(--color-rule)] text-[var(--color-ink)]'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                  }`
                }
              >
                <span>{item.name}</span>
                <span className="text-xs text-[var(--color-muted)] font-mono">0{navItems.indexOf(item) + 1}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="border border-[var(--color-rule)] p-3 text-xs text-[var(--color-muted)] space-y-1.5 bg-[var(--color-paper-3)]">
          <div className="flex justify-between">
            <span>Scale</span>
            <span className="text-[var(--color-ink)] font-mono">1:1</span>
          </div>
          <div className="flex justify-between">
            <span>Location</span>
            <span className="text-[var(--color-ink)]">{personal.location.split('|')[0].trim()}</span>
          </div>
          <div className="flex justify-between">
            <span>Status</span>
            <span className="text-[var(--color-ink)]">Approved</span>
          </div>
        </div>
      </aside>

      <main className="w-full md:ml-72 min-h-screen relative flex flex-col">
        <header className="h-14 border-b border-[var(--color-rule)] md:flex hidden items-center justify-between px-8 bg-[var(--color-paper-2)] sticky top-0 z-40 text-xs text-[var(--color-muted)] font-medium">
          <div className="flex items-center gap-6">
            <span>Project: Full stack and AI platforms</span>
            <span className="text-[var(--color-rule-2)]">|</span>
            <span>Spec: Production verified</span>
          </div>
          <div className="flex items-center gap-4 text-[var(--color-ink)]">
            <span>Rev <span className="font-mono">04</span></span>
            <span className="font-mono">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          </div>
        </header>

        <header className="h-14 md:hidden border-b border-[var(--color-rule)] flex items-center justify-between px-6 bg-[var(--color-paper-2)] sticky top-0 z-40">
          <NavLink to="/" className="text-base font-bold uppercase tracking-tight font-display focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]">
            {firstName} {lastName}
          </NavLink>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            className="text-xs border border-[var(--color-rule)] px-3 py-1.5 transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {mobileMenuOpen ? 'Close' : 'Sheets'}
          </button>
        </header>

        {mobileMenuOpen && (
          <nav className="md:hidden border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] flex flex-col p-6 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-medium border border-[var(--color-rule)] p-3 transition-colors ${isActive ? 'bg-[var(--color-ink)] text-[var(--color-paper)]' : 'text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
