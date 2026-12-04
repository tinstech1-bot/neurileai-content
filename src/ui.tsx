// Shared building blocks for the film.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, F } from "./theme";
import { ease, pop, popIn, useT } from "./tl";

// ---------------- Backgrounds ----------------
export const Night: React.FC<{ glow?: number }> = ({ glow = 1 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(1200px 800px at 70% 40%, rgba(91,75,219,${0.16 * glow}), transparent 60%), radial-gradient(900px 700px at 15% 90%, rgba(15,159,192,${0.08 * glow}), transparent 60%), ${C.night}` }} />
);
export const Light: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(1100px 700px at 85% 10%, rgba(139,123,255,0.16), transparent 60%), radial-gradient(900px 700px at 5% 100%, rgba(66,212,255,0.12), transparent 60%), ${C.pearl}` }} />
);

// ---------------- Type ----------------
export const Eyebrow: React.FC<{ children: React.ReactNode; dark?: boolean; style?: React.CSSProperties }> = ({ children, dark, style }) => (
  <div style={{ fontFamily: F.mono, fontSize: 22, letterSpacing: "0.12em", textTransform: "uppercase", color: dark ? "#b9b2ff" : C.iris, fontWeight: 500, ...style }}>{children}</div>
);
export const Title: React.FC<{ children: React.ReactNode; size?: number; dark?: boolean; style?: React.CSSProperties }> = ({ children, size = 76, dark, style }) => (
  <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: size, lineHeight: 1.02, letterSpacing: "-0.035em", color: dark ? "#f4f2ff" : C.ink, ...style }}>{children}</div>
);
export const G: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ background: C.grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{children}</span>
);

// ---------------- Logo ----------------
export const Mark: React.FC<{ size: number; white?: boolean }> = ({ size, white }) => (
  <svg viewBox="0 0 32 32" width={size} height={size}>
    <defs><linearGradient id="nlg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8b7bff" /><stop offset="1" stopColor="#42d4ff" /></linearGradient></defs>
    <path d="M8 24L16 8l8 16M10.5 19h11" fill="none" stroke={white ? "#fff" : "url(#nlg)"} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8" cy="24" r="3.2" fill={white ? "#fff" : "#8b7bff"} /><circle cx="16" cy="8" r="3.2" fill={white ? "#fff" : "#6aa8ff"} /><circle cx="24" cy="24" r="3.2" fill={white ? "#fff" : "#42d4ff"} />
  </svg>
);
export const Logo: React.FC<{ size?: number; dark?: boolean }> = ({ size = 120, dark }) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.28 }}>
    <Mark size={size * 1.05} />
    <div style={{ fontFamily: F.display, fontWeight: 800, fontSize: size, letterSpacing: "-0.045em", color: dark ? "#fff" : C.ink, lineHeight: 1 }}>
      neurile<G>AI</G>
    </div>
  </div>
);

// ---------------- Icons (simple line icons) ----------------
const P: Record<string, React.ReactNode> = {
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  voice: <><path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /></>,
  brain: <><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a3 3 0 0 0-3-1z" /><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" /><path d="M10 21h4" /></>,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 20a7 7 0 0 1 14 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5a7 7 0 0 1 4 6.5" /></>,
  megaphone: <><path d="M3 10v4l13 5V5z" /><path d="M16 9a3 3 0 0 1 0 6M7 15l1 5h3l-1-4" /></>,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  pause: <><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" /></>,
  form: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
  sheet: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18" /></>,
  car: <><path d="M3 15l2-6a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6v4h-3v-2H6v2H3z" /><circle cx="7.5" cy="14.5" r="1" /><circle cx="16.5" cy="14.5" r="1" /></>,
  building: <><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3" /></>,
  clinic: <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M12 7v10M7 12h10" /></>,
  cap: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6" /></>,
  umbrella: <><path d="M3 12a9 9 0 0 1 18 0z" /><path d="M12 12v7a2 2 0 0 1-4 0" /></>,
  plane: <path d="M10 14l-7-2 1-2 8 0 4-7h2l-1 7 5 1v2l-5 1 1 7h-2l-4-7z" />,
  sofa: <><path d="M4 12V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" /><path d="M2 12a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 17v2M19 17v2" /></>,
  gym: <path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>
};
export const Icon: React.FC<{ name: string; size?: number; color?: string; width?: number }> = ({ name, size = 32, color = "currentColor", width = 1.8 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">{P[name]}</svg>
);
export const IconBadge: React.FC<{ name: string; size?: number; dark?: boolean }> = ({ name, size = 64, dark }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.3, display: "grid", placeItems: "center", background: dark ? "rgba(139,123,255,0.16)" : "linear-gradient(135deg, rgba(139,123,255,0.16), rgba(66,212,255,0.16))", color: dark ? "#cfc8ff" : C.iris, flex: "none" }}>
    <Icon name={name} size={size * 0.5} />
  </div>
);

// ---------------- Cards & pills ----------------
export const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({ children, style, dark }) => (
  <div style={{ background: dark ? "rgba(255,255,255,0.05)" : C.paper, border: dark ? "1px solid rgba(255,255,255,0.09)" : "none", borderRadius: 32, boxShadow: dark ? "none" : "0 2px 6px rgba(21,19,31,.05), 0 40px 90px -40px rgba(40,30,110,.30)", padding: 40, color: dark ? "#f4f2ff" : C.ink, fontFamily: F.body, ...style }}>{children}</div>
);
export const Pill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; strong?: boolean }> = ({ children, style, strong }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "14px 24px", borderRadius: 999, fontFamily: F.body, fontWeight: 600, fontSize: 26, background: strong ? C.ink : C.paper, color: strong ? "#fff" : C.ink, boxShadow: strong ? "0 16px 40px -18px rgba(21,19,31,.6)" : "inset 0 0 0 1.5px " + C.line, ...style }}>{children}</div>
);

// ---------------- Phone with a WhatsApp-style chat ----------------
export type Msg =
  | { at: number; from: "c" | "a"; text: string; time?: string; human?: boolean; dim?: boolean }
  | { at: number; from: "a" | "c"; voice: string }
  | { at: number; from: "a"; doc: string; meta: string }
  | { at: number; from: "a"; booked: string; when: string }
  | { at: number; typing: number }; // typing dots from `at` until `typing`

export const Phone: React.FC<{ name: string; initials: string; status?: string; time?: string; msgs: Msg[]; width?: number; style?: React.CSSProperties; dark?: boolean; stamp?: string }> = ({ name, initials, status = "AI assistant · replies instantly", time = "11:47", msgs, width = 440, style, dark, stamp = "Today · 11:47 PM" }) => {
  const t = useT();
  const s = width / 440;
  const visible = msgs.filter((m) => t >= m.at && (!("typing" in m) || t < m.typing));
  return (
    <div style={{ width, height: width * 2.04, padding: 14 * s, borderRadius: 66 * s, background: "linear-gradient(145deg,#2c2939,#0c0b12)", boxShadow: dark ? "0 0 120px rgba(139,123,255,0.25), inset 0 0 0 2px rgba(255,255,255,0.08)" : "0 2px 6px rgba(21,19,31,.06), 0 60px 120px -40px rgba(40,30,110,.45), inset 0 0 0 2px rgba(255,255,255,0.08)", position: "relative", flex: "none", ...style }}>
      <div style={{ position: "absolute", top: 30 * s, left: "50%", width: 120 * s, height: 32 * s, transform: "translateX(-50%)", background: "#000", borderRadius: 20, zIndex: 5 }} />
      <div style={{ height: "100%", borderRadius: 54 * s, overflow: "hidden", background: C.chat, display: "flex", flexDirection: "column", fontFamily: F.body }}>
        <div style={{ display: "flex", justifyContent: "space-between", padding: `${24 * s}px ${36 * s}px ${10 * s}px`, background: "#fff", fontSize: 19 * s, fontWeight: 600 }}><span style={{ fontFamily: F.mono }}>{time}</span><span style={{ letterSpacing: 2 }}>▮▮▮</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 * s, padding: `${12 * s}px ${20 * s}px ${16 * s}px`, background: "#fff", borderBottom: "1px solid #ecebf1" }}>
          <div style={{ width: 52 * s, height: 52 * s, borderRadius: "50%", background: C.grad, color: "#fff", display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 700, fontSize: 19 * s }}>{initials}</div>
          <div style={{ lineHeight: 1.25 }}><div style={{ fontWeight: 700, fontSize: 21 * s, color: C.ink }}>{name}</div><div style={{ fontSize: 15 * s, color: C.ink3 }}><span style={{ display: "inline-block", width: 9 * s, height: 9 * s, borderRadius: "50%", background: "#22b46e", marginRight: 7 * s }} />{status}</div></div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 9 * s, padding: `${16 * s}px ${16 * s}px ${22 * s}px`, overflow: "hidden" }}>
          <div style={{ alignSelf: "center", fontFamily: F.mono, fontSize: 14 * s, color: C.ink3, background: "rgba(255,255,255,.85)", padding: `${7 * s}px ${12 * s}px`, borderRadius: 9 * s, marginBottom: 4 * s }}>{stamp}</div>
          {visible.map((m, i) => <Bubble key={i} m={m} s={s} t={t} />)}
        </div>
      </div>
    </div>
  );
};

export const Bubble: React.FC<{ m: Msg; s: number; t: number }> = ({ m, s, t }) => {
  const st: React.CSSProperties = { ...popIn(t, m.at), transformOrigin: "bottom" };
  const base: React.CSSProperties = { whiteSpace: "pre-line", maxWidth: "84%", padding: `${11 * s}px ${15 * s}px ${12 * s}px`, borderRadius: 20 * s, fontSize: 19 * s, lineHeight: 1.4, color: C.ink, boxShadow: "0 1px 1px rgba(0,0,0,.06)" };
  if ("typing" in m) return <div style={{ ...st, ...base, alignSelf: "flex-start", background: "#fff", display: "flex", gap: 6 * s, padding: `${16 * s}px ${18 * s}px` }}>{[0, 1, 2].map((k) => <i key={k} style={{ width: 9 * s, height: 9 * s, borderRadius: "50%", background: "#a9a6b8", opacity: 0.35 + 0.65 * Math.abs(Math.sin((t * 5 - k * 0.6))) }} />)}</div>;
  const mine = m.from === "c";
  const side: React.CSSProperties = mine ? { alignSelf: "flex-end", background: C.me, borderBottomRightRadius: 6 * s } : { alignSelf: "flex-start", background: "#fff", borderBottomLeftRadius: 6 * s };
  const tag = !mine ? <span style={{ display: "inline-block", marginRight: 8 * s, padding: `${1 * s}px ${8 * s}px`, borderRadius: 7 * s, fontFamily: F.mono, fontSize: 13 * s, fontWeight: 600, color: "#fff", background: C.grad, verticalAlign: 2 * s }}>AI</span> : null;
  if ("voice" in m) return (
    <div style={{ ...st, ...base, ...side, display: "flex", alignItems: "center", gap: 12 * s, minWidth: 260 * s }}>
      <div style={{ width: 38 * s, height: 38 * s, borderRadius: "50%", background: mine ? "#1f9d6b" : C.iris, color: "#fff", display: "grid", placeItems: "center", fontSize: 14 * s }}>▶</div>
      <div style={{ display: "flex", gap: 3 * s, alignItems: "center", height: 30 * s }}>{Array.from({ length: 20 }, (_, k) => <i key={k} style={{ width: 4 * s, borderRadius: 2, background: mine ? "#5aa985" : "#9d93f0", height: (8 + 20 * Math.abs(Math.sin(k * 1.7))) * s }} />)}</div>
      <span style={{ fontFamily: F.mono, fontSize: 14 * s, color: C.ink3 }}>{m.voice}</span>
    </div>
  );
  if ("doc" in m) return (
    <div style={{ ...st, ...base, ...side, display: "flex", alignItems: "center", gap: 14 * s, width: "80%" }}>
      <div style={{ width: 46 * s, height: 56 * s, borderRadius: 8 * s, background: C.red, color: "#fff", display: "grid", placeItems: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 13 * s }}>PDF</div>
      <div><div style={{ fontWeight: 700, fontSize: 18 * s }}>{m.doc}</div><div style={{ fontSize: 14 * s, color: C.ink3 }}>{m.meta}</div></div>
    </div>
  );
  if ("booked" in m) return (
    <div style={{ ...st, ...side, width: "82%", flexShrink: 0, borderRadius: 20 * s, overflow: "hidden", background: "#fff", boxShadow: "0 1px 1px rgba(0,0,0,.06)" }}>
      <div style={{ background: C.grad, color: "#fff", padding: `${10 * s}px ${16 * s}px`, fontFamily: F.mono, fontSize: 14 * s, fontWeight: 600, letterSpacing: "0.05em" }}>✓ {m.booked.toUpperCase()}</div>
      {m.when ? <div style={{ padding: `${12 * s}px ${16 * s}px ${14 * s}px` }}><div style={{ fontWeight: 700, fontSize: 20 * s, color: C.ink }}>{m.when}</div></div> : null}
    </div>
  );
  return <div style={{ ...st, ...base, ...side, opacity: (st.opacity as number) * (m.dim ? 0.55 : 1) }}>{m.human ? null : tag}{m.text}{m.time ? <span style={{ display: "block", textAlign: "right", fontSize: 12 * s, color: C.ink3, marginTop: 3 * s }}>{m.time}</span> : null}</div>;
};

// ---------------- Feature row (lights up while it is being talked about) ----------------
export const Feature: React.FC<{ icon: string; title: string; sub?: string; at: number; until?: number }> = ({ icon, title, sub, at, until = 1e9 }) => {
  const t = useT();
  const on = t >= at && t < until;
  const p = ease(t, at - 0.2, 0.6);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "26px 30px", borderRadius: 28, opacity: 0.25 + 0.75 * p, transform: `translateX(${(1 - p) * 30}px)`, background: on ? C.paper : "transparent", boxShadow: on ? "0 2px 6px rgba(21,19,31,.05), 0 30px 70px -36px rgba(40,30,110,.35)" : "none", transition: "none" }}>
      <IconBadge name={icon} size={66} />
      <div><div style={{ fontFamily: F.display, fontWeight: 650, fontSize: 34, letterSpacing: "-0.02em", color: C.ink }}>{title}</div>{sub ? <div style={{ fontFamily: F.body, fontSize: 22, color: C.ink2, marginTop: 4 }}>{sub}</div> : null}</div>
    </div>
  );
};

// ---------------- Browser window (dashboard) ----------------
export const Window: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; title?: string }> = ({ children, style, title = "NeurileAI · Sales desk" }) => (
  <div style={{ background: C.paper, borderRadius: 30, overflow: "hidden", boxShadow: "0 2px 6px rgba(21,19,31,.05), 0 60px 120px -50px rgba(40,30,110,.45)", display: "flex", flexDirection: "column", fontFamily: F.body, color: C.ink, ...style }}>
    <div style={{ height: 58, display: "flex", alignItems: "center", gap: 10, padding: "0 24px", borderBottom: "1px solid " + C.line, background: "#fbfbfd" }}>
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} style={{ width: 13, height: 13, borderRadius: "50%", background: c }} />)}
      <div style={{ marginLeft: 18, fontWeight: 600, fontSize: 18, color: C.ink2 }}>{title}</div>
    </div>
    <div style={{ flex: 1, display: "flex", minHeight: 0 }}>{children}</div>
  </div>
);

export const Ring: React.FC<{ value: number; size?: number; label?: string }> = ({ value, size = 170, label }) => {
  const r = size / 2 - 14, c = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8b7bff" /><stop offset="1" stopColor="#42d4ff" /></linearGradient></defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#ebe9f5" strokeWidth={16} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke="url(#rg)" strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray={`${c * value} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 700, fontSize: size * 0.24, color: C.ink }}>{Math.round(value * 100)}%{label ? <span style={{ position: "absolute", bottom: size * 0.22, fontSize: size * 0.1, color: C.mint, fontFamily: F.body }}>{label}</span> : null}</div>
    </div>
  );
};

export const Count: React.FC<{ to: number; at: number; dur?: number; prefix?: string; suffix?: string }> = ({ to, at, dur = 1.4, prefix = "", suffix = "" }) => {
  const t = useT();
  return <>{prefix}{Math.round(to * ease(t, at, dur)).toLocaleString("en-US")}{suffix}</>;
};

export { pop };
