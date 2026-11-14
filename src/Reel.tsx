// The 9:16 Reel (1080×1920) for Instagram Reels, Stories and WhatsApp Status.
// Content stays inside Instagram's safe zone: nothing important above y≈250 or below y≈1480.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, F } from "./theme";
import { FPS, TimeCtx, ease, out, pop, popIn, rise, useT } from "./tl";
import { Bubble, Card, Count, G, Icon, IconBadge, Light, Logo, Msg, Night, Phone, Pill, Title } from "./ui";
import { Clock, LockScreen, clock } from "./scenes1";
import reelTimeline from "./reel-timeline.json";

export const RTL = reelTimeline as { duration: number; scenes: { id: string; start: number; end: number }[]; beats: Record<string, { start: number; end: number; text: string }> };
const RB = (id: string) => RTL.beats[id].start;
const RE = (id: string) => RTL.beats[id].end;
const RW = (id: string, phrase: string, shift = 0) => {
  const b = RTL.beats[id], i = b.text.toLowerCase().indexOf(phrase.toLowerCase());
  if (i < 0) throw new Error(`"${phrase}" not in ${id}`);
  return b.start + (i / b.text.length) * (b.end - b.start) + shift;
};

const Head: React.FC<{ at: number; top?: React.ReactNode; children: React.ReactNode; dark?: boolean }> = ({ at, top, children, dark }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 270, textAlign: "center", ...rise(t, at - 0.15, 24, 0.5) }}>
      {top ? <div style={{ fontFamily: F.mono, fontSize: 28, letterSpacing: "0.14em", textTransform: "uppercase", color: dark ? "#b9b2ff" : C.iris, marginBottom: 14 }}>{top}</div> : null}
      <Title size={92} dark={dark} style={{ lineHeight: 1.0 }}>{children}</Title>
    </div>
  );
};
// A big chat card (instead of a small phone) so messages are readable on a phone screen.
const ChatCard: React.FC<{ name: string; initials: string; status: string; msgs: Msg[]; height?: number }> = ({ name, initials, status, msgs, height = 700 }) => {
  const t = useT();
  const s = 1.45;
  const visible = msgs.filter((m) => t >= m.at && (!("typing" in m) || t < m.typing));
  return (
    <div style={{ width: 920, height, borderRadius: 40, overflow: "hidden", background: C.chat, display: "flex", flexDirection: "column", boxShadow: "0 2px 6px rgba(21,19,31,.06), 0 60px 120px -50px rgba(40,30,110,.45)", fontFamily: F.body }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "24px 30px", background: "#fff", borderBottom: "1px solid #ecebf1" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: C.grad, color: "#fff", display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 700, fontSize: 28 }}>{initials}</div>
        <div><div style={{ fontWeight: 700, fontSize: 32, color: C.ink }}>{name}</div><div style={{ fontSize: 23, color: C.ink3 }}><span style={{ display: "inline-block", width: 12, height: 12, borderRadius: "50%", background: "#22b46e", marginRight: 10 }} />{status}</div></div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 14, padding: "24px 26px 30px", overflow: "hidden" }}>
        {visible.map((m, i) => <Bubble key={i} m={m} s={s} t={t} />)}
      </div>
    </div>
  );
};

const Chip: React.FC<{ children: React.ReactNode; color?: string; bg?: string }> = ({ children, color = C.mint, bg = "#e9f7ef" }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: F.mono, fontWeight: 500, fontSize: 30, padding: "12px 22px", borderRadius: 14, color, background: bg }}>{children}</span>
);

const RHook: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Night glow={0.7 + 0.6 * ease(t, RB("r1") + 0.9, 1.2)} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", ...rise(t, 0, 20, 1) }}><Clock minutes={23 * 60 + 47} size={190} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", ...rise(t, 0.3, 40, 1) }}>
        <div style={{ transform: "scale(0.86)", transformOrigin: "top center" }}><LockScreen at={RB("r1") + 0.9} /></div>
      </div>
    </AbsoluteFill>
  );
};

const RPain: React.FC = () => {
  const t = useT();
  const r3 = RB("r3");
  const minutes = interpolate(t, [r3 - 0.2, r3 + 1.8], [23 * 60 + 47, 24 * 60 + 8 * 60 + 2], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => x * x * (3 - 2 * x) });
  const comp = pop(t, r3 + 1.6, 15);
  const late = ease(t, RE("r3") - 0.3, 0.4);
  return (
    <AbsoluteFill>
      <Night glow={0.9} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Clock minutes={minutes} size={170} color={late > 0.5 ? "#ffb3b3" : "#ece9ff"} />
        <div style={{ height: 90, opacity: late, transform: `scale(${0.9 + 0.1 * late})` }}><Title size={78} dark style={{ color: "#ff8a8a" }}>Too late.</Title></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative" }}>
          <Phone dark name="Skyline Residences" initials="SR" status="last seen yesterday" time={clock(minutes).hm} width={370}
            msgs={[{ at: 0, from: "c", text: "Hi! Is the 3-bed still available? I'd like to see it this weekend.", time: "11:47 PM ✓✓" }]} />
          <div style={{ position: "absolute", left: 18, right: 18, top: 64, borderRadius: 22, padding: "16px 18px", background: "rgba(30,28,44,.95)", color: "#fff", fontFamily: F.body, boxShadow: "0 20px 50px rgba(0,0,0,.45)", opacity: Math.min(1, comp * 1.3), transform: `translateY(${(1 - comp) * -50}px)` }}>
            <div style={{ fontSize: 15, opacity: 0.8 }}>WHATSAPP · 7:58 AM</div>
            <div style={{ marginTop: 6, fontWeight: 700, fontSize: 19 }}>Prime Homes</div>
            <div style={{ fontSize: 18 }}>Yes! Saturday 11 am works. See you then 🙂</div>
            <div style={{ marginTop: 8, display: "inline-block", fontFamily: F.mono, fontSize: 13, padding: "4px 9px", borderRadius: 8, background: "rgba(255,138,138,.18)", color: "#ffb3b3" }}>BOOKED WITH A COMPETITOR</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RTurn: React.FC = () => {
  const t = useT();
  const r4 = RB("r4");
  const minutes = interpolate(t, [r4 - 0.3, r4 + 1.0], [24 * 60 + 8 * 60 + 2, 23 * 60 + 47], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 3) });
  const wipe = ease(t, RW("r4", "with"), 0.9);
  return (
    <AbsoluteFill>
      <Night glow={1.2} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 300, opacity: out(t, RW("r4", "with") + 0.3, 0.4) }}><Clock minutes={minutes} size={200} /></AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `circle(${wipe * 130}% at 50% 40%)` }}>
        <Light />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 340 }}>
          <div style={popIn(t, RW("r4", "Neurile"))}><Logo size={118} /></div>
          <div style={{ marginTop: 34, ...rise(t, RW("r4", "Neurile") + 0.4, 18) }}><Title size={64} style={{ fontWeight: 600, color: C.ink2 }}>Your <G>AI sales team.</G></Title></div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const RWhatsApp: React.FC = () => {
  const t = useT();
  const r5 = RB("r5");
  return (
    <AbsoluteFill>
      <Light />
      <Head at={r5} top="WhatsApp AI">Replies in <G>seconds.</G></Head>
      <div style={{ position: "absolute", left: 0, right: 0, top: 540, display: "flex", justifyContent: "center", ...rise(t, r5 - 0.2, 40, 0.6) }}>
        <div style={{ position: "relative" }}>
          <ChatCard name="Skyline Residences" initials="SR" status="AI assistant · replies instantly" height={590}
            msgs={[
              { at: r5 - 0.1, from: "c", text: "Hi! Is the 3-bed still available?", time: "11:47 PM" },
              { at: r5 + 0.5, typing: r5 + 1.4 },
              { at: r5 + 1.4, from: "a", text: "Yes! 3-beds start at AED 2.4M, 1,850 sq ft. Want the floor plans?", time: "11:47 PM" },
              { at: RW("r5", "brochures") - 0.3, from: "a", doc: "Floor plans & price list", meta: "12 pages · PDF" }
            ]} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 618, display: "flex", justifyContent: "center", gap: 16 }}>
            <div style={popIn(t, r5 + 1.7)}><Chip><Icon name="bolt" size={28} />Replied in 4 sec</Chip></div>
            <div style={popIn(t, RW("r5", "day and night"))}><Chip color={C.iris} bg="#efedff"><Icon name="bolt" size={28} />24/7</Chip></div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RBooking: React.FC = () => {
  const t = useT();
  const r6 = RB("r6");
  const slots = [["10:00", true], ["11:00", false], ["12:30", false], ["14:00", true], ["15:30", false], ["17:00", false]] as const;
  const pick = r6 + 0.3;
  return (
    <AbsoluteFill>
      <Light />
      <Head at={r6} top="Appointments">Books the <G>visit.</G></Head>
      <div style={{ position: "absolute", left: 90, right: 90, top: 560, ...rise(t, r6 - 0.2, 40, 0.5) }}>
        <Card style={{ padding: 46 }}>
          <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 42 }}>Saturday · open slots</div>
          <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {slots.map(([time, full]) => {
              const chosen = time === "11:00" && t >= pick;
              return <div key={time} style={{ padding: "24px 0", textAlign: "center", borderRadius: 18, fontFamily: F.mono, fontSize: 34, background: chosen ? C.ink : full ? "#f1f0f6" : "#fff", color: chosen ? "#fff" : full ? "#b2afc4" : C.ink, boxShadow: chosen ? "0 18px 40px -18px rgba(21,19,31,.7)" : `inset 0 0 0 1.5px ${C.line}`, textDecoration: full ? "line-through" : "none", transform: chosen ? `scale(${1 + 0.06 * pop(t, pick)})` : undefined }}>{time}</div>;
            })}
          </div>
          <div style={{ marginTop: 28, padding: "24px 28px", borderRadius: 20, background: "linear-gradient(135deg, rgba(139,123,255,.14), rgba(66,212,255,.14))", ...popIn(t, pick + 0.3) }}>
            <div style={{ fontFamily: F.mono, fontSize: 22, color: C.iris, letterSpacing: "0.08em" }}>✓ SITE VISIT BOOKED</div>
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 40, marginTop: 6 }}>Sarah · Sat 11:00 AM</div>
          </div>
          <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 14, fontSize: 30, color: C.ink2, fontFamily: F.body, ...rise(t, RW("r6", "reminder"), 14, 0.4) }}><Icon name="bell" size={34} color={C.iris} />Reminder sent on WhatsApp</div>
        </Card>
      </div>
    </AbsoluteFill>
  );
};

const RCalling: React.FC = () => {
  const t = useT();
  const r7 = RB("r7");
  const talking = t >= r7 && t <= RE("r7");
  const results = [["Interested", C.mint, "#e9f7ef", "finds"], ["Call back 6 PM", "#9a6400", "#fbf3e2", "still"], ["Visit booked", C.iris, "#efedff", "buy"]] as const;
  return (
    <AbsoluteFill>
      <Light />
      <Head at={r7} top="AI calling">Calls your <G>old leads.</G></Head>
      <div style={{ position: "absolute", left: 140, right: 140, top: 560, ...rise(t, r7 - 0.2, 40, 0.5) }}>
        <div style={{ borderRadius: 40, background: "radial-gradient(120% 80% at 50% 0%, #3b2f8f 0%, #15131f 62%)", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", padding: "46px 30px 50px", fontFamily: F.body, boxShadow: "0 60px 120px -50px rgba(40,30,110,.6)" }}>
          <div style={{ fontFamily: F.mono, fontSize: 24, letterSpacing: "0.12em", color: "#b9b2ff" }}>AI CALLER · 4,800 OLD LEADS</div>
          <div style={{ marginTop: 30, width: 130, height: 130, borderRadius: "50%", background: C.grad, display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 700, fontSize: 56, boxShadow: `0 0 0 ${10 + 12 * Math.abs(Math.sin(t * 2.4))}px rgba(139,123,255,.18)` }}>R</div>
          <div style={{ marginTop: 22, fontFamily: F.display, fontWeight: 700, fontSize: 44 }}>Ryan Mitchell</div>
          <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 7, height: 80 }}>
            {Array.from({ length: 20 }, (_, k) => <i key={k} style={{ width: 9, height: 80 * (talking ? 0.25 + 0.75 * Math.abs(Math.sin(t * (6 + (k % 5)) + k * 1.3)) : 0.15), borderRadius: 5, background: "linear-gradient(#8b7bff,#42d4ff)" }} />)}
          </div>
        </div>
        <div style={{ marginTop: 28, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          {results.map(([label, color, bg, w]) => <div key={label} style={popIn(t, RW("r7", w))}><Chip color={color} bg={bg}><Icon name="check" size={28} width={2.6} />{label}</Chip></div>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RAlerts: React.FC = () => {
  const t = useT();
  const r8 = RB("r8");
  return (
    <AbsoluteFill>
      <Light />
      <Head at={r8} top="Lead alerts">Hot leads → <G>your team.</G></Head>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", ...rise(t, r8 - 0.2, 40, 0.5) }}>
        <ChatCard name="NeurileAI · Lead alerts" initials="N" status="to: Omar (Sales)" height={540}
          msgs={[{ at: r8 + 0.4, from: "a", text: "🔥 New hot lead for you, Omar\n\nSarah Ahmed · +971 50 ••• 210\n3-bed · budget AED 2.4M\nSite visit Sat 11 AM", time: "9:14 AM" }]} />
      </div>
    </AbsoluteFill>
  );
};

const RDashboard: React.FC = () => {
  const t = useT();
  const r9 = RB("r9");
  const kpi = [["New enquiries", 47], ["Hot leads", 18], ["Visits today", 9], ["Sales this month", 31]] as const;
  return (
    <AbsoluteFill>
      <Light />
      <Head at={r9} top="Dashboard">Everything in <G>one place.</G></Head>
      <div style={{ position: "absolute", left: 90, right: 90, top: 560, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
        {kpi.map(([label, n], i) => (
          <div key={label} style={popIn(t, r9 + 0.1 + i * 0.15)}>
            <Card style={{ padding: 34, borderRadius: 28 }}>
              <div style={{ fontSize: 26, color: C.ink3 }}>{label}</div>
              <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 84, marginTop: 4 }}><Count to={n} at={r9 + 0.3} dur={1.2} /></div>
            </Card>
          </div>
        ))}
        <div style={{ gridColumn: "span 2", ...rise(t, r9 + 0.6, 20, 0.5) }}>
          <Card style={{ padding: "34px 36px", borderRadius: 28, height: 300, display: "flex", alignItems: "flex-end", gap: 14 }}>
            {[34, 48, 41, 62, 55, 72, 66, 84, 79, 100].map((h, i) => <div key={i} style={{ flex: 1, height: `${h * ease(t, r9 + 0.7 + i * 0.05, 0.6)}%`, borderRadius: 10, background: i === 9 ? C.grad : "#e7e4fb" }} />)}
          </Card>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RSetup: React.FC = () => {
  const t = useT();
  const r10 = RB("r10");
  const steps = [["chat", "Connect your WhatsApp"], ["brain", "Teach it your business"], ["check", "Test it together"]];
  return (
    <AbsoluteFill>
      <Light />
      <Head at={r10} top="Getting started">Live within <G>a few days.</G></Head>
      <div style={{ position: "absolute", left: 110, right: 110, top: 600, display: "flex", flexDirection: "column", gap: 20 }}>
        {steps.map(([ic, label], i) => (
          <div key={label} style={rise(t, r10 + 0.2 + i * 0.25, 24, 0.45)}>
            <Card style={{ padding: "26px 32px", borderRadius: 28, display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: C.grad, color: "#fff", display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 700, fontSize: 28, flex: "none" }}>{i + 1}</div>
              <div style={{ fontFamily: F.display, fontWeight: 650, fontSize: 38 }}>{label}</div>
            </Card>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 14 }}>
          <div style={popIn(t, RW("r10", "No code"))}><Pill strong style={{ fontSize: 32 }}><Icon name="check" size={30} color="#9ff0c9" width={2.6} />No code</Pill></div>
          <div style={popIn(t, RW("r10", "No new staff"))}><Pill strong style={{ fontSize: 32 }}><Icon name="check" size={30} color="#9ff0c9" width={2.6} />No new staff</Pill></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RCta: React.FC = () => {
  const t = useT();
  const r11 = RB("r11"), r12 = RB("r12");
  return (
    <AbsoluteFill>
      <Night glow={1.2} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 470 }}>
        <div style={popIn(t, r11)}><Logo size={120} dark /></div>
        <div style={{ marginTop: 40, ...rise(t, RW("r11", "Never"), 18) }}><Title size={70} dark>Never lose a <G>lead</G> again.</Title></div>
        <div style={{ marginTop: 60, ...popIn(t, r12) }}>
          <div style={{ padding: "30px 64px", borderRadius: 999, background: C.grad, color: C.ink, fontFamily: F.display, fontWeight: 700, fontSize: 56, boxShadow: `0 0 ${60 + 30 * Math.sin(t * 2)}px rgba(139,123,255,.5)` }}>Book your demo</div>
        </div>
        <div style={{ marginTop: 40, fontFamily: F.display, fontWeight: 700, fontSize: 76, color: "#fff", letterSpacing: "-0.03em", ...rise(t, RW("r12", "neurile"), 16) }}>neurileai.com</div>
        <div style={{ marginTop: 34, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, ...rise(t, RW("r12", "neurile") + 0.6, 14) }}>
          {[["chat", "+91 96505 68252"], ["instagram", "@neurileai"]].map(([ic, v]) => <Pill key={v} style={{ background: "rgba(255,255,255,.08)", color: "#ece9ff", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.14)", fontSize: 32 }}><Icon name={ic} size={32} color="#b9b2ff" />{v}</Pill>)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SCENES: Record<string, React.FC> = { hook: RHook, pain: RPain, turn: RTurn, whatsapp: RWhatsApp, booking: RBooking, calling: RCalling, alerts: RAlerts, dashboard: RDashboard, setup: RSetup, cta: RCta };
const DARK = new Set(["hook", "pain", "cta"]);

const Wrap: React.FC<{ start: number; end: number; last?: boolean; children: React.ReactNode }> = ({ start, end, last, children }) => {
  const t = useCurrentFrame() / FPS + start;
  const o = (start <= 0 ? 1 : ease(t, start, 0.3)) * (last ? out(t, end - 0.8, 0.8) : out(t, end - 0.3, 0.3));
  return <TimeCtx.Provider value={t}><AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill></TimeCtx.Provider>;
};

// Reel-style captions: 2–4 words at a time, big and bold, key words in brand colour.
const clean = (s: string) => s.replace(/neurile A-I dot com/gi, "neurileai.com").replace(/Neurile A-I/g, "NeurileAI").replace(/eleven forty-seven/gi, "11:47");
const KEY = /^(11:47|NeurileAI\.?|neurileai\.com\.?|seconds,?|asleep\.?|someone|else\.|few|days\.?|old|leads,?|hot|dashboard\.?|lead)$/i;
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const beat = Object.values(RTL.beats).find((b) => t >= b.start - 0.05 && t <= b.end + 0.25);
  if (!beat) return null;
  const words = clean(beat.text).split(" ");
  const groups: string[][] = [];
  for (const w of words) {
    const g = groups[groups.length - 1];
    if (!g || g.length >= 3 || /[.,?]$/.test(g[g.length - 1])) groups.push([w]); else g.push(w);
  }
  const total = groups.reduce((n, g) => n + g.join(" ").length + 1, 0);
  let acc = 0, idx = groups.length - 1, gStart = beat.start;
  for (let i = 0; i < groups.length; i++) {
    const s = beat.start + (acc / total) * (beat.end - beat.start);
    acc += groups[i].join(" ").length + 1;
    const e = beat.start + (acc / total) * (beat.end - beat.start);
    if (t < e) { idx = i; gStart = s; break; }
  }
  const p = pop(t, gStart, 16);
  const sceneId = RTL.scenes.find((s) => t >= s.start - 0.3 && t <= s.end + 0.5)?.id || "";
  const dark = DARK.has(sceneId) || (sceneId === "turn" && t < RW("r4", "with"));
  return (
    <AbsoluteFill style={{ alignItems: "center", pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 1345, left: 60, right: 60, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "16px 30px", borderRadius: 22, background: dark ? "rgba(0,0,0,.55)" : "rgba(21,19,31,.9)", fontFamily: F.display, fontWeight: 800, fontSize: 66, lineHeight: 1.1, letterSpacing: "-0.02em", color: "#fff", textAlign: "center", transform: `scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 1.5) }}>
          {groups[idx].map((w, i) => <span key={i} style={KEY.test(w) ? { color: "#8fd8ff" } : undefined}>{w}{i < groups[idx].length - 1 ? " " : ""}</span>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const musicVolume = (f: number) => {
  const t = f / FPS;
  let duck = 0;
  for (const b of Object.values(RTL.beats)) {
    if (t < b.start - 0.3 || t > b.end + 0.4) continue;
    duck = Math.max(duck, interpolate(t, [b.start - 0.3, b.start, b.end, b.end + 0.4], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  }
  return (0.7 - 0.32 * duck) * interpolate(t, [RTL.duration - 1.5, RTL.duration], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};
const SFX: [string, number, number][] = [
  ["ding", RB("r1") + 0.9, 0.5], ["ding", RB("r3") + 1.6, 0.45], ["rewind", RB("r4") - 0.3, 0.35],
  ["pop", RB("r5") + 1.4, 0.35], ["pop", RW("r5", "brochures") - 0.3, 0.3], ["success", RB("r6") + 0.6, 0.35],
  ["ring", RB("r7") - 0.5, 0.3], ["ding", RB("r8") + 0.4, 0.4], ["success", RW("r10", "No code"), 0.3], ["success", RB("r12"), 0.35]
];

// Cover image for the Instagram grid.
export const ReelCover: React.FC = () => (
  <TimeCtx.Provider value={99}>
    <AbsoluteFill>
      <Night glow={1.4} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 280, textAlign: "center" }}>
        <Title size={112} dark style={{ lineHeight: 1 }}>Who answers<br />at <G>11:47 PM?</G></Title>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: "scale(0.92)", transformOrigin: "top center" }}><LockScreen at={0} /></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, display: "flex", justifyContent: "center" }}><Logo size={64} dark /></div>
    </AbsoluteFill>
  </TimeCtx.Provider>
);

export const ReelFilm: React.FC = () => (
  <AbsoluteFill style={{ background: C.night }}>
    {RTL.scenes.map((s, i) => {
      const start = i === 0 ? 0 : s.start - 0.25;
      const end = i < RTL.scenes.length - 1 ? RTL.scenes[i + 1].start - 0.25 + 0.3 : RTL.duration;
      const Comp = SCENES[s.id];
      return (
        <Sequence key={s.id} from={Math.round(start * FPS)} durationInFrames={Math.round((end - start) * FPS)} name={s.id}>
          <Wrap start={start} end={end} last={i === RTL.scenes.length - 1}><Comp /></Wrap>
        </Sequence>
      );
    })}
    <Captions />
    <Audio src={staticFile("reel-voice.wav")} />
    <Audio src={staticFile("reel-music.wav")} volume={musicVolume} />
    {SFX.map(([name, at, vol], i) => (
      <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(3 * FPS)} name={`sfx ${name}`}>
        <Audio src={staticFile(`sfx-${name}.wav`)} volume={vol} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
