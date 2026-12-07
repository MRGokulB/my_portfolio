import { Braces, Cpu, Cloud, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../motion/Reveal';

const nodes = [
  {
    tone: 'interface',
    Icon: Braces,
    title: 'What people use',
    detail: 'React interfaces and product experiences',
  },
  {
    tone: 'intelligence',
    Icon: Cpu,
    title: 'What makes it useful',
    detail: 'FastAPI, retrieval, and structured AI outputs',
  },
  {
    tone: 'infrastructure',
    Icon: Cloud,
    title: 'What keeps it running',
    detail: 'Docker, Cloud Run, and deployment pipelines',
  },
];

export default function Introduction() {
  return (
    <section className="introduction container">
      <Reveal className="intro-statement">
        <h2>The interface is just the beginning.</h2>
        <p>
          At Enclavia, my work connects React interfaces, AI workflows, and containerized services.
          I like knowing how the whole thing fits together.
        </p>
        <Link className="text-link" to="/about">
          Meet the engineer
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Reveal>
      <Reveal className="system-diagram" delay={0.08} aria-label="Technologies used in my Enclavia work">
        {nodes.map((item) => {
          const Icon = item.Icon;
          return (
            <div key={item.title} className={`system-node node-${item.tone}`}>
              <span className={`system-node-icon icon-${item.tone}`} aria-hidden="true">
                <Icon size={22} />
              </span>
              <div>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
