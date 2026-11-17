import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
} from 'framer-motion';
const Scene = lazy(() => import('./WholePathScene'));
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function StaticTrace({ activeStage }) {
  return (
    <svg
      style={{ width: '100%', height: '100%' }}
      viewBox="0 0 900 420"
      role="img"
      aria-label="Illustrative document path through extraction, retrieval, durable jobs and PDF compilation"
    >
      <defs>
        <linearGradient id="path-silver" x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".5" stopColor="#c5ccd8" />
          <stop offset="1" stopColor="#f1f4f9" />
        </linearGradient>
      </defs>
      <ellipse
        cx="450"
        cy="335"
        rx="345"
        ry="40"
        fill="#17243a"
        opacity=".06"
      />
      {[150, 350, 550, 750].map((x, i) => (
        <g key={x} transform={`translate(${x} 210) skewY(-12)`}>
          <rect
            x="-62"
            y="-125"
            width="124"
            height="250"
            rx="48"
            fill="none"
            stroke="url(#path-silver)"
            strokeWidth={i === activeStage ? 30 : 23}
          />
        </g>
      ))}
      <path
        d="M50 242 C180 100 225 290 350 214 S570 145 750 205 Q820 250 868 164"
        fill="none"
        stroke="#244bef"
        strokeWidth="22"
        strokeLinecap="round"
      />
    </svg>
  );
}
export default function PathSculpture({ activeStage = 0, onStageChange }) {
  const host = useRef(null),
    pointer = useRef({ x: 0, y: 0 }),
    progress = useRef(0),
    invalidate = useRef(null);
  const reduced = useReducedMotion();
  const [supported, setSupported] = useState(false),
    [ready, setReady] = useState(false),
    [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true),
    [manual3d, setManual3d] = useState(false),
    [staticView, setStaticView] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollYProgress } = useScroll({
    target: host,
    offset: ['start end', 'end start'],
  });
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    progress.current = value;
    if (visible && !document.hidden) invalidate.current?.();
  });
  useEffect(() => {
    let context;
    try {
      const probe = document.createElement('canvas');
      context = probe.getContext('webgl2');
      setSupported(Boolean(context));
    } catch {
      setSupported(false);
    } finally {
      context?.getExtension('WEBGL_lose_context')?.loseContext();
    }
    const query = matchMedia('(max-width:640px)');
    const resize = () => setCompact(query.matches);
    resize();
    query.addEventListener('change', resize);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '40px' },
    );
    if (host.current) observer.observe(host.current);
    return () => {
      query.removeEventListener('change', resize);
      observer.disconnect();
    };
  }, []);
  const onReady = useCallback((fn) => {
    invalidate.current = fn;
    setReady(true);
  }, []);
  const onFailure = useCallback(() => {
    setFailed(true);
    setReady(false);
  }, []);
  const onFrame = useCallback((stage, heights) => {
    if (host.current) {
      host.current.dataset.sceneStage = String(stage);
      host.current.dataset.portalHeights = heights
        .map((height) => height.toFixed(3))
        .join(',');
    }
  }, []);
  const show3d =
    supported && !reduced && !failed && !staticView && (!compact || manual3d);
  return (
    <div
      ref={host}
      className="path-sculpture"
      data-stage={activeStage}
      data-renderer={show3d && ready ? 'webgl' : 'static'}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || reduced || !visible) return;
        const rect = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: Math.max(
            -1,
            Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1),
          ),
          y: Math.max(
            -1,
            Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1),
          ),
        };
        invalidate.current?.();
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
        invalidate.current?.();
      }}
    >
      <div
        className="path-sculpture-visual"
        style={{
          position: 'relative',
          width: '100%',
          height: 'clamp(260px,24vw,340px)',
        }}
      >
        <div
          aria-hidden={show3d && ready}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: show3d && ready ? 0 : 1,
            pointerEvents: 'none',
          }}
        >
          <StaticTrace activeStage={activeStage} />
        </div>
        {show3d && (
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
            <SceneBoundary onFailure={onFailure}>
              <Suspense fallback={null}>
                <Scene
                  activeStage={activeStage}
                  pointer={pointer}
                  progress={progress}
                  visible={visible && !document.hidden}
                  onReady={onReady}
                  onFrame={onFrame}
                  onFailure={onFailure}
                />
              </Suspense>
            </SceneBoundary>
          </div>
        )}
      </div>
      <div className="path-sculpture-stages" aria-label="Process stages">
        {['Extract', 'Retrieve', 'Queue', 'Compile'].map((name, i) => (
          <button
            type="button"
            key={name}
            aria-pressed={activeStage === i}
            onClick={() => onStageChange?.(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="path-view-control">
        {supported && !reduced && !failed && (
          <button
            type="button"
            onClick={() => {
              if (compact && !manual3d) {
                setManual3d(true);
                setStaticView(false);
              } else setStaticView((value) => !value);
            }}
          >
            {show3d ? 'Use static view' : 'Explore in 3D'}
          </button>
        )}
        <span>
          {failed
            ? 'Static view · 3D unavailable'
            : reduced
              ? 'Static view · reduced motion'
              : show3d
                ? '3D system study'
                : 'Static system study'}
        </span>
      </div>
    </div>
  );
}
