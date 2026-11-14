// Instruments shared by sound.js (film) and reel-sound.js (Reel). Everything is synthesized in code.
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "public");
fs.mkdirSync(OUT, { recursive: true });
const SR = 44100;
const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);
const N = (name) => { // "A3" → midi
  const m = /^([A-G])(#|b)?(-?\d)$/.exec(name);
  const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
  return 12 * (Number(m[3]) + 1) + base;
};

function makeBuffer(seconds) { const n = Math.ceil(seconds * SR); return [new Float32Array(n), new Float32Array(n)]; }
function writeWav(file, [L, R], gain = 1) {
  let peak = 0;
  for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const k = peak > 0 ? (0.89 / peak) * gain : 1;
  const data = Buffer.alloc(L.length * 4);
  for (let i = 0; i < L.length; i++) {
    data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(L[i] * k * 32767))), i * 4);
    data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(R[i] * k * 32767))), i * 4 + 2);
  }
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + data.length, 4); h.write("WAVE", 8); h.write("fmt ", 12);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24);
  h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write("data", 36); h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(path.join(OUT, file), Buffer.concat([h, data]));
}

// ---- instruments ----
// Soft pad: detuned sines, slow attack and release.
function pad(buf, t0, dur, midi, amp, pan = 0, attack = 1.6, release = 2.2) {
  const [L, R] = buf, f = hz(midi), s0 = Math.floor(t0 * SR), n = Math.floor((dur + release) * SR);
  const gl = amp * (1 - pan) / 2, gr = amp * (1 + pan) / 2;
  for (let i = 0; i < n && s0 + i < L.length; i++) {
    const t = i / SR;
    const env = t < attack ? t / attack : t < dur ? 1 : Math.max(0, 1 - (t - dur) / release);
    const lfo = 1 + 0.15 * Math.sin(2 * Math.PI * 0.18 * t);
    const v = env * env * lfo * (Math.sin(2 * Math.PI * f * t) + 0.6 * Math.sin(2 * Math.PI * f * 1.003 * t + 1) + 0.6 * Math.sin(2 * Math.PI * f * 0.997 * t + 2) + 0.12 * Math.sin(4 * Math.PI * f * t));
    L[s0 + i] += v * gl; R[s0 + i] += v * gr;
  }
}
// Piano-ish pluck: quick attack, exponential decay, a few harmonics.
function pluck(buf, t0, midi, amp, pan = 0, decay = 1.6) {
  const [L, R] = buf, f = hz(midi), s0 = Math.floor(t0 * SR), n = Math.floor(decay * 3 * SR);
  const gl = amp * (1 - pan) / 2, gr = amp * (1 + pan) / 2;
  for (let i = 0; i < n && s0 + i < L.length; i++) {
    const t = i / SR, env = Math.min(1, t / 0.004) * Math.exp(-t / decay * 2.2);
    const v = env * (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(4 * Math.PI * f * t) * Math.exp(-t * 3) + 0.12 * Math.sin(6 * Math.PI * f * t) * Math.exp(-t * 6));
    L[s0 + i] += v * gl; R[s0 + i] += v * gr;
  }
}
// Soft kick: pitch-dropping sine thump.
function kick(buf, t0, amp) {
  const [L, R] = buf, s0 = Math.floor(t0 * SR), n = Math.floor(0.45 * SR);
  let ph = 0;
  for (let i = 0; i < n && s0 + i < L.length; i++) {
    const t = i / SR, f = 48 + 70 * Math.exp(-t * 28);
    ph += 2 * Math.PI * f / SR;
    const v = Math.sin(ph) * Math.exp(-t * 7) * amp;
    L[s0 + i] += v; R[s0 + i] += v;
  }
}
// Filtered noise sweep (riser / whoosh).
function sweep(buf, t0, dur, amp, rising = true) {
  const [L, R] = buf, s0 = Math.floor(t0 * SR), n = Math.floor(dur * SR);
  let lpL = 0, lpR = 0;
  for (let i = 0; i < n && s0 + i < L.length; i++) {
    const p = i / n, cut = rising ? 0.01 + 0.25 * p * p : 0.26 - 0.25 * p;
    lpL += cut * ((Math.random() * 2 - 1) - lpL); lpR += cut * ((Math.random() * 2 - 1) - lpR);
    const env = rising ? Math.pow(p, 1.6) * (p > 0.96 ? (1 - p) / 0.04 : 1) : Math.sin(Math.PI * p);
    L[s0 + i] += lpL * env * amp; R[s0 + i] += lpR * env * amp;
  }
}
// Simple reverb (Schroeder: 4 combs + 2 allpasses), mixed in.
function reverb([L, R], mix = 0.28) {
  const combs = [1557, 1617, 1491, 1422], aps = [225, 556];
  const run = (x, spread) => {
    const out = new Float32Array(x.length);
    for (const d0 of combs) {
      const d = d0 + spread, buf = new Float32Array(d); let idx = 0, lp = 0;
      for (let i = 0; i < x.length; i++) { const y = buf[idx]; lp = y * 0.8 + lp * 0.2; buf[idx] = x[i] + lp * 0.84; idx = (idx + 1) % d; out[i] += y / 4; }
    }
    for (const d of aps) {
      const buf = new Float32Array(d); let idx = 0;
      for (let i = 0; i < out.length; i++) { const b = buf[idx], y = -out[i] + b; buf[idx] = out[i] + b * 0.5; idx = (idx + 1) % d; out[i] = y; }
    }
    return out;
  };
  const wl = run(L, 0), wr = run(R, 23);
  for (let i = 0; i < L.length; i++) { L[i] = L[i] * (1 - mix) + wl[i] * mix; R[i] = R[i] * (1 - mix) + wr[i] * mix; }
}

module.exports = { SR, hz, N, makeBuffer, writeWav, pad, pluck, kick, sweep, reverb };
