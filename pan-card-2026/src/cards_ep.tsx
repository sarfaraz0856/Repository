import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import { SamplePan } from "./cards_dl";
import TL from "./ep_timeline.json";

/* Explainer cards for the "Instant e-PAN (free PAN through Aadhaar)" video.
   All on-screen text is in English. Every rule shown here is taken from the Income Tax
   Department's own Instant E-PAN User Manual and its Instant e-PAN FAQ page
   (incometax.gov.in). The PAN card drawing is the SAMPLE illustration from cards_dl and the
   name and number on it are fictional. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#F27A12";
const INK = "#16202E";
const GREEN = "#0B7A3E";
const RED = "#C62828";
const FPS = 30;

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const epFrames = (k: string) => Math.round(seg(k).dur * FPS);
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
        <div style={{ marginTop: 30, flex: 1, position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 26 }}>{children}</div>
        <div style={{ position: "absolute", right: 60, bottom: 40, fontSize: 24, fontWeight: 800, color: "#9A6A3A" }}>Service Queries</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- a plain list of rows that light up one by one ---------- */
const RowList: React.FC<{ rows: { i: React.ReactNode; t: string; s: string; from: number; to: number; red?: boolean }[]; gap?: number; min?: number }> = ({ rows, gap = 24, min = 136 }) => (
  <div style={{ display: "flex", flexDirection: "column", gap }}>
    {rows.map((r, k) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const on = useOn(r.from, r.to);
      return (
        <In key={k} at={r.from - 6}>
          <div style={card(on, { display: "flex", gap: 22, alignItems: "center", padding: "20px 30px", minHeight: min, borderColor: r.red ? `rgba(198,40,40,${0.22 + on * 0.78})` : undefined })}>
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

/* ---------- two columns of smaller tiles ---------- */
const Grid: React.FC<{ rows: { i: React.ReactNode; t: string; s: string; from: number; to: number }[]; cols?: number; min?: number }> = ({ rows, cols = 2, min = 196 }) => (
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

/* ======================================================= PA - intro */
export const CardPA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = epFrames("PA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "No fee at all", at: chunk("PA", 0, 1, 0.1) },
    { t: "Aadhaar based", at: beat("PA", 1, 0.6), dark: true },
    { t: "Digitally signed PDF", at: chunk("PA", 1, 2, 0.1) },
    { t: "Every step shown", at: beat("PA", 2, 0.4) },
    { t: "Official pages only", at: chunk("PA", 2, 2, 0.1) },
  ];
  const cardIn = a(beat("PA", 0, 0.4));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>INCOME TAX DEPARTMENT – OFFICIAL PORTAL</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 112, fontWeight: 900, lineHeight: 1.02, marginTop: 26, letterSpacing: -2 }}>
        Instant e-PAN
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
            <Icon.rupee size={44} color={O} />
            <span>Fee: <span style={{ color: GREEN }}>free of cost</span></span>
          </div>
          <div style={{ fontSize: 25, fontWeight: 700, color: "#5B6676", marginTop: 6 }}>You need Aadhaar, its mobile and DigiLocker</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ======================================================= PB - what Instant e-PAN is */
export const CardPB: React.FC = () => {
  const dur = epFrames("PB");
  const b = (i: number, o = 0) => beat("PB", i, o);
  return (
    <Frame kicker="BEFORE YOU START" title="What Instant e-PAN is" dur={dur}>
      <Grid rows={[
        { i: <Icon.globe size={54} color={O} />, t: "A pre-login service", s: "On the Income Tax e-Filing portal", from: b(1), to: dur },
        { i: <Icon.id size={54} color={O} />, t: "PAN from your Aadhaar", s: "Allotted on your Aadhaar e-KYC details", from: b(1, 2.0), to: dur },
        { i: <Icon.doc size={54} color={GREEN} />, t: "A digitally signed PDF", s: "The PAN comes in electronic form", from: b(2, 0.4), to: dur },
        { i: <Icon.rupee size={54} color={GREEN} />, t: "Free of cost", s: "The official FAQ says there is no fee", from: b(3, 0.8), to: dur },
      ]} />
      <In at={b(4, 0.3)}>
        <div style={{ marginTop: 26, background: "#fff", border: `4px solid ${O}`, borderRadius: 20, padding: "22px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.warn size={50} color={O} />
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>
            This is <b>not</b> the Protean (NSDL) application. That one has a form, documents and a fee — here you only need <b>Aadhaar, its linked mobile and DigiLocker</b>.
          </div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= PC - who can and cannot apply */
export const CardPC: React.FC = () => {
  const dur = epFrames("PC");
  const b = (i: number, o = 0) => beat("PC", i, o);
  return (
    <Frame kicker="PRE-REQUISITES – OFFICIAL USER MANUAL" title="Who can apply" dur={dur}>
      <RowList min={120} gap={20} rows={[
        { i: <Icon.cross size={48} color={RED} />, t: "No PAN already allotted", s: "Anyone who already holds a PAN cannot use this service", from: b(1), to: dur, red: true },
        { i: <Icon.phone size={48} color={GREEN} />, t: "Valid Aadhaar with a linked mobile", s: "The OTP goes to that mobile number", from: b(2), to: dur },
        { i: <Icon.cake size={48} color={GREEN} />, t: "Not a minor on the date of request", s: "Eighteen years must be completed", from: b(3), to: dur },
        { i: <Icon.shield size={48} color={GREEN} />, t: "Not a Representative Assessee", s: "Section 160 of the 1961 Act or section 303 of the 2025 Act", from: b(4), to: dur },
      ]} />
      <In at={b(5, 0.2)}>
        <div style={{ marginTop: 22, background: "#fff", border: `4px solid ${RED}`, borderRadius: 20, padding: "20px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.warn size={50} color={RED} />
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>A <b>child's PAN</b> cannot be made here — that needs the Form 93 application (separate video on the channel).</div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= PD - what you need ready */
export const CardPD: React.FC = () => {
  const dur = epFrames("PD");
  const b = (i: number, o = 0) => beat("PD", i, o);
  return (
    <Frame kicker="KEEP THESE READY" title="What you need" dur={dur}>
      <RowList rows={[
        { i: <Icon.id size={52} color={O} />, t: "Aadhaar number, or the VID", s: "The VID is a temporary 16-digit number from UIDAI", from: b(1), to: dur },
        { i: <Icon.phone size={52} color={O} />, t: "The mobile linked to Aadhaar", s: "Every OTP in this process goes there", from: b(2), to: dur },
        { i: <Icon.lock size={52} color={O} />, t: "A DigiLocker account", s: "With one proof of date of birth inside it", from: b(3), to: dur },
      ]} />
      <In at={b(4, 0.3)}>
        <div style={{ marginTop: 26, background: "#fff", border: `4px solid ${GREEN}`, borderRadius: 20, padding: "22px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.check size={50} color={GREEN} />
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>No DigiLocker account yet? You can create one <b>inside the same flow</b>, using the mobile linked to your Aadhaar.</div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= PE - date of birth documents */
export const CardPE: React.FC = () => {
  const dur = epFrames("PE");
  const b = (i: number, o = 0) => beat("PE", i, o);
  const Row: React.FC<{ n: string; t: string; from: number }> = ({ n, t, from }) => {
    const on = useOn(from, dur);
    return (
      <In at={from - 6}>
        <div style={card(on, { display: "flex", gap: 22, alignItems: "center", padding: "16px 28px", minHeight: 104 })}>
          <div style={{ width: 54, height: 54, borderRadius: 27, background: O, color: "#fff", fontSize: 30, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
          <div style={{ fontSize: 33, fontWeight: 800, lineHeight: 1.2 }}>{t}</div>
        </div>
      </In>
    );
  };
  return (
    <Frame kicker="PROOF OF DATE OF BIRTH – ANY ONE" title="Documents DigiLocker must hold" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Row n="1" t="Birth certificate (municipal authority / Registrar of Births and Deaths)" from={b(1)} />
        <Row n="2" t="Matriculation certificate" from={b(2)} />
        <Row n="3" t="Driving license" from={b(2, 2.2)} />
        <Row n="4" t="Matriculation marksheet of a recognised board" from={b(3)} />
        <Row n="5" t="Central Government Health Scheme (CGHS) card" from={b(3, 2.4)} />
      </div>
      <In at={b(5, 0.2)}>
        <div style={{ marginTop: 22, background: "#fff", border: `4px solid ${RED}`, borderRadius: 20, padding: "18px 28px", display: "flex", gap: 18, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.warn size={46} color={RED} />
          <div style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.25 }}>If none of these is in your DigiLocker, Instant e-PAN cannot be completed — use the regular PAN application instead.</div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= PF - DigiLocker explained */
export const CardPF: React.FC = () => {
  const dur = epFrames("PF");
  const b = (i: number, o = 0) => beat("PF", i, o);
  const Panel: React.FC<{ from: number; icon: React.ReactNode; head: string; rows: string[] }> = ({ from, icon, head, rows }) => {
    const on = useOn(from, dur);
    return (
      <In at={from - 6} style={{ flex: 1 }}>
        <div style={card(on, { padding: "30px 34px", height: "100%" })}>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {icon}
            <div style={{ fontSize: 44, fontWeight: 900 }}>{head}</div>
          </div>
          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 16 }}>
            {rows.map((r) => (
              <div key={r} style={{ display: "flex", gap: 14, alignItems: "flex-start", fontSize: 30, fontWeight: 650, color: "#2B3747", lineHeight: 1.35 }}>
                <span style={{ color: O, fontWeight: 900 }}>•</span>
                <span>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </In>
    );
  };
  return (
    <Frame kicker="THE DIGILOCKER PART" title="VID and security PIN" dur={dur}>
      <div style={{ display: "flex", gap: 26, alignItems: "stretch" }}>
        <Panel from={b(1)} icon={<Icon.id size={48} color={O} />} head="VID" rows={[
          "A temporary 16-digit UIDAI number used in place of the Aadhaar number",
          "Valid for one day, and can be generated again free of cost",
          "From the UIDAI website, or by SMS from the registered mobile",
        ]} />
        <Panel from={b(4)} icon={<Icon.lock size={48} color={O} />} head="Security PIN" rows={[
          "The 6-digit code set when you first registered on DigiLocker",
          "It is not the Aadhaar number, the OTP or the password",
          "Forgot it? Use “Forgot security PIN?” and reset it with an OTP",
        ]} />
      </div>
    </Frame>
  );
};

/* ======================================================= PG - OTP rules */
export const CardPG: React.FC = () => {
  const dur = epFrames("PG");
  const b = (i: number, o = 0) => beat("PG", i, o);
  return (
    <Frame kicker="OTP RULES – OFFICIAL USER MANUAL" title="How the OTP behaves" dur={dur}>
      <RowList min={154} gap={22} rows={[
        { i: <Icon.bell size={54} color={O} />, t: "Valid for 15 minutes", s: "After that you need a new one", from: b(1), to: dur },
        { i: <Icon.cross size={54} color={RED} />, t: "Only 3 attempts", s: "Three tries to enter the correct OTP", from: b(1, 2.6), to: dur, red: true },
        { i: <Icon.refresh size={54} color={O} />, t: "An expiry timer on screen", s: "It counts down to when the OTP expires", from: b(2), to: dur },
        { i: <Icon.phone size={54} color={GREEN} />, t: "Resend OTP", s: "Clicking it sends a fresh OTP", from: b(3), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= PI - after you submit */
export const CardPI: React.FC = () => {
  const dur = epFrames("PI");
  const b = (i: number, o = 0) => beat("PI", i, o);
  return (
    <Frame kicker="AFTER SUBMIT" title="What you get back" dur={dur}>
      <RowList min={118} gap={18} rows={[
        { i: <Icon.check size={48} color={GREEN} />, t: "A success message", s: "Shown on the screen as soon as you submit", from: b(0, 1.2), to: dur },
        { i: <Icon.doc size={48} color={O} />, t: "An acknowledgement number", s: "Note it down — you need it later", from: b(1), to: dur },
        { i: <Icon.phone size={48} color={O} />, t: "A confirmation SMS", s: "Sent to the mobile linked with Aadhaar", from: b(2), to: dur },
        { i: <Icon.mail size={48} color={O} />, t: "E-mail validation", s: "Optional here, but compulsory at e-Filing registration", from: b(3), to: dur },
        { i: <Icon.warn size={48} color={RED} />, t: "If the request is rejected", s: "The regular PAN application route stays open", from: b(4), to: dur, red: true },
      ]} />
    </Frame>
  );
};

/* ======================================================= PJ - download after login */
export const CardPJ: React.FC = () => {
  const dur = epFrames("PJ");
  const b = (i: number, o = 0) => beat("PJ", i, o);
  const Step: React.FC<{ n: string; t: string; s: string; from: number }> = ({ n, t, s, from }) => {
    const on = useOn(from, dur);
    return (
      <In at={from - 6}>
        <div style={card(on, { display: "flex", gap: 22, alignItems: "center", padding: "20px 30px", minHeight: 132 })}>
          <div style={{ width: 58, height: 58, borderRadius: 29, background: INK, color: "#fff", fontSize: 30, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
          <div>
            <div style={{ fontSize: 35, fontWeight: 900, lineHeight: 1.15 }}>{t}</div>
            <div style={{ fontSize: 25, color: "#5B6676", fontWeight: 600, marginTop: 4 }}>{s}</div>
          </div>
        </div>
      </In>
    );
  };
  return (
    <Frame kicker="DOWNLOAD AFTER LOGIN" title="Services &gt; View / Download e-PAN" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <Step n="1" t="Register on the e-Filing portal" s="Only possible once the PAN has been issued" from={b(1)} />
        <Step n="2" t="Log in and open the Dashboard" s="Then Services &gt; View / Download e-PAN" from={b(2)} />
        <Step n="3" t="Aadhaar number, then the OTP" s="Validate Aadhaar OTP and Continue" from={b(3)} />
      </div>
      <In at={b(4, 0.3)}>
        <div style={{ marginTop: 26, background: "#fff", border: `4px solid ${GREEN}`, borderRadius: 20, padding: "22px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.shield size={50} color={GREEN} />
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>The PDF is <b>digitally signed</b>, so it does not have to be printed or attested separately.</div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= PK - common queries */
export const CardPK: React.FC = () => {
  const dur = epFrames("PK");
  const b = (i: number, o = 0) => beat("PK", i, o);
  return (
    <Frame kicker="COMMON QUERIES" title="Questions people ask the most" dur={dur}>
      <RowList min={98} gap={12} rows={[
        { i: <Icon.rupee size={44} color={GREEN} />, t: "What does it cost?", s: "Nothing — the official FAQ says the service is free of cost", from: b(1), to: dur },
        { i: <Icon.phone size={44} color={RED} />, t: "Mobile not linked to Aadhaar?", s: "Get it linked at an Aadhaar Enrolment / Update Centre first", from: b(2), to: dur },
        { i: <Icon.lock size={44} color={O} />, t: "No DigiLocker account?", s: "Create one inside the flow with your Aadhaar-linked mobile", from: b(3), to: dur },
        { i: <Icon.refresh size={44} color={O} />, t: "DigiLocker not loading?", s: "Wait a few minutes and retry; don't refresh mid-process", from: b(4), to: dur },
        { i: <Icon.warn size={44} color={RED} />, t: "Already have a PAN?", s: "Then this service will not work, and two PANs are not allowed", from: b(5), to: dur },
        { i: <Icon.mail size={44} color={GREEN} />, t: "Is the e-mail compulsory?", s: "No — linking or validating the e-mail ID is optional", from: b(6), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= PL - recap and outro */
export const CardPL: React.FC = () => {
  const f = useCurrentFrame();
  const dur = epFrames("PL");
  const b = (i: number, o = 0) => beat("PL", i, o);
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 12, dur], [1, 0], clamp);
  const rows = [
    { t: "Aadhaar with an active linked mobile", at: b(1, 0.2) },
    { t: "A date-of-birth proof inside DigiLocker", at: b(1, 2.2) },
    { t: "No PAN allotted to you already", at: b(1, 4.0) },
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", padding: "80px 110px", opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>IN SHORT</div>
      <div style={{ opacity: a(10), fontSize: 88, fontWeight: 900, marginTop: 20, lineHeight: 1.05, letterSpacing: -2 }}>A PAN card, free, from home</div>
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 18, width: 1040 }}>
        {rows.map((r) => (
          <div key={r.t} style={{ opacity: a(r.at), translate: `0px ${(1 - a(r.at)) * 18}px`, background: "rgba(255,255,255,0.96)", color: INK, borderRadius: 18, padding: "20px 28px", display: "flex", gap: 18, alignItems: "center" }}>
            <Icon.check size={44} color={GREEN} />
            <div style={{ fontSize: 34, fontWeight: 800 }}>{r.t}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: a(b(2, 0.3)), marginTop: 30, fontSize: 32, fontWeight: 750, lineHeight: 1.35, width: 1120, position: "relative", zIndex: 2 }}>
        From PAN apply, correction and status check to a child's PAN — every video is on the channel.
      </div>
      <div style={{ position: "absolute", right: 86, top: 300, opacity: a(b(1, 1.0)) }}>
        <SamplePan scale={0.82} rotate={-6} />
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 74, display: "flex", alignItems: "center", gap: 18, opacity: a(b(3, 0.2)) }}>
        <Icon.thumb size={52} color="#fff" />
        <div style={{ fontSize: 40, fontWeight: 900 }}>Like, share and subscribe – Service Queries</div>
      </div>
    </AbsoluteFill>
  );
};
