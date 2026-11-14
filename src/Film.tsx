// The whole film: scenes in order (cross-faded), subtitles, voice-over, music (ducked under the voice) and sound effects.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, F } from "./theme";
import { B, FPS, TL, TimeCtx, W, ease, out } from "./tl";
import { Hook, Industries, Pain, Turn } from "./scenes1";
import { Alerts, Booking, Calling, WhatsApp } from "./scenes2";
import { Cta, Dashboard, Marketing, Setup, Trust } from "./scenes3";

const SCENES: Record<string, React.FC> = {
  hook: Hook, pain: Pain, turn: Turn, industries: Industries, whatsapp: WhatsApp, booking: Booking,
  calling: Calling, alerts: Alerts, dashboard: Dashboard, marketing: Marketing, trust: Trust, setup: Setup, cta: Cta
};
const DARK = new Set(["hook", "pain", "cta"]);
const FADE = 0.5;

const SceneWrap: React.FC<{ start: number; end: number; children: React.ReactNode; last?: boolean }> = ({ start, end, children, last }) => {
  const t = useCurrentFrame() / FPS + start;
  const o = (start <= 0 ? ease(t, 0, 0.8) : ease(t, start, FADE)) * (last ? out(t, end - 1.0, 1.0) : out(t, end - FADE, FADE));
  return <TimeCtx.Provider value={t}><AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill></TimeCtx.Provider>;
};

// Subtitles: what the narrator says, written the brand way (NeurileAI, neurileai.com, 11:47).
const clean = (s: string) => s.replace(/neurile A-I dot com/gi, "neurileai.com").replace(/Neurile A-I/g, "NeurileAI").replace(/eleven forty-seven/gi, "11:47");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const beat = Object.values(TL.beats).find((b) => t >= b.start - 0.1 && t <= b.end + 0.35);
  if (!beat) return null;
  const sceneId = TL.scenes.find((s) => t >= s.start - 0.5 && t <= s.end + 0.9)?.id || "";
  const dark = DARK.has(sceneId) || (sceneId === "turn" && t < B("t2") - 0.5);
  const o = ease(t, beat.start - 0.1, 0.2) * out(t, beat.end + 0.15, 0.2);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 36, pointerEvents: "none" }}>
      <div style={{ maxWidth: 1360, textAlign: "center", fontFamily: F.body, fontWeight: 500, fontSize: 31, lineHeight: 1.38, padding: "14px 28px", borderRadius: 18, opacity: o,
        color: dark ? "#fff" : C.ink, background: dark ? "rgba(0,0,0,.58)" : "rgba(255,255,255,.93)", boxShadow: dark ? "none" : "0 14px 40px -18px rgba(40,30,110,.4)" }}>
        {beat.voice !== "narrator" ? <span style={{ fontFamily: F.mono, fontSize: 21, color: beat.voice === "agent" ? C.iris : C.mint, marginRight: 12, letterSpacing: "0.08em" }}>{beat.voice === "agent" ? "AI · PRIYA" : "RYAN"}</span> : null}
        {clean(beat.text)}
      </div>
    </AbsoluteFill>
  );
};

// Music sits lower whenever someone is speaking, and fades out at the very end.
const musicVolume = (f: number) => {
  const t = f / FPS;
  let duck = 0;
  for (const b of Object.values(TL.beats)) {
    if (t < b.start - 0.4 || t > b.end + 0.6) continue;
    duck = Math.max(duck, interpolate(t, [b.start - 0.4, b.start, b.end, b.end + 0.6], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  }
  const endFade = interpolate(t, [TL.duration - 2.5, TL.duration], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (0.62 - 0.34 * duck) * endFade;
};

const SFX: [string, number, number][] = [
  ["ding", B("h1") + 1.1, 0.5],
  ["ding", B("p2") + 2.0, 0.45], ["pop", B("p2") + 3.4, 0.25], ["whoosh", B("p3") - 0.5, 0.25],
  ["rewind", B("t1") + 0.1, 0.4],
  ["ding", B("w1") + 0.1, 0.35], ["type", B("w1") + 1.0, 0.25], ["pop", B("w1") + 2.3, 0.35],
  ["pop", W("w3", "brochures"), 0.3], ["pop", W("w3", "monthly") + 0.2, 0.3], ["pop", B("w4") + 1.8, 0.3],
  ["success", W("k1", "books") + 0.4, 0.4],
  ["ring", B("c2") - 1.4, 0.4],
  ["ding", B("a1") + 1.0, 0.45], ["ding", B("a2") + 0.2, 0.35],
  ["pop", W("d4", "weekly") - 1.2, 0.35], ["success", B("d3") + 3.0, 0.35],
  ["success", W("s1", "live within"), 0.4],
  ["ding", B("e1") + 1.2, 0.4], ["pop", B("e1") + 3.1, 0.35], ["success", B("e2") + 2.6, 0.4]
];

export const Film: React.FC = () => {
  const scenes = TL.scenes;
  return (
    <AbsoluteFill style={{ background: C.night }}>
      {scenes.map((s, i) => {
        const start = i === 0 ? 0 : s.start - 0.45;
        const end = i < scenes.length - 1 ? scenes[i + 1].start - 0.45 + FADE : TL.duration;
        const Comp = SCENES[s.id];
        return (
          <Sequence key={s.id} from={Math.round(start * FPS)} durationInFrames={Math.round((end - start) * FPS)} name={s.id}>
            <SceneWrap start={start} end={end} last={i === scenes.length - 1}><Comp /></SceneWrap>
          </Sequence>
        );
      })}
      <Captions />
      <Audio src={staticFile("voice.wav")} />
      <Audio src={staticFile("music.wav")} volume={musicVolume} />
      {SFX.map(([name, at, vol], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(3 * FPS)} name={`sfx ${name}`}>
          <Audio src={staticFile(`sfx-${name}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
