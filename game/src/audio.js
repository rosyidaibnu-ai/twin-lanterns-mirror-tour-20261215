// audio.js — tiny WebAudio synth: chimes, a soft thud, a win arpeggio.
let ctx = null, muted = false;
export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.12, delay = 0, slide = 0) {
  if (muted) return;
  const a = ac(); if (!a) return;
  const t = a.currentTime + delay;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.05);
}
export const sfx = {
  found(streak = 1) { const base = 660 + Math.min(streak, 8) * 55; tone(base, .28, 'sine', .14); tone(base * 1.5, .34, 'sine', .1, .07); },
  miss() { tone(150, .22, 'triangle', .12, 0, -60); },
  hint() { tone(990, .2, 'sine', .08); tone(1320, .26, 'sine', .07, .09); },
  click() { tone(520, .08, 'triangle', .06); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, .42, 'sine', .13, i * .11)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, .4, 'triangle', .1, i * .14)); },
};
