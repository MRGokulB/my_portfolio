import { Disc3, ListMusic } from 'lucide-react';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import RecordPlayer from '../listening/RecordPlayer';
import useRecordPlayer from '../listening/useRecordPlayer';
import { releases } from '../listening/records';

export default function ListeningRoom() {
  const player = useRecordPlayer();
  const section = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start end', 'center center'],
  });
  const lift = useTransform(scrollYProgress, [0, 1], [22, 0]);

  return (
    <section
      className="listening-section"
      id="listening-room"
      ref={section}
      aria-labelledby="rotation-title"
    >
      <div className="container room-spread">
        <div className="room-copy">
          <p className="room-label">
            <ListMusic size={18} aria-hidden="true" /> The listening room
          </p>
          <h2 id="rotation-title">
            Software
            <br />
            in <em>rotation.</em>
          </h2>
          <p className="room-instructions">
            Choose a project and drop the needle to hear its original loop.
          </p>
          <div role="group" aria-label="Cue a project" className="room-tracklist">
            {releases.map((release, i) => (
              <button
                type="button"
                key={release.id}
                aria-pressed={player.index === i}
                onClick={() => player.cue(i)}
              >
                <span className="track-id">A{release.number}</span>
                <span>{release.record.title}</span>
                <Disc3 size={17} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <motion.div className="room-deck" style={reduced ? undefined : { y: lift }}>
          <RecordPlayer player={player} />
        </motion.div>
      </div>
    </section>
  );
}
