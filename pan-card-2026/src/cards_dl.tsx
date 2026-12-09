import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import TL from "./dl_timeline.json";

/* Explainer cards for the "e-PAN download" video (intro, what you need, PDF password, tips, outro).
   The PAN card drawn here is an illustration marked SAMPLE (fictional name, sample number, no emblem, no real photo). */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#F27A12";
const INK = "#16202E";
const GREEN = "#0B7A3E";
const FPS = 30;
const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const dlFrames = (k: string) => Math.round(seg(k).dur * FPS);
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

/* ---------------- Sample PAN card (illustration) ---------------- */
const QR: React.FC = () => {
  const cells: boolean[] = [];
  let s = 7;
  for (let i = 0; i < 121; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    cells.push((s >> 8) % 5 < 2);
  }
  return (
    <div style={{ width: 112, height: 112, background: "#fff", padding: 7, display: "grid", gridTemplateColumns: "repeat(11,1fr)", borderRadius: 6 }}>
      {cells.map((on, i) => (
        <div key={i} style={{ background: on ? "#1b2a4a" : "transparent" }} />
      ))}
    </div>
  );
};
export const SamplePan: React.FC<{ scale?: number; rotate?: number }> = ({ scale = 1, rotate = 0 }) => (
  <div style={{ width: 640, height: 404, scale: `${scale}`, rotate: `${rotate}deg`, borderRadius: 26, overflow: "hidden", position: "relative", color: "#12233f", fontFamily: FONT, background: "linear-gradient(120deg,#cfe6ff 0%,#e9f4ff 30%,#d8f0e4 62%,#f6e3ee 100%)", boxShadow: "0 30px 70px rgba(0,0,0,.35), 0 0 0 4px rgba(255,255,255,.9)" }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(115deg,rgba(40,90,170,.07) 0 3px,transparent 3px 12px)" }} />
    <div style={{ position: "absolute", left: 26, right: 26, top: 18, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 19, letterSpacing: 0.4 }}>
      <div>INCOME TAX DEPARTMENT</div>
      <div>GOVT. OF INDIA</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontWeight: 600, fontSize: 17 }}>Permanent Account Number Card</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 104, textAlign: "center", fontWeight: 900, fontSize: 50, letterSpacing: 5, color: "#0b1b3a" }}>ABCDE1234F</div>
    <div style={{ position: "absolute", left: 28, top: 196, width: 118, height: 142, border: "3px solid #fff", borderRadius: 6, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,.25)" }}>
      <svg viewBox="0 0 60 72" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect width="60" height="72" fill="#c9d3e3" />
        <circle cx="30" cy="26" r="13" fill="#8795ad" />
        <path d="M6 72c0-17 11-26 24-26s24 9 24 26z" fill="#8795ad" />
      </svg>
    </div>
    {[
      ["Name", "AMIT KUMAR VERMA", 198],
      ["Father's Name", "RAJESH KUMAR VERMA", 258],
      ["Date of Birth", "12/04/1996", 318],
    ].map(([l, v, top]) => (
      <div key={l as string} style={{ position: "absolute", left: 166, top: top as number, fontWeight: 800, fontSize: 21, lineHeight: 1.25, whiteSpace: "nowrap" }}>
        <div style={{ fontWeight: 500, fontSize: 13, opacity: 0.75 }}>{l}</div>
        {v}
      </div>
    ))}
    <div style={{ position: "absolute", right: 26, top: 210 }}>
      <QR />
    </div>
    <div style={{ position: "absolute", left: 60, right: 0, top: 226, textAlign: "center", fontWeight: 900, fontSize: 88, letterSpacing: 10, color: "rgba(214,30,46,.13)", rotate: "-14deg", WebkitTextStroke: "2px rgba(214,30,46,.38)" }}>SAMPLE</div>
  </div>
);

/* ---------------- Intro ---------------- */
export const CardDA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = dlFrames("DA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "PDF Download", at: beat("DA", 1, 0.3) },
    { t: "Step by Step", at: beat("DA", 1, 2.6) },
    { t: "PDF Password", at: beat("DA", 2, 0.3) },
    { t: "OTP na aaye to?", at: beat("DA", 2, 2.2) },
  ];
  const cardIn = a(chunk("DA", 0, 1, 0.4));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>PROTEAN (NSDL) OFFICIAL WEBSITE</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 128, fontWeight: 900, lineHeight: 1.02, marginTop: 28, letterSpacing: -2 }}>
        e-PAN Card
        <br />
        Download
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 44, width: 980 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "#fff", color: INK, fontWeight: 800, fontSize: 34, padding: "12px 26px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 70, top: 250, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SamplePan scale={0.98} rotate={5} />
        <div style={{ position: "absolute", right: -6, bottom: -40, background: "#E53935", color: "#fff", fontWeight: 900, fontSize: 40, padding: "12px 24px", borderRadius: 14, rotate: "-4deg", boxShadow: "0 12px 30px rgba(0,0,0,.35)", display: "flex", alignItems: "center", gap: 14 }}>
          <Icon.download size={46} color="#fff" /> PDF
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ---------------- What you need ---------------- */
const Row: React.FC<{ n: number; t: string; s: string; on?: number; icon: React.ReactNode }> = ({ n, t, s, on = 0, icon }) => (
  <div style={{ display: "flex", gap: 26, alignItems: "center", background: "#fff", border: `3px solid ${on > 0 ? `rgba(242,122,18,${0.3 + on * 0.7})` : "#F0E2D2"}`, boxShadow: on > 0 ? `0 14px 40px rgba(242,122,18,${0.22 * on})` : "0 6px 18px rgba(0,0,0,0.05)", borderRadius: 22, padding: "34px 36px" }}>
    <div style={{ width: 72, height: 72, borderRadius: 36, background: O, color: "#fff", fontSize: 38, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 44, fontWeight: 900 }}>{t}</div>
      <div style={{ fontSize: 30, color: "#5B6676", marginTop: 4, fontWeight: 600 }}>{s}</div>
    </div>
    {icon}
  </div>
);
export const CardDN: React.FC = () => {
  const dur = dlFrames("DN");
  const b = (i: number, o = 0) => beat("DN", i, o);
  const on1 = useOn(b(1), b(2));
  const on2 = useOn(b(2), b(3));
  const on3 = useOn(b(3), b(4));
  return (
    <Frame kicker="SHURU KARNE SE PEHLE" title="e-PAN download ke liye kya chahiye?" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        <In at={b(1, 0.1)}><Row n={1} t="PAN Number" s="ya 15 digit ka Acknowledgement Number" on={on1} icon={<Icon.card size={64} color={O} />} /></In>
        <In at={b(2, 0.1)}><Row n={2} t="Aadhaar Number + Date of Birth" s="Birth ka month aur year bharna hota hai" on={on2} icon={<Icon.cake size={64} color={O} />} /></In>
        <In at={b(3, 0.1)}><Row n={3} t="Registered Mobile Number / Email ID" s="Jo PAN apply karte time diya tha – OTP isi par aata hai" on={on3} icon={<Icon.phone size={64} color={O} />} /></In>
        <In at={b(4, 0.3)}>
          <div style={{ background: INK, color: "#fff", borderRadius: 18, padding: "22px 32px", fontSize: 34, fontWeight: 800, display: "flex", alignItems: "center", gap: 18 }}>
            <Icon.warn size={46} color="#FFC21A" /> Ye website unhi ke liye hai, jinka PAN Protean (NSDL) se bana hai
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- PDF password ---------------- */
export const CardDP: React.FC = () => {
  const f = useCurrentFrame();
  const dur = dlFrames("DP");
  const b = (i: number, o = 0) => beat("DP", i, o);
  const Box: React.FC<{ t: string; s: string; at: number; w?: number }> = ({ t, s, at, w = 150 }) => (
    <In at={at}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: w, background: "#fff", border: `4px solid ${O}`, borderRadius: 16, padding: "14px 0", fontFamily: MONO, fontSize: 62, fontWeight: 800 }}>{t}</div>
        <div style={{ fontSize: 26, fontWeight: 800, color: "#5B6676", marginTop: 8 }}>{s}</div>
      </div>
    </In>
  );
  const ex = f >= chunk("DP", 2, 1, -0.1);
  const g1 = chunk("DP", 2, 1, 1.15), g2 = chunk("DP", 2, 1, 1.75), g3 = chunk("DP", 2, 1, 2.5);
  return (
    <Frame kicker="PDF PASSWORD" title="e-PAN ki PDF ka password" dur={dur}>
      <div style={{ display: "flex", gap: 60, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <In at={b(0, 0.3)}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, background: "#fff", border: "3px solid #F0E2D2", borderRadius: 22, padding: "22px 30px" }}>
              <Icon.lock size={64} color={O} />
              <div>
                <div style={{ fontSize: 40, fontWeight: 900 }}>e-PAN.pdf</div>
                <div style={{ fontSize: 28, color: "#5B6676", fontWeight: 600 }}>Enter password to open this PDF</div>
              </div>
            </div>
          </In>
          <In at={b(1, 0.2)} style={{ marginTop: 30 }}>
            <div style={{ fontSize: 44, fontWeight: 900 }}>
              Password = <span style={{ color: O }}>Date of Birth</span>
            </div>
          </In>
          <div style={{ display: "flex", gap: 20, marginTop: 22, alignItems: "flex-start" }}>
            <Box t={ex && f >= g1 ? "12" : "DD"} s="Day" at={chunk("DP", 1, 1, 0.0)} />
            <Box t={ex && f >= g2 ? "04" : "MM"} s="Month" at={chunk("DP", 1, 1, 0.9)} />
            <Box t={ex && f >= g3 ? "1996" : "YYYY"} s="Year" at={chunk("DP", 1, 1, 1.8)} w={250} />
            <In at={chunk("DP", 1, 1, 2.7)} style={{ marginLeft: 10, marginTop: 22 }}>
              <div style={{ background: GREEN, color: "#fff", borderRadius: 14, padding: "12px 22px", fontSize: 34, fontWeight: 900 }}>8 digit</div>
            </In>
          </div>
          <In at={b(2, 0.2)} style={{ marginTop: 26 }}>
            <div style={{ fontSize: 34, fontWeight: 700, color: "#5B6676" }}>
              Jaise Birth Date <b style={{ color: INK }}>12 April 1996</b> → Password <b style={{ color: GREEN, fontFamily: MONO }}>12041996</b>
            </div>
          </In>
          <In at={b(3, 0.2)} style={{ marginTop: 22 }}>
            <div style={{ display: "flex", gap: 22, fontSize: 34, fontWeight: 800, alignItems: "center" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, color: "#C62828" }}><Icon.cross size={38} color="#C62828" /><span style={{ fontFamily: MONO }}>12/04/1996</span></span>
              <span style={{ display: "flex", alignItems: "center", gap: 8, color: "#C62828" }}><Icon.cross size={38} color="#C62828" /><span style={{ fontFamily: MONO }}>12 04 1996</span></span>
              <span style={{ display: "flex", alignItems: "center", gap: 8, color: GREEN }}><Icon.check size={38} color={GREEN} /><span style={{ fontFamily: MONO }}>12041996</span></span>
            </div>
          </In>
        </div>
        <In at={b(0, 0.6)} style={{ marginTop: 10, marginRight: -20 }}>
          <SamplePan scale={0.95} rotate={3} />
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- Tips: OTP not received / PAN made elsewhere ---------------- */
export const CardDT: React.FC = () => {
  const dur = dlFrames("DT");
  const b = (i: number, o = 0) => beat("DT", i, o);
  const on1 = useOn(b(1), b(3));
  const on2 = useOn(b(3), b(5));
  const on3 = useOn(b(5), dur);
  const Tip: React.FC<{ on: number; icon: React.ReactNode; q: string; children: React.ReactNode }> = ({ on, icon, q, children }) => (
    <div style={{ display: "flex", gap: 26, alignItems: "center", background: "#fff", border: `3px solid ${on > 0 ? `rgba(242,122,18,${0.3 + on * 0.7})` : "#F0E2D2"}`, boxShadow: on > 0 ? `0 14px 40px rgba(242,122,18,${0.22 * on})` : "0 6px 18px rgba(0,0,0,0.05)", borderRadius: 22, padding: "30px 34px" }}>
      {icon}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 42, fontWeight: 900 }}>{q}</div>
        <div style={{ fontSize: 30, color: "#5B6676", marginTop: 6, fontWeight: 600, lineHeight: 1.35 }}>{children}</div>
      </div>
    </div>
  );
  return (
    <Frame kicker="KAAM KI BAATEIN" title="OTP nahi aaya? PAN kahin aur se bana hai?" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <In at={b(1, 0.1)}>
          <Tip on={on1} icon={<Icon.phone size={70} color={O} />} q="OTP nahi aa raha?">
            Mobile number / Email wahi ho, jo PAN apply karte time diya tha
            <In at={b(2, 0.3)} style={{ marginTop: 10 }}>
              <span style={{ background: INK, color: "#fff", borderRadius: 12, padding: "8px 18px", fontWeight: 800, fontSize: 32 }}>Protean Helpline: 020-27218080 &nbsp;•&nbsp; 7 am – 11 pm</span>
            </In>
          </Tip>
        </In>
        <In at={b(3, 0.1)}>
          <Tip on={on2} icon={<Icon.globe size={70} color={O} />} q="Income Tax website se Instant e-PAN banwaya tha?">
            Income Tax ki e-Filing website se hi download hoga
            <In at={b(4, 0.2)} style={{ marginTop: 10 }}>
              <span style={{ background: GREEN, color: "#fff", borderRadius: 12, padding: "8px 18px", fontWeight: 800, fontSize: 30 }}>Instant e-PAN → Check Status / Download PAN</span>
            </In>
          </Tip>
        </In>
        <In at={b(5, 0.1)}>
          <Tip on={on3} icon={<Icon.card size={70} color={O} />} q="PAN UTI se bana hai?">
            UTI (UTIITSL) ki website se download hoga
          </Tip>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- Outro ---------------- */
export const CardDI: React.FC = () => {
  const f = useCurrentFrame();
  const b = (i: number, o = 0) => beat("DI", i, o);
  const pop = (at: number) => interpolate(f, [at, at + 8, at + 16], [0.6, 1.1, 1], clamp);
  const steps = ["Download e-PAN button", "PAN + Aadhaar + DOB", "Captcha + Submit", "OTP Validate", "Download PDF", "Password = DDMMYYYY"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", padding: "90px 120px", opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>
      <div style={{ fontSize: 70, fontWeight: 900 }}>Quick Recap</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 30 }}>
        {steps.map((s, i) => (
          <In key={s} at={b(0, 0.2) + i * 5}>
            <div style={{ background: "#fff", color: INK, borderRadius: 14, padding: "16px 28px", fontSize: 40, fontWeight: 800 }}>
              <span style={{ color: O, marginRight: 10 }}>{i + 1}</span>
              {s}
            </div>
          </In>
        ))}
      </div>
      <In at={b(1, 0.1)} style={{ marginTop: 40 }}>
        <div style={{ fontSize: 36, fontWeight: 800 }}>Naya PAN Card apply karna hai? Video ka link description mein ↓</div>
      </In>
      <div style={{ display: "flex", gap: 26, marginTop: 50 }}>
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
      <div style={{ position: "absolute", left: 120, bottom: 70, fontSize: 36, fontWeight: 900 }}>Service Queries</div>
    </AbsoluteFill>
  );
};
