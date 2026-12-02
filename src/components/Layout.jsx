import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'Work', path: '/works' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Layout() {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 32 });
  const previousPath = useRef(pathname);
  const mainRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { personal } = portfolioData;

  useEffect(() => {
    const page = navigation.find((item) => item.path === pathname)?.name || 'Home';
    document.title =
      page === 'Home'
        ? `${personal.name} · Full Stack & AI Systems Engineer`
        : `${page} · ${personal.name}`;
    setMenuOpen(false);
    if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      mainRef.current?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname, personal.name]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <div className="site-shell">
      {!reducedMotion && (
        <motion.div className="reading-progress" style={{ scaleX: progress }} aria-hidden="true" />
      )}
      <a
        href="#main-content"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>

      <header className="site-header">
        <div className="container site-header-inner">
          <Link className="brand" to="/" aria-label="Gangaprasad Boddawar, home">
            <span className="brand-mark">
              gb<span>.</span>
            </span>
            <span className="brand-name">
              <strong>Gangaprasad Boddawar</strong>
              <span>Full stack &amp; AI systems</span>
            </span>
          </Link>

          <nav className="navigation" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        className="nav-active"
                        layoutId="navigation-pill"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 34 }
                        }
                      />
                    )}
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={personal.resume}
              target="_blank"
              rel="noreferrer"
              className="header-resume"
            >
              <span>Résumé</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <Link to="/contact" className="header-cta">
              <span>Let’s talk</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-nav-drawer"
          className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
          hidden={!menuOpen}
        >
          <nav className="mobile-drawer-links" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
              >
                {item.name}
              </NavLink>
            ))}
            <a
              href={personal.resume}
              target="_blank"
              rel="noreferrer"
              className="mobile-nav-link"
            >
              <span>Résumé</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container site-footer-inner">
          <div className="footer-identity">
            <Link to="/" className="footer-wordmark">
              Gangaprasad Boddawar
            </Link>
            <p>Full stack &amp; AI systems engineer. Nanded, India with US Eastern overlap.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <Link to="/works">Selected work</Link>
            <Link to="/about">About &amp; profile</Link>
            <Link to="/contact">Direct contact</Link>
            <a href={personal.resume} target="_blank" rel="noreferrer">
              <span>Résumé</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>

          <div className="footer-socials">
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
            <div className="footer-social-links">
              <a href={personal.social.github} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={personal.social.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="container footer-colophon">
          <span>Built with React, Three.js, and WebGL2 shaders.</span>
          <span>© {new Date().getFullYear()} Gangaprasad Boddawar</span>
        </div>
      </footer>
    </div>
  );
}
