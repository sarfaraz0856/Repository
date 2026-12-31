// UPI scam explainer, scenes 1-7. All on-screen text in English. Staged by local line index a(k).
import React from "react";
import { useCurrentFrame } from "remotion";
import { BoardShell } from "../dub/boards";
import { BAD, BAD_BG, Banner, Box, ICON, Icon, K, OK, OK_BG, Row, Rs, SANS, SERIF, SceneProps, Tag, Title, at, p01, pop, rise, win } from "../ccfull/kit";
import { Alert, Bubble, PinPad, QR, ScamHead } from "./parts";

/** A phone screen, bigger than the kit's and with a header bar, used across the scam scenes. */
const Screen: React.FC<{ x: number; y: number; w?: number; h?: number; title?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w = 430, h = 790, title, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 52, background: K.dark, padding: 13, boxSizing: "border-box", boxShadow: "0 30px 70px rgba(0,0,0,0.25)", ...style }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 40, background: "#ECE5DD", overflow: "hidden", position: "relative", fontFamily: SANS }}>
      {title ? <div style={{ background: K.dark, color: "#fff", padding: "16px 22px", fontSize: 24, fontWeight: 800 }}>{title}</div> : null}
      {children}
    </div>
  </div>
);

// 1. Hook
export const U01: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const bal = 42500 - 42500 * p01(f, a(0) + 26, 22);
  return (
    <BoardShell f={f} dur={dur} n={1} chapter="Intro">
      <Title f={f} kicker="UPI SCAMS, IN SIMPLE WORDS" text="One call. One tap. Account empty." />
      <div style={{ opacity: win(f, 0, a(5)) }}>
        <Box x={110} y={250} w={700} style={{ padding: "30px 36px", ...rise(f, a(0)) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>Your bank balance</div>
          <div style={{ fontSize: 96, fontWeight: 900, color: bal < 100 ? BAD : K.text }}>{Rs(bal)}</div>
          <div style={{ marginTop: 10, ...pop(f, a(0) + 40) }}><Tag tone="bad" style={{ fontSize: 28 }}>Debited · UPI</Tag></div>
        </Box>
        <Box x={110} y={560} w={700} style={{ padding: "26px 32px", ...rise(f, a(1)) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <QR size={150} seed={3} />
            <div>
              <div style={{ fontSize: 30, fontWeight: 800 }}>"Scan this to get your refund"</div>
              <div style={{ fontSize: 26, color: BAD, fontWeight: 800, marginTop: 8 }}>Money goes OUT, never in</div>
            </div>
          </div>
        </Box>
        <div style={{ position: "absolute", left: 900, top: 250, display: "flex", flexDirection: "column", gap: 18 }}>
          <Row f={f} a={a(2)} icon={ICON.chart} title="Crores of UPI payments every day" sub="So this is where scammers are busiest" w={900} />
          <Row f={f} a={a(3)} icon={ICON.alert} tone="bad" title="In most scams, YOU send the money" sub="Nobody hacks your phone" w={900} />
          <Row f={f} a={a(4)} icon={ICON.user} title="You are just tricked into one tap" w={900} />
        </div>
      </div>
      <div style={{ opacity: p01(f, a(5) - 4, 10) }}>
        <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
          {[["8 most common UPI scams", ICON.alert], ["How to avoid each one", ICON.shield], ["Phone settings to change today", ICON.phone], ["Money gone? The full recovery process", ICON.cash]].map(([t, d], i) => (
            <Row key={t as string} f={f} a={a(5) + i * 10} icon={d as string} n={undefined} title={t as string} w={1000} />
          ))}
        </div>
        <div style={{ position: "absolute", left: 1180, top: 300, ...pop(f, a(6)) }}><Icon d={ICON.shield} size={420} color={K.clay} /></div>
        <Banner f={f} a={a(7)} y={830}>Watch till the end: it could save your family money</Banner>
      </div>
    </BoardShell>
  );
};

// 2. How UPI works + the golden rule
export const U02: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={2} chapter="The one rule that stops half the scams">
      <Title f={f} kicker="HOW UPI ACTUALLY WORKS" text="Your PIN is the key to your bank account" />
      <div style={{ opacity: win(f, 0, a(5)) }}>
        <div style={{ position: "absolute", left: 150, top: 300, display: "flex", alignItems: "center", gap: 40 }}>
          {[[ICON.phone, "Your phone", "UPI app"], [ICON.bank, "Your bank", "Money stays here"]].map(([d, t, s], i) => (
            <React.Fragment key={t as string}>
              {i ? <div style={{ fontSize: 64, color: K.clay, ...pop(f, a(1) + 10) }}>⇄</div> : null}
              <Box key={t as string} x={0} y={0} w={420} h={300} style={{ position: "relative", display: "grid", placeItems: "center", textAlign: "center", ...rise(f, a(1) + i * 12) }}>
                <div><Icon d={d as string} size={110} /><div style={{ fontSize: 38, fontWeight: 900, marginTop: 12 }}>{t}</div><div style={{ fontSize: 26, color: K.sub }}>{s}</div></div>
              </Box>
            </React.Fragment>
          ))}
        </div>
        <div style={{ position: "absolute", left: 1180, top: 300, ...rise(f, a(3)) }}><PinPad f={f} a={a(3)} filled={4} label="UPI PIN = the key" /></div>
        <div style={{ position: "absolute", left: 1180, top: 480, width: 560, ...rise(f, a(4)) }}>
          <Tag tone="bad" style={{ fontSize: 30, padding: "14px 26px" }}>Every scam has one goal: make you enter it</Tag>
        </div>
        <div style={{ position: "absolute", left: 150, top: 660, ...pop(f, a(2)) }}><Tag style={{ fontSize: 30 }}>No wallet: the money never leaves your bank</Tag></div>
      </div>
      <div style={{ opacity: p01(f, a(5) - 4, 10) }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center", ...rise(f, a(5)) }}>
          <div style={{ fontFamily: SERIF, fontSize: 90, lineHeight: 1.1 }}>Receiving money <span style={{ color: OK }}>NEVER</span><br />needs a PIN</div>
        </div>
        <div style={{ position: "absolute", left: 180, top: 500, display: "flex", gap: 40 }}>
          <Box x={0} y={0} w={700} h={280} style={{ position: "relative", padding: "30px 36px", border: `2.5px solid ${OK}`, background: OK_BG, ...rise(f, a(6)) }}>
            <div style={{ fontSize: 34, fontWeight: 900, color: OK }}>MONEY COMING IN</div>
            <div style={{ fontSize: 30, marginTop: 14, lineHeight: 1.4 }}>You do nothing.<br />No PIN · no scan · no code.</div>
            <div style={{ marginTop: 14, ...pop(f, a(8)) }}><Tag tone="ok" style={{ fontSize: 26 }}>It just arrives</Tag></div>
          </Box>
          <Box x={0} y={0} w={700} h={280} style={{ position: "relative", padding: "30px 36px", border: `2.5px solid ${BAD}`, background: BAD_BG, ...rise(f, a(7)) }}>
            <div style={{ fontSize: 34, fontWeight: 900, color: BAD }}>MONEY GOING OUT</div>
            <div style={{ fontSize: 30, marginTop: 14, lineHeight: 1.4 }}>Only this needs<br />your UPI PIN.</div>
          </Box>
        </div>
        <Banner f={f} a={a(9)} tone="bad" y={830}>"Enter PIN to receive money" = always a scam</Banner>
      </div>
    </BoardShell>
  );
};

// 3. Collect request
export const U03: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const debited = f >= a(4) + 20;
  return (
    <BoardShell f={f} dur={dur} n={3} chapter="Scam 1: Collect request">
      <ScamHead f={f} n={1} title={<>The <span style={{ color: BAD }}>collect request</span> trap</>} />
      <Screen x={110} y={230} title="OLX buyer" style={rise(f, a(1))}>
        <Bubble f={f} a={a(1) + 8}>I'll buy it. Sending the money now 👍</Bubble>
        <Bubble f={f} a={a(2)}>Just approve the request and enter your PIN, money will come</Bubble>
        <Bubble f={f} a={a(2) + 30} side="you">ok</Bubble>
      </Screen>
      <div style={{ position: "absolute", left: 620, top: 300, ...rise(f, a(2) + 12) }}>
        <Box x={0} y={0} w={560} style={{ position: "relative", padding: "26px 30px", border: `2px solid ${BAD}` }}>
          <div style={{ fontSize: 24, color: K.sub, fontWeight: 700 }}>UPI app · Collect request</div>
          <div style={{ fontSize: 44, fontWeight: 900, marginTop: 6 }}>Pay {Rs(25000)}?</div>
          <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
            <div style={{ background: K.border, color: K.sub, borderRadius: 12, padding: "12px 28px", fontSize: 26, fontWeight: 800 }}>Decline</div>
            <div style={{ background: BAD, color: "#fff", borderRadius: 12, padding: "12px 28px", fontSize: 26, fontWeight: 800 }}>PAY</div>
          </div>
          <div style={{ marginTop: 16, ...pop(f, a(3)) }}><Tag tone="bad" style={{ fontSize: 23, whiteSpace: "normal", maxWidth: 500 }}>⚠ "PAY" or "APPROVE" = money LEAVES</Tag></div>
        </Box>
      </div>
      <div style={{ position: "absolute", left: 620, top: 640, ...pop(f, a(4) + 14) }}>
        <Box x={0} y={0} w={560} style={{ position: "relative", padding: "22px 30px", background: debited ? BAD_BG : K.card, border: `2px solid ${debited ? BAD : K.border}` }}>
          <div style={{ fontSize: 30, fontWeight: 900, color: debited ? BAD : K.text }}>{debited ? `- ${Rs(25000)} debited` : "Waiting…"}</div>
        </Box>
      </div>
      <div style={{ position: "absolute", left: 1250, top: 300, display: "flex", flexDirection: "column", gap: 16 }}>
        <Row f={f} a={a(6)} icon={ICON.cross} tone="bad" title="Never approve a request someone sent you" w={560} />
        <Row f={f} a={a(7)} icon={ICON.phone} tone="ok" title="Turn collect requests off in the app" w={560} />
        <Row f={f} a={a(8)} icon={ICON.alert} tone="bad" title='Scammers often pose as army men to rush you' w={560} />
      </div>
    </BoardShell>
  );
};

// 4. Fraud QR code
export const U04: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const stuck = f >= a(5) + 16;
  return (
    <BoardShell f={f} dur={dur} n={4} chapter="Scam 2: Fraud QR code">
      <ScamHead f={f} n={2} title={<>The <span style={{ color: BAD }}>fraud QR code</span></>} />
      <div style={{ opacity: win(f, 0, a(4)) }}>
        <div style={{ position: "absolute", left: 180, top: 280, textAlign: "center", ...pop(f, a(1)) }}>
          <QR size={300} seed={11} />
          <div style={{ fontSize: 30, fontWeight: 800, marginTop: 14, width: 316 }}>"Scan this, refund will come"</div>
        </div>
        <div style={{ position: "absolute", left: 560, top: 420, fontSize: 70, color: BAD, ...pop(f, a(2)) }}>→</div>
        <div style={{ position: "absolute", left: 700, top: 330, ...rise(f, a(2)) }}><PinPad f={f} a={a(2)} filled={4} /></div>
        <Box x={700} y={520} w={360} style={{ padding: "20px 26px", background: BAD_BG, border: `2px solid ${BAD}`, ...pop(f, a(3)) }}>
          <div style={{ fontSize: 32, fontWeight: 900, color: BAD }}>- {Rs(9800)}</div>
        </Box>
        <Box x={1160} y={300} w={640} style={{ padding: "30px 36px", ...rise(f, a(1) + 10) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>THE TRUTH</div>
          <div style={{ fontSize: 44, fontWeight: 900, marginTop: 8, lineHeight: 1.25 }}>A QR code is always for <span style={{ color: BAD }}>sending</span> money</div>
          <div style={{ fontSize: 30, color: K.sub, marginTop: 14 }}>Never for receiving it.</div>
        </Box>
      </div>
      <div style={{ opacity: p01(f, a(4) - 4, 10) }}>
        <div style={{ position: "absolute", left: 160, top: 280, ...rise(f, a(4)) }}>
          <div style={{ position: "relative", width: 340, height: 420, background: K.card, border: `2px solid ${K.border}`, borderRadius: 24, display: "grid", placeItems: "center" }}>
            <div style={{ textAlign: "center" }}><QR size={240} seed={5} /><div style={{ fontSize: 26, fontWeight: 800, marginTop: 10 }}>Sharma General Store</div></div>
            {stuck ? <div style={{ position: "absolute", left: 50, top: 60, transform: "rotate(-6deg)", ...pop(f, a(5) + 16) }}>
              <div style={{ background: "#fff", border: `3px solid ${BAD}`, borderRadius: 10, padding: 10 }}><QR size={200} seed={19} tone={BAD} /><div style={{ fontSize: 22, fontWeight: 900, color: BAD, textAlign: "center" }}>scammer's sticker</div></div>
            </div> : null}
          </div>
        </div>
        <div style={{ position: "absolute", left: 560, top: 420, fontSize: 60, color: BAD, ...pop(f, a(6)) }}>→</div>
        <Box x={700} y={330} w={420} style={{ padding: "24px 30px", border: `2px solid ${BAD}`, ...rise(f, a(6)) }}>
          <div style={{ fontSize: 24, color: K.sub, fontWeight: 700 }}>Paying to</div>
          <div style={{ fontSize: 38, fontWeight: 900, color: BAD }}>RAHUL K.</div>
          <div style={{ fontSize: 26, color: K.sub, marginTop: 6 }}>not the shop</div>
        </Box>
        <div style={{ position: "absolute", left: 1180, top: 300, display: "flex", flexDirection: "column", gap: 16 }}>
          <Row f={f} a={a(7)} icon={ICON.check} tone="ok" title="Check the name on your screen before paying" w={640} />
          <Row f={f} a={a(8)} icon={ICON.shop} tone="ok" title="Shopkeepers: check your own QR once a day" sub="A sticker can sit on top of it" w={640} />
        </div>
      </div>
    </BoardShell>
  );
};

// 5. Wrong transfer refund
export const U05: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={5} chapter="Scam 3: The wrong transfer">
      <ScamHead f={f} n={3} title={<>The <span style={{ color: BAD }}>"wrong transfer"</span> refund</>} />
      <Screen x={110} y={230} title="Unknown number" style={rise(f, a(0) + 8)}>
        <div style={{ margin: "16px 18px", ...rise(f, a(1)) }}>
          <Alert f={f} a={a(1)} from="Bank" w={360} tone="plain">₹5,000 credited to your account</Alert>
        </div>
        <Bubble f={f} a={a(2)} sub="Please return it">Sorry sir, money went to you by mistake 🙏</Bubble>
        <Bubble f={f} a={a(2) + 26}>Send it to this number</Bubble>
      </Screen>
      <div style={{ position: "absolute", left: 620, top: 280, display: "flex", flexDirection: "column", gap: 18 }}>
        <Row f={f} a={a(3)} n={1} tone="bad" title="You feel bad and send the money back" w={700} />
        <Row f={f} a={a(4)} n={2} tone="bad" title="That money came from a stolen account" sub="Now you are part of the case" w={700} />
        <Row f={f} a={a(5)} n={3} tone="bad" title="Often no money came at all" sub="Only a fake message that looks like the bank" w={700} />
      </div>
      <div style={{ position: "absolute", left: 1370, top: 280, display: "flex", flexDirection: "column", gap: 16 }}>
        <Row f={f} a={a(6)} icon={ICON.cross} tone="bad" title="Never send it back yourself" w={430} />
        <Row f={f} a={a(7)} icon={ICON.bank} tone="ok" title="Call your bank and let them handle it" w={430} />
        <Row f={f} a={a(8)} icon={ICON.phone} tone="ok" title="Check the balance in the bank app" sub="Not in an SMS" w={430} />
      </div>
    </BoardShell>
  );
};

// 6. Fake customer care number
export const U06: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={6} chapter="Scam 4: Fake customer care">
      <ScamHead f={f} n={4} title={<>The <span style={{ color: BAD }}>fake customer care</span> number</>} />
      <Box x={110} y={250} w={820} style={{ padding: "26px 32px", ...rise(f, a(1)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#F1EEE5", borderRadius: 999, padding: "14px 24px", fontSize: 28, fontWeight: 700, color: K.sub }}>
          <Icon d={ICON.globe} size={34} color={K.sub} />upi app customer care number
        </div>
        {[["Customer Care 1800-XXX-XXXX", true], ["Help Centre · Toll Free", true], ["Official support", false]].map(([t, bad], i) => (
          <div key={t as string} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${K.border}`, padding: "18px 6px", ...rise(f, a(2) + i * 10) }}>
            <div style={{ fontSize: 30, fontWeight: 700, color: i === 0 ? "#1a4bd6" : K.text }}>{t}</div>
            {bad && i < 2 ? <Tag tone="bad" style={{ fontSize: 22 }}>planted by scammer</Tag> : null}
          </div>
        ))}
      </Box>
      <div style={{ position: "absolute", left: 110, top: 640, display: "flex", flexDirection: "column", gap: 14 }}>
        <Row f={f} a={a(4)} icon={ICON.phone} tone="bad" title='"Just a small verification, sir"' w={820} />
        <Row f={f} a={a(5)} icon={ICON.alert} tone="bad" title="Then: OTP, PIN, or a screen sharing app" w={820} />
      </div>
      <Box x={1000} y={250} w={800} style={{ padding: "30px 36px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(6)) }}>
        <div style={{ fontSize: 34, fontWeight: 900, color: OK }}>WHERE TO GET THE REAL NUMBER</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 20 }}>
          {[[ICON.phone, "Inside your bank's official app"], [ICON.idcard, "The back of your ATM card"], [ICON.bank, "Your passbook or branch"]].map(([d, t], i) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32, fontWeight: 800, ...rise(f, a(7) + i * 10) }}><Icon d={d} size={48} color={OK} />{t}</div>
          ))}
        </div>
      </Box>
      <div style={{ position: "absolute", left: 1000, top: 620, ...pop(f, a(6) + 24) }}><Tag tone="bad" style={{ fontSize: 30, padding: "14px 26px" }}>✕ Never from a Google search</Tag></div>
    </BoardShell>
  );
};

// 7. Screen sharing apps
export const U07: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={7} chapter="Scam 5: Screen sharing apps">
      <ScamHead f={f} n={5} title={<><span style={{ color: BAD }}>Screen sharing</span> apps</>} />
      <Screen x={110} y={230} w={400} h={720} title="Install this app" style={rise(f, a(1))}>
        <div style={{ padding: "26px 22px", background: "#fff", height: "100%" }}>
          {["AnyDesk", "TeamViewer", "QuickSupport"].map((t, i) => (
            <div key={t} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0", borderBottom: `1px solid ${K.border}`, ...rise(f, a(1) + 10 + i * 8) }}>
              <div style={{ fontSize: 28, fontWeight: 800 }}>{t}</div>
              <div style={{ background: BAD, color: "#fff", borderRadius: 999, padding: "8px 22px", fontSize: 22, fontWeight: 800 }}>Install</div>
            </div>
          ))}
          <div style={{ marginTop: 26, ...pop(f, a(2)) }}><Tag tone="bad" style={{ fontSize: 23, whiteSpace: "normal", lineHeight: 1.25, textAlign: "center" }}>Your whole screen<br />is now visible</Tag></div>
        </div>
      </Screen>
      <div style={{ position: "absolute", left: 580, top: 300, display: "flex", flexDirection: "column", gap: 18 }}>
        {[["Your passwords", ICON.lock], ["Your OTPs", ICON.sms], ["Your UPI PIN", ICON.phone]].map(([t, d], i) => (
          <Row key={t as string} f={f} a={a(3) + i * 10} icon={d as string} tone="bad" title={`${t} — live`} w={640} />
        ))}
        <div style={{ marginTop: 10, ...pop(f, a(3) + 40) }}><Tag tone="bad" style={{ fontSize: 32, padding: "16px 30px" }}>Account emptied while you watch</Tag></div>
      </div>
      <Box x={1270} y={280} w={540} style={{ padding: "30px 34px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(5)) }}>
        <div style={{ fontSize: 40, fontWeight: 900, color: OK, lineHeight: 1.2 }}>No bank ever asks you to install an app</div>
        <div style={{ fontSize: 30, marginTop: 16, ...rise(f, a(6)) }}>Someone asks? Cut the call.</div>
      </Box>
      <Box x={1270} y={610} w={540} style={{ padding: "26px 32px", ...rise(f, a(7)) }}>
        <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>ALREADY INSTALLED IT?</div>
        {["Turn off the internet", "Delete the app", "Call your bank"].map((t, i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 800, marginTop: 14, ...rise(f, a(7) + 8 + i * 8) }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "#FBEDE6", color: K.clay, display: "grid", placeItems: "center", fontSize: 22, fontWeight: 900 }}>{i + 1}</div>{t}
          </div>
        ))}
      </Box>
    </BoardShell>
  );
};
