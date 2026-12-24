/** Small synthesised sound effects, so no audio files are needed for the interface. */
let context: AudioContext | undefined;
let muted = false;

export function setSfxMuted(value: boolean) {
  muted = value;
}

function tone(frequency: number, start: number, length: number, volume: number, type: OscillatorType = 'sine') {
  if (!context) return;
  const osc = context.createOscillator();
  const gain = context.createGain();
  const t = context.currentTime + start;
  osc.type = type;
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(context.destination);
  osc.start(t);
  osc.stop(t + length);
}

function play(score: () => void) {
  if (muted) return;
  try {
    context ??= new AudioContext();
    void context.resume();
    score();
  } catch {
    // No Web Audio: the visual feedback is enough.
  }
}

export const sfx = {
  /** Service bell: the sound of a good answer. */
  bell: () => play(() => {
    tone(2093, 0, 0.9, 0.09);
    tone(4186, 0, 0.5, 0.035);
    tone(5588, 0, 0.25, 0.02);
  }),
  miss: () => play(() => {
    tone(196, 0, 0.18, 0.1, 'triangle');
    tone(147, 0.1, 0.24, 0.1, 'triangle');
  }),
  tap: () => play(() => tone(880, 0, 0.05, 0.03, 'triangle')),
  lift: () => play(() => {
    [523, 784, 1047, 1568].forEach((f, i) => tone(f, i * 0.07, 0.5, 0.05));
  }),
  finale: () => play(() => {
    [1047, 1319, 1568, 2093, 2637].forEach((f, i) => tone(f, i * 0.09, 0.8, 0.06));
  }),
};
