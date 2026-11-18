import { useEffect, useRef } from "react";
import { NavLink, Link, useLocation, useOutlet } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { archiveIdentity, archiveProjects } from "../../data/archivePortfolio";
import ArchiveProvider from "./ArchiveProvider";
import LensSwitch from "./LensSwitch";
const routes = [
  ["Folio", "/"],
  ["Index", "/works"],
  ["About", "/about"],
  ["Contact", "/contact"],
];
function Shell() {
  const { pathname } = useLocation(),
    outlet = useOutlet(),
    main = useRef(null),
    previous = useRef(pathname);
  const reduced = useReducedMotion();
  const workRoute = pathname === "/" || pathname.startsWith("/works");
  useEffect(() => {
    const study = archiveProjects.find((p) => pathname === p.href);
    const page = routes.find(([, path]) => path === pathname)?.[0] || "Project";
    document.title = `${study?.title || page} — Gangaprasad Boddawar`;
    if (previous.current !== pathname) {
      scrollTo({ top: 0, behavior: "instant" });
      main.current?.focus({ preventScroll: true });
      previous.current = pathname;
    }
  }, [pathname]);
  useEffect(() => {
    let frame;
    const keepFocusVisible = (event) => {
      if (
        !(event.target instanceof HTMLElement) ||
        event.target === main.current
      )
        return;
      const target = event.target;
      frame = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        const dock = document
          .querySelector(".archive-dock")
          ?.getBoundingClientRect();
        const header = document
          .querySelector(".archive-header")
          ?.getBoundingClientRect();
        const overlapsDock =
          dock &&
          rect.bottom > dock.top - 12 &&
          rect.top < dock.bottom + 12 &&
          rect.right > dock.left &&
          rect.left < dock.right;
        if (overlapsDock || (header && rect.top < header.bottom + 12)) {
          target.scrollIntoView({ block: "center", behavior: "instant" });
        }
      });
    };
    const content = main.current;
    content?.addEventListener("focusin", keepFocusVisible);
    return () => {
      cancelAnimationFrame(frame);
      content?.removeEventListener("focusin", keepFocusVisible);
    };
  }, []);
  return (
    <div className="archive-shell">
      <a
        className="archive-skip"
        href="#archive-main"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="archive-header">
        <Link to="/" className="archive-brand">
          <span aria-hidden="true">g/b</span>
          <span>
            Gangaprasad Boddawar<small>Full-stack & AI engineer</small>
          </span>
        </Link>
        <div className="archive-header-tools">
          {workRoute && <LensSwitch />}
          <a
            className="archive-resume"
            href={archiveIdentity.resume}
            target="_blank"
            rel="noreferrer"
          >
            Résumé <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>
      <main ref={main} tabIndex={-1} id="archive-main">
        {outlet}
      </main>
      <motion.div
        key={pathname}
        className="archive-route-curtain"
        aria-hidden="true"
        initial={{ scaleY: reduced ? 0 : 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      />
      <nav className="archive-dock" aria-label="Primary navigation">
        {routes.map(([label, path], index) => (
          <NavLink key={path} to={path} end={path === "/"}>
            <span aria-hidden="true">0{index + 1}</span>
            {label}
          </NavLink>
        ))}
      </nav>
      <footer className="archive-footer">
        <span>Nanded, India / {new Date().getFullYear()}</span>
        <div>
          <a
            href={archiveIdentity.social.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href={archiveIdentity.social.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href={`mailto:${archiveIdentity.email}`}>Email ↗</a>
        </div>
      </footer>
    </div>
  );
}
export default function ArchiveLayout() {
  return (
    <ArchiveProvider>
      <Shell />
    </ArchiveProvider>
  );
}
