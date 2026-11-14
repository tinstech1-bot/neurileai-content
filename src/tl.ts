// Timing helpers. Every scene is timed from the voice-over (timeline.json), in seconds.
import React, { createContext, useContext } from "react";
import { Easing, interpolate, spring } from "remotion";
import timeline from "./timeline.json";

export const FPS = 30;
export const TL = timeline as {
  duration: number;
  scenes: { id: string; start: number; end: number }[];
  beats: Record<string, { start: number; end: number; voice: string; text: string }>;
};
export const B = (id: string) => TL.beats[id].start;
export const BE = (id: string) => TL.beats[id].end;
export const scene = (id: string) => TL.scenes.find((s) => s.id === id)!;
/** Roughly when the narrator says `phrase` within line `id` (by its position in the text). */
export const W = (id: string, phrase: string, shift = 0) => {
  const b = TL.beats[id];
  const i = b.text.toLowerCase().indexOf(phrase.toLowerCase());
  if (i < 0) throw new Error(`"${phrase}" not in ${id}`);
  return b.start + (i / b.text.length) * (b.end - b.start) + shift;
};

// The current time in absolute seconds (set by each scene wrapper).
export const TimeCtx = createContext(0);
export const useT = () => useContext(TimeCtx);

const smooth = Easing.bezier(0.2, 0.7, 0.2, 1);
/** 0→1 between `at` and `at + dur` seconds, eased. */
export const ease = (t: number, at: number, dur = 0.7) =>
  interpolate(t, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: smooth });
/** 1→0 between `at` and `at + dur`. */
export const out = (t: number, at: number, dur = 0.5) => 1 - ease(t, at, dur);
/** Springy 0→1 that starts at `at` (slight overshoot). */
export const pop = (t: number, at: number, damping = 14) =>
  t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping, stiffness: 140, mass: 0.8 } });
/** Style for something that rises in at `at`. */
export const rise = (t: number, at: number, dist = 28, dur = 0.8): React.CSSProperties => {
  const p = ease(t, at, dur);
  return { opacity: p, transform: `translateY(${(1 - p) * dist}px)` };
};
/** Style for a springy pop-in at `at`. */
export const popIn = (t: number, at: number): React.CSSProperties => {
  const p = pop(t, at);
  return { opacity: Math.min(1, p * 1.4), transform: `scale(${0.86 + 0.14 * p})` };
};
/** Is the voice of a given speaker active at time t (for waveforms)? */
export const speaking = (t: number, voice?: string) =>
  Object.values(TL.beats).some((b) => t >= b.start && t <= b.end && (!voice || b.voice === voice));
