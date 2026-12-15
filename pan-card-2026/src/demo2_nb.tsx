import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Icon } from "./ui";
import TL from "./nb_timeline.json";
import { Shell, Screen, Field, Cursor, typed, clamp, ease, P, PL, INK, GREY, GREEN, RED, PX, PY, PH } from "./demo_nb";

/* Coded DEMO screens for "after login" in the SBI Net Banking video (segments WH-WL): login, security
   questions, add payee, send money, account statement, e-Secure Lock and logout.

   Like demo_nb.tsx these are NOT recordings of the bank's portal - nobody logged in for this video.
   Every frame carries the "DEMO SCREEN" bar, there is no bank logo and no address bar, and all values
   are masked samples. Button names, labels, notes and messages are the wording the portal itself loads
   (its label file, read on 13 December 2026); where things sit on the screen is our own layout, which is
   why the narration and the last screen say the real portal may place the options differently. */

const FPS = 30;
type Seg = { dur: number; lines: { start: number; end: number }[] };
const seg = (k: string) => (TL as unknown as { segments: Record<string, Seg> }).segments[k];
const frames = (k: string) => Math.round(seg(k).dur * FPS);
const beat = (k: string, i: number, off = 0) => Math.round((seg(k).lines[i].start + off) * FPS);

const NOTE = "The wording is taken from the text of SBI's net banking portal. The layout is a demo — the real screen may look different.";
const NAVW = 350;
const MX = PX + NAVW + 56, MY = PY + 44;        // top-left of the main area, in video pixels
const NAV = ["Home", "Accounts", "Payments & Transfers", "Profile"];

const useIn = (at: number) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease });
};
/* absolutely placed block that fades in at `at`; x / y are relative to the main area */
const At: React.FC<{ x?: number; y: number; w?: number; at?: number; children: React.ReactNode }> = ({ x = 0, y, w, at = 0, children }) => {
  const p = useIn(at);
  return <div style={{ position: "absolute", left: NAVW + 56 + x, top: 44 + y, width: w, opacity: p, translate: `0px ${(1 - p) * 16}px` }}>{children}</div>;
};
const App: React.FC<{ nav: number; logout?: boolean; children: React.ReactNode }> = ({ nav, logout, children }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: NAVW, background: PL, padding: "40px 26px" }}>
      <div style={{ fontSize: 23, fontWeight: 800, color: P, letterSpacing: 1.5, marginLeft: 14 }}>NET BANKING · DEMO</div>
      <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 10 }}>
        {NAV.map((n, i) => (
          <div key={n} style={{ padding: "16px 18px", borderRadius: 14, fontSize: 27, fontWeight: i === nav ? 900 : 700, background: i === nav ? P : "transparent", color: i === nav ? "#fff" : INK }}>{n}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 26, right: 26, bottom: 34, padding: "14px 18px", borderRadius: 14, fontSize: 26, fontWeight: 800, color: logout ? "#fff" : RED, background: logout ? RED : "transparent", border: `3px solid ${RED}`, textAlign: "center" }}>Logout</div>
    </div>
    {children}
  </>
);
const Head: React.FC<{ t: string; s?: string; path?: string[] }> = ({ t, s, path }) => (
  <div style={{ position: "absolute", left: NAVW + 56, top: 44, right: 50 }}>
    {path && (
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: GREY, marginBottom: 6 }}>
        {path.map((p, i) => (
          <React.Fragment key={p}>
            {i > 0 && <span>›</span>}
            <span>{p}</span>
          </React.Fragment>
        ))}
      </div>
    )}
    <div style={{ fontSize: 50, fontWeight: 900, color: P, lineHeight: 1.1 }}>{t}</div>
    {s && <div style={{ fontSize: 27, fontWeight: 600, color: GREY, marginTop: 10, lineHeight: 1.35 }}>{s}</div>}
  </div>
);
const Msg: React.FC<{ color?: string; icon?: React.ReactNode; children: React.ReactNode; hot?: boolean }> = ({ color = P, icon, children, hot = true }) => (
  <div style={{ display: "flex", gap: 18, alignItems: "center", background: hot ? (color === P ? PL : "#fff") : "#fff", border: `4px solid ${color}`, borderRadius: 18, padding: "18px 24px" }}>
    {icon}
    <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.32 }}>{children}</div>
  </div>
);
const Chip: React.FC<{ t: string; on?: boolean; w?: number }> = ({ t, on, w }) => (
  <div style={{ width: w, textAlign: "center", padding: "14px 26px", borderRadius: 40, fontSize: 28, fontWeight: 800, border: `4px solid ${on ? P : "#CFC8E0"}`, background: on ? P : "#fff", color: on ? "#fff" : INK, whiteSpace: "nowrap" }}>{t}</div>
);
const Btn: React.FC<{ t: string; w?: number; ghost?: boolean; press?: number; hot?: boolean }> = ({ t, w = 300, ghost, press, hot }) => {
  const f = useCurrentFrame();
  const d = press === undefined ? 0 : interpolate(f, [press - 2, press + 2, press + 8], [0, 1, 0], clamp);
  return (
    <div style={{ width: w, height: 74, borderRadius: 37, background: ghost ? "#fff" : P, color: ghost ? P : "#fff", border: `4px solid ${P}`, fontSize: 30, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 - d * 0.06), boxShadow: hot || d ? `0 0 0 ${8 + d * 8}px rgba(74,42,128,0.22)` : "none", whiteSpace: "nowrap" }}>{t}</div>
  );
};
const Crumbs: React.FC<{ items: string[]; hot?: boolean }> = ({ items, hot }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", background: hot ? PL : "#fff", border: `4px solid ${hot ? P : "#CFC8E0"}`, borderRadius: 18, padding: "18px 24px" }}>
    {items.map((p, i) => (
      <React.Fragment key={p}>
        {i > 0 && <span style={{ fontSize: 34, fontWeight: 900, color: P }}>›</span>}
        <span style={{ fontSize: 30, fontWeight: 800, color: INK }}>{p}</span>
      </React.Fragment>
    ))}
  </div>
);
/* the fixed cursor path helper: glide to (x, y) so that it arrives at frame f */
const go = (path: { f: number; x: number; y: number }[], f: number, x: number, y: number, lead = 22) => {
  const last = path[path.length - 1];
  path.push({ f: Math.max(f - lead, last.f + 1), x: last.x, y: last.y }, { f: Math.max(f, last.f + 2), x: MX + x, y: MY + y });
};

/* ======================================================= WH - login, what is inside, security questions */
export const CardWH: React.FC = () => {
  const f = useCurrentFrame();
  const dur = frames("WH");
  const b = (i: number, o = 0) => beat("WH", i, o);
  const cLogin = b(2) - 16;
  const cut = [0, b(2) - 6, b(3) - 6, dur + 20];
  const path = [{ f: 0, x: 1500, y: 700 }];
  go(path, cLogin - 4, 660, 610 + 37, 26);
  go(path, b(3) + 30, 900, 640);
  const tiles = [
    { t: "Account Summary", i: <Icon.doc size={56} color={P} />, at: b(2, 0.5) },
    { t: "Payments & Transfers", i: <Icon.rupee size={56} color={P} />, at: b(2, 1.9) },
    { t: "Profile", i: <Icon.edit size={56} color={P} />, at: b(2, 2.9) },
  ];
  return (
    <Shell dur={dur} note={NOTE}>
      <Screen from={cut[0]} to={cut[1]}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 520, background: PL, padding: "60px 44px" }}>
          <div style={{ fontSize: 23, fontWeight: 800, color: P, letterSpacing: 1.5 }}>NET BANKING · DEMO</div>
          <div style={{ fontSize: 46, fontWeight: 900, color: P, marginTop: 30, lineHeight: 1.15 }}>Login with the username and password you set</div>
        </div>
        <div style={{ position: "absolute", left: 520 + 70, top: 50 }}>
          <div style={{ fontSize: 52, fontWeight: 900, color: P, marginBottom: 26 }}>Login</div>
          <Field label="Username" value="sampleuser01" chars={typed(f, b(1, 0.9), 2)} w={760} />
          <Field label="Password" value="0000000000" mask chars={typed(f, b(1, 1.9), 2)} w={760} />
          <div style={{ display: "flex", alignItems: "flex-end", gap: 30 }}>
            <Field label="Enter Captcha" value="00000" mask chars={typed(f, b(1, 2.8), 3)} w={360} />
            <div style={{ width: 250, height: 70, marginBottom: 26, borderRadius: 10, background: "repeating-linear-gradient(45deg,#E7E2F2,#E7E2F2 12px,#F4F1FA 12px,#F4F1FA 24px)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: GREY }}>captcha image</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: NAVW + 56 + 510, top: 44 + 610 }}>
          <Btn t="Login  →" press={cLogin} />
        </div>
      </Screen>

      <Screen from={cut[1]} to={cut[2]}>
        <App nav={0}>
          <Head t="Home" s="A few of the options inside" />
          <div style={{ position: "absolute", left: NAVW + 56, top: 44 + 170, display: "flex", gap: 26 }}>
            {tiles.map((t) => {
              const p = interpolate(f, [t.at, t.at + 12], [0, 1], { ...clamp, easing: ease });
              return (
                <div key={t.t} style={{ width: 360, height: 270, borderRadius: 24, border: `4px solid ${p > 0.5 ? P : "#CFC8E0"}`, background: p > 0.5 ? PL : "#fff", opacity: 0.35 + 0.65 * p, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, textAlign: "center", padding: 20 }}>
                  {t.i}
                  <div style={{ fontSize: 34, fontWeight: 900, lineHeight: 1.15 }}>{t.t}</div>
                </div>
              );
            })}
          </div>
        </App>
      </Screen>

      <Screen from={cut[2]} to={cut[3]}>
        <App nav={3}>
          <Head t="Security Questions" s="We have introduced additional authentication for safety of your account. Let's set up your profile with security questions." />
          {[0, 1, 2].map((i) => (
            <At key={i} y={236 + i * 108} w={1100} at={b(4, 0.2) + i * 8}>
              <div style={{ display: "flex", gap: 30, alignItems: "center", border: "3px solid #CFC8E0", borderRadius: 16, padding: "16px 24px" }}>
                <div style={{ width: 54, height: 54, borderRadius: 27, background: P, color: "#fff", fontSize: 28, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                <div style={{ fontSize: 28, fontWeight: 800, width: 420 }}>Security Question {i + 1}</div>
                <div style={{ flex: 1, borderBottom: `3px solid ${P}`, fontSize: 24, letterSpacing: 5, height: 46, display: "flex", alignItems: "center" }}>{"●".repeat(Math.max(0, Math.min(8, typed(f, b(4, 1.0) + i * 14, 2))))}</div>
              </div>
            </At>
          ))}
          <At y={236 + 3 * 108 + 6} w={1100} at={b(4, 1.6)}>
            <div style={{ fontSize: 27, fontWeight: 800, color: P }}>Answer at least 3 of the security questions to continue.</div>
          </At>
          <At y={640} w={1100} at={b(5, 0.2)}>
            <Msg icon={<Icon.check size={44} color={GREEN} />} color={GREEN}>Choose unique memorable answers that only you know.</Msg>
          </At>
        </App>
      </Screen>
      <Cursor path={path} clicks={[cLogin]} />
    </Shell>
  );
};

/* ======================================================= WI - add payee */
export const CardWI: React.FC = () => {
  const f = useCurrentFrame();
  const dur = frames("WI");
  const b = (i: number, o = 0) => beat("WI", i, o);
  const cAdd = b(1) - 16, cVerify = b(2, 2.2), cProceed = b(5) - 16;
  const cut = [0, b(1) - 6, b(5) - 6, dur + 20];
  const verified = f >= cVerify + 8;
  const path = [{ f: 0, x: 1500, y: 760 }];
  go(path, cAdd - 4, 150, 250 + 37, 26);
  go(path, cVerify - 4, 870 + 80, 208 + 37, 26);
  go(path, cProceed - 4, 800 + 150, 655 + 37, 26);
  go(path, b(5) + 30, 1000, 700);
  const hot = (i: number) => f >= b(i) && (i === 8 || f < b(i + 1));
  return (
    <Shell dur={dur} note={NOTE}>
      <Screen from={cut[0]} to={cut[1]}>
        <App nav={2}>
          <Head t="Send Money" path={["Payments & Transfers"]} />
          <At y={250}>
            <Btn t="+  Add New Payee" w={380} press={cAdd} hot={f > b(0, 2.6)} />
          </At>
          <At y={390} w={1100}>
            <div style={{ border: "3px dashed #CFC8E0", borderRadius: 18, padding: "44px 30px", textAlign: "center", fontSize: 30, fontWeight: 700, color: GREY }}>No Payees Added</div>
          </At>
        </App>
      </Screen>

      <Screen from={cut[1]} to={cut[2]}>
        <App nav={2}>
          <Head t="Add New Payee" path={["Payments & Transfers", "Send Money"]} />
          <At y={150}>
            <div style={{ display: "flex", gap: 18 }}>
              <Chip t="Within SBI" on={f < b(1, 4.0)} />
              <Chip t="OTHER BANKS" on={f >= b(1, 4.0)} />
            </div>
          </At>
          <At y={236}>
            <Field label="Payee Account Number" value="00000000000" mask chars={typed(f, b(1, 2.8), 3)} w={800} />
          </At>
          <At x={870} y={208}>
            <Btn t="Verify" w={200} ghost press={cVerify} hot={hot(2)} />
          </At>
          <At y={352} w={1100} at={cVerify + 8}>
            <Msg icon={<Icon.check size={42} color={GREEN} />} color={GREEN}>
              As per the payee&apos;s bank, name of the account holder is <b>SAMPLE NAME</b>
            </Msg>
          </At>
          <At y={352} w={1100}>
            <div style={{ opacity: verified ? 0 : 1 }}>
              <Msg hot={hot(3)} icon={<Icon.bell size={42} color={P} />}>
                Fund transfer is based <b>only on the account number</b>. Please use <b>Verify</b> option to confirm beneficiary before proceeding.
              </Msg>
            </div>
          </At>
          <At y={452} w={1100} at={b(3, 0.2)}>
            <div style={{ fontSize: 25, fontWeight: 700, color: P }}>Fund transfer is based only on the account number — so check the name before proceeding.</div>
          </At>
          <At y={520} at={b(4, 0.1)}>
            <div style={{ display: "flex", gap: 40 }}>
              <Field label="Set Nickname (Recommended)" value="Sample" chars={typed(f, b(4, 0.5), 3)} w={500} />
              <Field label="Payee Limit Per Transaction" value="₹ XX,XXX" chars={typed(f, b(4, 2.0), 3)} w={500} />
            </div>
          </At>
          <At x={800} y={655}>
            <Btn t="Proceed  →" press={cProceed} />
          </At>
        </App>
      </Screen>

      <Screen from={cut[2]} to={cut[3]}>
        <App nav={2}>
          <Head t="Payee addition initiated" path={["Payments & Transfers", "Send Money"]} s="Notes shown by the portal's own text" />
          {[
            { i: 5, t: "Cooling period of 60 mins applicable." },
            { i: 6, t: "Transfer limit of maximum Rs. 5 lakhs applicable for 4 days." },
            { i: 7, t: "Payee added after 8 p.m. will be activated the next day post 6 a.m" },
            { i: 8, t: "Note: You can quick transfer up to ₹50,000 till payee addition process completes" },
          ].map((r, k) => (
            <At key={r.i} y={186 + k * 124} w={1100} at={b(r.i, 0.1)}>
              <Msg hot={hot(r.i)} color={hot(r.i) ? P : "#CFC8E0"} icon={<Icon.bell size={42} color={P} />}>{r.t}</Msg>
            </At>
          ))}
        </App>
      </Screen>
      <Cursor path={path} clicks={[cAdd, cVerify, cProceed]} />
    </Shell>
  );
};

/* ======================================================= WJ - send money, rights and limits */
export const CardWJ: React.FC = () => {
  const f = useCurrentFrame();
  const dur = frames("WJ");
  const b = (i: number, o = 0) => beat("WJ", i, o);
  const cPayee = b(0, 1.7), cNext = b(2) - 16;
  const cut = [0, b(2) - 6, b(5) - 6, dur + 20];
  const path = [{ f: 0, x: 1500, y: 760 }];
  go(path, cPayee - 4, 80, 180 + 40, 26);
  go(path, cNext - 4, 800 + 150, 655 + 37, 26);
  go(path, b(3, 0.8), 150, 560 + 37);
  go(path, b(3, 3.4), 360 + 200, 560 + 37);
  go(path, b(4) + 20, 1000, 720);
  const picked = f >= cPayee + 6;
  const rows = [["From", "Savings Account  ●●●● 0000"], ["To", "Sample Payee  ●●●● 0000"], ["Amount", "₹ 1,000 (sample)"], ["Remarks", "Sample"]];
  return (
    <Shell dur={dur} note={NOTE}>
      <Screen from={cut[0]} to={cut[1]}>
        <App nav={2}>
          <Head t="Send Money" path={["Payments & Transfers"]} />
          <At y={150} w={1100}>
            <div style={{ fontSize: 25, fontWeight: 700, color: GREY, marginBottom: 8 }}>Select Payee</div>
            <div style={{ display: "flex", alignItems: "center", gap: 22, border: `4px solid ${picked ? P : "#CFC8E0"}`, background: picked ? PL : "#fff", borderRadius: 18, padding: "16px 24px" }}>
              <div style={{ width: 56, height: 56, borderRadius: 28, background: P, color: "#fff", fontSize: 28, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>S</div>
              <div style={{ fontSize: 31, fontWeight: 900 }}>Sample Payee</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: GREY, marginLeft: "auto", letterSpacing: 2 }}>●●●● 0000</div>
            </div>
          </At>
          <At y={318}>
            <Field label="Amount" value="₹ 1,000" chars={typed(f, b(0, 2.4), 3)} w={500} hint="Sample amount" />
          </At>
          <At y={470} at={b(1, 0.1)}>
            <div style={{ display: "flex", gap: 40 }}>
              <Field label="Remarks" value="Sample" chars={typed(f, b(1, 0.3), 3)} w={500} />
              <Field label="Purpose (Recommended)" value="Sample" chars={typed(f, b(1, 1.2), 3)} w={500} />
            </div>
          </At>
          <At x={800} y={655}>
            <Btn t="Proceed  →" press={cNext} />
          </At>
        </App>
      </Screen>

      <Screen from={cut[1]} to={cut[2]}>
        <App nav={2}>
          <Head t="Review transaction details" path={["Payments & Transfers", "Send Money"]} />
          <At y={150} w={1100}>
            <div style={{ border: "3px solid #CFC8E0", borderRadius: 18, padding: "10px 28px" }}>
              {rows.map(([k, v], i) => (
                <div key={k} style={{ display: "flex", padding: "17px 0", borderTop: i ? "2px solid #ECE8F4" : "none", fontSize: 29 }}>
                  <div style={{ width: 240, color: GREY, fontWeight: 700 }}>{k}</div>
                  <div style={{ fontWeight: 800 }}>{v}</div>
                </div>
              ))}
            </div>
          </At>
          <At y={560} at={b(3, 0.1)}>
            <div style={{ display: "flex", gap: 30 }}>
              <Btn t="Pay Now" w={300} hot={f >= b(3, 0.6) && f < b(3, 3.0)} />
              <Btn t="Schedule this payment" w={420} ghost hot={f >= b(3, 3.2) && f < b(4)} />
            </div>
          </At>
          <At y={668} w={1100} at={b(4, 0.1)}>
            <Msg icon={<Icon.doc size={40} color={P} />}>
              Updated transactions status can be viewed any time in <b>Transaction History</b> under Send Money section
            </Msg>
          </At>
        </App>
      </Screen>

      <Screen from={cut[2]} to={cut[3]}>
        <App nav={3}>
          <Head t="Transaction rights and limits" />
          <At y={110} w={1100} at={b(5, 0.1)}>
            <Msg hot={f < b(6)} color={f < b(6) ? P : "#CFC8E0"} icon={<Icon.rupee size={46} color={P} />}>
              <b>All Transactions &amp; View Account Rights</b>
              <br />
              You will be able to transfer funds to any bank account, open FDs and view account details.
            </Msg>
          </At>
          <At y={318} w={1100} at={b(6, 0.1)}>
            <div style={{ fontSize: 25, fontWeight: 700, color: GREY, marginBottom: 8 }}>To change transaction rights</div>
            <Crumbs items={["Profile", "Manage My Accounts", "Manage Transaction Rights"]} hot={f >= b(6) && f < b(7)} />
          </At>
          <At y={500} w={1100} at={b(7, 0.1)}>
            <div style={{ fontSize: 25, fontWeight: 700, color: GREY, marginBottom: 8 }}>To update the transfer limit</div>
            <Crumbs items={["Profile", "Settings", "Manage Limits", "Overall TPT Limit"]} hot={f >= b(7)} />
          </At>
        </App>
      </Screen>
      <Cursor path={path} clicks={[cPayee, cNext]} />
    </Shell>
  );
};

/* ======================================================= WK - account statement */
export const CardWK: React.FC = () => {
  const f = useCurrentFrame();
  const dur = frames("WK");
  const b = (i: number, o = 0) => beat("WK", i, o);
  const cDl = b(3, 1.0);
  const range = f >= b(1, 3.3) ? 3 : f >= b(1, 2.0) ? 1 : f >= b(1, 1.2) ? 0 : -1;
  const fmt = f >= b(2, 2.2) ? 1 : f >= b(2, 1.2) ? 0 : -1;
  const path = [{ f: 0, x: 1500, y: 760 }];
  go(path, b(1, 1.2), 110, 300 + 34);
  go(path, b(1, 2.0), 420, 300 + 34, 14);
  go(path, b(1, 3.3), 1000, 300 + 34, 16);
  go(path, b(2, 1.2), 80, 440 + 34);
  go(path, b(2, 2.2), 215, 440 + 34, 12);
  go(path, cDl - 4, 190, 545 + 37);
  go(path, b(4) + 24, 1050, 600);
  return (
    <Shell dur={dur} note={NOTE}>
      <Screen from={0} to={dur + 20}>
        <App nav={1}>
          <Head t="Email/Download Statement" path={["Accounts"]} />
          <At y={128} w={1100}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, border: "3px solid #CFC8E0", borderRadius: 16, padding: "14px 24px", fontSize: 28 }}>
              <Icon.doc size={40} color={P} />
              <b>Savings Account</b>
              <span style={{ color: GREY, fontWeight: 700, letterSpacing: 2, marginLeft: "auto" }}>●●●● 0000</span>
            </div>
          </At>
          <At y={252} at={b(1, 0.1)}>
            <div style={{ fontSize: 25, fontWeight: 700, color: GREY, marginBottom: 10 }}>Select Date Range</div>
            <div style={{ display: "flex", gap: 16 }}>
              {["Current Month", "Last 3 Months", "Last 6 Months", "Custom Date Range"].map((t, i) => (
                <Chip key={t} t={t} on={i === range} />
              ))}
            </div>
          </At>
          <At y={392} at={b(2, 0.1)}>
            <div style={{ fontSize: 25, fontWeight: 700, color: GREY, marginBottom: 10 }}>Select download format</div>
            <div style={{ display: "flex", gap: 16 }}>
              <Chip t="PDF" on={fmt === 0} />
              <Chip t="Excel" on={fmt === 1} />
            </div>
          </At>
          <At y={545} at={b(3, 0.1)}>
            <div style={{ display: "flex", gap: 30 }}>
              <Btn t="Download Statement" w={380} press={cDl} hot={f >= b(3, 0.4) && f < b(3, 3.0)} />
              <Btn t="Email Statement" w={340} ghost hot={f >= b(3, 3.2) && f < b(4)} />
            </div>
          </At>
          <At y={650} w={1100} at={b(4, 0.1)}>
            <div style={{ opacity: f >= b(5) ? 0 : 1 }}>
              <Msg color={GREEN} icon={<Icon.check size={42} color={GREEN} />}>Your account statement has been successfully downloaded. The file is password protected</Msg>
            </div>
          </At>
          <At y={650} w={1100} at={b(5, 0.1)}>
            <Msg icon={<Icon.bell size={42} color={P} />}>You can have a maximum of 5 statement emails/downloads per account in a day with a maximum of 2000 transactions per statement.</Msg>
          </At>
        </App>
      </Screen>
      <Cursor path={path} clicks={[b(1, 1.2), b(1, 2.0), b(1, 3.3), b(2, 1.2), b(2, 2.2), cDl]} />
    </Shell>
  );
};

/* ======================================================= WL - e-Secure Lock, logout, closing note */
export const CardWL: React.FC = () => {
  const f = useCurrentFrame();
  const dur = frames("WL");
  const b = (i: number, o = 0) => beat("WL", i, o);
  const cLock = b(1, 1.0), cOut = b(3, 1.4);
  const locked = f >= cLock + 6;
  const k = interpolate(f, [cLock + 2, cLock + 12], [0, 1], { ...clamp, easing: ease });
  const dlg = useIn(cOut + 6);
  const end = useIn(b(4, 0.1));
  const path = [{ f: 0, x: 1500, y: 760 }];
  go(path, cLock - 4, 1022, 262 + 52);
  go(path, cOut - 4, -230, PH - 44 - 66, 30);
  go(path, b(4) + 20, 1050, 720);
  return (
    <Shell dur={dur} note={NOTE}>
      <Screen from={0} to={dur + 20}>
        <App nav={3} logout={f >= cOut}>
          <Head t="e-Secure Lock" s="Lock or unlock your accounts and deposits" />
          <At y={150} w={1100} at={b(2, 0.1)}>
            <Crumbs items={["Profile", "Update My Security", "e-Secure Lock"]} hot={f >= b(2) && f < b(3)} />
          </At>
          <At y={262} w={1100}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, border: `4px solid ${locked ? RED : "#CFC8E0"}`, borderRadius: 18, padding: "20px 26px" }}>
              <Icon.doc size={44} color={P} />
              <div>
                <div style={{ fontSize: 31, fontWeight: 900 }}>Savings Account</div>
                <div style={{ fontSize: 25, fontWeight: 700, color: GREY, letterSpacing: 2 }}>●●●● 0000</div>
              </div>
              <div style={{ marginLeft: "auto", fontSize: 26, fontWeight: 800, color: locked ? RED : GREY }}>{locked ? "Locked" : "Unlocked"}</div>
              <div style={{ width: 96, height: 52, borderRadius: 26, background: locked ? RED : "#CFC8E0", position: "relative" }}>
                <div style={{ position: "absolute", top: 5, left: 5 + k * 44, width: 42, height: 42, borderRadius: 21, background: "#fff" }} />
              </div>
            </div>
          </At>
          <At y={410} w={1100} at={cLock + 10}>
            <Msg color={RED} icon={<Icon.bell size={42} color={RED} />}>You have placed a lock on this account. Fund Transfer cannot be done using this account.</Msg>
          </At>
          <At y={540} w={640} at={cOut + 6}>
            <div style={{ opacity: dlg * (1 - end), background: "#fff", border: `4px solid ${RED}`, borderRadius: 20, padding: "24px 30px", boxShadow: "0 20px 50px rgba(0,0,0,.18)" }}>
              <div style={{ fontSize: 32, fontWeight: 900 }}>Logout</div>
              <div style={{ fontSize: 27, fontWeight: 700, color: GREY, marginTop: 6 }}>Are you sure you want to logout?</div>
            </div>
          </At>
          <At y={540} w={1100} at={b(4, 0.1)}>
            <div style={{ background: "#FFF7D6", border: "4px solid #E0A800", borderRadius: 20, padding: "22px 28px", fontSize: 30, fontWeight: 800, lineHeight: 1.35 }}>
              All these screens are demos. On the real portal, the options may be placed a little differently.
            </div>
          </At>
        </App>
      </Screen>
      <Cursor path={path} clicks={[cLock, cOut]} />
    </Shell>
  );
};
