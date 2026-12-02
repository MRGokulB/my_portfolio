import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

function SplitContent({ variant, hiddenFromScreenReader }) {
  const isRuntime = variant === 'runtime';
  return (
    <div className={`pendulum-plane pendulum-plane-${variant}`}>
      <div className="container pendulum-plane-inner">
        {isRuntime ? (
          <div className="pendulum-statement" aria-hidden="true">
            <span>FULL STACK.</span>
            <span>ALL THE WAY.</span>
          </div>
        ) : (
          <h2 className="pendulum-statement">
            <span>FULL STACK.</span>
            <span>ALL THE WAY.</span>
          </h2>
        )}

        <div className="pendulum-columns">
          <div className={`pendulum-col${isRuntime ? ' is-ghost' : ''}`}>
            <div className="pendulum-col-head">
              <span className="pendulum-index num">01 / Surface</span>
              <span className="pendulum-tag">React 19, Three.js &amp; GSAP</span>
            </div>
            <h3>Crafted crisp on every viewport.</h3>
            <p>
              Tactile typography, GPU-composited motion, and accessible interfaces that respond
              immediately to pointer and keyboard.
            </p>
            <div className="pendulum-col-proof">
              <strong>Enclavia.ai &amp; Mane Mess</strong>
              <span>Prerendered SEO shell, i18next, and QR tiffin portals</span>
            </div>
            <Link
              to="/works"
              className="pendulum-cta"
              tabIndex={isRuntime || hiddenFromScreenReader ? -1 : 0}
            >
              <span>Explore live interfaces</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className={`pendulum-col${!isRuntime ? ' is-ghost' : ''}`}>
            <div className="pendulum-col-head">
              <span className="pendulum-index num">02 / Runtime</span>
              <span className="pendulum-tag">FastAPI, pgvector &amp; Cloud Run</span>
            </div>
            <h3>Built deep into memory and cloud.</h3>
            <p>
              Async Python pipelines, deterministic PDF compilation, and V8 runtime visualizers
              running cleanly under production load.
            </p>
            <div className="pendulum-col-proof">
              <strong>Proposal Engine &amp; JS Universe</strong>
              <span>pgvector retrieval, WeasyPrint builds, and heap visualizers</span>
            </div>
            <Link
              to="/works"
              className="pendulum-cta"
              tabIndex={!isRuntime || hiddenFromScreenReader ? -1 : 0}
            >
              <span>Inspect system builds</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PendulumSplitStage() {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef(null);
  const darkLayerRef = useRef(null);
  const wireRef = useRef(null);
  const bobRef = useRef(null);
  const draggingRef = useRef(false);
  const visibleRef = useRef(false);
  const physicsRef = useRef({
    ratio: 0.5,
    vel: 0,
    target: 0.5,
    bobTilt: 0,
    bobVel: 0,
    lastTime: 0,
    raf: 0,
  });
  const [preset, setPreset] = useState('balanced');

  const paint = useCallback((ratio, tiltDeg) => {
    const stage = stageRef.current;
    const darkLayer = darkLayerRef.current;
    const wire = wireRef.current;
    const bob = bobRef.current;
    if (!stage || !darkLayer || !wire || !bob) return;

    const w = stage.clientWidth || 1440;
    const h = stage.clientHeight || 680;
    const pivotX = 50;
    const bottomX = clamp(ratio * 100, 6, 94);

    darkLayer.style.clipPath = `polygon(${pivotX}% 0%, 100% 0%, 100% 100%, ${bottomX.toFixed(2)}% 100%)`;

    const px1 = (pivotX / 100) * w;
    const px2 = (bottomX / 100) * w;
    const py2 = h * 0.72;
    const dx = px2 - px1;
    const dy = py2;
    const len = Math.hypot(dx, dy);
    const angleDeg = (Math.atan2(dx, dy) * 180) / Math.PI;

    wire.style.transform = `translate3d(${px1.toFixed(1)}px, 0px, 0) rotate(${(-angleDeg).toFixed(2)}deg) scaleY(${(len / 400).toFixed(4)})`;
    bob.style.transform = `translate3d(${(px2 - 26).toFixed(1)}px, ${(py2 - 26).toFixed(1)}px, 0) rotate(${(-angleDeg * 0.6 + tiltDeg).toFixed(2)}deg)`;
  }, []);

  const tick = useCallback(() => {
    const p = physicsRef.current;
    const now = performance.now();
    const dt = p.lastTime ? Math.min(0.04, (now - p.lastTime) / 1000) : 0.016;
    p.lastTime = now;

    if (reducedMotion) {
      p.ratio = p.target;
      p.vel = 0;
      p.bobTilt = 0;
      paint(p.ratio, 0);
      p.raf = 0;
      return;
    }

    if (!draggingRef.current) {
      const springForce = (p.target - p.ratio) * 28 - p.vel * 5.2;
      p.vel += springForce * dt;
      p.ratio = clamp(p.ratio + p.vel * dt, 0.08, 0.92);

      const lagTarget = clamp(-p.vel * 24, -22, 22);
      p.bobVel += ((lagTarget - p.bobTilt) * 65 - p.bobVel * 7.5) * dt;
      p.bobTilt += p.bobVel * dt;
    }

    paint(p.ratio, p.bobTilt);

    const settled =
      !draggingRef.current &&
      Math.abs(p.target - p.ratio) < 0.0008 &&
      Math.abs(p.vel) < 0.001 &&
      Math.abs(p.bobTilt) < 0.05;

    if (settled || !visibleRef.current) {
      p.raf = 0;
      p.lastTime = 0;
    } else {
      p.raf = requestAnimationFrame(tick);
    }
  }, [paint, reducedMotion]);

  const startLoop = useCallback(() => {
    const p = physicsRef.current;
    if (!p.raf) {
      p.lastTime = 0;
      p.raf = requestAnimationFrame(tick);
    }
  }, [tick]);

  useEffect(() => {
    const stage = stageRef.current;
    const p = physicsRef.current;
    if (!stage) return;

    paint(p.ratio, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0].isIntersecting;
        if (visibleRef.current) startLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    const onResize = () => paint(p.ratio, p.bobTilt);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(p.raf);
      p.raf = 0;
    };
  }, [paint, startLoop]);

  const selectPreset = (mode, targetRatio) => {
    setPreset(mode);
    physicsRef.current.target = targetRatio;
    if (reducedMotion) {
      physicsRef.current.ratio = targetRatio;
      paint(targetRatio, 0);
    } else {
      startLoop();
    }
  };

  const onPointerDown = (event) => {
    const stage = stageRef.current;
    if (!stage) return;
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = stage.getBoundingClientRect();
    const r = clamp((event.clientX - rect.left) / rect.width, 0.08, 0.92);
    physicsRef.current.ratio = r;
    physicsRef.current.target = r;
    physicsRef.current.vel = 0;
    paint(r, 0);
  };

  const onPointerMove = (event) => {
    if (!draggingRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const next = clamp((event.clientX - rect.left) / rect.width, 0.08, 0.92);
    const delta = next - physicsRef.current.ratio;
    physicsRef.current.ratio = next;
    physicsRef.current.target = next;
    physicsRef.current.vel = delta * 30;
    physicsRef.current.bobTilt = clamp(-delta * 600, -24, 24);
    paint(next, physicsRef.current.bobTilt);
  };

  const onPointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const r = physicsRef.current.ratio;
    const snap = r < 0.28 ? 0.14 : r > 0.72 ? 0.86 : 0.5;
    setPreset(snap < 0.3 ? 'runtime' : snap > 0.7 ? 'surface' : 'balanced');
    physicsRef.current.target = snap;
    startLoop();
  };

  return (
    <section
      id="pendulum-stage"
      ref={stageRef}
      className="pendulum-stage"
      aria-label="Interactive split between Surface UI and Cloud Runtime"
    >
      <div className="pendulum-layer-base" aria-hidden={preset === 'runtime'}>
        <SplitContent variant="surface" hiddenFromScreenReader={preset === 'runtime'} />
      </div>

      <div ref={darkLayerRef} className="pendulum-layer-overlay" aria-hidden={preset === 'surface'}>
        <SplitContent variant="runtime" hiddenFromScreenReader={preset === 'surface'} />
      </div>

      <div ref={wireRef} className="pendulum-wire" aria-hidden="true" />

      <button
        ref={bobRef}
        type="button"
        className="pendulum-bob"
        aria-label="Drag pendulum left or right to compare Surface UI and Cloud Runtime"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <MoveHorizontal size={18} aria-hidden="true" />
      </button>

      <div className="pendulum-controls" role="group" aria-label="Comparison lens">
        <button
          type="button"
          aria-pressed={preset === 'surface'}
          onClick={() => selectPreset('surface', 0.86)}
        >
          Surface focus
        </button>
        <button
          type="button"
          aria-pressed={preset === 'balanced'}
          onClick={() => selectPreset('balanced', 0.5)}
        >
          Split 50 / 50
        </button>
        <button
          type="button"
          aria-pressed={preset === 'runtime'}
          onClick={() => selectPreset('runtime', 0.14)}
        >
          Runtime focus
        </button>
      </div>
    </section>
  );
}
