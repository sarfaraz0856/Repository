import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import { SamplePan } from "./cards_dl";
import TL from "./mn_timeline.json";

/* Explainer cards for the "minor (child) PAN card" video: intro, the Representative Assessee basics,
   Part E of the official Form 93 (the real PDF page from Protean's downloads section), tips, outro.
   The PAN card drawing is the SAMPLE illustration from cards_dl; the names shown are fictional. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#F27A12";
const INK = "#16202E";
const GREEN = "#0B7A3E";
const RED = "#C62828";
const FPS = 30;

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const mnFrames = (k: string) => Math.round(seg(k).dur * FPS);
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

/* ---------------- Intro ---------------- */
export const CardMA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = mnFrames("MA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Minor bhi apply kar sakta hai", at: chunk("MA", 0, 1, 0.1) },
    { t: "Online, ghar baithe", at: chunk("MA", 0, 3, 0.2), dark: true },
    { t: "Documents", at: beat("MA", 2, 0.4) },
    { t: "Fees", at: chunk("MA", 2, 1, 0.1) },
    { t: "Parent ki detail kahan", at: chunk("MA", 2, 2, 0.2) },
  ];
  const cardIn = a(beat("MA", 0, 0.4));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>PROTEAN (NSDL) OFFICIAL WEBSITE</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 118, fontWeight: 900, lineHeight: 1.02, marginTop: 26, letterSpacing: -2 }}>
        Bachche ka
        <br />
        PAN Card
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 40, width: 920 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "dark" in c ? INK : "#fff", color: "dark" in c ? "#fff" : INK, fontWeight: 800, fontSize: 33, padding: "12px 26px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 70, top: 220, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SamplePan scale={0.96} rotate={5} />
        <div style={{ position: "absolute", left: 10, right: -14, bottom: -150, background: "#fff", borderRadius: 20, padding: "22px 28px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", rotate: "-2deg", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 33, fontWeight: 900 }}>
            <Icon.cake size={44} color={O} />
            <span>Minor = <span style={{ color: O }}>18 se kam</span></span>
          </div>
          <div style={{ fontSize: 25, fontWeight: 700, color: "#5B6676", marginTop: 6 }}>Form parent ya guardian bharte hain</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ---------------- Who applies, and how it works ---------------- */
export const CardMN: React.FC = () => {
  const dur = mnFrames("MN");
  const b = (i: number, o = 0) => beat("MN", i, o);
  const Tile: React.FC<{ from: number; to: number; icon: React.ReactNode; t: string; s: string; red?: boolean }> = ({ from, to, icon, t, s, red }) => {
    const on = useOn(from, to);
    return (
      <div style={card(on, { flex: 1, display: "flex", gap: 20, alignItems: "center", padding: "26px 30px", minHeight: 198 })}>
        {icon}
        <div>
          <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.15, color: red ? RED : INK }}>{t}</div>
          <div style={{ fontSize: 26, color: "#5B6676", fontWeight: 600, marginTop: 5, lineHeight: 1.3 }}>{s}</div>
        </div>
      </div>
    );
  };
  return (
    <Frame kicker="SHURU KARNE SE PEHLE" title="Minor ka PAN kaise banta hai?" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <In at={b(1, 0.1)}>
          <div style={card(useOn(b(1), b(2)), { display: "flex", gap: 22, alignItems: "center", padding: "24px 30px", minHeight: 150 })}>
            <Icon.shield size={60} color={O} />
            <div>
              <div style={{ fontSize: 36, fontWeight: 900 }}>Income Tax Act 2025, Section 303</div>
              <div style={{ fontSize: 27, color: "#5B6676", fontWeight: 600, marginTop: 4 }}>Minor ko Representative Assessee represent kar sakta hai</div>
            </div>
          </div>
        </In>
        <div style={{ display: "flex", gap: 20 }}>
          <In at={b(2, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(2)} to={b(3)} icon={<Icon.card size={60} color={O} />} t="PAN bachche ke naam" s="Card par naam bachche ka hi hota hai" /></In>
          <In at={b(3, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(3)} to={b(4)} icon={<Icon.id size={58} color={O} />} t="Form parent bharte hain" s="Unhi ko Representative Assessee kehte hain" /></In>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <In at={b(4, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(4)} to={b(5)} icon={<Icon.doc size={56} color={GREEN} />} t="Detail bachche ki" s="Naam, date of birth aur Aadhaar bachche ka" /></In>
          <In at={b(5, 0.1)} style={{ flex: 1, display: "flex" }}><Tile from={b(5)} to={b(6)} icon={<Icon.bank size={58} color={GREEN} />} t="Kaam kahan aata hai" s="Bachche ke naam ki investment ya bank ke kaam mein" /></In>
        </div>
        <In at={b(6, 0.2)}>
          <div style={{ background: RED, color: "#fff", borderRadius: 18, padding: "18px 30px", fontSize: 32, fontWeight: 800, display: "flex", alignItems: "center", gap: 16 }}>
            <Icon.warn size={46} color="#fff" />
            Ek bachche ka bhi ek hi PAN – ek se zyada PAN rakhna illegal hai
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- Part E of the official Form 93 ---------------- */
export const CardMP: React.FC = () => {
  const dur = mnFrames("MP");
  const b = (i: number, o = 0) => beat("MP", i, o);
  /* the picture is the real Form 93 page from Protean's downloads section, shown whole; the boxes
     mark the fields as the lines explain them (tops/heights are fractions of the picture height) */
  const Mark: React.FC<{ from: number; to: number; top: number; height: number; label: string }> = ({ from, to, top, height, label }) => {
    const on = useOn(from, to);
    if (on <= 0.01) return null;
    return (
      <div style={{ position: "absolute", left: "0.6%", right: "0.6%", top: `${top}%`, height: `${height}%`, border: `5px solid ${GREEN}`, borderRadius: 10, background: "rgba(11,122,62,0.09)", opacity: on }}>
        <div style={{ position: "absolute", right: 10, top: 8, background: GREEN, color: "#fff", fontSize: 26, fontWeight: 800, padding: "5px 16px", borderRadius: 8 }}>{label}</div>
      </div>
    );
  };
  /* the two side notes sit over the bottom of the sheet, one at a time */
  const Note: React.FC<{ from: number; to: number; icon: React.ReactNode; children: React.ReactNode }> = ({ from, to, icon, children }) => {
    const on = useOn(from, to);
    if (on <= 0.01) return null;
    return (
      <div style={{ position: "absolute", left: 26, right: 26, bottom: 26, opacity: on, translate: `0px ${(1 - on) * 16}px` }}>
        <div style={{ background: "#fff", border: `4px solid ${O}`, borderRadius: 18, boxShadow: "0 16px 40px rgba(0,0,0,.18)", padding: "20px 28px", display: "flex", gap: 18, alignItems: "center" }}>
          {icon}
          <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.25 }}>{children}</div>
        </div>
      </div>
    );
  };
  return (
    <Frame kicker="OFFICIAL FORM 93 PDF – TINPAN.PROTEANTECH.IN" title="Part E – Representative Assessee" dur={dur}>
      <div style={{ position: "relative", height: "calc(100% - 46px)", borderRadius: 18, border: `3px solid ${O}`, background: "#fff", overflow: "hidden" }}>
        <div style={{ position: "relative", width: "100%" }}>
          <Img src={staticFile("form93-part-e.png")} style={{ width: "100%", display: "block" }} />
          <Mark from={b(2)} to={b(3)} top={8.4} height={15.2} label="Parent ka naam" />
          <Mark from={b(3)} to={b(4)} top={23.4} height={11.8} label="PAN / Aadhaar" />
          <Mark from={b(4)} to={b(5, 0.4)} top={36.3} height={56.8} label="Address + Mobile + Email" />
        </div>
        <Note from={b(1)} to={b(2)} icon={<Icon.warn size={52} color={RED} />}>
          Applicant minor hai to <span style={{ color: RED }}>ye part bharna compulsory</span>
        </Note>
        <Note from={b(5, 0.3)} to={dur} icon={<Icon.sign size={52} color={O} />}>
          Declaration par sign bhi parent hi karte hain, bachche ki taraf se
        </Note>
      </div>
    </Frame>
  );
};

/* ---------------- Tips ---------------- */
export const CardMT: React.FC = () => {
  const dur = mnFrames("MT");
  const b = (i: number, o = 0) => beat("MT", i, o);
  const rows = [
    { i: <Icon.photo size={54} color={O} />, t: "Card par photo aur signature nahi", s: "Photo ki jagah \u201cMinor\u201d print hota hai (form ke saath photo lagti hai)", from: b(1), to: b(2) },
    { i: <Icon.cake size={54} color={RED} />, t: "18 saal ke baad update", s: "Photo aur signature judwane ke liye PAN update karwana hota hai", from: b(2), to: b(3) },
    { i: <Icon.doc size={54} color={GREEN} />, t: "Parent ka proof bhi dena hai", s: "Representative Assessee ka identity + address proof compulsory", from: b(3), to: b(4) },
    { i: <Icon.id size={54} color={GREEN} />, t: "Dono parents ke naam", s: "Mata aur pita, dono ke naam \u2013 single parent case chhodkar", from: b(4), to: dur },
  ];
  return (
    <Frame kicker="DHYAN RAKHIYE" title="Kuchh kaam ki baatein" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {rows.map((r, k) => {
          const on = useOn(r.from, r.to);
          return (
            <In key={k} at={r.from - 6}>
              <div style={card(on, { display: "flex", gap: 22, alignItems: "center", padding: "26px 30px", minHeight: 170 })}>
                {r.i}
                <div>
                  <div style={{ fontSize: 36, fontWeight: 900 }}>{r.t}</div>
                  <div style={{ fontSize: 26, color: "#5B6676", fontWeight: 600, marginTop: 4 }}>{r.s}</div>
                </div>
              </div>
            </In>
          );
        })}
      </div>
    </Frame>
  );
};

/* ---------------- Recap + outro ---------------- */
export const CardMI: React.FC = () => {
  const f = useCurrentFrame();
  const dur = mnFrames("MI");
  const a = (at: number) => interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const items = [
    "PAN bachche ke naam",
    "Form parent bharte hain",
    "Bachche ka Aadhaar + parent ka proof",
    "Part E – Representative Assessee",
    "Fees ₹101 / ₹107",
    "Card normally 2 hafte",
    "18 saal par update",
  ];
  const start = beat("MI", 0, 0.5);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", padding: "80px 110px", opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3 }}>RECAP</div>
      <div style={{ opacity: a(8), fontSize: 76, fontWeight: 900, marginTop: 6, letterSpacing: -1 }}>Bachche ka PAN – short mein</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 40, width: 1500 }}>
        {items.map((t, i) => (
          <div key={t} style={{ opacity: a(start + i * 8), translate: `0px ${(1 - a(start + i * 8)) * 16}px`, background: "#fff", color: INK, fontWeight: 800, fontSize: 34, padding: "14px 28px", borderRadius: 14 }}>{t}</div>
        ))}
      </div>
      <div style={{ marginTop: "auto", display: "flex", gap: 26, alignItems: "center" }}>
        {[{ i: <Icon.thumb size={56} color="#fff" />, t: "LIKE" }, { i: <Icon.share size={56} color="#fff" />, t: "SHARE" }, { i: <Icon.bell size={56} color="#fff" />, t: "SUBSCRIBE" }].map((x, i) => (
          <div key={x.t} style={{ opacity: a(beat("MI", 2, 0.2) + i * 7), display: "flex", alignItems: "center", gap: 14, background: "rgba(0,0,0,0.2)", padding: "14px 28px", borderRadius: 16, fontSize: 36, fontWeight: 900 }}>
            {x.i}
            {x.t}
          </div>
        ))}
        <div style={{ marginLeft: "auto", fontSize: 34, fontWeight: 900 }}>Service Queries</div>
      </div>
    </AbsoluteFill>
  );
};
