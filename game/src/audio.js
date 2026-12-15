// audio.js — tiny WebAudio chimes, synthesized live; no sound files needed.

let audioContext = null;
let muted = false;

function ensureContext() {
  if (!audioContext) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function tone(frequency, startOffset, duration, type = 'sine', volume = 0.16) {
  if (muted) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function playFindChime(streak) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.14);
}

export function playMissBuzz() {
  tone(150, 0, 0.22, 'square', 0.07);
  tone(118, 0.05, 0.26, 'square', 0.06);
}

export function playHintSparkle() {
  tone(1180, 0, 0.16, 'triangle', 0.12);
  tone(1560, 0.08, 0.22, 'triangle', 0.1);
}

export function playCompleteFanfare() {
  [523, 659, 784, 1046].forEach((note, i) => tone(note, i * 0.13, 0.42, 'triangle', 0.16));
  tone(1318, 0.55, 0.6, 'sine', 0.14);
}

export function playTimeUp() {
  tone(392, 0, 0.3, 'triangle', 0.14);
  tone(311, 0.24, 0.45, 'triangle', 0.14);
}

export function toggleMuted() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
