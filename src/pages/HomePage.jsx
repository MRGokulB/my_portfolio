import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { records } from '../data/projectRecords';
import ProjectShelf from '../components/listening/ProjectShelf';
import RecordPlayer from '../components/listening/RecordPlayer';
import useRecordPlayer from '../components/listening/useRecordPlayer';
import ContactBanner from '../components/ContactBanner';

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
  const player = useRecordPlayer();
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
            <RecordPlayer player={player} />
          </motion.div>
        </div>
      </section>
      <ProjectShelf headingRef={collection} player={player} />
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
