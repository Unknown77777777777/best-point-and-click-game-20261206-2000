// audio-storm.js — every sound is made on the spot with WebAudio:
// rain hiss, wooden clicks, a fog bell, creaking brass, a struck match.
// Nothing starts until the player's first click or key press.

let context = null;
let masterGain = null;
let rainGain = null;

export function wakeStormAudio(state) {
  if (context) {
    if (context.state === 'suspended') context.resume();
    return;
  }
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return;
  context = new AudioCtor();
  masterGain = context.createGain();
  masterGain.gain.value = state.muted ? 0 : 0.9;
  masterGain.connect(context.destination);
  startRainHiss();
}

function startRainHiss() {
  const seconds = 2;
  const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = last * 0.72 + white * 0.28; // soften into wind-and-rain wash
    data[i] = last * 0.8;
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  rainGain = context.createGain();
  rainGain.gain.value = 0.05;
  source.connect(filter).connect(rainGain).connect(masterGain);
  source.start();
}

export function setStormMuted(state) {
  if (masterGain) masterGain.gain.value = state.muted ? 0 : 0.9;
}

function tone(freqFrom, freqTo, seconds, type, volume, delay) {
  if (!context) return;
  const start = context.currentTime + (delay || 0);
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqFrom, start);
  osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqTo), start + seconds);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  osc.connect(gain).connect(masterGain);
  osc.start(start);
  osc.stop(start + seconds + 0.05);
}

function noiseBurst(seconds, filterFreq, volume, delay) {
  if (!context) return;
  const start = context.currentTime + (delay || 0);
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * seconds), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const source = context.createBufferSource();
  source.buffer = buffer;
  const filter = context.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = filterFreq;
  const gain = context.createGain();
  gain.gain.value = volume;
  source.connect(filter).connect(gain).connect(masterGain);
  source.start(start);
}

export function playWoodenClick() { tone(420, 180, 0.09, 'triangle', 0.18); noiseBurst(0.05, 1800, 0.1); }
export function playPocketJingle() { tone(1560, 1560, 0.12, 'sine', 0.08); tone(2090, 2090, 0.16, 'sine', 0.06, 0.07); }
export function playCabinetCreak() { tone(140, 90, 0.45, 'sawtooth', 0.05); noiseBurst(0.3, 500, 0.06); }
export function playOilGlug() { tone(300, 120, 0.3, 'sine', 0.14); tone(240, 100, 0.3, 'sine', 0.12, 0.22); }
export function playMatchStrike() { noiseBurst(0.18, 3200, 0.22); tone(880, 1320, 0.25, 'sine', 0.05, 0.1); }
export function playDampFizzle() { noiseBurst(0.35, 2400, 0.12); tone(500, 160, 0.3, 'sine', 0.05); }
export function playMirrorCreak() { tone(220, 340, 0.4, 'sawtooth', 0.045); tone(110, 150, 0.4, 'triangle', 0.08); }
export function playWheelRatchet() {
  for (let i = 0; i < 6; i++) noiseBurst(0.05, 1200, 0.14, i * 0.14);
  tone(98, 98, 0.9, 'triangle', 0.12);
}
export function playFogBell() {
  tone(392, 390, 1.6, 'sine', 0.22);
  tone(587, 585, 1.1, 'sine', 0.08);
  tone(392, 390, 1.6, 'sine', 0.16, 0.85);
}
export function playGullSquawk(kind) {
  if (kind) { tone(1250, 900, 0.16, 'square', 0.035); tone(1400, 1050, 0.14, 'square', 0.03, 0.18); }
  else { tone(1600, 700, 0.28, 'square', 0.05); tone(1700, 650, 0.3, 'square', 0.05, 0.3); }
}
export function playRadioStatic() { noiseBurst(0.22, 2800, 0.07); }
export function playEndingChord() {
  tone(262, 262, 1.8, 'sine', 0.12);
  tone(330, 330, 1.8, 'sine', 0.1, 0.15);
  tone(392, 392, 2.0, 'sine', 0.1, 0.3);
  tone(523, 523, 2.2, 'sine', 0.09, 0.5);
}
