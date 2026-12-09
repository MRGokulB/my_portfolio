import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { releases } from './records';
import { renderLoop } from './synth';

export default function RecordPlayer() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [silent, setSilent] = useState(false);
  const [ready, setReady] = useState(false);
  const [activated, setActivated] = useState(false);
  const reduced = useReducedMotion();
  const host = useRef(null);
  const scene = useRef(null);
  const audio = useRef(null);
  const loops = useRef(new Map());
  const dispatch = useRef(null);
  const release = releases[index];

  function enableAudio() {
    try {
      if (!audio.current) audio.current = new AudioContext();
      if (audio.current.state !== 'running') audio.current.resume().catch(() => setSilent(true));
      setSilent(false);
    } catch {
      setSilent(true);
    }
  }
  const action = (name) => {
    setActivated(true);
    if (name === 'play') {
      if (!playing && !muted) enableAudio();
      setPlaying(!playing);
    } else {
      const offset = name === 'next' ? 1 : -1;
      setIndex((i) => (i + offset + releases.length) % releases.length);
    }
  };
  useEffect(() => {
    dispatch.current = action;
  });

  const showPoster = useCallback(() => setReady(false), []);
  useEffect(() => {
    if (!activated) return;
    let disposed = false;
    const element = host.current;
    import('./turntableScene')
      .then(({ mountTurntable }) => {
        if (disposed) return;
        scene.current = mountTurntable(element, (name) => dispatch.current?.(name), showPoster);
        setReady(true);
      })
      .catch(() => {
        if (!disposed) showPoster();
      });
    return () => {
      disposed = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [activated, showPoster]);
  useEffect(() => {
    scene.current?.update(index, playing, reduced);
  }, [index, playing, reduced, ready]);

  useEffect(() => {
    const context = audio.current;
    if (!playing || muted || !context) return;
    let stopped = false,
      source;
    if (!loops.current.has(index))
      loops.current.set(
        index,
        Promise.resolve().then(() => renderLoop(release))
      );
    loops.current
      .get(index)
      .then((buffer) => {
        if (stopped || context.state === 'closed') return;
        source = context.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(context.destination);
        source.start();
      })
      .catch(() => {
        if (!stopped) setSilent(true);
      });
    return () => {
      stopped = true;
      source?.stop();
      source?.disconnect();
    };
  }, [release, index, playing, muted]);
  useEffect(() => {
    const pauseWhenHidden = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => {
      document.removeEventListener('visibilitychange', pauseWhenHidden);
      audio.current?.close().catch(() => {});
    };
  }, []);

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
            A{release.number} <span>/</span> 03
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
            onClick={() => {
              if (muted && playing) enableAudio();
              setMuted(!muted);
            }}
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
