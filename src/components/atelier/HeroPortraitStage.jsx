import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Layers, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';

const studioDecks = [
  {
    code: '01',
    layer: 'Interface & Motion',
    project: 'Enclavia.ai',
    stack: 'React 19, Brotli Nginx, Cloud Run',
    image: `${import.meta.env.BASE_URL}assets/enclavia-showcase.jpg`,
    url: '/works',
  },
  {
    code: '02',
    layer: 'V8 Engine & Runtime',
    project: 'JavaScript Universe',
    stack: 'Next.js 16, GSAP, Memory Visualizers',
    image: `${import.meta.env.BASE_URL}assets/js-universe-v3.png`,
    url: '/works',
  },
  {
    code: '03',
    layer: 'AI & Document Pipeline',
    project: 'Proposal Capture Engine',
    stack: 'FastAPI, pgvector, WeasyPrint PDF',
    image: `${import.meta.env.BASE_URL}assets/proposal-compliance-engine.jpg`,
    url: '/works',
  },
];

export default function HeroPortraitStage() {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [deckIndex, setDeckIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { personal } = portfolioData;
  const activeDeck = studioDecks[deckIndex];

  useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;
    const node = stageRef.current;
    if (!node) return;

    const onMove = (event) => {
      const rect = node.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      setTilt({
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      });
    };

    const onLeave = () => setTilt({ x: 0, y: 0 });

    node.addEventListener('pointermove', onMove, { passive: true });
    node.addEventListener('pointerleave', onLeave);
    return () => {
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={stageRef}
      className="hero-atelier"
      aria-labelledby="hero-title"
    >
      <div className="container atelier-stage-grid">
        <div className="monument-stage" aria-hidden="false">
          <h1 id="hero-title" className="monument-display">
            <motion.span
              className="hero-name-top"
              initial={reducedMotion ? false : { y: 18, opacity: 0.92 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${(-tilt.x * 8).toFixed(2)}px, ${(-tilt.y * 5).toFixed(2)}px, 0)`,
                    }
              }
            >
              GANGAPRASAD
            </motion.span>
            <motion.span
              className="hero-name-bottom"
              initial={reducedMotion ? false : { y: 24, opacity: 0.92 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${(tilt.x * 10).toFixed(2)}px, ${(tilt.y * 5).toFixed(2)}px, 0)`,
                    }
              }
            >
              BODDAWAR
            </motion.span>
          </h1>

          <motion.div
            className="hero-portrait-layer"
            initial={reducedMotion ? false : { scale: 0.97, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `translate3d(${(tilt.x * 12).toFixed(2)}px, ${(tilt.y * 7).toFixed(2)}px, 0) rotateY(${(tilt.x * 3.5).toFixed(2)}deg) rotateX(${(-tilt.y * 2.5).toFixed(2)}deg)`,
                  }
            }
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/profile-cutout.png`}
              alt="Portrait of Gangaprasad Boddawar, Full Stack and AI Systems Engineer"
              width="896"
              height="1200"
              fetchPriority="high"
              decoding="async"
            />
          </motion.div>
        </div>

        <div className="hero-lower-deck">
          <div className="hero-statement-col">
            <p className="hero-lead">
              Full stack and AI systems from browser motion to Cloud Run.
            </p>
            <div className="hero-actions">
              <Link to="/works" className="button button-primary">
                <span>Explore my work</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="button button-quiet"
                onClick={() =>
                  document
                    .getElementById('pendulum-stage')
                    ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
                }
              >
                <span>Inspect the stack</span>
                <ArrowDown size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hero-artifacts-col">
            <div className="hero-artifact-deck">
              <div className="artifact-deck-head">
                <span className="artifact-code num">
                  {activeDeck.code} / 0{studioDecks.length}
                </span>
                <button
                  type="button"
                  className="artifact-cycle-btn"
                  onClick={() => setDeckIndex((prev) => (prev + 1) % studioDecks.length)}
                  aria-label="Next studio specimen"
                >
                  <Layers size={14} aria-hidden="true" />
                  <span>Cycle layer</span>
                </button>
              </div>
              <Link to={activeDeck.url} className="artifact-preview-frame">
                <img
                  src={activeDeck.image}
                  alt={`${activeDeck.project} preview`}
                  width="640"
                  height="400"
                />
              </Link>
              <div className="artifact-deck-meta">
                <div>
                  <strong>{activeDeck.project}</strong>
                  <span>{activeDeck.layer}</span>
                </div>
                <span className="artifact-stack">{activeDeck.stack}</span>
              </div>
            </div>

            <div className="hero-dispatch-card">
              <div className="dispatch-top">
                <span>Nanded, India</span>
                <span className="dispatch-seal">Open</span>
              </div>
              <p>Remote ready with US Eastern overlap. Shipping React 19, FastAPI &amp; Three.js.</p>
              <div className="dispatch-links">
                <Link to="/contact" className="dispatch-link">
                  <Mail size={14} aria-hidden="true" />
                  <span>Write a note</span>
                </Link>
                <a href={personal.resume} target="_blank" rel="noreferrer" className="dispatch-link">
                  <span>Résumé</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
