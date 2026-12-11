import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import { SamplePan } from "./cards_dl";
import TL from "./mf_timeline.json";

/* Explainer cards for the long "minor (child) PAN card - full step by step" video.
   All on-screen text is in English. The form pictures are real pages of the official Form 93 PDF
   published by Protean (tinpan.proteantech.in); the PAN card drawing is the SAMPLE illustration
   from cards_dl and the names on it are fictional. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#F27A12";
const INK = "#16202E";
const GREEN = "#0B7A3E";
const RED = "#C62828";
const FPS = 30;

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const mfFrames = (k: string) => Math.round(seg(k).dur * FPS);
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

/* ---------- a page of the real Form 93 PDF, with the fields marked as they are explained ---------- */
type MarkDef = { from: number; to: number; top: number; height: number; label: string; red?: boolean; br?: boolean };
type NoteDef = { from: number; to: number; text: React.ReactNode; red?: boolean };

const FormCard: React.FC<{ seg: string; src: string; kicker: string; title: string; marks: MarkDef[]; notes?: NoteDef[] }> = ({ seg: k, src, kicker, title, marks, notes = [] }) => {
  const dur = mfFrames(k);
  return (
    <Frame kicker={kicker} title={title} dur={dur}>
      <div style={{ position: "relative", height: "calc(100% - 20px)", borderRadius: 18, border: `3px solid ${O}`, background: "#fff", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div style={{ position: "relative", width: "100%" }}>
          <Img src={staticFile(src)} style={{ width: "100%", display: "block" }} />
          {marks.map((m, i) => <Mark key={i} {...m} />)}
        </div>
        {notes.map((n, i) => <Note key={i} {...n} />)}
      </div>
    </Frame>
  );
};
const Mark: React.FC<MarkDef> = ({ from, to, top, height, label, red, br }) => {
  const on = useOn(from, to);
  if (on <= 0.01) return null;
  const col = red ? RED : GREEN;
  return (
    <div style={{ position: "absolute", left: "0.5%", right: "0.5%", top: `${top}%`, height: `${height}%`, border: `5px solid ${col}`, borderRadius: 10, background: `${red ? "rgba(198,40,40" : "rgba(11,122,62"},0.09)`, opacity: on }}>
      <div style={{ position: "absolute", right: 8, ...(br ? { bottom: -6 } : { top: -6 }), background: col, color: "#fff", fontSize: 24, fontWeight: 800, padding: "4px 14px", borderRadius: 8 }}>{label}</div>
    </div>
  );
};
const Note: React.FC<NoteDef> = ({ from, to, text, red }) => {
  const on = useOn(from, to);
  if (on <= 0.01) return null;
  return (
    <div style={{ position: "absolute", left: 26, right: 26, bottom: 24, opacity: on, translate: `0px ${(1 - on) * 16}px` }}>
      <div style={{ background: "#fff", border: `4px solid ${red ? RED : O}`, borderRadius: 18, boxShadow: "0 16px 40px rgba(0,0,0,.18)", padding: "18px 26px", display: "flex", gap: 18, alignItems: "center" }}>
        {red ? <Icon.warn size={48} color={RED} /> : <Icon.check size={48} color={GREEN} />}
        <div style={{ fontSize: 31, fontWeight: 800, lineHeight: 1.25 }}>{text}</div>
      </div>
    </div>
  );
};

/* ---------- a plain list of rows that light up one by one ---------- */
const RowList: React.FC<{ rows: { i: React.ReactNode; t: string; s: string; from: number; to: number }[]; gap?: number; min?: number }> = ({ rows, gap = 26, min = 150 }) => (
  <div style={{ display: "flex", flexDirection: "column", gap }}>
    {rows.map((r, k) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const on = useOn(r.from, r.to);
      return (
        <In key={k} at={r.from - 6}>
          <div style={card(on, { display: "flex", gap: 22, alignItems: "center", padding: "22px 30px", minHeight: min })}>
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

/* ======================================================= NA - intro */
export const CardNA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = mfFrames("NA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Under 18 can apply", at: chunk("NA", 0, 1, 0.1) },
    { t: "Online, from home", at: chunk("NA", 0, 3, 0.2), dark: true },
    { t: "Every part of Form 93", at: beat("NA", 2, 0.4) },
    { t: "Documents", at: chunk("NA", 2, 1, 0.1) },
    { t: "AO code", at: chunk("NA", 2, 2, 0.1) },
    { t: "Fees", at: chunk("NA", 2, 3, 0.2) },
  ];
  const cardIn = a(beat("NA", 0, 0.4));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>PROTEAN (NSDL) OFFICIAL WEBSITE</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 112, fontWeight: 900, lineHeight: 1.02, marginTop: 26, letterSpacing: -2 }}>
        Minor PAN Card
        <br />
        Full Process
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 38, width: 900 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "dark" in c ? INK : "#fff", color: "dark" in c ? "#fff" : INK, fontWeight: 800, fontSize: 31, padding: "11px 24px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 70, top: 215, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SamplePan scale={0.96} rotate={5} />
        <div style={{ position: "absolute", left: 10, right: -14, bottom: -150, background: "#fff", borderRadius: 20, padding: "22px 28px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", rotate: "-2deg", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 33, fontWeight: 900 }}>
            <Icon.cake size={44} color={O} />
            <span>Minor = <span style={{ color: O }}>under 18</span></span>
          </div>
          <div style={{ fontSize: 25, fontWeight: 700, color: "#5B6676", marginTop: 6 }}>The parent or guardian fills the form</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ======================================================= NB - how a minor's PAN works */
export const CardNB: React.FC = () => {
  const dur = mfFrames("NB");
  const b = (i: number, o = 0) => beat("NB", i, o);
  const Tile: React.FC<{ from: number; to: number; icon: React.ReactNode; t: string; s: string }> = ({ from, to, icon, t, s }) => {
    const on = useOn(from, to);
    return (
      <div style={card(on, { flex: 1, display: "flex", gap: 20, alignItems: "center", padding: "24px 28px", minHeight: 190 })}>
        {icon}
        <div>
          <div style={{ fontSize: 35, fontWeight: 900, lineHeight: 1.15 }}>{t}</div>
          <div style={{ fontSize: 25, color: "#5B6676", fontWeight: 600, marginTop: 5, lineHeight: 1.3 }}>{s}</div>
        </div>
      </div>
    );
  };
  return (
    <Frame kicker="BEFORE YOU START" title="How a minor's PAN works" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <In at={b(1, 0.1)}>
          <div style={card(useOn(b(1), b(2)), { display: "flex", gap: 22, alignItems: "center", padding: "22px 30px", minHeight: 142 })}>
            <Icon.shield size={58} color={O} />
            <div>
              <div style={{ fontSize: 35, fontWeight: 900 }}>Income Tax Act 2025, Section 303</div>
              <div style={{ fontSize: 26, color: "#5B6676", fontWeight: 600, marginTop: 4 }}>A minor may be represented through a Representative Assessee</div>
            </div>
          </div>
        </In>
        <div style={{ display: "flex", gap: 20 }}>
          <In at={b(2, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(2)} to={b(3)} icon={<Icon.card size={58} color={O} />} t="PAN in the child's name" s="The card carries the child's own name" /></In>
          <In at={b(3, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(3)} to={b(4)} icon={<Icon.id size={56} color={O} />} t="Parent fills the form" s="That parent is the Representative Assessee" /></In>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <In at={b(4, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(4)} to={b(5)} icon={<Icon.doc size={54} color={GREEN} />} t="Child's own details" s="Name, date of birth and Aadhaar of the child" /></In>
          <In at={b(5, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(5)} to={b(6)} icon={<Icon.bank size={56} color={GREEN} />} t="Where it is used" s="Investments or bank work in the child's name" /></In>
        </div>
        <In at={b(6, 0.2)}>
          <div style={{ background: RED, color: "#fff", borderRadius: 18, padding: "16px 28px", fontSize: 31, fontWeight: 800, display: "flex", alignItems: "center", gap: 16 }}>
            <Icon.warn size={44} color="#fff" />
            One PAN per person – holding more than one PAN is illegal
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ======================================================= NC - document checklist */
export const CardNC: React.FC = () => {
  const dur = mfFrames("NC");
  const b = (i: number, o = 0) => beat("NC", i, o);
  const items = [
    { i: <Icon.id size={54} color={O} />, t: "Child's Aadhaar card", s: "Proof of identity and address of the applicant", at: b(1, 0.1) },
    { i: <Icon.doc size={54} color={GREEN} />, t: "Parent's identity + address proof", s: "Aadhaar, voter ID or any document from the official list", at: chunk("NC", 1, 1, 0.1) },
    { i: <Icon.cake size={54} color={GREEN} />, t: "Proof of date of birth", s: "Municipal birth certificate is a must for births on or after 01.10.2023", at: chunk("NC", 1, 2, 0.1) },
    { i: <Icon.photo size={54} color={RED} />, t: "2 colour photographs", s: "Only in physical mode – affixed on the printed acknowledgement", at: b(2, 0.2) },
  ];
  return (
    <Frame kicker="CHECKLIST" title="What you need to keep ready" dur={dur}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {items.map((x, k) => (
          <In key={k} at={x.at}>
            <div style={card(1, { display: "flex", gap: 20, alignItems: "center", padding: "26px 30px", minHeight: 240 })}>
              {x.i}
              <div>
                <div style={{ fontSize: 35, fontWeight: 900, lineHeight: 1.15 }}>{x.t}</div>
                <div style={{ fontSize: 25, color: "#5B6676", fontWeight: 600, marginTop: 6, lineHeight: 1.3 }}>{x.s}</div>
              </div>
            </div>
          </In>
        ))}
      </div>
    </Frame>
  );
};

/* ======================================================= ND - Part A: name, DOB, Aadhaar */
export const CardND: React.FC = () => {
  const b = (i: number, o = 0) => beat("ND", i, o);
  const dur = mfFrames("ND");
  return (
    <FormCard
      seg="ND" src="form93-p1.png"
      kicker="OFFICIAL FORM 93 PDF – TINPAN.PROTEANTECH.IN" title="Part A – Name, date of birth, Aadhaar"
      marks={[
        { from: b(1), to: b(2), top: 17.5, height: 25, label: "First / Middle / Last name" },
        { from: b(2), to: b(4), top: 49.5, height: 25, label: "Name as per Aadhaar" },
        { from: b(5), to: dur, top: 78, height: 19, label: "Gender, DOB, Aadhaar of the child" },
      ]}
      notes={[
        { from: b(3), to: b(4), text: <>The <b>Aadhaar name</b> is the name printed on the PAN card</> },
        { from: b(4), to: b(5), text: <>No title (Mr, Kumari, Dr) and <b>no abbreviations</b> in the name</>, red: true },
      ]}
    />
  );
};

/* ======================================================= NE - Part A: addresses */
export const CardNE: React.FC = () => {
  const b = (i: number, o = 0) => beat("NE", i, o);
  return (
    <FormCard
      seg="NE" src="form93-p2.png"
      kicker="OFFICIAL FORM 93 PDF – PART A" title="Residence and office address"
      marks={[
        { from: b(0), to: b(2), top: 4.3, height: 41.6, label: "Residence address – mandatory" },
        { from: b(2), to: b(3, 0.6), top: 51, height: 41.8, label: "Office address – optional" },
      ]}
      notes={[
        { from: b(1), to: b(2), text: <>For a minor, write the address where the child <b>lives with the parent</b></> },
        { from: b(3, 0.5), to: mfFrames("NE"), text: <>If the office address is the communication address, <b>its proof is mandatory</b></>, red: true },
      ]}
    />
  );
};

/* ======================================================= NF - Part A: status and contact */
export const CardNF: React.FC = () => {
  const b = (i: number, o = 0) => beat("NF", i, o);
  const dur = mfFrames("NF");
  return (
    <FormCard
      seg="NF" src="form93-p3.png"
      kicker="OFFICIAL FORM 93 PDF – PART A" title="Residential status and contact details"
      marks={[
        { from: b(0), to: b(1), top: 2.5, height: 14, label: "Resident / Non Resident" },
        { from: b(1), to: b(2), top: 17, height: 15, label: "Passport – only for non-residents", red: true },
        { from: b(2), to: b(3), top: 33, height: 15, label: "TIN – optional" },
        { from: b(3), to: dur, top: 49, height: 45, label: "Mobile + e-mail – both mandatory" },
      ]}
    />
  );
};

/* ======================================================= NG - Part B and C */
export const CardNG: React.FC = () => {
  const b = (i: number, o = 0) => beat("NG", i, o);
  const dur = mfFrames("NG");
  return (
    <FormCard
      seg="NG" src="form93-p4.png"
      kicker="OFFICIAL FORM 93 PDF" title="Part B – Source of income, Part C – Parents"
      marks={[
        { from: b(0), to: b(2), top: 6, height: 32, label: "Pick at least one option" },
        { from: b(3), to: b(3, 2.2), top: 52, height: 13, label: "Single parent? Yes / No" },
        { from: b(3, 2.2), to: dur, top: 64.5, height: 28.5, label: "Father's name" },
      ]}
      notes={[
        { from: b(1), to: b(2), text: <>A child with no income of their own can select <b>“No Income”</b></> },
        { from: b(4), to: dur, text: <>Both parents' details are mandatory, <b>except single-parent cases</b></>, red: true },
      ]}
    />
  );
};

/* ======================================================= NH - mother, name on card, AO code */
export const CardNH: React.FC = () => {
  const b = (i: number, o = 0) => beat("NH", i, o);
  const dur = mfFrames("NH");
  return (
    <FormCard
      seg="NH" src="form93-p5.png"
      kicker="OFFICIAL FORM 93 PDF" title="Mother's name, name on card, AO code"
      marks={[
        { from: b(0), to: b(1), top: 1.6, height: 32.5, label: "Mother's name" },
        { from: b(1), to: b(2), top: 35, height: 12, label: "Whose name is printed on the card" },
        { from: b(2), to: dur, top: 49, height: 47, label: "Area code, AO type, Range code, AO no." },
      ]}
      notes={[{ from: b(3), to: dur, text: <>The AO code is of your <b>jurisdictional assessing officer</b> and must be filled in</>, red: true }]}
    />
  );
};

/* ======================================================= NI - Part E */
export const CardNI: React.FC = () => {
  const b = (i: number, o = 0) => beat("NI", i, o);
  const dur = mfFrames("NI");
  return (
    <FormCard
      seg="NI" src="form93-part-e.png"
      kicker="OFFICIAL FORM 93 PDF" title="Part E – Representative Assessee"
      marks={[
        { from: b(2), to: b(3), top: 8.4, height: 15.2, label: "Parent's name" },
        { from: b(3), to: b(4), top: 23.4, height: 11.8, label: "PAN, or Aadhaar if no PAN" },
        { from: b(4), to: b(5, 0.4), top: 36.3, height: 56.8, label: "Address + mobile + e-mail" },
      ]}
      notes={[
        { from: b(1), to: b(2), text: <>If the applicant is a minor, <b>this part is mandatory</b></>, red: true },
        { from: b(5, 0.3), to: dur, text: <>The parent signs the declaration <b>on behalf of the child</b></> },
      ]}
    />
  );
};

/* ======================================================= NJ - Part F and G */
export const CardNJ: React.FC = () => {
  const b = (i: number, o = 0) => beat("NJ", i, o);
  const dur = mfFrames("NJ");
  return (
    <FormCard
      seg="NJ" src="form93-p7.png"
      kicker="OFFICIAL FORM 93 PDF" title="Part F – Address, Part G – Declaration"
      marks={[
        { from: b(0), to: b(2), top: 4, height: 24, label: "Where the card is to be sent" },
        { from: b(2), to: b(4), top: 36, height: 36, label: "Proofs of the child", br: true },
        { from: b(4), to: dur, top: 74, height: 24.5, label: "Proofs of the Representative Assessee" },
      ]}
      notes={[
        { from: b(1), to: b(2), text: <>For a minor you may also pick the <b>Representative Assessee's address</b></> },
        { from: b(2, 1.2), to: b(3), text: <>The declaration is signed by the RA <b>on behalf of the applicant</b></> },
      ]}
    />
  );
};

/* ======================================================= NK - what happens after submit */
export const CardNK: React.FC = () => {
  const dur = mfFrames("NK");
  const b = (i: number, o = 0) => beat("NK", i, o);
  const opts = ["e-KYC & e-Sign (paperless)", "Scanned images with e-Sign", "Scanned images with DSC", "Send documents physically"];
  const optAt = (i: number) => chunk("NK", 5, i, 0.1);
  return (
    <Frame kicker="AFTER YOU SUBMIT" title="Token number, then the full form" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <RowList
          min={140}
          gap={20}
          rows={[
            { i: <Icon.check size={52} color={GREEN} />, t: "A token number appears on screen", s: "The same token number is also sent to the e-mail you gave", from: b(1), to: b(2) },
            { i: <Icon.edit size={52} color={O} />, t: "Save now, finish later", s: "With the token number the saved form can be opened and edited again", from: b(2), to: b(3) },
            { i: <Icon.doc size={52} color={O} />, t: "Then fill the full form", s: "The same Part A to Part G we just went through", from: b(3), to: b(4) },
          ]}
        />
        <In at={b(4, 0.1)}>
          <div style={{ fontSize: 32, fontWeight: 900, color: O, marginTop: 4 }}>FOUR WAYS TO SUBMIT THE DOCUMENTS</div>
        </In>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {opts.map((t, i) => (
            <In key={t} at={i === 0 ? b(4, 0.6) : optAt(i)}>
              <div style={card(1, { display: "flex", gap: 16, alignItems: "center", padding: "18px 24px", minHeight: 92 })}>
                <div style={{ width: 46, height: 46, borderRadius: 23, background: O, color: "#fff", fontSize: 28, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
                <div style={{ fontSize: 31, fontWeight: 800 }}>{t}</div>
              </div>
            </In>
          ))}
        </div>
      </div>
    </Frame>
  );
};

/* ======================================================= NL - acknowledgement and posting */
export const CardNL: React.FC = () => {
  const dur = mfFrames("NL");
  const b = (i: number, o = 0) => beat("NL", i, o);
  const left = useOn(b(2), b(3));
  const right = useOn(b(3), dur);
  return (
    <Frame kicker="LAST STEP" title="Acknowledgement and documents" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <RowList
          min={132}
          gap={18}
          rows={[
            { i: <Icon.download size={50} color={GREEN} />, t: "Save and print the acknowledgement", s: "It appears on screen as soon as the payment goes through", from: b(0), to: b(1) },
            { i: <Icon.mail size={50} color={O} />, t: "It also reaches your e-mail as a PDF", s: "The payment receipt comes with it", from: b(1), to: b(2) },
          ]}
        />
        <div style={{ display: "flex", gap: 20 }}>
          <div style={card(left, { flex: 1, padding: "22px 26px", minHeight: 300 })}>
            <div style={{ fontSize: 30, fontWeight: 900, color: GREEN }}>PAPERLESS MODE</div>
            <div style={{ fontSize: 31, fontWeight: 800, marginTop: 10, lineHeight: 1.3 }}>Nothing has to be posted</div>
            <div style={{ fontSize: 24, color: "#5B6676", fontWeight: 600, marginTop: 8, lineHeight: 1.35 }}>e-KYC &amp; e-Sign, e-Sign scanned or DSC scanned – the documents go online</div>
          </div>
          <div style={card(right, { flex: 1.25, padding: "22px 26px", minHeight: 300 })}>
            <div style={{ fontSize: 30, fontWeight: 900, color: RED }}>PHYSICAL MODE</div>
            <div style={{ fontSize: 31, fontWeight: 800, marginTop: 10, lineHeight: 1.3 }}>Post the signed acknowledgement, photos and proofs</div>
            <div style={{ fontSize: 23, color: "#5B6676", fontWeight: 700, marginTop: 10, lineHeight: 1.35, borderLeft: `5px solid ${O}`, paddingLeft: 14 }}>
              INCOME TAX PAN SERVICES UNIT (Protean eGov Technologies Ltd),<br />4th Floor, Sapphire Chambers, Baner Road, Baner, Pune – 411045
            </div>
          </div>
        </div>
        <In at={b(4, 0.2)}>
          <div style={{ display: "flex", gap: 18 }}>
            <div style={{ flex: 1, background: INK, color: "#fff", borderRadius: 16, padding: "14px 24px", fontSize: 27, fontWeight: 800 }}>Write on the envelope: APPLICATION FOR PAN – N-&lt;acknowledgement no.&gt;</div>
            <div style={{ background: RED, color: "#fff", borderRadius: 16, padding: "14px 24px", fontSize: 27, fontWeight: 900, display: "flex", alignItems: "center", gap: 12, opacity: useOn(b(5), dur) * 0.4 + 0.6 }}>
              <Icon.warn size={38} color="#fff" /> Must reach within 15 days
            </div>
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ======================================================= NM - common queries */
export const CardNM: React.FC = () => {
  const dur = mfFrames("NM");
  const b = (i: number, o = 0) => beat("NM", i, o);
  const rows = [
    { i: <Icon.photo size={48} color={O} />, t: "No photo and no signature on the card", s: "“Minor” is printed where the photograph goes", from: b(1), to: b(2) },
    { i: <Icon.cake size={48} color={RED} />, t: "Update the PAN at 18", s: "The photograph and signature are added then", from: b(2), to: b(3) },
    { i: <Icon.doc size={48} color={GREEN} />, t: "Parent's proof is also needed", s: "Identity and address proof of the Representative Assessee", from: b(3), to: b(4) },
    { i: <Icon.id size={48} color={GREEN} />, t: "Both parents' names", s: "Mother and father, except in single-parent cases", from: b(4), to: b(5) },
    { i: <Icon.bank size={48} color={O} />, t: "No income? Still fine", s: "The form has a “No Income” option in Part B", from: b(5), to: b(6) },
    { i: <Icon.shield size={48} color={O} />, t: "Aadhaar has to be quoted", s: "Anyone who has an Aadhaar must quote it in the application", from: b(6), to: dur },
  ];
  return (
    <Frame kicker="COMMON QUERIES" title="Questions people ask the most" dur={dur}>
      <RowList rows={rows} gap={14} min={118} />
    </Frame>
  );
};

/* ======================================================= NN - recap + outro */
export const CardNN: React.FC = () => {
  const f = useCurrentFrame();
  const dur = mfFrames("NN");
  const a = (at: number) => interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const items = [
    "PAN in the child's name",
    "Parent fills the form",
    "Child's Aadhaar + parent's proof",
    "Part E – Representative Assessee",
    "AO code from the official list",
    "Fees ₹101 / ₹107",
    "Card normally in 2 weeks",
    "Update the PAN at 18",
  ];
  const start = beat("NN", 0, 0.5);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", padding: "80px 110px", opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3 }}>RECAP</div>
      <div style={{ opacity: a(8), fontSize: 74, fontWeight: 900, marginTop: 6, letterSpacing: -1 }}>Minor PAN card – in short</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 40, width: 1500 }}>
        {items.map((t, i) => (
          <div key={t} style={{ opacity: a(start + i * 8), translate: `0px ${(1 - a(start + i * 8)) * 16}px`, background: "#fff", color: INK, fontWeight: 800, fontSize: 33, padding: "13px 26px", borderRadius: 14 }}>{t}</div>
        ))}
      </div>
      <div style={{ marginTop: "auto", display: "flex", gap: 26, alignItems: "center" }}>
        {[{ i: <Icon.thumb size={56} color="#fff" />, t: "LIKE" }, { i: <Icon.share size={56} color="#fff" />, t: "SHARE" }, { i: <Icon.bell size={56} color="#fff" />, t: "SUBSCRIBE" }].map((x, i) => (
          <div key={x.t} style={{ opacity: a(beat("NN", 2, 0.2) + i * 7), display: "flex", alignItems: "center", gap: 14, background: "rgba(0,0,0,0.2)", padding: "14px 28px", borderRadius: 16, fontSize: 36, fontWeight: 900 }}>
            {x.i}
            {x.t}
          </div>
        ))}
        <div style={{ marginLeft: "auto", fontSize: 34, fontWeight: 900 }}>Service Queries</div>
      </div>
    </AbsoluteFill>
  );
};
