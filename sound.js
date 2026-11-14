// Soundtrack + sound effects, composed in code (no copyright issues).
//   node sound.js   → public/music.wav and public/sfx-*.wav
// The music follows the story in src/timeline.json:
//   night (sad, sparse) → near-silence on the painful line → riser on "Now imagine" →
//   warm, confident pulse for the tour → calm resolve for the ending.
const TL = require("./src/timeline.json");

const { SR, N, makeBuffer, writeWav, pad, pluck, kick, sweep, reverb } = require("./soundlib");

// ---- the score ----
const T = (id) => TL.beats[id].start, S = (id) => TL.scenes.find((s) => s.id === id);
const end = TL.duration + 1;
const music = makeBuffer(end);

// 1) Night: A minor (add9) pad + sparse, lonely piano notes.
const night0 = 0, night1 = T("t1");
const nightChords = [["A2", "E3", "B3", "C4"], ["F2", "C3", "G3", "A3"], ["A2", "E3", "B3", "C4"], ["E2", "B2", "G#3", "B3"]];
for (let t = night0, i = 0; t < night1; t += 8, i++) {
  const quiet = t + 8 > T("p2") + 3 && t < TL.beats.p2.end + 1.6; // the painful moment
  for (const [j, n] of nightChords[i % 4].entries()) pad(music, t, 8, N(n), quiet ? 0.035 : 0.09, j % 2 ? 0.35 : -0.35);
}
const lonely = ["E5", "C5", "A4", "B4", "E5", "G4"];
for (let t = 1.4, i = 0; t < night1 - 1; t += 3.3 + (i % 3) * 0.7, i++) {
  if (t > TL.beats.p2.end - 0.5 && t < TL.beats.p2.end + 2.2) continue; // silence after "answered first"
  pluck(music, t, N(lonely[i % lonely.length]), 0.16, i % 2 ? 0.5 : -0.5, 2.4);
}
// 2) Turn: riser into the light.
sweep(music, T("t1") - 0.6, 2.4, 0.5, true);

// 3) Tour: warm progression at 92 bpm — C maj7 · G · A m7 · F maj7 — pad + arpeggio + soft pulse.
const bpm = 92, beat = 60 / bpm, bar = beat * 4;
const tour0 = T("t2") - 0.1, tour1 = S("setup").end;
const prog = [["C3", "G3", "B3", "E4"], ["G2", "D3", "B3", "D4"], ["A2", "E3", "G3", "C4"], ["F2", "C3", "A3", "E4"]];
const arps = [["C5", "E5", "G5", "B5"], ["B4", "D5", "G5", "D5"], ["A4", "C5", "E5", "G5"], ["A4", "C5", "F5", "E5"]];
let barIdx = 0;
for (let t = tour0; t < tour1; t += bar, barIdx++) {
  const c = barIdx % 4, fadeIn = Math.min(1, barIdx / 2 + 0.4);
  for (const [j, n] of prog[c].entries()) pad(music, t, bar, N(n), 0.07 * fadeIn, j % 2 ? 0.3 : -0.3, 0.4, 1.2);
  pad(music, t, bar, N(prog[c][0]) - 12, 0.08 * fadeIn, 0, 0.1, 0.6); // bass
  for (let k = 0; k < 8; k++) pluck(music, t + k * beat / 2, N(arps[c][k % 4]), 0.055 * fadeIn, (k % 2 ? 0.45 : -0.45), 0.7);
  if (barIdx >= 2) for (let k = 0; k < 4; k++) kick(music, t + k * beat, 0.32 * (k === 0 ? 1 : 0.7));
}
// 4) Ending: back to calm, resolving on C major 9.
const cta0 = S("cta").start - 0.6;
for (const [j, n] of ["C3", "G3", "B3", "D4", "E4"].entries()) pad(music, cta0, end - cta0 - 3, N(n), 0.075, j % 2 ? 0.4 : -0.4, 2.2, 3);
for (const [k, n] of ["E5", "G5", "B5", "D6"].entries()) pluck(music, T("e3") + 0.4 + k * 0.32, N(n), 0.09, k % 2 ? 0.4 : -0.4, 2.8);

reverb(music, 0.32);
writeWav("music.wav", music, 1);

// ---- sound effects ----
function sfx(file, seconds, draw) { const b = makeBuffer(seconds); draw(b); writeWav(file, b, 0.9); }
// Notification ding (two bright tones).
sfx("sfx-ding.wav", 1.2, (b) => { pluck(b, 0, N("E6"), 0.5, -0.1, 0.5); pluck(b, 0.09, N("B6"), 0.45, 0.1, 0.6); });
// Message sent "pop".
sfx("sfx-pop.wav", 0.4, (b) => { pluck(b, 0, N("A5"), 0.4, 0, 0.12); pluck(b, 0.03, N("E6"), 0.3, 0, 0.1); });
// Typing: soft key clicks.
sfx("sfx-type.wav", 1.1, ([L, R]) => {
  for (let k = 0; k < 7; k++) {
    const s0 = Math.floor((0.05 + k * 0.14 + (k % 3) * 0.02) * SR);
    for (let i = 0; i < 600; i++) { const v = (Math.random() * 2 - 1) * Math.exp(-i / 90) * 0.4; L[s0 + i] += v; R[s0 + i] += v; }
  }
});
// Whoosh (scene change) and a "rewind" (reverse whoosh).
sfx("sfx-whoosh.wav", 1.0, (b) => sweep(b, 0, 0.95, 0.9, false));
sfx("sfx-rewind.wav", 1.6, (b) => { sweep(b, 0, 1.5, 0.9, true); });
// Phone ring: soft marimba arpeggio, twice.
sfx("sfx-ring.wav", 2.6, (b) => { for (const r of [0, 1.1]) ["E5", "G#5", "B5", "E6"].forEach((n, k) => pluck(b, r + k * 0.09, N(n), 0.4, 0, 0.35)); });
// Success chime.
sfx("sfx-success.wav", 1.6, (b) => ["C5", "E5", "G5", "C6"].forEach((n, k) => pluck(b, k * 0.07, N(n), 0.35, k % 2 ? 0.3 : -0.3, 0.8)));
console.log("Music and sound effects ready in public/");
