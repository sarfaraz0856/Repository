// Shared pieces for the UPI scam explainer: a scam header, a phone-chat bubble and a QR code drawn from a seed.
import React from "react";
import { BAD, BAD_BG, Box, ICON, Icon, K, OK, OK_BG, SANS, SceneProps, SERIF, Tag, at, p01, pop, rise } from "../ccfull/kit";

export { at, p01, pop, rise };

/** Red "SCAM #n" badge with the scam's name, used at the top of every scam scene. */
export const ScamHead: React.FC<{ f: number; n: number; title: React.ReactNode }> = ({ f, n, title }) => (
  <div style={{ position: "absolute", left: 110, top: 70, ...rise(f, 2) }}>
    <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: BAD, color: "#fff", borderRadius: 999, padding: "8px 24px", fontSize: 24, fontWeight: 900, letterSpacing: 2, fontFamily: SANS }}>✕ SCAM #{n}</div>
    <div style={{ fontFamily: SERIF, fontSize: 58, marginTop: 8, letterSpacing: -0.5 }}>{title}</div>
  </div>
);

/** One message in a phone conversation. side "them" is the scammer (left), "you" is the viewer (right). */
export const Bubble: React.FC<{ f: number; a: number; side?: "them" | "you"; children: React.ReactNode; sub?: string }> = ({ f, a, side = "them", children, sub }) => (
  <div style={{ display: "flex", justifyContent: side === "you" ? "flex-end" : "flex-start", margin: "10px 18px", ...rise(f, a, 18, 10) }}>
    <div style={{ maxWidth: 300, background: side === "you" ? "#DCF8C6" : "#fff", border: `1px solid ${K.border}`, borderRadius: 16, padding: "12px 16px", fontSize: 23, fontWeight: 600, lineHeight: 1.3, fontFamily: SANS }}>
      {children}
      {sub ? <div style={{ fontSize: 18, color: K.sub, marginTop: 6, fontWeight: 600 }}>{sub}</div> : null}
    </div>
  </div>
);

/** A QR code pattern: deterministic from `seed`, with the three finder squares. */
export const QR: React.FC<{ size?: number; seed?: number; tone?: string }> = ({ size = 260, seed = 7, tone = K.dark }) => {
  const n = 21, c = size / n;
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const finder = (r: number, q: number) => (r < 7 && q < 7) || (r < 7 && q > n - 8) || (r > n - 8 && q < 7);
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) {
    if (finder(r, q)) continue;
    if (rnd() > 0.52) cells.push(<rect key={`${r}-${q}`} x={q * c} y={r * c} width={c} height={c} fill={tone} />);
  }
  const eye = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x * c} y={y * c} width={7 * c} height={7 * c} fill="none" stroke={tone} strokeWidth={c} />
      <rect x={(x + 2) * c} y={(y + 2) * c} width={3 * c} height={3 * c} fill={tone} />
    </g>
  );
  return (
    <svg width={size} height={size} style={{ background: "#fff", borderRadius: 10, padding: 8, boxSizing: "content-box" }}>
      {cells}{eye(0, 0)}{eye(n - 7, 0)}{eye(0, n - 7)}
    </svg>
  );
};

/** The UPI PIN pad, the moment where money actually leaves the account. */
export const PinPad: React.FC<{ f: number; a: number; filled?: number; label?: string; tone?: "bad" | "ok" }> = ({ f, a, filled = 0, label = "Enter UPI PIN", tone = "bad" }) => (
  <div style={{ width: 360, background: K.card, border: `2px solid ${tone === "bad" ? BAD : OK}`, borderRadius: 24, padding: "22px 26px", boxSizing: "border-box", fontFamily: SANS, ...pop(f, a) }}>
    <div style={{ fontSize: 24, color: K.sub, fontWeight: 700 }}>{label}</div>
    <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ width: 52, height: 62, borderRadius: 12, border: `2px solid ${K.border}`, display: "grid", placeItems: "center", fontSize: 34, fontWeight: 900 }}>{i < filled ? "•" : ""}</div>
      ))}
    </div>
  </div>
);

/** "Do this / Not this" pair used in the fix of several scenes. */
export const DoDont: React.FC<{ f: number; a: number; dont: string; doIt: string; x?: number; y?: number; w?: number }> = ({ f, a, dont, doIt, x = 110, y = 820, w = 820 }) => (
  <>
    <Box x={x} y={y} w={w} style={{ padding: "20px 28px", background: BAD_BG, border: `2px solid ${BAD}`, display: "flex", alignItems: "center", gap: 18, ...rise(f, a) }}>
      <Icon d={ICON.cross} size={44} color={BAD} /><div style={{ fontSize: 32, fontWeight: 800, color: BAD }}>{dont}</div>
    </Box>
    <Box x={x + w + 30} y={y} w={w} style={{ padding: "20px 28px", background: OK_BG, border: `2px solid ${OK}`, display: "flex", alignItems: "center", gap: 18, ...rise(f, a + 10) }}>
      <Icon d={ICON.check} size={44} color={OK} /><div style={{ fontSize: 32, fontWeight: 800, color: OK }}>{doIt}</div>
    </Box>
  </>
);

/** A fake SMS / notification card. */
export const Alert: React.FC<{ f: number; a: number; from: string; children: React.ReactNode; tone?: "bad" | "plain"; w?: number }> = ({ f, a, from, children, tone = "bad", w = 760 }) => (
  <div style={{ width: w, background: K.card, border: `2px solid ${tone === "bad" ? BAD : K.border}`, borderRadius: 22, padding: "22px 28px", boxSizing: "border-box", fontFamily: SANS, ...rise(f, a) }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: K.sub, fontWeight: 700 }}><span>{from}</span><span>now</span></div>
    <div style={{ fontSize: 30, fontWeight: 700, marginTop: 8, lineHeight: 1.35 }}>{children}</div>
  </div>
);

export const Chip: React.FC<{ f: number; a: number; tone?: "ok" | "bad" | "clay" | "dark"; children: React.ReactNode; size?: number }> = ({ f, a, tone = "bad", children, size = 30 }) => (
  <div style={pop(f, a)}><Tag tone={tone} style={{ fontSize: size, padding: "14px 28px" }}>{children}</Tag></div>
);

export type SP = SceneProps;
