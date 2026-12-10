import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { records } from '../../data/projectRecords';

export default function Introduction() {
  const record = records[11];
  const cover = import.meta.env.BASE_URL + 'assets/plates/registration';
  const spread = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: spread, offset: ['start end', 'end start'] });
  const pan = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);
  return (
    <section className="cover case-study container" aria-labelledby="case-title">
      <div ref={spread} className="cover-spread">
        <div>
          <h2 className="editorial-title" id="case-title">
            Software
            <br />
            <span className="title-line">in practice.</span>
          </h2>
          <p className="cover-intro">
            At Enclavia I built a capture desk that reads requirements, retrieves supporting
            material and compiles a proposal.
          </p>
        </div>
        <Link
          to="/?project=proposal-engine&step=compile"
          state={{ inspection: true }}
          className="cover-plate"
        >
          <div className="plate-frame">
            <motion.img
              style={reduced ? undefined : { y: pan, scale: 1.07 }}
              src={cover + '-1168.webp'}
              srcSet={cover + '-640.webp 640w, ' + cover + '-1168.webp 1168w'}
              sizes="(max-width: 760px) 94vw, 49vw"
              loading="lazy"
              width="1168"
              height="880"
              alt="An editorial illustration of registration plates aligned above a metal base."
            />
          </div>
          <div className="plate-caption">
            <div>
              <span>Cover illustration</span>
              <strong>Proposal Capture Engine</strong>
            </div>
            <span className="sr-only">Inspect the PDF compilation stage</span>
            <ArrowUpRight size={21} aria-hidden="true" />
          </div>
        </Link>
      </div>
      <div className="build-note">
        <div className="note-intro">
          <h3>
            From solicitation
            <br />
            to compiled PDF.
          </h3>
        </div>
        <div className="note-steps">
          {record.steps.map(([key, label, input, output], i) => (
            <Link
              key={key}
              state={{ inspection: true }}
              to={'/?project=' + record.slug + '&step=' + key}
            >
              <span className="note-count">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <strong>{label}</strong>
                <small>
                  {input} to {output.toLowerCase()}
                </small>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
