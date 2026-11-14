// Music for the 4 Instagram reels (node ig-sound.js → public/ig-*.wav). Timings match src/ig/Reels.tsx.
const { SR, N, makeBuffer, writeWav, pad, pluck, kick, sweep, reverb } = require("./soundlib");

// Short noise burst (hi-hat / clap).
function hat(buf, t0, amp, len = 0.05, pan = 0) {
  const [L, R] = buf, s0 = Math.floor(t0 * SR), n = Math.floor(len * SR);
  let prev = 0;
  for (let i = 0; i < n && s0 + i < L.length; i++) {
    const w = Math.random() * 2 - 1, hp = w - prev; prev = w;
    const v = hp * Math.exp(-i / n * 5) * amp;
    L[s0 + i] += v * (1 - pan) / 2; R[s0 + i] += v * (1 + pan) / 2;
  }
}
const bass = (m, t, note, len, amp) => pad(m, t, len, N(note), amp, 0, 0.01, 0.15);

// ---------- 1) Office party (16 s): party 0–3.6 → silence + ping → light pulse 5.2–11.5 → party again ----------
{
  const m = makeBuffer(16.5), bpm = 124, b = 60 / bpm;
  const party = (a, z, amp) => {
    const chords = [["A2", "E4", "A4", "C5"], ["F2", "C4", "F4", "A4"], ["C3", "E4", "G4", "C5"], ["G2", "D4", "G4", "B4"]];
    let i = 0;
    for (let t = a; t < z - 0.05; t += b, i++) {
      kick(m, t, 0.9 * amp); hat(m, t + b / 2, 0.25 * amp, 0.05, i % 2 ? 0.4 : -0.4);
      if (i % 2) hat(m, t, 0.35 * amp, 0.12);
      const c = chords[Math.floor(i / 4) % 4];
      bass(m, t, c[0], b * 0.8, 0.22 * amp);
      for (let k = 1; k < 4; k++) pluck(m, t + (k - 1) * b / 3, N(c[k]), 0.05 * amp, k % 2 ? 0.4 : -0.4, 0.35);
    }
  };
  party(0, 3.6, 1);
  pluck(m, 3.9, N("E6"), 0.25, 0, 1.2); pluck(m, 4.05, N("B6"), 0.18, 0, 1.2);     // phone ping in the quiet
  for (const [j, n] of ["A3", "E4", "C5"].entries()) pad(m, 5.2, 6.3, N(n), 0.05, j - 1, 0.6, 0.8);
  for (let t = 5.4; t < 11.4; t += 0.5) pluck(m, t, N(["E5", "A5", "C6", "B5"][Math.round(t * 2) % 4]), 0.05, 0, 0.4);
  sweep(m, 10.6, 1.0, 0.4, true);
  party(11.5, 16, 1.05);
  reverb(m, 0.18); writeWav("ig-party.wav", m, 0.9);
}

// ---------- 2) Lost leads (16 s): tense ticks, a falling "leak" note per card, bright resolve at 12 ----------
{
  const m = makeBuffer(16.5);
  for (const [j, n] of ["D3", "A3", "F4"].entries()) pad(m, 0, 11.8, N(n), 0.07, j - 1, 1.0, 1.2);
  for (let t = 0.2; t < 11.8; t += 0.5) pluck(m, t, N(t % 1 < 0.5 ? "D6" : "A5"), 0.04, t % 1 < 0.5 ? 0.3 : -0.3, 0.06);
  [3.6, 5.3, 7.0, 8.7, 10.4].forEach((t, k) => { pluck(m, t, N(["A5", "G5", "F5", "E5", "D5"][k]), 0.16, 0, 0.9); pluck(m, t + 0.18, N(["E5", "D5", "C5", "B4", "A4"][k]), 0.12, 0, 0.9); });
  sweep(m, 11.0, 1.0, 0.45, true);
  const prog = [["D3", "A3", "D4", "F#4"], ["G2", "D3", "B3", "G4"], ["A2", "E3", "C#4", "A4"]];
  for (let k = 0; k < 3; k++) for (const [j, n] of prog[k].entries()) pad(m, 12 + k * 1.4, 1.5, N(n), 0.07, j % 2 ? 0.3 : -0.3, 0.1, 1.0);
  for (let k = 0; k < 8; k++) pluck(m, 12 + k * 0.5, N(["D5", "F#5", "A5", "D6", "B5", "G5", "C#6", "A5"][k]), 0.08, k % 2 ? 0.4 : -0.4, 0.6);
  reverb(m, 0.25); writeWav("ig-leaks.wav", m, 0.85);
}

// ---------- 3) Sunday lunch (15 s): warm, light, 96 bpm; small "sad" dip at 8; bright resolve at 10 ----------
{
  const m = makeBuffer(15.5), b = 60 / 96;
  const prog = [["C3", "E4", "G4"], ["A2", "E4", "A4"], ["F2", "F4", "A4"], ["G2", "D4", "B4"]];
  let i = 0;
  for (let t = 0; t < 9.8; t += b, i++) {
    const c = prog[Math.floor(i / 4) % 4];
    if (i % 4 === 0) for (const [j, n] of c.entries()) pad(m, t, b * 4, N(n), 0.05, j - 1, 0.3, 0.8);
    pluck(m, t, N(c[1]) + 12, 0.06, -0.3, 0.5); pluck(m, t + b / 2, N(c[2]) + 12, 0.05, 0.3, 0.5);
    if (i % 2 === 0) kick(m, t, 0.35);
  }
  pluck(m, 8.0, N("E5"), 0.14, 0, 1.0); pluck(m, 8.3, N("C5"), 0.12, 0, 1.2);            // "booked elsewhere"
  sweep(m, 9.2, 0.8, 0.35, true);
  for (const [j, n] of ["C3", "G3", "E4", "C5"].entries()) pad(m, 10, 5, N(n), 0.07, j % 2 ? 0.3 : -0.3, 0.1, 1.2);
  for (let k = 0; k < 9; k++) pluck(m, 10 + k * 0.45, N(["C5", "E5", "G5", "C6", "G5", "E5", "D5", "E5", "C6"][k]), 0.08, k % 2 ? 0.4 : -0.4, 0.7);
  reverb(m, 0.24); writeWav("ig-lunch.wav", m, 0.85);
}

// ---------- 4) Neuri learns Instagram (13 s): lo-fi build, "waiting" loop 4.6–9, bright end ----------
{
  const m = makeBuffer(13.5), b = 60 / 88;
  for (const [j, n] of ["E3", "B3", "G4"].entries()) pad(m, 0, 9, N(n), 0.06, j - 1, 0.8, 1.0);
  [1.0, 2.2, 3.4].forEach((t, k) => { pluck(m, t, N(["E5", "G5", "B5"][k]), 0.15, 0, 0.8); pluck(m, t + 0.12, N(["B5", "D6", "E6"][k]), 0.1, 0, 0.8); });
  for (let t = 4.6; t < 9; t += b / 2) pluck(m, t, N(Math.round(t / (b / 2)) % 2 ? "B4" : "A4"), 0.05, 0, 0.25);   // tapping foot
  for (let t = 4.6; t < 9; t += b) kick(m, t, 0.25);
  sweep(m, 8.3, 0.8, 0.35, true);
  for (const [j, n] of ["G2", "D3", "B3", "G4"].entries()) pad(m, 9, 4, N(n), 0.07, j % 2 ? 0.3 : -0.3, 0.1, 1.0);
  for (let k = 0; k < 8; k++) pluck(m, 9 + k * 0.42, N(["G5", "B5", "D6", "G6", "D6", "B5", "C6", "D6"][k]), 0.08, k % 2 ? 0.4 : -0.4, 0.6);
  reverb(m, 0.25); writeWav("ig-learn.wav", m, 0.85);
}
console.log("wrote public/ig-party.wav, ig-leaks.wav, ig-lunch.wav, ig-learn.wav");
