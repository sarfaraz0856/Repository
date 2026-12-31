// 30 s sample: "Credit card kaise kaam karta hai" — six explainer beats on the measured narration.
import React from "react";
import { AbsoluteFill, Composition, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { FPS, LINES, SUBS, TOTAL } from "./timing";
import { K, SANS, SERIF, p01 } from "../real/ui";

const OK = "#1E7B3A", OK_BG = "#E6F4EA", BAD = "#B3261E", BAD_BG = "#FDE8E6";
const rise = (f: number, at: number, dist = 28, len = 14): React.CSSProperties => {
  const p = p01(f, at, len);
  return { opacity: p, transform: `translateY(${(1 - p) * dist}px)` };
};
const pop = (f: number, at: number, len = 12): React.CSSProperties => {
  const p = p01(f, at, len);
  return { opacity: p, transform: `scale(${0.85 + 0.15 * p})` };
};
/** Beat i is on screen from just before its line starts until just before the next line starts. */
const beat = (f: number, i: number) => {
  const a = (LINES[i]?.from ?? 0) - 8, b = i + 1 < LINES.length ? LINES[i + 1].from - 8 : TOTAL + 30;
  return { on: f >= a && f < b + 8, lf: f - (LINES[i]?.from ?? 0), o: Math.min(p01(f, a, 8), 1 - p01(f, b, 8)) };
};

const ICON = {
  bank: "M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18",
  user: "M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM4 21c1-4 4.5-6 8-6s7 2 8 6",
  shop: "M4 9h16l-1-5H5zM5 9v11h14V9M9 20v-6h6v6",
  doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  check: "M5 12l5 5 9-10",
  alert: "M12 4l9 16H3zM12 10v4M12 17h.01",
};
const Icon: React.FC<{ d: string; size?: number; color?: string; w?: number }> = ({ d, size = 56, color = K.clay, w = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const Box: React.FC<{ x: number; y: number; w: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 26, boxShadow: "0 20px 54px rgba(40,35,20,0.09)", boxSizing: "border-box", ...style }}>{children}</div>
);
const Tag: React.FC<{ tone?: "ok" | "bad" | "clay" | "plain"; children: React.ReactNode; style?: React.CSSProperties }> = ({ tone = "plain", children, style }) => {
  const bg = { ok: OK_BG, bad: BAD_BG, clay: K.clay, plain: "#F3F1EA" }[tone], fg = { ok: OK, bad: BAD, clay: "#fff", plain: K.text }[tone];
  return <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: bg, color: fg, borderRadius: 999, padding: "10px 22px", fontSize: 26, fontWeight: 700, ...style }}>{children}</div>;
};
const Rs = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/** The card itself: clay gradient, chip, number, name. */
const CardArt: React.FC<{ w?: number; tilt?: number; style?: React.CSSProperties }> = ({ w = 520, tilt = 0, style }) => {
  const h = w * 0.63, s = w / 520;
  return (
    <div style={{ width: w, height: h, borderRadius: 30 * s, background: "linear-gradient(135deg, #E08A6A 0%, #D97757 45%, #B5543A 100%)", boxShadow: "0 30px 70px rgba(120,60,30,0.32)", position: "relative", overflow: "hidden", color: "#fff", fontFamily: SANS, transform: `perspective(1400px) rotateY(${tilt}deg)`, ...style }}>
      <div style={{ position: "absolute", right: -80 * s, top: -90 * s, width: 320 * s, height: 320 * s, borderRadius: "50%", background: "rgba(255,255,255,0.10)" }} />
      <div style={{ position: "absolute", left: 40 * s, top: 36 * s, fontSize: 26 * s, fontWeight: 800, letterSpacing: 1 }}>BANK</div>
      <div style={{ position: "absolute", left: 40 * s, top: 112 * s, width: 74 * s, height: 56 * s, borderRadius: 10 * s, background: "linear-gradient(135deg,#F7D79A,#D9AE5F)" }} />
      <div style={{ position: "absolute", left: 40 * s, top: 202 * s, fontSize: 34 * s, fontWeight: 600, letterSpacing: 4 * s }}>•••• •••• •••• 4821</div>
      <div style={{ position: "absolute", left: 40 * s, bottom: 30 * s, fontSize: 22 * s, fontWeight: 600, opacity: 0.9, letterSpacing: 2 * s }}>AAPKA NAAM</div>
      <div style={{ position: "absolute", right: 36 * s, bottom: 26 * s, fontSize: 28 * s, fontWeight: 900, fontStyle: "italic" }}>CREDIT</div>
    </div>
  );
};

const Header: React.FC<{ f: number }> = ({ f }) => {
  const o = p01(f, LINES[1].from - 14, 14);
  return (
    <div style={{ position: "absolute", left: 90, top: 64, opacity: o, display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 14, height: 14, borderRadius: 7, background: K.clay }} />
      <div style={{ fontSize: 28, fontWeight: 700, color: K.sub }}>Credit Card Kaise Kaam Karta Hai?</div>
    </div>
  );
};

/** 1: a card is a small loan from the bank. */
const B1: React.FC<{ f: number }> = ({ f }) => {
  const { on, lf, o } = beat(f, 0);
  if (!on) return null;
  const arrow = p01(lf, 30, 22);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", ...rise(lf, -6) }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 4, color: K.clay }}>SAMJHIYE 30 SECOND MEIN</div>
        <div style={{ fontFamily: SERIF, fontSize: 84, marginTop: 8, letterSpacing: -1 }}>Credit Card Kaise Kaam Karta Hai?</div>
      </div>
      <Box x={300} y={430} w={340} h={340} style={{ display: "grid", placeItems: "center", ...pop(lf, 6) }}>
        <div style={{ textAlign: "center" }}>
          <Icon d={ICON.bank} size={120} />
          <div style={{ fontSize: 40, fontWeight: 800, marginTop: 14 }}>Bank</div>
        </div>
      </Box>
      <div style={{ position: "absolute", left: 680, top: 572, width: 300 * arrow, height: 6, borderRadius: 3, background: K.clay }} />
      <div style={{ position: "absolute", left: 680 + 300 * arrow - 4, top: 560, width: 0, height: 0, borderTop: "15px solid transparent", borderBottom: "15px solid transparent", borderLeft: `24px solid ${K.clay}`, opacity: arrow }} />
      <div style={{ position: "absolute", left: 700, top: 500, opacity: p01(lf, 40, 12) }}><Tag tone="clay">Udhaar</Tag></div>
      <div style={{ position: "absolute", left: 1030, top: 436, ...pop(lf, 18, 16) }}><CardArt w={560} tilt={(1 - p01(lf, 18, 30)) * -28} /></div>
      <div style={{ position: "absolute", left: 1030, top: 820, width: 560, textAlign: "center", ...rise(lf, 62) }}>
        <Tag tone="plain" style={{ fontSize: 30 }}>Bank ka chhota sa udhaar</Tag>
      </div>
    </div>
  );
};

/** 2: on a purchase, the bank pays the shop — not your account. */
const Node: React.FC<{ x: number; icon: string; label: string; at: number; lf: number; children?: React.ReactNode }> = ({ x, icon, label, at, lf, children }) => (
  <Box x={x} y={240} w={380} h={340} style={{ display: "grid", placeItems: "center", ...pop(lf, at) }}>
    <div style={{ textAlign: "center" }}>
      <Icon d={icon} size={104} />
      <div style={{ fontSize: 38, fontWeight: 800, marginTop: 10 }}>{label}</div>
      {children}
    </div>
  </Box>
);
const B2: React.FC<{ f: number }> = ({ f }) => {
  const { on, lf, o } = beat(f, 1);
  if (!on) return null;
  const d = LINES[1].dur;
  const swipe = p01(lf, 14, 18), coinAt = Math.round(d * 0.45), coin = p01(lf, coinAt, 34), coinOn = lf >= coinAt;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <Node x={150} icon={ICON.user} label="Aap" at={0} lf={lf}><div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}><CardArt w={160} /></div></Node>
      <Node x={770} icon={ICON.bank} label="Bank" at={6} lf={lf} />
      <Node x={1390} icon={ICON.shop} label="Dukaandaar" at={12} lf={lf} />
      {/* swipe: you -> bank */}
      <div style={{ position: "absolute", left: 545, top: 396, width: 210 * swipe, borderTop: `5px dashed ${K.clay}` }} />
      <div style={{ position: "absolute", left: 560, top: 336, opacity: swipe }}><Tag tone="plain">Card swipe</Tag></div>
      {/* money: bank -> shop */}
      <div style={{ position: "absolute", left: 1165, top: 396, width: 210 * coin, height: 6, borderRadius: 3, background: OK }} />
      {coinOn ? (
        <div style={{ position: "absolute", left: 1150 + 200 * coin, top: 366, width: 64, height: 64, borderRadius: 32, background: "#F2C14E", border: "4px solid #D9A62E", display: "grid", placeItems: "center", fontSize: 34, fontWeight: 900, color: "#7A5A12", boxShadow: "0 10px 24px rgba(160,120,20,0.35)" }}>₹</div>
      ) : null}
      <div style={{ position: "absolute", left: 1180, top: 300, opacity: p01(lf, coinAt + 10, 12) }}><Tag tone="ok">Bank paise deta hai</Tag></div>
      {/* your account stays untouched */}
      <Box x={150} y={640} w={620} h={200} style={{ padding: "32px 40px", ...rise(lf, Math.round(d * 0.22)) }}>
        <div style={{ fontSize: 26, color: K.sub, fontWeight: 600 }}>Aapka bank account</div>
        <div style={{ fontSize: 60, fontWeight: 800, marginTop: 8 }}>{Rs(25000)}</div>
      </Box>
      <div style={{ position: "absolute", left: 820, top: 700, ...pop(lf, Math.round(d * 0.3)) }}>
        <Tag tone="bad" style={{ fontSize: 30, padding: "14px 28px" }}>✕ Account se paisa nahi kata</Tag>
      </div>
    </div>
  );
};

/** 3..5: the monthly statement, then the two ways to pay it. */
const ITEMS: [string, number][] = [["Shopping", 4500], ["Groceries", 3200], ["Petrol", 4300]];
const Statement: React.FC<{ lf: number; x: number; scale: number; hl?: "full" | "min" }> = ({ lf, x, scale, hl }) => (
  <Box x={x} y={190} w={620} style={{ padding: "36px 44px", transform: `scale(${scale})`, transformOrigin: "top left" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Icon d={ICON.doc} size={54} />
      <div>
        <div style={{ fontSize: 40, fontWeight: 800 }}>Statement</div>
        <div style={{ fontSize: 22, color: K.sub }}>Is mahine ka bill</div>
      </div>
    </div>
    <div style={{ height: 1.5, background: K.border, margin: "24px 0 12px" }} />
    {ITEMS.map(([n, v], i) => (
      <div key={n} style={{ display: "flex", justifyContent: "space-between", fontSize: 30, padding: "10px 0", ...rise(lf, 14 + i * 10, 14, 10) }}>
        <span style={{ color: K.sub }}>{n}</span><span style={{ fontWeight: 600 }}>{Rs(v)}</span>
      </div>
    ))}
    <div style={{ height: 1.5, background: K.border, margin: "12px 0" }} />
    {([["Total due", 12000, "full"], ["Minimum due", 600, "min"]] as const).map(([n, v, k], i) => (
      <div key={n} style={{ display: "flex", justifyContent: "space-between", fontSize: 34, fontWeight: 800, padding: "10px 14px", margin: "0 -14px", borderRadius: 12,
        background: hl === k ? (k === "full" ? OK_BG : BAD_BG) : "transparent", color: hl === k ? (k === "full" ? OK : BAD) : K.text, ...rise(lf, 48 + i * 12, 14, 10) }}>
        <span>{n}</span><span>{Rs(v)}</span>
      </div>
    ))}
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, padding: "12px 0 0", color: K.clayDark, fontWeight: 700, ...rise(lf, 72, 14, 10) }}>
      <span>Due date</span><span>15 tarikh</span>
    </div>
  </Box>
);
const B3to5: React.FC<{ f: number }> = ({ f }) => {
  const b3 = beat(f, 2), b4 = beat(f, 3), b5 = beat(f, 4);
  if (!b3.on && !b4.on && !b5.on) return null;
  const o = Math.min(p01(f, LINES[2].from - 8, 8), 1 - p01(f, LINES[5].from - 8, 8));
  const lf3 = f - LINES[2].from, lf4 = f - LINES[3].from, lf5 = f - LINES[4].from;
  const side = p01(lf4, -4, 18);                                   // statement slides left for the options
  const x = 650 - side * 500, hl = lf5 >= 0 ? "min" : lf4 >= 0 ? "full" : undefined;
  const interest = 11400 * 0.035 * p01(lf5, 70, 40);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <div style={{ position: "absolute", inset: 0, ...rise(lf3, -6, 40, 16) }}><Statement lf={lf3} x={x} scale={1} hl={hl} /></div>
      {/* option A: full payment */}
      {lf4 >= -4 ? (
        <Box x={850} y={200} w={920} h={290} style={{ padding: "34px 44px", border: `2.5px solid ${lf5 >= 0 ? K.border : OK}`, opacity: lf5 >= 0 ? 0.55 : 1, ...rise(lf4, 8) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 58, height: 58, borderRadius: 29, background: OK, display: "grid", placeItems: "center" }}><Icon d={ICON.check} size={38} color="#fff" w={3} /></div>
            <div style={{ fontSize: 40, fontWeight: 800 }}>Due date tak poora bill bhara</div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 34, ...rise(lf4, 40) }}>
            <span style={{ fontSize: 34, color: K.sub, fontWeight: 600 }}>Byaaj</span>
            <span style={{ fontSize: 88, fontWeight: 900, color: OK }}>₹0</span>
          </div>
        </Box>
      ) : null}
      {/* option B: minimum only */}
      {lf5 >= -4 ? (
        <Box x={850} y={530} w={920} h={330} style={{ padding: "34px 44px", border: `2.5px solid ${BAD}`, ...rise(lf5, 6) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 58, height: 58, borderRadius: 29, background: BAD, display: "grid", placeItems: "center" }}><Icon d={ICON.alert} size={36} color="#fff" w={2.6} /></div>
            <div style={{ fontSize: 40, fontWeight: 800 }}>Sirf minimum {Rs(600)} bhara</div>
          </div>
          <div style={{ fontSize: 32, marginTop: 26, ...rise(lf5, 30) }}>
            Baaki <b>{Rs(11400)}</b> par <span style={{ color: BAD, fontWeight: 800 }}>3–4% har mahina</span> byaaj
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 18, ...rise(lf5, 62) }}>
            <span style={{ fontSize: 30, color: K.sub, fontWeight: 600 }}>Lagbhag</span>
            <span style={{ fontSize: 64, fontWeight: 900, color: BAD }}>+{Rs(interest)}</span>
            <span style={{ fontSize: 30, color: K.sub, fontWeight: 600 }}>har mahina</span>
          </div>
          <div style={{ position: "absolute", right: 34, bottom: 22, fontSize: 20, color: K.faint, opacity: p01(lf5, 80, 12) }}>Rate har bank mein alag ho sakta hai</div>
        </Box>
      ) : null}
    </div>
  );
};

/** 6: the rule of thumb. */
const B6: React.FC<{ f: number }> = ({ f }) => {
  const { on, lf, o } = beat(f, 5);
  if (!on) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", ...pop(lf, 0, 14) }}><CardArt w={360} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", ...rise(lf, 8) }}>
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 4, color: K.clay }}>YAAD RAKHIYE</div>
        <div style={{ fontFamily: SERIF, fontSize: 70, marginTop: 10, lineHeight: 1.15 }}>Utna hi kharch karein,<br />jitna time par chuka sakein</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 740, display: "flex", justifyContent: "center", gap: 18 }}>
        {["Poora bill bharein", "Due date yaad rakhein", "Minimum se bachein"].map((t, i) => (
          <div key={t} style={rise(lf, 26 + i * 8)}><Tag tone={i === 2 ? "bad" : "ok"}>{i === 2 ? "✕" : "✓"} {t}</Tag></div>
        ))}
      </div>
    </div>
  );
};

const Caption: React.FC<{ f: number }> = ({ f }) => {
  const s = SUBS.find((c) => f >= c.from && f < c.to + 4);
  if (!s) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 52, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(31,30,27,0.9)", color: "#fff", fontSize: 36, fontWeight: 600, padding: "14px 30px", borderRadius: 16, maxWidth: 1500, textAlign: "center", lineHeight: 1.3 }}>{s.text}</div>
    </div>
  );
};

export const CreditCardVideo: React.FC<{ audio?: string }> = ({ audio = "audio/cc_mix.wav" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: K.page, fontFamily: SANS, color: K.text, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(60,50,30,0.07) 1.5px, transparent 1.5px)", backgroundSize: "36px 36px" }} />
      <Header f={f} />
      <B1 f={f} />
      <B2 f={f} />
      <B3to5 f={f} />
      <B6 f={f} />
      <Caption f={f} />
      <div style={{ position: "absolute", inset: 0, background: K.page, opacity: 1 - p01(f, 0, 8) + p01(f, TOTAL - 14, 14), pointerEvents: "none" }} />
      {audio ? <Audio src={staticFile(audio)} /> : null}
    </AbsoluteFill>
  );
};

export const CreditCardComposition: React.FC = () => (
  <Composition id="CreditCard30" component={CreditCardVideo} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{ audio: "audio/cc_mix.wav" }} />
);
