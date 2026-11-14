// The 4 Instagram reels (1080×1920, 30 fps). Text-only (no voice-over) so they work on mute.
// Keep important things between y≈250 and y≈1480 (Instagram's safe zone).
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, F } from "../theme";
import { FPS, TimeCtx, ease, out, pop, popIn, rise } from "../tl";
import { Bubble, G, Icon, Light, Logo, Msg, Night } from "../ui";
import { Neuri } from "./neuri";

export const useSec = () => useCurrentFrame() / FPS;
export const Reel: React.FC<{ music: string; sfx?: [string, number, number][]; children: React.ReactNode; dur: number }> = ({ music, sfx = [], children, dur }) => {
  const t = useSec();
  return (
    <TimeCtx.Provider value={t}>
      <AbsoluteFill style={{ background: C.night, fontFamily: F.body }}>
        {children}
        <Audio src={staticFile(music)} volume={(f) => interpolate(f / FPS, [dur - 0.8, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        {sfx.map(([name, at, vol], i) => (
          <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={Math.round(2.5 * FPS)}><Audio src={staticFile(`sfx-${name}.wav`)} volume={vol} /></Sequence>
        ))}
      </AbsoluteFill>
    </TimeCtx.Provider>
  );
};

// Show children only between a and b (with a short fade).
export const Show: React.FC<{ a: number; b: number; children: React.ReactNode; fade?: number }> = ({ a, b, children, fade = 0.25 }) => {
  const t = useSec();
  if (t < a - 0.01 || t > b + fade) return null;
  return <AbsoluteFill style={{ opacity: Math.min(ease(t, a, fade), out(t, b, fade)) }}>{children}</AbsoluteFill>;
};

export const Head: React.FC<{ at: number; children: React.ReactNode; top?: number; size?: number; dark?: boolean }> = ({ at, children, top = 280, size = 88, dark = true }) => {
  const t = useSec();
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, textAlign: "center", fontFamily: F.display, fontWeight: 700, fontSize: size, lineHeight: 1.03, letterSpacing: "-0.035em", color: dark ? "#f6f4ff" : C.ink, textShadow: dark ? "0 4px 30px rgba(0,0,0,.45)" : "none", ...rise(t, at, 30, 0.5) }}>{children}</div>
  );
};

// Big readable chat card (no clock times anywhere).
export const Chat: React.FC<{ msgs: Msg[]; top: number; name?: string; status?: string; height?: number; scale?: number }> = ({ msgs, top, name = "Neuri · NeurileAI", status = "replies in seconds", height = 760, scale = 1.45 }) => {
  const t = useSec();
  const visible = msgs.filter((m) => t >= m.at && (!("typing" in m) || t < m.typing));
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top, height, borderRadius: 40, overflow: "hidden", background: C.chat, display: "flex", flexDirection: "column", boxShadow: "0 60px 120px -40px rgba(0,0,0,.6)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "22px 28px", background: "#fff", borderBottom: "1px solid #ecebf1" }}>
        <div style={{ width: 70, height: 70, borderRadius: "50%", background: "linear-gradient(160deg,#efedff,#e3f8ff)", display: "grid", placeItems: "center", overflow: "hidden" }}><Neuri size={58} bob={false} id={`av${top}`} /></div>
        <div><div style={{ fontWeight: 700, fontSize: 31, color: C.ink }}>{name}</div><div style={{ fontSize: 22, color: C.ink3 }}><span style={{ display: "inline-block", width: 12, height: 12, borderRadius: "50%", background: "#22b46e", marginRight: 10 }} />{status}</div></div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 14 * scale / 1.45, padding: "22px 24px 28px", overflow: "hidden" }}>
        {visible.map((m, i) => <Bubble key={i} m={m} s={scale} t={t} />)}
      </div>
    </div>
  );
};

export const EndCard: React.FC<{ at: number; line: React.ReactNode; mood?: "proud" | "wink" | "happy"; hand?: "glass" | "wave" | "none"; light?: boolean }> = ({ at, line, mood = "proud", hand = "none", light }) => {
  const t = useSec();
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", ...popIn(t, at) }}><Neuri size={380} mood={mood} t={t} hand={hand} id="end" /></div>
      <Head at={at + 0.3} top={900} size={84} dark={!light}>{line}</Head>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1240, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, ...rise(t, at + 0.7) }}>
        <Logo size={56} dark={!light} />
        <div style={{ fontFamily: F.mono, fontSize: 30, color: light ? C.iris : "#b9b2ff" }}>@neurileai</div>
      </div>
    </>
  );
};

// ===================================================================== 1) OFFICE PARTY
export const PartyBg: React.FC<{ dim?: number }> = ({ dim = 0 }) => {
  const t = useSec();
  const beams = [0, 1, 2, 3, 4].map((k) => {
    const a = Math.sin(t * 1.6 + k * 1.3) * 28 + (k - 2) * 14;
    const col = ["#ff5fa2", "#8b7bff", "#42d4ff", "#ffd166", "#7cff9b"][k];
    return <div key={k} style={{ position: "absolute", left: 540, top: -40, width: 160, height: 2300, marginLeft: -80, transformOrigin: "50% 0", transform: `rotate(${a}deg)`, background: `linear-gradient(${col}66, transparent 70%)`, filter: "blur(8px)" }} />;
  });
  const confetti = Array.from({ length: 70 }, (_, k) => {
    const x = (k * 157) % 1080, sp = 180 + (k % 7) * 40, y = ((t * sp + k * 97) % 2100) - 100;
    return <i key={k} style={{ position: "absolute", left: x + Math.sin(t * 2 + k) * 30, top: y, width: 16, height: 26, borderRadius: 4, background: ["#ff5fa2", "#ffd166", "#42d4ff", "#8b7bff", "#7cff9b"][k % 5], transform: `rotate(${t * 200 + k * 40}deg)`, opacity: 0.9 }} />;
  });
  const balloons = [[120, "#ff5fa2"], [880, "#42d4ff"], [960, "#ffd166"], [40, "#8b7bff"]].map(([x, c], k) => (
    <div key={k} style={{ position: "absolute", left: x as number, top: 1350 - Math.sin(t * 1.4 + k) * 30 - k * 60 }}>
      <div style={{ width: 120, height: 150, borderRadius: "50% 50% 48% 48%", background: c as string, boxShadow: "inset -18px -24px 0 rgba(0,0,0,.12)" }} />
      <div style={{ width: 2, height: 220, background: "rgba(255,255,255,.4)", marginLeft: 59 }} />
    </div>
  ));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(1200px 900px at 50% 30%, #3a1d6e, #12081f 70%)" }}>
      {beams}{balloons}{confetti}
      <AbsoluteFill style={{ background: "#000", opacity: dim }} />
    </AbsoluteFill>
  );
};

const Desk: React.FC = () => {
  const t = useSec();
  const buzz = t > 3.8 && t < 5.4 ? Math.sin(t * 90) * 6 : 0;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(900px 700px at 50% 60%, #1f1b33, #07060d 75%)" }}>
      {/* desk */}
      <div style={{ position: "absolute", left: -40, right: -40, top: 1180, height: 60, background: "linear-gradient(#5b4a3a,#3d3127)", borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 110, top: 1240, width: 40, height: 520, background: "#3d3127" }} />
      <div style={{ position: "absolute", right: 110, top: 1240, width: 40, height: 520, background: "#3d3127" }} />
      {/* empty chair */}
      <div style={{ position: "absolute", left: 640, top: 1000, width: 230, height: 190, borderRadius: 30, background: "#2b2640" }} />
      {/* phone on desk */}
      <div style={{ position: "absolute", left: 300, top: 1040 + buzz * 0.2, width: 300, height: 150, borderRadius: 24, background: "#0d0c14", border: "4px solid #2c2939", transform: `rotate(${buzz}deg)`, boxShadow: t > 3.8 ? "0 0 80px rgba(66,212,255,.55)" : "none" }} />
      {t > 3.8 ? (
        <div style={{ position: "absolute", left: 120, right: 120, top: 700, ...popIn(t, 3.9) }}>
          <div style={{ background: "rgba(255,255,255,.95)", borderRadius: 30, padding: "26px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 30px 80px rgba(0,0,0,.5)" }}>
            <div style={{ width: 68, height: 68, borderRadius: 18, background: "#25d366", display: "grid", placeItems: "center" }}><Icon name="chat" size={40} color="#fff" /></div>
            <div><div style={{ fontWeight: 700, fontSize: 28, color: C.ink }}>New enquiry</div><div style={{ fontSize: 27, color: C.ink2 }}>"Hi! Is this available for 5 people?"</div></div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const PARTY_CHAT: Msg[] = [
  { at: 6.0, from: "c", text: "Hi! Is this available for 5 people? 🙂", human: true },
  { at: 6.4, typing: 7.0 },
  { at: 7.0, from: "a", text: "Hi! Yes, it is 😊 Which date do you have in mind?" },
  { at: 8.0, from: "c", text: "This Saturday", human: true },
  { at: 8.6, from: "a", text: "Perfect. Shall I set up a quick call tomorrow to share the best option?" },
  { at: 9.7, from: "c", text: "Yes please!", human: true },
  { at: 10.3, from: "a", booked: "Call booked", when: "Tomorrow morning" }
];

export const PARTY_DUR = 16;
export const ReelParty: React.FC = () => {
  const t = useSec();
  return (
    <Reel music="ig-party.wav" dur={PARTY_DUR} sfx={[["rewind", 3.45, 0.4], ["ding", 3.9, 0.55], ["pop", 7.0, 0.35], ["pop", 8.6, 0.3], ["success", 10.3, 0.4], ["whoosh", 11.4, 0.35]]}>
      <Show a={0} b={3.6}>
        <PartyBg />
        <Head at={0.2}>Your team is at the <G>office party</G> 🎉</Head>
        <Head at={1.5} top={520} size={76}>A customer just messaged. 👀</Head>
      </Show>
      <Show a={3.6} b={5.4}>
        <Desk />
        <Head at={3.7} size={76}>Nobody's at the desk…</Head>
      </Show>
      <Show a={5.4} b={11.4}>
        <AbsoluteFill style={{ background: "radial-gradient(900px 700px at 50% 40%, #241c45, #07060d 75%)" }} />
        <Head at={5.5} top={250} size={74}><G>Neuri</G> doesn't go to parties.</Head>
        <div style={{ ...rise(t, 5.6, 40, 0.6) }}><Chat msgs={PARTY_CHAT} top={420} height={840} scale={1.85} /></div>
        <div style={{ position: "absolute", right: 50, top: 1250, ...popIn(t, 5.8) }}><Neuri size={210} mood="happy" t={t} id="pf" /></div>
      </Show>
      <Show a={11.4} b={PARTY_DUR}>
        <PartyBg dim={0.35} />
        <EndCard at={11.5} hand="glass" mood="wink" line={<>Party on. <G>Neuri's got the leads.</G></>} />
      </Show>
    </Reel>
  );
};

// ===================================================================== 2) LOST LEADS
const LEAKS: [string, number, string][] = [["Late reply", 12, "chat"], ["No follow-up", 10, "bell"], ["Missed call, never returned", 8, "phone"], ["No reminder before the visit", 6, "calendar"], ["Nobody knows which ad worked", 4, "chart"]];
const LEAK_AT = [3.6, 5.3, 7.0, 8.7, 10.4];

export const Bucket: React.FC<{ level: number; holes: number; patched: number }> = ({ level, holes, patched }) => {
  const t = useSec();
  const H = 520, fill = H * (level / 100);
  const holePos = [[0.18, 0.78], [0.82, 0.62], [0.3, 0.45], [0.7, 0.32], [0.5, 0.88]];
  return (
    <div style={{ position: "relative", width: 560, height: H }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "30px 30px 120px 120px", border: "8px solid rgba(255,255,255,.75)", borderTop: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: fill, background: "linear-gradient(180deg,#8b7bff,#42d4ff)", opacity: 0.9 }}>
          <div style={{ position: "absolute", top: -14, left: 0, right: 0, height: 28, borderRadius: "50%", background: "rgba(255,255,255,.35)", transform: `translateX(${Math.sin(t * 3) * 12}px)` }} />
        </div>
      </div>
      {holePos.slice(0, holes).map(([x, y], k) => {
        const fixed = k < patched;
        return (
          <div key={k} style={{ position: "absolute", left: x * 560 - 20, top: y * H - 20 }}>
            {fixed ? <div style={{ width: 54, height: 54, borderRadius: 12, background: "#ffd166", transform: "rotate(18deg)", boxShadow: "0 6px 20px rgba(0,0,0,.4)" }} />
              : <>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#07060d", border: "4px solid rgba(255,255,255,.75)" }} />
                {Array.from({ length: 4 }, (_, d) => <i key={d} style={{ position: "absolute", left: (x < 0.5 ? -30 : 50) + Math.sin(d) * 8, top: 20 + ((t * 420 + d * 70) % 280), width: 14, height: 20, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#6aa8ff", opacity: 0.85 }} />)}
              </>}
          </div>
        );
      })}
    </div>
  );
};

export const LEAKS_DUR = 16;
export const ReelLeaks: React.FC = () => {
  const t = useSec();
  const lost = LEAKS.reduce((s, [, n], k) => s + n * ease(t, LEAK_AT[k] + 0.2, 0.8), 0);
  const holes = LEAK_AT.filter((a) => t >= a).length;
  const patched = t > 12 ? Math.min(5, Math.floor((t - 12) / 0.35) + 1) : 0;
  const k = holes - 1;
  return (
    <Reel music="ig-leaks.wav" dur={LEAKS_DUR} sfx={[["ding", 0.4, 0.3], ...LEAK_AT.map((a) => ["pop", a, 0.35] as [string, number, number]), ["success", 12.1, 0.45]]}>
      <Night glow={1.2} />
      <Head at={0.2} top={260} size={84}>You paid for <G>100 leads.</G></Head>
      {t < 12 ? <Head at={2.0} top={470} size={64}>Here's where 40 of them went.</Head> : <Head at={12} top={470} size={66}>Fix the leaks <G>before</G> you buy more leads.</Head>}
      <div style={{ position: "absolute", left: 260, top: 640 }}><Bucket level={100 - lost} holes={holes} patched={patched} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: F.display, fontWeight: 800, fontSize: 150, color: "#fff", letterSpacing: "-0.04em", textShadow: "0 6px 40px rgba(0,0,0,.5)" }}>{Math.round(100 - lost)}</div>
      {k >= 0 && t < 12 ? (
        <div key={k} style={{ position: "absolute", left: 90, right: 90, top: 1220, ...popIn(t, LEAK_AT[k]) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "26px 32px", borderRadius: 30, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.14)" }}>
            <div style={{ width: 76, height: 76, borderRadius: 22, background: "rgba(229,72,77,.18)", display: "grid", placeItems: "center" }}><Icon name={LEAKS[k][2]} size={42} color="#ff8a8e" /></div>
            <div style={{ flex: 1, fontFamily: F.display, fontWeight: 700, fontSize: 42, color: "#fff", letterSpacing: "-0.02em" }}>{LEAKS[k][0]}</div>
            <div style={{ fontFamily: F.display, fontWeight: 800, fontSize: 52, color: "#ff8a8e" }}>−{LEAKS[k][1]}</div>
          </div>
        </div>
      ) : null}
      {t >= 12 ? <div style={{ position: "absolute", right: 70, top: 1180, ...popIn(t, 12) }}><Neuri size={230} mood="proud" t={t} hand="wave" id="lk" /></div> : null}
      {t >= 12.6 ? <div style={{ position: "absolute", left: 90, top: 1290, ...rise(t, 12.6) }}><Logo size={52} dark /><div style={{ fontFamily: F.mono, fontSize: 28, color: "#b9b2ff", marginTop: 14 }}>@neurileai</div></div> : null}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1500, textAlign: "center", fontFamily: F.mono, fontSize: 22, color: "rgba(255,255,255,.45)" }}>Example numbers. Your leaks might be bigger.</div>
    </Reel>
  );
};

// ===================================================================== 3) SUNDAY LUNCH
export const Lane: React.FC<{ top: number; title: string; tag: string; good?: boolean; msgs: Msg[]; scene: React.ReactNode }> = ({ top, title, tag, good, msgs, scene }) => {
  const t = useSec();
  const visible = msgs.filter((m) => t >= m.at && (!("typing" in m) || t < m.typing));
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top, height: 600, borderRadius: 40, overflow: "hidden", background: good ? "linear-gradient(160deg,#f3f1ff,#e6f8ff)" : "#f4f1ec", boxShadow: "0 40px 90px -40px rgba(0,0,0,.6)" }}>
      <div style={{ position: "absolute", left: 30, top: 26, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ padding: "8px 18px", borderRadius: 999, background: good ? C.ink : "#b8aea2", color: "#fff", fontFamily: F.mono, fontSize: 26 }}>{tag}</div>
        <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 36, color: C.ink }}>{title}</div>
      </div>
      <div style={{ position: "absolute", left: 20, top: 96, width: 300, bottom: 20, display: "grid", placeItems: "center" }}>{scene}</div>
      <div style={{ position: "absolute", left: 330, right: 20, top: 20, bottom: 20, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 12, background: C.chat, borderRadius: 28, padding: 16 }}>
        {visible.map((m, i) => <Bubble key={i} m={m} s={1.32} t={t} />)}
      </div>
    </div>
  );
};

export const LUNCH_DUR = 15;
export const ReelLunch: React.FC = () => {
  const t = useSec();
  const A: Msg[] = [
    { at: 2.4, from: "c", text: "Hi! Do you have a slot this week?", human: true },
    { at: 6.4, from: "a", text: "Hi sir, yes available", human: true },
    { at: 7.6, from: "c", text: "Thanks, already booked somewhere else 🙏", human: true }
  ];
  const B: Msg[] = [
    { at: 2.4, from: "c", text: "Hi! Do you have a slot this week?", human: true },
    { at: 2.9, typing: 3.4 },
    { at: 3.4, from: "a", text: "Hi! Yes 😊 Thursday or Friday works?" },
    { at: 4.6, from: "c", text: "Friday!", human: true },
    { at: 5.2, from: "a", booked: "Booked", when: "Friday" }
  ];
  const lunch = (
    <div style={{ textAlign: "center", position: "relative", width: 300 }}>
      <div style={{ fontSize: 64, whiteSpace: "nowrap", letterSpacing: 4 }}>🍛🍚🥗</div>
      <div style={{ marginTop: 18, display: "inline-block", width: 150, height: 74, borderRadius: 14, background: "#2c2939", transform: "rotate(-8deg)" }} />
      <div style={{ fontFamily: F.body, fontSize: 24, color: C.ink2, marginTop: 10 }}>phone face-down</div>
      {t > 5.4 ? <div style={{ marginTop: 18, display: "inline-block", padding: "10px 16px", borderRadius: 14, background: "#ffd166", fontFamily: F.display, fontWeight: 700, fontSize: 28, lineHeight: 1.1, transform: "rotate(-4deg)", ...popIn(t, 5.4) }}>Replies on<br />Monday ☕</div> : null}
    </div>
  );
  const neuri = <Neuri size={250} mood={t > 5.2 ? "proud" : "focus"} t={t} id="ln" />;
  return (
    <Reel music="ig-lunch.wav" dur={LUNCH_DUR} sfx={[["ding", 2.4, 0.4], ["pop", 3.4, 0.35], ["success", 5.2, 0.4], ["pop", 5.4, 0.3], ["whoosh", 9.9, 0.35], ["success", 10.4, 0.4]]}>
      <Light />
      <Head at={0.2} top={250} size={70} dark={false}>Same enquiry. Two businesses.<br /><G>Sunday lunch.</G> 🍛</Head>
      <Show a={1.8} b={9.9}>
        <Lane top={500} title="Business A" tag="A" msgs={A} scene={lunch} />
        <Lane top={1140} title="Business B" tag="B" good msgs={B} scene={neuri} />
      </Show>
      <Show a={9.9} b={LUNCH_DUR}>
        <Light />
        <Head at={10} top={260} size={92} dark={false}>Who got the <G>customer?</G></Head>
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", ...popIn(t, 10.4) }}><Neuri size={360} mood="wink" t={t} hand="wave" id="lw" /></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1060, textAlign: "center", fontFamily: F.display, fontWeight: 700, fontSize: 56, color: C.ink, ...rise(t, 10.8) }}>The one that replied <G>first.</G></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1240, display: "flex", flexDirection: "column", alignItems: "center", gap: 16, ...rise(t, 11.3) }}><Logo size={54} /><div style={{ fontFamily: F.mono, fontSize: 28, color: C.iris }}>@neurileai</div></div>
      </Show>
    </Reel>
  );
};

// ===================================================================== 4) NEURI LEARNS INSTAGRAM
const STEPS: [string, number, "done" | "wait"][] = [["Instagram account connected", 1.0, "done"], ["DMs reach our server", 2.2, "done"], ["Test message received", 3.4, "done"], ["Meta app review", 4.6, "wait"]];

export const LEARN_DUR = 13;
export const ReelLearn: React.FC = () => {
  const t = useSec();
  const bar = 0.08 + 0.12 * ease(t, 4.8, 4);
  return (
    <Reel music="ig-learn.wav" dur={LEARN_DUR} sfx={[["ding", 1.0, 0.3], ["ding", 2.2, 0.3], ["ding", 3.4, 0.3], ["type", 4.6, 0.25], ["whoosh", 8.9, 0.35], ["success", 9.2, 0.4]]}>
      <Night glow={1.3} />
      <Show a={0} b={8.9}>
        <Head at={0.1} top={250} size={70}>We're teaching <G>Neuri</G> to answer our Instagram DMs.</Head>
        <div style={{ position: "absolute", left: 90, right: 90, top: 560, borderRadius: 36, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", padding: "34px 40px", fontFamily: F.mono }}>
          <div style={{ fontSize: 26, color: "#b9b2ff", marginBottom: 26 }}>neuri@neurileai · day 1</div>
          {STEPS.map(([label, at, state]) => t >= at ? (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 20, padding: "16px 0", fontSize: 36, color: "#f4f2ff", ...rise(t, at, 16, 0.4) }}>
              <span style={{ width: 52, textAlign: "center" }}>{state === "done" ? "✅" : "⏳"}</span><span style={{ flex: 1 }}>{label}</span>
            </div>
          ) : null)}
          {t >= 4.6 ? (
            <div style={{ marginTop: 20, height: 22, borderRadius: 11, background: "rgba(255,255,255,.1)", overflow: "hidden" }}>
              <div style={{ width: `${bar * 100}%`, height: "100%", background: "linear-gradient(90deg,#8b7bff,#42d4ff)" }} />
            </div>
          ) : null}
        </div>
        {t >= 4.6 ? <div style={{ position: "absolute", left: 90, top: 1170, ...popIn(t, 4.8) }}><Neuri size={240} mood="wait" t={t} id="lw2" /></div> : null}
        {t >= 6.2 ? <div style={{ position: "absolute", left: 360, right: 90, top: 1240, fontFamily: F.display, fontWeight: 700, fontSize: 46, color: "#fff", lineHeight: 1.15, ...rise(t, 6.2) }}>Neuri is <span style={{ color: "#ff8a8e" }}>not happy</span> about waiting 😤</div> : null}
      </Show>
      <Show a={8.9} b={LEARN_DUR}>
        <EndCard at={9.0} mood="happy" hand="wave" line={<>Follow for day 2: <G>Neuri's first real Instagram reply.</G></>} />
      </Show>
    </Reel>
  );
};

export { pop };
