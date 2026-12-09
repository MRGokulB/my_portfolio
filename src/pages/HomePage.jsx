import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Disc3, Repeat2 } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { records } from '../data/projectRecords';
import ProjectImage from '../components/ProjectImage';
import RecordPlayer from '../components/listening/RecordPlayer';
import { releases } from '../components/listening/records';
import ContactBanner from '../components/ContactBanner';

function Sleeve({ release }) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 55%'] });
  const rise = useTransform(scrollYProgress, [0, 1], [54, 0]);
  const { record, project, number, color, ink } = release;
  return (
    <article className="release" ref={ref} style={{ '--sleeve': color, '--print': ink }}>
      <motion.div style={reduced ? undefined : { y: rise }}>
        <div className="sleeve-jacket" data-flipped={flipped}>
          <span className="sleeve-rotation">
            <span className="sleeve-front" aria-hidden="true">
              <img
                src={import.meta.env.BASE_URL + 'assets/listening-room/sleeve-' + number + '.webp'}
                alt=""
                loading="lazy"
                width="720"
                height="720"
              />
              <span className="sleeve-print-top">
                GB <span>STEREO</span>
              </span>
              <span className="sleeve-print-title">{record.title}</span>
              <span className="sleeve-code">
                A{number} · {release.bpm} BPM
              </span>
            </span>
            <span className="sleeve-back" aria-hidden={!flipped}>
              <ProjectImage project={project} alt={record.title + ' homepage'} loading="lazy" />
            </span>
          </span>
          <button type="button" className="sleeve-button" onClick={() => setFlipped(!flipped)}>
            <span className="sleeve-flip">
              <Repeat2 size={15} aria-hidden="true" />
              {flipped ? 'Show sleeve' : 'View site capture'}
              <span className="sr-only"> for {record.title}</span>
            </span>
          </button>
        </div>
        <div className="release-meta">
          <h3>
            <Link to={'/?project=' + record.slug} state={{ inspection: true }}>
              {record.title}
              <ArrowUpRight size={21} />
            </Link>
          </h3>
          <p>{record.result}</p>
        </div>
      </motion.div>
    </article>
  );
}

function SignalChain() {
  const [stage, setStage] = useState(0);
  const record = records[11];
  const [key, label, input, output, detail] = record.steps[stage];
  return (
    <section className="signal-chain">
      <div className="container chain-grid">
        <div>
          <p className="room-kicker">
            <span className="status-dot" /> Behind the build
          </p>
          <h2>
            Proposal
            <br />
            Capture Engine.
          </h2>
          <p className="chain-intro">
            {record.result} Follow the four handoffs from intake to delivery.
          </p>
        </div>
        <div className="chain-console">
          <div className="chain-steps" role="group" aria-label="Choose an architecture stage">
            {record.steps.map(([id, name], i) => (
              <button key={id} type="button" aria-pressed={i === stage} onClick={() => setStage(i)}>
                <span>0{i + 1}</span>
                {name}
              </button>
            ))}
          </div>
          <div className="chain-screen" aria-live="polite" aria-atomic="true">
            <div className="chain-handoff">
              <span>
                <small>Input</small>
                {input}
              </span>
              <ArrowRight aria-hidden="true" />
              <span>
                <small>Output</small>
                {output}
              </span>
            </div>
            <p>{detail}</p>
          </div>
          <Link
            className="room-inline"
            to={'/?project=' + record.slug + '&step=' + key}
            state={{ inspection: true }}
          >
            Inspect {label.toLowerCase()} <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const hero = useRef(null);
  const collection = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start 75px', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const turn = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const { personal } = portfolioData;
  return (
    <>
      <section className="room-cover" ref={hero}>
        <div className="container cover-grid">
          <div className="cover-type">
            <p className="room-kicker">
              <span className="status-dot" /> Full stack &amp; AI engineer
            </p>
            <h1>
              Software
              <br />
              in <em>rotation.</em>
            </h1>
            <p className="cover-deck">
              I’m Gangaprasad Boddawar. I build interactive software and AI systems in Nanded,
              India.
            </p>
            <div className="cover-actions">
              <button
                type="button"
                className="room-button"
                onClick={() => {
                  collection.current?.scrollIntoView({
                    behavior: reduced ? 'instant' : 'smooth',
                    block: 'start',
                  });
                  collection.current?.focus({ preventScroll: true });
                }}
              >
                Explore the collection <ArrowDown size={17} />
              </button>
              <a className="room-inline" href={personal.resume} target="_blank" rel="noreferrer">
                Résumé <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <motion.div
            className="cover-instrument"
            style={reduced ? undefined : { y: drift, rotate: turn }}
          >
            <RecordPlayer />
          </motion.div>
        </div>
      </section>
      <section className="collection" aria-labelledby="collection-heading">
        <div className="container">
          <div className="collection-header">
            <div>
              <p className="room-kicker">
                <Disc3 size={16} /> Selected projects
              </p>
              <h2 ref={collection} tabIndex={-1} id="collection-heading">
                The collection.
              </h2>
            </div>
            <Link className="room-inline" to="/works">
              All {portfolioData.projects.length} projects <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="record-shelf">
            {releases.map((release) => (
              <Sleeve key={release.id} release={release} />
            ))}
          </div>
        </div>
      </section>
      <SignalChain />
      <section className="room-bio container">
        <img
          src={import.meta.env.BASE_URL + 'profile.jpg'}
          alt="Gangaprasad Boddawar"
          width="896"
          height="1200"
          loading="lazy"
        />
        <div>
          <p className="room-kicker">About the engineer</p>
          <h2>
            Gangaprasad
            <br />
            Boddawar.
          </h2>
          <p>
            I work across React interfaces, Python services and AI pipelines. I care about how the
            pieces fit together and how they feel to use.
          </p>
          <Link className="room-inline" to="/about">
            Background &amp; experience <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
