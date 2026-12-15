import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import TL from "./nb_timeline.json";

/* Explainer cards for the "SBI Net Banking registration" video.
   All on-screen text is in English. Every statement shown here is taken from State Bank of
   India's own pages (onlinesbi.sbi.bank.in and the YONO SBI Net-Banking registration / login
   pages) and from the text those pages load. The debit card drawing is a plain SAMPLE
   illustration in SBI's colours; the number on it is not a real card number. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
/* SBI colours, sampled from the bank's own pages: navy of onlinesbi.sbi.bank.in, with a brighter blue and
   the cyan of the SBI mark as accents (the demo screens in demo_nb.tsx use the purple of the YONO pages) */
const O = "#1466B8";      // accent (was orange)
const NAVY = "#0B2F66";
const CYAN = "#19B5EE";
const HERO = `linear-gradient(135deg,${NAVY} 0%,#0F4C97 55%,#1466B8 100%)`;
const INK = "#16202E";
const GREEN = "#0B7A3E";
const RED = "#C62828";
const FPS = 30;

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const nbFrames = (k: string) => Math.round(seg(k).dur * FPS);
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
  background: "#fff", border: `3px solid rgba(20,102,184,${0.22 + on * 0.78})`,
  boxShadow: `0 14px 40px rgba(20,102,184,${0.22 * on})`, borderRadius: 22, ...extra,
});

const Frame: React.FC<{ kicker: string; title: string; children: React.ReactNode; dur: number }> = ({ kicker, title, children, dur }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 10, dur - 10, dur], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#F1F6FC", fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 22, background: NAVY }} />
      <AbsoluteFill style={{ opacity: fade, padding: "70px 110px 70px 120px" }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: O, letterSpacing: 2 }}>{kicker}</div>
        <div style={{ fontSize: 64, fontWeight: 900, marginTop: 8, letterSpacing: -1, color: NAVY }}>{title}</div>
        <div style={{ marginTop: 30, flex: 1, position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 26 }}>{children}</div>
        <div style={{ position: "absolute", right: 60, bottom: 40, fontSize: 24, fontWeight: 800, color: "#5B7594" }}>Service Queries</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

type Row = { i: React.ReactNode; t: string; s: string; from: number; to: number };
const RowList: React.FC<{ rows: Row[]; gap?: number; min?: number }> = ({ rows, gap = 24, min = 136 }) => (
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
              <div style={{ fontSize: 25, color: "#5B6676", fontWeight: 600, marginTop: 4, lineHeight: 1.3 }}>{r.s}</div>
            </div>
          </div>
        </In>
      );
    })}
  </div>
);
const Grid: React.FC<{ rows: Row[]; cols?: number; min?: number }> = ({ rows, cols = 2, min = 196 }) => (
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
              <div style={{ fontSize: 26, color: "#5B6676", fontWeight: 600, marginTop: 6, lineHeight: 1.3 }}>{r.s}</div>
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

/* a padlock, drawn here (ui.tsx has no lock icon) */
const Lock: React.FC<{ size?: number; color?: string }> = ({ size = 48, color = O }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" style={{ flexShrink: 0 }}>
    <path d="M14 21v-6a10 10 0 0 1 20 0v6" stroke={color} strokeWidth={4.5} strokeLinecap="round" />
    <rect x={8} y={21} width={32} height={22} rx={5} fill={color} />
    <circle cx={24} cy={31} r={3.4} fill="#fff" />
    <rect x={22.6} y={32} width={2.8} height={6} rx={1.4} fill="#fff" />
  </svg>
);

/* SAMPLE debit card illustration in SBI's colours with the bank's name in plain lettering. It is a drawing, not a
   copy of a real card: no logo artwork, no card network mark, and the number on it is not a real card number. */
export const SampleDebit: React.FC<{ scale?: number; rotate?: number }> = ({ scale = 1, rotate = 0 }) => (
  <div style={{ width: 560, height: 350, scale: String(scale), rotate: `${rotate}deg`, borderRadius: 26, background: "linear-gradient(135deg,#0A2A5E 0%,#12509E 55%,#19B5EE 130%)", color: "#fff", position: "relative", border: "3px solid rgba(255,255,255,0.6)", boxShadow: "0 26px 60px rgba(0,0,0,.45)", fontFamily: FONT, overflow: "hidden" }}>
    <div style={{ position: "absolute", right: -80, bottom: -110, width: 320, height: 320, borderRadius: "50%", background: "rgba(25,181,238,0.22)" }} />
    <div style={{ position: "absolute", left: 34, top: 24, display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 46, height: 46, borderRadius: 23, background: "#19B5EE" }} />
      <div>
        <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: 2, lineHeight: 1 }}>SBI</div>
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: 1.2, opacity: 0.9, marginTop: 3 }}>STATE BANK OF INDIA</div>
      </div>
    </div>
    <div style={{ position: "absolute", right: 30, top: 30, fontSize: 22, fontWeight: 900, letterSpacing: 2, background: "#FFD23F", color: INK, padding: "4px 14px", borderRadius: 8 }}>SAMPLE</div>
    <div style={{ position: "absolute", left: 36, top: 118, width: 78, height: 58, borderRadius: 10, background: "linear-gradient(135deg,#F5D27A,#C99A2E)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 19, height: 2, background: "rgba(0,0,0,.25)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 37, height: 2, background: "rgba(0,0,0,.25)" }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 26, width: 2, background: "rgba(0,0,0,.25)" }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 50, width: 2, background: "rgba(0,0,0,.25)" }} />
    </div>
    <div style={{ position: "absolute", right: 36, top: 132, fontSize: 24, fontWeight: 800, letterSpacing: 2, opacity: 0.95 }}>DEBIT CARD</div>
    <div style={{ position: "absolute", left: 36, top: 202, fontSize: 35, fontWeight: 800, letterSpacing: 3, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>XXXX XXXX XXXX 0000</div>
    <div style={{ position: "absolute", left: 36, bottom: 30, fontSize: 22, fontWeight: 700, opacity: 0.9, whiteSpace: "nowrap" }}>CARD HOLDER NAME</div>
    <div style={{ position: "absolute", right: 34, bottom: 30, fontSize: 22, fontWeight: 700, opacity: 0.9, whiteSpace: "nowrap" }}>VALID THRU XX/XX</div>
  </div>
);

/* ======================================================= WA - intro */
export const CardWA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = nbFrames("WA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Debit Card", at: beat("WA", 3, 0.2) },
    { t: "YONO Mobile App", at: beat("WA", 3, 1.3), dark: true },
    { t: "Branch Activation", at: chunk("WA", 3, 1, 0.3) },
    { t: "Username & password rules", at: beat("WA", 4, 1.1), dark: true },
    { t: "Safety points", at: beat("WA", 4, 3.0) },
  ];
  const cardIn = a(beat("WA", 0, 0.6));
  const demo = a(beat("WA", 5, 1.4));
  return (
    <AbsoluteFill style={{ background: HERO, fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: CYAN, color: NAVY, alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>ON SBI&apos;S OFFICIAL PORTAL</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 104, fontWeight: 900, lineHeight: 1.02, marginTop: 26, letterSpacing: -2 }}>
        SBI Net Banking
        <br />
        Registration
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 38, width: 900 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "dark" in c ? CYAN : "#fff", color: NAVY, fontWeight: 800, fontSize: 31, padding: "11px 24px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 90, top: 250, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SampleDebit scale={0.96} rotate={5} />
      </div>
      <div style={{ position: "absolute", right: 84, top: 660, width: 590, opacity: demo, translate: `0px ${(1 - demo) * 18}px`, background: "#fff", borderRadius: 20, padding: "20px 26px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", color: INK }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 31, fontWeight: 900 }}>
          <Lock size={42} color={RED} />
          <span>Demonstration only</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: "#5B6676", marginTop: 6 }}>No form is submitted in this video</div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ======================================================= WB - keep ready */
export const CardWB: React.FC = () => {
  const dur = nbFrames("WB");
  const b = (i: number, o = 0) => beat("WB", i, o);
  return (
    <Frame kicker="BEFORE YOU FILL THE FORM" title="Keep three things ready" dur={dur}>
      <RowList min={124} gap={20} rows={[
        { i: <Icon.doc size={50} color={O} />, t: "Your SBI account number", s: "Found on the first page of your passbook or monthly statement", from: b(1), to: dur },
        { i: <Icon.phone size={50} color={O} />, t: "The mobile number registered with the bank", s: "The OTP is sent to this number", from: b(2), to: dur },
        { i: <Icon.card size={50} color={GREEN} />, t: "Your debit card (ATM card)", s: "The site says: keep your account number and debit card details ready", from: b(3), to: dur },
      ]} />
      <Note at={b(4, 0.2)} icon={<Icon.home size={48} color={O} />}>
        Mobile number different from the bank&apos;s records? Visit your <b>home branch</b> to update it first.
      </Note>
    </Frame>
  );
};

/* WC, WD and WE (the steps after Proceed) are the labelled demo screens in demo_nb.tsx */

/* ======================================================= WF - common queries */
export const CardWF: React.FC = () => {
  const dur = nbFrames("WF");
  const b = (i: number, o = 0) => beat("WF", i, o);
  return (
    <Frame kicker="COMMON QUERIES" title="Questions people ask the most" dur={dur}>
      <Grid min={150} rows={[
        { i: <Icon.card size={44} color={O} />, t: "No debit card?", s: "Use the 'Branch Activation' option — register by visiting the branch", from: b(1), to: dur },
        { i: <Icon.doc size={44} color={O} />, t: "Where is the account number?", s: "On the first page of your passbook or monthly statement", from: b(2), to: dur },
        { i: <Icon.phone size={44} color={RED} />, t: "Mobile number changed?", s: "Visit your home branch to update the mobile number", from: b(3), to: dur },
        { i: <Icon.refresh size={44} color={O} />, t: "Forgot the password?", s: "The login page has a 'Forgot Password?' link", from: b(4), to: dur },
        { i: <Lock size={44} color={GREEN} />, t: "When to change the password?", s: "Login password change is mandatory after 180 days", from: b(5), to: dur },
        { i: <Icon.bell size={44} color={O} />, t: "Need help?", s: "SBI toll free: 1800 1234 and 1800 2100", from: b(6), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= WG - recap and outro */
export const CardWG: React.FC = () => {
  const f = useCurrentFrame();
  const dur = nbFrames("WG");
  const b = (i: number, o = 0) => beat("WG", i, o);
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 12, dur], [1, 0], clamp);
  const rows = [
    { t: "Open the official portal → New User Registration", at: b(1, 0.3) },
    { t: "Choose: Debit Card, YONO Mobile App or Branch", at: b(1, 3.6) },
    { t: "Account number, mobile number, captcha → OTP", at: b(2, 0.3) },
  ];
  return (
    <AbsoluteFill style={{ background: HERO, fontFamily: FONT, color: "#fff", padding: "80px 110px", opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: CYAN, color: NAVY, alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>IN SHORT</div>
      <div style={{ opacity: a(10), fontSize: 84, fontWeight: 900, marginTop: 20, lineHeight: 1.05, letterSpacing: -2 }}>SBI Net Banking registration</div>
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 18, width: 1060 }}>
        {rows.map((r) => (
          <div key={r.t} style={{ opacity: a(r.at), translate: `0px ${(1 - a(r.at)) * 18}px`, background: "rgba(255,255,255,0.96)", color: INK, borderRadius: 18, padding: "20px 28px", display: "flex", gap: 18, alignItems: "center" }}>
            <Icon.check size={44} color={GREEN} />
            <div style={{ fontSize: 34, fontWeight: 800 }}>{r.t}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: a(b(3, 0.3)), marginTop: 30, display: "flex", gap: 18, alignItems: "center", position: "relative", zIndex: 2 }}>
        <Lock size={50} color="#fff" />
        <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.3 }}>Never share your OTP, PIN or password with anyone.</div>
      </div>
      <div style={{ position: "absolute", right: 60, top: 330, opacity: a(b(0, 1.4)) }}>
        <SampleDebit scale={0.72} rotate={-6} />
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 74, display: "flex", alignItems: "center", gap: 18, opacity: a(b(4, 0.2)) }}>
        <Icon.thumb size={52} color="#fff" />
        <div style={{ fontSize: 40, fontWeight: 900 }}>Like, share and subscribe – Service Queries</div>
      </div>
    </AbsoluteFill>
  );
};
