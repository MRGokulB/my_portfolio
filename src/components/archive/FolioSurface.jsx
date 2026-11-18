import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useArchive } from "./archiveState";
const Scene = lazy(() => import("./FolioScene"));
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    this.props.onFailure(error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function FolioSurface({
  project,
  depth = false,
  priority = false,
  className = "",
  storyProgress,
}) {
  const { lens } = useArchive(),
    reduced = useReducedMotion(),
    host = useRef(null),
    pointer = useRef({ x: 0, y: 0 }),
    invalidate = useRef(null);
  const progress = useRef(0.5);
  const [supported, setSupported] = useState(false),
    [compact, setCompact] = useState(true),
    [flat, setFlat] = useState(false),
    [optIn, setOptIn] = useState(false),
    [ready, setReady] = useState(false),
    [failed, setFailed] = useState(false),
    [visible, setVisible] = useState(false),
    [activated, setActivated] = useState(false);
  useEffect(
    () =>
      storyProgress?.on("change", (value) => {
        progress.current = value;
        if (visible && !document.hidden) invalidate.current?.();
      }),
    [storyProgress, visible],
  );
  const onFrame = useCallback((fold) => {
    if (host.current) host.current.dataset.curvature = fold.toFixed(4);
  }, []);
  useEffect(() => {
    if (!depth) return;
    let gl;
    try {
      gl = document.createElement("canvas").getContext("webgl2");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    } finally {
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    }
    const media = matchMedia("(max-width:760px)");
    const resize = () => setCompact(media.matches);
    resize();
    media.addEventListener("change", resize);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setActivated(true);
      },
      { rootMargin: "80px" },
    );
    if (host.current) observer.observe(host.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", resize);
    };
  }, [depth]);
  const onReady = useCallback((fn) => {
      invalidate.current = fn;
      setReady(Boolean(fn));
    }, []),
    onFailure = useCallback((reason) => {
      if (host.current)
        host.current.dataset.failure =
          reason?.type || reason?.message || "unavailable";
      setFailed(true);
      setReady(false);
    }, []);
  const webgl =
      depth &&
      activated &&
      supported &&
      !failed &&
      !reduced &&
      !flat &&
      (!compact || optIn),
    build = lens === "engineering";
  return (
    <div
      ref={host}
      className={`folio-surface ${className}`}
      data-lens={lens}
      data-renderer={webgl && ready ? "webgl" : "static"}
      data-supported={supported}
      data-failed={failed}
      data-reduced={Boolean(reduced)}
      data-depth={depth}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
        };
        invalidate.current?.();
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
        invalidate.current?.();
      }}
    >
      <motion.div
        className="folio-picture"
        initial={false}
        animate={{
          clipPath: build ? "inset(0 0 0 66%)" : "inset(0 0 0 0)",
          scale: build ? 1.04 : 1,
        }}
        transition={{ duration: reduced ? 0 : 0.7, ease: [0.76, 0, 0.24, 1] }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            style={{ opacity: webgl && ready ? 0 : 1 }}
          />
        ) : (
          <div className="folio-private-cover">
            <span>Private project</span>
            <strong>{project.coverTitle || project.title}</strong>
          </div>
        )}
        {webgl && (
          <div className="folio-webgl" aria-hidden="true">
            <Boundary onFailure={onFailure}>
              <Suspense fallback={null}>
                <Scene
                  project={project}
                  pointer={pointer}
                  progress={progress}
                  visible={visible}
                  onReady={onReady}
                  onFailure={onFailure}
                  onFrame={onFrame}
                />
              </Suspense>
            </Boundary>
          </div>
        )}
      </motion.div>
      <motion.div
        className="folio-anatomy"
        initial={false}
        animate={{ opacity: build ? 1 : 0, x: build ? 0 : -20 }}
        transition={{
          duration: reduced ? 0 : 0.4,
          delay: build && !reduced ? 0.2 : 0,
        }}
        aria-hidden={!build}
      >
        <span>My contribution / {project.title}</span>
        <strong>{project.role}</strong>
        <ol>
          {project.notes.map((note, index) => (
            <li key={note}>
              <span>0{index + 1}</span>
              {note}
            </li>
          ))}
        </ol>
        <p>{project.delivery}</p>
      </motion.div>
      {depth && supported && !reduced && !failed && (
        <button
          className="folio-depth-control"
          type="button"
          onClick={() => {
            if (compact && !optIn) {
              setOptIn(true);
              setFlat(false);
            } else setFlat((value) => !value);
          }}
        >
          {webgl ? "Use flat view" : "Explore depth"}{" "}
          <span aria-hidden="true">↗</span>
        </button>
      )}
    </div>
  );
}
