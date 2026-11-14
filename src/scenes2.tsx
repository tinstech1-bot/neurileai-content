// Act 2 — the tour, part 1: WhatsApp, bookings, AI calling, lead alerts.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, F } from "./theme";
import { B, BE, TL, W, ease, out, pop, popIn, rise, speaking, useT } from "./tl";
import { Card, Eyebrow, Feature, G, Icon, IconBadge, Light, Phone, Pill, Ring, Title } from "./ui";

const Chip: React.FC<{ children: React.ReactNode; color?: string; bg?: string; style?: React.CSSProperties }> = ({ children, color = C.mint, bg = "rgba(27,138,95,.1)", style }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: F.mono, fontWeight: 500, fontSize: 19, padding: "7px 14px", borderRadius: 10, color, background: bg, ...style }}>{children}</span>
);

export const WhatsApp: React.FC = () => {
  const t = useT();
  const w1 = B("w1"), money = W("w3", "monthly") - 1.2, w4 = B("w4");
  return (
    <AbsoluteFill>
      <Light />
      <div style={{ position: "absolute", left: 170, top: 46, ...rise(t, w1 - 0.5, 40, 1) }}>
        <Phone name="Skyline Residences" initials="SR" width={420}
          msgs={[
            { at: w1 + 0.1, from: "c", text: "Hi! Is the 3-bed still available? I'd like to see it this weekend.", time: "11:47 PM" },
            { at: w1 + 1.0, typing: w1 + 2.3 },
            { at: w1 + 2.3, from: "a", text: "Yes! 3-bed apartments start at AED 2.4M, 1,850 sq ft. Shall I send the floor plans?", time: "11:47 PM" },
            { at: W("w2", "voice") - 0.4, from: "c", voice: "0:06" },
            { at: W("w2", "voice") + 1.0, from: "a", voice: "0:09" },
            { at: W("w3", "brochures"), from: "a", doc: "Floor plans & price list", meta: "12 pages · PDF" },
            { at: money, from: "c", text: "What's the monthly payment with 20% down?" },
            { at: money + 0.4, typing: money + 1.4 },
            { at: money + 1.4, from: "a", text: "About AED 10,700 a month over 25 years." },
            { at: w4 + 0.1, from: "c", text: "Is there a school nearby?" },
            { at: w4 + 0.8, typing: w4 + 1.8 },
            { at: w4 + 1.8, from: "a", text: "Good question! Let me confirm with the team, and I'll get back to you shortly." }
          ]} />
        <div style={{ position: "absolute", right: -150, top: 300, ...popIn(t, w1 + 2.6), opacity: Math.min(1, pop(t, w1 + 2.6) * 1.3) * out(t, B("w2") + 1, 0.5) }}>
          <Chip style={{ fontSize: 22, padding: "10px 18px", boxShadow: "0 16px 40px -20px rgba(27,138,95,.6)", background: "#e9f7ef" }}><Icon name="bolt" size={22} />Replied in 4 seconds</Chip>
        </div>
      </div>
      <div style={{ position: "absolute", left: 760, right: 150, top: 96 }}>
        <div style={rise(t, w1 - 0.4)}><Eyebrow>WhatsApp AI</Eyebrow></div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 8 }}>
          <Feature icon="bolt" title="Replies in seconds, 24/7" sub="Nights, Sundays and holidays too" at={w1 + 0.2} until={B("w2")} />
          <Feature icon="voice" title="Talks like your customers" sub="Understands voice notes, and replies with one" at={B("w2")} until={B("w3")} />
          <Feature icon="book" title="Only your real information" sub="Prices · brochures · photos · monthly payments" at={B("w3")} until={w4} />
          <Feature icon="brain" title="Never guesses. It learns." sub="Asks your team once, remembers forever" at={w4} />
        </div>
        <div style={{ marginTop: 22, marginLeft: 120, ...popIn(t, W("w4", "asks your team")) }}>
          <Card style={{ padding: "24px 30px", borderRadius: 26, width: 760 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: F.mono, fontSize: 18, color: C.iris, letterSpacing: "0.08em" }}><Icon name="spark" size={22} />TEACH THE AI · ASKED ONCE</div>
            <div style={{ marginTop: 10, fontSize: 25, color: C.ink2 }}>"Is there a school nearby?"</div>
            <div style={{ marginTop: 6, fontSize: 25, fontWeight: 600 }}>→ Yes, an international school 5 minutes away.</div>
            <div style={{ marginTop: 12, opacity: ease(t, W("w4", "remembers")) }}><Chip><Icon name="check" size={20} width={2.6} />Remembered forever</Chip></div>
          </Card>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Booking: React.FC = () => {
  const t = useT();
  const k1 = B("k1"), k2 = B("k2");
  const bookAt = W("k1", "books"), fullAt = W("k1", "open slots"), remAt = W("k1", "reminder");
  const slots = [["10:00", true], ["11:00", false], ["12:30", false], ["14:00", true], ["15:30", false], ["17:00", false]] as const;
  return (
    <AbsoluteFill>
      <Light />
      <div style={{ position: "absolute", left: 150, top: 110, ...rise(t, k1 - 0.4, 40, 0.9) }}>
        <Card style={{ width: 780, padding: 44 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}><IconBadge name="calendar" size={64} /><div><Eyebrow>Appointments</Eyebrow><div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 40, marginTop: 6 }}>Saturday · open slots</div></div></div>
          <div style={{ marginTop: 34, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {slots.map(([time, full]) => {
              const chosen = time === "11:00" && t >= bookAt;
              const hl = full ? ease(t, fullAt - 0.2, 0.4) * out(t, fullAt + 1.4, 0.6) : 0;
              return <div key={time} style={{ padding: "22px 0", textAlign: "center", borderRadius: 18, fontFamily: F.mono, fontSize: 30, fontWeight: 500, background: chosen ? C.ink : full ? "#f1f0f6" : "#fff", color: chosen ? "#fff" : full ? "#b2afc4" : C.ink, boxShadow: chosen ? "0 18px 40px -18px rgba(21,19,31,.7)" : `inset 0 0 0 ${1.5 + 2 * hl}px ${hl > 0.1 ? "#e5484d" : C.line}`, transform: chosen ? `scale(${1 + 0.06 * pop(t, bookAt)})` : undefined, textDecoration: full ? "line-through" : "none" }}>{time}</div>;
            })}
          </div>
          <div style={{ marginTop: 30, padding: "22px 26px", borderRadius: 20, background: "linear-gradient(135deg, rgba(139,123,255,.14), rgba(66,212,255,.14))", ...popIn(t, bookAt + 0.4) }}>
            <div style={{ fontFamily: F.mono, fontSize: 18, color: C.iris, letterSpacing: "0.08em" }}>✓ SITE VISIT BOOKED</div>
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 34, marginTop: 6 }}>Sarah · Sat 11:00 AM</div>
          </div>
          <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 14, fontSize: 25, color: C.ink2, ...rise(t, remAt, 16) }}><Icon name="bell" size={30} color={C.iris} />Reminder sent on WhatsApp, 2 hours before</div>
        </Card>
      </div>
      <div style={{ position: "absolute", left: 990, top: 110, ...rise(t, k2 - 0.4, 40, 0.9) }}>
        <Card style={{ width: 780, padding: 44 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div><Eyebrow>What the AI remembers</Eyebrow><div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 40, marginTop: 6 }}>Sarah Ahmed</div></div>
            <div style={popIn(t, W("k2", "scores"))}><Ring value={0.82 * ease(t, W("k2", "scores"), 1.2)} size={150} label="HOT" /></div>
          </div>
          {[["Budget", "AED 2.2–2.6M", "budget"], ["Wants", "3-bed · park view", "what"], ["Plans to buy", "This quarter", "plans"]].map(([k, v, w]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "18px 0", borderBottom: "1px solid " + C.line, fontSize: 27, ...rise(t, W("k2", w === "what" ? "budget" : w, w === "what" ? 0.5 : 0), 14) }}><span style={{ color: C.ink3 }}>{k}</span><b>{v}</b></div>
          ))}
          <div style={{ marginTop: 22, ...popIn(t, W("k2", "follows up")) }}>
            <div style={{ fontFamily: F.mono, fontSize: 18, color: C.iris, letterSpacing: "0.08em" }}>AUTO FOLLOW-UP · 2 DAYS QUIET</div>
            <div style={{ marginTop: 10, padding: "16px 20px", borderRadius: 18, background: C.chat, fontSize: 24, lineHeight: 1.4 }}>Hi Sarah, just checking in. Would Saturday still work for you? 🙂</div>
          </div>
        </Card>
      </div>
    </AbsoluteFill>
  );
};

const Typed: React.FC<{ id: string; t: number }> = ({ id, t }) => {
  const b = { s: B(id), e: BE(id) };
  const text = TL.beats[id].text;
  const n = Math.round(text.length * Math.min(1, Math.max(0, (t - b.s) / (b.e - b.s) * 1.08)));
  return <>{text.slice(0, n)}<span style={{ opacity: t < b.e ? 0.4 : 0 }}>▍</span></>;
};

export const Calling: React.FC = () => {
  const t = useT();
  const c1 = B("c1"), c2 = B("c2"), c5 = B("c5");
  const rows = [
    ["Ryan Mitchell", "Interested", C.mint],
    ["Aisha Khan", "Call back 6 PM", "#9a6400"],
    ["Daniel Reyes", "Not interested", "#b42340"],
    ["Emma Johnson", "Interested", C.mint],
    ["Lucas Park", "Visit booked", C.iris],
    ["Mia Santos", "Calling…", C.cyan]
  ];
  const callStart = W("c1", "phones");
  const partA = out(t, c2 - 0.7, 0.5);
  const callOn = ease(t, c2 - 0.6, 0.6);
  const ended = t >= c5 + 0.4;
  const timer = Math.max(0, Math.min(t, c5 + 0.4) - c2 + 0.5);
  const agent = speaking(t, "agent"), cust = speaking(t, "customer");
  return (
    <AbsoluteFill>
      <Light />
      {/* Part A: upload, then the caller works through the list */}
      <div style={{ opacity: partA }}>
        <div style={{ position: "absolute", left: 150, top: 120, ...rise(t, c1 - 0.3, 40) }}>
          <Card style={{ width: 640, padding: 44 }}>
            <Eyebrow>AI calling</Eyebrow>
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 44, marginTop: 10 }}>Upload your old leads</div>
            <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 18, padding: "20px 22px", borderRadius: 18, background: C.pearl }}>
              <div style={{ width: 58, height: 66, borderRadius: 10, background: "#1f7a46", color: "#fff", display: "grid", placeItems: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 18 }}>XLS</div>
              <div><div style={{ fontWeight: 700, fontSize: 26 }}>old-enquiries.xlsx</div><div style={{ fontSize: 21, color: C.ink3 }}>4,800 leads</div></div>
            </div>
            <div style={{ marginTop: 22, height: 14, borderRadius: 8, background: "#ebe9f5", overflow: "hidden" }}><div style={{ height: "100%", width: `${100 * ease(t, W("c1", "Upload"), 1.6)}%`, background: C.grad }} /></div>
            <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={popIn(t, W("c1", "natural voice"))}><Chip color={C.iris} bg="rgba(91,75,219,.1)"><Icon name="voice" size={20} />Natural, human voice</Chip></div>
              <div style={popIn(t, W("c1", "always"))}><Chip color={C.iris} bg="rgba(91,75,219,.1)"><Icon name="check" size={20} width={2.6} />Always says it's an AI assistant</Chip></div>
            </div>
          </Card>
        </div>
        <div style={{ position: "absolute", left: 860, right: 150, top: 120, ...rise(t, callStart - 0.6, 40) }}>
          <Card style={{ padding: "18px 0" }}>
            {rows.map(([name, status, color], i) => {
              const at = callStart + i * 0.75, done = at + 0.9;
              const calling = t >= at && t < done;
              return (
                <div key={name as string} style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 36px", borderBottom: i < rows.length - 1 ? "1px solid " + C.line : "none", opacity: 0.35 + 0.65 * ease(t, at - 0.3, 0.3) }}>
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#ece9ff", color: C.iris, display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 700, fontSize: 22 }}>{(name as string)[0]}</div>
                  <div style={{ flex: 1, fontSize: 27, fontWeight: 600 }}>{name}</div>
                  {calling ? <Chip color={C.cyan} bg="rgba(15,159,192,.1)"><Icon name="phone" size={18} />Calling…</Chip> : t >= done ? <Chip color={color as string} bg="rgba(21,19,31,.05)">{status}</Chip> : <Chip color={C.ink3} bg="transparent">Waiting</Chip>}
                </div>
              );
            })}
          </Card>
        </div>
      </div>
      {/* Part B: one call, live */}
      <div style={{ position: "absolute", left: 150, top: 96, opacity: callOn, transform: `translateX(${(1 - callOn) * -40}px)` }}>
        <div style={{ width: 600, height: 780, borderRadius: 40, background: "radial-gradient(120% 80% at 50% 0%, #3b2f8f 0%, #15131f 62%)", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 56, fontFamily: F.body, boxShadow: "0 60px 120px -50px rgba(40,30,110,.6)" }}>
          <div style={{ fontFamily: F.mono, fontSize: 20, letterSpacing: "0.12em", color: "#b9b2ff" }}>AI CALLER · PRIYA</div>
          <div style={{ marginTop: 40, width: 150, height: 150, borderRadius: "50%", background: C.grad, display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 700, fontSize: 64, boxShadow: `0 0 0 ${10 + 14 * Math.abs(Math.sin(t * 2.4))}px rgba(139,123,255,${ended ? 0 : 0.18})` }}>R</div>
          <div style={{ marginTop: 28, fontFamily: F.display, fontWeight: 700, fontSize: 42 }}>Ryan Mitchell</div>
          <div style={{ fontSize: 22, color: "#b9b2ff", marginTop: 4 }}>Enquired 2 months ago</div>
          <div style={{ marginTop: 12, fontFamily: F.mono, fontSize: 26, color: ended ? "#9ff0c9" : "#fff" }}>{ended ? "Call ended · " : ""}00:{String(Math.floor(timer)).padStart(2, "0")}</div>
          <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 7, height: 90 }}>
            {Array.from({ length: 22 }, (_, k) => {
              const amp = agent || cust ? 0.25 + 0.75 * Math.abs(Math.sin(t * (6 + (k % 5)) + k * 1.3)) : 0.12;
              return <i key={k} style={{ width: 8, height: 90 * amp, borderRadius: 5, background: cust ? "linear-gradient(#5be0a0,#1f9d6b)" : "linear-gradient(#8b7bff,#42d4ff)" }} />;
            })}
          </div>
          <div style={{ marginTop: "auto", marginBottom: 46, ...popIn(t, W("c5", "books the visit")) }}><Chip color="#9ff0c9" bg="rgba(159,240,201,.12)" style={{ fontSize: 22 }}><Icon name="check" size={22} width={2.6} />Interested · visit booked Sat</Chip></div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 830, right: 150, top: 150, display: "flex", flexDirection: "column", gap: 22, opacity: callOn * out(t, c5 - 0.2, 0.5) }}>
        {[["c2", "AI · Priya"], ["c3", "Ryan"], ["c4", "AI · Priya"]].map(([id, who]) => (
          <div key={id} style={{ ...rise(t, B(id) - 0.15, 18, 0.5), alignSelf: who === "Ryan" ? "flex-end" : "flex-start", maxWidth: 820 }}>
            <div style={{ padding: "22px 28px", borderRadius: 26, background: who === "Ryan" ? C.me : C.paper, boxShadow: "0 2px 6px rgba(21,19,31,.05), 0 24px 60px -36px rgba(40,30,110,.35)", fontFamily: F.body }}>
              <div style={{ fontFamily: F.mono, fontSize: 17, letterSpacing: "0.1em", color: who === "Ryan" ? C.mint : C.iris }}>{who.toUpperCase()}</div>
              <div style={{ marginTop: 8, fontSize: 29, lineHeight: 1.4, color: C.ink }}><Typed id={id} t={t} /></div>
            </div>
          </div>
        ))}
      </div>
      {/* Part C: every outcome handled */}
      <div style={{ position: "absolute", left: 830, right: 150, top: 170, display: "flex", flexDirection: "column", gap: 22, opacity: ease(t, c5 - 0.1) }}>
        <div style={rise(t, c5, 14)}><Title size={50}>Every answer, <G>handled.</G></Title></div>
        {[
          ["Still interested", "Visit booked, details sent on WhatsApp", C.mint, "books the visit"],
          ["Busy right now", "Calls back at the time they choose", "#9a6400", "calls back"],
          ["Not interested", "Reason saved · never called again", "#b42340", "Not interested"]
        ].map(([a, b, color, w]) => (
          <div key={a} style={popIn(t, W("c5", w))}>
            <Card style={{ padding: "26px 32px", display: "flex", alignItems: "center", gap: 22, borderRadius: 26 }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", background: color as string, flex: "none" }} />
              <div><div style={{ fontFamily: F.display, fontWeight: 650, fontSize: 32 }}>{a}</div><div style={{ fontSize: 23, color: C.ink2, marginTop: 2 }}>{b}</div></div>
            </Card>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Alerts: React.FC = () => {
  const t = useT();
  const a1 = B("a1"), a2 = B("a2");
  const team = ["Omar", "Sophie", "Daniel"];
  const rr = Math.max(0, Math.floor((t - W("a1", "shared fairly")) / 0.9)) % 3;
  const rrOn = t >= W("a1", "shared fairly");
  const right1 = out(t, a2 - 0.4, 0.5);
  return (
    <AbsoluteFill>
      <Light />
      <div style={{ position: "absolute", left: 150, top: 300, width: 560, ...rise(t, a1 - 0.3) }}>
        <Eyebrow>Lead alerts</Eyebrow>
        <Title size={64} style={{ marginTop: 16 }}>The right salesperson. <G>Instantly.</G></Title>
        <div style={{ marginTop: 24, fontSize: 28, color: C.ink2, fontFamily: F.body, lineHeight: 1.45 }}>On their own WhatsApp, with everything they need to call.</div>
      </div>
      <div style={{ position: "absolute", left: 770, top: 40, ...rise(t, a1 - 0.2, 40) }}>
        <Phone name="NeurileAI · Lead alerts" initials="N" status="to: Omar (Sales)" width={400} stamp="Today · 9:14 AM" time="9:14"
          msgs={[{ at: a1 + 1.0, from: "a", text: "🔥 New hot lead for you, Omar\n\nSarah Ahmed · +971 50 ••• 210\n3-bed, Dubai Hills · budget AED 2.4M\n\nSite visit Sat 11 AM. Call to confirm.", time: "9:14 AM" }]} />
      </div>
      <div style={{ position: "absolute", left: 1290, top: 250, opacity: right1 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, ...rise(t, W("a1", "shared fairly") - 0.4) }}>
          {team.map((n, i) => {
            const on = rrOn && rr === i;
            return <div key={n} style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 26px", borderRadius: 24, width: 420, background: on ? C.paper : "transparent", boxShadow: on ? "0 24px 60px -30px rgba(40,30,110,.4)" : "none", outline: on ? `2px solid ${C.iris}` : "none" }}>
              <div style={{ width: 58, height: 58, borderRadius: "50%", background: on ? C.grad : "#ece9ff", color: on ? "#fff" : C.iris, display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 700, fontSize: 24 }}>{n[0]}</div>
              <div style={{ fontFamily: F.body, fontSize: 28, fontWeight: 600 }}>{n} <span style={{ color: C.ink3, fontWeight: 400 }}>· Sales</span></div>
              {on ? <Icon name="bell" size={28} color={C.iris} /> : null}
            </div>;
          })}
          <div style={{ marginTop: 6, marginLeft: 10 }}><Chip color={C.iris} bg="rgba(91,75,219,.1)">Shared fairly, in turn</Chip></div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 1250, top: 200, width: 540, display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={popIn(t, a2 + 0.2)}>
          <Card style={{ padding: "26px 30px", borderRadius: 26 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: F.mono, fontSize: 18, color: "#b42340", letterSpacing: "0.08em" }}><Icon name="bell" size={22} />NEEDS YOU · JUST NOW</div>
            <div style={{ marginTop: 10, fontSize: 28, fontWeight: 600 }}>Ryan asked to talk to a person</div>
          </Card>
        </div>
        <div style={popIn(t, W("a2", "step in"))}>
          <Card style={{ padding: "26px 30px", borderRadius: 26 }}>
            <div style={{ fontFamily: F.mono, fontSize: 18, color: C.iris, letterSpacing: "0.08em" }}>OMAR · FROM THE DASHBOARD</div>
            <div style={{ marginTop: 12, padding: "16px 20px", borderRadius: 18, background: C.chat, fontSize: 24, lineHeight: 1.4 }}>Hi Ryan, Omar here from Skyline. I'll call you in 5 minutes. 🙂</div>
          </Card>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export { BE };
