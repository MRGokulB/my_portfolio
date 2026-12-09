import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import ProjectCard from '../ProjectCard';

const selected = [1, 7, 9, 10].map((id) =>
  portfolioData.projects.find((project) => project.id === id)
);

function ProjectPrint({ project, reverse }) {
  const print = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: print, offset: ['start end', 'start 34%'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [reverse ? 9 : -8, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [reverse ? 112 : 72, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8, 1], [0.78, 0.99, 1]);
  const reveal = useTransform(scrollYProgress, [0, 0.85], ['inset(0 0 62% 0)', 'inset(0 0 0% 0)']);

  return (
    <div className="project-print" ref={print}>
      <motion.div style={reduced ? undefined : { rotate, y, scale, '--print-mask': reveal }}>
        <ProjectCard project={project} />
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const wall = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wall, offset: ['start end', 'start 48%'] });
  const titleX = useTransform(scrollYProgress, [0, 1], ['-12%', '0%']);
  const titleScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  return (
    <section id="projects" className="poster-wall" ref={wall}>
      <div className="container">
        <header className="wall-heading">
          <motion.h2 style={reduced ? undefined : { x: titleX, scale: titleScale }}>
            Selected <span className="title-line">work.</span>
          </motion.h2>
          <Link to="/works">
            Full index ({portfolioData.projects.length}){' '}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </header>
        <div className="poster-spreads">
          {selected.map((project, index) => (
            <ProjectPrint key={project.id} project={project} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
