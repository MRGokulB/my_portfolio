import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { records } from '../../data/projectRecords';

// Registration points on the paper, acrylic, glass and base of the illustration.
const layers = {
  intake: { left: '46%', top: '23%' },
  retrieve: { left: '55%', top: '46%' },
  queue: { left: '57%', top: '58%' },
  compile: { left: '47%', top: '76%' },
};

export default function Introduction() {
  const record = records[11];
  const plate = import.meta.env.BASE_URL + 'assets/plates/registration';
  const list = useRef(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 60%', 'end 60%'] });
  const step = useTransform(scrollYProgress, (progress) =>
    Math.min(record.steps.length - 1, Math.floor(progress * record.steps.length))
  );
  useMotionValueEvent(step, 'change', setActive);
  const [currentKey, , , currentOutput] = record.steps[active];

  return (
    <section className="production-feature">
      <div className="container production-spread">
        <figure className="production-figure">
          <div className="registration-plate">
            <img
              src={plate + '-1168.webp'}
              srcSet={plate + '-640.webp 640w, ' + plate + '-1168.webp 1168w'}
              sizes="(max-width: 740px) 100vw, 48vw"
              width="1168"
              height="880"
              loading="lazy"
              decoding="async"
              alt="Illustration of four document registration plates aligned on metal guide pins."
            />
            {!reduced && (
              <motion.span
                aria-hidden="true"
                className="layer-marker"
                initial={false}
                animate={layers[currentKey]}
                transition={{ type: 'spring', stiffness: 185, damping: 24 }}
              >
                {String(active + 1).padStart(2, '0')}
              </motion.span>
            )}
          </div>
          {!reduced && (
            <div className="layer-readout" aria-hidden="true">
              <span>Output</span>
              <motion.strong
                key={currentKey}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.34, ease: [0.19, 1, 0.22, 1] }}
              >
                {currentOutput}
              </motion.strong>
              <motion.div className="layer-progress" style={{ scaleX: scrollYProgress }} />
            </div>
          )}
          <figcaption>
            Proposal Capture Engine <span>Editorial illustration</span>
          </figcaption>
        </figure>
        <div className="production-copy">
          <h2>
            Inside the
            <br />
            <span className="title-line">pipeline.</span>
          </h2>
          <p>
            At Enclavia I built a capture desk that turns a solicitation into a checked proposal.
            Follow the document through four stages.
          </p>
        </div>
        <ol className="pipeline-index" ref={list}>
          {record.steps.map(([key, label, input, output, description], i) => (
            <li key={key} data-active={!reduced && active === i ? true : undefined}>
              <Link state={{ inspection: true }} to={'/?project=' + record.slug + '&step=' + key}>
                <span className="pipeline-number">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <strong>{label}</strong>
                  <small>
                    {input} to {output.toLowerCase()}
                  </small>
                  <span className="pipeline-detail">{description}</span>
                </span>
                <ArrowUpRight size={24} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
