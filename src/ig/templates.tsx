// Data-driven Instagram templates for the autopilot. One composition ("IgAuto") renders any post from JSON props:
//   { kind: "reel", template: "chatStory" | "versus" | "leak" | "checklist" | "tips" | "meme", data: {...} }
//   { kind: "carousel", slides: SlideJSON[] }      (frame N = slide N)
// Text: "**word**" = brand gradient highlight. Never put clock times or real names in data (content rules).
import React from "react";
import { AbsoluteFill, CalculateMetadataFunction } from "remotion";
import { C, F } from "../theme";
import { FPS, ease, popIn, rise } from "../tl";
import { G, Icon, Light, Logo, Msg, Night } from "../ui";
import { Neuri, Mood } from "./neuri";
import { Bucket, Chat, EndCard, Head, Lane, PartyBg, Reel, Show, useSec } from "./Reels";
import { Slide, SlideView } from "./Carousels";

// ---------------- helpers ----------------
export const rt = (s: string): React.ReactNode =>
  String(s || "").split("\n").map((line, l) => (
    <React.Fragment key={l}>
      {l > 0 ? <br /> : null}
      {line.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith("**") ? <G key={i}>{p.slice(2, -2)}</G> : <React.Fragment key={i}>{p}</React.Fragment>))}
    </React.Fragment>
  ));

type ChatLine = { from: "c" | "a"; text: string } | { booked: string; when: string };
// Turns simple chat lines into timed messages: the AI "types" before each of its replies.
// human = the business side is a person (no "AI" tag, no instant typing), e.g. the slow business in "versus".
const timeChat = (lines: ChatLine[], start: number, gap = 1.05, human = false): { msgs: Msg[]; end: number } => {
  const msgs: Msg[] = [];
  let t = start;
  for (const l of (Array.isArray(lines) ? lines : []).slice(0, 7)) {
    if (!l || typeof l !== "object") continue; // a line in the wrong shape: skip it instead of crashing (render-post.js refuses such posts first)
    if ("booked" in l) { if (typeof l.booked === "string") msgs.push({ at: t, from: "a", booked: l.booked, when: l.when || "" }); t += gap; continue; }
    if (l.from === "a" && human) msgs.push({ at: t, from: "a", text: l.text, human: true });
    else if (l.from === "a") { msgs.push({ at: t, typing: t + 0.5 }); t += 0.5; msgs.push({ at: t, from: "a", text: l.text }); }
    else msgs.push({ at: t, from: "c", text: l.text, human: true });
    t += gap;
  }
  return { msgs, end: t };
};
// The gap between chat lines, made smaller for long chats so the last line (often the "Call booked" card) appears
// by `lastBy` and stays on screen before the scene ends. Short chats keep the normal gap.
const fitGap = (lines: ChatLine[], start: number, lastBy: number, gap: number, min: number): number => {
  const ls = (Array.isArray(lines) ? lines : []).slice(0, 7).filter((l) => l && typeof l === "object");
  if (ls.length < 2) return gap;
  const typing = ls.filter((l) => !("booked" in l) && l.from === "a").length * 0.5; // the AI "types" for 0.5 s first
  return Math.max(min, Math.min(gap, (lastBy - start - typing) / (ls.length - 1)));
};
const HOLD = 1.8; // seconds the last chat line stays on screen

const SCENES: Record<string, { emoji: string; bg: string }> = {
  party: { emoji: "🎉", bg: "party" },
  night: { emoji: "🌙", bg: "radial-gradient(1100px 900px at 50% 25%, #1d2a5e, #07060d 70%)" },
  lunch: { emoji: "🍛", bg: "radial-gradient(1100px 900px at 50% 25%, #5e3b1d, #120b07 70%)" },
  wedding: { emoji: "💍", bg: "radial-gradient(1100px 900px at 50% 25%, #6e1d4a, #14060d 70%)" },
  festival: { emoji: "🪔", bg: "radial-gradient(1100px 900px at 50% 25%, #6e4a1d, #140d06 70%)" },
  leave: { emoji: "🏖️", bg: "radial-gradient(1100px 900px at 50% 25%, #1d5e5a, #06120f 70%)" },
  traffic: { emoji: "🚗", bg: "radial-gradient(1100px 900px at 50% 25%, #3a3a52, #08080d 70%)" },
  meeting: { emoji: "📋", bg: "radial-gradient(1100px 900px at 50% 25%, #2c2a6e, #07060d 70%)" }
};
const SceneBg: React.FC<{ scene: string }> = ({ scene }) => {
  const t = useSec();
  const s = SCENES[scene] || SCENES.night;
  if (s.bg === "party") return <PartyBg />;
  return (
    <AbsoluteFill style={{ background: s.bg }}>
      {Array.from({ length: 7 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: (k * 173) % 980, top: 700 + ((k * 211) % 900) - Math.sin(t * 1.2 + k) * 24, fontSize: 70 + (k % 3) * 30, opacity: 0.18 + (k % 3) * 0.1, transform: `rotate(${(k % 2 ? 1 : -1) * 12}deg)` }}>{s.emoji}</div>
      ))}
    </AbsoluteFill>
  );
};

// ================================================================= chatStory
export type ChatStoryData = { scene: string; hook: string; sub?: string; replyLine: string; chat: ChatLine[]; end: string };
const ChatStory: React.FC<{ d: ChatStoryData }> = ({ d }) => {
  const t = useSec();
  const { msgs, end } = timeChat(d.chat, 4.4, fitGap(d.chat, 4.4, 12.5 - HOLD, 1.05, 0.75));
  const lastAt = msgs.length ? msgs[msgs.length - 1].at : 4.4;
  const out = Math.min(Math.max(end + 0.8, lastAt + HOLD, 10.5), 12.5);
  return (
    <Reel music={d.scene === "party" ? "ig-party.wav" : "ig-lunch.wav"} dur={16} sfx={[["ding", 3.6, 0.5], ["success", out - 1, 0.35], ["whoosh", out, 0.3]]}>
      <Show a={0} b={3.6}>
        <SceneBg scene={d.scene} />
        <Head at={0.2} size={84}>{rt(d.hook)}</Head>
        {d.sub ? <Head at={1.5} top={560} size={70}>{rt(d.sub)}</Head> : null}
        <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 220, ...popIn(t, 0.6) }}>{(SCENES[d.scene] || SCENES.night).emoji}</div>
      </Show>
      <Show a={3.6} b={out}>
        <AbsoluteFill style={{ background: "radial-gradient(900px 700px at 50% 40%, #241c45, #07060d 75%)" }} />
        <Head at={3.7} top={250} size={72}>{rt(d.replyLine)}</Head>
        <div style={rise(t, 3.8, 40, 0.6)}><Chat msgs={msgs} top={420} height={840} scale={1.85} /></div>
        <div style={{ position: "absolute", right: 50, top: 1250, ...popIn(t, 4.0) }}><Neuri size={210} mood="happy" t={t} id="cs" /></div>
      </Show>
      <Show a={out} b={16}>
        {d.scene === "party" ? <PartyBg dim={0.35} /> : <Night glow={1.3} />}
        <EndCard at={out + 0.1} hand={d.scene === "party" ? "glass" : "wave"} mood="wink" line={rt(d.end)} />
      </Show>
    </Reel>
  );
};

// ================================================================= versus
export type VersusData = { hook: string; aTitle?: string; aScene: string; aSticker: string; aChat: ChatLine[]; bChat: ChatLine[]; question: string; answer: string };
const Versus: React.FC<{ d: VersusData }> = ({ d }) => {
  const t = useSec();
  const a = timeChat(d.aChat, 2.4, 2.2, true).msgs;
  const b = timeChat(d.bChat, 2.4, fitGap(d.bChat, 2.4, 9.9 - HOLD, 0.9, 0.6)).msgs; // the lanes end at 9.9 s
  const scene = (
    <div style={{ textAlign: "center", width: 300 }}>
      <div style={{ fontSize: 110 }}>{(SCENES[d.aScene] || SCENES.lunch).emoji}</div>
      {t > 5.4 ? <div style={{ marginTop: 18, display: "inline-block", padding: "10px 16px", borderRadius: 14, background: "#ffd166", fontFamily: F.display, fontWeight: 700, fontSize: 28, lineHeight: 1.1, transform: "rotate(-4deg)", ...popIn(t, 5.4) }}>{d.aSticker}</div> : null}
    </div>
  );
  return (
    <Reel music="ig-lunch.wav" dur={15} sfx={[["ding", 2.4, 0.4], ["success", 5.0, 0.35], ["whoosh", 9.9, 0.35]]}>
      <Light />
      <Head at={0.2} top={250} size={70} dark={false}>{rt(d.hook)}</Head>
      <Show a={1.8} b={9.9}>
        <Lane top={500} title={d.aTitle || "Business A"} tag="A" msgs={a} scene={scene} />
        <Lane top={1140} title="Business B" tag="B" good msgs={b} scene={<Neuri size={250} mood={t > 5 ? "proud" : "focus"} t={t} id="vs" />} />
      </Show>
      <Show a={9.9} b={15}>
        <Light />
        <Head at={10} top={260} size={88} dark={false}>{rt(d.question)}</Head>
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", ...popIn(t, 10.4) }}><Neuri size={340} mood="wink" t={t} hand="wave" id="vs2" /></div>
        <div style={{ position: "absolute", left: 60, right: 60, top: 1080, textAlign: "center", fontFamily: F.display, fontWeight: 700, fontSize: 56, color: C.ink, ...rise(t, 10.8) }}>{rt(d.answer)}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1260, display: "flex", flexDirection: "column", alignItems: "center", gap: 16, ...rise(t, 11.3) }}><Logo size={54} /><div style={{ fontFamily: F.mono, fontSize: 28, color: C.iris }}>@neurileai</div></div>
      </Show>
    </Reel>
  );
};

// ================================================================= leak
export type LeakData = { hook: string; sub: string; start?: number; items: { label: string; minus: number; icon: string }[]; fix: string };
const Leak: React.FC<{ d: LeakData }> = ({ d }) => {
  const t = useSec();
  const items = d.items.slice(0, 5);
  const at = items.map((_, k) => 3.6 + k * 1.7);
  const start = d.start || 100;
  const lost = items.reduce((s, it, k) => s + it.minus * ease(t, at[k] + 0.2, 0.8), 0);
  const holes = at.filter((a) => t >= a).length, k = holes - 1;
  const patched = t > 12 ? Math.min(items.length, Math.floor((t - 12) / 0.35) + 1) : 0;
  return (
    <Reel music="ig-leaks.wav" dur={16} sfx={[...at.map((a) => ["pop", a, 0.35] as [string, number, number]), ["success", 12.1, 0.45]]}>
      <Night glow={1.2} />
      <Head at={0.2} top={260} size={84}>{rt(d.hook)}</Head>
      {t < 12 ? <Head at={2.0} top={470} size={62}>{rt(d.sub)}</Head> : <Head at={12} top={470} size={64}>{rt(d.fix)}</Head>}
      <div style={{ position: "absolute", left: 260, top: 640 }}><Bucket level={100 * (start - lost) / start} holes={holes} patched={patched} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: F.display, fontWeight: 800, fontSize: 150, color: "#fff", textShadow: "0 6px 40px rgba(0,0,0,.5)" }}>{Math.round(start - lost)}</div>
      {k >= 0 && t < 12 ? (
        <div key={k} style={{ position: "absolute", left: 90, right: 90, top: 1220, ...popIn(t, at[k]) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "26px 32px", borderRadius: 30, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.14)" }}>
            <div style={{ width: 76, height: 76, borderRadius: 22, background: "rgba(229,72,77,.18)", display: "grid", placeItems: "center" }}><Icon name={items[k].icon} size={42} color="#ff8a8e" /></div>
            <div style={{ flex: 1, fontFamily: F.display, fontWeight: 700, fontSize: 40, color: "#fff" }}>{items[k].label}</div>
            <div style={{ fontFamily: F.display, fontWeight: 800, fontSize: 52, color: "#ff8a8e" }}>−{items[k].minus}</div>
          </div>
        </div>
      ) : null}
      {t >= 12 ? <div style={{ position: "absolute", right: 70, top: 1180, ...popIn(t, 12) }}><Neuri size={230} mood="proud" t={t} hand="wave" id="lk" /></div> : null}
      {t >= 12.6 ? <div style={{ position: "absolute", left: 90, top: 1290, ...rise(t, 12.6) }}><Logo size={52} dark /><div style={{ fontFamily: F.mono, fontSize: 28, color: "#b9b2ff", marginTop: 14 }}>@neurileai</div></div> : null}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1500, textAlign: "center", fontFamily: F.mono, fontSize: 22, color: "rgba(255,255,255,.45)" }}>Example numbers. Your leaks might be bigger.</div>
    </Reel>
  );
};

// ================================================================= checklist (build in public)
export type ChecklistData = { hook: string; title: string; items: { label: string; done: boolean }[]; moodLine: string; end: string };
const Checklist: React.FC<{ d: ChecklistData }> = ({ d }) => {
  const t = useSec();
  const items = d.items.slice(0, 5);
  const at = items.map((_, k) => 1.0 + k * 1.2);
  const waiting = items.some((i) => !i.done);
  return (
    <Reel music="ig-learn.wav" dur={13} sfx={[...at.map((a) => ["ding", a, 0.3] as [string, number, number]), ["whoosh", 8.9, 0.35], ["success", 9.2, 0.4]]}>
      <Night glow={1.3} />
      <Show a={0} b={8.9}>
        <Head at={0.1} top={250} size={70}>{rt(d.hook)}</Head>
        <div style={{ position: "absolute", left: 90, right: 90, top: 560, borderRadius: 36, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", padding: "34px 40px", fontFamily: F.mono }}>
          <div style={{ fontSize: 26, color: "#b9b2ff", marginBottom: 26 }}>{d.title}</div>
          {items.map((it, k) => t >= at[k] ? (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 20, padding: "14px 0", fontSize: 34, color: "#f4f2ff", ...rise(t, at[k], 16, 0.4) }}>
              <span style={{ width: 52, textAlign: "center" }}>{it.done ? "✅" : "⏳"}</span><span style={{ flex: 1 }}>{it.label}</span>
            </div>
          ) : null)}
        </div>
        {t >= 5.2 ? <div style={{ position: "absolute", left: 90, top: 1200, ...popIn(t, 5.2) }}><Neuri size={230} mood={waiting ? "wait" : "proud"} t={t} id="ck" /></div> : null}
        {t >= 6.2 ? <div style={{ position: "absolute", left: 360, right: 90, top: 1260, fontFamily: F.display, fontWeight: 700, fontSize: 46, color: "#fff", lineHeight: 1.15, ...rise(t, 6.2) }}>{rt(d.moodLine)}</div> : null}
      </Show>
      <Show a={8.9} b={13}>
        <EndCard at={9.0} mood="happy" hand="wave" line={rt(d.end)} />
      </Show>
    </Reel>
  );
};

// ================================================================= tips
export type TipsData = { hook: string; tips: { title: string; text?: string; icon: string }[]; end: string };
const Tips: React.FC<{ d: TipsData }> = ({ d }) => {
  const t = useSec();
  const tips = d.tips.slice(0, 4);
  const at = tips.map((_, k) => 2.2 + k * 2.4);
  const out = at[at.length - 1] + 2.6;
  return (
    <Reel music="ig-lunch.wav" dur={15} sfx={[...at.map((a) => ["pop", a, 0.35] as [string, number, number]), ["success", out, 0.4]]}>
      <Light />
      <Show a={0} b={out}>
        <Head at={0.2} top={250} size={76} dark={false}>{rt(d.hook)}</Head>
        {tips.map((tip, k) => t >= at[k] ? (
          <div key={k} style={{ position: "absolute", left: 60, right: 60, top: 520 + k * 250, display: "flex", gap: 28, alignItems: "center", padding: "34px 36px", borderRadius: 36, background: "#fff", boxShadow: "0 2px 6px rgba(21,19,31,.05), 0 40px 90px -40px rgba(40,30,110,.35)", ...rise(t, at[k], 30, 0.5) }}>
            <div style={{ width: 104, height: 104, borderRadius: 30, background: "linear-gradient(135deg, rgba(139,123,255,.18), rgba(66,212,255,.18))", display: "grid", placeItems: "center", flex: "none" }}><Icon name={tip.icon} size={54} color={C.iris} /></div>
            <div><div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 48, color: C.ink, letterSpacing: "-0.02em" }}>{k + 1}. {tip.title}</div>{tip.text ? <div style={{ fontSize: 34, color: C.ink2, marginTop: 8, lineHeight: 1.3 }}>{tip.text}</div> : null}</div>
          </div>
        ) : null)}
        {tips.length < 4 ? <div style={{ position: "absolute", right: 70, top: 1290, ...popIn(t, at[at.length - 1] + 0.4) }}><Neuri size={210} mood="proud" t={t} id="tp" /></div> : null}
      </Show>
      <Show a={out} b={15}>
        <Night glow={1.3} />
        <EndCard at={out + 0.1} mood="wink" line={rt(d.end)} />
      </Show>
    </Reel>
  );
};

// ================================================================= meme (short, 8 s)
export type MemeData = { top: string; bottom: string; mood: Mood };
const Meme: React.FC<{ d: MemeData }> = ({ d }) => {
  const t = useSec();
  return (
    <Reel music="ig-learn.wav" dur={8} sfx={[["pop", 2.2, 0.4]]}>
      <Night glow={1.4} />
      <Head at={0.2} top={260} size={86}>{rt(d.top)}</Head>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", ...popIn(t, 0.8) }}><Neuri size={420} mood={d.mood} t={t} id="mm" /></div>
      <Head at={2.2} top={1220} size={72}>{rt(d.bottom)}</Head>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center", ...rise(t, 3) }}><Logo size={46} dark /></div>
    </Reel>
  );
};

// ================================================================= carousel from JSON
export type SlideJSON =
  | { kind: "cover"; text: string; sub?: string; mood?: Mood; dark?: boolean }
  | { kind: "quote"; label: string; text: string } // never "from": autopilot quotes must not name a source
  | { kind: "step"; n: string; text: string; sub?: string; icon?: string }
  | { kind: "point"; text: string; icon?: string; tone?: "bad" | "good" | "plain" }
  | { kind: "end"; text: string; sub?: string; mood?: Mood };
const toSlide = (s: SlideJSON): Slide =>
  s.kind === "quote" ? { kind: "quote", label: s.label, text: s.text } : "text" in s ? ({ ...s, text: rt(s.text) } as Slide) : (s as Slide);

const AutoCarousel: React.FC<{ slides: SlideJSON[]; frame: number }> = ({ slides, frame }) => {
  const i = Math.min(frame, slides.length - 1);
  return <SlideView s={toSlide(slides[i])} i={i} n={slides.length} />;
};

// ================================================================= the one composition
export type AutoProps =
  | { kind: "reel"; template: "chatStory"; data: ChatStoryData }
  | { kind: "reel"; template: "versus"; data: VersusData }
  | { kind: "reel"; template: "leak"; data: LeakData }
  | { kind: "reel"; template: "checklist"; data: ChecklistData }
  | { kind: "reel"; template: "tips"; data: TipsData }
  | { kind: "reel"; template: "meme"; data: MemeData }
  | { kind: "carousel"; slides: SlideJSON[] };

export const REEL_SECONDS: Record<string, number> = { chatStory: 16, versus: 15, leak: 16, checklist: 13, tips: 15, meme: 8 };

export const IgAuto: React.FC<AutoProps & { frame?: number }> = (p) => {
  const t = useSec();
  if (p.kind === "carousel") return <AutoCarousel slides={p.slides} frame={Math.round(t * FPS)} />;
  const d = p.data as never;
  switch (p.template) {
    case "chatStory": return <ChatStory d={d} />;
    case "versus": return <Versus d={d} />;
    case "leak": return <Leak d={d} />;
    case "checklist": return <Checklist d={d} />;
    case "tips": return <Tips d={d} />;
    default: return <Meme d={d} />;
  }
};

export const igAutoMetadata: CalculateMetadataFunction<AutoProps> = ({ props }) =>
  props.kind === "carousel"
    ? { durationInFrames: Math.max(1, props.slides.length), width: 1080, height: 1350, fps: FPS }
    : { durationInFrames: (REEL_SECONDS[props.template] || 15) * FPS, width: 1080, height: 1920, fps: FPS };

// A sample used in Remotion Studio and for quick local tests.
export const SAMPLE: AutoProps = {
  kind: "reel", template: "chatStory",
  data: {
    scene: "wedding", hook: "You're dancing at your cousin's **wedding** 💃", sub: "A customer wants a price. Right now.",
    replyLine: "**Neuri** doesn't dance. Neuri replies.",
    chat: [{ from: "c", text: "Hi! What would it cost for my clinic?" }, { from: "a", text: "Hi! Happy to help 😊 How many patient enquiries do you get a week?" }, { from: "c", text: "Around 80" }, { from: "a", text: "Got it. Shall I book a quick call tomorrow so the team can share your price?" }, { from: "c", text: "Yes" }, { booked: "Call booked", when: "Tomorrow" }],
    end: "Enjoy the wedding. **Neuri's on it.**"
  }
};
