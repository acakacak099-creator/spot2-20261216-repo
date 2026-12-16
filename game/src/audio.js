// Tiny WebAudio chimes — no audio files, everything is synthesised.
let ctx = null;

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ctx.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(ctx.currentTime + at);
  osc.stop(ctx.currentTime + at + dur);
}

export function chimeFound(streak) {
  const base = 660 + Math.min(streak, 8) * 40;
  tone(base, 0, 0.22);
  tone(base * 1.5, 0.09, 0.3);
}

export function buzzWrong() {
  tone(160, 0, 0.2, 'square', 0.05);
  tone(120, 0.08, 0.24, 'square', 0.05);
}

export function sparkleHint() {
  tone(1180, 0, 0.16);
  tone(1560, 0.1, 0.22);
}

export function fanfareWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.42));
}
