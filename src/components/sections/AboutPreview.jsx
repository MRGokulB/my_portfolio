import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Reveal from '../motion/Reveal';

export default function AboutPreview() {
  const reduced = useReducedMotion();
  const frameRef = useRef(null);
  const section = useRef(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 0.43, 1], [-12, -2, 5]);
  const lift = useTransform(scrollYProgress, [0, 0.5, 1], [84, 0, -52]);
  const crop = useTransform(scrollYProgress, [0, 0.46], [1.25, 1]);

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
    <section className="about-preview container" ref={section}>
      <motion.div
        className="about-preview-frame-wrap"
        style={reduced ? undefined : { rotate, y: lift }}
      >
        <div
          ref={frameRef}
          className="about-preview-portrait"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <motion.img
            style={reduced ? undefined : { scale: crop }}
            src={`${import.meta.env.BASE_URL}profile.jpg`}
            alt="Gangaprasad Boddawar"
            width="896"
            height="1200"
            loading="lazy"
          />
          <span>
            <MapPin size={15} aria-hidden="true" />
            Nanded, India
          </span>
        </div>
      </motion.div>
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
