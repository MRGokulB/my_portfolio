import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Reveal from './motion/Reveal';

export default function PageHeading({ label, title, accent, children, aside, artwork }) {
  const header = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: header, offset: ['start 82px', 'end start'] });
  const lift = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);
  const turn = useTransform(scrollYProgress, [0, 1], [0, 11]);

  return (
    <header className="page-heading" ref={header}>
      <Reveal>
        <h1>
          <span>{title}</span>
          {accent && (
            <>
              <br />
              <span className="title-line">{accent}</span>
            </>
          )}
        </h1>
        {children && <p className="page-description">{children}</p>}
        {label && <p className="page-context">{label}</p>}
      </Reveal>
      {(aside || artwork) && (
        <motion.div
          className="page-heading-side"
          style={reduced ? undefined : { y: lift, rotate: turn }}
          initial={reduced ? false : { scale: 0.78 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 135, damping: 16 }}
        >
          {artwork}
          {aside && <span className="page-heading-aside">{aside}</span>}
        </motion.div>
      )}
    </header>
  );
}
