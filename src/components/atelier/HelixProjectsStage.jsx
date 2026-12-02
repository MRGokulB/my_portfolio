import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';

const FEATURED_IDS = [1, 9, 10, 11, 7, 8];

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function HelixProjectsStage({ onSelectProject }) {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef(null);
  const headLeftRef = useRef(null);
  const headRightRef = useRef(null);
  const cardRefs = useRef([]);
  const [compactMode, setCompactMode] = useState(false);

  const featured = FEATURED_IDS.map((id) =>
    portfolioData.projects.find((p) => p.id === id)
  ).filter(Boolean);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 56rem)');
    const updateCompact = () => setCompactMode(mq.matches || Boolean(reducedMotion));
    updateCompact();
    mq.addEventListener('change', updateCompact);
    return () => mq.removeEventListener('change', updateCompact);
  }, [reducedMotion]);

  useEffect(() => {
    if (compactMode) return;
    const track = trackRef.current;
    if (!track) return;

    let raf = 0;
    let currentP = 0;

    const updateLayout = (p) => {
      const w = track.clientWidth || 1440;
      const h = window.innerHeight || 900;
      const splitOut = clamp01(p / 0.38);
      const settle = easeInOutCubic(clamp01((p - 0.56) / 0.38));

      if (headLeftRef.current) {
        headLeftRef.current.style.transform = `translate3d(${(-splitOut * w * 0.48).toFixed(1)}px, 0, 0)`;
        headLeftRef.current.style.opacity = `${(1 - splitOut * 0.92).toFixed(3)}`;
      }
      if (headRightRef.current) {
        headRightRef.current.style.transform = `translate3d(${(splitOut * w * 0.48).toFixed(1)}px, 0, 0)`;
        headRightRef.current.style.opacity = `${(1 - splitOut * 0.92).toFixed(3)}`;
      }

      const cols = 3;
      const cardW = Math.min(390, (w - 144) / 3);
      const cardH = Math.round(cardW * 0.68);
      const gap = 24;
      const gridTotalW = cols * cardW + (cols - 1) * gap;
      const startX = -gridTotalW / 2 + cardW / 2;
      const startY = -cardH * 0.58 + 20;

      const spiralPhase = clamp01(p / 0.62);
      const radiusX = Math.min(440, w * 0.31);
      const radiusZ = 310;

      featured.forEach((_, i) => {
        const el = cardRefs.current[i];
        if (!el) return;

        const theta = (i - 2.5) * 0.72 + (1 - spiralPhase) * 2.2 - spiralPhase * 2.6;
        const helixX = Math.sin(theta) * radiusX;
        const helixY = (i - 2.5) * 145 + (0.5 - spiralPhase) * h * 0.48;
        const helixZ = Math.cos(theta) * radiusZ - 140;
        const helixRotY = (theta * 180) / Math.PI;
        const helixRotX = -6 + Math.sin(theta) * 4;

        const col = i % cols;
        const row = Math.floor(i / cols);
        const gridX = startX + col * (cardW + gap);
        const gridY = startY + row * (cardH + 54);

        const x = helixX + (gridX - helixX) * settle;
        const y = helixY + (gridY - helixY) * settle;
        const z = helixZ + (0 - helixZ) * settle;
        const rY = helixRotY * (1 - settle);
        const rX = helixRotX * (1 - settle);
        const sc = 0.88 + 0.12 * settle;
        const depthAlpha = Math.max(0.28, Math.min(1, 0.72 + (Math.cos(theta) * 0.32) * (1 - settle) + 0.28 * settle));

        el.style.width = `${cardW}px`;
        el.style.height = `${cardH}px`;
        el.style.opacity = `${depthAlpha.toFixed(3)}`;
        el.style.zIndex = `${Math.round((z + 500) * (1 - settle) + 10 * settle)}`;
        el.style.transform = `translate3d(${(x - cardW / 2).toFixed(1)}px, ${(y - cardH / 2).toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rY.toFixed(2)}deg) rotateX(${rX.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      });
    };

    const tick = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const targetP = clamp01(-rect.top / scrollable);
      currentP += (targetP - currentP) * 0.18;
      updateLayout(currentP);
      if (Math.abs(targetP - currentP) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        currentP = targetP;
        updateLayout(currentP);
        raf = 0;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    updateLayout(0);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [compactMode, featured]);

  if (compactMode) {
    return (
      <section className="helix-section helix-static" aria-labelledby="helix-heading">
        <div className="container">
          <div className="helix-static-head">
            <h2 id="helix-heading">Selected systems</h2>
            <p>Six shipped applications across AI pipelines, developer visualizers, and local services.</p>
          </div>
          <div className="helix-static-grid">
            {featured.map((project, index) => (
              <article
                key={project.id}
                className="helix-card-static helix-card-surface"
                onClick={() => onSelectProject?.(project)}
              >
                <div className="helix-card-media">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading={index > 0 ? 'lazy' : 'eager'}
                      width="800"
                      height="500"
                    />
                  )}
                </div>
                <div className="helix-card-meta">
                  <div className="helix-card-title-group">
                    <span className="num">0{index + 1} / 0{featured.length}</span>
                    <strong>{project.title}</strong>
                  </div>
                  <button
                    type="button"
                    className="helix-inspect-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject?.(project);
                    }}
                    aria-label={`Inspect ${project.title}`}
                  >
                    Inspect
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="helix-footer-row">
            <Link to="/works" className="button button-light-outline">
              <span>Explore full directory</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      className="helix-section helix-track"
      aria-labelledby="helix-heading"
    >
      <div className="helix-sticky-viewport">
        <div className="container helix-top-bar">
          <span className="helix-kicker">Shipped production systems</span>
          <Link to="/works" className="helix-dir-link">
            <span>All {portfolioData.projects.length} builds</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <h2 id="helix-heading" className="helix-display-wrap" aria-label="Selected Systems">
          <span ref={headLeftRef} className="helix-display-word">
            SELECTED
          </span>
          <span ref={headRightRef} className="helix-display-word helix-display-accent">
            SYSTEMS
          </span>
        </h2>

        <div className="helix-perspective-stage">
          <div className="helix-scene-origin">
            {featured.map((project, index) => (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="helix-floating-card helix-card-surface"
                onClick={() => onSelectProject?.(project)}
              >
                <div className="helix-card-media">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      width="800"
                      height="500"
                      decoding="async"
                      draggable={false}
                    />
                  )}
                </div>
                <div className="helix-card-meta">
                  <div className="helix-card-title-group">
                    <span className="num">
                      0{index + 1} / 0{featured.length}
                    </span>
                    <strong>{project.title}</strong>
                  </div>
                  <button
                    type="button"
                    className="helix-inspect-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject?.(project);
                    }}
                    aria-label={`Inspect ${project.title}`}
                  >
                    Inspect
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
