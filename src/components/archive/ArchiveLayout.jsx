import { useEffect, useLayoutEffect, useRef } from "react";
import { NavLink, Link, useLocation, useNavigate, useNavigationType, useOutlet } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { archiveIdentity, archiveProjects } from "../../data/archivePortfolio";
import ArchiveProvider from "./ArchiveProvider";
import LensSwitch from "./LensSwitch";
const routes = [
  ["Home", "/"],
  ["Work", "/works"],
  ["About", "/about"],
  ["Contact", "/contact"],
];
function Shell() {
  const { pathname, key: entryKey } = useLocation(),
    outlet = useOutlet(),
    main = useRef(null),
    header = useRef(null),
    previous = useRef(pathname);
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const transition = useRef(null);
  const pendingPrint = useRef(null);
  const workRoute = pathname.startsWith("/works");
  function openPrint(event) {
    if (event.defaultPrevented || reduced || !document.startViewTransition ||
        event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a');
    if (!link || link.target || !link.hash.startsWith('#/works/')) return;
    const destination = link.hash.slice(1);
    const image = link.querySelector('img') || link.closest('[data-project-entry]')?.querySelector('img');
    if (!image?.complete || !image.naturalWidth || pathname === destination || transition.current) return;
    event.preventDefault();
    image.style.viewTransitionName = 'selected-print';
    const change = document.startViewTransition(() => new Promise((resolve) => {
      image.style.removeProperty('view-transition-name');
      pendingPrint.current = { destination, resolve };
      navigate(destination);
    }));
    transition.current = change;
    change.finished.finally(() => {
      image.style.removeProperty('view-transition-name');
      main.current?.querySelector('[data-study-image]')?.style.removeProperty('view-transition-name');
      transition.current = null;
    });
  }
  useLayoutEffect(() => {
    const update = () =>
      document.documentElement.style.setProperty(
        "--archive-header-height",
        `${header.current.offsetHeight}px`,
      );
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header.current);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--archive-header-height");
    };
  }, []);
  useLayoutEffect(() => {
    const previousMode = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => { window.history.scrollRestoration = previousMode; };
  }, []);
  useLayoutEffect(() => {
    const study = archiveProjects.find((p) => pathname === p.href);
    const page = routes.find(([, path]) => path === pathname)?.[0] || "Project";
    document.title = `${study?.title || page} — Gangaprasad Boddawar`;
    if (previous.current !== pathname) {
      scrollTo({ top: navigationType === "POP" ? positions.current.get(entryKey) ?? 0 : 0, behavior: "instant" });
      main.current?.focus({ preventScroll: true });
      previous.current = pathname;
    }
    const pending = pendingPrint.current;
    if (pending) {
      const incoming = main.current?.querySelector('[data-study-image]');
      if (pending.destination === pathname && incoming) incoming.style.viewTransitionName = 'selected-print';
      pendingPrint.current = null;
      pending.resolve();
    }
    const remember = () => positions.current.set(entryKey, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, [pathname, entryKey, navigationType]);
  useEffect(() => {
    let frame;
    const keepFocusVisible = (event) => {
      if (
        !(event.target instanceof HTMLElement) ||
        event.target === main.current
      )
        return;
      const target = event.target;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (document.activeElement !== target) return;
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
    <div className="archive-shell cinema-shell optic-shell handoff-shell">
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
      <header className="archive-header" ref={header}>
        <Link to="/" className="archive-brand">
          <span className="ho-brandmark" aria-hidden="true">gb.</span>
          <span>
            Gangaprasad Boddawar<small>Full-stack &amp; AI engineer</small>
          </span>
        </Link>
        <nav className="archive-dock" aria-label="Primary navigation">
          {routes.map(([label, path], index) => (
            <NavLink key={path} to={path} end={path === "/"}>
              <span aria-hidden="true">0{index + 1}</span>
              {label}
            </NavLink>
          ))}
        </nav>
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
      <main ref={main} tabIndex={-1} id="archive-main" onClickCapture={openPrint}>
        <motion.div
          key={pathname}
          className="archive-route-content"
          initial={reduced ? false : { y: 3 }}
          animate={{ y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.32,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {outlet}
        </motion.div>
      </main>
      <motion.div
        key={pathname}
        className="archive-route-progress"
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: [0, 1, 0] }}
        transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
      <footer className="archive-footer">
        <span>GB. <i aria-hidden="true">/</i> Nanded, India <i aria-hidden="true">/</i> {new Date().getFullYear()}</span>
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
