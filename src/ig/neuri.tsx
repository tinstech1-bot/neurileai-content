// Neuri: NeurileAI's mascot, "the employee who never sleeps".
// A rounded violet→cyan robot with a screen face; the antenna is the 3-dot logo.
import React from "react";

export type Mood = "happy" | "wink" | "focus" | "proud" | "wait" | "wow";

export const Neuri: React.FC<{ size?: number; mood?: Mood; t?: number; bob?: boolean; style?: React.CSSProperties; hand?: "wave" | "glass" | "none"; id?: string }> = ({ size = 300, mood = "happy", t = 0, bob = true, style, hand = "none", id = "n" }) => {
  const y = bob ? Math.sin(t * 2.4) * 6 : 0;
  // Blink every ~3.2 s for 0.12 s.
  const blink = mood !== "wink" && (t % 3.2) > 3.08 ? 0.12 : 1;
  const eyeY = 108;
  const eye = (cx: number, closed = false) =>
    closed ? <path d={`M${cx - 15} ${eyeY} q15 10 30 0`} stroke="#15131f" strokeWidth={7} fill="none" strokeLinecap="round" />
      : mood === "focus" ? <rect x={cx - 15} y={eyeY - 6} width={30} height={12} rx={6} fill="#15131f" />
      : mood === "wait" ? <path d={`M${cx - 14} ${eyeY - 2} h28`} stroke="#15131f" strokeWidth={8} strokeLinecap="round" />
      : <ellipse cx={cx} cy={eyeY} rx={mood === "wow" ? 16 : 14} ry={(mood === "wow" ? 20 : 17) * blink} fill="#15131f" />;
  const mouth =
    mood === "wow" ? <ellipse cx={100} cy={150} rx={14} ry={16} fill="#15131f" />
      : mood === "wait" ? <path d="M78 152 q22 -8 44 0" stroke="#15131f" strokeWidth={7} fill="none" strokeLinecap="round" />
      : mood === "focus" ? <path d="M84 150 h32" stroke="#15131f" strokeWidth={7} strokeLinecap="round" />
      : <path d={mood === "proud" ? "M70 140 q30 30 60 0" : "M74 142 q26 24 52 0"} stroke="#15131f" strokeWidth={7} fill="none" strokeLinecap="round" />;
  const wave = hand === "wave" ? Math.sin(t * 7) * 18 : 0;
  return (
    <div style={{ width: size, height: size * 1.25, ...style }}>
      <svg viewBox="0 0 200 250" width={size} height={size * 1.25} style={{ overflow: "visible", transform: `translateY(${y}px)` }}>
        <defs>
          <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8b7bff" /><stop offset="0.55" stopColor="#6aa8ff" /><stop offset="1" stopColor="#42d4ff" /></linearGradient>
          <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#8b7bff" stopOpacity="0.45" /><stop offset="1" stopColor="#8b7bff" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx={100} cy={130} rx={130} ry={120} fill={`url(#${id}-glow)`} />
        {/* antenna = logo */}
        <path d="M84 40 L100 12 L116 40" fill="none" stroke={`url(#${id}-body)`} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={84} cy={40} r={7} fill="#8b7bff" /><circle cx={100} cy={12} r={7} fill="#6aa8ff" /><circle cx={116} cy={40} r={7} fill="#42d4ff" />
        {/* arms */}
        <g transform={`rotate(${hand === "wave" ? -40 + wave : 0} 30 160)`}><rect x={2} y={140} width={34} height={60} rx={17} fill={`url(#${id}-body)`} /></g>
        <rect x={164} y={140} width={34} height={60} rx={17} fill={`url(#${id}-body)`} />
        {hand === "glass" ? <g><rect x={176} y={108} width={26} height={38} rx={5} fill="#fff" opacity={0.9} /><rect x={178} y={122} width={22} height={22} rx={4} fill="#ffb84d" /><circle cx={194} cy={110} r={5} fill="#ff6b8a" /></g> : null}
        {/* body + head */}
        <rect x={30} y={44} width={140} height={180} rx={56} fill={`url(#${id}-body)`} />
        <rect x={44} y={66} width={112} height={112} rx={38} fill="#f5f5fb" />
        {eye(76, mood === "wink")}{eye(124)}
        {mouth}
        <circle cx={58} cy={140} r={9} fill="#ff8fb1" opacity={0.45} /><circle cx={142} cy={140} r={9} fill="#ff8fb1" opacity={0.45} />
        {/* name tag */}
        <rect x={70} y={190} width={60} height={22} rx={11} fill="#ffffff" opacity={0.92} />
        <text x={100} y={206} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={13} fill="#5b4bdb">NEURI</text>
      </svg>
    </div>
  );
};
