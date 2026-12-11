// CIBIL score explainer, scenes 10-17. All on-screen text in English. Staged by local line index a(k).
import React from "react";
import { useCurrentFrame } from "remotion";
import { BoardShell } from "../dub/boards";
import { BAD, BAD_BG, Banner, Box, CardArt, Gauge, ICON, Icon, K, OK, OK_BG, Phone, Row, Rs, SERIF, SceneProps, Tag, Title, at, p01, pop, rise, win } from "../ccfull/kit";

// 10. Free check
export const B10: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const field = (t: string, v: string, a0: number) => (
    <div style={{ margin: "10px 22px", ...rise(f, a0) }}>
      <div style={{ fontSize: 18, color: K.sub, fontWeight: 700 }}>{t}</div>
      <div style={{ border: `1.5px solid ${K.border}`, borderRadius: 12, padding: "10px 14px", fontSize: 24, fontWeight: 700, background: "#fff" }}>{v}</div>
    </div>
  );
  return (
    <BoardShell f={f} dur={dur} n={10} chapter="Check your score for free">
      <Title f={f} kicker="FREE CHECK" text="How to check your score for free" />
      <div style={{ opacity: win(f, 0, a(8)) }}>
        <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
          <Row f={f} a={a(1)} n={1} title="CIBIL official website" sub="1 free full credit report every year" w={1000} />
          <Row f={f} a={a(3)} n="+" title="Experian, Equifax and others" sub="1 free report every year each" w={1000} />
          <Row f={f} a={a(4)} n={2} title="Your bank app / finance apps" sub="Free credit score option" w={1000} />
        </div>
        <div style={{ position: "absolute", left: 110, top: 700, ...pop(f, a(7)) }}><Tag tone="bad" style={{ fontSize: 30, padding: "14px 28px" }}>⚠ Only trusted apps or official websites</Tag></div>
        <Phone x={1300} y={170} w={400} h={740} style={rise(f, a(5))}>
          <div style={{ padding: "26px 22px 6px", fontSize: 26, fontWeight: 900 }}>Free credit score</div>
          {field("PAN", "ABCDE1234F", a(6))}
          {field("Mobile", "98XXXXXX10", a(6) + 10)}
          {field("OTP", "• • • • • •", a(6) + 20)}
          <div style={{ margin: "18px 22px", textAlign: "center", background: OK_BG, borderRadius: 18, padding: "16px 0", ...pop(f, a(6) + 40) }}>
            <div style={{ fontSize: 20, color: K.sub, fontWeight: 700 }}>Your score</div>
            <div style={{ fontSize: 64, fontWeight: 900, color: OK }}>762</div>
          </div>
        </Phone>
      </div>
      <div style={{ opacity: p01(f, a(8) - 4, 10) }}>
        <Box x={110} y={250} w={1100} style={{ padding: "28px 34px", ...rise(f, a(8)) }}>
          <div style={{ fontSize: 30, fontWeight: 900 }}>Read the full report, not just the score</div>
          {[["Accounts", "Home loan · Credit card · Personal loan"], ["Payment history", "Month-by-month record"], ["Enquiries", "Who checked your report"]].map(([t, s], i) => (
            <div key={t} style={{ display: "flex", gap: 20, alignItems: "baseline", marginTop: 16, ...rise(f, a(9) + i * 10) }}><div style={{ fontSize: 30, fontWeight: 800, width: 280 }}>{t}</div><div style={{ fontSize: 26, color: K.sub }}>{s}</div></div>
          ))}
          <div style={{ marginTop: 22, background: BAD_BG, border: `2px solid ${BAD}`, borderRadius: 16, padding: "16px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", ...pop(f, a(10)) }}>
            <div><div style={{ fontSize: 28, fontWeight: 900 }}>Personal loan · {Rs(200000)}</div><div style={{ fontSize: 22, color: K.sub }}>Unknown lender</div></div>
            <Tag tone="bad" style={{ fontSize: 26 }}>Not yours? Report fraud now</Tag>
          </div>
        </Box>
      </div>
    </BoardShell>
  );
};

// 11. Why scores drop
export const B11: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const items: [string, string, number][] = [["Late bill or EMI payment", "Or an auto-debit bounce", 1], ["Using too much of your limit", "High credit utilization", 2], ["Many applications in a short time", "Lots of hard enquiries", 3], ["Settling a loan", "Or leaving card dues unpaid", 4], ["Being a guarantor", "Their missed payments hit you too", 5], ["Errors or fraud in your report", "Someone else's loan in your name", 8]];
  return (
    <BoardShell f={f} dur={dur} n={11} chapter="6 reasons your score drops">
      <Title f={f} kicker="WATCH OUT" text="6 reasons your score drops" />
      <div style={{ position: "absolute", left: 110, top: 250, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, width: 1700 }}>
        {items.map(([t, s, k], i) => <Row key={t} f={f} a={a(k)} n={i + 1} tone="bad" title={t} sub={s} w={840} />)}
      </div>
      <div style={{ position: "absolute", left: 110, top: 700, ...pop(f, a(7)) }}><Tag tone="dark" style={{ fontSize: 30 }}>Think carefully before becoming anyone's guarantor</Tag></div>
      <Banner f={f} a={a(9)} tone="ok" y={830}>Check your report regularly</Banner>
    </BoardShell>
  );
};

// 12. 7 ways to raise it
export const B12: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const items: [string, string, number][] = [["Pay every bill and EMI on time", "Set up auto pay", 1], ["Pay the full card bill", "Not just the minimum", 3], ["Keep utilization under 30%", "Ideally 10–20%", 4], ["Don't close your old card", "Keep your history long", 5], ["Don't apply again and again", "6+ months between applications", 6], ["Clear old dues fully", "Close the account, take an NOC", 7], ["Check your report every 3 months", "Dispute mistakes right away", 8]];
  const v = 640 + 150 * p01(f, a(1), Math.max(30, a(9) - a(1)));
  return (
    <BoardShell f={f} dur={dur} n={12} chapter="7 ways to raise your score">
      <Title f={f} kicker="THE FIX" text="7 ways to raise your score" />
      <div style={{ position: "absolute", left: 110, top: 240, display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map(([t, s, k], i) => <Row key={t} f={f} a={a(k)} n={i + 1} tone="ok" title={t} sub={s} w={1120} style={{ padding: "12px 24px" }} />)}
      </div>
      <Box x={1290} y={250} w={520} h={420} style={{ padding: "20px 20px", textAlign: "center", ...rise(f, a(1)) }}>
        <div style={{ display: "flex", justifyContent: "center" }}><Gauge size={440} value={v} /></div>
        <div style={{ fontSize: 70, fontWeight: 900, color: OK, marginTop: -6 }}>{Math.round(v)}</div>
      </Box>
      <div style={{ position: "absolute", left: 1290, top: 700, width: 520, textAlign: "center", ...pop(f, a(9)) }}><Tag tone="ok" style={{ fontSize: 28 }}>Stay consistent: it will climb</Tag></div>
    </BoardShell>
  );
};

// 13. How long it takes
export const B13: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const steps: [string, string, string, number][] = [["1–2 months", "Small fixes", "e.g. lowering your card balance", 2], ["6–12 months", "After late payments", "with on-time payments every month", 3], ["Several years", "Settlement or default", "takes the longest to recover", 4]];
  return (
    <BoardShell f={f} dur={dur} n={13} chapter="How long it takes">
      <Title f={f} kicker="TIMELINE" text="How long does it take to improve?" />
      <div style={{ position: "absolute", left: 110, top: 240, ...pop(f, a(1)) }}><Tag tone="dark" style={{ fontSize: 28 }}>Banks report to bureaus every month</Tag></div>
      <div style={{ position: "absolute", left: 110, right: 110, top: 470, height: 8, borderRadius: 4, background: "#EFEBE1" }}>
        <div style={{ width: `${100 * p01(f, a(2), Math.max(30, a(5) - a(2)))}%`, height: "100%", background: K.clay, borderRadius: 4 }} />
      </div>
      {steps.map(([t, s, d, k], i) => (
        <Box key={t} x={110 + i * 580} y={330} w={540} style={{ padding: "26px 30px", border: `2px solid ${i === 2 ? BAD : K.border}`, ...rise(f, a(k)) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>{s}</div>
          <div style={{ fontSize: 56, fontWeight: 900, color: i === 2 ? BAD : OK }}>{t}</div>
          <div style={{ fontSize: 24, color: K.sub, marginTop: 6 }}>{d}</div>
        </Box>
      ))}
      <Banner f={f} a={a(5)} y={650}>There is no shortcut</Banner>
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, display: "flex", justifyContent: "center", ...pop(f, a(6)) }}>
        <Tag tone="bad" style={{ fontSize: 32, padding: "16px 30px" }}>⚠ "Pay us, we'll fix your score in 1 week" = FRAUD</Tag>
      </div>
    </BoardShell>
  );
};

// 14. Dispute errors
export const B14: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const steps: [string, string][] = [["Download your full credit report", ""], ["Find the mistake", "Wrong late payment · loan that isn't yours · closed loan shown active"], ["Raise a dispute on the bureau's website", "Online correction form"], ["Bureau verifies with your bank", "Usually responds within 30 days"]];
  return (
    <BoardShell f={f} dur={dur} n={14} chapter="Fix errors in your report">
      <Title f={f} kicker="DISPUTE" text="Mistake in your report? Get it fixed" />
      <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
        {steps.map(([t, s], i) => <Row key={t} f={f} a={a(i + 1)} n={i + 1} title={t} sub={s || undefined} w={1060} />)}
      </div>
      <div style={{ position: "absolute", left: 1250, top: 250, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
        <div style={pop(f, a(5))}><Tag tone="ok" style={{ fontSize: 28 }}>✓ Also email your bank</Tag></div>
        <div style={{ fontSize: 26, color: K.sub, fontWeight: 700, marginTop: 30, ...rise(f, a(6)) }}>STILL NOT SOLVED?</div>
        {["Bank's grievance cell", "RBI Ombudsman portal"].map((t, i) => (
          <React.Fragment key={t}>
            {i ? <div style={{ fontSize: 40, color: K.sub, marginLeft: 30, ...rise(f, a(6) + 30) }}>↓</div> : null}
            <Box x={0} y={0} w={560} style={{ position: "relative", padding: "22px 28px", ...rise(f, a(6) + 10 + i * 30) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 800 }}><Icon d={i ? ICON.shield : ICON.bank} size={48} />{t}</div>
            </Box>
          </React.Fragment>
        ))}
      </div>
    </BoardShell>
  );
};

// 15. No credit history
export const B15: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const months = 6, g = p01(f, a(5), 40);
  return (
    <BoardShell f={f} dur={dur} n={15} chapter="No credit history? Start here">
      <Title f={f} kicker="FIRST TIME" text="No credit history? Start here" />
      <div style={{ position: "absolute", left: 110, top: 250, fontSize: 30, fontWeight: 800, ...rise(f, a(1)) }}>1. Secured credit card against an FD</div>
      <Box x={110} y={320} w={300} h={240} style={{ display: "grid", placeItems: "center", textAlign: "center", ...pop(f, a(2)) }}>
        <div><Icon d={ICON.lock} size={70} /><div style={{ fontSize: 34, fontWeight: 900 }}>FD</div><div style={{ fontSize: 30, color: K.sub }}>{Rs(20000)}</div></div>
      </Box>
      <div style={{ position: "absolute", left: 430, top: 430, fontSize: 60, color: K.clay, ...rise(f, a(2) + 20) }}>→</div>
      <div style={{ position: "absolute", left: 510, top: 330, ...pop(f, a(2) + 30) }}><CardArt w={360} label="SECURED" /></div>
      <div style={{ position: "absolute", left: 110, top: 610, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={pop(f, a(3))}><Tag tone="ok" style={{ fontSize: 28 }}>Usually no income proof needed</Tag></div>
        <div style={pop(f, a(4))}><Tag tone="ok" style={{ fontSize: 28 }}>Small spends · full bill on time</Tag></div>
      </div>
      <Box x={1000} y={250} w={810} style={{ padding: "26px 32px", ...rise(f, a(5)) }}>
        <div style={{ fontSize: 28, color: K.sub, fontWeight: 700 }}>Your score starts building</div>
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          {Array.from({ length: months }, (_, i) => (
            <div key={i} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ height: 70, borderRadius: 14, background: g * months > i ? OK : "#EFEBE1", color: "#fff", display: "grid", placeItems: "center", fontSize: 30, fontWeight: 900 }}>✓</div>
              <div style={{ fontSize: 22, color: K.sub, marginTop: 6 }}>M{i + 1}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 34, fontWeight: 900, color: OK, marginTop: 14, opacity: p01(f, a(5) + 40, 10) }}>Within ~6 months</div>
      </Box>
      <Box x={1000} y={560} w={810} style={{ padding: "24px 32px", ...rise(f, a(6)) }}>
        <div style={{ fontSize: 30, fontWeight: 800 }}>2. A small EMI, paid on time</div>
        <div style={{ display: "flex", gap: 14, marginTop: 12 }}><Tag>Mobile phone</Tag><Tag>Home appliance</Tag></div>
      </Box>
      <Banner f={f} a={a(7)} tone="ok" y={850}>Start small, never pay late</Banner>
    </BoardShell>
  );
};

// 16. Myths
export const B16: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const myths: [string, string][] = [["Checking your own score lowers it", "It's a soft enquiry: no effect"], ["Higher salary = better score", "Income isn't part of the score"], ["Using a debit card builds your score", "It's your own money, not credit"], ["Score jumps right after a loan closes", "Not always; small ups and downs are normal"], ["A bad score can never be fixed", "Good habits fix it over time"]];
  return (
    <BoardShell f={f} dur={dur} n={16} chapter="5 common myths">
      <Title f={f} kicker="MYTH VS FACT" text="5 myths about your credit score" />
      <div style={{ position: "absolute", left: 110, top: 240, display: "flex", flexDirection: "column", gap: 12 }}>
        {myths.map(([m, t], i) => (
          <div key={m} style={{ width: 1700, display: "flex", alignItems: "center", gap: 24, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 22, padding: "16px 26px", boxSizing: "border-box", ...rise(f, a(1 + i * 2)) }}>
            <div style={{ width: 60, height: 60, borderRadius: 16, background: BAD_BG, color: BAD, display: "grid", placeItems: "center", fontSize: 28, fontWeight: 900, flexShrink: 0 }}>{i + 1}</div>
            <div style={{ width: 760, fontSize: 32, fontWeight: 800 }}>"{m}"</div>
            <div style={pop(f, a(2 + i * 2))}><Tag tone="bad" style={{ fontSize: 24 }}>✕ FALSE</Tag></div>
            <div style={{ fontSize: 28, color: OK, fontWeight: 800, ...rise(f, a(2 + i * 2) + 8) }}>{t}</div>
          </div>
        ))}
      </div>
    </BoardShell>
  );
};

// 17. Recap + outro
const RECAP = ["Score: 300 to 900 · 750+ is good", "Order: on-time payments, utilization, history and mix, enquiries", "Pay on time · under 30% · keep old card · don't over-apply", "Check your report · dispute mistakes"];
export const B17: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const outro = f >= a(6) - 6;
  return (
    <BoardShell f={f} dur={dur} n={17} chapter="Recap">
      <div style={{ opacity: 1 - p01(f, a(6) - 6, 10) }}>
        <Title f={f} kicker="QUICK" text="Recap" />
        <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
          {RECAP.map((t, i) => <Row key={t} f={f} a={a(i + 1)} n={i + 1} tone="ok" title={t} w={1250} />)}
        </div>
        <Box x={1420} y={250} w={390} h={330} style={{ padding: "14px", textAlign: "center", ...pop(f, a(1)) }}>
          <div style={{ display: "flex", justifyContent: "center" }}><Gauge size={360} value={790} /></div>
          <div style={{ fontSize: 56, fontWeight: 900, color: OK, marginTop: -6 }}>790</div>
        </Box>
        <Banner f={f} a={a(5)} tone="ok" y={830}>Banks will come to you with offers</Banner>
      </div>
      {outro ? (
        <div style={{ position: "absolute", inset: 0, opacity: p01(f, a(6) - 6, 10) }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", ...rise(f, a(6)) }}>
            <div style={{ fontFamily: SERIF, fontSize: 76 }}>What's your score right now?</div>
            <div style={{ fontSize: 32, color: K.sub, marginTop: 10 }}>Tell me in the comments, I'll reply</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 440, display: "flex", justifyContent: "center", gap: 26 }}>
            {[["👍  Like", K.dark, a(7)], ["↗  Share", K.dark, a(7) + 20], ["Subscribe", "#CC0000", a(8)]].map(([t, c, d]) => (
              <div key={t as string} style={{ background: c as string, color: "#fff", borderRadius: 999, padding: "22px 46px", fontSize: 38, fontWeight: 800, ...pop(f, d as number) }}>{t}</div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 600, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, ...rise(f, a(8) + 10) }}>
            <div style={{ fontSize: 30, color: K.sub, fontWeight: 600 }}>Subscribe to</div>
            <div style={{ fontSize: 56, fontWeight: 900 }}>Service Queries</div>
            <div style={pop(f, a(8) + 60)}><Tag tone="dark">🔔 Bell icon</Tag></div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontFamily: SERIF, fontSize: 56, ...rise(f, a(9)) }}>See you in the next video!</div>
        </div>
      ) : null}
    </BoardShell>
  );
};
