import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';

const STREAM_IDS = [1, 9, 10, 11, 7, 8, 6];
const CARD_WIDTH = 340;
const CARD_GAP = 32;
const STEP_SIZE = CARD_WIDTH + CARD_GAP;

export default function CurvedProjectStream({ onSelectProject }) {
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const offsetRef = useRef(0);

  const items = STREAM_IDS.map((id) =>
    portfolioData.projects.find((p) => p.id === id)
  ).filter((p) => p && p.image);

  const doubled = [...items, ...items];

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateCurves = () => {
      const vp = viewportRef.current;
      if (!vp) return;
      const vpRect = vp.getBoundingClientRect();
      const centerX = vpRect.left + vpRect.width / 2;
      const halfW = Math.max(1, vpRect.width / 2);

      cardRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const norm = Math.max(-1.25, Math.min(1.25, (cardCenter - centerX) / halfW));
        const rotY = -norm * 24;
        const tz = (1 - Math.min(1, norm * norm)) * 36 - 24;
        const tiltScale = 1 - Math.abs(norm) * 0.06;
        const opacity = Math.max(0.28, 1 - Math.pow(Math.abs(norm) / 1.28, 2.2));
        el.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(2)}deg) translateZ(${tz.toFixed(1)}px) scale(${tiltScale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
      });
    };

    updateCurves();
    const isStopped = Boolean(reducedMotion) || paused || hovered || focused || !inView;
    if (isStopped) {
      window.addEventListener('resize', updateCurves, { passive: true });
      return () => window.removeEventListener('resize', updateCurves);
    }

    let raf = 0;
    let last = performance.now();
    const loopTotal = items.length * STEP_SIZE;

    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      offsetRef.current = (offsetRef.current + dt * 42) % loopTotal;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${(-offsetRef.current).toFixed(2)}px, 0, 0)`;
      }
      updateCurves();
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion, paused, hovered, focused, inView, items.length]);

  return (
    <section
      ref={sectionRef}
      className="curved-stream-section"
      aria-label="Continuous interface reel"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div className="container curved-stream-header">
        <div>
          <h2>Every interface, in real motion.</h2>
          <p>Live captures curved across a continuous arc. Select any frame to inspect.</p>
        </div>
        {!reducedMotion && (
          <button
            type="button"
            className="stream-pause-btn"
            aria-pressed={paused}
            aria-label={paused ? 'Resume interface stream' : 'Pause interface stream'}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            <span>{paused ? 'Resume' : 'Pause'}</span>
          </button>
        )}
      </div>

      <div ref={viewportRef} className="curved-stream-viewport">
        <div ref={trackRef} className="curved-stream-track">
          {doubled.map((project, idx) => (
            <article
              key={`${project.id}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="curved-slice-card"
              onClick={() => onSelectProject?.(project)}
            >
              <div className="curved-slice-media">
                <img
                  src={project.image}
                  alt={project.title}
                  width="680"
                  height="425"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              </div>
              <div className="curved-slice-footer">
                <span className="curved-slice-caption">{project.title}</span>
                <button
                  type="button"
                  className="curved-slice-trigger"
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
    </section>
  );
}
