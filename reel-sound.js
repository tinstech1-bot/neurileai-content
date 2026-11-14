// Reel soundtrack (node reel-sound.js → public/reel-music.wav), timed from src/reel-timeline.json:
// tense pad + ticking clock → dip after "someone else" → riser into "Now imagine" →
// confident 100 bpm pulse for the features → bright resolve on the call to action.
const TL = require("./src/reel-timeline.json");
const { N, makeBuffer, writeWav, pad, pluck, kick, sweep, reverb } = require("./soundlib");

const T = (id) => TL.beats[id].start, E = (id) => TL.beats[id].end;
const end = TL.duration + 0.5;
const m = makeBuffer(end);

// 1) Night tension: low A minor pad + a soft ticking clock.
const turn = T("r4");
for (const [j, n] of ["A2", "E3", "C4", "B3"].entries()) pad(m, 0, turn - 0.4, N(n), 0.085, j % 2 ? 0.35 : -0.35, 1.0, 1.4);
for (let t = 0.2; t < E("r3"); t += 0.5) pluck(m, t, N(t % 1 < 0.5 ? "E6" : "B5"), 0.05, t % 1 < 0.5 ? 0.3 : -0.3, 0.05);
for (const [k, n] of ["E5", "C5", "A4"].entries()) pluck(m, T("r2") + k * 1.2, N(n), 0.12, k % 2 ? 0.4 : -0.4, 2.0);

// 2) Riser into the light.
sweep(m, turn - 0.7, 2.2, 0.55, true);

// 3) Features: warm, confident pulse — C · G · Am · F at 100 bpm.
const beat = 60 / 100, bar = beat * 4;
const prog = [["C3", "G3", "B3", "E4"], ["G2", "D3", "B3", "D4"], ["A2", "E3", "G3", "C4"], ["F2", "C3", "A3", "E4"]];
const arps = [["C5", "E5", "G5", "B5"], ["B4", "D5", "G5", "D5"], ["A4", "C5", "E5", "G5"], ["A4", "C5", "F5", "E5"]];
const f0 = E("r4") - 0.2, f1 = T("r12") + 0.2;
let i = 0;
for (let t = f0; t < f1; t += bar, i++) {
  const c = i % 4, grow = Math.min(1, 0.55 + i * 0.15);
  for (const [j, n] of prog[c].entries()) pad(m, t, bar, N(n), 0.07 * grow, j % 2 ? 0.3 : -0.3, 0.25, 0.9);
  pad(m, t, bar, N(prog[c][0]) - 12, 0.09 * grow, 0, 0.05, 0.5);
  for (let k = 0; k < 8; k++) pluck(m, t + (k * beat) / 2, N(arps[c][k % 4]), 0.06 * grow, k % 2 ? 0.45 : -0.45, 0.6);
  for (let k = 0; k < 4; k++) kick(m, t + k * beat, k === 0 ? 0.38 : 0.28);
}
// 4) Resolve: C major 9 + sparkle.
for (const [j, n] of ["C3", "G3", "B3", "D4", "E4"].entries()) pad(m, f1 - 0.3, end - f1, N(n), 0.08, j % 2 ? 0.4 : -0.4, 0.6, 2.2);
for (const [k, n] of ["E5", "G5", "B5", "D6", "E6"].entries()) pluck(m, f1 + k * 0.14, N(n), 0.1, k % 2 ? 0.4 : -0.4, 2.2);

reverb(m, 0.3);
writeWav("reel-music.wav", m, 1);
console.log("Reel music ready");
