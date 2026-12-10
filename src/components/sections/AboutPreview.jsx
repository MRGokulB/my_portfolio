import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PortraitMonitor from '../visuals/PortraitMonitor';
import Reveal from '../motion/Reveal';

export default function AboutPreview() {
  return (
    <section className="about-preview container">
      <Reveal className="about-preview-frame-wrap">
        <PortraitMonitor />
      </Reveal>
      <Reveal className="about-preview-copy" delay={0.08}>
        <h2>
          The human
          <br />
          in the loop.
        </h2>
        <p>
          I’m Gangaprasad. I enjoy the space between how something feels and how it works, whether
          that’s an AI platform or a tool for everyday life.
        </p>
        <div className="about-tools">
          <span>Interfaces</span>
          <span>AI systems</span>
          <span>Cloud engineering</span>
        </div>
        <Link className="text-link" to="/about">
          A little more about me
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}
