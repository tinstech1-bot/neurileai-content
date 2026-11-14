// Voice-over: one clip per line of script.json (OpenAI text-to-speech), joined into public/voice.wav,
// plus src/timeline.json (when each line starts) that the Remotion scenes are timed from.
// Run: node voice.js   (clips that already exist are reused, so re-runs only pay for changed lines)
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
require("../../node_modules/dotenv").config({ path: path.join(__dirname, "..", "..", ".env"), quiet: true });

// node voice.js [script file]  (default script.json; the Reel uses reel-script.json)
const script = JSON.parse(fs.readFileSync(path.join(__dirname, process.argv[2] || "script.json"), "utf8"));
const OUT = { voice: "voice.wav", timeline: "timeline.json", ...(script.out || {}) };
const CLIPS = path.join(__dirname, "build", "clips");
fs.mkdirSync(CLIPS, { recursive: true });
fs.mkdirSync(path.join(__dirname, "public"), { recursive: true });

const RATE = 24000; // OpenAI "pcm" = 24 kHz, 16-bit, mono
const GAP = { beat: 0.35, dialogue: 0.35, scene: 0.8, start: 0.8, end: 3.5, ...(script.gaps || {}) };

async function speak(beat) {
  const v = script.voices[beat.voice || "narrator"];
  const hash = crypto.createHash("md5").update(JSON.stringify([v, beat.text])).digest("hex").slice(0, 10);
  const file = path.join(CLIPS, `${beat.id}-${hash}.pcm`);
  if (fs.existsSync(file)) return fs.readFileSync(file);
  const res = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: "gpt-4o-mini-tts", voice: v.voice, input: beat.text, instructions: v.instructions, response_format: "pcm" })
  });
  if (!res.ok) throw new Error(`Voice for ${beat.id} failed: ${await res.text()}`);
  const pcm = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(file, pcm);
  console.log(`  made ${beat.id} (${(pcm.length / 2 / RATE).toFixed(1)}s)`);
  return pcm;
}
const silence = (s) => Buffer.alloc(Math.round(s * RATE) * 2);

(async () => {
  const parts = [silence(GAP.start)];
  let t = GAP.start;
  const timeline = { scenes: [], beats: {} };
  for (const [si, scene] of script.scenes.entries()) {
    if (si > 0) { parts.push(silence(GAP.scene)); t += GAP.scene; }
    const sceneStart = t;
    for (const [bi, beat] of scene.beats.entries()) {
      if (bi > 0) {
        const prev = scene.beats[bi - 1];
        const gap = (prev.pauseAfter || 0) + (beat.voice || prev.voice ? GAP.dialogue : GAP.beat);
        parts.push(silence(gap)); t += gap;
      }
      const pcm = await speak(beat);
      const seconds = pcm.length / 2 / RATE;
      timeline.beats[beat.id] = { start: +t.toFixed(3), end: +(t + seconds).toFixed(3), voice: beat.voice || "narrator", text: beat.text };
      parts.push(pcm); t += seconds;
    }
    const last = scene.beats[scene.beats.length - 1];
    if (last.pauseAfter) { parts.push(silence(last.pauseAfter)); t += last.pauseAfter; }
    timeline.scenes.push({ id: scene.id, start: +sceneStart.toFixed(3), end: +t.toFixed(3) });
  }
  parts.push(silence(GAP.end)); t += GAP.end;
  timeline.duration = +t.toFixed(3);

  const data = Buffer.concat(parts);
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + data.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(RATE, 24); h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(data.length, 40);
  fs.writeFileSync(path.join(__dirname, "public", OUT.voice), Buffer.concat([h, data]));
  fs.writeFileSync(path.join(__dirname, "src", OUT.timeline), JSON.stringify(timeline, null, 2));
  console.log(`Voice-over ready: ${Math.floor(t / 60)}m ${Math.round(t % 60)}s`);
})().catch((e) => { console.error(e.message); process.exit(1); });
