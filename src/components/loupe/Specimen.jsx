import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Layers, ScanSearch } from 'lucide-react';
import { layerNames } from '../../data/beneath';
import { nearestPoint, toUv } from './loupeMath';

const LoupeScene = lazy(() => import('./LoupeScene'));
const FOLLOW = { stiffness: 260, damping: 28, mass: 0.6 };
const OPEN = { stiffness: 120, damping: 22, mass: 0.8 };

function webglAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

// If the 3D loupe body fails, the CSS ring underneath simply stays visible.
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Specimen({ specimen, drawing, priority = false, actions, vtName, thumbSlug, label }) {
  const reduced = useReducedMotion();
  const frame = useRef(null);
  const { points, surface } = specimen;
  const aspect = surface.width / surface.height;
  const [activeId, setActiveId] = useState(specimen.rest);
  const [expanded, setExpanded] = useState(false);
  const [scene, setScene] = useState('off'); // off | loading | ready
  const active = points.find((p) => p.id === activeId) || points[0];

  const tx = useMotionValue(active.x);
  const ty = useMotionValue(active.y);
  const to = useMotionValue(0);
  const sx = useSpring(tx, FOLLOW);
  const sy = useSpring(ty, FOLLOW);
  const so = useSpring(to, OPEN);
  const x = reduced ? tx : sx;
  const y = reduced ? ty : sy;
  const open = reduced ? to : so;
  const lx = useTransform(x, (v) => v * 100 + '%');
  const ly = useTransform(y, (v) => v * 100 + '%');

  useEffect(() => {
    to.set(expanded ? 1 : 0);
  }, [expanded, to]);

  useEffect(() => {
    if (reduced) return undefined;
    const wide = window.matchMedia('(min-width: 900px) and (pointer: fine)');
    if (!wide.matches || !webglAvailable()) return undefined;
    // Start the 3D body only after the page has loaded and gone idle.
    let idle;
    const start = () => {
      idle = (window.requestIdleCallback || window.setTimeout)(() => setScene('loading'), { timeout: 2000 });
    };
    const timer = window.setTimeout(() => {
      if (document.readyState === 'complete') start();
      else window.addEventListener('load', start, { once: true });
    }, 600);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', start);
      (window.cancelIdleCallback || window.clearTimeout)(idle);
    };
  }, [reduced]);

  function select(point) {
    setActiveId(point.id);
    tx.set(point.x);
    ty.set(point.y);
  }

  function pointerMove(event) {
    if (event.pointerType !== 'mouse' || expanded) return;
    const uv = toUv(event.clientX, event.clientY, frame.current.getBoundingClientRect());
    tx.set(uv.x);
    ty.set(uv.y);
    const near = nearestPoint(points, uv, aspect, 0.075);
    if (near && near.id !== activeId) setActiveId(near.id);
  }

  function pointerDown(event) {
    if (event.pointerType === 'mouse' || event.target.closest('button')) return;
    const uv = toUv(event.clientX, event.clientY, frame.current.getBoundingClientRect());
    select(nearestPoint(points, uv, aspect));
  }

  // Keep the card off the interface where possible: under the loupe for the
  // upper half, above it for the lower half, anchored inward near the edges.
  const vertical = active.y < 0.55 ? 'below' : 'above';
  const align = active.x < 0.25 ? 'start' : active.x > 0.75 ? 'end' : 'center';

  return (
    <figure
      className="specimen"
      data-expanded={expanded}
      data-scene={scene}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && expanded) {
          event.preventDefault();
          event.stopPropagation();
          setExpanded(false);
        }
      }}
    >
      <motion.div className="specimen-stage" style={{ '--lx': lx, '--ly': ly, '--open': open }}>
        <div
          ref={frame}
          className="specimen-frame"
          data-vt={thumbSlug}
          style={{ aspectRatio: `${surface.width} / ${surface.height}`, viewTransitionName: vtName }}
          onPointerMove={pointerMove}
          onPointerLeave={() => {
            if (!expanded) select(active);
          }}
          onPointerDown={pointerDown}
          onClick={(event) => {
            if (event.target.closest('button')) return;
            if (event.nativeEvent.pointerType === 'mouse') setExpanded((v) => !v);
          }}
        >
          <img
            className="specimen-surface"
            src={surface.src}
            srcSet={surface.srcSet}
            sizes="(max-width: 900px) 100vw, 58vw"
            width={surface.width}
            height={surface.height}
            alt={surface.alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            draggable={false}
          />
          <div className="specimen-beneath" aria-hidden="true">
            <div className="specimen-zoom">
              {drawing}
            </div>
          </div>
          <span className="specimen-ring" aria-hidden="true" />
          {scene !== 'off' && (
            <SceneBoundary onFail={() => setScene('off')}>
              <Suspense fallback={null}>
                <LoupeScene
                  x={x}
                  y={y}
                  open={open}
                  aspect={aspect}
                  onReady={() => setScene('ready')}
                  onLost={() => setScene('off')}
                />
              </Suspense>
            </SceneBoundary>
          )}
          <div className="specimen-points" role="group" aria-label={label || 'Inspection points'}>
            {points.map((point) => (
              <button
                key={point.id}
                type="button"
                className={'specimen-point layer-' + point.layer}
                style={{ left: point.x * 100 + '%', top: point.y * 100 + '%' }}
                aria-pressed={point.id === active.id}
                aria-label={`${point.title}, ${layerNames[point.layer]} layer`}
                onFocus={() => select(point)}
                onClick={() => select(point)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className="specimen-label" data-h={align} data-v={vertical} aria-hidden="true">
          <span className={'specimen-layer layer-' + active.layer}>{layerNames[active.layer]}</span>
          <strong>{active.title}</strong>
          <span className="specimen-io">
            {active.io[0]} <span aria-hidden="true">→</span> {active.io[1]}
          </span>
        </div>
      </motion.div>
      <figcaption className="specimen-caption">
        <p className="specimen-note" aria-live="polite">
          <span className="sr-only">
            {active.title}, {active.io[0]} to {active.io[1]}.{' '}
          </span>
          {active.note}
        </p>
        <p className="specimen-source">{specimen.caption}</p>
        <div className="specimen-tools">
          <button
            type="button"
            className="tool-button"
            aria-pressed={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? <ScanSearch size={16} aria-hidden="true" /> : <Layers size={16} aria-hidden="true" />}
            {expanded ? 'Back to the surface' : 'See everything beneath'}
          </button>
          {actions}
        </div>
      </figcaption>
    </figure>
  );
}
