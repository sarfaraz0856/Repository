import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import TL from "./ad_timeline.json";

/* "Aadhaar address update online (Aadhaar App)" video: explainer cards and demo screens.
   All on-screen text is in English. Every statement is taken from UIDAI's own pages (see
   full/make_script_ad.py for the quotes). UIDAI's site did not open from the build server, so
   nothing here is a recording: the phone screens are DRAWN demo screens. Each one carries a
   "DEMO" tag, uses no UIDAI logo or artwork, shows only sample / masked values, and its wording
   is limited to the words of UIDAI's Aadhaar App FAQ (Services, Address Update, upload your
   document, new address, preview, Face Authentication, pay ₹75, acknowledgement slip, SRN,
   Family Member Request, Approve). */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#E8590C";        // accent
const NAVY = "#12284C";
const CREAM = "#FFF6E9";
const HERO = `linear-gradient(135deg,${NAVY} 0%,#1C3D73 55%,#27539A 100%)`;
const INK = "#16202E";
const GREEN = "#0B7A3E";
const RED = "#C62828";
const GREY = "#5B6676";
const FPS = 30;

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const adFrames = (k: string) => Math.round(seg(k).dur * FPS);
const beat = (k: string, i: number, off = 0) => Math.round((seg(k).lines[i].start + off) * FPS);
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
  background: "#fff", border: `3px solid rgba(232,89,12,${0.22 + on * 0.78})`,
  boxShadow: `0 14px 40px rgba(232,89,12,${0.2 * on})`, borderRadius: 22, ...extra,
});

const Frame: React.FC<{ kicker: string; title: string; children: React.ReactNode; dur: number }> = ({ kicker, title, children, dur }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 10, dur - 10, dur], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: CREAM, fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 22, background: O }} />
      <AbsoluteFill style={{ opacity: fade, padding: "70px 110px 70px 120px" }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: O, letterSpacing: 2 }}>{kicker}</div>
        <div style={{ fontSize: 64, fontWeight: 900, marginTop: 8, letterSpacing: -1, color: NAVY }}>{title}</div>
        <div style={{ marginTop: 30, flex: 1, position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 26 }}>{children}</div>
        <div style={{ position: "absolute", right: 60, bottom: 40, fontSize: 24, fontWeight: 800, color: "#8A6A4A" }}>Service Queries</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

type Row = { i: React.ReactNode; t: string; s: string; from: number; to: number };
const RowList: React.FC<{ rows: Row[]; gap?: number; min?: number }> = ({ rows, gap = 22, min = 130 }) => (
  <div style={{ display: "flex", flexDirection: "column", gap }}>
    {rows.map((r, k) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const on = useOn(r.from, r.to);
      return (
        <In key={k} at={r.from - 6}>
          <div style={card(on, { display: "flex", gap: 22, alignItems: "center", padding: "18px 30px", minHeight: min })}>
            {r.i}
            <div>
              <div style={{ fontSize: 35, fontWeight: 900, lineHeight: 1.15 }}>{r.t}</div>
              <div style={{ fontSize: 25, color: GREY, fontWeight: 600, marginTop: 4, lineHeight: 1.3 }}>{r.s}</div>
            </div>
          </div>
        </In>
      );
    })}
  </div>
);
const Grid: React.FC<{ rows: Row[]; cols?: number; min?: number }> = ({ rows, cols = 2, min = 190 }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: 24 }}>
    {rows.map((r, k) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const on = useOn(r.from, r.to);
      return (
        <In key={k} at={r.from - 6}>
          <div style={card(on, { display: "flex", gap: 20, alignItems: "center", padding: "22px 30px", minHeight: min, height: "100%" })}>
            {r.i}
            <div>
              <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.15 }}>{r.t}</div>
              <div style={{ fontSize: 26, color: GREY, fontWeight: 600, marginTop: 6, lineHeight: 1.3 }}>{r.s}</div>
            </div>
          </div>
        </In>
      );
    })}
  </div>
);
const Note: React.FC<{ at: number; color?: string; icon: React.ReactNode; children: React.ReactNode; top?: number }> = ({ at, color = O, icon, children, top = 22 }) => (
  <In at={at}>
    <div style={{ marginTop: top, background: "#fff", border: `4px solid ${color}`, borderRadius: 20, padding: "20px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
      {icon}
      <div style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.3 }}>{children}</div>
    </div>
  </In>
);

/* SAMPLE identity card drawing: a plain illustration, not a copy of a real Aadhaar card
   (no emblem, no logo, no QR code); the number on it is not a real number. */
export const SampleId: React.FC<{ scale?: number; rotate?: number }> = ({ scale = 1, rotate = 0 }) => (
  <div style={{ width: 560, height: 350, scale: String(scale), rotate: `${rotate}deg`, borderRadius: 26, background: "#fff", color: INK, position: "relative", border: "3px solid rgba(18,40,76,0.25)", boxShadow: "0 26px 60px rgba(0,0,0,.4)", fontFamily: FONT, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 64, background: O, display: "flex", alignItems: "center", padding: "0 28px", color: "#fff", fontSize: 30, fontWeight: 900, letterSpacing: 2 }}>AADHAAR</div>
    <div style={{ position: "absolute", right: 24, top: 14, fontSize: 22, fontWeight: 900, letterSpacing: 2, background: "#FFD23F", color: INK, padding: "4px 14px", borderRadius: 8 }}>SAMPLE</div>
    <div style={{ position: "absolute", left: 30, top: 92, width: 128, height: 156, borderRadius: 14, background: "#E3E8F0", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 39, top: 28, width: 50, height: 50, borderRadius: 25, background: "#AEB8C7" }} />
      <div style={{ position: "absolute", left: 14, top: 92, width: 100, height: 90, borderRadius: 50, background: "#AEB8C7" }} />
    </div>
    <div style={{ position: "absolute", left: 186, top: 96, fontSize: 26, fontWeight: 900 }}>SAMPLE NAME</div>
    <div style={{ position: "absolute", left: 186, top: 138, fontSize: 20, fontWeight: 800, color: O, letterSpacing: 1 }}>ADDRESS</div>
    {[0, 1, 2].map((k) => (
      <div key={k} style={{ position: "absolute", left: 186, top: 172 + k * 26, width: [320, 290, 200][k], height: 14, borderRadius: 7, background: "#D5DBE5" }} />
    ))}
    <div style={{ position: "absolute", left: 30, right: 30, bottom: 62, height: 3, background: O }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontSize: 34, fontWeight: 900, letterSpacing: 4, fontVariantNumeric: "tabular-nums" }}>XXXX XXXX 0000</div>
  </div>
);

/* ======================================================= XA - intro */
export const CardXA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = adFrames("XA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Step by step", at: beat("XA", 1, 1.6) },
    { t: "Fee", at: beat("XA", 2, 0.5), dark: true },
    { t: "Time", at: beat("XA", 2, 1.2) },
    { t: "Status check", at: beat("XA", 2, 1.9), dark: true },
  ];
  const cardIn = a(beat("XA", 0, 0.6));
  const demo = a(beat("XA", 3, 0.8));
  return (
    <AbsoluteFill style={{ background: HERO, fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: O, color: "#fff", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>IN UIDAI&apos;S AADHAAR APP</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 100, fontWeight: 900, lineHeight: 1.02, marginTop: 26, letterSpacing: -2 }}>
        Aadhaar Address
        <br />
        Update Online
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 38, width: 900 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "dark" in c ? "#FFD9BF" : "#fff", color: NAVY, fontWeight: 800, fontSize: 31, padding: "11px 24px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 90, top: 240, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SampleId scale={0.96} rotate={5} />
      </div>
      <div style={{ position: "absolute", right: 84, top: 656, width: 590, opacity: demo, translate: `0px ${(1 - demo) * 18}px`, background: "#fff", borderRadius: 20, padding: "20px 26px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", color: INK }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 31, fontWeight: 900 }}>
          <Icon.shield size={44} color={O} />
          <span>Demo screens</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: GREY, marginTop: 6 }}>Drawn only to explain the steps — the real app may look different</div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ======================================================= XB - keep ready */
export const CardXB: React.FC = () => {
  const dur = adFrames("XB");
  const b = (i: number, o = 0) => beat("XB", i, o);
  return (
    <Frame kicker="BEFORE YOU START" title="Keep four things ready" dur={dur}>
      <Grid min={220} rows={[
        { i: <Icon.phone size={50} color={O} />, t: "The Aadhaar App", s: "On the Play Store and the App Store", from: b(1), to: b(2) },
        { i: <Icon.id size={50} color={O} />, t: "Registered mobile number", s: "The number registered with your Aadhaar", from: b(2), to: b(3) },
        { i: <Icon.doc size={50} color={GREEN} />, t: "Document for the new address", s: "JPG, PNG or PDF · in your own name · clear, coloured scan", from: b(3), to: b(5) },
        { i: <Icon.rupee size={50} color={O} />, t: "Fee: ₹75", s: "Paid online", from: b(5), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= demo shell: top bar, phone, step list */
const Shell: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 10, dur - 10, dur], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: CREAM, fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 88, background: NAVY, display: "flex", alignItems: "center", padding: "0 44px", gap: 22 }}>
        <div style={{ border: "2px solid rgba(255,255,255,0.85)", color: "#fff", fontWeight: 800, fontSize: 22, letterSpacing: 2, padding: "3px 14px", borderRadius: 8 }}>DEMO</div>
        <div style={{ color: "#fff", fontSize: 30, fontWeight: 800 }}>Aadhaar App · Address Update</div>
        <div style={{ marginLeft: "auto", color: "#fff", fontSize: 26, fontWeight: 800, opacity: 0.9 }}>Service Queries</div>
      </div>
      <AbsoluteFill style={{ opacity: fade }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/* phone: outer 470 x 900 at (210, 134); screen 446 x 876 */
const PXO = 210, PYO = 134, PW = 446, PH = 876;
const Phone: React.FC<{ label?: string; children: React.ReactNode }> = ({ label, children }) => (
  <div style={{ position: "absolute", left: PXO, top: PYO, width: PW + 24, height: PH + 24, borderRadius: 58, background: "#11161F", boxShadow: "0 30px 70px rgba(18,40,76,.35)" }}>
    <div style={{ position: "absolute", left: 12, top: 12, width: PW, height: PH, borderRadius: 46, background: "#F4F6FA", overflow: "hidden" }}>{children}</div>
    {label && <div style={{ position: "absolute", left: 0, right: 0, top: -8, display: "flex", justifyContent: "center" }}><div style={{ background: O, color: "#fff", fontWeight: 900, fontSize: 20, letterSpacing: 1.5, padding: "4px 16px", borderRadius: 10 }}>{label}</div></div>}
  </div>
);
/* one app screen inside the phone */
const Scr: React.FC<{ from: number; to: number; title: string; children: React.ReactNode }> = ({ from, to, title, children }) => {
  const f = useCurrentFrame();
  if (f < from - 2 || f > to + 2) return null;
  const p = interpolate(f, [from, from + 10, to - 6, to], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: p }}>
      <div style={{ height: 96, background: NAVY, color: "#fff", display: "flex", alignItems: "flex-end", padding: "0 26px 16px", fontSize: 30, fontWeight: 900 }}>{title}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 96, bottom: 0, padding: "26px 24px" }}>{children}</div>
    </AbsoluteFill>
  );
};
/* a tap: ring at phone-screen coordinates */
const Tap: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const f = useCurrentFrame();
  if (f < at - 8 || f > at + 16) return null;
  const pre = interpolate(f, [at - 8, at], [0, 1], clamp);
  const r = interpolate(f, [at, at + 16], [0, 1], clamp);
  return (
    <>
      <div style={{ position: "absolute", left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: 22, background: "rgba(232,89,12,0.55)", opacity: pre * (1 - r), scale: String(1.3 - pre * 0.3) }} />
      <div style={{ position: "absolute", left: x - 50, top: y - 50, width: 100, height: 100, borderRadius: 50, border: `5px solid ${O}`, opacity: f >= at ? 1 - r : 0, scale: String(0.3 + r) }} />
    </>
  );
};
const hi = (on: boolean): React.CSSProperties => ({ border: `3px solid ${on ? O : "#D9DEE7"}`, boxShadow: on ? "0 8px 22px rgba(232,89,12,.28)" : "none", background: on ? "#FFF3EA" : "#fff" });
const PRow: React.FC<{ t: string; on?: boolean; icon?: React.ReactNode; s?: string }> = ({ t, on = false, icon, s }) => (
  <div style={{ ...hi(on), borderRadius: 18, padding: "18px 18px", display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
    {icon}
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 25, fontWeight: 800, lineHeight: 1.2 }}>{t}</div>
      {s && <div style={{ fontSize: 19, fontWeight: 600, color: GREY, marginTop: 3 }}>{s}</div>}
    </div>
    <div style={{ fontSize: 30, fontWeight: 800, color: on ? O : "#A9B2C0" }}>›</div>
  </div>
);
const PBtn: React.FC<{ t: string; press?: number; top?: number }> = ({ t, press = -99, top = 20 }) => {
  const f = useCurrentFrame();
  const d = interpolate(f, [press, press + 4, press + 10], [1, 0.95, 1], clamp);
  return <div style={{ marginTop: top, background: O, color: "#fff", fontSize: 26, fontWeight: 900, textAlign: "center", padding: "17px 10px", borderRadius: 16, scale: String(d), boxShadow: "0 8px 20px rgba(232,89,12,.3)" }}>{t}</div>;
};
const Lbl: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ fontSize: 20, fontWeight: 800, color: GREY, letterSpacing: 0.5, marginBottom: 8 }}>{children}</div>;
const Sample: React.FC = () => <span style={{ fontSize: 16, fontWeight: 900, background: "#FFD23F", color: INK, padding: "2px 8px", borderRadius: 6, letterSpacing: 1, marginLeft: 8 }}>SAMPLE</span>;

type Step = { t: string; s?: string; from: number };
const Steps: React.FC<{ kicker: string; title: string; rows: Step[]; dur: number }> = ({ kicker, title, rows, dur }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 800, top: 150, width: 1020 }}>
      <div style={{ fontSize: 26, fontWeight: 800, color: O, letterSpacing: 2 }}>{kicker}</div>
      <div style={{ fontSize: 56, fontWeight: 900, color: NAVY, letterSpacing: -1, marginTop: 4, lineHeight: 1.08 }}>{title}</div>
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 22 }}>
        {rows.map((r, k) => {
          const to = k + 1 < rows.length ? rows[k + 1].from : dur;
          const p = interpolate(f, [r.from - 6, r.from + 8], [0, 1], { ...clamp, easing: ease });
          const on = f >= r.from - 2 && f < to - 2;
          const done = f >= to - 2;
          return (
            <div key={k} style={{ opacity: p, translate: `0px ${(1 - p) * 20}px`, ...card(on ? 1 : 0, { display: "flex", gap: 22, alignItems: "center", padding: "22px 28px" }) }}>
              <div style={{ width: 54, height: 54, borderRadius: 27, flexShrink: 0, background: done ? GREEN : on ? O : "#E9DFD2", color: "#fff", fontSize: 28, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{done ? "✓" : k + 1}</div>
              <div>
                <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.15 }}>{r.t}</div>
                {r.s && <div style={{ fontSize: 26, color: GREY, fontWeight: 600, marginTop: 3, lineHeight: 1.3 }}>{r.s}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
const NOTE = "Demo screens — the wording is from UIDAI's Aadhaar App FAQ; the real app may look different.";
const Foot: React.FC = () => <div style={{ position: "absolute", left: 800, right: 60, bottom: 34, fontSize: 22, fontWeight: 700, color: "#8A6A4A" }}>{NOTE}</div>;

/* ======================================================= XC - login, Services, Address Update */
export const CardXC: React.FC = () => {
  const f = useCurrentFrame();
  const dur = adFrames("XC");
  const b = (i: number, o = 0) => beat("XC", i, o);
  const cut = [0, b(1) - 6, b(2) - 6, b(3) - 6, dur];
  const pin = Math.max(0, Math.min(6, Math.floor((f - b(0, 2.2)) / 6)));
  const opt2 = f >= chunk("XC", 3, 1, 0.9);
  return (
    <Shell dur={dur}>
      <Phone>
        <Scr from={cut[0]} to={cut[1]} title="Aadhaar App">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 110 }}>
            <Icon.lock size={84} color={NAVY} />
            <div style={{ fontSize: 28, fontWeight: 900, marginTop: 26 }}>Enter your 6-digit PIN</div>
            <div style={{ display: "flex", gap: 16, marginTop: 36 }}>
              {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ width: 40, height: 40, borderRadius: 20, border: `3px solid ${NAVY}`, background: k < pin ? NAVY : "transparent" }} />)}
            </div>
          </div>
        </Scr>
        <Scr from={cut[1]} to={cut[2]} title="Home">
          <div style={{ background: "#fff", borderRadius: 18, padding: 20, border: "2px solid #D9DEE7" }}>
            <div style={{ fontSize: 22, fontWeight: 800 }}>Aadhaar<Sample /></div>
            <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: 3, marginTop: 10 }}>XXXX XXXX 0000</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 110, background: "#fff", borderTop: "2px solid #D9DEE7", display: "flex" }}>
            {["Home", "Services"].map((t, k) => (
              <div key={t} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, color: k === 1 && f >= b(1, 1.0) ? O : GREY }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, border: "4px solid currentColor" }} />
                <div style={{ fontSize: 22, fontWeight: 800 }}>{t}</div>
              </div>
            ))}
          </div>
          <Tap at={b(1, 1.4)} x={334} y={724} />
        </Scr>
        <Scr from={cut[2]} to={cut[3]} title="Services">
          <PRow t="Mobile Number Update" icon={<Icon.phone size={38} color={NAVY} />} />
          <PRow t="Address Update" on={f >= b(2, 0.6)} icon={<Icon.home size={38} color={f >= b(2, 0.6) ? O : NAVY} />} />
          <PRow t="Family Member Request" icon={<Icon.id size={38} color={NAVY} />} />
          <Tap at={b(2, 1.8)} x={200} y={176} />
        </Scr>
        <Scr from={cut[3]} to={cut[4]} title="Address Update">
          <In at={chunk("XC", 3, 1, 0.1)}><PRow t="Use your documents" on={f >= b(4, 0.4)} icon={<Icon.doc size={38} color={f >= b(4, 0.4) ? O : NAVY} />} /></In>
          <In at={chunk("XC", 3, 1, 0.9)}><PRow t="Use family member's Aadhaar" icon={<Icon.id size={38} color={NAVY} />} /></In>
          {opt2 && <Tap at={b(4, 1.6)} x={200} y={74} />}
        </Scr>
      </Phone>
      <Steps kicker="STEPS 1 TO 3" title="Open the app, go to Address Update" dur={dur} rows={[
        { t: "Log in to the Aadhaar App", s: "With your 6-digit PIN", from: b(0, 0.3) },
        { t: "Go to Services", from: b(1) },
        { t: "Select Address Update", from: b(2) },
        { t: "Two options", s: "Your own document, or a family member's Aadhaar", from: b(3) },
      ]} />
      <Foot />
    </Shell>
  );
};

/* ======================================================= XD - upload, new address, preview */
const ADDR = "House No. 00, Sample Road, Sample Area, Sample City, Sample State - 000000";
export const CardXD: React.FC = () => {
  const f = useCurrentFrame();
  const dur = adFrames("XD");
  const b = (i: number, o = 0) => beat("XD", i, o);
  const cut = [0, b(1) - 6, b(2) - 6, dur];
  const file = interpolate(f, [b(0, 1.9), b(0, 2.4)], [0, 1], clamp);
  const n = Math.max(0, Math.min(ADDR.length, Math.floor((f - b(1, 0.9)) / 1.3)));
  const chk = f >= b(3, 1.0);
  return (
    <Shell dur={dur}>
      <Phone>
        <Scr from={cut[0]} to={cut[1]} title="Address Update">
          <Lbl>DOCUMENT</Lbl>
          <div style={{ border: `3px dashed ${file > 0.5 ? GREEN : "#A9B2C0"}`, borderRadius: 20, padding: "34px 16px", textAlign: "center", background: "#fff" }}>
            <Icon.upload size={64} color={NAVY} />
            <div style={{ fontSize: 26, fontWeight: 900, marginTop: 10 }}>Upload your document</div>
            <div style={{ fontSize: 21, fontWeight: 700, color: GREY, marginTop: 4 }}>JPG / PNG / PDF</div>
          </div>
          <div style={{ opacity: file, marginTop: 20, background: "#EAF6EE", border: `3px solid ${GREEN}`, borderRadius: 16, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
            <Icon.check size={34} color={GREEN} />
            <div style={{ fontSize: 22, fontWeight: 800 }}>address_document.pdf</div>
            <Sample />
          </div>
          <Tap at={b(0, 1.5)} x={200} y={150} />
        </Scr>
        <Scr from={cut[1]} to={cut[2]} title="Address Update">
          <Lbl>NEW ADDRESS<Sample /></Lbl>
          <div style={{ ...hi(true), borderRadius: 18, padding: 18, minHeight: 250, fontSize: 26, fontWeight: 700, lineHeight: 1.45 }}>
            {ADDR.slice(0, n)}
            <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: O }}>|</span>
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: GREY, marginTop: 14, lineHeight: 1.35 }}>Write it exactly as in the document</div>
        </Scr>
        <Scr from={cut[2]} to={cut[3]} title="Preview">
          <Lbl>ENGLISH<Sample /></Lbl>
          <div style={{ ...hi(chk), borderRadius: 18, padding: 16, fontSize: 23, fontWeight: 700, lineHeight: 1.4 }}>{ADDR}</div>
          <div style={{ height: 20 }} />
          <Lbl>LOCAL LANGUAGE</Lbl>
          <div style={{ ...hi(false), borderRadius: 18, padding: 18 }}>
            {[340, 300, 210].map((w, k) => <div key={k} style={{ width: w, height: 16, borderRadius: 8, background: "#C9D0DB", marginBottom: k < 2 ? 16 : 0 }} />)}
          </div>
          <PBtn t="Continue" top={26} />
        </Scr>
      </Phone>
      <Steps kicker="STEPS 4 TO 6" title="Document, address and preview" dur={dur} rows={[
        { t: "Upload your address document", s: "JPG, PNG or PDF", from: b(0, 0.3) },
        { t: "Fill in the new address", s: "Exactly as it is written in the document", from: b(1) },
        { t: "Verify the preview", s: "In English and in the local language", from: b(2) },
        { t: "Check spelling, house number, PIN code", s: "Correct any mistake before you go ahead", from: b(3) },
      ]} />
      <Foot />
    </Shell>
  );
};

/* ======================================================= XE - Face Authentication, fee, acknowledgement slip */
const Face: React.FC<{ from: number; ok: number }> = ({ from, ok }) => {
  const f = useCurrentFrame();
  const scan = ((f - from) % 45) / 45;
  const done = f >= ok;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 40 }}>
      <div style={{ width: 250, height: 320, borderRadius: "50%", border: `6px ${done ? "solid" : "dashed"} ${done ? GREEN : NAVY}`, position: "relative", overflow: "hidden", background: "#fff" }}>
        <div style={{ position: "absolute", left: 85, top: 70, width: 80, height: 80, borderRadius: 40, background: "#C9D0DB" }} />
        <div style={{ position: "absolute", left: 45, top: 170, width: 160, height: 160, borderRadius: 80, background: "#C9D0DB" }} />
        {!done && <div style={{ position: "absolute", left: 0, right: 0, top: scan * 320, height: 5, background: O }} />}
      </div>
      <div style={{ fontSize: 27, fontWeight: 900, marginTop: 26, color: done ? GREEN : INK, display: "flex", gap: 10, alignItems: "center" }}>
        {done && <Icon.check size={34} color={GREEN} />}Face Authentication
      </div>
    </div>
  );
};
export const CardXE: React.FC = () => {
  const f = useCurrentFrame();
  const dur = adFrames("XE");
  const b = (i: number, o = 0) => beat("XE", i, o);
  const cut = [0, b(1) - 6, b(2) - 6, dur];
  const srn = f >= b(3, 0.3);
  return (
    <Shell dur={dur}>
      <Phone>
        <Scr from={cut[0]} to={cut[1]} title="Address Update">
          <Face from={0} ok={b(0, 3.2)} />
        </Scr>
        <Scr from={cut[1]} to={cut[2]} title="Payment">
          <div style={{ background: "#fff", border: "2px solid #D9DEE7", borderRadius: 20, padding: "30px 20px", textAlign: "center", marginTop: 40 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: GREY }}>Address Update fee</div>
            <div style={{ fontSize: 92, fontWeight: 900, color: NAVY, marginTop: 6 }}>₹75</div>
          </div>
          <PBtn t="Pay ₹75" press={b(1, 1.9)} top={30} />
          <Tap at={b(1, 1.9)} x={200} y={352} />
        </Scr>
        <Scr from={cut[2]} to={cut[3]} title="Address Update">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 14 }}>
            <div style={{ width: 92, height: 92, borderRadius: 46, background: GREEN, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon.check size={56} color="#fff" /></div>
            <div style={{ fontSize: 28, fontWeight: 900, marginTop: 16 }}>Request submitted</div>
          </div>
          <div style={{ ...hi(srn), borderRadius: 18, padding: 18, marginTop: 26 }}>
            <Lbl>SRN<Sample /></Lbl>
            <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: 3 }}>•••• •••• 0000</div>
          </div>
          <PBtn t="Download acknowledgement slip" press={b(2, 2.2)} top={26} />
          <Tap at={b(2, 2.2)} x={200} y={396} />
        </Scr>
      </Phone>
      <Steps kicker="STEPS 7 TO 9" title="Verify, pay and save the slip" dur={dur} rows={[
        { t: "Complete Face Authentication", s: "A verification with your face", from: b(0, 0.3) },
        { t: "Pay the fee: ₹75", from: b(1) },
        { t: "Download the acknowledgement slip", from: b(2) },
        { t: "Keep the SRN number safe", s: "It is used to track the request", from: b(3) },
      ]} />
      <Foot />
    </Shell>
  );
};

/* ======================================================= XF - family member's Aadhaar (Head of Family) */
export const CardXF: React.FC = () => {
  const f = useCurrentFrame();
  const dur = adFrames("XF");
  const b = (i: number, o = 0) => beat("XF", i, o);
  const cut = [0, b(2) - 6, b(3) - 6, b(4) - 6, b(6) - 6, dur];
  const dots = Math.max(0, Math.min(12, Math.floor((f - b(2, 0.9)) / 3)));
  const rel = f >= chunk("XF", 2, 1, 1.4);
  const srnDots = Math.max(0, Math.min(12, Math.floor((f - b(6, 0.5)) / 3)));
  const mask = (n: number) => "••••••••••••".slice(0, n).replace(/(.{4})/g, "$1 ").trim();
  return (
    <Shell dur={dur}>
      <Phone label={f >= cut[3] ? "FAMILY MEMBER'S PHONE" : undefined}>
        <Scr from={cut[0]} to={cut[1]} title="Address Update">
          <PRow t="Use your documents" icon={<Icon.doc size={38} color={NAVY} />} />
          <PRow t="Use family member's Aadhaar" on={f >= b(0, 1.6)} icon={<Icon.id size={38} color={f >= b(0, 1.6) ? O : NAVY} />} />
          <In at={b(1, 0.2)}><div style={{ marginTop: 14, background: NAVY, color: "#fff", borderRadius: 16, padding: "16px 18px", fontSize: 23, fontWeight: 800, textAlign: "center" }}>Head of Family (HoF) method</div></In>
          <Tap at={b(0, 2.6)} x={200} y={176} />
        </Scr>
        <Scr from={cut[1]} to={cut[2]} title="Address Update">
          <Lbl>FAMILY MEMBER&apos;S AADHAAR NUMBER<Sample /></Lbl>
          <div style={{ ...hi(!rel), borderRadius: 16, padding: "16px 18px", fontSize: 30, fontWeight: 900, letterSpacing: 3, minHeight: 70 }}>{mask(dots)}</div>
          <div style={{ height: 24 }} />
          <Lbl>SELECT YOUR RELATION</Lbl>
          <div style={{ ...hi(rel), borderRadius: 16, padding: "16px 18px", fontSize: 26, fontWeight: 800, display: "flex", justifyContent: "space-between", minHeight: 70 }}>
            <span style={{ color: rel ? INK : "#A9B2C0" }}>{rel ? "Relation selected" : "Select"}</span>
            <span style={{ color: GREY }}>▾</span>
          </div>
        </Scr>
        <Scr from={cut[2]} to={cut[3]} title="Address Update">
          <div style={{ background: "#EAF6EE", border: `3px solid ${GREEN}`, borderRadius: 16, padding: "16px 18px", display: "flex", alignItems: "center", gap: 12, fontSize: 25, fontWeight: 800 }}>
            <Icon.check size={34} color={GREEN} />Face Authentication
          </div>
          <div style={{ background: "#fff", border: "2px solid #D9DEE7", borderRadius: 20, padding: "24px 20px", textAlign: "center", marginTop: 24 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: GREY }}>Address Update fee</div>
            <div style={{ fontSize: 80, fontWeight: 900, color: NAVY, marginTop: 4 }}>₹75</div>
          </div>
          <PBtn t="Pay ₹75" press={chunk("XF", 3, 1, 1.0)} top={24} />
          <Tap at={chunk("XF", 3, 1, 1.0)} x={200} y={400} />
        </Scr>
        <Scr from={cut[3]} to={cut[4]} title="Services">
          <PRow t="Mobile Number Update" icon={<Icon.phone size={38} color={NAVY} />} />
          <PRow t="Address Update" icon={<Icon.home size={38} color={NAVY} />} />
          <PRow t="Family Member Request" on={f >= b(5, 2.4)} icon={<Icon.id size={38} color={f >= b(5, 2.4) ? O : NAVY} />} />
          <Tap at={b(5, 3.4)} x={200} y={278} />
        </Scr>
        <Scr from={cut[4]} to={cut[5]} title="Family Member Request">
          <Lbl>ENTER SRN<Sample /></Lbl>
          <div style={{ ...hi(true), borderRadius: 16, padding: "16px 18px", fontSize: 30, fontWeight: 900, letterSpacing: 3, minHeight: 70 }}>{mask(srnDots)}</div>
          <PBtn t="Approve" press={chunk("XF", 6, 1, 0.2)} top={30} />
          <Tap at={chunk("XF", 6, 1, 0.2)} x={200} y={184} />
        </Scr>
      </Phone>
      <Steps kicker="SECOND OPTION" title="With a family member's Aadhaar" dur={dur} rows={[
        { t: "Use family member's Aadhaar", s: "Also called the Head of Family (HoF) method", from: b(0, 0.3) },
        { t: "Enter their Aadhaar number, select your relation", from: b(2) },
        { t: "Face Authentication, then pay ₹75", from: b(3) },
        { t: "The request goes to the family member", from: b(4) },
        { t: "They approve it in their own Aadhaar App", s: "Services → Family Member Request → enter SRN → Approve", from: b(5) },
      ]} />
      <Foot />
    </Shell>
  );
};

/* ======================================================= XG - after the request */
export const CardXG: React.FC = () => {
  const dur = adFrames("XG");
  const b = (i: number, o = 0) => beat("XG", i, o);
  return (
    <Frame kicker="AFTER THE REQUEST" title="What happens next" dur={dur}>
      <RowList min={140} gap={22} rows={[
        { i: <Icon.refresh size={50} color={O} />, t: "Up to 30 days", s: "Processing time for address updates, as written on UIDAI's site", from: b(1), to: b(2) },
        { i: <Icon.search size={50} color={O} />, t: "Check Update Status", s: "An option on UIDAI's site — use your SRN number", from: b(2), to: b(4) },
        { i: <Icon.phone size={50} color={GREEN} />, t: "New address shows in the Aadhaar App", s: "Once the update is completed", from: b(4), to: b(5) },
      ]} />
      <Note at={b(5, 0.2)} icon={<Icon.warn size={48} color={O} />}>
        UIDAI: submitting a request <b>does not guarantee</b> the update.
      </Note>
    </Frame>
  );
};

/* ======================================================= XH - portal, and what the app cannot update */
export const CardXH: React.FC = () => {
  const dur = adFrames("XH");
  const b = (i: number, o = 0) => beat("XH", i, o);
  return (
    <Frame kicker="GOOD TO KNOW" title="Portal, and what the app can update" dur={dur}>
      <Grid min={220} rows={[
        { i: <Icon.globe size={50} color={O} />, t: "Also on the myAadhaar portal", s: "Mobile number must be registered with Aadhaar there too", from: b(0), to: b(2) },
        { i: <Icon.check size={50} color={GREEN} />, t: "In the app", s: "Mobile number and address only", from: b(2), to: b(3) },
        { i: <Icon.cross size={50} color={RED} />, t: "Not in the app", s: "Name, gender, email, date of birth", from: b(3), to: b(4) },
        { i: <Icon.bank size={50} color={O} />, t: "Photo, fingerprints, iris", s: "Visit an Aadhaar Seva Kendra", from: b(4), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= XI - common queries */
export const CardXI: React.FC = () => {
  const dur = adFrames("XI");
  const b = (i: number, o = 0) => beat("XI", i, o);
  return (
    <Frame kicker="COMMON QUERIES" title="Questions people ask the most" dur={dur}>
      <Grid min={176} rows={[
        { i: <Icon.rupee size={44} color={O} />, t: "What is the fee?", s: "₹75 for an address update through the Aadhaar App", from: b(1), to: dur },
        { i: <Icon.refresh size={44} color={O} />, t: "How long does it take?", s: "Up to 30 days, as written on UIDAI's site", from: b(2), to: dur },
        { i: <Icon.doc size={44} color={RED} />, t: "No document in your name?", s: "Use the family member's Aadhaar option", from: b(3), to: dur },
        { i: <Icon.phone size={44} color={O} />, t: "Different mobile number?", s: "The app adds an OTP verification", from: b(4), to: dur },
        { i: <Icon.search size={44} color={GREEN} />, t: "How to track the request?", s: "With the SRN number on the acknowledgement slip", from: b(5), to: dur },
        { i: <Icon.bell size={44} color={O} />, t: "Need help?", s: "UIDAI toll-free number: 1947", from: b(6), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= XJ - recap and outro */
export const CardXJ: React.FC = () => {
  const f = useCurrentFrame();
  const dur = adFrames("XJ");
  const b = (i: number, o = 0) => beat("XJ", i, o);
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 12, dur], [1, 0], clamp);
  const rows = [
    { t: "Aadhaar App → PIN → Services → Address Update", at: b(1, 0.3) },
    { t: "Upload document, fill new address, check preview", at: b(2, 0.3) },
    { t: "Face Authentication → pay ₹75 → download the slip", at: b(3, 0.3) },
  ];
  return (
    <AbsoluteFill style={{ background: HERO, fontFamily: FONT, color: "#fff", padding: "80px 110px", opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: O, color: "#fff", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>IN SHORT</div>
      <div style={{ opacity: a(10), fontSize: 84, fontWeight: 900, marginTop: 20, lineHeight: 1.05, letterSpacing: -2 }}>Aadhaar address update</div>
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 18, width: 1080 }}>
        {rows.map((r) => (
          <div key={r.t} style={{ opacity: a(r.at), translate: `0px ${(1 - a(r.at)) * 18}px`, background: "rgba(255,255,255,0.96)", color: INK, borderRadius: 18, padding: "20px 28px", display: "flex", gap: 18, alignItems: "center" }}>
            <Icon.check size={44} color={GREEN} />
            <div style={{ fontSize: 34, fontWeight: 800 }}>{r.t}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: a(b(4, 0.3)), marginTop: 30, display: "flex", gap: 18, alignItems: "center", position: "relative", zIndex: 2 }}>
        <Icon.lock size={50} color="#fff" />
        <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.3 }}>Never share your OTP or PIN with anyone.</div>
      </div>
      <div style={{ position: "absolute", right: 50, top: 330, opacity: a(b(0, 1.0)) }}>
        <SampleId scale={0.7} rotate={-6} />
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 74, display: "flex", alignItems: "center", gap: 18, opacity: a(b(5, 0.2)) }}>
        <Icon.thumb size={52} color="#fff" />
        <div style={{ fontSize: 40, fontWeight: 900 }}>Like, share and subscribe – Service Queries</div>
      </div>
    </AbsoluteFill>
  );
};
