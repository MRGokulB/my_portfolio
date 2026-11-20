import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { maneEvidence } from '../../data/maneEvidence';
import '../../styles/scroll-study.css';

const layoutQuery = '(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';

function subscribeLayout(callback) {
  const media = window.matchMedia(layoutQuery);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

const desktopStory = () => window.matchMedia(layoutQuery).matches;

function Screen({ plate, number }) {
  return (
    <figure className="fs-figure" data-evidence={plate.id}>
      <div className="mm-browser" aria-hidden="true">
        <i /><span>manemess.in</span><b>Customer view / 0{number}</b>
      </div>
      <div className="fs-glass">
        <img src={plate.image} alt={plate.alt} width="1440" height="900" loading="lazy" />
      </div>
      <figcaption><span>{plate.caption}</span><span aria-hidden="true">0{number} / 03</span></figcaption>
    </figure>
  );
}

export default function ManeStudy() {
  const pinned = useSyncExternalStore(subscribeLayout, desktopStory, () => false);
  const track = useRef(null);
  const markers = useRef([]);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ['start center', 'end center'] });

  useEffect(() => {
    if (!pinned) return;
    let scheduled = 0;
    function measure() {
      scheduled = 0;
      const guide = window.innerHeight * 0.5;
      let chapter = 0;
      markers.current.forEach((element, index) => {
        if (element && element.getBoundingClientRect().top <= guide) chapter = index;
      });
      setActive(chapter);
    }
    function schedule() {
      if (!scheduled) scheduled = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(scheduled);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pinned]);

  return (
    <section id="first-study" tabIndex={-1} className="fs mm-study" aria-labelledby="mm-study-title">
      <header className="fs-intro">
        <div className="fs-register"><span>Featured application</span><span>Mane Mess / Pune</span></div>
        <div className="fs-intro-row">
          <h2 id="mm-study-title">Lunch, <em>on repeat.</em></h2>
          <div>
            <p>Follow a customer through Mane Mess, from browsing today’s menu to choosing a regular meal plan.</p>
            <Link to="/works/mane-mess">
              Read the Mane Mess case study <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>
      <div ref={track} className="fs-track" data-layout={pinned ? 'pinned' : 'inline'}>
        {pinned && (
          <div className="fs-screen">
            <Screen key={active} plate={maneEvidence[active]} number={active + 1} />
            <div className="fs-progress" aria-hidden="true"><motion.i style={{ scaleX: scrollYProgress }} /></div>
          </div>
        )}
        <div className="fs-chapters">
          {maneEvidence.map((plate, index) => (
            <article key={plate.id} ref={element => { markers.current[index] = element; }}
              className="fs-chapter" data-current={pinned && index === active}>
              <div className="fs-step"><span>0{index + 1}</span>{plate.label}</div>
              <h3>{plate.title}</h3>
              <p>{plate.text}</p>
              {!pinned && <Screen plate={plate} number={index + 1} />}
              <Link className="fs-live" to={'/works/mane-mess?plate=' + plate.id}>
                Inspect the {plate.label.toLowerCase()} screen <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
