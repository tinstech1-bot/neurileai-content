// Instagram carousels + the "Meet Neuri" post, 1080×1350 (4:5). Frame N = slide N.
// Render: node ig-render.js stills
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, F } from "../theme";
import { G, Icon, Light, Logo, Mark, Night } from "../ui";
import { Neuri, Mood } from "./neuri";

export type Slide =
  | { kind: "cover"; text: React.ReactNode; sub?: string; mood?: Mood; dark?: boolean }
  | { kind: "quote"; label: string; text: string; from?: string } // from = who said it; shown only when set
  | { kind: "step"; n: string; text: React.ReactNode; sub?: string; icon?: string }
  | { kind: "point"; text: React.ReactNode; icon?: string; tone?: "bad" | "good" | "plain" }
  | { kind: "end"; text: React.ReactNode; sub?: string; mood?: Mood };

const Frame: React.FC<{ i: number; n: number; dark?: boolean; children: React.ReactNode }> = ({ i, n, dark, children }) => (
  <AbsoluteFill style={{ fontFamily: F.body }}>
    {dark ? <Night glow={1.3} /> : <Light />}
    <div style={{ position: "absolute", left: 72, right: 72, top: 64, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Logo size={38} dark={dark} />
      <div style={{ fontFamily: F.mono, fontSize: 24, color: dark ? "#b9b2ff" : C.ink3 }}>@neurileai</div>
    </div>
    {children}
    <div style={{ position: "absolute", left: 72, right: 72, bottom: 60, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 10 }}>{Array.from({ length: n }, (_, k) => <i key={k} style={{ width: k === i ? 34 : 12, height: 12, borderRadius: 6, background: k === i ? "linear-gradient(90deg,#8b7bff,#42d4ff)" : dark ? "rgba(255,255,255,.2)" : "#dcdaea" }} />)}</div>
      {i < n - 1 ? <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 26, color: dark ? "#cfc8ff" : C.iris }}>Swipe →</div> : null}
    </div>
  </AbsoluteFill>
);

export const Big: React.FC<{ children: React.ReactNode; size?: number; dark?: boolean; style?: React.CSSProperties }> = ({ children, size = 84, dark, style }) => (
  <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: size, lineHeight: 1.04, letterSpacing: "-0.035em", color: dark ? "#f4f2ff" : C.ink, ...style }}>{children}</div>
);
const Sub: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <div style={{ marginTop: 30, fontSize: 36, lineHeight: 1.4, color: dark ? "#c9c5dc" : C.ink2 }}>{children}</div>
);

// Small Neuri peeking in from the bottom-right corner, reacting to the slide.
const Peek: React.FC<{ mood: Mood; i: number }> = ({ mood, i }) => (
  <div style={{ position: "absolute", right: 70, bottom: 120, transform: "rotate(-6deg)" }}><Neuri size={210} mood={mood} bob={false} id={`p${i}`} /></div>
);

export const SlideView: React.FC<{ s: Slide; i: number; n: number }> = ({ s, i, n }) => {
  if (s.kind === "cover") return (
    <Frame i={i} n={n} dark={s.dark}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 200 }}>
        <Big size={98} dark={s.dark}>{s.text}</Big>
        {s.sub ? <Sub dark={s.dark}>{s.sub}</Sub> : null}
      </div>
      <div style={{ position: "absolute", right: 60, bottom: 120 }}><Neuri size={330} mood={s.mood || "happy"} bob={false} id={`c${i}`} /></div>
    </Frame>
  );
  if (s.kind === "quote") return (
    <Frame i={i} n={n}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 150, bottom: 140, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: F.mono, fontSize: 26, letterSpacing: "0.12em", textTransform: "uppercase", color: C.red, marginBottom: 26 }}>{s.label}</div>
        <div style={{ background: "#fff", borderRadius: 32, padding: "54px 56px", boxShadow: "0 2px 6px rgba(21,19,31,.05), 0 40px 90px -40px rgba(40,30,110,.35)", borderLeft: `10px solid ${C.red}` }}>
          {s.from ? (
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 26 }}>
              <div style={{ width: 54, height: 54, borderRadius: 14, background: "#1877f2", display: "grid", placeItems: "center", color: "#fff", fontFamily: F.display, fontWeight: 800, fontSize: 32 }}>{s.from.slice(0, 1)}</div>
              <div style={{ fontWeight: 700, fontSize: 30, color: C.ink }}>{s.from}</div>
            </div>
          ) : null}
          <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: 56, lineHeight: 1.15, color: C.ink, letterSpacing: "-0.02em" }}>{s.text}</div>
        </div>
        <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 18 }}>
          <Neuri size={120} mood="wow" bob={false} id={`q${i}`} />
          <div style={{ fontSize: 34, color: C.ink2, fontWeight: 600 }}>Neuri, reading this: 😳</div>
        </div>
      </div>
    </Frame>
  );
  if (s.kind === "step") return (
    <Frame i={i} n={n}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 150, bottom: 380, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 14, padding: "14px 28px", borderRadius: 999, background: C.ink, color: "#fff", fontFamily: F.mono, fontSize: 28, letterSpacing: "0.08em" }}>{s.icon ? <Icon name={s.icon} size={30} color="#b9b2ff" /> : null}{s.n}</div>
        <Big size={80} style={{ marginTop: 40 }}>{s.text}</Big>
        {s.sub ? <Sub>{s.sub}</Sub> : null}
      </div>
      <Peek mood={s.n.startsWith("FIX") || s.n === "NEXT" ? "proud" : "focus"} i={i} />
    </Frame>
  );
  if (s.kind === "point") {
    const col = s.tone === "bad" ? C.red : s.tone === "good" ? C.mint : C.iris;
    return (
      <Frame i={i} n={n}>
        <div style={{ position: "absolute", left: 72, right: 72, top: 150, bottom: 380, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          {s.icon ? <div style={{ width: 120, height: 120, borderRadius: 36, display: "grid", placeItems: "center", background: `${col}18`, marginBottom: 44 }}><Icon name={s.icon} size={64} color={col} /></div> : null}
          <Big size={78}>{s.text}</Big>
        </div>
        <Peek mood={s.tone === "bad" ? "wait" : s.tone === "good" ? "happy" : "focus"} i={i} />
      </Frame>
    );
  }
  return (
    <Frame i={i} n={n} dark>
      <div style={{ position: "absolute", left: 72, right: 72, top: 150, bottom: 140, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <Neuri size={300} mood={s.mood || "proud"} bob={false} id={`e${i}`} />
        <Big size={78} dark style={{ marginTop: 30 }}>{s.text}</Big>
        {s.sub ? <Sub dark>{s.sub}</Sub> : null}
      </div>
    </Frame>
  );
};

const Deck: React.FC<{ slides: Slide[] }> = ({ slides }) => {
  const i = Math.min(useCurrentFrame(), slides.length - 1);
  return <SlideView s={slides[i]} i={i} n={slides.length} />;
};

// ---------------- Post 2: "Meta said no" ----------------
export const META_NO: Slide[] = [
  { kind: "cover", text: <>We tried to give Neuri our business WhatsApp. <G>Meta said no.</G> 🙃</>, sub: "Building NeurileAI in public · week 1", mood: "wait" },
  { kind: "quote", label: "The rejection", from: "Meta · WhatsApp Manager", text: "“Your business doesn't meet our policy requirements.”" },
  { kind: "point", icon: "shield", tone: "bad", text: <>The reason: our business was <span style={{ color: C.red }}>too new.</span> No registration, no proof.</> },
  { kind: "step", n: "FIX #1", icon: "form", text: <>Registered as a small business <G>(Udyam).</G></>, sub: "Took one evening." },
  { kind: "step", n: "FIX #2", icon: "check", text: <>Meta business verification.</>, sub: "Approved the same day." },
  { kind: "step", n: "FIX #3", icon: "chat", text: <>Moved the number over.</>, sub: "That same evening, Neuri answered its first real customer." },
  { kind: "end", text: <>If Meta blocked you too, <G>save this.</G></>, sub: "Questions? DM us.", mood: "proud" }
];

// ---------------- Post 6: case study ----------------
export const CASE: Slide[] = [
  { kind: "cover", text: <>A premium motorcycle dealership. <G>Enquiries day and night.</G></>, sub: "Here's what changed.", mood: "happy" },
  { kind: "point", icon: "megaphone", tone: "bad", text: <>Enquiries from Instagram, Facebook, Google and WhatsApp. <span style={{ color: C.red }}>Busy showroom. Online leads waited.</span></> },
  { kind: "point", icon: "sheet", tone: "bad", text: <>Thousands of old enquiries sitting in spreadsheets. <span style={{ color: C.red }}>Nobody called them.</span></> },
  { kind: "point", icon: "bolt", tone: "good", text: <>Now: every WhatsApp enquiry gets a reply <G>in seconds,</G> in Hindi, Hinglish or English.</> },
  { kind: "point", icon: "calendar", tone: "good", text: <>Neuri books test rides into <G>real time slots</G> and reminds the customer.</> },
  { kind: "point", icon: "bell", tone: "good", text: <>Hot leads go straight to a salesperson's WhatsApp, <G>with a short summary.</G></> },
  { kind: "step", n: "NEXT", icon: "phone", text: <>AI calls to the old enquiries.</>, sub: "Built and tested, switching on next." },
  { kind: "end", text: <>Want Neuri in <G>your business?</G></>, sub: "Message us. You'll get your price the same day.", mood: "wink" }
];

// ---------------- Post 8: buyer questions ----------------
export const QUESTIONS: Slide[] = [
  { kind: "cover", text: <>5 questions to ask before you buy <G>any WhatsApp chatbot</G></>, sub: "Save this for the next pitch you get.", mood: "focus" },
  { kind: "step", n: "QUESTION 1", icon: "chat", text: <>Does it understand normal messages, or only <G>buttons and menus?</G></> },
  { kind: "step", n: "QUESTION 2", icon: "globe", text: <>Can it reply in your customers' language, <G>even mixed Hindi-English?</G></> },
  { kind: "step", n: "QUESTION 3", icon: "shield", text: <>Does it say it's an AI, and <G>hand over to a human</G> when needed?</> },
  { kind: "step", n: "QUESTION 4", icon: "bell", text: <>Does it <G>follow up</G> with people who went quiet?</> },
  { kind: "step", n: "QUESTION 5", icon: "chart", text: <>Can you see every chat and <G>who's ready to buy?</G></> },
  { kind: "end", text: <>Mostly "no"? <G>It's a menu,</G> not a salesperson.</>, mood: "wink" }
];

export const MetaNo: React.FC = () => <Deck slides={META_NO} />;
export const CaseStudy: React.FC = () => <Deck slides={CASE} />;
export const Questions: React.FC = () => <Deck slides={QUESTIONS} />;

// ---------------- Post 4: Meet Neuri (employee ID card) ----------------
export const MeetNeuri: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: F.body }}>
    <Light />
    <div style={{ position: "absolute", left: 72, right: 72, top: 64, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Logo size={38} /><div style={{ fontFamily: F.mono, fontSize: 24, color: C.ink3 }}>@neurileai</div>
    </div>
    <div style={{ position: "absolute", left: 72, right: 72, top: 170, textAlign: "center" }}>
      <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 92, letterSpacing: "-0.035em", color: C.ink, lineHeight: 1 }}>Meet <G>Neuri.</G></div>
      <div style={{ marginTop: 18, fontSize: 36, color: C.ink2 }}>The employee who never sleeps.</div>
    </div>
    <div style={{ position: "absolute", left: 110, right: 110, top: 420, borderRadius: 44, background: "#fff", boxShadow: "0 2px 6px rgba(21,19,31,.05), 0 50px 110px -40px rgba(40,30,110,.42)", overflow: "hidden" }}>
      <div style={{ background: C.grad, padding: "26px 44px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}><Mark size={46} white /><span style={{ fontFamily: F.display, fontWeight: 800, fontSize: 34 }}>NeurileAI</span></div>
        <span style={{ fontFamily: F.mono, fontSize: 24, letterSpacing: "0.14em" }}>EMPLOYEE ID</span>
      </div>
      <div style={{ display: "flex", gap: 40, padding: "40px 44px 46px", alignItems: "center" }}>
        <div style={{ width: 250, height: 300, borderRadius: 28, background: "linear-gradient(160deg,#efedff,#e3f8ff)", display: "grid", placeItems: "center", flex: "none" }}>
          <Neuri size={210} mood="wink" bob={false} id="id" />
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          {[["NAME", "Neuri"], ["ROLE", "Never-sleeping sales assistant"], ["LEAVE TAKEN", "0"], ["SICK DAYS", "0"], ["COFFEE", "None needed"]].map(([k, v]) => (
            <div key={k}><div style={{ fontFamily: F.mono, fontSize: 20, letterSpacing: "0.12em", color: C.ink3 }}>{k}</div><div style={{ fontFamily: F.display, fontWeight: 700, fontSize: k === "ROLE" ? 32 : 38, color: C.ink, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{v}</div></div>
          ))}
        </div>
      </div>
      <div style={{ borderTop: "2px dashed " + C.line, padding: "22px 44px", display: "flex", justifyContent: "space-between", fontFamily: F.mono, fontSize: 22, color: C.ink3 }}>
        <span>Shift: 24 × 7 × 365</span><span>Replies: in seconds</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 72, right: 72, bottom: 70, textAlign: "center", fontSize: 32, color: C.ink2 }}>What would you make Neuri do first? 👇</div>
  </AbsoluteFill>
);
