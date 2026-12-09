import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

export default function RecordPlayer({ player }) {
  const { index, release, playing, muted, silent, activated, action, toggleMute } = player;
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const host = useRef(null);
  const scene = useRef(null);
  const dispatch = useRef(null);

  useEffect(() => {
    dispatch.current = action;
  });

  const showPoster = useCallback(() => setReady(false), []);
  useEffect(() => {
    if (!activated) return;
    let disposed = false;
    const element = host.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || disposed) return;
      observer.disconnect();
      import('./turntableScene')
        .then(({ mountTurntable }) => {
          if (disposed) return;
          scene.current = mountTurntable(element, (name) => dispatch.current?.(name), showPoster);
          setReady(true);
        })
        .catch(() => {
          if (!disposed) showPoster();
        });
    });
    observer.observe(element);
    return () => {
      disposed = true;
      observer.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, [activated, showPoster]);
  useEffect(() => {
    scene.current?.update(index, playing, reduced);
  }, [index, playing, reduced, ready]);

  return (
    <div
      className="record-player"
      data-playing={playing}
      aria-label="Project record player"
      role="group"
    >
      <div className="turntable-art" data-renderer={ready ? 'webgl' : 'poster'}>
        <img
          className="turntable-poster"
          alt=""
          width="1000"
          height="667"
          fetchPriority="high"
          src={import.meta.env.BASE_URL + 'assets/listening-room/deck-' + release.number + '.webp'}
        />
        <div className="turntable-canvas" ref={host} aria-hidden="true" />
        {!ready && (
          <div className="poster-controls">
            <button
              type="button"
              tabIndex={-1}
              className="poster-disc"
              aria-label={playing ? 'Pause record' : 'Play record'}
              onClick={() => action('play')}
            />
            {['prev', 'play', 'next'].map((control, i) => (
              <button
                key={control}
                type="button"
                tabIndex={-1}
                className={'poster-key poster-' + control}
                aria-label={
                  [
                    'Cue previous record',
                    playing ? 'Lift the needle' : 'Drop the needle',
                    'Cue next record',
                  ][i]
                }
                onClick={() => action(control)}
              />
            ))}
          </div>
        )}
      </div>
      <div className="transport">
        <div className="track-display">
          <span className="track-number">
            <span className="cue-light" aria-hidden="true" />
            {playing ? 'Playing' : 'Cued'} · A{release.number} · {release.bpm} BPM
          </span>
          <Link
            to={'/?project=' + release.record.slug}
            state={{ inspection: true }}
            aria-label={'Open ' + release.record.title + ' project record'}
          >
            <span aria-live="polite" aria-atomic="true">
              {release.record.title}
            </span>
            <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="transport-buttons" role="group" aria-label="Playback">
          <button type="button" onClick={() => action('prev')} aria-label="Previous project">
            <SkipBack size={17} />
          </button>
          <button
            type="button"
            className="play-key"
            onClick={() => action('play')}
            aria-label={playing ? 'Pause loop' : 'Play original loop'}
            title={playing ? 'Pause loop' : 'Play original loop'}
          >
            {playing ? (
              <Pause size={18} fill="currentColor" />
            ) : (
              <Play size={17} fill="currentColor" />
            )}
          </button>
          <button type="button" onClick={() => action('next')} aria-label="Next project">
            <SkipForward size={17} />
          </button>
          <button
            type="button"
            className="sound-key"
            aria-label="Mute sound"
            aria-pressed={muted}
            onClick={toggleMute}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>
      {silent && (
        <p role="status" className="sound-status">
          Audio is unavailable in this browser. The player is running silently.
        </p>
      )}
    </div>
  );
}
