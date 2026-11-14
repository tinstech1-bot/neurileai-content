// Act 1 — the night: hook, pain, the turn, who it's for.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, F } from "./theme";
import { B, BE, W, ease, out, pop, popIn, rise, scene, useT } from "./tl";
import { Card, Eyebrow, G, Icon, IconBadge, Light, Logo, Night, Phone, Pill, Title } from "./ui";

export const clock = (minutes: number) => {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440, h = Math.floor(m / 60), mm = m % 60;
  return { hm: `${(h % 12) || 12}:${String(mm).padStart(2, "0")}`, ap: h < 12 ? "AM" : "PM" };
};
export const Clock: React.FC<{ minutes: number; size?: number; color?: string }> = ({ minutes, size = 210, color = "#ece9ff" }) => {
  const c = clock(minutes);
  return <div style={{ fontFamily: F.mono, fontWeight: 500, fontSize: size, letterSpacing: "-0.06em", color, lineHeight: 1 }}>{c.hm}<span style={{ fontSize: size * 0.32, marginLeft: size * 0.08, letterSpacing: 0, opacity: 0.7 }}>{c.ap}</span></div>;
};

// A dark lock screen with a WhatsApp notification sliding in.
export const LockScreen: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const p = pop(t, at, 16);
  return (
    <div style={{ width: 430, height: 878, padding: 14, borderRadius: 64, background: "linear-gradient(145deg,#2c2939,#0c0b12)", boxShadow: `0 0 ${80 + 120 * p}px rgba(139,123,255,${0.12 + 0.25 * p}), inset 0 0 0 2px rgba(255,255,255,.08)`, position: "relative" }}>
      <div style={{ position: "absolute", top: 30, left: "50%", width: 118, height: 32, transform: "translateX(-50%)", background: "#000", borderRadius: 20, zIndex: 3 }} />
      <div style={{ height: "100%", borderRadius: 52, overflow: "hidden", background: `radial-gradient(500px 600px at 50% 20%, rgba(91,75,219,${0.25 + 0.3 * p}), transparent 70%), #0b0a14`, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 110, fontFamily: F.body, color: "#fff" }}>
        <div style={{ fontSize: 22, opacity: 0.7 }}>Thursday</div>
        <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: 118, letterSpacing: "-0.04em", lineHeight: 1.05 }}>11:47</div>
        <div style={{ marginTop: 60, width: 370, borderRadius: 26, padding: "20px 22px", background: "rgba(255,255,255,0.14)", backdropFilter: "blur(20px)", opacity: Math.min(1, p * 1.3), transform: `translateY(${(1 - p) * -40}px) scale(${0.94 + 0.06 * p})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 17, opacity: 0.85 }}><span style={{ width: 26, height: 26, borderRadius: 7, background: "#25d366", display: "grid", placeItems: "center" }}><Icon name="chat" size={16} color="#fff" width={2.4} /></span>WHATSAPP<span style={{ marginLeft: "auto" }}>now</span></div>
          <div style={{ marginTop: 10, fontWeight: 700, fontSize: 21 }}>Sarah</div>
          <div style={{ fontSize: 20, lineHeight: 1.35, opacity: 0.92 }}>Hi! Is the 3-bed still available? I'd like to see it this weekend.</div>
        </div>
      </div>
    </div>
  );
};

export const Hook: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Night glow={0.6 + 0.6 * ease(t, B("h1") + 1, 1.5)} />
      <div style={{ position: "absolute", left: 170, top: 300, ...rise(t, B("h1") - 0.3, 20, 1.4) }}>
        <Clock minutes={23 * 60 + 47} />
        <div style={{ marginTop: 50, ...rise(t, B("h2"), 24) }}><Title size={74} dark>A customer is ready<br />to buy from you.</Title></div>
        <div style={{ marginTop: 18, ...rise(t, W("h2", "Right now"), 18) }}><Title size={74} dark><G>Right now.</G></Title></div>
      </div>
      <div style={{ position: "absolute", right: 210, top: 100, ...rise(t, B("h1") + 0.2, 40, 1.2) }}><LockScreen at={B("h1") + 1.1} /></div>
    </AbsoluteFill>
  );
};

export const Pain: React.FC = () => {
  const t = useT();
  const ffFrom = B("p1") + 0.6, ffTo = B("p2") + 3.0;
  const minutes = interpolate(t, [ffFrom, ffTo], [23 * 60 + 47, 24 * 60 + 8 * 60 + 2], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => x * x * (3 - 2 * x) });
  const partA = out(t, B("p3") - 0.4, 0.6);
  const late = ease(t, B("p2") + 3.2, 0.4);
  const compAt = B("p2") + 2.0;
  const comp = pop(t, compAt, 15);
  const cards = [
    { icon: "instagram", title: "Instagram message", sub: "2 days ago", tag: "Unread", at: W("p3", "Instagram") },
    { icon: "form", title: "Facebook lead form", sub: "Name, phone, \"interested\"", tag: "Never called", at: W("p3", "form nobody") },
    { icon: "sheet", title: "old-enquiries.xlsx", sub: "4,800 rows", tag: "Forgotten", at: W("p3", "thousands") }
  ];
  return (
    <AbsoluteFill>
      <Night glow={0.8} />
      {/* Part A: no reply, the clock runs, a competitor answers */}
      <div style={{ opacity: partA }}>
        <div style={{ position: "absolute", left: 170, top: 290 }}>
          <Clock minutes={minutes} color={late > 0.5 ? "#ffb3b3" : "#ece9ff"} />
          <div style={{ marginTop: 40, height: 90, position: "relative" }}>
            <div style={{ position: "absolute", ...rise(t, B("p1") + 1.2, 14), opacity: ease(t, B("p1") + 1.2) * (1 - late) }}><Title size={64} dark style={{ color: "#a7a3c2" }}>No reply.</Title></div>
            <div style={{ position: "absolute", opacity: late, transform: `scale(${0.9 + 0.1 * late})`, transformOrigin: "left" }}><Title size={64} dark style={{ color: "#ff8a8a" }}>Too late.</Title></div>
          </div>
        </div>
        <div style={{ position: "absolute", right: 210, top: 40, opacity: 1 - 0.45 * ease(t, BE("p2"), 0.8) }}>
          <Phone dark name="Skyline Residences" initials="SR" status="last seen yesterday" time={clock(minutes).hm} stamp="Today · 11:47 PM" width={430}
            msgs={[
              { at: 0, from: "c", text: "Hi! Is the 3-bed still available? I'd like to see it this weekend.", time: "11:47 PM ✓✓" },
              { at: B("p2") + 3.4, from: "a", human: true, dim: true, text: "Good morning! Yes, it's available. When would you like to visit?", time: "8:02 AM" }
            ]} />
          <div style={{ position: "absolute", left: 22, right: 22, top: 70, borderRadius: 24, padding: "18px 22px", background: "rgba(30,28,44,.94)", color: "#fff", fontFamily: F.body, boxShadow: "0 20px 50px rgba(0,0,0,.45)", opacity: Math.min(1, comp * 1.3), transform: `translateY(${(1 - comp) * -50}px)` }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 16, opacity: 0.8 }}><span style={{ width: 24, height: 24, borderRadius: 7, background: "#25d366", display: "grid", placeItems: "center" }}><Icon name="chat" size={15} color="#fff" width={2.4} /></span>WHATSAPP · 7:58 AM</div>
            <div style={{ marginTop: 8, fontWeight: 700, fontSize: 20 }}>Prime Homes</div>
            <div style={{ fontSize: 19, opacity: 0.92 }}>Yes! Saturday 11 am works. See you then 🙂</div>
            <div style={{ marginTop: 10, display: "inline-block", fontFamily: F.mono, fontSize: 14, padding: "5px 10px", borderRadius: 8, background: "rgba(255,138,138,.18)", color: "#ffb3b3", opacity: ease(t, compAt + 0.9) }}>VISIT BOOKED WITH A COMPETITOR</div>
          </div>
        </div>
      </div>
      {/* Part B: the other leaks */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", gap: 40, opacity: ease(t, B("p3") - 0.2) * out(t, B("p4") - 0.5, 0.6) }}>
        {cards.map((c) => {
          const grey = ease(t, c.at + 1.1, 0.6);
          return (
            <div key={c.title} style={{ ...popIn(t, c.at) }}>
              <Card dark style={{ width: 470, padding: 38, filter: `grayscale(${grey})`, opacity: 1 - 0.35 * grey }}>
                <IconBadge name={c.icon} size={74} dark />
                <div style={{ marginTop: 26, fontFamily: F.display, fontWeight: 650, fontSize: 36 }}>{c.title}</div>
                <div style={{ fontSize: 24, color: "#a7a3c2", marginTop: 6 }}>{c.sub}</div>
                <div style={{ marginTop: 26, display: "inline-block", fontFamily: F.mono, fontSize: 20, padding: "8px 16px", borderRadius: 10, background: "rgba(255,138,138,.16)", color: "#ffb3b3", opacity: grey }}>{c.tag.toUpperCase()}</div>
              </Card>
            </div>
          );
        })}
      </div>
      {/* Part C: the cost */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingBottom: 120, gap: 26, opacity: ease(t, B("p4") - 0.1) }}>
        <div style={rise(t, B("p4"), 24)}><Title size={96} dark>You paid for every lead.</Title></div>
        <div style={{ ...rise(t, W("p4", "Someone else"), 24), position: "relative" }}>
          <Title size={96} dark style={{ color: "#ff9b9b" }}>Someone else got the sale.</Title>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Turn: React.FC = () => {
  const t = useT();
  const rw0 = B("t1") + 0.2, rw1 = B("t1") + 2.0;
  const minutes = interpolate(t, [rw0, rw1], [24 * 60 + 8 * 60 + 2, 23 * 60 + 47], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 3) });
  const wipe = ease(t, B("t1") + 2.6, 1.3);
  const pills = [
    { icon: "chat", text: "Answers every enquiry", at: W("t2", "answers") },
    { icon: "phone", text: "Calls old leads", at: W("t2", "calls") },
    { icon: "calendar", text: "Books appointments", at: W("t2", "books") },
    { icon: "star", text: "Shows who's ready to buy", at: W("t2", "tells") },
    { icon: "bolt", text: "Day and night", at: W("t2", "Day and night") }
  ];
  return (
    <AbsoluteFill>
      <Night glow={1.2} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: out(t, B("t1") + 2.9, 0.6) }}>
        <Eyebrow dark style={{ opacity: ease(t, rw0) * out(t, rw1, 0.4) }}>◀◀ Rewind</Eyebrow>
        <div style={{ marginTop: 20, filter: `drop-shadow(0 0 ${40 * ease(t, rw1, 0.5)}px rgba(139,123,255,.8))` }}><Clock minutes={minutes} size={230} /></div>
      </AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `circle(${wipe * 130}% at 50% 50%)` }}>
        <Light />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 110 }}>
          <div style={{ ...popIn(t, B("t2") - 0.3) }}><Logo size={150} /></div>
          <div style={{ marginTop: 34, ...rise(t, B("t2") + 0.5, 20) }}><Title size={58} style={{ fontWeight: 600, color: C.ink2 }}>Your <G>AI sales team.</G></Title></div>
          <div style={{ marginTop: 56, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18, maxWidth: 1500 }}>
            {pills.map((p) => <div key={p.text} style={popIn(t, p.at)}><Pill><Icon name={p.icon} size={28} color={C.iris} />{p.text}</Pill></div>)}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Industries: React.FC = () => {
  const t = useT();
  const items = [
    { icon: "car", name: "Car & bike dealers", sub: "Test drives · finance", w: "Dealers" },
    { icon: "building", name: "Real estate", sub: "Site visits · floor plans", w: "real estate" },
    { icon: "clinic", name: "Clinics", sub: "Appointments · packages", w: "clinics" },
    { icon: "cap", name: "Coaching", sub: "Demo classes · admissions", w: "coaching" },
    { icon: "umbrella", name: "Insurance & loans", sub: "Quotes · documents", w: "insurance" },
    { icon: "plane", name: "Travel", sub: "Packages · itineraries", w: "travel" },
    { icon: "sofa", name: "Interiors & solar", sub: "Site surveys · quotes", w: "interiors" },
    { icon: "gym", name: "Gyms & salons", sub: "Trials · memberships", w: "gyms" }
  ];
  const chips = [["Your products", "products"], ["Your prices", "prices"], ["Your offers", "offers"]];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{ position: "absolute", left: 150, top: 96, ...rise(t, B("n1") - 0.3) }}>
        <Eyebrow>Who it's for</Eyebrow>
        <Title size={66} style={{ marginTop: 16, maxWidth: 1500 }}>Any business where customers <G>enquire before they buy.</G></Title>
      </div>
      <div style={{ position: "absolute", left: 150, right: 150, top: 340, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 26 }}>
        {items.map((it) => (
          <div key={it.name} style={popIn(t, W("n1", it.w, -0.1))}>
            <Card style={{ padding: 32, display: "flex", alignItems: "center", gap: 22, borderRadius: 28 }}>
              <IconBadge name={it.icon} size={68} />
              <div><div style={{ fontFamily: F.display, fontWeight: 650, fontSize: 28, letterSpacing: "-0.02em" }}>{it.name}</div><div style={{ fontSize: 20, color: C.ink3, marginTop: 4 }}>{it.sub}</div></div>
            </Card>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 740, display: "flex", justifyContent: "center", gap: 20 }}>
        {chips.map(([label, w]) => <div key={label} style={popIn(t, W("n2", w, -0.1))}><Pill strong><Icon name="check" size={26} color="#9ff0c9" width={2.6} />{label}</Pill></div>)}
      </div>
    </AbsoluteFill>
  );
};

export const SCENE_START = (id: string) => scene(id).start;
