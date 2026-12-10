import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import { SamplePan } from "./cards_dl";
import TL from "./st_timeline.json";

/* Explainer cards for the "PAN application status" video (intro, what you need, status messages, SMS / call, outro).
   The acknowledgement number shown is a sample. The PAN card is the SAMPLE illustration from cards_dl. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const O = "#F27A12";
const INK = "#16202E";
const GREEN = "#0B7A3E";
const FPS = 30;
const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
const ACK = "881030219876543";

type Seg = { dur: number; lines: { start: number; end: number; cs?: number[] }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
export const stFrames = (k: string) => Math.round(seg(k).dur * FPS);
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

const Tip: React.FC<{ on: number; icon: React.ReactNode; q: string; children: React.ReactNode }> = ({ on, icon, q, children }) => (
  <div style={{ display: "flex", gap: 26, alignItems: "center", background: "#fff", border: `3px solid ${on > 0 ? `rgba(242,122,18,${0.3 + on * 0.7})` : "#F0E2D2"}`, boxShadow: on > 0 ? `0 14px 40px rgba(242,122,18,${0.22 * on})` : "0 6px 18px rgba(0,0,0,0.05)", borderRadius: 22, padding: "30px 34px" }}>
    {icon}
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 42, fontWeight: 900 }}>{q}</div>
      <div style={{ fontSize: 30, color: "#5B6676", marginTop: 6, fontWeight: 600, lineHeight: 1.35 }}>{children}</div>
    </div>
  </div>
);

/* ---------------- Intro ---------------- */
export const CardSA: React.FC = () => {
  const f = useCurrentFrame();
  const dur = stFrames("SA");
  const a = (at: number) => interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease });
  const fade = interpolate(f, [dur - 10, dur], [1, 0], clamp);
  const chips = [
    { t: "Official Website", at: beat("SA", 1, 0.3) },
    { t: "Step by Step", at: chunk("SA", 1, 1, 1.5) },
    { t: "SMS se", at: beat("SA", 2, 0.3) },
    { t: "Call se", at: beat("SA", 2, 1.3) },
  ];
  const cardIn = a(chunk("SA", 0, 1, 0.2));
  const steps = ["Applied", "Under Process", "Dispatched"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", justifyContent: "center", paddingLeft: 120, opacity: fade }}>
      <div style={{ opacity: a(4), fontSize: 30, fontWeight: 800, letterSpacing: 3, background: "rgba(0,0,0,0.18)", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 10 }}>PROTEAN (NSDL) OFFICIAL WEBSITE</div>
      <div style={{ opacity: a(10), translate: `0px ${(1 - a(10)) * 24}px`, fontSize: 128, fontWeight: 900, lineHeight: 1.02, marginTop: 28, letterSpacing: -2 }}>
        PAN Card
        <br />
        Status Check
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 44, width: 980 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ opacity: a(c.at), translate: `0px ${(1 - a(c.at)) * 18}px`, background: "#fff", color: INK, fontWeight: 800, fontSize: 34, padding: "12px 26px", borderRadius: 14 }}>{c.t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 70, top: 210, opacity: cardIn, translate: `${(1 - cardIn) * 60}px 0px` }}>
        <SamplePan scale={0.98} rotate={5} />
        {/* where is my card? a small 3-step tracker under the card */}
        <div style={{ position: "absolute", left: 6, right: -10, bottom: -150, background: "#fff", borderRadius: 20, padding: "22px 26px 18px", boxShadow: "0 16px 40px rgba(0,0,0,.3)", rotate: "-2deg", display: "flex", justifyContent: "space-between" }}>
          {steps.map((s, i) => {
            const on = f >= chunk("SA", 0, 1, 0.9) + i * 12;
            return (
              <div key={s} style={{ textAlign: "center", flex: 1, position: "relative" }}>
                {i > 0 && <div style={{ position: "absolute", left: "-50%", right: "50%", top: 22, height: 6, background: on ? GREEN : "#D9DEE5" }} />}
                <div style={{ position: "relative", width: 50, height: 50, borderRadius: 25, margin: "0 auto", background: on ? GREEN : "#D9DEE5", display: "flex", alignItems: "center", justifyContent: "center" }}>{on && <Icon.check size={32} color="#fff" />}</div>
                <div style={{ color: INK, fontWeight: 800, fontSize: 24, marginTop: 8 }}>{s}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, bottom: 70, opacity: a(30), fontSize: 32, fontWeight: 800 }}>Service Queries</div>
    </AbsoluteFill>
  );
};

/* ---------------- What you need ---------------- */
export const CardSN: React.FC = () => {
  const dur = stFrames("SN");
  const b = (i: number, o = 0) => beat("SN", i, o);
  const on1 = useOn(b(0), b(2));
  const Small: React.FC<{ icon: React.ReactNode; t: string; s: string }> = ({ icon, t, s }) => (
    <div style={{ flex: 1, display: "flex", gap: 20, alignItems: "center", background: "#fff", border: "3px solid #F0E2D2", borderRadius: 20, padding: "24px 28px" }}>
      {icon}
      <div>
        <div style={{ fontSize: 36, fontWeight: 900 }}>{t}</div>
        <div style={{ fontSize: 27, color: "#5B6676", fontWeight: 600 }}>{s}</div>
      </div>
    </div>
  );
  return (
    <Frame kicker="SHURU KARNE SE PEHLE" title="Status check ke liye kya chahiye?" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <In at={chunk("SN", 0, 1, -0.2)}>
          <div style={{ display: "flex", gap: 26, alignItems: "center", background: "#fff", border: `3px solid rgba(242,122,18,${0.3 + on1 * 0.7})`, boxShadow: `0 14px 40px rgba(242,122,18,${0.22 * on1})`, borderRadius: 22, padding: "30px 36px" }}>
            <Icon.doc size={76} color={O} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 46, fontWeight: 900 }}>15 digit ka Acknowledgement Number</div>
              <div style={{ fontSize: 30, color: "#5B6676", marginTop: 4, fontWeight: 600 }}>PAN apply karne ke baad milta hai</div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 800, background: "#FFF3E2", border: `3px dashed ${O}`, borderRadius: 14, padding: "12px 22px", letterSpacing: 1 }}>{ACK}</div>
          </div>
        </In>
        <div style={{ display: "flex", gap: 26 }}>
          <In at={chunk("SN", 1, 1, 0.0)} style={{ flex: 1, display: "flex" }}><Small icon={<Icon.doc size={60} color={O} />} t="Acknowledgement Slip" s="Slip par likha hota hai" /></In>
          <In at={chunk("SN", 1, 2, 0.0)} style={{ flex: 1, display: "flex" }}><Small icon={<Icon.mail size={60} color={O} />} t="Email" s="Email par bhi aata hai" /></In>
        </div>
        <In at={b(2, 0.3)}>
          <div style={{ background: INK, color: "#fff", borderRadius: 18, padding: "22px 32px", fontSize: 34, fontWeight: 800, display: "flex", alignItems: "center", gap: 18 }}>
            <Icon.warn size={46} color="#FFC21A" /> Status apply karne ke 3 din baad dikhna shuru hota hai
          </div>
        </In>
        <In at={b(3, 0.3)}>
          <div style={{ background: GREEN, color: "#fff", borderRadius: 18, padding: "22px 32px", fontSize: 34, fontWeight: 800, display: "flex", alignItems: "center", gap: 18 }}>
            <Icon.mailbox size={46} color="#fff" /> PAN card bankar dispatch hone mein normally 2 hafte tak
          </div>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- What the status can say ---------------- */
export const CardST: React.FC = () => {
  const dur = stFrames("ST");
  const b = (i: number, o = 0) => beat("ST", i, o);
  const on1 = useOn(b(1), b(2));
  const on2 = useOn(b(2), b(3));
  const on3 = useOn(b(3), dur);
  return (
    <Frame kicker="STATUS KA MATLAB" title="Status mein kya kya likha aata hai?" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <In at={b(1, 0.1)}>
          <Tip on={on1} icon={<Icon.refresh size={70} color={O} />} q="Under Process">
            Aapki application par abhi kaam chal raha hai
          </Tip>
        </In>
        <In at={b(2, 0.1)}>
          <Tip on={on2} icon={<Icon.mailbox size={70} color={GREEN} />} q="Card Dispatch ho gaya">
            Speed Post ka tracking number bhi dikhta hai
            <In at={chunk("ST", 2, 1, 0.1)} style={{ marginTop: 10 }}>
              <span style={{ background: GREEN, color: "#fff", borderRadius: 12, padding: "8px 18px", fontWeight: 800, fontSize: 30 }}>India Post ki website par card track karein</span>
            </In>
          </Tip>
        </In>
        <In at={b(3, 0.1)}>
          <Tip on={on3} icon={<Icon.warn size={70} color="#C62828" />} q="Application mein koi problem">
            Wo bhi isi status mein likha aata hai
          </Tip>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- SMS / call / UTI ---------------- */
export const CardSM: React.FC = () => {
  const dur = stFrames("SM");
  const b = (i: number, o = 0) => beat("SM", i, o);
  const on1 = useOn(b(1), b(2));
  const on2 = useOn(b(2), b(3));
  const on3 = useOn(b(3), dur);
  return (
    <Frame kicker="AUR OPTION" title="SMS ya Call se bhi status pata karein" dur={dur}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <In at={b(1, 0.1)}>
          <Tip on={on1} icon={<Icon.comment size={70} color={O} />} q="1. SMS">
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginTop: 4 }}>
              <In at={chunk("SM", 1, 0, 1.0)}>
                <span style={{ fontFamily: MONO, background: "#FFF3E2", border: `3px dashed ${O}`, color: INK, borderRadius: 12, padding: "8px 18px", fontWeight: 800, fontSize: 36 }}>PTNPAN {ACK}</span>
              </In>
              <In at={chunk("SM", 1, 2, 0.2)}>
                <span style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34, fontWeight: 800, color: INK }}>
                  → bhejein <span style={{ fontFamily: MONO, background: INK, color: "#fff", borderRadius: 12, padding: "8px 18px", fontSize: 38 }}>57575</span> par
                </span>
              </In>
            </div>
            <In at={chunk("SM", 1, 1, 0.0)} style={{ marginTop: 8 }}>PTNPAN, phir space, phir 15 digit ka acknowledgement number</In>
          </Tip>
        </In>
        <In at={b(2, 0.1)}>
          <Tip on={on2} icon={<Icon.phone size={70} color={O} />} q="2. Call">
            Protean ki helpline par call karke status poochh sakte hain
            <In at={b(2, 1.2)} style={{ marginTop: 10 }}>
              <span style={{ background: INK, color: "#fff", borderRadius: 12, padding: "8px 18px", fontWeight: 800, fontSize: 32 }}>Protean Helpline: 020-27218080 &nbsp;•&nbsp; 7 am – 11 pm</span>
            </In>
          </Tip>
        </In>
        <In at={b(3, 0.1)}>
          <Tip on={on3} icon={<Icon.card size={70} color={O} />} q="UTI se apply kiya tha?">
            Status UTI (UTIITSL) ki website par check hoga
          </Tip>
        </In>
      </div>
    </Frame>
  );
};

/* ---------------- Outro ---------------- */
export const CardSI: React.FC = () => {
  const f = useCurrentFrame();
  const b = (i: number, o = 0) => beat("SI", i, o);
  const pop = (at: number) => interpolate(f, [at, at + 8, at + 16], [0.6, 1.1, 1], clamp);
  const steps = ["Know Status button", "PAN - New / Change Request", "15 digit Acknowledgement No.", "Captcha + Submit", "Status screen par"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#FF9A1F 0%,#F26B0F 100%)", fontFamily: FONT, color: "#fff", padding: "90px 120px", opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>
      <div style={{ fontSize: 70, fontWeight: 900 }}>Quick Recap</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 30 }}>
        {steps.map((s, i) => (
          <In key={s} at={b(0, 0.2) + i * 5}>
            <div style={{ background: "#fff", color: INK, borderRadius: 14, padding: "16px 28px", fontSize: 40, fontWeight: 800 }}>
              <span style={{ color: O, marginRight: 10 }}>{i + 1}</span>
              {s}
            </div>
          </In>
        ))}
      </div>
      <In at={b(1, 0.1)} style={{ marginTop: 40 }}>
        <div style={{ fontSize: 36, fontWeight: 800 }}>PAN ban gaya? e-PAN download ka video – link description mein ↓</div>
      </In>
      <div style={{ display: "flex", gap: 26, marginTop: 50 }}>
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
      <div style={{ position: "absolute", left: 120, bottom: 70, fontSize: 36, fontWeight: 900 }}>Service Queries</div>
    </AbsoluteFill>
  );
};
