// Renders the Instagram posts into ../instagram/posts/
//   node ig-render.js stills            → every carousel slide + Meet Neuri as PNG
//   node ig-render.js reels             → the 4 reels as MP4 (+ a cover JPG each)
//   node ig-render.js stills IgMetaNo   → only one composition
const fs = require("fs");
const path = require("path");
const { bundle } = require("@remotion/bundler");
const { renderStill, renderMedia, selectComposition } = require("@remotion/renderer");

const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
const OUT = path.join(__dirname, "..", "instagram", "posts");

const STILLS = { IgMeetNeuri: "04-meet-neuri", IgMetaNo: "02-meta-said-no", IgCaseStudy: "06-case-study", IgQuestions: "08-chatbot-questions" };
// reel id → [file name, cover second]
const REELS = { IgReelParty: ["01-office-party", 2.6], IgReelLeaks: ["03-lost-leads", 1.0], IgReelLunch: ["05-sunday-lunch", 1.0], IgReelLearn: ["07-neuri-learns-instagram", 1.0] };

(async () => {
  const [mode = "stills", only] = process.argv.slice(2);
  fs.mkdirSync(OUT, { recursive: true });
  const serveUrl = await bundle({ entryPoint: path.join(__dirname, "src", "index.ts") });
  const opts = { serveUrl, browserExecutable: CHROME };
  if (mode === "approved") {
    // The approved posts under their autopilot names (a01…a08), JPEG images for Instagram → build/approved-media
    const dir = path.join(__dirname, "build", "approved-media");
    fs.mkdirSync(dir, { recursive: true });
    const keys = { IgMetaNo: "a02", IgMeetNeuri: "a04", IgCaseStudy: "a06", IgQuestions: "a08" };
    for (const [id, key] of Object.entries(keys)) {
      const composition = await selectComposition({ ...opts, id });
      for (let f = 0; f < composition.durationInFrames; f++) await renderStill({ ...opts, composition, frame: f, output: path.join(dir, `${key}-${f + 1}.jpg`), imageFormat: "jpeg", jpegQuality: 93 });
      console.log("✓", key);
    }
    const reels = { "01-office-party": "a01", "03-lost-leads": "a03", "05-sunday-lunch": "a05", "07-neuri-learns-instagram": "a07" };
    for (const [name, key] of Object.entries(reels)) {
      fs.copyFileSync(path.join(OUT, `${name}.mp4`), path.join(dir, `${key}.mp4`));
      fs.copyFileSync(path.join(OUT, `${name}-cover.jpg`), path.join(dir, `${key}-cover.jpg`));
    }
    console.log("✓ reels copied →", dir);
    return;
  }
  if (mode === "stills") {
    for (const [id, name] of Object.entries(STILLS)) {
      if (only && only !== id) continue;
      const composition = await selectComposition({ ...opts, id });
      for (let f = 0; f < composition.durationInFrames; f++) {
        const file = path.join(OUT, composition.durationInFrames > 1 ? `${name}-${f + 1}.png` : `${name}.png`);
        await renderStill({ ...opts, composition, frame: f, output: file });
        console.log("✓", path.basename(file));
      }
    }
  } else {
    for (const [id, [name, coverAt]] of Object.entries(REELS)) {
      if (only && only !== id) continue;
      const composition = await selectComposition({ ...opts, id });
      const file = path.join(OUT, `${name}.mp4`);
      await renderMedia({ ...opts, composition, codec: "h264", crf: 18, outputLocation: file, onProgress: ({ progress }) => process.stdout.write(`\r${name} ${Math.round(progress * 100)}%`) });
      console.log("\n✓", path.basename(file));
      await renderStill({ ...opts, composition, frame: Math.round(coverAt * 30), output: path.join(OUT, `${name}-cover.jpg`), imageFormat: "jpeg", jpegQuality: 92 });
      console.log("✓", `${name}-cover.jpg`);
    }
  }
})().catch((e) => { console.error(e); process.exit(1); });
