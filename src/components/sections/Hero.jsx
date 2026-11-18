import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, RotateCcw, View } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const ProductGalleryScene = lazy(() => import('../visuals/ProductGalleryScene'));
const exhibits = [
  {
    id: 1,
    title: 'Enclavia.ai',
    detail: 'Enterprise AI, from interface to deployment.',
    image: 'enclavia-showcase.jpg',
    slug: 'enclavia',
  },
  {
    id: 9,
    title: 'JavaScript Universe',
    detail: 'Making the runtime visible.',
    image: 'cinema/js-light-hub.webp',
    slug: 'javascript-universe',
  },
  {
    id: 7,
    title: 'Mane Mess',
    detail: 'A local service, connected end to end.',
    image: 'mane-mess-v3.png',
    slug: 'mane-mess',
  },
].map((project) => ({ ...project, image: `${import.meta.env.BASE_URL}assets/${project.image}` }));

class GalleryBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Hero() {
  const reduced = useReducedMotion();
  const host = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [staticView, setStaticView] = useState(false);
  const [failed, setFailed] = useState(false);
  const [webglSupported, setWebglSupported] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const { scrollYProgress } = useScroll({ target: host, offset: ['start start', 'end start'] });
  const project = exhibits[activeIndex];
  const show3d = webglSupported && !staticView && !reduced && !failed;
  const markReady = useCallback(() => setReady(true), []);
  const markFailed = useCallback(() => {
    setFailed(true);
    setReady(false);
  }, []);

  useEffect(() => {
    if (reduced) return;
    // Check capability before importing R3F. Its asynchronous renderer setup
    // can reject outside a React boundary on devices without WebGL2.
    let context;
    try {
      const probe = document.createElement('canvas');
      context = probe.getContext('webgl2');
      setWebglSupported(Boolean(context));
    } catch {
      setWebglSupported(false);
    } finally {
      context?.getExtension('WEBGL_lose_context')?.loseContext();
    }
  }, [reduced]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '80px',
    });
    if (host.current) observer.observe(host.current);
    const visibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  return (
    <section ref={host} className="hero" aria-labelledby="hero-title">
      <div className="container">
        <motion.div
          className="intro-layout"
          initial={{ y: reduced ? 0 : 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 id="hero-title">
            Full stack.
            <br />
            Full picture.
          </h1>
          <div className="hero-intro">
            <p>
              I’m Gangaprasad, building web products, AI workflows, and their cloud foundations.
            </p>
            <div className="hero-actions">
              <button
                className="button button-primary"
                type="button"
                onClick={() =>
                  document
                    .getElementById('projects')
                    ?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
                }
              >
                View selected work <ArrowDown size={18} aria-hidden="true" />
              </button>
              <a
                href={portfolioData.personal.resume}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                View résumé <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
        <div className="gallery-exhibit" data-view={show3d && ready ? '3d' : 'static'}>
          <div className="gallery-static" aria-hidden={show3d && ready ? 'true' : undefined}>
            <img
              src={project.image}
              alt={`${project.title}, actual project capture`}
              width="1280"
              height="800"
              fetchPriority="high"
            />
          </div>
          {show3d && (
            <div className={`gallery-canvas${ready ? ' is-ready' : ''}`} aria-hidden="true">
              <GalleryBoundary onError={markFailed}>
                <Suspense fallback={null}>
                  <ProductGalleryScene
                    activeIndex={activeIndex}
                    projects={exhibits}
                    progress={scrollYProgress}
                    paused={!visible || !pageVisible}
                    reduced={Boolean(reduced)}
                    onReady={markReady}
                    onLost={markFailed}
                  />
                </Suspense>
              </GalleryBoundary>
            </div>
          )}
          <div className="gallery-view-controls">
            {webglSupported && !reduced && !failed && (
              <button
                type="button"
                aria-pressed={staticView}
                onClick={() => {
                  setStaticView(!staticView);
                  setReady(false);
                }}
              >
                <View size={15} aria-hidden="true" />
                Static view
              </button>
            )}
            <button
              type="button"
              aria-label="Reset project gallery"
              onClick={() => {
                setActiveIndex(0);
                setStaticView(false);
              }}
            >
              <RotateCcw size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="gallery-bottom">
          <div className="exhibit-selector" aria-label="Choose a featured project">
            {exhibits.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.title}
                aria-pressed={activeIndex === index}
                onClick={() => setActiveIndex(index)}
              >
                <span className="exhibit-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="exhibit-title-full">{item.title}</span>
                <span className="exhibit-title-compact" aria-hidden="true">
                  {item.id === 9 ? 'JS Universe' : item.title}
                </span>
              </button>
            ))}
          </div>
          <div className="gallery-caption" aria-live="polite" aria-atomic="true">
            <p>{project.detail}</p>
            <Link className="text-link" to={`/works/${project.slug}`}>
              Inside the project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
