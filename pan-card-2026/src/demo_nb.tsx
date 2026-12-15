import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FONT, Icon } from "./ui";
import TL from "./nb_timeline.json";
import { SampleDebit } from "./cards_nb";

/* Coded DEMO screens for the steps that come after 'Proceed' in the "SBI Net Banking registration"
   video (segments WC, WD, WE).

   These are NOT recordings of the bank's site and are not meant to pass as one: Proceed cannot be
   pressed on the real site without a real account, a real OTP and a solved captcha. So the later
   steps are drawn here, and every frame carries a "DEMO SCREEN" bar saying it is a recreation.
   There is no bank logo and no address bar. Headings, labels and messages are the wording the
   registration pages themselves load (see the fact list in full/make_script_nb.py); the layout is
   ours. Everything typed is a masked sample. */

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const P = "#4A2A80";      // heading / button purple
export const PL = "#EFEAF8";     // light purple panel
export const INK = "#1D2330";
export const GREY = "#667085";
export const GREEN = "#0B7A3E";
export const RED = "#C62828";
export const O = "#F27A12";
export const FPS = 30;

type Seg = { dur: number; lines: { start: number; end: number }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
const frames = (k: string) => Math.round(seg(k).dur * FPS);
const beat = (k: string, i: number, off = 0) => Math.round((seg(k).lines[i].start + off) * FPS);

/* ---------------------------------------------------------------- shell */
export const Shell: React.FC<{ dur: number; note?: string; children: React.ReactNode }> = ({ dur, note, children }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 10, dur - 10, dur], [0, 1, 1, 0], clamp);
  const pulse = interpolate(f, [8, 22, 36, 50, 64], [1, 1.08, 1, 1.08, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#F4F2F9", fontFamily: FONT, color: INK }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 88, background: P, display: "flex", alignItems: "center", padding: "0 44px", gap: 22 }}>
        <div style={{ background: "#FFD23F", color: INK, fontWeight: 900, fontSize: 30, letterSpacing: 2, padding: "7px 20px", borderRadius: 10, scale: String(pulse) }}>DEMO SCREEN</div>
        <div style={{ color: "#fff", fontSize: 28, fontWeight: 700 }}>Recreated for explanation — this is not the real SBI website</div>
        <div style={{ marginLeft: "auto", color: "#fff", fontSize: 26, fontWeight: 800, opacity: 0.9 }}>Service Queries</div>
      </div>
      <AbsoluteFill style={{ opacity: fade }}>{children}</AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 23, fontWeight: 700, color: "#5E5873" }}>
        {note ?? "The wording is taken from SBI's registration pages. The layout is a demo — the real screen may look different."}
      </div>
    </AbsoluteFill>
  );
};

/* white screen panel: 1620 x 850 at (150, 118) */
export const PX = 150, PY = 118, PW = 1620, PH = 850, BAR = 124;
const BTN = { x: PX + PW - 60 - 150, y: PY + PH - BAR / 2 };   // centre of the Proceed / Submit button

export const Screen: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  if (f < from - 2 || f > to + 2) return null;
  const p = interpolate(f, [from, from + 10, to - 6, to], [0, 1, 1, 0], clamp);
  const sl = interpolate(f, [from, from + 12], [40, 0], { ...clamp, easing: ease });
  return (
    <div style={{ position: "absolute", left: PX, top: PY, width: PW, height: PH, background: "#fff", borderRadius: 28, boxShadow: "0 20px 60px rgba(40,20,80,.16)", overflow: "hidden", opacity: p, translate: `${sl}px 0px` }}>
      {children}
    </div>
  );
};

const STEPS = ["Account Identification", "OTP", "Debit Card Authentication", "Set Username & Password"];
const Side: React.FC<{ step?: number; title?: string; children?: React.ReactNode }> = ({ step, title, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 500, background: PL, padding: "46px 40px" }}>
    <div style={{ fontSize: 24, fontWeight: 800, color: P, letterSpacing: 1.5 }}>{title ?? "NEW USER REGISTRATION"}</div>
    {step !== undefined && (
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 18 }}>
        {STEPS.map((s, i) => {
          const done = i < step, cur = i === step;
          return (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 16, opacity: done || cur ? 1 : 0.5 }}>
              <div style={{ width: 46, height: 46, borderRadius: 23, flexShrink: 0, background: done ? GREEN : cur ? P : "#fff", border: `3px solid ${done ? GREEN : P}`, color: done || cur ? "#fff" : P, fontSize: 24, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {done ? <Icon.check size={26} color="#fff" /> : i + 1}
              </div>
              <div style={{ fontSize: 27, fontWeight: cur ? 900 : 700, color: cur ? P : INK, lineHeight: 1.2 }}>{s}</div>
            </div>
          );
        })}
      </div>
    )}
    {children}
  </div>
);

const Main: React.FC<{ head: string; sub?: string; children: React.ReactNode }> = ({ head, sub, children }) => (
  <div style={{ position: "absolute", left: 500, right: 0, top: 0, bottom: BAR, padding: "46px 64px 0 64px" }}>
    <div style={{ fontSize: 52, fontWeight: 900, color: P, letterSpacing: -0.5, lineHeight: 1.1 }}>{head}</div>
    {sub && <div style={{ fontSize: 28, fontWeight: 600, color: GREY, marginTop: 12, lineHeight: 1.35 }}>{sub}</div>}
    <div style={{ marginTop: 30 }}>{children}</div>
  </div>
);

const Bottom: React.FC<{ next?: string; btn: string; press?: number; note?: React.ReactNode }> = ({ next, btn, press, note }) => {
  const f = useCurrentFrame();
  const d = press === undefined ? 0 : interpolate(f, [press - 2, press + 2, press + 8], [0, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 500, right: 0, bottom: 0, height: BAR, borderTop: "2px solid #E4DFF0", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 60px", gap: 30 }}>
      {note && <div style={{ marginRight: "auto" }}>{note}</div>}
      {next && (
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 22, color: GREY, fontWeight: 600 }}>up next</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{next}</div>
        </div>
      )}
      <div style={{ width: 300, height: 76, borderRadius: 38, background: P, color: "#fff", fontSize: 32, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, scale: String(1 - d * 0.06), boxShadow: `0 0 0 ${d * 14}px rgba(74,42,128,${0.25 * d})` }}>
        {btn} <span style={{ fontSize: 34 }}>→</span>
      </div>
    </div>
  );
};

/* underlined input like a material form field; `chars` = how many sample characters are shown */
export const Field: React.FC<{ label: string; value: string; chars?: number; hint?: string; w?: number; mask?: boolean; prefix?: string }> = ({ label, value, chars, hint, w = 860, mask, prefix }) => {
  const f = useCurrentFrame();
  const n = chars === undefined ? value.length : Math.max(0, Math.min(value.length, chars));
  const shown = mask ? "●".repeat(n) : value.slice(0, n);
  const typing = chars !== undefined && n > 0 && n < value.length;
  return (
    <div style={{ width: w, marginBottom: 26 }}>
      <div style={{ fontSize: 26, fontWeight: 700, color: GREY }}>{label}</div>
      <div style={{ height: 58, borderBottom: `3px solid ${n ? P : "#B8B2C8"}`, display: "flex", alignItems: "center", fontSize: mask ? 26 : 34, fontWeight: 700, letterSpacing: mask ? 5 : 1, color: INK, whiteSpace: "nowrap" }}>
        {prefix && <span style={{ fontSize: 34, letterSpacing: 1, marginRight: 16 }}>{prefix}</span>}
        {shown}
        {typing && <span style={{ width: 3, height: 36, background: P, marginLeft: 4, opacity: f % 16 < 9 ? 1 : 0 }} />}
      </div>
      {hint && <div style={{ fontSize: 24, color: GREY, fontWeight: 600, marginTop: 8 }}>{hint}</div>}
    </div>
  );
};
export const typed = (f: number, from: number, per = 3) => Math.floor((f - from) / per);

/* mouse pointer that glides between points and shows a ring on each click */
export const Cursor: React.FC<{ path: { f: number; x: number; y: number }[]; clicks: number[] }> = ({ path, clicks }) => {
  const f = useCurrentFrame();
  const fs = path.map((p) => p.f);
  const x = interpolate(f, fs, path.map((p) => p.x), { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const y = interpolate(f, fs, path.map((p) => p.y), { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <>
      {clicks.map((c) => {
        const r = interpolate(f, [c, c + 12], [0, 1], clamp);
        return f >= c && f <= c + 12 ? <div key={c} style={{ position: "absolute", left: x - 40, top: y - 40, width: 80, height: 80, borderRadius: 40, border: `5px solid ${O}`, opacity: 1 - r, scale: String(0.3 + r) }} /> : null;
      })}
      <svg width={44} height={52} viewBox="0 0 22 26" style={{ position: "absolute", left: x, top: y, filter: "drop-shadow(0 3px 4px rgba(0,0,0,.35))" }}>
        <path d="M2 1 L2 20 L7 15.5 L10.5 23.5 L13.5 22.2 L10 14.5 L17 14.5 Z" fill="#111" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
      </svg>
    </>
  );
};

/* ======================================================= WC - Proceed, OTP, debit card, username, success */
export const CardWC: React.FC = () => {
  const f = useCurrentFrame();
  const dur = frames("WC");
  const b = (i: number, o = 0) => beat("WC", i, o);
  const cut = [0, b(1) - 6, b(2) - 6, b(3) - 6, b(4) - 6, dur];     // screen changes
  const click = [cut[1] - 10, cut[2] - 10, cut[3] - 10, cut[4] - 10]; // the button press that leads to each change
  const rest = { x: 1250, y: 640 };
  const path = [{ f: 0, ...rest }];
  click.forEach((c, i) => {
    const after = i === click.length - 1 ? { x: 1640, y: 880 } : rest;   // keep clear of the success message
    path.push({ f: Math.max(c - 34, cut[i] + 12), ...rest }, { f: c - 6, x: BTN.x, y: BTN.y }, { f: c + 12, x: BTN.x, y: BTN.y }, { f: c + 30, ...after });
  });
  const ok = interpolate(f, [cut[4] + 6, cut[4] + 22], [0, 1], { ...clamp, easing: ease });
  const sms = interpolate(f, [b(5), b(5) + 14], [0, 1], { ...clamp, easing: ease });
  return (
    <Shell dur={dur}>
      <Screen from={cut[0]} to={cut[1]}>
        <Side step={0} />
        <Main head="Account Identification">
          <Field label="Account Number" value="00000000000" mask hint="Found on the first page of your passbook or monthly statement." />
          <Field label="Mobile Number" value="0000000000" mask prefix="+91" />
          <div style={{ display: "flex", alignItems: "flex-end", gap: 30 }}>
            <Field label="Enter Captcha" value="00000" mask w={360} />
            <div style={{ width: 250, height: 70, marginBottom: 26, borderRadius: 10, background: "repeating-linear-gradient(45deg,#E7E2F2,#E7E2F2 12px,#F4F1FA 12px,#F4F1FA 24px)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: GREY }}>captcha image</div>
          </div>
        </Main>
        <Bottom next="Debit Card Authentication" btn="Proceed" press={click[0]} />
      </Screen>

      <Screen from={cut[1]} to={cut[2]}>
        <Side step={1} />
        <Main head="OTP" sub="We have sent an OTP to your mobile number registered with your bank account. Please enter the OTP and Proceed.">
          <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const on = f >= b(1, 2.2) + i * 7;
              return (
                <div key={i} style={{ width: 92, height: 108, borderRadius: 16, border: `3px solid ${on ? P : "#B8B2C8"}`, background: on ? PL : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: INK }}>{on ? "●" : ""}</div>
              );
            })}
          </div>
          <div style={{ marginTop: 30, fontSize: 26, fontWeight: 800, color: P, letterSpacing: 1 }}>RESEND OTP</div>
          <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 16, fontSize: 26, fontWeight: 700, color: RED }}>
            <Icon.phone size={38} color={RED} /> The OTP is only for you — never tell it to anyone.
          </div>
        </Main>
        <Bottom next="Debit Card Authentication" btn="Proceed" press={click[1]} />
      </Screen>

      <Screen from={cut[2]} to={cut[3]}>
        <Side step={2} />
        <Main head="Debit Card Authentication" sub="Please verify your account through your debit card details.">
          <div style={{ display: "flex", gap: 50, alignItems: "center", marginTop: 6 }}>
            <div style={{ width: 392, height: 245, position: "relative", flexShrink: 0 }}>
              <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", scale: "0.7" }}>
                <SampleDebit />
              </div>
            </div>
            <div>
              <div style={{ fontSize: 30, fontWeight: 900, marginBottom: 20 }}>Debit Card Details</div>
              <Field label="Details of your own debit card (sample shown)" value="0000000000000000" mask chars={typed(f, b(2, 2.4), 3)} w={560} />
            </div>
          </div>
        </Main>
        <Bottom next="Set Username & Password" btn="Proceed" press={click[2]} />
      </Screen>

      <Screen from={cut[3]} to={cut[4]}>
        <Side step={3} />
        <Main head="Set Username & Password">
          <Field label="Username" value="sampleuser01" chars={typed(f, b(3, 0.2), 2)} />
          <Field label="Password" value="0000000000" mask chars={typed(f, b(3, 1.1), 2)} />
          <Field label="Confirm Password" value="0000000000" mask chars={typed(f, b(3, 1.8), 2)} />
        </Main>
        <Bottom btn="Submit" press={click[3]} />
      </Screen>

      <Screen from={cut[4]} to={dur + 20}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 140px", textAlign: "center" }}>
          <div style={{ width: 150, height: 150, borderRadius: 75, background: GREEN, display: "flex", alignItems: "center", justifyContent: "center", scale: String(0.5 + ok * 0.5), opacity: ok }}>
            <Icon.check size={96} color="#fff" />
          </div>
          <div style={{ fontSize: 50, fontWeight: 900, color: INK, marginTop: 36, lineHeight: 1.2, opacity: ok }}>You have successfully registered a username and password for YONO Web</div>
          <div style={{ marginTop: 40, opacity: sms, translate: `0px ${(1 - sms) * 20}px`, display: "flex", alignItems: "center", gap: 22, background: PL, border: `3px solid ${P}`, borderRadius: 20, padding: "22px 34px" }}>
            <Icon.mail size={50} color={P} />
            <div style={{ fontSize: 31, fontWeight: 700, lineHeight: 1.3, textAlign: "left" }}>The username linked to your account has also been shared with you over SMS and E-mail</div>
          </div>
        </div>
      </Screen>

      <Cursor path={path} clicks={click} />
    </Shell>
  );
};

/* ======================================================= WD - transaction rights */
export const CardWD: React.FC = () => {
  const f = useCurrentFrame();
  const dur = frames("WD");
  const b = (i: number, o = 0) => beat("WD", i, o);
  const opts = [
    { t: "View Account Rights", s: "You can view your account and card details, payment history, interest certificates, etc.", i: <Icon.doc size={54} color={P} /> },
    { t: "Self Account Transactions & View Account Rights", s: "You will be able to transfer funds between your SBI accounts, open FDs, and view account details.", i: <Icon.refresh size={54} color={P} /> },
    { t: "All Transactions & View Account Rights", s: "You will be able to transfer funds to any bank account, open FDs and view account details.", i: <Icon.rupee size={54} color={P} /> },
  ];
  const ys = [352, 560, 768];
  const path = [{ f: 0, x: 1500, y: 300 }];
  opts.forEach((_, i) => path.push({ f: b(i + 1) - 4, x: path[path.length - 1].x, y: path[path.length - 1].y }, { f: b(i + 1) + 16, x: 290, y: ys[i] }));
  return (
    <Shell dur={dur}>
      <Screen from={0} to={dur + 20}>
        <div style={{ position: "absolute", inset: 0, padding: "44px 70px" }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: P, letterSpacing: 1.5 }}>NEW USER REGISTRATION</div>
          <div style={{ fontSize: 52, fontWeight: 900, color: P, marginTop: 6 }}>Transaction rights — three options</div>
          <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 24 }}>
            {opts.map((o, i) => {
              const inP = interpolate(f, [b(0, 0.6) + i * 8, b(0, 0.6) + i * 8 + 14], [0, 1], { ...clamp, easing: ease });
              const on = interpolate(f, [b(i + 1) + 14, b(i + 1) + 22, (i < 2 ? b(i + 2) : dur) + 6, (i < 2 ? b(i + 2) : dur) + 14], [0, 1, 1, i < 2 ? 0 : 1], clamp);
              return (
                <div key={o.t} style={{ height: 184, opacity: inP, translate: `0px ${(1 - inP) * 20}px`, borderRadius: 22, border: `4px solid ${on > 0.5 ? P : "#D9D3E8"}`, background: on > 0.5 ? PL : "#fff", boxShadow: `0 12px 30px rgba(74,42,128,${0.18 * on})`, display: "flex", alignItems: "center", gap: 26, padding: "0 34px" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 22, border: `4px solid ${P}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 22, height: 22, borderRadius: 11, background: P, opacity: on }} />
                  </div>
                  {o.i}
                  <div>
                    <div style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.15 }}>{o.t}</div>
                    <div style={{ fontSize: 26, fontWeight: 600, color: GREY, marginTop: 6, lineHeight: 1.3 }}>{o.s}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Screen>
      <Cursor path={path} clicks={[b(1) + 16, b(2) + 16, b(3) + 16]} />
    </Shell>
  );
};

/* ======================================================= WE - username and password rules */
const Rule: React.FC<{ at: number; t: string }> = ({ at, t }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ opacity: 0.25 + p * 0.75, display: "flex", gap: 14, alignItems: "center" }}>
      <div style={{ width: 36, height: 36, borderRadius: 18, flexShrink: 0, background: p > 0.5 ? GREEN : "#D9D3E8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon.check size={22} color="#fff" />
      </div>
      <div style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.25 }}>{t}</div>
    </div>
  );
};
export const CardWE: React.FC = () => {
  const f = useCurrentFrame();
  const dur = frames("WE");
  const b = (i: number, o = 0) => beat("WE", i, o);
  const warn = interpolate(f, [b(6, 0.2), b(6, 0.2) + 14], [0, 1], { ...clamp, easing: ease });
  const box = (hot: boolean): React.CSSProperties => ({ borderRadius: 20, border: `4px solid ${hot ? P : "#D9D3E8"}`, background: hot ? PL : "#fff", padding: "22px 28px" });
  return (
    <Shell dur={dur}>
      <Screen from={0} to={dur + 20}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 760, padding: "44px 60px" }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: P, letterSpacing: 1.5 }}>NEW USER REGISTRATION</div>
          <div style={{ fontSize: 50, fontWeight: 900, color: P, marginTop: 6, lineHeight: 1.1 }}>Set Username &amp; Password</div>
          <div style={{ marginTop: 44 }}>
            <Field label="Username" value="sampleuser01" chars={typed(f, b(1, 0.3), 4)} w={600} hint="Sample only" />
            <Field label="Password" value="0000000000" mask chars={typed(f, b(4, 0.3), 4)} w={600} />
            <Field label="Confirm Password" value="0000000000" mask chars={typed(f, b(5, 4.6), 3)} w={600} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 760, right: 0, top: 0, bottom: 0, background: "#FAF8FD", borderLeft: "2px solid #E4DFF0", padding: "40px 50px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={box(f >= b(1) && f < b(4))}>
            <div style={{ fontSize: 32, fontWeight: 900, color: P, marginBottom: 14 }}>Username</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Rule at={b(1, 0.5)} t="Minimum length of 8 characters and maximum of 20 characters" />
              <Rule at={b(2, 0.3)} t="Use a mix of letters and numbers" />
              <Rule at={b(3, 0.3)} t="Username should not match with account name" />
            </div>
          </div>
          <div style={box(f >= b(4) && f < b(6))}>
            <div style={{ fontSize: 32, fontWeight: 900, color: P, marginBottom: 14 }}>Password</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Rule at={b(4, 0.5)} t="Minimum length of 8 characters" />
              <Rule at={b(5, 0.3)} t="Use at least 1 capital letter" />
              <Rule at={b(5, 1.6)} t="Use at least 1 small letter" />
              <Rule at={b(5, 2.9)} t="Use at least 1 number" />
              <Rule at={b(5, 4.0)} t="Use at least 1 special character" />
            </div>
          </div>
          <div style={{ opacity: warn, translate: `0px ${(1 - warn) * 18}px`, borderRadius: 18, border: `4px solid ${RED}`, background: "#fff", padding: "16px 24px", fontSize: 27, fontWeight: 700, lineHeight: 1.3 }}>
            Never tell your password to anyone. <b>SBI never asks</b> for your password, PIN or OTP.
          </div>
        </div>
      </Screen>
    </Shell>
  );
};
