import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import { SamplePan } from "./cards_dl";
import TL from "./la_timeline.json";

/* Explainer cards for the "PAN-Aadhaar Link + Link Status" video.
   All on-screen text is in English. Every rule shown here is taken from the Income Tax
   Department's own Link Aadhaar User Manual and its Link Aadhaar FAQ page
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
export const laFrames = (k: string) => Math.round(seg(k).dur * FPS);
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

/* ======================================================= LA - intro */
export const CardLA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = laFrames("LA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "How to link", at: beat("LA", 2, 0.2) },
    { t: "What the fee is", at: chunk("LA", 2, 1, 0.1), dark: true },
    { t: "Who is exempt", at: chunk("LA", 2, 2, 0.1) },
    { t: "How to check the status", at: chunk("LA", 2, 3, 0.1) },
    { t: "Official pages only", at: beat("LA", 3, 0.5) },
  ];
  const cardIn = a(beat("LA", 0, 0.6));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>INCOME TAX DEPARTMENT – OFFICIAL PORTAL</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 108, fontWeight: 900, lineHeight: 1.02, marginTop: 26, letterSpacing: -2 }}>
        PAN–Aadhaar Link
        <br />
        and Link Status
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 38, width: 880 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "dark" in c ? INK : "#fff", color: "dark" in c ? "#fff" : INK, fontWeight: 800, fontSize: 31, padding: "11px 24px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 70, top: 205, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SamplePan scale={0.94} rotate={5} />
        <div style={{ position: "absolute", left: 10, right: -14, bottom: -140, background: "#fff", borderRadius: 20, padding: "22px 28px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", rotate: "-2deg", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 33, fontWeight: 900 }}>
            <Icon.warn size={44} color={RED} />
            <span>Not linked? PAN turns <span style={{ color: RED }}>inoperative</span></span>
          </div>
          <div style={{ fontSize: 25, fontWeight: 700, color: "#5B6676", marginTop: 6 }}>Linking and the status check are both free to view</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ======================================================= LB - why it is compulsory */
export const CardLB: React.FC = () => {
  const dur = laFrames("LB");
  const b = (i: number, o = 0) => beat("LB", i, o);
  return (
    <Frame kicker="THE RULE – OFFICIAL USER MANUAL" title="Why linking is compulsory" dur={dur}>
      <Grid rows={[
        { i: <Icon.doc size={54} color={O} />, t: "Section 139AA", s: "Income Tax Act, 1961", from: b(1), to: dur },
        { i: <Icon.doc size={54} color={O} />, t: "Section 262", s: "Income Tax Act, 2025", from: b(2), to: dur },
        { i: <Icon.check size={54} color={GREEN} />, t: "A new PAN links itself", s: "Done automatically at the application stage", from: b(3), to: dur },
        { i: <Icon.id size={54} color={RED} />, t: "PAN on or before 01-07-2017", s: "Existing holders have to link it themselves", from: b(4), to: dur },
      ]} />
      <In at={b(5, 0.3)}>
        <div style={{ marginTop: 26, background: "#fff", border: `4px solid ${O}`, borderRadius: 20, padding: "22px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.globe size={50} color={O} />
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>
            The Link Aadhaar service is for <b>individual taxpayers</b> — both <b>registered and unregistered</b> — on the e-Filing portal.
          </div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= LC - who is exempt */
export const CardLC: React.FC = () => {
  const dur = laFrames("LC");
  const b = (i: number, o = 0) => beat("LC", i, o);
  return (
    <Frame kicker="FAQ 2 – NOT COMPULSORY FOR" title="Who is exempt" dur={dur}>
      <RowList min={108} gap={16} rows={[
        { i: <Icon.home size={46} color={GREEN} />, t: "Assam, Jammu and Kashmir, Meghalaya", s: "Any individual residing in these States", from: b(1), to: dur },
        { i: <Icon.globe size={46} color={GREEN} />, t: "A non-resident", s: "As per the Income-tax Act, 1961", from: b(2), to: dur },
        { i: <Icon.cake size={46} color={GREEN} />, t: "Age eighty years or more", s: "At any time during the previous year", from: b(3), to: dur },
        { i: <Icon.id size={46} color={GREEN} />, t: "Not a citizen of India", s: "Notification No. 37/2017 dated 11 May 2017", from: b(4), to: dur },
      ]} />
      <In at={b(5, 0.2)}>
        <div style={{ marginTop: 18, background: "#fff", border: `4px solid ${O}`, borderRadius: 20, padding: "18px 28px", display: "flex", gap: 18, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.warn size={46} color={O} />
          <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.3 }}>
            These exemptions can change with later notifications. And if someone in these categories links <b>voluntarily</b>, the specified fee still applies.
          </div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= LD - inoperative PAN */
export const CardLD: React.FC = () => {
  const dur = laFrames("LD");
  const b = (i: number, o = 0) => beat("LD", i, o);
  return (
    <Frame kicker="FAQ 4 – IF THE PAN IS NOT LINKED" title="An inoperative PAN" dur={dur}>
      <Grid rows={[
        { i: <Icon.cross size={54} color={RED} />, t: "No tax refund", s: "No refund of any amount of tax shall be made", from: b(2), to: dur },
        { i: <Icon.cross size={54} color={RED} />, t: "No interest on it", s: "No interest is payable on such refund for that period", from: b(3), to: dur },
        { i: <Icon.warn size={54} color={RED} />, t: "TDS at a higher rate", s: "Under section 206AA", from: b(4), to: dur },
        { i: <Icon.warn size={54} color={RED} />, t: "TCS at a higher rate", s: "Under section 206CC", from: b(5), to: dur },
      ]} />
      <In at={b(6, 0.3)}>
        <div style={{ marginTop: 26, background: "#fff", border: `4px solid ${GREEN}`, borderRadius: 20, padding: "22px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.refresh size={50} color={GREEN} />
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>
            FAQ 6: a fee of <b>one thousand rupees</b> continues to apply to make the PAN operative again by intimating the Aadhaar number.
          </div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= LE - what you need and the two steps */
export const CardLE: React.FC = () => {
  const dur = laFrames("LE");
  const b = (i: number, o = 0) => beat("LE", i, o);
  return (
    <Frame kicker="PREREQUISITES AND THE TWO STEPS" title="What you need" dur={dur}>
      <Grid cols={3} min={168} rows={[
        { i: <Icon.card size={48} color={O} />, t: "Valid PAN", s: "Your own PAN number", from: b(1), to: dur },
        { i: <Icon.id size={48} color={O} />, t: "Aadhaar number", s: "The correct one, not an enrolment ID", from: b(1, 2.0), to: dur },
        { i: <Icon.phone size={48} color={O} />, t: "Valid mobile", s: "The OTP comes there", from: b(1, 4.0), to: dur },
      ]} />
      <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 18 }}>
        <In at={b(2, 0.2)}>
          <div style={{ background: "#fff", border: `4px solid ${O}`, borderRadius: 20, padding: "20px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
            <Icon.rupee size={48} color={O} />
            <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>
              <b>Step 1 – pay the fee</b> on the e-filing portal, under <b>minor head 500</b> within the <b>major head 0021</b>, in a single challan.
            </div>
          </div>
        </In>
        <In at={b(4, 0.2)}>
          <div style={{ background: "#fff", border: `4px solid ${GREEN}`, borderRadius: 20, padding: "20px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
            <Icon.check size={48} color={GREEN} />
            <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>
              <b>Step 2 – submit the Link Aadhaar request</b> on the same portal. After that, check the link status.
            </div>
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ======================================================= LF - the fee */
export const CardLF: React.FC = () => {
  const f = useCurrentFrame();
  const dur = laFrames("LF");
  const b = (i: number, o = 0) => beat("LF", i, o);
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  return (
    <Frame kicker="THE FEE – OFFICIAL FAQ AND MANUAL" title="What you pay" dur={dur}>
      <div style={{ display: "flex", gap: 30, alignItems: "stretch" }}>
        <div style={{ opacity: a(b(1, 0.2)), flex: "0 0 420px", background: "#fff", border: `4px solid ${O}`, borderRadius: 22, padding: "30px 34px", boxShadow: "0 16px 40px rgba(0,0,0,.10)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: "#5B6676", letterSpacing: 1 }}>PRESCRIBED FEE</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
            <Icon.rupee size={66} color={O} />
            <div style={{ fontSize: 96, fontWeight: 900, lineHeight: 1, letterSpacing: -3 }}>1,000</div>
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#5B6676", marginTop: 12, lineHeight: 1.3 }}>For delayed linkage, as stated in the FAQ</div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          <In at={b(2, 0.2)}>
            <div style={{ background: "#fff", border: `3px solid ${O}`, borderRadius: 18, padding: "18px 26px", display: "flex", gap: 16, alignItems: "center" }}>
              <Icon.refresh size={44} color={GREEN} />
              <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.3 }}>The same fee makes an inoperative PAN operative again (FAQ 6)</div>
            </div>
          </In>
          <In at={b(3, 0.2)}>
            <div style={{ background: "#fff", border: `3px solid ${O}`, borderRadius: 18, padding: "18px 26px", display: "flex", gap: 16, alignItems: "center" }}>
              <Icon.doc size={44} color={O} />
              <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.3 }}>On the challan: <b>minor head 500</b> within <b>major head 0021</b></div>
            </div>
          </In>
          <In at={b(4, 0.2)}>
            <div style={{ background: "#fff", border: `3px solid ${RED}`, borderRadius: 18, padding: "18px 26px", display: "flex", gap: 16, alignItems: "center" }}>
              <Icon.warn size={44} color={RED} />
              <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.3 }}>Paying the fee is a <b>pre-requisite</b> for submitting the link request</div>
            </div>
          </In>
        </div>
      </div>
    </Frame>
  );
};

/* ======================================================= LG - the route in short */
export const CardLG: React.FC = () => {
  const dur = laFrames("LG");
  const b = (i: number, o = 0) => beat("LG", i, o);
  return (
    <Frame kicker="THE WHOLE ROUTE" title="Link Aadhaar, step by step" dur={dur}>
      <RowList min={120} gap={18} rows={[
        { i: <Icon.search size={46} color={O} />, t: "Quick Links → Link Aadhaar → Continue", s: "On the e-Filing home page, no login needed", from: b(1), to: dur },
        { i: <Icon.edit size={46} color={O} />, t: "Enter PAN and Aadhaar → Validate", s: "The portal then checks the payment details", from: b(1, 2.6), to: dur },
        { i: <Icon.rupee size={46} color={O} />, t: "Pay the fee, then fill the details → Link Aadhaar", s: "The mandatory details asked on the screen", from: b(2), to: dur },
        { i: <Icon.phone size={46} color={GREEN} />, t: "Enter the 6-digit OTP → Validate", s: "The request is then submitted", from: b(3), to: dur },
      ]} />
      <In at={b(4, 0.2)}>
        <div style={{ marginTop: 18, background: "#fff", border: `4px solid ${RED}`, borderRadius: 20, padding: "18px 28px", display: "flex", gap: 18, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.warn size={46} color={RED} />
          <div style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.3 }}>The manual's own note: please ensure you link your <b>correct Aadhaar</b> with your PAN.</div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= LH - mismatch */
export const CardLH: React.FC = () => {
  const dur = laFrames("LH");
  const b = (i: number, o = 0) => beat("LH", i, o);
  return (
    <Frame kicker="FAQ 5 – NAME OR DATE OF BIRTH MISMATCH" title="When linking fails" dur={dur}>
      <Grid rows={[
        { i: <Icon.edit size={52} color={O} />, t: "Correct one of the two", s: "Fix PAN or Aadhaar so both records match", from: b(1), to: dur },
        { i: <Icon.card size={52} color={O} />, t: "Name in PAN", s: "Protean (NSDL) or UTIITSL", from: b(2), to: dur },
        { i: <Icon.id size={52} color={O} />, t: "Name in Aadhaar", s: "UIDAI, on its own update page", from: b(3), to: dur },
        { i: <Icon.shield size={52} color={GREEN} />, t: "Still failing? Biometric", s: "At the dedicated Protean / UTIITSL centres", from: b(4), to: dur },
      ]} />
      <In at={b(6, 0.2)}>
        <div style={{ marginTop: 24, background: "#fff", border: `4px solid ${O}`, borderRadius: 20, padding: "20px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.doc size={50} color={O} />
          <div style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.3 }}>
            Carry the <b>PAN</b>, the <b>Aadhaar</b> and the <b>Rs 1,000 fee paid challan copy</b>. The centre's biometric authentication charge is separate.
          </div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= LI - status check */
export const CardLI: React.FC = () => {
  const dur = laFrames("LI");
  const b = (i: number, o = 0) => beat("LI", i, o);
  return (
    <Frame kicker="SECTIONS 5 AND 6 OF THE MANUAL" title="Checking the status" dur={dur}>
      <RowList min={126} gap={20} rows={[
        { i: <Icon.search size={48} color={O} />, t: "Without login", s: "Quick Links → 'Link Aadhaar/View Status' → Continue in the View Status tile", from: b(1), to: dur },
        { i: <Icon.edit size={48} color={O} />, t: "Enter PAN and Aadhaar", s: "Then click 'View Link Aadhaar Status' and read the message", from: b(2), to: dur },
        { i: <Icon.home size={48} color={GREEN} />, t: "After login", s: "The Dashboard, or 'My Profile' → 'Link Aadhaar Status'", from: b(3), to: dur },
      ]} />
      <In at={b(4, 0.2)}>
        <div style={{ marginTop: 22, background: "#fff", border: `4px solid ${O}`, borderRadius: 20, padding: "20px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
          <Icon.refresh size={50} color={O} />
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>
            If the validation fails, click <b>Link Aadhaar</b> on the Status page and repeat the steps. If it is pending with <b>UIDAI</b>, check again later.
          </div>
        </div>
      </In>
    </Frame>
  );
};

/* ======================================================= LJ - common queries */
export const CardLJ: React.FC = () => {
  const dur = laFrames("LJ");
  const b = (i: number, o = 0) => beat("LJ", i, o);
  return (
    <Frame kicker="COMMON QUERIES" title="Questions people ask the most" dur={dur}>
      <Grid min={150} rows={[
        { i: <Icon.lock size={44} color={GREEN} />, t: "Is login compulsory?", s: "No — the FAQ says linking works even without logging in", from: b(1), to: dur },
        { i: <Icon.rupee size={44} color={O} />, t: "How much is the fee?", s: "The FAQ states a prescribed fee of Rs 1,000", from: b(2), to: dur },
        { i: <Icon.refresh size={44} color={O} />, t: "Submit right after paying?", s: "If the payment is not found, wait 4-5 working days", from: b(3), to: dur },
        { i: <Icon.plus size={44} color={GREEN} />, t: "Applying for a new PAN?", s: "Then the linking happens automatically at that stage", from: b(4), to: dur },
        { i: <Icon.cake size={44} color={GREEN} />, t: "Over eighty, or non-resident?", s: "You fall in the exempted category per the FAQ", from: b(5), to: dur },
        { i: <Icon.warn size={44} color={RED} />, t: "Is this legal advice?", s: "No — the FAQ and manual are general guidance only", from: b(6), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= LK - recap and outro */
export const CardLK: React.FC = () => {
  const f = useCurrentFrame();
  const dur = laFrames("LK");
  const b = (i: number, o = 0) => beat("LK", i, o);
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 12, dur], [1, 0], clamp);
  const rows = [
    { t: "Pay the fee, then submit the link request", at: b(0, 0.6) },
    { t: "Check the status without logging in", at: b(0, 2.6) },
    { t: "Open only the official Income Tax portal", at: b(1, 0.6) },
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", padding: "80px 110px", opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>IN SHORT</div>
      <div style={{ opacity: a(10), fontSize: 88, fontWeight: 900, marginTop: 20, lineHeight: 1.05, letterSpacing: -2 }}>Link it once, then check it</div>
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 18, width: 1040 }}>
        {rows.map((r) => (
          <div key={r.t} style={{ opacity: a(r.at), translate: `0px ${(1 - a(r.at)) * 18}px`, background: "rgba(255,255,255,0.96)", color: INK, borderRadius: 18, padding: "20px 28px", display: "flex", gap: 18, alignItems: "center" }}>
            <Icon.check size={44} color={GREEN} />
            <div style={{ fontSize: 34, fontWeight: 800 }}>{r.t}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: a(b(2, 0.3)), marginTop: 30, fontSize: 32, fontWeight: 750, lineHeight: 1.35, width: 1120, position: "relative", zIndex: 2 }}>
        From PAN apply, correction and status check to a free e-PAN — every video is on the channel.
      </div>
      <div style={{ position: "absolute", right: 86, top: 300, opacity: a(b(0, 1.4)) }}>
        <SamplePan scale={0.82} rotate={-6} />
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 74, display: "flex", alignItems: "center", gap: 18, opacity: a(b(3, 0.2)) }}>
        <Icon.thumb size={52} color="#fff" />
        <div style={{ fontSize: 40, fontWeight: 900 }}>Like, share and subscribe – Service Queries</div>
      </div>
    </AbsoluteFill>
  );
};
