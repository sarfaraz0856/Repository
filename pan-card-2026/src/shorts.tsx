import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT } from "./ui";
import TL from "./sh_timeline.json";

/* Two YouTube Shorts (1080x1920) cut from the full "PAN Card Online Apply (Form 93)" video.
   The moving picture in the middle is footage of that full video (public/sh_src.mp4 = the release file,
   muted and scaled; `t` is the second it starts from, `ox` which part of the width is shown).
   Nothing is drawn on top of the footage: the step text sits in its own card below it.
   All on-screen text is English and repeats only what the full video says. */

const FPS = 30;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#F28C1E", NAVY = "#0B1B3A", CREAM = "#FFF6E3", GREEN = "#0B7A3E";
type Seg = { dur: number; lines: { start: number; end: number }[] };
const seg = (k: string) => (TL as unknown as Record<string, Seg>)[k];
export const shFrames = (k: string) => Math.round(seg(k).dur * FPS);

type Item = { t?: number; ox?: number; n?: string; text: React.ReactNode; panel?: React.ReactNode };

const Clip: React.FC<{ t: number; ox: number; dur: number }> = ({ t, ox, dur }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 6], [0, 1], clamp);
  const z = interpolate(f, [0, dur], [1, 1.04], clamp);
  return <OffthreadVideo muted src={staticFile("sh_src.mp4")} startFrom={Math.round(t * FPS)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: `${ox}% 50%`, opacity: o, scale: String(z) }} />;
};

const EndCard: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame() - at;
  const p = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: ease });
  const b = Math.sin(f / 5) * 16;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg,${NAVY} 0%,#17376F 100%)`, opacity: p, alignItems: "center", color: "#fff" }}>
      <div style={{ marginTop: 430, background: O, color: "#fff", fontWeight: 900, fontSize: 44, letterSpacing: 3, padding: "12px 34px", borderRadius: 16 }}>FULL VIDEO</div>
      <div style={{ marginTop: 50, fontSize: 104, fontWeight: 900, lineHeight: 1.08, textAlign: "center", scale: String(0.9 + 0.1 * p) }}>Watch the<br />full video</div>
      <div style={{ marginTop: 44, fontSize: 60, fontWeight: 800, color: "#FFE48A" }}>Link below</div>
      <svg width={200} height={240} viewBox="0 0 200 240" style={{ marginTop: 30, translate: `0px ${b}px` }}>
        <path d="M100 10 V190 M30 125 L100 200 L170 125" fill="none" stroke={O} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", bottom: 330, fontSize: 40, fontWeight: 800, opacity: 0.9 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

const Short: React.FC<{ k: string; kicker: string; title: React.ReactNode; items: Item[]; steps: number }> = ({ k, kicker, title, items, steps }) => {
  const f = useCurrentFrame();
  const S = seg(k);
  const st = (i: number) => (i === 0 ? 0 : Math.round((S.lines[i].start - 0.12) * FPS));
  const endAt = st(items.length);
  let cur = 0;
  for (let i = 0; i < items.length; i++) if (f >= st(i)) cur = i;
  const it = items[cur];
  const lp = interpolate(f - st(cur), [0, 10], [0, 1], { ...clamp, easing: ease });
  const done = items.slice(0, cur + 1).filter((x) => x.n).length;
  return (
    <AbsoluteFill style={{ background: CREAM, fontFamily: FONT, color: NAVY }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 22, background: O }} />
      <div style={{ position: "absolute", left: 50, right: 50, top: 150, textAlign: "center" }}>
        <div style={{ display: "inline-block", background: O, color: "#fff", fontWeight: 900, fontSize: 36, letterSpacing: 3, padding: "8px 26px", borderRadius: 12 }}>{kicker}</div>
        <div style={{ fontSize: 82, fontWeight: 900, lineHeight: 1.08, marginTop: 22, letterSpacing: -1 }}>{title}</div>
      </div>
      <div style={{ position: "absolute", left: 40, top: 500, width: 1000, height: 750, borderRadius: 30, overflow: "hidden", background: "#fff", border: "8px solid #fff", boxShadow: "0 24px 60px rgba(120,80,0,.28)" }}>
        {items.map((x, i) => {
          const d = (i + 1 < items.length ? st(i + 1) : endAt) - st(i);
          return (
            <Sequence key={i} from={st(i)} durationInFrames={d + 8} layout="none">
              {x.panel ? <AbsoluteFill style={{ background: "#fff" }}>{x.panel}</AbsoluteFill> : <Clip t={x.t || 0} ox={x.ox ?? 50} dur={d} />}
            </Sequence>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 40, top: 1290, width: 1000, minHeight: 250, background: "#fff", borderRadius: 30, border: `6px solid ${O}`, padding: "30px 36px", display: "flex", alignItems: "center", gap: 30, opacity: lp, translate: `0px ${(1 - lp) * 26}px`, boxShadow: "0 14px 36px rgba(120,80,0,.18)" }}>
        {it.n && <div style={{ width: 150, height: 150, borderRadius: 75, background: O, color: "#fff", flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}><span style={{ fontSize: 26, fontWeight: 800, letterSpacing: 2 }}>STEP</span><span style={{ fontSize: 84, fontWeight: 900 }}>{it.n}</span></div>}
        <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.18, flex: 1, textAlign: it.n ? "left" : "center" }}>{it.text}</div>
      </div>
      {steps > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1580, display: "flex", justifyContent: "center", gap: 18 }}>
          {Array.from({ length: steps }).map((_, i) => <div key={i} style={{ width: 70, height: 16, borderRadius: 8, background: i < done ? O : "#EBD9B4" }} />)}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1630, textAlign: "center", fontSize: 34, fontWeight: 800, color: "#8A6B2E" }}>Service Queries</div>
      {f >= endAt && <EndCard at={endAt} />}
    </AbsoluteFill>
  );
};

const B: React.FC<{ children: React.ReactNode; c?: string }> = ({ children, c = O }) => <span style={{ color: c }}>{children}</span>;

export const Short1: React.FC = () => (
  <Short k="S1" kicker="FORM 93 · INDIAN CITIZEN" steps={6} title={<>PAN Card<br />Online Apply</>} items={[
    { t: 47, ox: 45, text: <>The full process in <B>6 steps</B></> },
    { t: 43.2, ox: 40, n: "1", text: <>Open the official <B>Protean</B> website</> },
    { t: 133.6, ox: 18, n: "2", text: <>Choose <B>Form No. 93</B> – Indian Citizen</> },
    { t: 142.8, ox: 50, n: "3", text: <>Fill name, date of birth, email, mobile – <B>Submit</B></> },
    { t: 197, ox: 25, text: <>Note your <B>token number</B></> },
    { t: 283, ox: 18, n: "4", text: <>Fill the rest: address, <B>AO code</B>, documents</> },
    { t: 438.5, ox: 25, n: "5", text: <>Upload photo, signature and documents</> },
    { t: 464, ox: 25, n: "6", text: <>Pay the fee and <B>e-Sign</B> with Aadhaar OTP</> },
    { t: 509, ox: 15, text: <>Save the <B>15-digit acknowledgement number</B> – status is checked with it</> },
  ]} />
);

const PhotoPanel: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 70, fontFamily: FONT }}>
    <div style={{ width: 270, height: 378, borderRadius: 18, background: "#E3ECFA", border: `8px solid ${NAVY}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={150} height={170} viewBox="0 0 150 170"><circle cx={75} cy={52} r={40} fill={NAVY} /><path d="M5 170 C5 110 145 110 145 170 Z" fill={NAVY} /></svg>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
      <div style={{ fontSize: 54, fontWeight: 900, color: NAVY }}>Photo</div>
      {["Format: JPEG", "Under 50 KB"].map((t) => <div key={t} style={{ background: GREEN, color: "#fff", fontSize: 46, fontWeight: 800, padding: "12px 28px", borderRadius: 14 }}>{t}</div>)}
    </div>
  </AbsoluteFill>
);

export const Short2: React.FC = () => (
  <Short k="S2" kicker="PAN CARD APPLY" steps={0} title={<>Documents<br />&amp; Fees</>} items={[
    { t: 66, ox: 50, text: <>Keep these <B>ready</B> before you apply</> },
    { t: 69.5, ox: 45, text: <>3 proofs: <B>Identity · Address · Date of Birth</B></> },
    { t: 73.2, ox: 25, text: <>Aadhaar card: Identity <B c={GREEN}>✔</B> Address <B c={GREEN}>✔</B></> },
    { t: 76.6, ox: 25, text: <>Aadhaar is <B c="#C62828">not</B> in the Date of Birth proof list</> },
    { t: 382, ox: 70, text: <>Birth certificate, 10th marksheet or passport</> },
    { panel: <PhotoPanel />, text: <>Photo: <B>JPEG</B>, under <B>50 KB</B></> },
    { t: 106.5, ox: 75, text: <>Physical PAN card: up to <B>₹107</B></> },
    { t: 111.5, ox: 20, text: <>Only e-PAN (paperless): <B>₹66</B></> },
    { t: 468, ox: 25, text: <>The fee shown on the site is <B>final</B></> },
  ]} />
);
