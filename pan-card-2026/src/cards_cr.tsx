import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import { SamplePan } from "./cards_dl";
import TL from "./cr_timeline.json";

/* Explainer cards for the "PAN card correction" video (intro, what you need, two tips, outro).
   The PAN card is the SAMPLE illustration from cards_dl; names shown are fictional. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#F27A12";
const INK = "#16202E";
const GREEN = "#0B7A3E";
const RED = "#C62828";
const FPS = 30;

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const crFrames = (k: string) => Math.round(seg(k).dur * FPS);
const beat = (k: string, i: number, off = 0) => Math.round((seg(k).lines[i].start + off) * FPS);
/* start of comma-chunk c of line i (falls back to the line start) */
const chunk = (k: string, i: number, c: number, off = 0) => Math.round((seg(k).lines[i].start + ((seg(k).lines[i].cs || [])[c] || 0) + off) * FPS);

const In: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
  return <div style={{ opacity: p, translate: `0px ${(1 - p) * 22}px`, ...style }}>{children}</div>;
};
const useOn = (a: number, z: number) => {
  const f = useCurrentFrame();
  return interpolate(f, [a, a + 8, z - 8, z], [0, 1, 1, 0], clamp);
};

const Frame: React.FC<{ kicker: string; title: string; children: React.ReactNode; dur: number }> = ({ kicker, title, children, dur }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 10, dur - 10, dur], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#FFF8F0", fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 22, background: O }} />
      <AbsoluteFill style={{ opacity: fade, padding: "70px 110px 70px 120px" }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: O, letterSpacing: 2 }}>{kicker}</div>
        <div style={{ fontSize: 64, fontWeight: 900, marginTop: 8, letterSpacing: -1 }}>{title}</div>
        <div style={{ marginTop: 40, flex: 1, position: "relative" }}>{children}</div>
        <div style={{ position: "absolute", right: 60, bottom: 40, fontSize: 24, fontWeight: 800, color: "#9A6A3A" }}>Service Queries</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Tip: React.FC<{ on: number; icon: React.ReactNode; q: string; children: React.ReactNode }> = ({ on, icon, q, children }) => (
  <div style={{ display: "flex", gap: 26, alignItems: "center", background: "#fff", border: `3px solid ${on > 0 ? `rgba(242,122,18,${0.3 + on * 0.7})` : "#F0E2D2"}`, boxShadow: on > 0 ? `0 14px 40px rgba(242,122,18,${0.22 * on})` : "0 6px 18px rgba(0,0,0,0.05)", borderRadius: 22, padding: "30px 34px" }}>
    {icon}
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 42, fontWeight: 900 }}>{q}</div>
      <div style={{ fontSize: 30, color: "#5B6676", marginTop: 6, fontWeight: 600, lineHeight: 1.35 }}>{children}</div>
    </div>
  </div>
);

/* ---------------- Intro ---------------- */
export const CardKA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = crFrames("KA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Naam ki Spelling", at: beat("KA", 0, 0.9) },
    { t: "Date of Birth", at: chunk("KA", 0, 1, 0.2) },
    { t: "Online – Ghar Baithe", at: chunk("KA", 0, 2, 1.2) },
    { t: "Step by Step", at: chunk("KA", 1, 1, 1.4) },
    { t: "Documents", at: beat("KA", 2, 0.5) },
    { t: "Fees", at: chunk("KA", 2, 1, 0.2) },
  ];
  const cardIn = a(beat("KA", 0, 0.3));
  const fixAt = chunk("KA", 0, 2, 0.6);
  const fixed = f >= fixAt;
  const pop = interpolate(f, [fixAt, fixAt + 8, fixAt + 16], [0.7, 1.08, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>PROTEAN (NSDL) OFFICIAL WEBSITE</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 128, fontWeight: 900, lineHeight: 1.02, marginTop: 28, letterSpacing: -2 }}>
        PAN Card
        <br />
        Correction
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 44, width: 940 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "#fff", color: INK, fontWeight: 800, fontSize: 34, padding: "12px 26px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 70, top: 200, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SamplePan scale={0.98} rotate={5} />
        {/* wrong spelling -> corrected spelling, under the card */}
        <div style={{ position: "absolute", left: 0, right: -14, bottom: -176, background: "#fff", borderRadius: 20, padding: "20px 26px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", rotate: "-2deg", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 800, opacity: fixed ? 0.45 : 1 }}>
            <Icon.cross size={38} color={RED} />
            <span style={{ textDecoration: fixed ? "line-through" : "none" }}>
              AMIT <span style={{ color: RED }}>KUMR</span> VERMA
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 900, marginTop: 10, opacity: fixed ? 1 : 0, scale: `${pop}`, transformOrigin: "left center" }}>
            <Icon.check size={38} color={GREEN} />
            <span>
              AMIT <span style={{ color: GREEN }}>KUMAR</span> VERMA
            </span>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ---------------- What you need ---------------- */
export const CardKN: React.FC = () => {
  const dur = crFrames("KN");
  const b = (i: number, o = 0) => beat("KN", i, o);
  const Item: React.FC<{ n: number; from: number; to: number; icon: React.ReactNode; t: string; s: string }> = ({ n, from, to, icon, t, s }) => {
    const on = useOn(from, to);
    return (
      <div style={{ flex: 1, display: "flex", gap: 22, alignItems: "center", background: "#fff", border: `3px solid rgba(242,122,18,${0.22 + on * 0.78})`, boxShadow: `0 14px 40px rgba(242,122,18,${0.22 * on})`, borderRadius: 22, padding: "26px 30px", minHeight: 150 }}>
        <div style={{ width: 62, height: 62, borderRadius: 31, background: O, color: "#fff", fontSize: 36, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
        {icon}
        <div>
          <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.15 }}>{t}</div>
          <div style={{ fontSize: 27, color: "#5B6676", fontWeight: 600, marginTop: 4 }}>{s}</div>
        </div>
      </div>
    );
  };
  return (
    <Frame kicker="SHURU KARNE SE PEHLE" title="Correction ke liye kya kya chahiye?" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", gap: 24 }}>
          <In at={b(1, 0.1)} style={{ flex: 1, display: "flex" }}><Item n={1} from={b(1)} to={b(2)} icon={<Icon.card size={64} color={O} />} t="PAN Number" s="aur PAN card ki copy" /></In>
          <In at={b(2, 0.1)} style={{ flex: 1, display: "flex" }}><Item n={2} from={b(2)} to={b(3)} icon={<Icon.id size={64} color={O} />} t="Aadhaar Number" s="Is form mein compulsory" /></In>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          <In at={b(3, 0.1)} style={{ flex: 1, display: "flex" }}><Item n={3} from={b(3)} to={b(4)} icon={<Icon.doc size={64} color={O} />} t="Sahi detail wala document" s="Sahi naam / sahi date of birth" /></In>
          <In at={b(4, 0.1)} style={{ flex: 1, display: "flex" }}><Item n={4} from={b(4)} to={b(5)} icon={<Icon.mail size={64} color={O} />} t="Email ID + Mobile" s="Token number email par aata hai" /></In>
        </div>
        <In at={b(5, 0.3)}>
          <div style={{ background: GREEN, color: "#fff", borderRadius: 18, padding: "24px 32px", fontSize: 35, fontWeight: 800, display: "flex", alignItems: "center", gap: 18 }}>
            <Icon.check size={48} color="#fff" /> PAN number wahi rehta hai – bas naya card sahi detail ke saath aata hai
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- Two tips: reprint, status ---------------- */
export const CardKT: React.FC = () => {
  const dur = crFrames("KT");
  const b = (i: number, o = 0) => beat("KT", i, o);
  const on1 = useOn(b(1), b(2));
  const on2 = useOn(b(2), dur);
  return (
    <Frame kicker="DHYAN RAKHIYE" title="2 kaam ki baatein" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <In at={b(1, 0.1)}>
          <Tip on={on1} icon={<Icon.refresh size={74} color={O} />} q="Koi change nahi, bas card dobara chahiye?">
            <In at={chunk("KT", 1, 1, 1.3)}>
              <span style={{ color: INK, fontWeight: 800 }}>"Reprint PAN Card"</span> wala option use kijiye
            </In>
            <In at={chunk("KT", 1, 2, 0.1)} style={{ marginTop: 12 }}>
              <span style={{ background: GREEN, color: "#fff", borderRadius: 12, padding: "8px 20px", fontWeight: 800, fontSize: 34 }}>Reprint fees: ₹50</span>
              <span style={{ marginLeft: 14, fontSize: 26 }}>(India ke address par)</span>
            </In>
          </Tip>
        </In>
        <In at={b(2, 0.1)}>
          <Tip on={on2} icon={<Icon.search size={74} color={O} />} q="Status kaise check karein?">
            <In at={chunk("KT", 2, 0, 1.5)}>Apply karne ke 3 din baad</In>
            <In at={chunk("KT", 2, 1, 0.0)} style={{ marginTop: 12 }}>
              <span style={{ background: INK, color: "#fff", borderRadius: 12, padding: "8px 20px", fontWeight: 800, fontSize: 32 }}>15 digit Acknowledgement Number se track karein</span>
            </In>
          </Tip>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- Outro ---------------- */
export const CardKI: React.FC = () => {
  const f = useCurrentFrame();
  const b = (i: number, o = 0) => beat("KI", i, o);
  const pop = (at: number) => interpolate(f, [at, at + 8, at + 16], [0.6, 1.1, 1], clamp);
  const steps = ["Change/Correction → Apply", "Changes or Correction option", "Token Number", "Tick box + sahi detail", "Documents + Fees", "e-Sign → Acknowledgement No."];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", padding: "80px 120px", opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>
      <div style={{ fontSize: 70, fontWeight: 900 }}>Quick Recap</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 28 }}>
        {steps.map((s, i) => (
          <In key={s} at={b(0, 0.2) + i * 5}>
            <div style={{ background: "#fff", color: INK, borderRadius: 14, padding: "14px 26px", fontSize: 38, fontWeight: 800 }}>
              <span style={{ color: O, marginRight: 10 }}>{i + 1}</span>
              {s}
            </div>
          </In>
        ))}
      </div>
      <In at={b(1, 0.1)} style={{ marginTop: 36 }}>
        <div style={{ fontSize: 36, fontWeight: 800 }}>Status check aur e-PAN download ke video – link description mein ↓</div>
      </In>
      <div style={{ display: "flex", gap: 26, marginTop: 44 }}>
        {[
          { at: b(2, 0.2), i: <Icon.thumb size={56} color="#fff" />, t: "LIKE", c: "#1D4ED8" },
          { at: b(2, 0.9), i: <Icon.share size={56} color="#fff" />, t: "SHARE", c: "#0E7490" },
          { at: b(2, 1.8), i: <Icon.bell size={56} color="#fff" />, t: "SUBSCRIBE", c: "#DC2626" },
        ].map((x) => (
          <div key={x.t} style={{ opacity: f >= x.at ? 1 : 0, scale: `${pop(x.at)}`, display: "flex", alignItems: "center", gap: 16, background: x.c, borderRadius: 18, padding: "20px 34px", fontSize: 40, fontWeight: 900 }}>
            {x.i}
            {x.t}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 60, fontSize: 36, fontWeight: 900 }}>Service Queries</div>
    </AbsoluteFill>
  );
};
