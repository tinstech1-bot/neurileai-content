// Renders autopilot posts from JSON (used by the GitHub job and for local tests).
//   node render-post.js <posts.json> <outDir> [--preview]
// posts.json = [{ id, kind: "reel", template, data } | { id, kind: "carousel", slides }]
// Output per post: <id>.mp4 + <id>-cover.jpg (reel) or <id>-1.png … (carousel).  --preview = a few small stills only.
const fs = require("fs");
const path = require("path");
const { bundle } = require("@remotion/bundler");
const { renderStill, renderMedia, selectComposition } = require("@remotion/renderer");

const CHROME = process.env.CHROME_PATH || ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
const COVER_AT = { chatStory: 2.6, versus: 1.2, leak: 2.6, checklist: 1.2, tips: 1.5, meme: 3.0 };
const PREVIEW_AT = { chatStory: [2.6, 8, 14], versus: [1.2, 7.5, 12], leak: [2.6, 8, 13.5], checklist: [6.5, 10.5], tips: [1.5, 8, 13.5], meme: [3.5] };

(async () => {
  const [file, outDir, flag] = process.argv.slice(2);
  if (!file || !outDir) { console.log("Usage: node render-post.js <posts.json> <outDir> [--preview]"); process.exit(1); }
  const posts = JSON.parse(fs.readFileSync(file, "utf8"));
  const preview = flag === "--preview";
  fs.mkdirSync(outDir, { recursive: true });
  const serveUrl = await bundle({ entryPoint: path.join(__dirname, "src", "index.ts") });
  for (const post of posts) {
    const { id, ...props } = post;
    const opts = { serveUrl, browserExecutable: CHROME || undefined, inputProps: props };
    const composition = await selectComposition({ ...opts, id: "IgAuto" });
    if (props.kind === "carousel") {
      for (let f = 0; f < composition.durationInFrames; f++) {
        await renderStill({ ...opts, composition, frame: f, output: path.join(outDir, `${id}-${f + 1}.jpg`), imageFormat: "jpeg", jpegQuality: 93, scale: preview ? 0.5 : 1 });
      }
      console.log("✓", id, `${composition.durationInFrames} slides`);
      continue;
    }
    if (preview) {
      for (const s of PREVIEW_AT[props.template] || [2]) await renderStill({ ...opts, composition, frame: Math.round(s * 30), output: path.join(outDir, `${id}-at${s}.png`), scale: 0.5 });
      console.log("✓", id, "preview");
      continue;
    }
    await renderMedia({ ...opts, composition, codec: "h264", crf: 18, outputLocation: path.join(outDir, `${id}.mp4`) });
    await renderStill({ ...opts, composition, frame: Math.round((COVER_AT[props.template] || 2) * 30), output: path.join(outDir, `${id}-cover.jpg`), imageFormat: "jpeg", jpegQuality: 92 });
    console.log("✓", id, "reel");
  }
})().catch((e) => { console.error(e); process.exit(1); });
