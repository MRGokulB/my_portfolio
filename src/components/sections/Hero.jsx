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
  const [{ channel, signal }, setTuner] = useState({ channel: 0, signal: 0 });
  const rig = useRef(null);
  const stage = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start 82px', 'end start'] });
  const headline = useTransform(scrollYProgress, [0, 0.48], ['0%', '-18%']);
  const signature = useTransform(scrollYProgress, [0, 0.56], ['0%', '14%']);
  const bank = useTransform(scrollYProgress, [0, 0.65], [0, 13]);
  const lift = useTransform(scrollYProgress, [0, 0.8], ['0%', '-14%']);
  const depth = useTransform(scrollYProgress, [0, 0.65], [1, 0.84]);
  const orbit = useTransform(scrollYProgress, [0, 1], [0, -100]);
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
  function tune(index) {
    setTuner((previous) => ({
      channel: (index + channels.length) % channels.length,
      signal: previous.signal + 1,
    }));
  }

  function moveSwitch(event, index) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = (index + direction + channels.length) % channels.length;
    event.currentTarget.parentElement.children[next].focus({ preventScroll: true });
    tune(next);
  }

  return (
    <section ref={stage} className="broadcast" aria-labelledby="broadcast-title">
      <div className="broadcast-stage container">
        <div className="broadcast-copy">
          <p className="broadcast-byline">
            <span aria-hidden="true" /> Nanded, India / Engineering portfolio
          </p>
          <h1 id="broadcast-title">
            <motion.span style={reduced ? undefined : { x: headline }}>Full stack</motion.span>
            <motion.span className="title-line" style={reduced ? undefined : { x: signature }}>
              engineer.
            </motion.span>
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
          <motion.div
            className="monitor-field"
            style={reduced ? undefined : { y: lift, rotate: bank, scale: depth }}
            onPointerMove={tilt}
            onPointerLeave={resetTilt}
          >
            <motion.div
              className="orbit-rings"
              aria-hidden="true"
              style={reduced ? undefined : { rotate: orbit }}
            >
              <i />
              <i />
              <i />
            </motion.div>
            <div className="monitor-rig" ref={rig}>
              <Link
                className="monitor-link"
                to={destination}
                state={{ inspection: true }}
                aria-label={'Open ' + record.title + ' project record'}
              >
                <img
                  className="monitor-shell"
                  src={monitor + '-960.webp'}
                  srcSet={monitor + '-540.webp 540w, ' + monitor + '-960.webp 960w'}
                  sizes="(max-width: 740px) 94vw, 52vw"
                  width="960"
                  height="723"
                  alt=""
                  fetchPriority="high"
                />
                <div className="monitor-glass" key={signal} aria-hidden="true">
                  <img src={project.image} alt="" width="1440" height="900" />
                </div>
              </Link>
              <div className="monitor-switches" role="group" aria-label="Project channels">
                {channels.map((item, index) => {
                  const title = records[item.id].title;
                  return (
                    <button
                      type="button"
                      className="channel-switch"
                      key={item.id}
                      style={{ '--slot': index - 1 }}
                      aria-label={'Show ' + title + ' on monitor'}
                      aria-pressed={index === channel}
                      onClick={() => tune(index)}
                      onKeyDown={(event) => moveSwitch(event, index)}
                    >
                      <span className="switch-cap" aria-hidden="true" />
                      <span className="switch-label" aria-hidden="true">
                        {title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
          <Link className="tuner-link" to={destination} state={{ inspection: true }}>
            <div className="tuner">
              <div className="tuner-meta">
                <span className="tuner-counter" aria-hidden="true">
                  CH. {String(channel + 1).padStart(2, '0')} /{' '}
                  {String(channels.length).padStart(2, '0')}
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
            <button
              type="button"
              aria-label="Previous project on monitor"
              onClick={() => tune(channel - 1)}
            >
              <ArrowLeft size={19} />
            </button>
            <button
              type="button"
              aria-label="Next project on monitor"
              onClick={() => tune(channel + 1)}
            >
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
