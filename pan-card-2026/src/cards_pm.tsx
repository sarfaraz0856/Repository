import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import TL from "./pm_timeline.json";
import TR1 from "./pm_track_Z1.json";
import TR2 from "./pm_track_Z2.json";
import TR3 from "./pm_track_Z3.json";
import TR4 from "./pm_track_Z4.json";

/* "PAN card apply on mobile" video.
   Z1-Z4 are recordings of the REAL Protean pages in a phone-size browser window (full/capture_m.js,
   full/segments_pm.js): the phone on the left shows the recording, the box on the right shows the same
   recording magnified around the highlighted area, and a short English note says what the narration says.
   Nothing on those pages is drawn here. The cards (ZA-ZI) are plain text cards; every statement on them comes
   from the official Protean pages listed in full/make_script_pm.py. All on-screen text is in English. */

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
export const pmFrames = (k: string) => Math.round(seg(k).dur * FPS);
const beat = (k: string, i: number, off = 0) => Math.round((seg(k).lines[i].start + off) * FPS);
const chunk = (k: string, i: number, c: number, off = 0) => Math.round((seg(k).lines[i].start + ((seg(k).lines[i].cs || [])[c] || 0) + off) * FPS);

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

const Frame: React.FC<{ kicker: string; title: string; children: React.ReactNode; dur: number; foot?: string }> = ({ kicker, title, children, dur, foot }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 10, dur - 10, dur], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: CREAM, fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 22, background: O }} />
      <AbsoluteFill style={{ opacity: fade, padding: "64px 110px 70px 120px" }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: O, letterSpacing: 2 }}>{kicker}</div>
        <div style={{ fontSize: 62, fontWeight: 900, marginTop: 8, letterSpacing: -1, color: NAVY }}>{title}</div>
        <div style={{ marginTop: 26, flex: 1, position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 30 }}>{children}</div>
        {foot ? <div style={{ position: "absolute", left: 120, bottom: 40, fontSize: 24, fontWeight: 700, color: "#8A6A4A" }}>{foot}</div> : null}
        <div style={{ position: "absolute", right: 60, bottom: 40, fontSize: 24, fontWeight: 800, color: "#8A6A4A" }}>Service Queries</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

type Row = { i: React.ReactNode; t: string; s?: string; from: number; to: number };
const Grid: React.FC<{ rows: Row[]; cols?: number; min?: number; big?: number; sub?: number }> = ({ rows, cols = 2, min = 176, big = 35, sub = 27 }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: 22 }}>
    {rows.map((r, k) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const on = useOn(r.from, r.to);
      return (
        <In key={k} at={r.from - 6}>
          <div style={card(on, { display: "flex", gap: 20, alignItems: "center", padding: "20px 28px", minHeight: min, height: "100%" })}>
            <div style={{ flex: "0 0 auto" }}>{r.i}</div>
            <div>
              <div style={{ fontSize: big, fontWeight: 900, lineHeight: 1.18 }}>{r.t}</div>
              {r.s ? <div style={{ fontSize: sub, color: GREY, fontWeight: 600, marginTop: 6, lineHeight: 1.3 }}>{r.s}</div> : null}
            </div>
          </div>
        </In>
      );
    })}
  </div>
);

/* ======================================================= the phone-view recordings */
type Track = { fps: number; n: number; vw: number; vh: number; mh: number; url: { at: number; url: string }[]; taps: number[]; cy: number[] };
type Note = { i: number; t: string; s?: string; warn?: boolean };

const SW = 536, SH = 916, KP = SW / 412;        // the phone screen on the video frame
const PX = 64, PY = 27, PAD = 12, STAT = 30, ADDR = 56;
const MX = 690, MW = 1166, MY = 196, MHH = 583; // the "zoomed view" box (412 x 206 css px at 2.83x)

const PhoneSeg: React.FC<{ k: string; tr: unknown; step: string; title: string; notes: Note[]; addrHl?: [number, number] }> = ({ k, tr, step, title, notes, addrHl }) => {
  const f = useCurrentFrame();
  const T = tr as Track;
  const dur = pmFrames(k);
  const fade = interpolate(f, [0, 10, dur - 10, dur], [0, 1, 1, 0], clamp);
  const t = f / FPS;
  const url = (T.url.filter((u) => u.at <= t).pop() || T.url[0]).url.replace(/^https:\/\//, "");
  const cy = T.cy[Math.min(T.cy.length - 1, f)] ?? T.vh / 2;
  const ah = addrHl ? win(f, addrHl[0], addrHl[1], 8, 8) : 0;
  const pulse = 0.5 + 0.5 * Math.sin(f / 4.5);
  const starts = notes.map((n) => beat(k, n.i, -0.12));
  return (
    <AbsoluteFill style={{ background: CREAM, fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 14, background: O }} />
      <AbsoluteFill style={{ opacity: fade }}>
        {/* phone */}
        <div style={{ position: "absolute", left: PX, top: PY, width: SW + 2 * PAD, height: SH + STAT + ADDR + 2 * PAD, background: "#15181D", borderRadius: 46, boxShadow: "0 24px 60px rgba(18,40,76,.35)" }} />
        <div style={{ position: "absolute", left: PX + PAD, top: PY + PAD, width: SW, height: SH + STAT + ADDR, borderRadius: 34, overflow: "hidden", background: "#fff" }}>
          <div style={{ height: STAT, background: "#15181D", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 13, height: 13, borderRadius: 7, background: "#30353D" }} />
          </div>
          <div style={{ height: ADDR, background: "#fff", borderBottom: "1px solid #DADCE0", display: "flex", alignItems: "center", gap: 12, padding: "0 14px" }}>
            <div style={{ flex: 1, minWidth: 0, height: 40, borderRadius: 20, background: "#F1F3F4", display: "flex", alignItems: "center", gap: 8, padding: "0 14px", boxShadow: ah > 0 ? `0 0 0 ${3 + 2 * pulse}px rgba(225,29,46,${ah})` : undefined }}>
              <Icon.lock size={20} color="#5F6368" />
              <div style={{ fontSize: 21, fontWeight: 500, color: "#202124", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: "Inter, Arial, sans-serif" }}>{url}</div>
            </div>
            <div style={{ width: 26, height: 26, border: "2.5px solid #5F6368", borderRadius: 6, fontSize: 15, fontWeight: 800, color: "#5F6368", display: "flex", alignItems: "center", justifyContent: "center" }}>1</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {[0, 1, 2].map((d) => <div key={d} style={{ width: 5, height: 5, borderRadius: 3, background: "#5F6368" }} />)}
            </div>
          </div>
          <div style={{ position: "relative", width: SW, height: SH }}>
            <OffthreadVideo src={staticFile(`pm/${k}.phone.mp4`)} muted style={{ width: SW, height: SH, display: "block" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: (cy - T.mh / 2) * KP, height: T.mh * KP, border: "3px solid rgba(232,89,12,.55)", background: "rgba(232,89,12,.04)", boxSizing: "border-box" }} />
          </div>
        </div>

        {/* heading */}
        <div style={{ position: "absolute", left: MX, top: 36, width: MW }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ background: O, color: "#fff", fontSize: 26, fontWeight: 900, letterSpacing: 2, padding: "6px 18px", borderRadius: 10 }}>{step}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 24, fontWeight: 800, color: "#8A6A4A" }}>
              <Icon.globe size={30} color="#8A6A4A" />
              <span>Official site · mobile view</span>
            </div>
            <div style={{ marginLeft: "auto", fontSize: 24, fontWeight: 800, color: "#8A6A4A" }}>Service Queries</div>
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, color: NAVY, letterSpacing: -1, marginTop: 8, lineHeight: 1.1 }}>{title}</div>
        </div>

        {/* zoomed view */}
        <div style={{ position: "absolute", left: MX - 6, top: MY - 6, width: MW + 12, height: MHH + 12, borderRadius: 24, background: O, boxShadow: "0 18px 46px rgba(18,40,76,.25)" }} />
        <div style={{ position: "absolute", left: MX, top: MY, width: MW, height: MHH, borderRadius: 18, overflow: "hidden", background: "#fff" }}>
          <OffthreadVideo src={staticFile(`pm/${k}.mag.mp4`)} muted style={{ width: MW, height: MHH, display: "block" }} />
        </div>
        <div style={{ position: "absolute", left: MX + 18, top: MY - 22, background: O, color: "#fff", fontSize: 22, fontWeight: 900, letterSpacing: 1.5, padding: "5px 16px", borderRadius: 9, boxShadow: "0 4px 12px rgba(0,0,0,.2)" }}>ZOOMED VIEW</div>

        {/* note */}
        {notes.map((n, q) => {
          const a = starts[q], z = q + 1 < notes.length ? starts[q + 1] : dur;
          const o = win(f, a, z + 4, 9, 6);
          if (o <= 0) return null;
          return (
            <div key={q} style={{ position: "absolute", left: MX - 6, top: 812, width: MW + 12, height: 232, opacity: o, translate: `0px ${(1 - Math.min(1, (f - a) / 9)) * 16}px`, background: n.warn ? "#FFE9E0" : "#fff", border: `3px solid ${n.warn ? RED : "rgba(18,40,76,.16)"}`, borderLeft: `16px solid ${n.warn ? RED : NAVY}`, borderRadius: 20, boxSizing: "border-box", padding: "0 34px", display: "flex", flexDirection: "column", justifyContent: "center", boxShadow: "0 12px 30px rgba(18,40,76,.12)" }}>
              <div style={{ fontSize: n.t.length > 46 ? 40 : 46, fontWeight: 900, lineHeight: 1.18, color: INK }}>{n.t}</div>
              {n.s ? <div style={{ fontSize: 29, fontWeight: 700, color: GREY, marginTop: 8, lineHeight: 1.25 }}>{n.s}</div> : null}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PhoneZ1: React.FC = () => (
  <PhoneSeg k="Z1" tr={TR1} step="STEP 1" title="Open the official site" addrHl={[beat("Z1", 1, 0.1), beat("Z1", 2, -0.3)]} notes={[
    { i: 0, t: "Open the official Protean site in your mobile browser" },
    { i: 1, t: "tinpan.proteantech.in", s: "The address is at the top — the link is in the description" },
    { i: 2, t: "New forms are now in use for a new PAN", s: "Notice on the official page" },
    { i: 3, t: "Indian citizens: Form No. 93" },
    { i: 4, t: "Scroll down to the Form No. 93 section" },
    { i: 5, t: "Only if you have never had a PAN" },
    { i: 6, t: "One person, one PAN", s: "Having two PANs is illegal" },
    { i: 7, t: "Links: Guidelines · Documents · Apply" },
  ]} />
);

export const PhoneZ2: React.FC = () => (
  <PhoneSeg k="Z2" tr={TR2} step="STEP 2" title="Check the documents list" notes={[
    { i: 0, t: "Tap “Documents to be Submitted”" },
    { i: 1, t: "Three proofs: Identity · Address · Date of birth", s: "Swipe the table sideways to see the columns" },
    { i: 2, t: "Aadhaar card", s: "Proof of identity: Yes  ·  Proof of address: Yes" },
    { i: 3, t: "Aadhaar card — Date of birth: No", warn: true },
    { i: 4, t: "For date of birth: passport, driving licence or voter ID" },
    { i: 5, t: "Class 10 mark sheet also works for date of birth" },
    { i: 6, t: "Electricity bill or bank statement: address proof", s: "Not more than three months old" },
  ]} />
);

export const PhoneZ3: React.FC = () => (
  <PhoneSeg k="Z3" tr={TR3} step="STEP 3" title="Fill the online form" notes={[
    { i: 0, t: "Tap Apply — the Online PAN application page opens" },
    { i: 1, t: "The “New Application” tab is selected" },
    { i: 2, t: "Tap “Select PAN Application Type”" },
    { i: 3, t: "Select: New PAN – Form No. 93 (Indian Citizen)" },
    { i: 4, t: "First name · Middle name · Last name / Surname" },
    { i: 5, t: "Initials in your Aadhaar name?", s: "Write the full name here, without initials" },
    { i: 6, t: "The name as per Aadhaar is printed on the PAN card" },
    { i: 7, t: "No titles before the name", s: "Shri, Dr., Kumari" },
    { i: 8, t: "Date of birth · Email ID · Mobile number" },
    { i: 9, t: "Use your own email ID", s: "The token number is sent to this email" },
    { i: 10, t: "Tick the consent box" },
    { i: 11, t: "Complete the captcha, then tap Submit" },
    { i: 12, t: "Not submitted in this video", s: "Submitting creates a real application", warn: true },
  ]} />
);

export const PhoneZ4: React.FC = () => (
  <PhoneSeg k="Z4" tr={TR4} step="STEP 4" title="Find your AO code" notes={[
    { i: 0, t: "The AO code is compulsory in the form" },
    { i: 1, t: "The AO code has four parts", s: "Area code · AO type · Range code · AO number" },
    { i: 2, t: "AO code lists: Excel files, region-wise" },
    { i: 3, t: "Find your city in the file for your region" },
    { i: 4, t: "The form also has an option to search the AO code" },
  ]} />
);

/* ======================================================= ZA - intro */
export const CardZA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = pmFrames("ZA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const steps = [
    { n: "1", t: "Documents ready", s: "On the phone itself", at: chunk("ZA", 2, 0, 0.2) },
    { n: "2", t: "Fee", s: "From Protean's fee table", at: chunk("ZA", 2, 1, 0.1) },
    { n: "3", t: "Fill the form", s: "Form No. 93, step by step", at: chunk("ZA", 2, 2, 0.1) },
  ];
  const rec = a(beat("ZA", 1, 0.8));
  return (
    <AbsoluteFill style={{ background: HERO, fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: O, color: "#fff", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>NEW PAN CARD</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 100, fontWeight: 900, lineHeight: 1.04, marginTop: 26, letterSpacing: -2 }}>
        Apply from
        <br />
        Your Mobile
      </div>
      <div style={{ opacity: rec, translate: `0px ${(1 - rec) * 18}px`, marginTop: 40, display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 800, width: 900, lineHeight: 1.3 }}>
        <Icon.phone size={48} color="#FFD9BF" />
        <span>Protean's official site, recorded in mobile view</span>
      </div>
      <div style={{ position: "absolute", right: 90, top: 250, width: 640, display: "flex", flexDirection: "column", gap: 22 }}>
        {steps.map((s) => (
          <div key={s.n} style={{ opacity: a(s.at), translate: `${(1 - a(s.at)) * 50}px 0px`, background: "#fff", color: INK, borderRadius: 22, padding: "22px 26px", display: "flex", gap: 22, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.3)" }}>
            <div style={{ width: 74, height: 74, borderRadius: 37, background: O, color: "#fff", fontSize: 42, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>{s.n}</div>
            <div>
              <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.1 }}>{s.t}</div>
              <div style={{ fontSize: 25, fontWeight: 700, color: GREY, marginTop: 4 }}>{s.s}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ======================================================= ZB - files ready on the phone */
export const CardZB: React.FC = () => {
  const dur = pmFrames("ZB");
  const b = (i: number, o = 0) => beat("ZB", i, o);
  return (
    <Frame kicker="BEFORE YOU START" title="Get the files ready on your phone" dur={dur} foot="Scan limits: Protean's article on scanning and uploading PAN documents">
      <In at={b(1) - 6} style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: NAVY }}>Scan-and-upload mode: photo, signature and copies of the documents are uploaded</div>
      </In>
      <Grid min={178} big={36} rows={[
        { i: <Icon.photo size={50} color={O} />, t: "Photo", s: "A clear picture with the full face visible", from: b(2), to: b(3) },
        { i: <Icon.sign size={50} color={O} />, t: "Signature", s: "Sign on plain white paper with a black pen, then take a photo of it", from: b(3), to: b(4) },
        { i: <Icon.doc size={50} color={GREEN} />, t: "Photo and signature: JPEG", s: "Each file under 50 KB", from: b(4), to: b(5) },
        { i: <Icon.doc size={50} color={GREEN} />, t: "Document copy: PDF", s: "Every page under 300 KB", from: b(5), to: b(6) },
        { i: <Icon.edit size={50} color={O} />, t: "Crop and reduce the file", s: "Any photo resize app will do", from: b(6), to: b(7) },
        { i: <Icon.warn size={50} color={RED} />, t: "The upload page is final", s: "Follow the limit shown on the upload page", from: b(7), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= ZC - fee */
export const CardZC: React.FC = () => {
  const f = useCurrentFrame();
  const dur = pmFrames("ZC");
  const b = (i: number, o = 0) => beat("ZC", i, o);
  const big = [
    { t: "Physical PAN card", v: "Rs 101", from: b(1), to: b(2) },
    { t: "Only e-PAN", v: "Rs 66", from: b(2), to: b(3) },
  ];
  return (
    <Frame kicker="FEE" title="Fee in the online paperless mode" dur={dur} foot="Source: Protean's fee table for PAN applications">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
        {big.map((r) => {
          const on = win(f, r.from, r.to);
          return (
            <In key={r.t} at={r.from - 6}>
              <div style={card(on, { padding: "30px 38px", minHeight: 300, display: "flex", flexDirection: "column", justifyContent: "center" })}>
                <div style={{ fontSize: 38, fontWeight: 800, color: GREY }}>{r.t}</div>
                <div style={{ fontSize: 140, fontWeight: 900, color: NAVY, letterSpacing: -3, lineHeight: 1.05 }}>{r.v}</div>
              </div>
            </In>
          );
        })}
      </div>
      <div style={{ marginTop: 26 }}>
        <Grid min={170} big={37} sub={28} rows={[
          { i: <Icon.rupee size={48} color={O} />, t: "e-Sign charge: Rs 5.90", s: "If e-KYC or e-Sign is selected", from: b(3), to: b(4) },
          { i: <Icon.check size={48} color={GREEN} />, t: "Fees include tax", s: "The amount on the payment page is final", from: b(4), to: dur },
        ]} />
      </div>
    </Frame>
  );
};

/* ======================================================= ZD - token number and document mode */
export const CardZD: React.FC = () => {
  const dur = pmFrames("ZD");
  const b = (i: number, o = 0) => beat("ZD", i, o);
  return (
    <Frame kicker="AFTER SUBMIT" title="Token number and document mode" dur={dur} foot="The screens after the token number are not recorded in this video">
      <Grid min={200} big={37} rows={[
        { i: <Icon.id size={50} color={O} />, t: "A token number is generated", s: "Shown on the screen and sent to your email", from: b(0), to: b(1) },
        { i: <Icon.refresh size={50} color={O} />, t: "Finish later with the token", s: "The rest of the form can be completed later", from: b(1), to: b(2) },
        { i: <Icon.upload size={50} color={O} />, t: "Select the document mode", s: "How you will submit the documents", from: b(2), to: b(3) },
        { i: <Icon.check size={50} color={GREEN} />, t: "e-KYC and e-Sign: paperless", s: "No papers have to be sent", from: b(3), to: b(4) },
        { i: <Icon.mailbox size={50} color={O} />, t: "Physical mode: send to Pune", s: "Signed acknowledgement and proofs, within 15 days", from: b(4), to: b(5) },
        { i: <Icon.warn size={50} color={RED} />, t: "Aadhaar number is compulsory", s: "In Form No. 93", from: b(5), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= ZE - the rest of the form */
export const CardZE: React.FC = () => {
  const dur = pmFrames("ZE");
  const b = (i: number, o = 0) => beat("ZE", i, o);
  return (
    <Frame kicker="REST OF THE FORM" title="What the form asks next" dur={dur}>
      <Grid min={290} big={44} sub={31} rows={[
        { i: <Icon.id size={54} color={O} />, t: "Gender · Aadhaar number · Address", from: b(0), to: b(1) },
        { i: <Icon.bank size={54} color={O} />, t: "Source of income · Father's name · Mother's name", from: b(1), to: b(2) },
        { i: <Icon.card size={54} color={O} />, t: "Parent's name on the card", s: "Select which parent's name is printed on the PAN card", from: b(2), to: b(3) },
        { i: <Icon.edit size={54} color={GREEN} />, t: "Fill in English only", s: "Fields marked with a star (*) are compulsory", from: b(3), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= ZF - confirmation, payment, e-Sign, acknowledgement */
export const CardZF: React.FC = () => {
  const dur = pmFrames("ZF");
  const b = (i: number, o = 0) => beat("ZF", i, o);
  return (
    <Frame kicker="FINAL STEPS" title="Check, pay and e-Sign" dur={dur}>
      <Grid min={200} big={37} rows={[
        { i: <Icon.search size={50} color={O} />, t: "Confirmation screen", s: "Check every detail once again", from: b(0), to: b(1) },
        { i: <Icon.rupee size={50} color={O} />, t: "Payment in the paperless mode", s: "Debit card, credit card or net banking", from: b(1), to: b(2) },
        { i: <Icon.phone size={50} color={O} />, t: "e-Sign: OTP", s: "Comes to the mobile number linked with Aadhaar", from: b(2), to: b(3) },
        { i: <Icon.shield size={50} color={RED} />, t: "Never share the OTP", s: "Not with anyone", from: b(3), to: b(4) },
        { i: <Icon.mail size={50} color={GREEN} />, t: "Acknowledgement", s: "On the screen and in your email after payment", from: b(4), to: b(5) },
        { i: <Icon.download size={50} color={GREEN} />, t: "15-digit acknowledgement number", s: "Keep it saved", from: b(5), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= ZG - status and delivery */
export const CardZG: React.FC = () => {
  const dur = pmFrames("ZG");
  const b = (i: number, o = 0) => beat("ZG", i, o);
  return (
    <Frame kicker="AFTER APPLYING" title="Status and delivery" dur={dur}>
      <Grid min={290} big={42} sub={31} rows={[
        { i: <Icon.search size={54} color={O} />, t: "Track the status after 3 days", s: "With the acknowledgement number", from: b(0), to: b(1) },
        { i: <Icon.phone size={54} color={O} />, t: "Call centre: 020-2721 8080", s: "Protean – you can also call for the status", from: b(1), to: b(2) },
        { i: <Icon.mailbox size={54} color={GREEN} />, t: "Dispatch: normally two weeks", s: "If everything in the application is in order", from: b(2), to: b(3) },
        { i: <Icon.mail size={54} color={GREEN} />, t: "e-PAN by email", s: "Comes to your email ID as a PDF", from: b(3), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= ZH - common queries */
export const CardZH: React.FC = () => {
  const dur = pmFrames("ZH");
  const b = (i: number, o = 0) => beat("ZH", i, o);
  return (
    <Frame kicker="COMMON QUERIES" title="Questions people ask the most" dur={dur}>
      <Grid min={200} big={37} rows={[
        { i: <Icon.phone size={46} color={O} />, t: "Does the site work on mobile?", s: "Yes — it opens in a mobile browser, as shown", from: b(1), to: dur },
        { i: <Icon.rupee size={46} color={O} />, t: "What is the fee?", s: "Paperless mode: Rs 101 for the physical card, Rs 66 for only the e-PAN", from: b(2), to: dur },
        { i: <Icon.cake size={46} color={RED} />, t: "Is Aadhaar a date of birth proof?", s: "No — the official list says “No” against Aadhaar", from: b(3), to: dur },
        { i: <Icon.mailbox size={46} color={GREEN} />, t: "How long does the PAN card take?", s: "It is normally dispatched in two weeks", from: b(4), to: dur },
        { i: <Icon.refresh size={46} color={O} />, t: "Form left midway?", s: "Complete it in Resume Application with the token number", from: b(5), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= ZI - recap */
export const CardZI: React.FC = () => {
  const f = useCurrentFrame();
  const dur = pmFrames("ZI");
  const b = (i: number, o = 0) => beat("ZI", i, o);
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 12, dur], [1, 0], clamp);
  const rows = [
    { t: "Get the documents and photo ready on your phone", at: b(0, 0.6) },
    { t: "Official Protean site  →  Form No. 93  →  fill the details", at: b(1, 0.3) },
    { t: "Save the token number and the acknowledgement number", at: b(2, 0.3) },
  ];
  return (
    <AbsoluteFill style={{ background: HERO, fontFamily: FONT, color: "#fff", padding: "76px 110px", opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: O, color: "#fff", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>IN SHORT</div>
      <div style={{ opacity: a(10), fontSize: 84, fontWeight: 900, marginTop: 20, lineHeight: 1.05, letterSpacing: -2 }}>PAN card from your mobile</div>
      <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 22, width: 1500 }}>
        {rows.map((r, i) => (
          <div key={r.t} style={{ opacity: a(r.at), translate: `0px ${(1 - a(r.at)) * 18}px`, background: "rgba(255,255,255,0.96)", color: INK, borderRadius: 18, padding: "22px 28px", display: "flex", gap: 20, alignItems: "center" }}>
            <div style={{ width: 60, height: 60, borderRadius: 30, background: O, color: "#fff", fontSize: 34, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>{i + 1}</div>
            <div style={{ fontSize: 40, fontWeight: 800 }}>{r.t}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 64, display: "flex", alignItems: "center", gap: 18, opacity: a(b(3, 0.2)) }}>
        <Icon.thumb size={52} color="#fff" />
        <div style={{ fontSize: 40, fontWeight: 900 }}>Like, share and subscribe – Service Queries</div>
      </div>
    </AbsoluteFill>
  );
};
