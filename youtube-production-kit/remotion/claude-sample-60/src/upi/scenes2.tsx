// UPI scam explainer, scenes 8-14. All on-screen text in English. Staged by local line index a(k).
import React from "react";
import { useCurrentFrame } from "remotion";
import { BoardShell } from "../dub/boards";
import { BAD, BAD_BG, Banner, Box, ICON, Icon, K, Meter, OK, OK_BG, Row, Rs, SERIF, SceneProps, Tag, Title, at, p01, pop, rise, win } from "../ccfull/kit";
import { Alert, Chip, ScamHead } from "./parts";

// 8. KYC link
export const U08: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={8} chapter="Scam 6: The KYC link">
      <ScamHead f={f} n={6} title={<>The <span style={{ color: BAD }}>"KYC expired"</span> message</>} />
      <div style={{ position: "absolute", left: 110, top: 250 }}>
        <Alert f={f} a={a(1)} from="VM-KYCBNK">
          Dear customer, your KYC has <b>expired</b>. Your account will be <b>blocked today</b>.
          <div style={{ color: "#1a4bd6", fontSize: 26, marginTop: 10, textDecoration: "underline" }}>http://kyc-update-bank.xyz/verify</div>
        </Alert>
      </div>
      <div style={{ position: "absolute", left: 110, top: 520, display: "flex", flexDirection: "column", gap: 14 }}>
        <Row f={f} a={a(2)} icon={ICON.alert} tone="bad" title="Fear makes people tap the link" w={760} />
        <Row f={f} a={a(3)} icon={ICON.globe} tone="bad" title="It opens a fake copy of the bank site" w={760} />
        <Row f={f} a={a(4)} icon={ICON.doc} tone="bad" title="Whatever you type goes to the scammer" w={760} />
      </div>
      <Box x={960} y={250} w={850} style={{ padding: "30px 36px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(5)) }}>
        <div style={{ fontSize: 34, fontWeight: 900, color: OK }}>DO KYC ONLY HERE</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 18 }}>
          {[[ICON.phone, "The bank's own app"], [ICON.bank, "The branch, in person"]].map(([d, t], i) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34, fontWeight: 800, ...rise(f, a(6) + i * 10) }}><Icon d={d} size={50} color={OK} />{t}</div>
          ))}
        </div>
      </Box>
      <div style={{ position: "absolute", left: 960, top: 520, ...pop(f, a(5) + 20) }}><Tag tone="bad" style={{ fontSize: 30, padding: "14px 26px" }}>✕ Never from an SMS or WhatsApp link</Tag></div>
      <Box x={960} y={620} w={850} style={{ padding: "26px 32px", ...rise(f, a(7)) }}>
        <div style={{ fontSize: 34, fontWeight: 900 }}>A real bank never says "today only"</div>
        <div style={{ fontSize: 28, color: K.sub, marginTop: 10 }}>Urgency is the scam, not the deadline.</div>
      </Box>
    </BoardShell>
  );
};

// 9. Fake payment screenshot
export const U09: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={9} chapter="Scam 7: Fake payment screenshot">
      <ScamHead f={f} n={7} title={<>The <span style={{ color: BAD }}>fake payment</span> screenshot</>} />
      <div style={{ position: "absolute", left: 140, top: 250, ...rise(f, a(2)) }}>
        <div style={{ width: 400, borderRadius: 28, background: K.card, border: `2px solid ${K.border}`, padding: "34px 30px", textAlign: "center", boxSizing: "border-box" }}>
          <div style={{ width: 92, height: 92, borderRadius: 46, background: OK_BG, display: "grid", placeItems: "center", margin: "0 auto" }}><Icon d={ICON.check} size={52} color={OK} /></div>
          <div style={{ fontSize: 46, fontWeight: 900, marginTop: 16 }}>{Rs(1250)}</div>
          <div style={{ fontSize: 28, color: OK, fontWeight: 800, marginTop: 6 }}>Payment Successful</div>
          <div style={{ fontSize: 22, color: K.sub, marginTop: 10 }}>UPI Ref 4482 7739 1100</div>
        </div>
        <div style={{ position: "absolute", left: 104, top: 236, transform: "rotate(-10deg)", ...pop(f, a(3)) }}>
          <div style={{ border: `5px solid ${BAD}`, color: BAD, borderRadius: 14, padding: "8px 24px", fontSize: 42, fontWeight: 900, letterSpacing: 3, background: "rgba(255,255,255,0.85)" }}>FAKE</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 620, top: 280, display: "flex", flexDirection: "column", gap: 16 }}>
        <Row f={f} a={a(1)} icon={ICON.shop} title="Happens mostly to shopkeepers" w={640} />
        <Row f={f} a={a(3) + 14} icon={ICON.alert} tone="bad" title="Fake payment apps make real-looking screens" w={640} />
        <Row f={f} a={a(4)} icon={ICON.user} tone="bad" title="Busy counter, one glance, customer gone" w={640} />
      </div>
      <Box x={1310} y={280} w={500} style={{ padding: "30px 34px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(5)) }}>
        <div style={{ fontSize: 34, fontWeight: 900, color: OK }}>TRUST ONLY THIS</div>
        {[[ICON.sms, "Your bank's own SMS"], [ICON.bell, "The soundbox announcement"]].map(([d, t], i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 800, marginTop: 18, ...rise(f, a(6) + i * 10) }}><Icon d={d} size={44} color={OK} />{t}</div>
        ))}
      </Box>
      <div style={{ position: "absolute", left: 620, top: 706, ...pop(f, a(7)) }}><Tag tone="bad" style={{ fontSize: 30, padding: "14px 28px" }}>Only your bank confirms a payment, never their phone</Tag></div>
      <Banner f={f} a={a(8)} tone="ok" y={830}>A soundbox announces every payment out loud</Banner>
    </BoardShell>
  );
};

// 10. Greed links
export const U10: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const baits = [["🎁 You won ₹10,000 cashback!", "Claim in 10 min"], ["🏆 Your number won the lucky draw", "Pay ₹99 to release"], ["💼 Work from home · earn ₹2,000/day", "Join this link"]];
  return (
    <BoardShell f={f} dur={dur} n={10} chapter="Scam 8: Links that look like a gift">
      <ScamHead f={f} n={8} title={<>Links that look like a <span style={{ color: BAD }}>gift</span></>} />
      <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 18 }}>
        {baits.map(([t, s], i) => (
          <div key={t} style={{ width: 860 }}><Alert f={f} a={a(1) + i * 12} from={["WhatsApp", "Telegram", "SMS"][i]} w={860}>{t}<div style={{ fontSize: 24, color: "#1a4bd6", marginTop: 6, textDecoration: "underline" }}>{s}</div></Alert></div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 1030, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
        <Row f={f} a={a(3)} icon={ICON.cash} tone="bad" title="A small fee first" sub="That is the whole scam" w={780} />
        <Row f={f} a={a(4)} icon={ICON.alert} tone="bad" title="Some links install a virus on tap" w={780} />
      </div>
      <Box x={1030} y={520} w={780} style={{ padding: "34px 40px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(5)) }}>
        <div style={{ fontFamily: SERIF, fontSize: 52, lineHeight: 1.2, color: OK }}>Nobody gives money away for free</div>
        <div style={{ fontSize: 30, marginTop: 16, ...rise(f, a(6)) }}>Too good to be true? Then it isn't true.</div>
      </Box>
    </BoardShell>
  );
};

// 11. Three more fast-growing scams
export const U11: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={11} chapter="3 more scams, growing fast">
      <Title f={f} kicker="GROWING FAST" text="3 more scams to know" />
      {/* electricity bill */}
      <div style={{ opacity: win(f, 0, a(6)) }}>
        <div style={{ position: "absolute", left: 110, top: 250, ...rise(f, a(1)) }}>
          <Chip f={f} a={a(1)} tone="bad" size={26}>FIRST · ELECTRICITY BILL</Chip>
        </div>
        <div style={{ position: "absolute", left: 110, top: 330 }}>
          <Alert f={f} a={a(2)} from="BZ-ELECBD" w={840}>Dear consumer, your electricity bill is not updated. Your connection will be <b>disconnected tonight at 9:30 PM</b>. Call 98XXXXXX21.</Alert>
        </div>
        <div style={{ position: "absolute", left: 110, top: 580, display: "flex", flexDirection: "column", gap: 14 }}>
          <Row f={f} a={a(3)} icon={ICON.phone} tone="bad" title="Panic makes people call that number" w={840} />
          <Row f={f} a={a(4)} icon={ICON.alert} tone="bad" title="Then: install an app, or share your PIN" w={840} />
        </div>
        <Box x={1030} y={330} w={780} style={{ padding: "32px 38px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(5)) }}>
          <div style={{ fontSize: 38, fontWeight: 900, color: OK, lineHeight: 1.25 }}>No electricity board threatens you over SMS or WhatsApp</div>
          <div style={{ fontSize: 28, color: K.text, marginTop: 14 }}>Check your bill in the official app or the board's website.</div>
        </Box>
      </div>
      {/* job / task scam */}
      <div style={{ opacity: win(f, a(6) - 4, a(9)) }}>
        <div style={{ position: "absolute", left: 110, top: 250, ...rise(f, a(6)) }}><Chip f={f} a={a(6)} tone="bad" size={26}>SECOND · PART-TIME JOB TASKS</Chip></div>
        <div style={{ position: "absolute", left: 110, top: 340, display: "flex", alignItems: "center", gap: 24 }}>
          {[["Small tasks", "+ ₹150 paid", OK], ["More tasks", "+ ₹900 paid", OK], ["Now invest ₹40,000", "gone", BAD]].map(([t, s, c], i) => (
            <React.Fragment key={t}>
              {i ? <div style={{ fontSize: 50, color: K.sub, ...pop(f, a(7) + i * 10) }}>→</div> : null}
              <Box x={0} y={0} w={400} h={220} style={{ position: "relative", display: "grid", placeItems: "center", textAlign: "center", border: `2px solid ${c}`, ...rise(f, a(7) + i * 12) }}>
                <div><div style={{ fontSize: 32, fontWeight: 900 }}>{t}</div><div style={{ fontSize: 30, fontWeight: 800, color: c as string, marginTop: 10 }}>{s}</div></div>
              </Box>
            </React.Fragment>
          ))}
        </div>
        <div style={{ position: "absolute", left: 110, top: 620, ...pop(f, a(8)) }}><Tag tone="bad" style={{ fontSize: 34, padding: "16px 30px" }}>Small payouts buy your trust. Then they vanish.</Tag></div>
      </div>
      {/* instant loan apps */}
      <div style={{ opacity: p01(f, a(9) - 4, 10) }}>
        <div style={{ position: "absolute", left: 110, top: 250, ...rise(f, a(9)) }}><Chip f={f} a={a(9)} tone="bad" size={26}>THIRD · INSTANT LOAN APPS</Chip></div>
        <Box x={110} y={340} w={820} style={{ padding: "30px 36px", border: `2px solid ${BAD}`, ...rise(f, a(10)) }}>
          <div style={{ fontSize: 34, fontWeight: 900 }}>"Loan in 5 minutes, no documents"</div>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700, marginTop: 16 }}>App permissions it asks for</div>
          <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
            {["All contacts", "Photos", "SMS", "Location"].map((t, i) => <div key={t} style={pop(f, a(10) + 16 + i * 8)}><Tag tone="bad" style={{ fontSize: 24 }}>{t}</Tag></div>)}
          </div>
        </Box>
        <div style={{ position: "absolute", left: 110, top: 660, display: "flex", flexDirection: "column", gap: 14 }}>
          <Row f={f} a={a(11)} icon={ICON.alert} tone="bad" title="They call your family and friends to shame you" w={820} />
        </div>
        <Box x={1030} y={340} w={780} style={{ padding: "32px 38px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(12)) }}>
          <div style={{ fontSize: 38, fontWeight: 900, color: OK, lineHeight: 1.25 }}>Borrow only from a bank, or an RBI-registered lender</div>
        </Box>
      </div>
    </BoardShell>
  );
};

// 12. SIM swap
export const U12: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={12} chapter="SIM swap">
      <Title f={f} kicker="LESS KNOWN, VERY COSTLY" text="SIM swap" />
      <div style={{ position: "absolute", left: 140, top: 280, display: "flex", alignItems: "center", gap: 30 }}>
        <Box x={0} y={0} w={380} h={300} style={{ position: "relative", display: "grid", placeItems: "center", textAlign: "center", ...rise(f, a(1)) }}>
          <div><Icon d={ICON.idcard} size={92} /><div style={{ fontSize: 30, fontWeight: 800, marginTop: 12 }}>Your details,<br />stolen</div></div>
        </Box>
        <div style={{ fontSize: 56, color: K.clay, ...pop(f, a(1) + 16) }}>→</div>
        <Box x={0} y={0} w={380} h={300} style={{ position: "relative", display: "grid", placeItems: "center", textAlign: "center", border: `2px solid ${BAD}`, ...rise(f, a(1) + 20) }}>
          <div><Icon d={ICON.phone} size={92} color={BAD} /><div style={{ fontSize: 30, fontWeight: 800, marginTop: 12, color: BAD }}>Duplicate SIM<br />of your number</div></div>
        </Box>
        <div style={{ fontSize: 56, color: K.clay, ...pop(f, a(2)) }}>→</div>
        <Box x={0} y={0} w={380} h={300} style={{ position: "relative", display: "grid", placeItems: "center", textAlign: "center", border: `2px solid ${BAD}`, ...rise(f, a(2)) }}>
          <div><Icon d={ICON.sms} size={92} color={BAD} /><div style={{ fontSize: 30, fontWeight: 800, marginTop: 12, color: BAD }}>Your OTPs go<br />to their phone</div></div>
        </Box>
      </div>
      <Box x={140} y={640} w={780} style={{ padding: "30px 36px", border: `2px solid ${BAD}`, background: BAD_BG, ...rise(f, a(3)) }}>
        <div style={{ fontSize: 26, color: K.sub, fontWeight: 800 }}>THE WARNING SIGN</div>
        <div style={{ fontSize: 46, fontWeight: 900, color: BAD, marginTop: 8 }}>No Service — for hours</div>
        <div style={{ fontSize: 28, marginTop: 10, ...rise(f, a(4)) }}>With no reason, and nobody else around you has it.</div>
      </Box>
      <Box x={980} y={640} w={830} style={{ padding: "30px 36px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(5)) }}>
        <div style={{ fontSize: 26, color: K.sub, fontWeight: 800 }}>DO THIS AT ONCE</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: OK, marginTop: 10, lineHeight: 1.35 }}>Call your telecom company from another phone, then tell your bank</div>
      </Box>
    </BoardShell>
  );
};

// 13. Red flags of a scam call
export const U13: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const flags: [string, string, string][] = [
    ["Hurry", '"Do it now, or you lose the money"', ICON.clock],
    ["Fear", '"Account blocked, case filed, line cut"', ICON.alert],
    ["Greed", '"You won a prize, cashback is waiting"', ICON.gift],
    ["An app", '"Install this to fix the problem"', ICON.phone],
    ["OTP or PIN", '"Just read me the code, sir"', ICON.lock],
  ];
  return (
    <BoardShell f={f} dur={dur} n={13} chapter="How to spot a scam call">
      <Title f={f} kicker="SPOT IT IN 5 SECONDS" text="The 5 signs of a scam call" />
      <div style={{ position: "absolute", left: 110, top: 250, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, width: 1700 }}>
        {flags.map(([t, s, d], i) => (
          <Row key={t} f={f} a={a(i + 1)} icon={d} tone="bad" title={t} sub={s} w={840} />
        ))}
      </div>
      <Box x={970} y={560} w={840} style={{ padding: "30px 36px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(6)) }}>
        <div style={{ fontSize: 42, fontWeight: 900, color: OK, lineHeight: 1.25 }}>Any one of these? Cut the call.</div>
        <div style={{ fontSize: 30, marginTop: 14, ...rise(f, a(7)) }}>A real bank is never in a hurry, and gives you time to think.</div>
      </Box>
    </BoardShell>
  );
};

// 14. Settings to change today
export const U14: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const lim = 100000 - 95000 * p01(f, a(2), 26);
  return (
    <BoardShell f={f} dur={dur} n={14} chapter="Settings to change today">
      <Title f={f} kicker="5 MINUTES, ONE TIME" text="Phone settings to change today" />
      <Box x={110} y={250} w={820} style={{ padding: "30px 36px", ...rise(f, a(1)) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ fontSize: 28, color: K.sub, fontWeight: 700 }}>FIRST · Daily UPI limit</div>
          <div style={{ fontSize: 24, color: K.sub }}>default {Rs(100000)}</div>
        </div>
        <div style={{ fontSize: 86, fontWeight: 900, color: lim < 20000 ? OK : K.text }}>{Rs(lim)}</div>
        <div style={{ marginTop: 10 }}><Meter w={748} h={34} used={lim / 100000} color={lim < 20000 ? OK : K.clay} /></div>
        <div style={{ fontSize: 28, color: K.sub, marginTop: 14, ...rise(f, a(3)) }}>Scam or not, the loss stops at your limit.</div>
      </Box>
      <Box x={110} y={640} w={820} style={{ padding: "26px 32px", ...rise(f, a(4)) }}>
        <div style={{ fontSize: 28, color: K.sub, fontWeight: 700 }}>SECOND · Keep UPI money separate</div>
        <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
          <div style={{ flex: 1, background: OK_BG, borderRadius: 18, padding: "18px 22px", ...pop(f, a(5)) }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: OK }}>UPI account</div><div style={{ fontSize: 34, fontWeight: 900 }}>{Rs(8000)}</div>
          </div>
          <div style={{ flex: 1, background: "#F1EEE5", borderRadius: 18, padding: "18px 22px", ...pop(f, a(5) + 12) }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: K.sub }}>Savings account</div><div style={{ fontSize: 34, fontWeight: 900 }}>{Rs(250000)}</div>
          </div>
        </div>
      </Box>
      <div style={{ position: "absolute", left: 980, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
        <Row f={f} a={a(6)} icon={ICON.sms} tone="ok" title="THIRD · SMS and email alerts ON" sub="For every single transaction" w={830} style={{ paddingRight: 120 }} />
        <Row f={f} a={a(7)} icon={ICON.lock} tone="ok" title="FOURTH · App lock ON" sub="And never make your date of birth the UPI PIN" w={830} />
        <Row f={f} a={a(8)} icon={ICON.cross} tone="bad" title="FIFTH · No SMS permission to unknown apps" sub="That is how OTPs get stolen" w={830} />
      </div>
    </BoardShell>
  );
};
