// Render single frames to check the film:  node stills.js 5 40 72   (seconds)  → build/stills/sXXX.png
const fs = require("fs");
const path = require("path");
const { bundle } = require("@remotion/bundler");
const { renderStill, selectComposition } = require("@remotion/renderer");

const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
(async () => {
  const secs = process.argv.slice(2).map(Number);
  const out = path.join(__dirname, "build", "stills");
  fs.mkdirSync(out, { recursive: true });
  const serveUrl = await bundle({ entryPoint: path.join(__dirname, "src", "index.ts") });
  const id = process.env.COMP || "NeurileFilm"; // COMP=NeurileReel for the Reel
  const composition = await selectComposition({ serveUrl, id, browserExecutable: CHROME });
  for (const s of secs) {
    const file = path.join(out, `${id === "NeurileReel" ? "r" : "s"}${String(Math.round(s * 10)).padStart(4, "0")}.png`);
    await renderStill({ serveUrl, composition, frame: Math.round(s * 30), output: file, browserExecutable: CHROME, scale: 0.5 });
    console.log("still", s, "→", path.basename(file));
  }
})().catch((e) => { console.error(e); process.exit(1); });
