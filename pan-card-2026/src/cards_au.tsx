import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import { SamplePan } from "./cards_dl";
import TL from "./au_timeline.json";

/* Explainer cards for the "PAN address change (Aadhaar e-KYC)" video.
   All on-screen text is in English. Every statement shown here is taken from Protean's own
   pages: the Address Update Facility page (its seven instructions and its form), the PAN FAQ
   on updating only the communication address, and the PAN services home page. The PAN card
   drawing is the SAMPLE illustration from cards_dl; the name and number on it are fictional. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#F27A12";
const INK = "#16202E";
const GREEN = "#0B7A3E";
const RED = "#C62828";
const FPS = 30;

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const auFrames = (k: string) => Math.round(seg(k).dur * FPS);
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
const RowList: React.FC<{ rows: { i: React.ReactNode; t: string; s: string; from: number; to: number }[]; gap?: number; min?: number }> = ({ rows, gap = 24, min = 136 }) => (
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

const Note: React.FC<{ at: number; color?: string; icon: React.ReactNode; children: React.ReactNode; top?: number }> = ({ at, color = O, icon, children, top = 22 }) => (
  <In at={at}>
    <div style={{ marginTop: top, background: "#fff", border: `4px solid ${color}`, borderRadius: 20, padding: "20px 30px", display: "flex", gap: 20, alignItems: "center", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
      {icon}
      <div style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.3 }}>{children}</div>
    </div>
  </In>
);

/* ======================================================= UA - intro */
export const CardUA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = auFrames("UA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Free of cost", at: beat("UA", 2, 0.4) },
    { t: "Online", at: chunk("UA", 2, 1, 0.1), dark: true },
    { t: "Through Aadhaar e-KYC", at: chunk("UA", 2, 1, 1.0) },
    { t: "Official Protean pages only", at: beat("UA", 3, 0.5) },
    { t: "And who cannot use it", at: beat("UA", 4, 0.5), dark: true },
  ];
  const cardIn = a(beat("UA", 0, 0.6));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>PROTEAN – OFFICIAL PAN PORTAL</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 108, fontWeight: 900, lineHeight: 1.02, marginTop: 26, letterSpacing: -2 }}>
        PAN Address
        <br />
        Change
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 38, width: 900 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "dark" in c ? INK : "#fff", color: "dark" in c ? "#fff" : INK, fontWeight: 800, fontSize: 31, padding: "11px 24px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 70, top: 205, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SamplePan scale={0.94} rotate={5} />
        <div style={{ position: "absolute", left: 10, right: -14, bottom: -140, background: "#fff", borderRadius: 20, padding: "22px 28px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", rotate: "-2deg", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 33, fontWeight: 900 }}>
            <Icon.home size={44} color={O} />
            <span>Old address on the <span style={{ color: RED }}>PAN record</span>?</span>
          </div>
          <div style={{ fontSize: 25, fontWeight: 700, color: "#5B6676", marginTop: 6 }}>Update it as per Aadhaar — the facility is free</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ======================================================= UB - three things to check */
export const CardUB: React.FC = () => {
  const dur = auFrames("UB");
  const b = (i: number, o = 0) => beat("UB", i, o);
  return (
    <Frame kicker="BEFORE YOU START – FROM THE OFFICIAL PAGE" title="Check three things" dur={dur}>
      <RowList min={128} gap={20} rows={[
        { i: <Icon.card size={50} color={O} />, t: "PAN is linked with Aadhaar", s: "The facility is for users who have linked their PAN with Aadhaar", from: b(1), to: dur },
        { i: <Icon.phone size={50} color={O} />, t: "Mobile number or email is registered in Aadhaar", s: "The OTP is sent there, so keep that phone with you", from: b(2), to: dur },
        { i: <Icon.home size={50} color={GREEN} />, t: "The address in Aadhaar is the right one", s: "That is the address that goes into the PAN database", from: b(3), to: dur },
      ]} />
      <Note at={b(4, 0.2)} icon={<Icon.refresh size={48} color={O} />}>
        PAN not linked with Aadhaar yet? The full <b>PAN–Aadhaar linking</b> video is on the channel.
      </Note>
    </Frame>
  );
};

/* ======================================================= UC - after Submit */
export const CardUC: React.FC = () => {
  const dur = auFrames("UC");
  const b = (i: number, o = 0) => beat("UC", i, o);
  return (
    <Frame kicker="AFTER SUBMIT – AS STATED ON THE OFFICIAL PAGE" title="What happens next" dur={dur}>
      <RowList min={98} gap={14} rows={[
        { i: <Icon.phone size={44} color={O} />, t: "An OTP comes on the Aadhaar-linked mobile / email", s: "Instruction 4 on the page", from: b(1), to: dur },
        { i: <Icon.id size={44} color={O} />, t: "Aadhaar based e-KYC is generated", s: "With that OTP", from: b(2), to: dur },
        { i: <Icon.home size={44} color={GREEN} />, t: "Address as per Aadhaar is updated in the PAN database", s: "Instruction 5 on the page", from: b(3), to: dur },
        { i: <Icon.mail size={44} color={O} />, t: "An intimation of the update is sent to you", s: "To the mobile number and e-mail ID used in this facility", from: b(4), to: dur },
        { i: <Icon.check size={44} color={GREEN} />, t: "Mobile number and e-mail ID are updated too", s: "In the PAN database of the Income Tax Department", from: b(5), to: dur },
      ]} />
      <In at={b(0, 0.6)}>
        <div style={{ marginTop: 16, fontSize: 24, fontWeight: 700, color: "#8A5A2A" }}>These steps are listed from the page's own instructions — nothing was submitted for this video.</div>
      </In>
    </Frame>
  );
};

/* ======================================================= UD - the two routes */
const Col: React.FC<{ at: number; color: string; head: string; sub: string; rows: { t: string; at: number; icon: React.ReactNode }[] }> = ({ at, color, head, sub, rows }) => {
  const f = useCurrentFrame();
  const a = (x: number) => interpolate(f, [x, x + 14], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ flex: 1, opacity: a(at), translate: `0px ${(1 - a(at)) * 22}px`, background: "#fff", border: `4px solid ${color}`, borderRadius: 24, padding: "30px 34px", boxShadow: "0 16px 40px rgba(0,0,0,.10)" }}>
      <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.1 }}>{head}</div>
      <div style={{ fontSize: 25, fontWeight: 700, color: "#5B6676", marginTop: 6 }}>{sub}</div>
      <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 16 }}>
        {rows.map((r) => (
          <div key={r.t} style={{ opacity: a(r.at), display: "flex", gap: 16, alignItems: "center" }}>
            {r.icon}
            <div style={{ fontSize: 30, fontWeight: 750, lineHeight: 1.25 }}>{r.t}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
export const CardUD: React.FC = () => {
  const dur = auFrames("UD");
  const b = (i: number, o = 0) => beat("UD", i, o);
  return (
    <Frame kicker="TWO WAYS TO CHANGE THE ADDRESS" title="Which one is for you" dur={dur}>
      <div style={{ display: "flex", gap: 30, alignItems: "stretch" }}>
        <Col at={b(1, 0.1)} color={GREEN} head="Address Update Facility" sub="Aadhaar based e-KYC" rows={[
          { t: "Free of cost", at: b(1, 1.6), icon: <Icon.check size={40} color={GREEN} /> },
          { t: "The address comes from Aadhaar", at: b(1, 2.8), icon: <Icon.home size={40} color={GREEN} /> },
          { t: "PAN must be linked with Aadhaar", at: b(2, 0.3), icon: <Icon.card size={40} color={O} /> },
          { t: "Mobile / email registered in Aadhaar", at: b(2, 2.4), icon: <Icon.phone size={40} color={O} /> },
        ]} />
        <Col at={b(3, 0.1)} color={O} head="Changes or Correction form" sub="Request for New PAN Card or/and Changes or Correction in PAN Data" rows={[
          { t: "You fill in the address yourself", at: b(3, 2.2), icon: <Icon.edit size={40} color={O} /> },
          { t: "Proof of communication address is mandatory", at: b(3, 4.2), icon: <Icon.doc size={40} color={O} /> },
          { t: "A fee applies to this form", at: b(4, 0.3), icon: <Icon.rupee size={40} color={RED} /> },
        ]} />
      </div>
    </Frame>
  );
};

/* ======================================================= UE - common queries */
export const CardUE: React.FC = () => {
  const dur = auFrames("UE");
  const b = (i: number, o = 0) => beat("UE", i, o);
  return (
    <Frame kicker="COMMON QUERIES" title="Questions people ask the most" dur={dur}>
      <Grid min={150} rows={[
        { i: <Icon.rupee size={44} color={GREEN} />, t: "How much is the fee?", s: "Nothing — the page says the facility is free of cost", from: b(1), to: dur },
        { i: <Icon.edit size={44} color={RED} />, t: "Can I type a new address?", s: "No — the address is updated as per Aadhaar only", from: b(2), to: dur },
        { i: <Icon.phone size={44} color={O} />, t: "Which mobile is in my Aadhaar?", s: "The page links to the UIDAI site to check it", from: b(3), to: dur },
        { i: <Icon.card size={44} color={O} />, t: "Will a new PAN card be delivered?", s: "The page only speaks of updating the PAN database", from: b(4), to: dur },
        { i: <Icon.mailbox size={44} color={GREEN} />, t: "Want the card itself?", s: "'Re-print PAN Card' is a separate option on the home page", from: b(5), to: dur },
        { i: <Icon.bell size={44} color={O} />, t: "Facing a problem?", s: "Protean customer care 020-27218080, 7 am to 11 pm, any day", from: b(6), to: dur },
      ]} />
    </Frame>
  );
};

/* ======================================================= UF - recap and outro */
export const CardUF: React.FC = () => {
  const f = useCurrentFrame();
  const dur = auFrames("UF");
  const b = (i: number, o = 0) => beat("UF", i, o);
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 12, dur], [1, 0], clamp);
  const rows = [
    { t: "A free facility on Protean's official site", at: b(0, 0.6) },
    { t: "The address is taken from your Aadhaar", at: b(0, 2.2) },
    { t: "Check the site name in the address bar", at: b(1, 0.6) },
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", padding: "80px 110px", opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>IN SHORT</div>
      <div style={{ opacity: a(10), fontSize: 84, fontWeight: 900, marginTop: 20, lineHeight: 1.05, letterSpacing: -2 }}>New address, as per Aadhaar</div>
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 18, width: 1040 }}>
        {rows.map((r) => (
          <div key={r.t} style={{ opacity: a(r.at), translate: `0px ${(1 - a(r.at)) * 18}px`, background: "rgba(255,255,255,0.96)", color: INK, borderRadius: 18, padding: "20px 28px", display: "flex", gap: 18, alignItems: "center" }}>
            <Icon.check size={44} color={GREEN} />
            <div style={{ fontSize: 34, fontWeight: 800 }}>{r.t}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: a(b(2, 0.3)), marginTop: 30, fontSize: 32, fontWeight: 750, lineHeight: 1.35, width: 1120, position: "relative", zIndex: 2 }}>
        PAN apply, correction, reprint and Aadhaar link — every video is on the channel.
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
