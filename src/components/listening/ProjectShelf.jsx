import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Pause, Play, Repeat2, VolumeX } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import ProjectImage from '../ProjectImage';
import { releases } from './records';

function ProjectSleeve({ release }) {
  const [flipped, setFlipped] = useState(false);
  const stage = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'center center'] });
  const slide = useTransform(scrollYProgress, [0, 1], ['-16%', '0%']);
  const { number, record, project, color } = release;
  return (
    <figure className="shelf-sleeve" data-side={flipped ? 'b' : 'a'} style={{ '--label': color }}>
      <div ref={stage} className="shelf-stage" data-project={record.slug}>
        <motion.div
          className="shelf-vinyl"
          style={reduced ? undefined : { x: slide }}
          aria-hidden="true"
        >
          <span>A{number}</span>
        </motion.div>
        <div className="shelf-mount">
          <div className="shelf-fold">
            <div className="shelf-face shelf-capture" aria-hidden={flipped}>
              <ProjectImage project={project} alt={record.title + ' homepage'} loading="lazy" />
            </div>
            <div className="shelf-face shelf-notes" aria-hidden={!flipped}>
              <span className="shelf-note-title">Liner notes</span>
              <strong>{record.title}</strong>
              <dl>
                <div>
                  <dt>Role</dt>
                  <dd>{record.role}</dd>
                </div>
                <div>
                  <dt>Built with</dt>
                  <dd>{project.tags.slice(0, 3).join(' · ')}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="sleeve-caption">
        <span>Side {flipped ? 'B / Liner notes' : 'A / Interface'}</span>
        <button type="button" className="shelf-flip" onClick={() => setFlipped(!flipped)}>
          <Repeat2 size={16} aria-hidden="true" />
          {flipped ? 'Show interface' : 'Flip sleeve'}
          <span className="sr-only"> for {record.title}</span>
        </button>
      </figcaption>
    </figure>
  );
}

export default function ProjectShelf({ headingRef, player }) {
  const { index, release, cue, playing, muted, silent, action, toggleMute } = player;
  return (
    <section className="collection" aria-labelledby="collection-heading">
      <div className="container">
        <header className="collection-header">
          <h2 id="collection-heading" ref={headingRef} tabIndex={-1}>
            Selected <em>work.</em>
          </h2>
          <Link className="room-inline" to="/works">
            All {portfolioData.projects.length} projects <ArrowUpRight size={16} />
          </Link>
        </header>
        <div className="shelf-layout">
          <div className="shelf-selector" role="group" aria-label="Cue a project">
            {releases.map(({ number, record }, i) => (
              <button
                type="button"
                key={record.slug}
                className="shelf-track"
                aria-pressed={i === index}
                onClick={() => cue(i)}
              >
                <span className="shelf-index" aria-hidden="true">
                  A{number}
                </span>
                <span>{record.title}</span>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            ))}
          </div>
          <ProjectSleeve key={release.id} release={release} />
          <div className="shelf-detail">
            <p aria-live="polite" aria-atomic="true">
              {release.record.result}
            </p>
            <div className="shelf-actions">
              <Link
                className="room-inline"
                to={'/?project=' + release.record.slug}
                state={{ inspection: true }}
              >
                Open project record <span className="sr-only"> for {release.record.title}</span>
                <ArrowUpRight size={16} />
              </Link>
              <button type="button" className="shelf-listen" onClick={() => action('play')}>
                {playing ? (
                  <Pause size={15} fill="currentColor" />
                ) : (
                  <Play size={15} fill="currentColor" />
                )}
                {playing ? 'Pause loop' : 'Play loop'}
              </button>
              {muted && (
                <button className="shelf-listen" type="button" onClick={toggleMute}>
                  <VolumeX size={15} />
                  Unmute
                </button>
              )}
            </div>
            {silent && <small role="status">Audio is unavailable in this browser.</small>}
          </div>
        </div>
      </div>
    </section>
  );
}
