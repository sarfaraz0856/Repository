import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import { SamplePan } from "./cards_dl";
import TL from "./cr_timeline.json";

/* Explainer cards for the "PAN card correction" video (intro, the new form, what you need, tips, outro).
   The PAN card is the SAMPLE illustration from cards_dl; names shown are fictional. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#F27A12";
const INK = "#16202E";
const GREEN = "#0B7A3E";
const RED = "#C62828";
const FPS = 30;

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const crFrames = (k: string) => Math.round(seg(k).dur * FPS);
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

/* ---------------- Intro ---------------- */
export const CardKA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = crFrames("KA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Naam ki Spelling", at: beat("KA", 0, 0.9) },
    { t: "Date of Birth", at: chunk("KA", 0, 1, 0.2) },
    { t: "Online – Ghar Baithe", at: chunk("KA", 0, 2, 1.2) },
    { t: "Step by Step", at: chunk("KA", 1, 1, 1.4) },
    { t: "Latest Update: Form PAN CR-01", at: chunk("KA", 2, 1, 0.3), dark: true },
    { t: "Documents", at: beat("KA", 3, 0.5) },
    { t: "Fees", at: chunk("KA", 3, 1, 0.2) },
  ];
  const cardIn = a(beat("KA", 0, 0.3));
  const fixAt = chunk("KA", 0, 2, 0.6);
  const fixed = f >= fixAt;
  const pop = interpolate(f, [fixAt, fixAt + 8, fixAt + 16], [0.7, 1.08, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>PROTEAN (NSDL) OFFICIAL WEBSITE</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 128, fontWeight: 900, lineHeight: 1.02, marginTop: 28, letterSpacing: -2 }}>
        PAN Card
        <br />
        Correction
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 44, width: 940 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "dark" in c ? INK : "#fff", color: "dark" in c ? "#fff" : INK, fontWeight: 800, fontSize: 34, padding: "12px 26px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 70, top: 200, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SamplePan scale={0.98} rotate={5} />
        {/* wrong spelling -> corrected spelling, under the card */}
        <div style={{ position: "absolute", left: 0, right: -14, bottom: -176, background: "#fff", borderRadius: 20, padding: "20px 26px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", rotate: "-2deg", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 800, opacity: fixed ? 0.45 : 1 }}>
            <Icon.cross size={38} color={RED} />
            <span style={{ textDecoration: fixed ? "line-through" : "none" }}>
              AMIT <span style={{ color: RED }}>KUMR</span> VERMA
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 900, marginTop: 10, opacity: fixed ? 1 : 0, scale: `${pop}`, transformOrigin: "left center" }}>
            <Icon.check size={38} color={GREEN} />
            <span>
              AMIT <span style={{ color: GREEN }}>KUMAR</span> VERMA
            </span>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ---------------- The new form (PAN CR-01) ---------------- */
export const CardKU: React.FC = () => {
  const dur = crFrames("KU");
  const b = (i: number, o = 0) => beat("KU", i, o);
  const on1 = useOn(b(1), b(2));
  const on2 = useOn(b(2), b(3));
  const on3 = useOn(b(3), b(4));
  const box = (on: number): React.CSSProperties => ({ background: "#fff", border: `3px solid rgba(242,122,18,${0.2 + on * 0.8})`, boxShadow: `0 14px 40px rgba(242,122,18,${0.22 * on})`, borderRadius: 22, padding: "34px 36px", minHeight: 220 });
  return (
    <Frame kicker="LATEST UPDATE" title="Correction ka naya form" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 28, marginTop: 0 }}>
        <div style={{ display: "flex", gap: 22 }}>
          <In at={b(1, 0.1)} style={{ flex: 1, display: "flex" }}>
            <div style={{ ...box(on1), flex: 1, display: "flex", gap: 22, alignItems: "center" }}>
              <div style={{ width: 130, borderRadius: 16, overflow: "hidden", border: `3px solid ${O}`, textAlign: "center", flexShrink: 0 }}>
                <div style={{ background: O, color: "#fff", fontSize: 24, fontWeight: 900, padding: "4px 0" }}>APRIL</div>
                <div style={{ fontSize: 68, fontWeight: 900, lineHeight: 1.15 }}>1</div>
              </div>
              <div>
                <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.15 }}>1 April se naye form</div>
                <div style={{ fontSize: 30, color: "#5B6676", fontWeight: 600, marginTop: 8 }}>PAN ke application ab naye form mein bhare jaate hain</div>
              </div>
            </div>
          </In>
          <In at={b(2, 0.1)} style={{ flex: 1, display: "flex" }}>
            <div style={{ ...box(on2), flex: 1, display: "flex", gap: 22, alignItems: "center" }}>
              <Icon.doc size={84} color={O} />
              <div>
                <div style={{ fontSize: 31, color: "#5B6676", fontWeight: 700 }}>Correction – Individual ka form</div>
                <In at={chunk("KU", 2, 1, 0.0)}>
                  <div style={{ display: "inline-block", background: INK, color: "#fff", borderRadius: 14, padding: "10px 28px", fontSize: 56, fontWeight: 900, marginTop: 8, letterSpacing: 1 }}>PAN CR-01</div>
                </In>
              </div>
            </div>
          </In>
        </div>
        <In at={b(3, 0.1)}>
          <div style={{ ...box(on3), display: "flex", gap: 26, alignItems: "center" }}>
            <Icon.id size={84} color={O} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 46, fontWeight: 900 }}>
                Aadhaar Number <span style={{ color: RED }}>compulsory</span>
              </div>
              <In at={chunk("KU", 3, 1, 0.1)}>
                <div style={{ fontSize: 34, color: "#5B6676", fontWeight: 700, marginTop: 10 }}>
                  PAN card par wahi naam print hota hai, <span style={{ color: INK }}>jo aapke Aadhaar mein hai</span>
                </div>
              </In>
            </div>
          </div>
        </In>
        <In at={b(4, 0.3)}>
          <div style={{ background: GREEN, color: "#fff", borderRadius: 18, padding: "28px 34px", fontSize: 37, fontWeight: 800, display: "flex", alignItems: "center", gap: 18 }}>
            <Icon.check size={52} color="#fff" /> Pehle Aadhaar card mein naam aur date of birth check kar lijiye
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- What you need ---------------- */
export const CardKN: React.FC = () => {
  const dur = crFrames("KN");
  const b = (i: number, o = 0) => beat("KN", i, o);
  const Item: React.FC<{ n: number; from: number; to: number; icon: React.ReactNode; t: string; s: string }> = ({ n, from, to, icon, t, s }) => {
    const on = useOn(from, to);
    return (
      <div style={{ flex: 1, display: "flex", gap: 22, alignItems: "center", background: "#fff", border: `3px solid rgba(242,122,18,${0.22 + on * 0.78})`, boxShadow: `0 14px 40px rgba(242,122,18,${0.22 * on})`, borderRadius: 22, padding: "26px 30px", minHeight: 150 }}>
        <div style={{ width: 62, height: 62, borderRadius: 31, background: O, color: "#fff", fontSize: 36, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
        {icon}
        <div>
          <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.15 }}>{t}</div>
          <div style={{ fontSize: 27, color: "#5B6676", fontWeight: 600, marginTop: 4 }}>{s}</div>
        </div>
      </div>
    );
  };
  return (
    <Frame kicker="SHURU KARNE SE PEHLE" title="Correction ke liye kya kya chahiye?" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", gap: 24 }}>
          <In at={b(1, 0.1)} style={{ flex: 1, display: "flex" }}><Item n={1} from={b(1)} to={b(2)} icon={<Icon.card size={64} color={O} />} t="PAN Number" s="aur PAN card ki copy" /></In>
          <In at={b(2, 0.1)} style={{ flex: 1, display: "flex" }}><Item n={2} from={b(2)} to={b(3)} icon={<Icon.id size={64} color={O} />} t="Aadhaar Number" s="Is form mein compulsory" /></In>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          <In at={b(3, 0.1)} style={{ flex: 1, display: "flex" }}><Item n={3} from={b(3)} to={b(4)} icon={<Icon.doc size={64} color={O} />} t="Sahi detail wala document" s="Sahi naam / sahi date of birth" /></In>
          <In at={b(4, 0.1)} style={{ flex: 1, display: "flex" }}><Item n={4} from={b(4)} to={b(5)} icon={<Icon.mail size={64} color={O} />} t="Email ID + Mobile" s="Token number email par aata hai" /></In>
        </div>
        <In at={b(5, 0.3)}>
          <div style={{ background: GREEN, color: "#fff", borderRadius: 18, padding: "24px 32px", fontSize: 35, fontWeight: 800, display: "flex", alignItems: "center", gap: 18 }}>
            <Icon.check size={48} color="#fff" /> PAN number wahi rehta hai – bas naya card sahi detail ke saath aata hai
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- What to upload: photo, signature, documents ---------------- */
export const CardKG: React.FC = () => {
  const dur = crFrames("KG");
  const b = (i: number, o = 0) => beat("KG", i, o);
  const c = (i: number, k: number, o = 0) => chunk("KG", i, k, o);
  const Col: React.FC<{ from: number; to: number; title: string; pic: React.ReactNode; children: React.ReactNode }> = ({ from, to, title, pic, children }) => {
    const on = useOn(from, to);
    return (
      <div style={{ flex: 1, background: "#fff", border: `3px solid rgba(242,122,18,${0.22 + on * 0.78})`, boxShadow: `0 14px 40px rgba(242,122,18,${0.22 * on})`, borderRadius: 22, padding: "24px 26px 22px", minHeight: 560, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", gap: 20, alignItems: "center", minHeight: 150 }}>
          {pic}
          <div style={{ fontSize: 46, fontWeight: 900 }}>{title}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 13, marginTop: 20 }}>{children}</div>
      </div>
    );
  };
  const Pt: React.FC<{ at: number; t: React.ReactNode }> = ({ at, t }) => (
    <In at={at}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 31, fontWeight: 700, lineHeight: 1.22 }}>
        <div style={{ marginTop: 5, flexShrink: 0 }}><Icon.check size={30} color={GREEN} /></div>
        <div>{t}</div>
      </div>
    </In>
  );
  const Spec: React.FC<{ at: number; items: string[] }> = ({ at, items }) => (
    <In at={at}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}>
        {items.map((t) => (
          <div key={t} style={{ background: INK, color: "#fff", borderRadius: 12, padding: "8px 16px 6px", fontSize: 28, fontWeight: 800, whiteSpace: "nowrap" }}>{t}</div>
        ))}
      </div>
    </In>
  );
  const photo = (
    <div style={{ width: 112, height: 140, borderRadius: 10, background: "#fff", border: "3px solid #C9D3E3", overflow: "hidden", flexShrink: 0 }}>
      <svg viewBox="0 0 60 75" width="106" height="134"><rect width="60" height="75" fill="#fff" /><circle cx="30" cy="27" r="13" fill="#3E6DB5" /><path d="M5 75c0-18 11-27 25-27s25 9 25 27z" fill="#3E6DB5" /></svg>
    </div>
  );
  const sign = (
    <div style={{ width: 190, height: 96, borderRadius: 10, background: "#fff", border: "3px solid #C9D3E3", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg viewBox="0 0 170 70" width="166" height="68"><path d="M12 52c10-30 20-42 26-38c8 6-10 40-4 40c6 0 12-22 20-22c6 0 0 18 6 18c6 0 8-16 14-16c5 0 2 14 8 14c8 0 10-22 20-30c6-4 4 30 14 30c8 0 14-8 40-12" fill="none" stroke="#111" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
  const pdf = (
    <div style={{ width: 106, height: 134, borderRadius: 10, background: "#fff", border: "3px solid #C9D3E3", position: "relative", flexShrink: 0 }}>
      {[26, 44, 62].map((y) => <div key={y} style={{ position: "absolute", left: 16, right: 16, top: y, height: 7, borderRadius: 4, background: "#C9D3E3" }} />)}
      <div style={{ position: "absolute", left: -3, right: -3, bottom: 14, background: RED, color: "#fff", fontSize: 26, fontWeight: 900, textAlign: "center", padding: "3px 0 1px", borderRadius: 6 }}>PDF</div>
    </div>
  );
  return (
    <Frame kicker="UPLOAD KARNE SE PEHLE" title="Photo, Signature aur Document kaise hon?" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: -8 }}>
        <div style={{ display: "flex", gap: 22 }}>
          <In at={b(0, 0.0)} style={{ flex: 1, display: "flex" }}>
            <Col from={b(0)} to={b(3)} title="Photo" pic={photo}>
              <Pt at={b(0, 0.3)} t="Nayi aur colour photo" />
              <Pt at={c(0, 1, 0.1)} t="Background white" />
              <Pt at={c(0, 2, 0.1)} t="Face saamne se poora dikhe" />
              <Pt at={b(1, 0.3)} t="Ekdum clear – card par yahi print hoti hai" />
              <Spec at={b(2, 0.4)} items={["JPEG", "200 DPI", "50 KB se kam"]} />
            </Col>
          </In>
          <In at={b(3, 0.0)} style={{ flex: 1, display: "flex" }}>
            <Col from={b(3)} to={b(5)} title="Signature" pic={sign}>
              <Pt at={b(3, 0.3)} t="Plain white paper par" />
              <Pt at={c(3, 1, 0.1)} t="Black pen se" />
              <Pt at={c(3, 2, 0.1)} t="Waisa hi, jaisa aap har jagah karte hain" />
              <Spec at={b(4, 0.4)} items={["JPEG", "50 KB se kam"]} />
            </Col>
          </In>
          <In at={b(5, 0.0)} style={{ flex: 1, display: "flex" }}>
            <Col from={b(5)} to={b(6)} title="Documents" pic={pdf}>
              <Pt at={b(5, 0.3)} t="Scan copy PDF mein" />
              <Pt at={c(5, 1, 0.1)} t="Har page clear padha jaye" />
              <Spec at={c(5, 1, 0.5)} items={["PDF", "Har page 300 KB se kam"]} />
            </Col>
          </In>
        </div>
        <div style={{ display: "flex", gap: 22 }}>
          <In at={b(6, 0.3)} style={{ flex: 1.25, display: "flex" }}>
            <div style={{ flex: 1, background: GREEN, color: "#fff", borderRadius: 18, padding: "20px 28px", fontSize: 31, fontWeight: 800, display: "flex", alignItems: "center", gap: 16 }}>
              <Icon.check size={44} color="#fff" /> Size ki limit upload wale page par likhi hoti hai – wahi follow kijiye
            </div>
          </In>
          <In at={b(7, 0.3)} style={{ flex: 1, display: "flex" }}>
            <div style={{ flex: 1, background: "#fff", border: `3px solid ${RED}`, color: RED, borderRadius: 18, padding: "20px 28px", fontSize: 31, fontWeight: 800, display: "flex", alignItems: "center", gap: 16 }}>
              <Icon.warn size={44} color={RED} /> File badi ya blur hui to accept nahi hoti
            </div>
          </In>
        </div>
      </div>
    </Frame>
  );
};

/* ---------------- Tips: reprint, status, no second PAN, helpline ---------------- */
export const CardKT: React.FC = () => {
  const dur = crFrames("KT");
  const b = (i: number, o = 0) => beat("KT", i, o);
  const Row: React.FC<{ from: number; to: number; icon: React.ReactNode; q: string; children: React.ReactNode }> = ({ from, to, icon, q, children }) => {
    const on = useOn(from, to);
    return (
      <div style={{ display: "flex", gap: 24, alignItems: "center", background: "#fff", border: `3px solid rgba(242,122,18,${0.2 + on * 0.8})`, boxShadow: `0 14px 40px rgba(242,122,18,${0.22 * on})`, borderRadius: 20, padding: "22px 32px", minHeight: 168 }}>
        {icon}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 39, fontWeight: 900, lineHeight: 1.2 }}>{q}</div>
          <div style={{ fontSize: 29, color: "#5B6676", marginTop: 6, fontWeight: 600, lineHeight: 1.35 }}>{children}</div>
        </div>
      </div>
    );
  };
  const Pill: React.FC<{ c: string; children: React.ReactNode }> = ({ c, children }) => <span style={{ background: c, color: "#fff", borderRadius: 10, padding: "4px 16px", fontWeight: 800, marginLeft: 12 }}>{children}</span>;
  return (
    <Frame kicker="DHYAN RAKHIYE" title="Kaam ki baatein" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: -14 }}>
        <In at={b(1, 0.1)}>
          <Row from={b(1)} to={b(3)} icon={<Icon.refresh size={64} color={O} />} q="Koi change nahi, bas card dobara chahiye?">
            <In at={chunk("KT", 1, 1, 1.3)}>
              <span style={{ color: INK, fontWeight: 800 }}>"Reprint PAN Card"</span> wala option use kijiye
              <In at={chunk("KT", 1, 2, 0.1)} style={{ display: "inline-block" }}><Pill c={GREEN}>Fees ₹50</Pill></In>
            </In>
            <In at={b(2, 0.4)} style={{ marginTop: 4 }}>Tabhi, jab pichla PAN application Protean ya e-Filing portal se hua ho</In>
          </Row>
        </In>
        <In at={b(3, 0.1)}>
          <Row from={b(3)} to={b(4)} icon={<Icon.search size={64} color={O} />} q="Status kaise check karein?">
            Apply karne ke 3 din baad, 15 digit Acknowledgement Number se track karein
          </Row>
        </In>
        <In at={b(4, 0.1)}>
          <Row from={b(4)} to={b(5)} icon={<Icon.warn size={64} color={RED} />} q="Pehle se PAN hai? Naya PAN apply mat kijiye">
            Correction ke liye yahi Change / Correction wala form hai
          </Row>
        </In>
        <In at={b(5, 0.1)}>
          <Row from={b(5)} to={dur} icon={<Icon.phone size={64} color={O} />} q="Koi problem aaye?">
            Protean ki helpline par call kijiye – number description mein diya hai
          </Row>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- Outro ---------------- */
export const CardKI: React.FC = () => {
  const f = useCurrentFrame();
  const b = (i: number, o = 0) => beat("KI", i, o);
  const pop = (at: number) => interpolate(f, [at, at + 8, at + 16], [0.6, 1.1, 1], clamp);
  const steps = ["Change/Correction → Apply", "Changes or Correction option", "Token Number", "Tick box + sahi detail", "Documents + Fees", "e-Sign → Acknowledgement No."];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", padding: "80px 120px", opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>
      <div style={{ fontSize: 70, fontWeight: 900 }}>Quick Recap</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 28 }}>
        {steps.map((s, i) => (
          <In key={s} at={b(0, 0.2) + i * 5}>
            <div style={{ background: "#fff", color: INK, borderRadius: 14, padding: "14px 26px", fontSize: 38, fontWeight: 800 }}>
              <span style={{ color: O, marginRight: 10 }}>{i + 1}</span>
              {s}
            </div>
          </In>
        ))}
      </div>
      <In at={b(1, 0.1)} style={{ marginTop: 36 }}>
        <div style={{ fontSize: 36, fontWeight: 800 }}>Status check aur e-PAN download ke video – link description mein ↓</div>
      </In>
      <div style={{ display: "flex", gap: 26, marginTop: 44 }}>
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
      <div style={{ position: "absolute", left: 120, bottom: 60, fontSize: 36, fontWeight: 900 }}>Service Queries</div>
    </AbsoluteFill>
  );
};
