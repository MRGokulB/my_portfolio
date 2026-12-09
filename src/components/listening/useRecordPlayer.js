import { useEffect, useRef, useState } from 'react';
import { releases } from './records';
import { renderLoop } from './synth';

export default function useRecordPlayer() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [silent, setSilent] = useState(false);
  const [activated, setActivated] = useState(false);
  const audio = useRef(null);
  const loops = useRef(new Map());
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
      setPlaying((wasPlaying) => !wasPlaying);
    } else {
      const offset = name === 'next' ? 1 : -1;
      setIndex((i) => (i + offset + releases.length) % releases.length);
    }
  };

  function toggleMute() {
    if (muted && playing) enableAudio();
    setMuted(!muted);
  }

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

  return { index, release, playing, muted, silent, activated, action, cue: setIndex, toggleMute };
}
