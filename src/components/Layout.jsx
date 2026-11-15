import { useEffect, useRef } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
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
  const { personal } = portfolioData;
  useEffect(() => {
    const page =
      navigation.find(
        (item) =>
          item.path === pathname || (item.path !== '/' && pathname.startsWith(item.path + '/'))
      )?.name || 'Home';
    const study = Object.values(projectStudies).find(
      (entry) => pathname === `/works/${entry.slug}`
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
    }
  }, [pathname, personal.name]);
  return (
    <div className="site-shell">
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
      <header className="site-header container">
        <Link className="brand" to="/" aria-label="Gangaprasad Boddawar, home">
          <span className="brand-mark" aria-hidden="true">
            gb.
          </span>
          <span className="brand-name">
            Gangaprasad Boddawar<span>Full stack & AI engineer</span>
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
              {item.name}
            </NavLink>
          ))}
        </nav>
        <a className="header-resume" href={personal.resume} target="_blank" rel="noreferrer">
          Résumé <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container footer-top">
          <Link to="/" className="footer-name">
            Gangaprasad
            <br />
            Boddawar<span>Full stack. Full picture.</span>
          </Link>
          <div className="footer-contact">
            <p>Have a role or a product in mind?</p>
            <a className="text-link" href={`mailto:${personal.email}`}>
              {personal.email}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <div className="footer-socials">
              <a href={personal.social.github} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" /> GitHub
              </a>
              <a href={personal.social.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} aria-hidden="true" /> LinkedIn
              </a>
              <a href={personal.resume} target="_blank" rel="noreferrer">
                Résumé
              </a>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>Based in Nanded, India. Working across the web.</span>
          <span>© {new Date().getFullYear()} Gangaprasad Boddawar</span>
        </div>
      </footer>
    </div>
  );
}
