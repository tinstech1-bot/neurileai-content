// Renders autopilot posts from JSON (used by the GitHub job and for local tests).
//   node render-post.js <posts.json> <outDir> [--preview]
// posts.json = [{ id, kind: "reel", template, data } | { id, kind: "carousel", slides }]
// Output per post: <id>.mp4 + <id>-cover.jpg (reel) or <id>-1.jpg … (carousel).  --preview = a few small stills only.
// A post that can't be rendered is skipped (its half-made files are removed) and the others are still made.
// Exits with an error only when every post failed.
const fs = require("fs");
const path = require("path");
const { bundle } = require("@remotion/bundler");
const { renderStill, renderMedia, selectComposition } = require("@remotion/renderer");

const CHROME = process.env.CHROME_PATH || ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
const COVER_AT = { chatStory: 2.6, versus: 9.2, leak: 2.6, checklist: 7.6, tips: 9.2, meme: 3.0 }; // versus, tips, checklist: once everything is on screen (earlier = an almost empty cover)
const PREVIEW_AT = { chatStory: [2.6, 8, 14], versus: [1.2, 7.5, 12], leak: [2.6, 8, 13.5], checklist: [6.5, 10.5], tips: [1.5, 8, 13.5], meme: [3.5] };

// Chat lines must be {"from":"c"|"a","text":...} or a booking card {"booked":...,"when":...}. The planner sometimes
// wrote plain text or {"from":"booked"}, and one such post crashed the whole job: nothing was posted from 25 Nov to
// 4 Dec 2026. Fix the shapes we can be sure about (same rules as repairPost on the server) and refuse the rest.
function chatLine(l) {
  if (typeof l === "string" && l.trim().startsWith("{")) {
    try { l = JSON.parse(l); } catch { return l; }
  }
  if (!l || typeof l !== "object" || Array.isArray(l)) return l;
  const str = (v) => (typeof v === "string" ? v.trim() : "");
  const from = str(l.from).toLowerCase();
  if (str(l.booked) || from === "booked" || from === "booking") {
    const booked = str(l.booked) || str(l.text) || (/book/i.test(str(l.when)) ? str(l.when) : "") || "Call booked";
    return { booked, when: str(l.when).toLowerCase() === booked.toLowerCase() ? "" : str(l.when) };
  }
  if (/^(c|customer|user|client|lead)$/.test(from)) return { from: "c", text: str(l.text) };
  if (/^(a|ai|neuri|assistant|agent|bot|business)$/.test(from)) return { from: "a", text: str(l.text) };
  return l;
}
const isChatLine = (l) => !!l && typeof l === "object" && (((l.from === "c" || l.from === "a") && typeof l.text === "string" && l.text.trim() !== "") || (typeof l.booked === "string" && l.booked.trim() !== "" && typeof l.when === "string"));

function checkChats(post) {
  if (post.kind !== "reel" || !post.data || typeof post.data !== "object") return post;
  const data = { ...post.data };
  for (const k of ["chat", "aChat", "bChat"]) {
    if (!(k in data)) continue;
    if (!Array.isArray(data[k])) throw new Error(`"${k}" is not a list`);
    data[k] = data[k].map(chatLine);
    const bad = data[k].find((l) => !isChatLine(l));
    if (bad !== undefined) throw new Error(`a line in "${k}" has the wrong shape: ${JSON.stringify(bad).slice(0, 80)}`);
  }
  if (post.template === "chatStory" && !Array.isArray(data.chat)) throw new Error('chatStory needs "chat"');
  if (post.template === "versus" && !(Array.isArray(data.aChat) && Array.isArray(data.bChat))) throw new Error('versus needs "aChat" and "bChat"');
  return { ...post, data };
}

async function renderPost(post, serveUrl, outDir, preview) {
  const { id, ...props } = post;
  const opts = { serveUrl, browserExecutable: CHROME || undefined, inputProps: props };
  const composition = await selectComposition({ ...opts, id: "IgAuto" });
  if (props.kind === "carousel") {
    for (let f = 0; f < composition.durationInFrames; f++) {
      await renderStill({ ...opts, composition, frame: f, output: path.join(outDir, `${id}-${f + 1}.jpg`), imageFormat: "jpeg", jpegQuality: 93, scale: preview ? 0.5 : 1 });
    }
    console.log("✓", id, `${composition.durationInFrames} slides`);
    return;
  }
  if (preview) {
    for (const s of PREVIEW_AT[props.template] || [2]) await renderStill({ ...opts, composition, frame: Math.round(s * 30), output: path.join(outDir, `${id}-at${s}.png`), scale: 0.5 });
    console.log("✓", id, "preview");
    return;
  }
  await renderMedia({ ...opts, composition, codec: "h264", crf: 18, outputLocation: path.join(outDir, `${id}.mp4`) });
  await renderStill({ ...opts, composition, frame: Math.round((COVER_AT[props.template] || 2) * 30), output: path.join(outDir, `${id}-cover.jpg`), imageFormat: "jpeg", jpegQuality: 92 });
  console.log("✓", id, "reel");
}

(async () => {
  const [file, outDir, flag] = process.argv.slice(2);
  if (!file || !outDir) { console.log("Usage: node render-post.js <posts.json> <outDir> [--preview]"); process.exit(1); }
  const posts = JSON.parse(fs.readFileSync(file, "utf8"));
  const preview = flag === "--preview";
  fs.mkdirSync(outDir, { recursive: true });
  const serveUrl = await bundle({ entryPoint: path.join(__dirname, "src", "index.ts") });
  const made = [], skipped = [];
  for (const post of posts) {
    try {
      await renderPost(checkChats(post), serveUrl, outDir, preview);
      made.push(post.id);
    } catch (e) {
      skipped.push(post.id);
      for (const f of fs.readdirSync(outDir)) if (f === `${post.id}.mp4` || f.startsWith(`${post.id}-`)) fs.rmSync(path.join(outDir, f), { force: true });
      console.error("✗", post.id, "skipped:", String((e && e.message) || e).split("\n")[0]);
    }
  }
  console.log(`${made.length} made, ${skipped.length} skipped${skipped.length ? ` (${skipped.join(", ")})` : ""}`);
  if (skipped.length && !made.length) process.exit(1);
})().catch((e) => { console.error(e); process.exit(1); });
