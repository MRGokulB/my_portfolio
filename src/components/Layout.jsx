import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { projectStudies } from '../data/projectStudies';

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'Work', path: '/works' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Layout() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  const mainRef = useRef(null);
  const menuToggleRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { personal } = portfolioData;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const page =
      navigation.find(
        (item) =>
          item.path === pathname ||
          (item.path !== '/' && pathname.startsWith(item.path + '/')),
      )?.name || 'Home';
    const study = Object.values(projectStudies).find(
      (entry) => pathname === `/works/${entry.slug}`,
    );
    if (study?.title) {
      document.title = `${study.title} · ${personal.name}`;
    } else if (page === 'Home') {
      document.title = `${personal.name} · Full Stack & AI Systems Engineer`;
    } else {
      document.title = `${page} · ${personal.name}`;
    }
    if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      mainRef.current?.focus({ preventScroll: true });
      previousPath.current = pathname;
      setMobileMenuOpen(false);
    }
  }, [pathname, personal.name]);

  return (
    <div className="site-shell signal-shell">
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

      <header className="site-header container signal-header">
        <Link className="brand signal-brand" to="/">
          <span className="brand-mark signal-brand-mark" aria-hidden="true">
            gb.
          </span>
          <span className="brand-name signal-brand-name">
            Gangaprasad Boddawar
            <span className="signal-brand-sub">Full Stack & AI Engineer</span>
          </span>
        </Link>

        <nav
          className="navigation signal-nav-desktop"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link signal-nav-link${isActive ? ' active' : ''}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="signal-header-actions">
          <a
            className="header-resume signal-header-resume"
            href={personal.resume}
            target="_blank"
            rel="noreferrer"
          >
            Résumé <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            ref={menuToggleRef}
            type="button"
            className="signal-mobile-toggle"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-navigation" className="signal-mobile-menu">
            <nav className="signal-mobile-nav" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `signal-mobile-nav-link${isActive ? ' active' : ''}`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
              <a
                className="signal-mobile-resume"
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
              >
                Download Résumé <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="signal-main"
      >
        <Outlet />
      </main>

      <footer className="site-footer signal-footer">
        <div className="container footer-top signal-footer-top">
          <Link to="/" className="footer-name signal-footer-name">
            Gangaprasad Boddawar
            <span className="signal-footer-tagline">
              Building across interfaces, AI workflows, and cloud systems.
            </span>
          </Link>
          <div className="footer-contact signal-footer-contact">
            <span className="signal-contact-label">Direct communication</span>
            <a
              className="text-link signal-footer-email"
              href={`mailto:${personal.email}`}
            >
              {personal.email}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <div className="footer-socials signal-footer-socials">
              <a href={personal.social.github} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" /> GitHub
              </a>
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} aria-hidden="true" /> LinkedIn
              </a>
              <a href={personal.resume} target="_blank" rel="noreferrer">
                Résumé
              </a>
            </div>
          </div>
        </div>
        <div className="container footer-bottom signal-footer-bottom">
          <span>Based in Nanded, India</span>
          <span>© {new Date().getFullYear()} Gangaprasad Boddawar</span>
        </div>
      </footer>
    </div>
  );
}
