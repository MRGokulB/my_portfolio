import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export default function Hero() {
  const spread = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: spread, offset: ['start start', 'end start'] });
  const pan = useTransform(scrollYProgress, [0, 1], ['-1.5%', '3%']);
  const cover = import.meta.env.BASE_URL + 'assets/plates/registration';
  return (
    <section ref={spread} className="cover container" aria-labelledby="cover-title">
      <div className="cover-spread">
        <div className="cover-type">
          <p className="cover-byline">
            Gangaprasad Boddawar <span>/ Engineering portfolio</span>
          </p>
          <h1 id="cover-title">
            Software
            <br />
            <span className="title-line">in practice.</span>
          </h1>
          <p className="cover-intro">
            I’m a full stack and AI engineer in Nanded, India. I build the interfaces people use and
            the systems that keep them running.
          </p>
          <div className="cover-actions">
            <Link className="button button-primary" to="/works">
              Explore the work <ArrowDownRight size={18} aria-hidden="true" />
            </Link>
            <a
              className="resume-link"
              href={portfolioData.personal.resume}
              target="_blank"
              rel="noreferrer"
            >
              View résumé <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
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
              fetchPriority="high"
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
      <dl className="cover-facts">
        <div>
          <dt>Practice</dt>
          <dd>Full stack & AI engineering</dd>
        </div>
        <div>
          <dt>Core tools</dt>
          <dd>React, FastAPI, PostgreSQL</dd>
        </div>
        <div>
          <dt>Working hours</dt>
          <dd>India, with US Eastern overlap</dd>
        </div>
      </dl>
    </section>
  );
}
