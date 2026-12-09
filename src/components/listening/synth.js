// Render two bars ahead of time. The browser can loop the buffer on its audio
// clock while the page scrolls or the display goes to sleep.
export function renderLoop(release) {
  const beat = 60 / release.bpm;
  const duration = beat * 8;
  const rate = 32000;
  const context = new OfflineAudioContext(2, Math.round(duration * rate), rate);
  const master = context.createGain();
  master.gain.value = 0.6;
  master.connect(context.destination);

  function note(type, frequency, when, length, amplitude, pan = 0, drop = 0) {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const stereo = context.createStereoPanner();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, when);
    if (drop) oscillator.frequency.exponentialRampToValueAtTime(drop, when + length * 0.8);
    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.exponentialRampToValueAtTime(amplitude, when + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, when + length);
    stereo.pan.value = pan;
    oscillator.connect(envelope).connect(stereo).connect(master);
    oscillator.start(when);
    oscillator.stop(when + length);
  }
  const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
  for (let i = 0; i < 16; i++) {
    const when = (i * beat) / 2;
    const degree = release.motif[i % 8];
    if (i % 4 === 0) note('sine', 112, when, 0.19, 0.28, 0, 42);
    if (i % 2 === 0)
      note('sine', hz(release.root - 12 + (i >= 8 ? 5 : 0)), when, beat * 0.76, 0.22);
    if (i % 4 !== 2) {
      const frequency = hz(release.root + 12 + degree);
      note('triangle', frequency, when + 0.018, beat * 0.73, 0.105, i % 2 ? 0.33 : -0.3);
      note('sine', frequency * 2, when + 0.022, 0.12, 0.055);
      if (when + beat < duration)
        note('sine', frequency, when + beat * 0.75, beat * 0.36, 0.035, -0.45);
    }
    if (i % 2) note('triangle', 5860, when, 0.039, 0.018, 0.5, 1800);
  }
  return context.startRendering();
}
