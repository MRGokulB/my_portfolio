import { MapPin } from 'lucide-react';
import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const channels = ['Colour', 'Monochrome', 'Phosphor'];

export default function PortraitMonitor() {
  const [channel, setChannel] = useState(0);
  const frame = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end center'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 0]);
  const base = import.meta.env.BASE_URL;

  return (
    <figure className="portrait-monitor" ref={frame}>
      <motion.div className="portrait-rig" style={reduced ? undefined : { rotate }}>
        <img
          className="portrait-cabinet"
          src={base + 'assets/studio/monitor-960.webp'}
          srcSet={
            base +
            'assets/studio/monitor-540.webp 540w, ' +
            base +
            'assets/studio/monitor-960.webp 960w'
          }
          sizes="(max-width: 760px) 90vw, 42vw"
          width="960"
          height="723"
          alt=""
          loading="lazy"
        />
        <div className="portrait-screen" data-channel={channel}>
          <img
            src={base + 'profile.jpg'}
            width="896"
            height="1200"
            loading="lazy"
            alt="Gangaprasad Boddawar"
          />
        </div>
        {channels.map((label, i) => (
          <button
            key={label}
            type="button"
            className="portrait-switch"
            style={{ '--slot': i - 1 }}
            aria-label={'Tune portrait to ' + label.toLowerCase()}
            aria-pressed={channel === i}
            title={label}
            onClick={() => setChannel(i)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </motion.div>
      <figcaption>
        <span>
          <MapPin size={14} aria-hidden="true" /> Nanded, India
        </span>
        <div role="group" aria-label="Portrait treatment">
          {channels.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={channel === i}
              onClick={() => setChannel(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
