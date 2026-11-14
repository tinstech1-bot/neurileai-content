// Brand images for the website: the link-preview image (1200×630) and the app icon (512×512).
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, F } from "./theme";
import { TimeCtx } from "./tl";
import { Bubble, G, Icon, Light, Logo, Mark, Title } from "./ui";

export const OgImage: React.FC = () => (
  <TimeCtx.Provider value={99}>
    <AbsoluteFill>
      <Light />
      <div style={{ position: "absolute", left: 70, top: 64 }}><Logo size={46} /></div>
      <div style={{ position: "absolute", left: 70, top: 168, width: 620 }}>
        <Title size={64} style={{ lineHeight: 1.02 }}>Your business answers at <G>11:47 PM</G> now.</Title>
        <div style={{ marginTop: 26, fontFamily: F.body, fontSize: 25, lineHeight: 1.45, color: C.ink2 }}>AI that replies on WhatsApp in seconds, calls your leads and books visits. 24/7.</div>
        <div style={{ marginTop: 30, display: "flex", gap: 12, fontFamily: F.mono, fontSize: 18, color: C.iris }}>
          {["WhatsApp AI", "AI calling", "Lead alerts"].map((x) => <span key={x} style={{ padding: "8px 14px", borderRadius: 10, background: "#efedff" }}>{x}</span>)}
        </div>
      </div>
      <div style={{ position: "absolute", right: 64, top: 110, width: 420, borderRadius: 30, background: C.chat, fontFamily: F.body, padding: "22px 18px", display: "flex", flexDirection: "column", gap: 12, boxShadow: "0 40px 90px -40px rgba(40,30,110,.45)" }}>
        <Bubble m={{ at: 0, from: "c", text: "Hi! Is the 3-bed still available? I'd like to see it this weekend.", time: "11:47 PM" }} s={0.95} t={99} />
        <Bubble m={{ at: 0, from: "a", text: "Yes! Saturday at 11 am is free. Shall I book your visit?", time: "11:47 PM" }} s={0.95} t={99} />
        <Bubble m={{ at: 0, from: "a", booked: "Site visit booked", when: "Sat · 11:00 AM" }} s={0.95} t={99} />
      </div>
      <div style={{ position: "absolute", right: 64, bottom: 44, display: "flex", alignItems: "center", gap: 10, fontFamily: F.display, fontWeight: 700, fontSize: 30, color: C.ink }}><Icon name="globe" size={28} color={C.iris} />neurileai.com</div>
    </AbsoluteFill>
  </TimeCtx.Provider>
);

export const AppIcon: React.FC = () => (
  <AbsoluteFill style={{ background: C.ink, alignItems: "center", justifyContent: "center" }}>
    <Mark size={340} />
  </AbsoluteFill>
);
