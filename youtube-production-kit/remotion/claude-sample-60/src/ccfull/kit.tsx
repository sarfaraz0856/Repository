// Building blocks for the full credit-card explainer (warm page, white cards, clay accents).
import React from "react";
import { K, SANS, SERIF, p01 } from "../real/ui";

export { K, SANS, SERIF, p01 };
export const OK = "#1E7B3A", OK_BG = "#E6F4EA", BAD = "#B3261E", BAD_BG = "#FDE8E6", GOLD = "#F2C14E";
export type SceneProps = { dur: number; L: { s: number; d: number }[] };

/** Start frame of local line k (falls back to the scene end for missing lines). */
export const at = (L: SceneProps["L"], k: number, dur = 1e6) => (k < L.length ? L[k].s : dur);
export const rise = (f: number, a: number, dist = 26, len = 14): React.CSSProperties => {
  const p = p01(f, a, len);
  return { opacity: p, transform: `translateY(${(1 - p) * dist}px)` };
};
export const pop = (f: number, a: number, len = 12): React.CSSProperties => {
  const p = p01(f, a, len);
  return { opacity: p, transform: `scale(${0.86 + 0.14 * p})` };
};
/** Visible between a and b (fade in/out), for staged layouts. */
export const win = (f: number, a: number, b = 1e9, len = 10) => Math.min(p01(f, a, len), 1 - p01(f, b - len, len));
export const Rs = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export const Box: React.FC<{ x: number; y: number; w: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 26, boxShadow: "0 20px 54px rgba(40,35,20,0.08)", boxSizing: "border-box", ...style }}>{children}</div>
);
export const Tag: React.FC<{ tone?: "ok" | "bad" | "clay" | "plain" | "dark"; children: React.ReactNode; style?: React.CSSProperties }> = ({ tone = "plain", children, style }) => {
  const bg = { ok: OK_BG, bad: BAD_BG, clay: K.clay, plain: "#F1EEE5", dark: K.dark }[tone], fg = { ok: OK, bad: BAD, clay: "#fff", plain: K.text, dark: "#fff" }[tone];
  return <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: bg, color: fg, borderRadius: 999, padding: "10px 22px", fontSize: 26, fontWeight: 700, whiteSpace: "nowrap", ...style }}>{children}</div>;
};
export const Title: React.FC<{ f: number; kicker: string; text: string }> = ({ f, kicker, text }) => (
  <div style={{ position: "absolute", left: 110, top: 70, ...rise(f, 2) }}>
    <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 3, color: K.clay }}>{kicker}</div>
    <div style={{ fontFamily: SERIF, fontSize: 58, marginTop: 4, letterSpacing: -0.5 }}>{text}</div>
  </div>
);
/** Full-width message strip near the bottom. */
export const Banner: React.FC<{ f: number; a: number; tone?: "ok" | "bad" | "dark"; y?: number; children: React.ReactNode }> = ({ f, a, tone = "dark", y = 880, children }) => {
  const bg = { ok: OK, bad: BAD, dark: K.dark }[tone];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", ...rise(f, a, 30, 14) }}>
      <div style={{ background: bg, color: "#fff", borderRadius: 20, padding: "22px 42px", fontSize: 38, fontWeight: 700, boxShadow: "0 18px 44px rgba(0,0,0,0.18)" }}>{children}</div>
    </div>
  );
};

export const ICON = {
  bank: "M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18",
  user: "M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM4 21c1-4 4.5-6 8-6s7 2 8 6",
  shop: "M4 9h16l-1-5H5zM5 9v11h14V9M9 20v-6h6v6",
  doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  check: "M5 12l5 5 9-10",
  cross: "M6 6l12 12M18 6L6 18",
  alert: "M12 4l9 16H3zM12 10v4M12 17h.01",
  globe: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  pos: "M7 3h10v18H7zM9 6h6v4H9zM9 13h.01M12 13h.01M15 13h.01M9 16h.01M12 16h.01M15 16h.01",
  clock: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 7v5l3 2",
  cal: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  gift: "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6z",
  plane: "M2 13l20-8-6 16-4-6-6-2zM12 15l4-6",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  phone: "M7 2h10v20H7zM11 18h2",
  home: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6",
  car: "M3 16v-4l2-5h14l2 5v4zM6 16v2M18 16v2M7 13h.01M17 13h.01",
  cash: "M3 7h18v10H3zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6zM6 10v4M18 10v4",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
  lock: "M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4",
  fuel: "M5 21V4h9v17M5 10h9M14 8l4 3v7a1.5 1.5 0 0 0 3 0V9l-3-3",
  bag: "M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2",
  idcard: "M3 6h18v12H3zM8 10a2 2 0 1 0 0 .01M6 15c.5-1.5 1.5-2 2-2s1.5.5 2 2M13 10h5M13 13h4",
  emi: "M4 6h16v12H4zM4 10h16M8 14h3",
  sms: "M4 5h16v11H8l-4 4z",
};
export const Icon: React.FC<{ d: string; size?: number; color?: string; w?: number }> = ({ d, size = 56, color = K.clay, w = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><path d={d} /></svg>
);
export const Dot: React.FC<{ ok: boolean; size?: number }> = ({ ok, size = 48 }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: ok ? OK : BAD, display: "grid", placeItems: "center", flexShrink: 0 }}>
    <Icon d={ok ? ICON.check : ICON.cross} size={size * 0.62} color="#fff" w={3} />
  </div>
);

export const CardArt: React.FC<{ w?: number; tilt?: number; label?: string; style?: React.CSSProperties }> = ({ w = 520, tilt = 0, label = "CREDIT", style }) => {
  const h = w * 0.63, s = w / 520;
  return (
    <div style={{ width: w, height: h, borderRadius: 30 * s, background: "linear-gradient(135deg, #E08A6A 0%, #D97757 45%, #B5543A 100%)", boxShadow: `0 ${30 * s}px ${70 * s}px rgba(120,60,30,0.30)`, position: "relative", overflow: "hidden", color: "#fff", fontFamily: SANS, transform: `perspective(1400px) rotateY(${tilt}deg)`, flexShrink: 0, ...style }}>
      <div style={{ position: "absolute", right: -80 * s, top: -90 * s, width: 320 * s, height: 320 * s, borderRadius: "50%", background: "rgba(255,255,255,0.10)" }} />
      <div style={{ position: "absolute", left: 40 * s, top: 36 * s, fontSize: 26 * s, fontWeight: 800, letterSpacing: 1 }}>BANK</div>
      <div style={{ position: "absolute", left: 40 * s, top: 112 * s, width: 74 * s, height: 56 * s, borderRadius: 10 * s, background: "linear-gradient(135deg,#F7D79A,#D9AE5F)" }} />
      <div style={{ position: "absolute", left: 40 * s, top: 202 * s, fontSize: 34 * s, fontWeight: 600, letterSpacing: 4 * s, whiteSpace: "nowrap" }}>•••• •••• •••• 4821</div>
      <div style={{ position: "absolute", left: 40 * s, bottom: 30 * s, fontSize: 22 * s, fontWeight: 600, opacity: 0.9, letterSpacing: 2 * s }}>AAPKA NAAM</div>
      <div style={{ position: "absolute", right: 36 * s, bottom: 26 * s, fontSize: 28 * s, fontWeight: 900, fontStyle: "italic" }}>{label}</div>
    </div>
  );
};
/** Debit-card variant (blue-grey). */
export const DebitArt: React.FC<{ w?: number }> = ({ w = 300 }) => (
  <CardArt w={w} label="DEBIT" style={{ background: "linear-gradient(135deg,#6E7F96 0%,#4F5F76 60%,#3D4A5E 100%)", boxShadow: "0 20px 50px rgba(40,50,70,0.28)" }} />
);

/** Horizontal arrow that draws in. */
export const Arrow: React.FC<{ x: number; y: number; len: number; p: number; color?: string; dashed?: boolean; dir?: 1 | -1 }> = ({ x, y, len, p, color = K.clay, dashed, dir = 1 }) => {
  const L = len * p, x0 = dir === 1 ? x : x + len - L;
  return (
    <>
      <div style={{ position: "absolute", left: x0, top: y - 3, width: L, height: dashed ? 0 : 6, borderRadius: 3, background: dashed ? "none" : color, borderTop: dashed ? `5px dashed ${color}` : undefined }} />
      <div style={{ position: "absolute", left: dir === 1 ? x + L - 6 : x0 - 18, top: y - 14, width: 0, height: 0, borderTop: "14px solid transparent", borderBottom: "14px solid transparent", [dir === 1 ? "borderLeft" : "borderRight"]: `22px solid ${color}`, opacity: p > 0.05 ? 1 : 0 } as React.CSSProperties} />
    </>
  );
};
export const Coin: React.FC<{ x: number; y: number; size?: number; label?: string }> = ({ x, y, size = 64, label = "₹" }) => (
  <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size / 2, background: GOLD, border: `${size * 0.06}px solid #D9A62E`, display: "grid", placeItems: "center", fontSize: size * 0.5, fontWeight: 900, color: "#7A5A12", boxShadow: "0 10px 24px rgba(160,120,20,0.35)" }}>{label}</div>
);
/** Progress meter: used part in clay, rest light. */
export const Meter: React.FC<{ w: number; h?: number; used: number; color?: string; mark?: number }> = ({ w, h = 34, used, color = K.clay, mark }) => (
  <div style={{ position: "relative", width: w, height: h, borderRadius: h / 2, background: "#EFEBE1", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${Math.max(0, Math.min(1, used)) * 100}%`, background: color, borderRadius: h / 2 }} />
    {mark !== undefined ? <div style={{ position: "absolute", left: `${mark * 100}%`, top: -4, bottom: -4, width: 4, background: K.dark }} /> : null}
  </div>
);
/** Half-circle score gauge (300..900). */
export const Gauge: React.FC<{ size: number; value: number }> = ({ size, value }) => {
  const r = size / 2 - 18, cx = size / 2, cy = size / 2;
  const ang = (v: number) => Math.PI * (1 - (v - 300) / 600);
  const arc = (a0: number, a1: number) => `M ${cx + r * Math.cos(a0)} ${cy - r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy - r * Math.sin(a1)}`;
  const zones: [number, number, string][] = [[300, 550, "#D6453D"], [550, 650, "#E8913A"], [650, 750, "#E8C33A"], [750, 900, "#3E9B57"]];
  const a = ang(value);
  return (
    <svg width={size} height={size / 2 + 30}>
      {zones.map(([v0, v1, c]) => <path key={v0} d={arc(ang(v0), ang(v1))} stroke={c} strokeWidth={30} fill="none" />)}
      <line x1={cx} y1={cy} x2={cx + (r - 30) * Math.cos(a)} y2={cy - (r - 30) * Math.sin(a)} stroke={K.dark} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={14} fill={K.dark} />
      <text x={cx - r} y={cy + 30} fontSize={22} fill={K.sub} textAnchor="middle" fontFamily={SANS}>300</text>
      <text x={cx + r} y={cy + 30} fontSize={22} fill={K.sub} textAnchor="middle" fontFamily={SANS}>900</text>
    </svg>
  );
};
export const Toggle: React.FC<{ on: boolean }> = ({ on }) => (
  <div style={{ width: 76, height: 42, borderRadius: 21, background: on ? OK : "#CFCAC0", position: "relative", flexShrink: 0 }}>
    <div style={{ position: "absolute", top: 4, left: on ? 38 : 4, width: 34, height: 34, borderRadius: 17, background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }} />
  </div>
);
/** Simple phone frame. */
export const Phone: React.FC<{ x: number; y: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w = 420, h = 760, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 54, background: K.dark, padding: 14, boxSizing: "border-box", boxShadow: "0 30px 70px rgba(0,0,0,0.25)", ...style }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 42, background: K.page, overflow: "hidden", position: "relative", fontFamily: SANS }}>{children}</div>
  </div>
);
/** Numbered list row that rises in. */
export const Row: React.FC<{ f: number; a: number; n?: number | string; icon?: string; tone?: "ok" | "bad" | "clay"; title: React.ReactNode; sub?: React.ReactNode; w?: number; style?: React.CSSProperties }> = ({ f, a, n, icon, tone = "clay", title, sub, w = 820, style }) => {
  const c = { ok: OK, bad: BAD, clay: K.clay }[tone], bg = { ok: OK_BG, bad: BAD_BG, clay: "#FBEDE6" }[tone];
  return (
    <div style={{ width: w, display: "flex", alignItems: "center", gap: 24, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 22, padding: "20px 28px", boxSizing: "border-box", boxShadow: "0 12px 34px rgba(40,35,20,0.06)", ...rise(f, a, 22, 12), ...style }}>
      <div style={{ width: 66, height: 66, borderRadius: 18, background: bg, display: "grid", placeItems: "center", flexShrink: 0, color: c, fontSize: 32, fontWeight: 900 }}>
        {icon ? <Icon d={icon} size={40} color={c} /> : n}
      </div>
      <div>
        <div style={{ fontSize: 34, fontWeight: 800 }}>{title}</div>
        {sub ? <div style={{ fontSize: 25, color: K.sub, marginTop: 4 }}>{sub}</div> : null}
      </div>
    </div>
  );
};
