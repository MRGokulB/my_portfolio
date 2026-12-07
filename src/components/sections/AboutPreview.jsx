import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import Reveal from '../motion/Reveal';

export default function AboutPreview() {
  const reduced = useReducedMotion();
  const frameRef = useRef(null);

  const onMove = (event) => {
    if (reduced || event.pointerType !== 'mouse' || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    frameRef.current.style.transform = `perspective(900px) rotateY(${(nx * 4.5).toFixed(2)}deg) rotateX(${(-ny * 3.5).toFixed(2)}deg)`;
  };

  const onLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    }
  };

  return (
    <section className="about-preview container">
      <Reveal className="about-preview-frame-wrap">
        <div
          ref={frameRef}
          className="about-preview-portrait"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <img
            src={`${import.meta.env.BASE_URL}profile.jpg`}
            alt="Gangaprasad Boddawar"
            width="896"
            height="1200"
            loading="eager"
          />
          <span>
            <MapPin size={15} aria-hidden="true" />
            Nanded, India
          </span>
        </div>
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
