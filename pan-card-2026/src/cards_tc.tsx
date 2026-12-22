import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import TL from "./tc_timeline.json";

/* "CSC ID / TEC certificate" video: intro, FAQ and recap cards, and the "official document" shots.
   All on-screen text is in English. Every statement is taken from the official TEC site of CSC Academy
   (cscentrepreneur.in) - see full/make_script_tc.py for the quotes.
   The document shots show pages of the site's own PDF files exactly as they are (User Manual, FAQs,
   "CCE Important Points"); only a marker / frame is drawn on top, and the old amount in the manual's
   payment screenshot is blurred. No screen of any site is drawn here. The real pages of the site are
   recorded separately (full/segments_tc.js). */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#E8590C";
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
export const tcFrames = (k: string) => Math.round(seg(k).dur * FPS);
const beat = (k: string, i: number, off = 0) => Math.round((seg(k).lines[i].start + off) * FPS);
const chunk = (k: string, i: number, c: number, off = 0) => Math.round((seg(k).lines[i].start + ((seg(k).lines[i].cs || [])[c] || 0) + off) * FPS);
const frac = (k: string, i: number, fr: number) => Math.round((seg(k).lines[i].start + (seg(k).lines[i].end - seg(k).lines[i].start) * fr) * FPS);

// 0 -> 1 -> 0 window that also works when the window is shorter than the two ramps
const win = (f: number, a: number, z: number, up = 8, down = 8) =>
  z <= a ? 0 : Math.min(interpolate(f, [a, a + up], [0, 1], clamp), interpolate(f, [z - down, z], [1, 0], clamp));
const In: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
  return <div style={{ opacity: p, translate: `0px ${(1 - p) * 22}px`, ...style }}>{children}</div>;
};
const useOn = (a: number, z: number) => {
  const f = useCurrentFrame();
  return win(f, a, z);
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

/* ======================================================= official document shots */
type Cam = { at: number; x: number; y: number; k: number };          // page point (fractions) put at the screen centre, zoom
type Box = [number, number, number, number];                         // x, y, w, h as fractions of the page
type Hl = { from: number; to: number; r: Box; mark?: boolean };       // mark = marker-pen fill (text), else a red frame
type Page = { src: string; from: number; to: number; a4?: boolean; cam: Cam[]; hl?: Hl[]; blur?: Box[] };
type Chip = { from: number; to: number; t: string };

const PageView: React.FC<{ p: Page }> = ({ p }) => {
  const f = useCurrentFrame();
  const BW = p.a4 ? 1400 : 1920, BH = p.a4 ? 1980 : 1080;
  let x = p.cam[0].x, y = p.cam[0].y, k = p.cam[0].k;
  for (const c of p.cam.slice(1)) {
    const q = interpolate(f, [c.at, c.at + 30], [0, 1], { ...clamp, easing: Easing.bezier(0.45, 0, 0.2, 1) });
    x += (c.x - x) * q; y += (c.y - y) * q; k += (c.k - k) * q;
  }
  let tx = 960 - x * BW * k, ty = 540 - y * BH * k;
  if (!p.a4) { tx = Math.min(0, Math.max(1920 - BW * k, tx)); ty = Math.min(0, Math.max(1080 - BH * k, ty)); }
  const o = interpolate(f, [p.from, p.from + 10], [0, 1], clamp) * interpolate(f, [p.to, p.to + 10], [1, 0], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: BW, height: BH, transformOrigin: "0 0", transform: `translate(${tx}px,${ty}px) scale(${k})`, background: "#fff", boxShadow: p.a4 ? "0 10px 50px rgba(18,40,76,.28)" : undefined }}>
        <Img src={staticFile(p.src)} style={{ width: "100%", height: "100%", display: "block" }} />
        {(p.blur || []).map((b, i) => (
          <div key={i} style={{ position: "absolute", left: `${b[0] * 100}%`, top: `${b[1] * 100}%`, width: `${b[2] * 100}%`, height: `${b[3] * 100}%`, backdropFilter: "blur(9px)", background: "rgba(255,255,255,.35)", borderRadius: 6 }} />
        ))}
        {(p.hl || []).map((h, i) => {
          const a = win(f, h.from, h.to);
          if (a <= 0) return null;
          const pad = h.mark ? 5 : 8;
          return h.mark ? (
            <div key={i} style={{ position: "absolute", left: `calc(${h.r[0] * 100}% - ${pad}px)`, top: `calc(${h.r[1] * 100}% - ${pad}px)`, width: `calc(${h.r[2] * 100}% + ${2 * pad}px)`, height: `calc(${h.r[3] * 100}% + ${2 * pad}px)`, background: "#FFD400", mixBlendMode: "multiply", opacity: 0.62 * a, borderRadius: 5, clipPath: `inset(0 ${(1 - Math.min(1, a * 1.0)) * 100}% 0 0)` }} />
          ) : (
            <div key={i} style={{ position: "absolute", left: `calc(${h.r[0] * 100}% - ${pad}px)`, top: `calc(${h.r[1] * 100}% - ${pad}px)`, width: `calc(${h.r[2] * 100}% + ${2 * pad}px)`, height: `calc(${h.r[3] * 100}% + ${2 * pad}px)`, border: "5px solid #E11D2E", borderRadius: 10, boxShadow: "0 0 18px rgba(225,29,46,.55)", opacity: a }} />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Doc: React.FC<{ dur: number; tag: string; pages: Page[]; chips?: Chip[]; children?: React.ReactNode }> = ({ dur, tag, pages, chips = [], children }) => {
  const f = useCurrentFrame();
  const fade = win(f, 0, dur, 10, 10);
  return (
    <AbsoluteFill style={{ background: CREAM, fontFamily: FONT, color: INK }}>
      <AbsoluteFill style={{ opacity: fade }}>
        {pages.map((p, i) => <PageView key={i} p={p} />)}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 14, background: O }} />
        <div style={{ position: "absolute", left: 40, bottom: 24, display: "flex", alignItems: "center", gap: 10, background: NAVY, color: "#fff", borderRadius: 12, padding: "7px 18px 7px 12px", boxShadow: "0 8px 24px rgba(0,0,0,.28)" }}>
          <Icon.doc size={28} color="#FFD9BF" />
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 0.3 }}>{tag}</div>
        </div>
        {chips.map((c, i) => {
          const a = win(f, c.from, c.to, 10, 8);
          if (a <= 0) return null;
          return (
            <div key={i} style={{ position: "absolute", left: 0, right: 0, bottom: 92, display: "flex", justifyContent: "center", opacity: a, translate: `0px ${(1 - a) * 18}px` }}>
              <div style={{ background: NAVY, color: "#fff", borderLeft: `14px solid ${O}`, borderRadius: 16, padding: "16px 34px 16px 26px", fontSize: 40, fontWeight: 800, boxShadow: "0 14px 36px rgba(0,0,0,.35)", maxWidth: 1640, lineHeight: 1.25, textAlign: "center" }}>{c.t}</div>
            </div>
          );
        })}
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const MAN = "Official TEC User Manual (PDF)  ·  cscentrepreneur.in";
const FAQ = "Official TEC FAQs (PDF)  ·  cscentrepreneur.in";
const BOTH = "Official TEC documents (PDF)  ·  cscentrepreneur.in";

/* ======================================================= YA - intro */
export const CardYA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = tcFrames("YA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Fee", at: chunk("YA", 3, 0, 0.1) },
    { t: "Course", at: chunk("YA", 3, 0, 0.7), dark: true },
    { t: "Final exam", at: chunk("YA", 3, 0, 1.3) },
    { t: "CSC registration", at: chunk("YA", 3, 1, 0.2), dark: true },
  ];
  const steps = [
    { n: "1", t: "TEC certificate", s: "Course + final exam", at: beat("YA", 1, 0.5) },
    { n: "2", t: "CSC registration", s: "With the certificate number", at: beat("YA", 1, 1.6) },
    { n: "3", t: "CSC ID", s: "Common Service Centre", at: beat("YA", 1, 2.4) },
  ];
  const note = a(beat("YA", 1, 3.2));
  const rec = a(beat("YA", 2, 0.6));
  return (
    <AbsoluteFill style={{ background: HERO, fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: O, color: "#fff", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>COMMON SERVICE CENTRE</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 104, fontWeight: 900, lineHeight: 1.02, marginTop: 26, letterSpacing: -2 }}>
        CSC ID
        <br />
        How to Apply
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 38, width: 860, minHeight: 70 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "dark" in c ? "#FFD9BF" : "#fff", color: NAVY, fontWeight: 800, fontSize: 31, padding: "11px 24px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ opacity: rec, translate: `0px ${(1 - rec) * 18}px`, marginTop: 30, display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 800 }}>
        <Icon.globe size={44} color="#FFD9BF" />
        <span>Screen recording of the official TEC site: cscentrepreneur.in</span>
      </div>
      <div style={{ position: "absolute", right: 90, top: 190, width: 640, display: "flex", flexDirection: "column", gap: 20 }}>
        {steps.map((s) => (
          <div key={s.n} style={{ opacity: a(s.at), translate: `${(1 - a(s.at)) * 50}px 0px`, background: "#fff", color: INK, borderRadius: 22, padding: "20px 26px", display: "flex", gap: 22, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.3)" }}>
            <div style={{ width: 74, height: 74, borderRadius: 37, background: O, color: "#fff", fontSize: 42, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>{s.n}</div>
            <div>
              <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.1 }}>{s.t}</div>
              <div style={{ fontSize: 25, fontWeight: 700, color: GREY, marginTop: 4 }}>{s.s}</div>
            </div>
          </div>
        ))}
        <div style={{ opacity: note, translate: `0px ${(1 - note) * 18}px`, background: "#FFE9E0", color: INK, border: `4px solid ${RED}`, borderRadius: 20, padding: "18px 24px", display: "flex", gap: 16, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.3)" }}>
          <Icon.warn size={50} color={RED} />
          <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.25 }}>Official notice on TEC registration right now</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ======================================================= YB - what TEC is, fee, eligibility (official FAQ) */
export const CardYB: React.FC = () => {
  const dur = tcFrames("YB");
  const b = (i: number, o = 0) => beat("YB", i, o);
  const t3 = chunk("YB", 3, 1, -0.1);
  return (
    <Doc dur={dur} tag={FAQ} pages={[
      { src: "tc/faq-1.png", a4: true, from: 0, to: t3, cam: [
        { at: 0, x: 0.5, y: 0.22, k: 1.0 }, { at: b(1, -0.2), x: 0.5, y: 0.27, k: 1.28 }, { at: b(2, -0.2), x: 0.5, y: 0.79, k: 1.28 }, { at: b(3, -0.2), x: 0.5, y: 0.84, k: 1.28 }],
        hl: [
          { from: b(1, 0.3), to: b(2, -0.2), r: [0.121, 0.255, 0.758, 0.034], mark: true },
          { from: b(2, 0.9), to: b(3, -0.1), r: [0.121, 0.783, 0.339, 0.016], mark: true },
          { from: b(3, 0.3), to: t3 + 10, r: [0.121, 0.858, 0.474, 0.016], mark: true }] },
      { src: "tc/faq-2.png", a4: true, from: t3, to: dur, cam: [
        { at: 0, x: 0.5, y: 0.18, k: 1.28 }, { at: b(4, -0.3), x: 0.5, y: 0.73, k: 1.28 }],
        hl: [
          { from: t3 + 12, to: b(4, -0.2), r: [0.112, 0.074, 0.746, 0.016], mark: true },
          { from: b(4, 0.5), to: dur, r: [0.121, 0.729, 0.727, 0.034], mark: true }] },
    ]} chips={[
      { from: b(0, 0.2), to: b(1, -0.1), t: "What is TEC?" },
      { from: b(1, 0.3), to: b(2, -0.1), t: "TEC / CCE: CSC Academy's entrepreneurship course" },
      { from: b(2, 0.9), to: b(3, -0.1), t: "Fee: Rs 1,300 + GST  ·  non-refundable" },
      { from: b(3, 0.3), to: b(4, -0.1), t: "40 hours  ·  10 modules" },
      { from: b(4, 0.5), to: dur - 6, t: "CSC ID: 10th pass  ·  at least 18 years old" },
    ]} />
  );
};

/* ======================================================= YC - registration steps (official User Manual) */
export const CardYC: React.FC = () => {
  const dur = tcFrames("YC");
  const b = (i: number, o = 0) => beat("YC", i, o);
  return (
    <Doc dur={dur} tag={MAN} pages={[
      { src: "tc/man-01.jpg", from: 0, to: b(1, -0.15), cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: b(0, 1.2), x: 0.4, y: 0.3, k: 1.12 }],
        hl: [{ from: b(0, 1.0), to: b(1, -0.2), r: [0.165, 0.028, 0.69, 0.045] }] },
      { src: "tc/man-02.jpg", from: b(1, -0.15), to: b(2, -0.15), cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: b(1, 0.5), x: 0.6, y: 0.66, k: 1.5 }],
        hl: [{ from: chunk("YC", 1, 1, 0.2), to: b(2, -0.2), r: [0.498, 0.533, 0.294, 0.17] }] },
      { src: "tc/man-03.jpg", from: b(2, -0.15), to: b(4, -0.15), cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: b(2, 0.4), x: 0.49, y: 0.72, k: 1.4 }, { at: b(3, -0.2), x: 0.5, y: 0.5, k: 1.22 }],
        hl: [{ from: b(2, 0.9), to: b(3, -0.3), r: [0.2625, 0.492, 0.451, 0.44] }, { from: b(3, 0.5), to: b(4, -0.2), r: [0.077, 0.4, 0.82, 0.07] }] },
      { src: "tc/man-04.jpg", from: b(4, -0.15), to: b(5, -0.15), cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: b(4, 0.5), x: 0.45, y: 0.6, k: 1.22 }],
        blur: [[0.59, 0.44, 0.175, 0.165], [0.305, 0.672, 0.15, 0.04]] },
      { src: "tc/man-05.jpg", from: b(5, -0.15), to: dur, cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: b(5, 0.5), x: 0.36, y: 0.68, k: 1.45 }],
        hl: [{ from: b(5, 1.2), to: dur, r: [0.078, 0.545, 0.245, 0.125] }] },
    ]} chips={[
      { from: b(0, 0.6), to: b(1, -0.2), t: "Steps when registration opens — from the official manual" },
      { from: b(1, 0.6), to: b(2, -0.2), t: "Login tab  →  Public User section  →  Register" },
      { from: b(2, 0.6), to: b(3, -0.2), t: "Fill your details  ·  upload photo  ·  Submit" },
      { from: b(3, 0.4), to: b(4, -0.2), t: "Details exactly as per your photo ID — no correction after Submit" },
      { from: b(4, 0.4), to: b(5, -0.2), t: "Complete the online payment — check the amount on the payment page" },
      { from: b(5, 0.6), to: dur - 6, t: "Username and password come to your registered email" },
    ]} />
  );
};

/* ======================================================= YD - modules, assessments, final exam, certificate */
export const CardYD: React.FC = () => {
  const dur = tcFrames("YD");
  const b = (i: number, o = 0) => beat("YD", i, o);
  const t7 = frac("YD", 7, 0.55);
  return (
    <Doc dur={dur} tag={BOTH} pages={[
      { src: "tc/man-06.jpg", from: 0, to: b(2, -0.15), cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: b(1, -0.2), x: 0.56, y: 0.7, k: 1.34 }],
        hl: [{ from: b(0, 0.8), to: b(1, -0.3), r: [0.083, 0.465, 0.07, 0.11] }, { from: b(1, 0.5), to: chunk("YD", 1, 1), r: [0.388, 0.47, 0.085, 0.47] }, { from: b(1, 0.5), to: chunk("YD", 1, 1), r: [0.478, 0.47, 0.39, 0.47] }] },
      { src: "tc/man-07.jpg", from: b(2, -0.15), to: b(3, -0.15), cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: b(2, 0.4), x: 0.36, y: 0.62, k: 1.36 }],
        hl: [{ from: b(2, 0.7), to: b(3, -0.2), r: [0.092, 0.548, 0.066, 0.1] }] },
      { src: "tc/man-08.jpg", from: b(3, -0.15), to: b(4, -0.15), cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: b(3, 0.4), x: 0.45, y: 0.55, k: 1.16 }] },
      { src: "tc/cce-1.png", a4: true, from: b(4, -0.15), to: b(6, -0.15), cam: [{ at: 0, x: 0.5, y: 0.64, k: 1.3 }],
        hl: [
          { from: b(4, 0.9), to: b(5, -0.1), r: [0.121, 0.585, 0.537, 0.016], mark: true },
          { from: frac("YD", 4, 0.62), to: b(5, -0.1), r: [0.121, 0.623, 0.212, 0.016], mark: true },
          { from: b(5, 0.4), to: b(6, -0.2), r: [0.121, 0.698, 0.304, 0.016], mark: true },
          { from: chunk("YD", 5, 1, 0.1), to: b(6, -0.2), r: [0.121, 0.642, 0.692, 0.016], mark: true }] },
      { src: "tc/faq-2.png", a4: true, from: b(6, -0.15), to: b(7, -0.15), cam: [{ at: 0, x: 0.5, y: 0.53, k: 1.3 }],
        hl: [{ from: b(6, 0.5), to: b(7, -0.2), r: [0.121, 0.56, 0.733, 0.016], mark: true }] },
      { src: "tc/man-09.jpg", from: b(7, -0.15), to: t7, cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: b(7, 0.3), x: 0.62, y: 0.66, k: 1.3 }],
        hl: [{ from: b(7, 0.7), to: t7 + 8, r: [0.688, 0.6, 0.15, 0.115] }] },
      { src: "tc/man-10.jpg", from: t7, to: dur, cam: [{ at: 0, x: 0.5, y: 0.5, k: 1.0 }, { at: t7 + 6, x: 0.56, y: 0.6, k: 1.2 }] },
    ]} chips={[
      { from: b(0, 0.5), to: b(1, -0.2), t: "After login: Learning  →  all the modules" },
      { from: b(1, 0.5), to: b(2, -0.2), t: "Each module: PDF + videos, then its assessment" },
      { from: b(2, 0.5), to: b(3, -0.2), t: "Clear one assessment  →  the next one unlocks" },
      { from: b(3, 0.4), to: b(4, -0.2), t: "All 10 assessments are compulsory" },
      { from: b(4, 0.6), to: b(5, -0.1), t: "Final online exam: 50 questions  ·  pass mark 50%" },
      { from: b(5, 0.4), to: b(6, -0.2), t: "With a webcam  ·  Monday to Saturday, 10 am – 5 pm" },
      { from: b(6, 0.4), to: b(7, -0.2), t: "Final exam: 5 attempts" },
      { from: b(7, 0.5), to: dur - 6, t: "Exam passed  →  download the certificate from the portal" },
    ]} />
  );
};

/* ======================================================= YE - after the certificate: CSC registration */
export const CardYE: React.FC = () => {
  const f = useCurrentFrame();
  const dur = tcFrames("YE");
  const b = (i: number, o = 0) => beat("YE", i, o);
  const n = interpolate(f, [b(4, -0.1), b(4, 0.3)], [0, 1], { ...clamp, easing: ease });
  return (
    <Doc dur={dur} tag={BOTH} pages={[
      { src: "tc/faq-2.png", a4: true, from: 0, to: b(2, -0.15), cam: [{ at: 0, x: 0.5, y: 0.66, k: 1.05 }, { at: b(1, -0.2), x: 0.5, y: 0.645, k: 1.32 }],
        hl: [{ from: b(0, 1.0), to: b(1, 0.2), r: [0.121, 0.616, 0.512, 0.016], mark: true }, { from: b(1, 0.5), to: b(2, -0.2), r: [0.121, 0.635, 0.751, 0.034], mark: true }] },
      { src: "tc/cce-1.png", a4: true, from: b(2, -0.15), to: b(3, -0.15), cam: [{ at: 0, x: 0.5, y: 0.34, k: 1.32 }],
        hl: [{ from: b(2, 0.5), to: b(3, -0.2), r: [0.121, 0.324, 0.677, 0.034], mark: true }] },
      { src: "tc/faq-2.png", a4: true, from: b(3, -0.15), to: dur, cam: [{ at: 0, x: 0.5, y: 0.645, k: 1.32 }, { at: b(3, 0.3), x: 0.42, y: 0.655, k: 1.62 }],
        hl: [{ from: b(3, 0.8), to: b(4, 0), r: [0.352, 0.652, 0.3, 0.02] }] },
    ]} chips={[
      { from: b(0, 0.5), to: b(1, -0.1), t: "After the certificate: how do you get the CSC ID?" },
      { from: b(1, 0.5), to: b(2, -0.2), t: "Final exam cleared  →  eligible for New CSC registration" },
      { from: b(2, 0.5), to: b(3, -0.2), t: "TEC username = certificate number — apply with this number" },
      { from: b(3, 0.6), to: b(4, -0.2), t: "Use the portal address written in the TEC FAQ and dashboard" },
    ]}>
      {n > 0 ? (
        <AbsoluteFill style={{ background: CREAM, opacity: n, alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 22, background: O }} />
          <div style={{ width: 1380, background: "#fff", border: `5px solid ${O}`, borderRadius: 30, padding: "50px 60px", boxShadow: "0 20px 60px rgba(18,40,76,.18)", translate: `0px ${(1 - n) * 24}px` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Icon.warn size={76} color={O} />
              <div style={{ fontSize: 60, fontWeight: 900, color: NAVY, letterSpacing: -1 }}>CSC registration portal</div>
            </div>
            <div style={{ fontSize: 44, fontWeight: 800, marginTop: 26, lineHeight: 1.25 }}>Not recorded in this video.</div>
            <div style={{ fontSize: 34, fontWeight: 600, color: GREY, marginTop: 14, lineHeight: 1.35 }}>The steps inside the portal are not shown here. Follow the instructions on the portal itself.</div>
          </div>
          <div style={{ position: "absolute", right: 60, bottom: 40, fontSize: 24, fontWeight: 800, color: "#8A6A4A" }}>Service Queries</div>
        </AbsoluteFill>
      ) : null}
    </Doc>
  );
};

/* ======================================================= YF - common queries */
export const CardYF: React.FC = () => {
  const dur = tcFrames("YF");
  const b = (i: number, o = 0) => beat("YF", i, o);
  return (
    <Frame kicker="COMMON QUERIES" title="Questions people ask the most" dur={dur}>
      <Grid min={176} rows={[
        { i: <Icon.warn size={44} color={RED} />, t: "Is registration open now?", s: "No — the notice on the site says new TEC registration is temporarily suspended", from: b(1), to: dur },
        { i: <Icon.rupee size={44} color={O} />, t: "What is the TEC fee?", s: "Rs 1,300 + GST, non-refundable", from: b(2), to: dur },
        { i: <Icon.id size={44} color={O} />, t: "Who can apply for a CSC ID?", s: "10th pass, at least 18 years old", from: b(3), to: dur },
        { i: <Icon.refresh size={44} color={O} />, t: "How long is the course?", s: "40 hours, with 10 modules", from: b(4), to: dur },
        { i: <Icon.edit size={44} color={GREEN} />, t: "Attempts in the final exam?", s: "5 attempts", from: b(5), to: dur },
        { i: <Icon.mail size={44} color={O} />, t: "Need help?", s: "E-mail TEC support — the e-mail and phone number are at the top of the site", from: b(6), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= YG - recap */
export const CardYG: React.FC = () => {
  const f = useCurrentFrame();
  const dur = tcFrames("YG");
  const b = (i: number, o = 0) => beat("YG", i, o);
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 12, dur], [1, 0], clamp);
  const rows = [
    { t: "Register for TEC  →  pay the fee  →  complete the course", at: b(1, 0.3) },
    { t: "Clear all 10 assessments + final exam  →  download certificate", at: b(2, 0.3) },
    { t: "Apply for CSC registration with that certificate number", at: b(3, 0.3) },
  ];
  return (
    <AbsoluteFill style={{ background: HERO, fontFamily: FONT, color: "#fff", padding: "76px 110px", opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: O, color: "#fff", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>IN SHORT</div>
      <div style={{ opacity: a(10), fontSize: 84, fontWeight: 900, marginTop: 20, lineHeight: 1.05, letterSpacing: -2 }}>CSC ID: the process</div>
      <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 18, width: 1420 }}>
        {rows.map((r, i) => (
          <div key={r.t} style={{ opacity: a(r.at), translate: `0px ${(1 - a(r.at)) * 18}px`, background: "rgba(255,255,255,0.96)", color: INK, borderRadius: 18, padding: "18px 28px", display: "flex", gap: 20, alignItems: "center" }}>
            <div style={{ width: 56, height: 56, borderRadius: 28, background: O, color: "#fff", fontSize: 32, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>{i + 1}</div>
            <div style={{ fontSize: 36, fontWeight: 800 }}>{r.t}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: a(b(4, 0.3)), translate: `0px ${(1 - a(b(4, 0.3))) * 18}px`, marginTop: 26, width: 1420, background: "#FFE9E0", color: INK, border: `4px solid ${RED}`, borderRadius: 18, padding: "16px 26px", display: "flex", gap: 18, alignItems: "center" }}>
        <Icon.warn size={50} color={RED} />
        <div style={{ fontSize: 31, fontWeight: 800, lineHeight: 1.3 }}>New TEC registration is suspended right now — keep checking the notice on the official site.</div>
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 64, display: "flex", alignItems: "center", gap: 18, opacity: a(b(5, 0.2)) }}>
        <Icon.thumb size={52} color="#fff" />
        <div style={{ fontSize: 40, fontWeight: 900 }}>Like, share and subscribe – Service Queries</div>
      </div>
    </AbsoluteFill>
  );
};
