// Act 3 — the tour, part 2 (dashboard, marketing, control), the setup, and the ending.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, F } from "./theme";
import { B, W, ease, out, pop, popIn, rise, useT } from "./tl";
import { Card, Count, Eyebrow, G, Icon, IconBadge, Light, Logo, Night, Phone, Pill, Title, Window } from "./ui";

const Chip: React.FC<{ children: React.ReactNode; color?: string; bg?: string; style?: React.CSSProperties }> = ({ children, color = C.mint, bg = "rgba(27,138,95,.1)", style }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: F.mono, fontWeight: 500, fontSize: 19, padding: "7px 14px", borderRadius: 10, color, background: bg, ...style }}>{children}</span>
);
const Pane: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  const o = ease(t, from - 0.15, 0.45) * out(t, to - 0.15, 0.3);
  if (o <= 0.001) return null;
  return <div style={{ position: "absolute", inset: 0, padding: 40, opacity: o, transform: `translateY(${(1 - ease(t, from - 0.15, 0.45)) * 18}px)` }}>{children}</div>;
};

export const Dashboard: React.FC = () => {
  const t = useT();
  const d1 = B("d1"), d2 = B("d2"), d3 = B("d3"), d4 = B("d4");
  const toChats = W("d2", "every chat"), toTeam = W("d3", "own login"), toReports = W("d4", "weekly"), toTeach = W("d4", "teach"), end = 999;
  const nav: [string, string, number, number][] = [
    ["Home", "chart", d1, toChats], ["Chats", "chat", toChats, d3], ["Pipeline", "spark", d3, toTeam], ["AI calling", "phone", -1, -1],
    ["Appointments", "calendar", -1, -1], ["Broadcast", "megaphone", d4, toReports], ["Reports", "chart", toReports, toTeach], ["Teach the AI", "brain", toTeach, end], ["Team", "users", toTeam, d4]
  ];
  const kpi = [["New enquiries today", 47, "enquiries"], ["Hot leads", 18, "hot leads"], ["Appointments today", 9, "appointments"], ["Sales this month", 31, ""]] as const;
  const moveAt = d3 + 0.6;
  const col = t < moveAt + 1.2 ? 0 : t < moveAt + 2.4 ? 2 : 3;
  const cols = ["New", "Talking", "Visit booked", "Won 🎉"];
  const sent = t >= toReports - 1.2;
  return (
    <AbsoluteFill>
      <Light />
      <div style={{ position: "absolute", left: 150, top: 64, ...rise(t, d1 - 0.4, 50, 1) }}>
        <Window style={{ width: 1620, height: 860 }}>
          <div style={{ width: 290, borderRight: "1px solid " + C.line, padding: "26px 18px", display: "flex", flexDirection: "column", gap: 6, background: "#fbfbfd" }}>
            {nav.map(([label, icon, a, b]) => {
              const on = t >= a && t < b;
              return <div key={label} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, fontSize: 22, fontWeight: on ? 700 : 500, color: on ? C.ink : C.ink3, background: on ? C.paper : "transparent", boxShadow: on ? "0 6px 18px -8px rgba(40,30,110,.3)" : "none" }}><Icon name={icon} size={24} color={on ? C.iris : C.ink3} />{label}</div>;
            })}
          </div>
          <div style={{ flex: 1, position: "relative", background: C.pearl }}>
            <Pane from={d1} to={toChats}>
              <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 40 }}>Good morning 👋</div>
              <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
                {kpi.map(([label, n, w], i) => {
                  const hl = w ? ease(t, W("d2", w) - 0.1, 0.3) * out(t, W("d2", w) + 1.2, 0.4) : 0;
                  return <div key={label} style={{ background: C.paper, borderRadius: 22, padding: 26, boxShadow: `0 0 0 ${3 * hl}px ${C.iris}, 0 18px 40px -26px rgba(40,30,110,.35)`, ...rise(t, d1 + 0.4 + i * 0.12, 16) }}>
                    <div style={{ fontSize: 20, color: C.ink3 }}>{label}</div>
                    <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 60, marginTop: 6 }}><Count to={n} at={d1 + 0.6} /></div>
                  </div>;
                })}
              </div>
              <div style={{ marginTop: 26, height: 360, background: C.paper, borderRadius: 22, padding: "30px 34px", display: "flex", alignItems: "flex-end", gap: 22 }}>
                {[34, 48, 41, 62, 55, 72, 66, 84, 79, 95, 88, 100].map((h, i) => <div key={i} style={{ flex: 1, height: `${h * ease(t, d1 + 0.8 + i * 0.05, 0.8)}%`, borderRadius: 10, background: i === 11 ? C.grad : "#e7e4fb" }} />)}
              </div>
            </Pane>
            <Pane from={toChats} to={d3}>
              <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.3fr", gap: 24, height: "100%" }}>
                <div style={{ background: C.paper, borderRadius: 22, padding: 14 }}>
                  {[["Sarah Ahmed", "Site visit Sat 11 AM", 82], ["Ryan Mitchell", "Visit booked · Sat", 76], ["Aisha Khan", "Call back 6 PM", 54], ["Daniel Reyes", "Asked for brochure", 41], ["Emma Johnson", "Payment plan question", 38]].map(([n, s, sc], i) => (
                    <div key={n as string} style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderRadius: 16, background: i === 0 ? "#efedff" : "transparent" }}>
                      <div style={{ width: 46, height: 46, borderRadius: "50%", background: i === 0 ? C.grad : "#ece9ff", color: i === 0 ? "#fff" : C.iris, display: "grid", placeItems: "center", fontWeight: 700 }}>{(n as string)[0]}</div>
                      <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 21 }}>{n}</div><div style={{ fontSize: 17, color: C.ink3 }}>{s}</div></div>
                      <b style={{ fontFamily: F.mono, fontSize: 19, color: (sc as number) > 60 ? C.mint : "#9a6400" }}>{sc}%</b>
                    </div>
                  ))}
                </div>
                <div style={{ background: C.paper, borderRadius: 22, padding: "28px 32px" }}>
                  <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 30 }}>Sarah Ahmed · timeline</div>
                  {[["chat", "WhatsApp · asked the price, got floor plans", 0.3], ["chat", "Voice note answered · payment plan sent", 0.9], ["phone", "AI call · interested, budget AED 2.4M", 1.5], ["calendar", "Site visit booked · Sat 11:00", 2.1], ["bell", "Sent to Omar on WhatsApp", 2.7], ["user", "You: \"See you on Saturday!\"", 3.3]].map(([ic, txt, d]) => (
                    <div key={txt as string} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 20, fontSize: 22, ...rise(t, toChats + (d as number), 12, 0.4) }}><IconBadge name={ic as string} size={46} /><span>{txt}</span></div>
                  ))}
                </div>
              </div>
            </Pane>
            <Pane from={d3} to={toTeam}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, height: "100%", position: "relative" }}>
                {cols.map((c, i) => (
                  <div key={c} style={{ background: "#ecebf2", borderRadius: 22, padding: 18 }}>
                    <div style={{ fontWeight: 700, fontSize: 23, padding: "6px 6px 14px" }}>{c}</div>
                    {[["Noah K.", "Price enquiry"], ["Emma J.", "Brochure sent"], ["Lucas P.", "Visit Sun 4 PM"], ["Mia S.", "Paid booking"]].filter((_, j) => j === i).map(([n, s]) => <div key={n} style={{ background: C.paper, borderRadius: 16, padding: "16px 18px", marginTop: 14 }}><div style={{ fontWeight: 700, fontSize: 21 }}>{n}</div><div style={{ fontSize: 17, color: C.ink3 }}>{s}</div></div>)}
                  </div>
                ))}
                <div style={{ position: "absolute", top: 150, left: `calc(${col * 25}% + 18px)`, width: "calc(25% - 36px)", transition: "none", background: C.paper, borderRadius: 16, padding: "16px 18px", boxShadow: `0 0 0 3px ${C.iris}, 0 24px 50px -20px rgba(40,30,110,.5)`, transform: `scale(${1 + 0.04 * Math.sin(Math.min(1, ease(t, moveAt, 2.4)) * Math.PI)})` }}>
                  <div style={{ fontWeight: 700, fontSize: 21 }}>Sarah A. <span style={{ float: "right", fontFamily: F.mono, color: C.mint }}>82%</span></div><div style={{ fontSize: 17, color: C.ink3 }}>{col === 3 ? "Sold · booking paid" : col === 2 ? "Visit Sat 11 AM" : "3-bed, Dubai Hills"}</div>
                </div>
              </div>
            </Pane>
            <Pane from={toTeam} to={d4}>
              <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 36, marginBottom: 24 }}>Team logins</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {[["You", "Owner · sees everything"], ["Omar", "Sales · only his customers"], ["Sophie", "Sales · only her customers"], ["Your ad agency", "Marketing page only"]].map(([n, r], i) => (
                  <div key={n} style={{ background: C.paper, borderRadius: 22, padding: 26, display: "flex", alignItems: "center", gap: 18, ...popIn(t, toTeam + i * 0.15) }}>
                    <div style={{ width: 58, height: 58, borderRadius: "50%", background: i === 0 ? C.ink : C.grad, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 22 }}>{n[0]}</div>
                    <div><div style={{ fontWeight: 700, fontSize: 25 }}>{n}</div><div style={{ fontSize: 19, color: C.ink3 }}>{r}</div></div>
                  </div>
                ))}
              </div>
            </Pane>
            <Pane from={d4} to={toReports}>
              <div style={{ background: C.paper, borderRadius: 24, padding: 36, maxWidth: 900 }}>
                <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 36 }}>Send an offer</div>
                <div style={{ marginTop: 20, padding: "20px 24px", borderRadius: 18, background: C.chat, fontSize: 25 }}>Spring offer: 5% off all 3-bed apartments this month. Reply YES to book a visit.</div>
                <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 16, fontSize: 23 }}><span style={{ color: C.ink3 }}>To:</span><Chip color={C.iris} bg="rgba(91,75,219,.1)">Warm leads · 318</Chip></div>
                <div style={{ marginTop: 26, display: "inline-flex", padding: "18px 34px", borderRadius: 999, fontWeight: 700, fontSize: 24, color: "#fff", background: sent ? C.mint : C.ink, transform: `scale(${1 - 0.05 * ease(t, toReports - 1.4, 0.15) * out(t, toReports - 1.25, 0.15)})` }}>{sent ? "✓ Sent to 318 customers" : "Send to 318"}</div>
              </div>
            </Pane>
            <Pane from={toReports} to={toTeach}>
              <div style={{ background: C.paper, borderRadius: 24, padding: 36 }}>
                <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 36 }}>Weekly report</div>
                <div style={{ marginTop: 22, display: "flex", gap: 20 }}>{[["Enquiries", 214], ["Visits", 41], ["Sales", 12]].map(([k, v]) => <div key={k} style={{ flex: 1, padding: 22, borderRadius: 18, background: C.pearl }}><div style={{ fontSize: 20, color: C.ink3 }}>{k}</div><div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 54 }}><Count to={v as number} at={toReports} dur={0.9} /></div></div>)}</div>
                <div style={{ marginTop: 22, fontSize: 21, color: C.ink3 }}>What customers asked most</div>
                {["Payment plans", "Parking and amenities", "Handover date"].map((q, i) => <div key={q} style={{ marginTop: 10, fontSize: 24, ...rise(t, toReports + 0.3 + i * 0.2, 10, 0.4) }}>{i + 1}. {q}</div>)}
              </div>
            </Pane>
            <Pane from={toTeach} to={end}>
              <div style={{ background: C.paper, borderRadius: 24, padding: 36, maxWidth: 1000 }}>
                <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 36 }}>Teach the AI</div>
                <div style={{ marginTop: 10, fontSize: 21, color: C.ink3 }}>Questions it couldn't answer, waiting for you</div>
                <div style={{ marginTop: 24, fontSize: 27, fontWeight: 600 }}>"Is there a school nearby?"</div>
                <div style={{ marginTop: 14, padding: "18px 22px", borderRadius: 16, boxShadow: `inset 0 0 0 2px ${C.iris}`, fontSize: 25 }}>{"Yes, an international school 5 minutes away.".slice(0, Math.round(44 * ease(t, toTeach + 0.4, 1.6)))}<span style={{ opacity: 0.4 }}>▍</span></div>
                <div style={{ marginTop: 18, ...popIn(t, toTeach + 2.2) }}><Chip><Icon name="check" size={20} width={2.6} />Saved. The AI now knows.</Chip></div>
              </div>
            </Pane>
          </div>
        </Window>
      </div>
      {/* "…or your phone" */}
      <div style={{ position: "absolute", right: 110, top: 230, ...rise(t, W("d1", "phone"), 60, 0.8), opacity: ease(t, W("d1", "phone"), 0.6) * out(t, toChats - 0.3, 0.4) }}>
        <div style={{ width: 300, height: 612, borderRadius: 48, padding: 12, background: "linear-gradient(145deg,#2c2939,#0c0b12)", boxShadow: "0 50px 100px -40px rgba(40,30,110,.6)" }}>
          <div style={{ height: "100%", borderRadius: 38, background: C.pearl, padding: "60px 18px 18px", fontFamily: F.body }}>
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 26 }}>Home</div>
            {[["New today", "47"], ["Hot leads", "18"], ["Visits today", "9"]].map(([k, v]) => <div key={k} style={{ marginTop: 14, background: C.paper, borderRadius: 16, padding: "16px 18px" }}><div style={{ fontSize: 15, color: C.ink3 }}>{k}</div><div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 36 }}>{v}</div></div>)}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Marketing: React.FC = () => {
  const t = useT();
  const m1 = B("m1"), m2 = B("m2");
  const rows = [["Lead form · Spring", "6,000", "240", "18", "3", "2,000", "bad"], ["WhatsApp · Site visits", "4,000", "360", "31", "5", "800", "good"], ["Reels · Brand", "1,500", "42", "2", "0", "—", ""]];
  const hl = ease(t, W("m1", "cost per sale") - 0.2, 0.5);
  const hlVisit = ease(t, W("m1", "appointment") - 0.2, 0.5) * out(t, W("m1", "cost per sale") - 0.2, 0.3);
  return (
    <AbsoluteFill>
      <Light />
      <div style={{ position: "absolute", left: 150, top: 96, ...rise(t, m1 - 0.4, 40) }}>
        <Card style={{ width: 1060, padding: 44 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}><IconBadge name="instagram" size={60} /><div><Eyebrow>Instagram & Facebook ads · 30 days</Eyebrow><div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 38, marginTop: 6 }}>What each campaign really earns</div></div></div>
          <div style={{ marginTop: 30, display: "grid", gridTemplateColumns: "2.2fr 1fr 0.8fr 0.8fr 0.7fr 1.1fr", fontSize: 24 }}>
            {["Campaign", "Spent (AED)", "Leads", "Visits", "Sales", "Cost / sale"].map((h, i) => <div key={h} style={{ padding: "12px 10px", fontFamily: F.mono, fontSize: 17, letterSpacing: "0.06em", color: C.ink3, textAlign: i ? "right" : "left", textTransform: "uppercase", borderBottom: "1px solid " + C.line, background: i === 3 ? `rgba(91,75,219,${0.08 * hlVisit})` : i === 5 ? `rgba(91,75,219,${0.08 * hl})` : "transparent" }}>{h}</div>)}
            {rows.map((r, ri) => r.slice(0, 6).map((c, i) => (
              <div key={ri + "-" + i} style={{ padding: "20px 10px", textAlign: i ? "right" : "left", borderBottom: "1px solid " + C.line, fontWeight: i === 5 ? 700 : i === 0 ? 600 : 400, color: i === 5 && r[6] === "bad" ? `rgb(${180 * hl + 21},${35 * hl + 19 * (1 - hl)},${64 * hl + 31 * (1 - hl)})` : i === 5 && r[6] === "good" ? (hl > 0.5 ? C.mint : C.ink) : C.ink, background: i === 3 ? `rgba(91,75,219,${0.08 * hlVisit})` : i === 5 ? `rgba(91,75,219,${0.08 * hl})` : "transparent", ...rise(t, m1 + 0.6 + ri * 0.25, 10, 0.4) }}>{c}</div>
            )))}
          </div>
          <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 16, ...popIn(t, B("m2") + 0.2) }}>
            <Pill><Icon name="form" size={26} color={C.iris} />Lead form filled</Pill><span style={{ fontSize: 30, color: C.ink3 }}>→</span><Pill strong><Icon name="chat" size={26} color="#9ff0c9" />WhatsApp message, instantly</Pill>
          </div>
        </Card>
      </div>
      <div style={{ position: "absolute", left: 1250, top: 96, ...rise(t, W("m2", "AI advisor") - 0.3, 40) }}>
        <Card style={{ width: 520, padding: 40 }}>
          <Eyebrow>AI marketing advisor</Eyebrow>
          <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 34, marginTop: 8 }}>This week</div>
          {[["#1b8a5f", "Scale", "WhatsApp · Site visits. Sales cost 60% less.", "scale"], ["#b42340", "Stop", "Reels · Brand. No sales in 30 days.", "stop"], ["#5b4bdb", "New ad idea", "\"3-bed from AED 10,700 a month\"", "stop"]].map(([c, k, v, w], i) => (
            <div key={k} style={{ marginTop: 22, display: "flex", gap: 16, alignItems: "flex-start", ...popIn(t, W("m2", w, i === 2 ? 1.2 : 0)) }}>
              <span style={{ marginTop: 9, width: 14, height: 14, borderRadius: "50%", background: c, flex: "none" }} />
              <div><div style={{ fontWeight: 700, fontSize: 25 }}>{k}</div><div style={{ fontSize: 22, color: C.ink2, lineHeight: 1.4 }}>{v}</div></div>
            </div>
          ))}
        </Card>
      </div>
    </AbsoluteFill>
  );
};

export const Trust: React.FC = () => {
  const t = useT();
  const r1 = B("r1");
  const rows = [["pause", "Pause the AI anytime", "One switch, for one customer or everyone", "Pause"], ["shield", "Always honest that it's an AI", "On chats and on calls", "honest"], ["check", "Every opt-out respected", "Say stop, and it stops", "opt-out"], ["lock", "Your data stays yours", "Export to Excel whenever you want", "data"]];
  const pauseAt = W("r1", "Pause"), sw = t >= pauseAt + 0.4 && t < pauseAt + 1.6;
  return (
    <AbsoluteFill>
      <Light />
      <div style={{ position: "absolute", left: 150, top: 320, width: 620, ...rise(t, r1 - 0.3) }}>
        <Eyebrow>Trust</Eyebrow>
        <Title size={84} style={{ marginTop: 16 }}>You stay <G>in control.</G></Title>
      </div>
      <div style={{ position: "absolute", left: 860, right: 150, top: 130, display: "flex", flexDirection: "column", gap: 18 }}>
        {rows.map(([ic, a, b, w], i) => (
          <div key={a} style={rise(t, W("r1", w) - 0.2, 24, 0.6)}>
            <Card style={{ padding: "28px 34px", display: "flex", alignItems: "center", gap: 24, borderRadius: 28 }}>
              <IconBadge name={ic} size={66} />
              <div style={{ flex: 1 }}><div style={{ fontFamily: F.display, fontWeight: 650, fontSize: 33 }}>{a}</div><div style={{ fontSize: 22, color: C.ink2, marginTop: 4 }}>{b}</div></div>
              {i === 0 ? <div style={{ width: 92, height: 52, borderRadius: 30, background: sw ? "#d6d4e2" : C.mint, position: "relative" }}><div style={{ position: "absolute", top: 5, left: sw ? 5 : 45, width: 42, height: 42, borderRadius: "50%", background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,.2)" }} /></div> : null}
            </Card>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Setup: React.FC = () => {
  const t = useT();
  const s1 = B("s1"), s2 = B("s2");
  const steps = [["chat", "Connect your WhatsApp", "We set up the official WhatsApp Business Platform", "connect"], ["brain", "Teach the AI your business", "Products, prices, offers and your tone", "teach"], ["check", "Test it together", "You approve its answers before it goes live", "test it"]];
  const liveAt = W("s1", "live within");
  const fill = ease(t, W("s1", "connect"), liveAt - W("s1", "connect") + 0.3);
  const chips = [["instagram", "Instagram replies", "Instagram"], ["phone", "AI receptionist", "receptionist"], ["star", "Review requests", "review"], ["card", "Payment reminders", "payment"], ["spark", "And more", "and more"]];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{ position: "absolute", left: 150, top: 90, ...rise(t, s1 - 0.3) }}>
        <Eyebrow>Getting started</Eyebrow>
        <Title size={76} style={{ marginTop: 14 }}>Live within <G>a few days.</G></Title>
      </div>
      <div style={{ position: "absolute", left: 150, right: 150, top: 330 }}>
        <div style={{ position: "relative", height: 4, borderRadius: 2, background: C.line, margin: "0 40px" }}><div style={{ position: "absolute", inset: 0, width: `${100 * fill}%`, borderRadius: 2, background: C.grad }} /></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr) 0.8fr", gap: 26, marginTop: -30 }}>
          {steps.map(([ic, a, b, w], i) => (
            <div key={a} style={rise(t, W("s1", w) - 0.2, 24, 0.6)}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", margin: "0 0 0 12px", background: C.grad, color: "#fff", display: "grid", placeItems: "center", fontFamily: F.display, fontWeight: 700, fontSize: 26, boxShadow: "0 0 0 8px " + C.pearl }}>{i + 1}</div>
              <Card style={{ marginTop: 22, padding: 30, borderRadius: 26 }}>
                <IconBadge name={ic} size={58} />
                <div style={{ marginTop: 18, fontFamily: F.display, fontWeight: 650, fontSize: 30 }}>{a}</div>
                <div style={{ marginTop: 6, fontSize: 21, color: C.ink2, lineHeight: 1.4 }}>{b}</div>
              </Card>
            </div>
          ))}
          <div style={{ ...popIn(t, liveAt), alignSelf: "center", marginTop: 70 }}>
            <div style={{ padding: "30px 26px", borderRadius: 26, background: C.ink, color: "#fff", textAlign: "center", fontFamily: F.body, boxShadow: "0 30px 60px -30px rgba(21,19,31,.7)" }}>
              <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 40 }}><G>Live</G> 🚀</div>
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, opacity: ease(t, W("s1", "No code")) }}><Icon name="check" size={24} color="#9ff0c9" width={2.6} />No code</div>
                <div style={{ fontSize: 24, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, opacity: ease(t, W("s1", "No new staff")) }}><Icon name="check" size={24} color="#9ff0c9" width={2.6} />No new staff</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 150, right: 150, top: 760, display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
        <div style={{ ...rise(t, s2 - 0.2, 14), fontFamily: F.display, fontWeight: 700, fontSize: 34, marginRight: 10 }}>We keep building:</div>
        {chips.map(([ic, label, w]) => <div key={label} style={popIn(t, W("s2", w, -0.1))}><Pill><Icon name={ic} size={26} color={C.iris} />{label}</Pill></div>)}
      </div>
    </AbsoluteFill>
  );
};

export const Cta: React.FC = () => {
  const t = useT();
  const e1 = B("e1"), e2 = B("e2"), e3 = B("e3");
  const partA = out(t, e3 - 0.5, 0.6);
  return (
    <AbsoluteFill>
      <Night glow={1.1} />
      <div style={{ opacity: partA }}>
        <div style={{ position: "absolute", left: 170, top: 250 }}>
          <div style={rise(t, e1 - 0.2, 16)}><Pill style={{ background: "rgba(255,255,255,.08)", color: "#ece9ff", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.14)" }}><Icon name="star" size={26} color="#ffd77a" />Running at a premium motorcycle dealership</Pill></div>
          <div style={{ marginTop: 50, ...rise(t, e2, 24) }}><Title size={82} dark>Every enquiry answered.</Title></div>
          <div style={{ marginTop: 12, ...rise(t, W("e2", "Every lead followed"), 24) }}><Title size={82} dark>Every lead followed up.</Title></div>
          <div style={{ marginTop: 12, ...rise(t, W("e2", "Even at"), 24) }}><Title size={82} dark><G>Even at 11:47.</G></Title></div>
        </div>
        <div style={{ position: "absolute", right: 210, top: 70, ...rise(t, e1 + 0.4, 40, 1) }}>
          <Phone dark name="Skyline Residences" initials="SR" width={420}
            msgs={[
              { at: e1 + 1.2, from: "c", text: "Hi! Is the 3-bed still available? I'd like to see it this weekend.", time: "11:47 PM" },
              { at: e1 + 2.0, typing: e1 + 3.1 },
              { at: e1 + 3.1, from: "a", text: "Yes, it is! Saturday at 11 am is free. Shall I book your visit?", time: "11:47 PM" },
              { at: e2 + 1.6, from: "c", text: "Yes please 🙌" },
              { at: e2 + 2.6, from: "a", booked: "Site visit booked", when: "Sat · 11:00 AM" }
            ]} />
        </div>
      </div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 60, opacity: ease(t, e3 - 0.3, 0.8) }}>
        <div style={popIn(t, e3)}><Logo size={150} dark /></div>
        <div style={{ marginTop: 50, ...popIn(t, W("e3", "Book")) }}>
          <div style={{ padding: "26px 56px", borderRadius: 999, background: C.grad, color: C.ink, fontFamily: F.display, fontWeight: 700, fontSize: 46, boxShadow: `0 0 ${60 + 30 * Math.sin(t * 2)}px rgba(139,123,255,.45)` }}>Book your demo</div>
        </div>
        <div style={{ marginTop: 34, fontFamily: F.display, fontWeight: 700, fontSize: 64, color: "#fff", letterSpacing: "-0.03em", ...rise(t, W("e3", "neurile A-I dot"), 16) }}>neurileai.com</div>
        <div style={{ marginTop: 30, display: "flex", gap: 18, ...rise(t, W("e3", "neurile A-I dot") + 0.8, 14) }}>
          {[["chat", "+91 96505 68252"], ["instagram", "@neurileai"], ["globe", "hello@neurileai.com"]].map(([ic, v]) => <Pill key={v} style={{ background: "rgba(255,255,255,.08)", color: "#ece9ff", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,.14)", fontSize: 25 }}><Icon name={ic} size={24} color="#b9b2ff" />{v}</Pill>)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export { pop };
