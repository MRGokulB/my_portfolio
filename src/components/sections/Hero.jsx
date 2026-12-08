import { useRef, useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { records } from '../../data/projectRecords';

const channels = [9, 10, 1].map((id) =>
  portfolioData.projects.find((project) => project.id === id)
);
const monitor = import.meta.env.BASE_URL + 'assets/studio/monitor';

export default function Hero() {
  const [channel, setChannel] = useState(0);
  const rig = useRef(null);
  const stage = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] });
  const lift = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const project = channels[channel];
  const record = records[project.id];
  const destination = '/?project=' + record.slug;

  function tilt(event) {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    rig.current.style.setProperty('--turn', (x * 6).toFixed(2) + 'deg');
    rig.current.style.setProperty('--pitch', (-y * 5).toFixed(2) + 'deg');
  }
  function resetTilt() {
    rig.current.style.removeProperty('--turn');
    rig.current.style.removeProperty('--pitch');
  }
  function tune(direction) {
    setChannel((current) => (current + direction + channels.length) % channels.length);
  }

  return (
    <section ref={stage} className="broadcast" aria-labelledby="broadcast-title">
      <div className="broadcast-stage container">
        <div className="broadcast-copy">
          <p className="broadcast-byline">
            <span aria-hidden="true" /> Nanded, India / Engineering portfolio
          </p>
          <h1 id="broadcast-title">
            <span>Full stack</span>
            <span className="title-line">engineer.</span>
          </h1>
          <p className="broadcast-intro">
            I’m Gangaprasad. I build interfaces, AI pipelines and the cloud services that connect
            them.
          </p>
          <div className="broadcast-actions">
            <Link className="button studio-primary" to="/works">
              Explore my work <ArrowDownRight size={18} aria-hidden="true" />
            </Link>
            <a
              className="studio-resume"
              href={portfolioData.personal.resume}
              target="_blank"
              rel="noreferrer"
            >
              Résumé <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="broadcast-instrument">
          <Link className="monitor-link" to={destination} state={{ inspection: true }}>
            <motion.div
              className="monitor-field"
              style={{ y: reduced ? 0 : lift }}
              onPointerMove={tilt}
              onPointerLeave={resetTilt}
            >
              <div className="orbit-rings" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <div className="monitor-rig" ref={rig}>
                <img
                  className="monitor-shell"
                  src={monitor + '-960.webp'}
                  srcSet={monitor + '-540.webp 540w, ' + monitor + '-960.webp 960w'}
                  sizes="(max-width: 740px) 94vw, 52vw"
                  width="960"
                  height="720"
                  alt=""
                  fetchPriority="high"
                />
                <div className="monitor-glass" aria-hidden="true">
                  <img key={project.id} src={project.image} alt="" width="1440" height="900" />
                </div>
              </div>
            </motion.div>
            <div className="tuner">
              <div className="tuner-meta">
                <span className="tuner-counter" aria-hidden="true">
                  CH. {String(channel + 1).padStart(2, '0')} / 03
                </span>
                <span className="tuner-title">
                  <span aria-live="polite" aria-atomic="true">
                    {record.title}
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
          <div className="tuner-controls" role="group" aria-label="Change project on the monitor">
            <button type="button" aria-label="Previous project on monitor" onClick={() => tune(-1)}>
              <ArrowLeft size={19} />
            </button>
            <button type="button" aria-label="Next project on monitor" onClick={() => tune(1)}>
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
      <div className="discipline-rail">
        <nav className="container" aria-label="Browse work by discipline">
          <Link to="/works?filter=interactive">
            Interactive web <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link to="/works?filter=ai">
            AI systems <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link to="/works?filter=full-stack">
            Full stack <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </section>
  );
}
