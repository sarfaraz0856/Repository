import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import { SamplePan } from "./cards_dl";
import TL from "./rp_timeline.json";

/* Explainer cards for the "Reprint PAN card" video (intro, what reprint means + fees, tips, outro).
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
export const rpFrames = (k: string) => Math.round(seg(k).dur * FPS);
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
const card = (on: number, extra?: React.CSSProperties): React.CSSProperties => ({
  background: "#fff", border: `3px solid rgba(242,122,18,${0.22 + on * 0.78})`,
  boxShadow: `0 14px 40px rgba(242,122,18,${0.22 * on})`, borderRadius: 22, ...extra,
});

const Frame: React.FC<{ kicker: string; title: string; children: React.ReactNode; dur: number }> = ({ kicker, title, children, dur }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 10, dur - 10, dur], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#FFF8F0", fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 22, background: O }} />
      <AbsoluteFill style={{ opacity: fade, padding: "70px 110px 70px 120px" }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: O, letterSpacing: 2 }}>{kicker}</div>
        <div style={{ fontSize: 64, fontWeight: 900, marginTop: 8, letterSpacing: -1 }}>{title}</div>
        <div style={{ marginTop: 36, flex: 1, position: "relative" }}>{children}</div>
        <div style={{ position: "absolute", right: 60, bottom: 40, fontSize: 24, fontWeight: 800, color: "#9A6A3A" }}>Service Queries</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- Intro ---------------- */
export const CardRA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = rpFrames("RA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Card kho gaya", at: beat("RA", 0, 0.6) },
    { t: "Card phat gaya", at: chunk("RA", 0, 1, 0.1) },
    { t: "Naya PAN apply mat kijiye", at: chunk("RA", 0, 2, 0.2), dark: true },
    { t: "Wahi PAN – naya card", at: chunk("RA", 0, 3, 0.3) },
    { t: "Step by Step", at: chunk("RA", 1, 1, 1.2) },
    { t: "Fees", at: beat("RA", 2, 0.5) },
    { t: "Kinke liye?", at: chunk("RA", 2, 1, 0.2) },
  ];
  const cardIn = a(beat("RA", 0, 0.3));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>PROTEAN (NSDL) OFFICIAL WEBSITE</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 128, fontWeight: 900, lineHeight: 1.02, marginTop: 28, letterSpacing: -2 }}>
        Reprint
        <br />
        PAN Card
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 44, width: 940 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "dark" in c ? INK : "#fff", color: "dark" in c ? "#fff" : INK, fontWeight: 800, fontSize: 34, padding: "12px 26px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 70, top: 230, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SamplePan scale={0.98} rotate={5} />
        <div style={{ position: "absolute", left: 10, right: -14, bottom: -150, background: "#fff", borderRadius: 20, padding: "22px 28px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", rotate: "-2deg", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 900 }}>
            <Icon.rupee size={44} color={GREEN} />
            <span>Fees <span style={{ color: GREEN }}>₹50</span></span>
          </div>
          <div style={{ fontSize: 25, fontWeight: 700, color: "#5B6676", marginTop: 6 }}>India mein card dispatch ke liye</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ---------------- What reprint means, fees, who can use it ---------------- */
export const CardRN: React.FC = () => {
  const dur = rpFrames("RN");
  const b = (i: number, o = 0) => beat("RN", i, o);
  const c = (i: number, k: number, o = 0) => chunk("RN", i, k, o);
  const Tile: React.FC<{ from: number; to: number; icon: React.ReactNode; t: string; s: string; red?: boolean }> = ({ from, to, icon, t, s, red }) => {
    const on = useOn(from, to);
    return (
      <div style={card(on, { flex: 1, display: "flex", gap: 20, alignItems: "center", padding: "22px 26px", minHeight: 166 })}>
        {icon}
        <div>
          <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.15, color: red ? RED : INK }}>{t}</div>
          <div style={{ fontSize: 26, color: "#5B6676", fontWeight: 600, marginTop: 5, lineHeight: 1.3 }}>{s}</div>
        </div>
      </div>
    );
  };
  const Fee: React.FC<{ from: number; to: number; k: string; v: string; s: string }> = ({ from, to, k, v, s }) => {
    const on = useOn(from, to);
    return (
      <div style={card(on, { flex: 1, padding: "18px 28px", display: "flex", alignItems: "center", gap: 22, minHeight: 138 })}>
        <div style={{ background: GREEN, color: "#fff", borderRadius: 16, padding: "10px 24px", fontSize: 46, fontWeight: 900 }}>{v}</div>
        <div>
          <div style={{ fontSize: 34, fontWeight: 900 }}>{k}</div>
          <div style={{ fontSize: 25, color: "#5B6676", fontWeight: 600, marginTop: 3 }}>{s}</div>
        </div>
      </div>
    );
  };
  return (
    <Frame kicker="SHURU KARNE SE PEHLE" title="Reprint ka matlab kya hai?" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", gap: 20 }}>
          <In at={b(1, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(1)} to={b(2)} icon={<Icon.card size={62} color={O} />} t="Wahi PAN, wahi detail" s="Bas naya card dobara chhap kar aata hai" /></In>
          <In at={b(2, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(2)} to={b(3)} icon={<Icon.cross size={58} color={RED} />} t="Change nahi hota" red s="Naam, date of birth, address ke liye correction form" /></In>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <In at={b(3, 0.1)} style={{ flex: 1, display: "flex" }}><Fee from={b(3)} to={b(4)} v="₹50" k="India mein" s="Inclusive of taxes" /></In>
          <In at={b(4, 0.1)} style={{ flex: 1, display: "flex" }}><Fee from={b(4)} to={b(5)} v="₹959" k="India se bahar" s="Inclusive of taxes" /></In>
        </div>
        <In at={b(5, 0.1)}>
          <div style={card(useOn(b(5), b(6)), { display: "flex", gap: 20, alignItems: "center", padding: "18px 26px", minHeight: 108 })}>
            <Icon.mailbox size={58} color={O} />
            <div style={{ fontSize: 33, fontWeight: 800, lineHeight: 1.25 }}>Card usi address par aata hai jo Income Tax Department ke record mein hai</div>
          </div>
        </In>
        <div style={{ display: "flex", gap: 20 }}>
          <In at={b(6, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(6)} to={b(7)} icon={<Icon.check size={54} color={GREEN} />} t="Kinke liye?" s="Pichla PAN application Protean se, ya Instant e-PAN (Income Tax site se)" /></In>
          <In at={b(7, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(7)} to={b(8)} icon={<Icon.warn size={58} color={RED} />} t="UTI se bana PAN?" s="Change Request wala form bhariye" /></In>
        </div>
        <In at={b(8, 0.2)}>
          <div style={{ background: GREEN, color: "#fff", borderRadius: 18, padding: "18px 30px", fontSize: 32, fontWeight: 800, display: "flex", alignItems: "center", gap: 16 }}>
            <Icon.download size={44} color="#fff" />
            <span>PAN 30 din ke andar bana ya update hua? e-PAN download free hai</span>
            <span style={{ opacity: useOn(c(8, 2), dur), background: "rgba(0,0,0,.2)", borderRadius: 10, padding: "4px 14px", fontWeight: 900 }}>₹0</span>
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- Tips ---------------- */
export const CardRT: React.FC = () => {
  const dur = rpFrames("RT");
  const b = (i: number, o = 0) => beat("RT", i, o);
  const Row: React.FC<{ from: number; to: number; icon: React.ReactNode; q: string; children: React.ReactNode }> = ({ from, to, icon, q, children }) => {
    const on = useOn(from, to);
    return (
      <div style={card(on, { display: "flex", gap: 24, alignItems: "center", padding: "22px 32px", minHeight: 176 })}>
        {icon}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 39, fontWeight: 900, lineHeight: 1.2 }}>{q}</div>
          <div style={{ fontSize: 29, color: "#5B6676", marginTop: 6, fontWeight: 600, lineHeight: 1.35 }}>{children}</div>
        </div>
      </div>
    );
  };
  return (
    <Frame kicker="DHYAN RAKHIYE" title="Kaam ki baatein" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: -10 }}>
        <In at={b(1, 0.1)}>
          <Row from={b(1)} to={b(2)} icon={<Icon.edit size={64} color={RED} />} q="Is link mein detail update nahi hoti">
            Ye option bas card dobara chhapwane ke liye hai
          </Row>
        </In>
        <In at={b(2, 0.1)}>
          <Row from={b(2)} to={b(3)} icon={<Icon.doc size={64} color={O} />} q="Naam ya address theek karwana hai?">
            Correction wala form bhariye – uska video bhi channel par hai
          </Row>
        </In>
        <In at={b(3, 0.1)}>
          <Row from={b(3)} to={b(4)} icon={<Icon.search size={64} color={O} />} q="Status kaise check karein?">
            Acknowledgement Number se card track kijiye – uska video bhi channel par hai
          </Row>
        </In>
        <In at={b(4, 0.1)}>
          <Row from={b(4)} to={dur} icon={<Icon.phone size={64} color={O} />} q="Koi problem aaye?">
            Protean ki helpline par call kijiye – number description mein diya hai
          </Row>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- Outro ---------------- */
export const CardRI: React.FC = () => {
  const f = useCurrentFrame();
  const b = (i: number, o = 0) => beat("RI", i, o);
  const pop = (at: number) => interpolate(f, [at, at + 8, at + 16], [0.6, 1.1, 1], clamp);
  const steps = ["PAN services page → Reprint", "Reprint form", "PAN + Aadhaar + DOB", "Consent + Captcha", "OTP verify", "₹50 → Acknowledgement No."];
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
        <div style={{ fontSize: 36, fontWeight: 800 }}>Correction, status check aur e-PAN download ke video – link description mein ↓</div>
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
