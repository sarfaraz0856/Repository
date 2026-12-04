// CIBIL score explainer, scenes 1-9. All on-screen text in English. Staged by local line index a(k).
import React from "react";
import { useCurrentFrame } from "remotion";
import { BoardShell } from "../dub/boards";
import { BAD, BAD_BG, Banner, Box, CardArt, Gauge, ICON, Icon, K, Meter, OK, OK_BG, Row, Rs, SERIF, SceneProps, Tag, Title, at, p01, pop, rise, win } from "../ccfull/kit";

const Stamp: React.FC<{ f: number; a: number; text: string }> = ({ f, a, text }) => (
  <div style={{ position: "absolute", right: 26, top: 22, border: `4px solid ${BAD}`, color: BAD, borderRadius: 12, padding: "6px 16px", fontSize: 30, fontWeight: 900, letterSpacing: 2, transform: `rotate(-8deg) scale(${1.6 - 0.6 * p01(f, a, 8)})`, opacity: p01(f, a, 8) }}>{text}</div>
);

// 1. Hook + agenda
export const B01: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={1} chapter="Intro">
      <Title f={f} kicker="THE COMPLETE GUIDE, IN SIMPLE WORDS" text="CIBIL Score: How It Works and How to Raise It" />
      <div style={{ opacity: win(f, 0, a(4)) }}>
        {[["Home loan application", ICON.home, 0], ["Credit card application", ICON.idcard, 1]].map(([t, d, i]) => (
          <Box key={t as string} x={110 + (i as number) * 560} y={260} w={520} h={230} style={{ padding: "34px 36px", ...rise(f, a(i as number) + 4) }}>
            <Icon d={d as string} size={64} />
            <div style={{ fontSize: 34, fontWeight: 800, marginTop: 14 }}>{t}</div>
            <div style={{ fontSize: 26, color: K.sub, marginTop: 6 }}>Status: under review…</div>
            <Stamp f={f} a={a(i as number) + 26} text="REJECTED" />
          </Box>
        ))}
        <Box x={1240} y={260} w={570} h={470} style={{ padding: "26px 30px", textAlign: "center", ...rise(f, a(2)) }}>
          <div style={{ fontSize: 28, color: K.sub, fontWeight: 700 }}>The real reason</div>
          <div style={{ display: "flex", justifyContent: "center" }}><Gauge size={440} value={300 + 260 * p01(f, a(2) + 10, 30)} /></div>
          <div style={{ fontSize: 40, fontWeight: 900, color: BAD }}>Low CIBIL score</div>
        </Box>
        <div style={{ position: "absolute", left: 110, top: 560, width: 1080, ...rise(f, a(3)) }}>
          <div style={{ fontFamily: SERIF, fontSize: 52, lineHeight: 1.2 }}>Most people don't know their score,<br />or how it's built.</div>
        </div>
      </div>
      <div style={{ opacity: p01(f, a(4) - 4, 10) }}>
        <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
          {["What a credit score is", "How it's calculated", "Why it drops", "How to raise it"].map((t, i) => (
            <Row key={t} f={f} a={a(5) + i * 9} n={i + 1} title={t} w={820} />
          ))}
        </div>
        <div style={{ position: "absolute", left: 1010, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
          {[[ICON.check, "Check your score for free"], [ICON.doc, "Fix mistakes in your report"], [ICON.alert, "Myths people believe"]].map(([d, t], i) => (
            <Row key={t} f={f} a={a(6) + i * 12} icon={d} tone="ok" title={t} w={800} />
          ))}
        </div>
        <Banner f={f} a={a(7)} y={800}>Watch till the end: this can save you lakhs</Banner>
      </div>
    </BoardShell>
  );
};

// 2. What a credit score is + bureaus
export const B02: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const v = 300 + 600 * p01(f, a(3), 40) - 140 * p01(f, a(3) + 45, 25);
  return (
    <BoardShell f={f} dur={dur} n={2} chapter="What is a credit score?">
      <Title f={f} kicker="BASICS" text="What is a credit score?" />
      <Box x={110} y={250} w={620} h={540} style={{ padding: "26px 30px", textAlign: "center", ...rise(f, 6) }}>
        <div style={{ display: "flex", justifyContent: "center" }}><Gauge size={520} value={v} /></div>
        <div style={{ fontSize: 80, fontWeight: 900, marginTop: -8 }}>{Math.round(v)}</div>
        <div style={{ fontSize: 28, color: K.sub, ...rise(f, a(3)) }}>Always between 300 and 900</div>
        <div style={{ marginTop: 14, ...pop(f, a(4)) }}><Tag tone="ok" style={{ fontSize: 28 }}>Higher score = better</Tag></div>
      </Box>
      <div style={{ opacity: win(f, a(1) - 4, a(5)) }}>
        <Box x={800} y={250} w={1010} style={{ padding: "34px 40px", ...rise(f, a(1)) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>CREDIT SCORE =</div>
          <div style={{ fontFamily: SERIF, fontSize: 50, lineHeight: 1.2, marginTop: 8 }}>A number that shows whether you repay borrowed money on time</div>
        </Box>
        <div style={{ position: "absolute", left: 800, top: 560, ...pop(f, a(2)) }}><Tag tone="dark" style={{ fontSize: 34, padding: "16px 30px" }}>Your "trust score" in the bank's eyes</Tag></div>
      </div>
      <div style={{ opacity: p01(f, a(5) - 4, 10) }}>
        <div style={{ position: "absolute", left: 800, top: 250, ...rise(f, a(6)) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>CIBIL IS NOT THE SCORE, IT'S A COMPANY</div>
          <div style={{ fontSize: 40, fontWeight: 900, marginTop: 6 }}>A "credit bureau" that makes your score</div>
        </div>
        <div style={{ position: "absolute", left: 800, top: 380, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: 1010 }}>
          {["TransUnion CIBIL", "Experian", "Equifax", "CRIF High Mark"].map((t, i) => (
            <div key={t} style={{ background: i === 0 ? K.dark : K.card, color: i === 0 ? "#fff" : K.text, border: `1.5px solid ${K.border}`, borderRadius: 20, padding: "22px 28px", fontSize: 32, fontWeight: 800, ...pop(f, a(7) + 8 + i * 10) }}>{t}</div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 800, top: 610, display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontWeight: 800, ...rise(f, a(8)) }}>
          <Tag>Banks</Tag><span style={{ color: K.sub }}>loan + card data →</span><Tag>Bureau</Tag><span style={{ color: K.sub }}>→</span><Tag tone="clay">Your score</Tag>
        </div>
        <div style={{ position: "absolute", left: 800, top: 700, ...pop(f, a(10)) }}><Tag tone="ok" style={{ fontSize: 28 }}>Small differences between bureaus are normal</Tag></div>
      </div>
    </BoardShell>
  );
};

// 3. Score bands + no history
export const B03: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const tg = [450, 600, 700, 820];
  let v = 300;
  tg.forEach((t, i) => { v += (t - v) * p01(f, a(i + 1), 18); });
  const bands: [string, string, string, string][] = [["300–549", "Poor", "#D6453D", "Loans are hard to get"], ["550–649", "Fair", "#E8913A", "Banks lend carefully"], ["650–749", "Good", "#C9A21E", "Good chances"], ["750–900", "Excellent", OK, "Easy approval, often lower interest"]];
  return (
    <BoardShell f={f} dur={dur} n={3} chapter="Which score is good?">
      <Title f={f} kicker="SCORE RANGES" text="Which score is considered good?" />
      <Box x={110} y={250} w={620} h={500} style={{ padding: "26px 30px", textAlign: "center", ...rise(f, 6), opacity: 1 - 0.6 * p01(f, a(6), 10) }}>
        <div style={{ display: "flex", justifyContent: "center" }}><Gauge size={520} value={v} /></div>
        <div style={{ fontSize: 80, fontWeight: 900, marginTop: -8 }}>{Math.round(v)}</div>
      </Box>
      <div style={{ position: "absolute", left: 800, top: 250, display: "flex", flexDirection: "column", gap: 14, opacity: win(f, 0, a(6)) }}>
        {bands.map(([r, t, c, s], i) => (
          <div key={r} style={{ width: 1010, display: "flex", alignItems: "center", gap: 24, background: K.card, border: `2px solid ${f >= a(i + 1) && f < a(i + 2) ? c : K.border}`, borderRadius: 22, padding: "18px 26px", boxSizing: "border-box", ...rise(f, a(i + 1)) }}>
            <div style={{ width: 22, height: 70, borderRadius: 11, background: c }} />
            <div style={{ fontSize: 40, fontWeight: 900, width: 230 }}>{r}</div>
            <div><div style={{ fontSize: 34, fontWeight: 800, color: c }}>{t}</div><div style={{ fontSize: 25, color: K.sub }}>{s}</div></div>
          </div>
        ))}
      </div>
      <div style={{ opacity: p01(f, a(6) - 4, 10) }}>
        <Box x={800} y={250} w={1010} style={{ padding: "34px 40px", ...rise(f, a(6)) }}>
          <div style={{ fontSize: 28, color: K.sub, fontWeight: 700 }}>Never taken a loan or credit card?</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26, marginTop: 10, ...pop(f, a(7)) }}>
            <div style={{ fontSize: 110, fontWeight: 900 }}>NH</div><div style={{ fontSize: 40, color: K.sub }}>or</div><div style={{ fontSize: 110, fontWeight: 900 }}>-1</div>
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, ...rise(f, a(7) + 30) }}>= "No History"</div>
        </Box>
        <div style={{ position: "absolute", left: 800, top: 640, ...pop(f, a(8)) }}><Tag tone="ok" style={{ fontSize: 32, padding: "14px 28px" }}>Not a bad score, just no data yet</Tag></div>
        <div style={{ position: "absolute", left: 800, top: 730, ...pop(f, a(9)) }}><Tag tone="clay" style={{ fontSize: 30 }}>The fix is coming up later →</Tag></div>
      </div>
    </BoardShell>
  );
};

// 4. Why it matters + EMI example
export const B04: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const col = (x: number, tone: "ok" | "bad", rate: string, emi: number, a0: number) => (
    <Box x={x} y={400} w={480} style={{ padding: "26px 30px", border: `2px solid ${tone === "ok" ? OK : BAD}`, ...rise(f, a0) }}>
      <div style={{ fontSize: 26, fontWeight: 800, color: tone === "ok" ? OK : BAD }}>{tone === "ok" ? "GOOD SCORE" : "WEAK SCORE"}</div>
      <div style={{ fontSize: 64, fontWeight: 900 }}>{rate}</div>
      <div style={{ fontSize: 26, color: K.sub }}>EMI per month</div>
      <div style={{ fontSize: 46, fontWeight: 900 }}>{Rs(emi)}</div>
    </Box>
  );
  return (
    <BoardShell f={f} dur={dur} n={4} chapter="Why your score matters">
      <Title f={f} kicker="WHY IT MATTERS" text="Why is this score so important?" />
      <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
        <Row f={f} a={a(1)} n={1} title="Loan approval" sub="Checked first for every loan" w={680} />
        <Row f={f} a={a(2)} n={2} title="Interest rate" sub="Where real money is saved or lost" w={680} />
        <Row f={f} a={a(11)} n={3} title="Credit cards" sub="Better cards, higher limits" w={680} />
        <Row f={f} a={a(12)} n={4} title="Jobs and renting" sub="Some employers and landlords check it" w={680} />
      </div>
      <div style={{ opacity: win(f, a(3) - 4, a(11)) }}>
        <div style={{ position: "absolute", left: 850, top: 250, ...rise(f, a(4)) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>EXAMPLE: HOME LOAN</div>
          <div style={{ fontSize: 44, fontWeight: 900 }}>{Rs(3000000)} · 20 years</div>
        </div>
        {col(850, "ok", "8.5%", 26035, a(5))}
        {col(1350, "bad", "9.5%", 27964, a(6))}
        <div style={{ position: "absolute", left: 850, top: 700, ...pop(f, a(7)) }}><Tag style={{ fontSize: 30 }}>"Just 1% difference?"</Tag></div>
        <div style={{ position: "absolute", left: 850, top: 770, ...pop(f, a(8)) }}><Tag tone="bad" style={{ fontSize: 34, padding: "14px 28px" }}>≈ ₹1,900 more every month</Tag></div>
        <div style={{ position: "absolute", left: 850, top: 860, width: 980, background: BAD_BG, borderRadius: 24, padding: "18px 30px", boxSizing: "border-box", ...pop(f, a(9)) }}>
          <span style={{ fontSize: 50, fontWeight: 900, color: BAD }}>≈ ₹4.6 lakh</span><span style={{ fontSize: 32, fontWeight: 700, color: BAD }}> extra over 20 years</span>
        </div>
      </div>
      <div style={{ opacity: p01(f, a(11) - 4, 10) }}>
        <div style={{ position: "absolute", left: 900, top: 270, ...pop(f, a(11)) }}><CardArt w={440} label="PLATINUM" /></div>
        <div style={{ position: "absolute", left: 1380, top: 300, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={pop(f, a(11) + 20)}><Tag tone="ok" style={{ fontSize: 30 }}>✓ Better cards</Tag></div>
          <div style={pop(f, a(11) + 32)}><Tag tone="ok" style={{ fontSize: 30 }}>✓ Higher limits</Tag></div>
        </div>
        <div style={{ position: "absolute", left: 900, top: 620, display: "flex", gap: 20 }}>
          {[[ICON.bag, "Some employers"], [ICON.home, "Some landlords"]].map(([d, t], i) => (
            <Box key={t} x={0} y={0} w={330} h={150} style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, padding: "0 26px", ...pop(f, a(12) + i * 12) }}><Icon d={d} size={56} /><div style={{ fontSize: 30, fontWeight: 800 }}>{t}</div></Box>
          ))}
        </div>
        <Banner f={f} a={a(13)} y={830}>Your score = your financial image</Banner>
      </div>
    </BoardShell>
  );
};

// 5. How it's calculated
export const B05: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const rows: [string, string, number, string, number][] = [["Payment history", "Paying bills and EMIs on time", 30, OK, 2], ["Credit utilization", "How much of your limit you use", 25, K.clay, 4], ["Credit age and mix", "How old your credit is, loan types", 25, "#4F6FA8", 6], ["Enquiries and others", "Recent loan and card applications", 20, "#8A7F6E", 8]];
  return (
    <BoardShell f={f} dur={dur} n={5} chapter="How the score is calculated">
      <Title f={f} kicker="THE FORMULA" text="How is your score calculated?" />
      <div style={{ position: "absolute", left: 110, top: 240, ...pop(f, a(1)) }}><Tag style={{ fontSize: 26 }}>Exact formula isn't public · weights are approximate</Tag></div>
      <div style={{ position: "absolute", left: 110, top: 320, display: "flex", flexDirection: "column", gap: 18 }}>
        {rows.map(([t, s, w, c, k], i) => {
          const g = p01(f, a(k + (i < 3 ? 1 : 0)) , 24);
          return (
            <div key={t} style={{ width: 1700, display: "flex", alignItems: "center", gap: 30, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 22, padding: "20px 30px", boxSizing: "border-box", ...rise(f, a(k)) }}>
              <div style={{ width: 66, height: 66, borderRadius: 18, background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 32, fontWeight: 900 }}>{i + 1}</div>
              <div style={{ width: 560 }}><div style={{ fontSize: 36, fontWeight: 800 }}>{t}</div><div style={{ fontSize: 25, color: K.sub }}>{s}</div></div>
              <div style={{ flex: 1, height: 40, borderRadius: 20, background: "#EFEBE1", overflow: "hidden" }}><div style={{ width: `${(w / 30) * 100 * g}%`, height: "100%", background: c, borderRadius: 20 }} /></div>
              <div style={{ width: 110, fontSize: 44, fontWeight: 900, color: c, textAlign: "right", opacity: g }}>~{w}%</div>
            </div>
          );
        })}
      </div>
      <Banner f={f} a={a(9)} y={880}>Let's understand each one</Banner>
    </BoardShell>
  );
};

// 6. Payment history
export const B06: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dpd: Record<number, [string, number]> = { 4: ["30", a(3)], 7: ["60", a(4)], 8: ["90", a(4) + 14] };
  return (
    <BoardShell f={f} dur={dur} n={6} chapter="Factor 1: Payment history">
      <Title f={f} kicker="FACTOR 1 · ~30%" text="Payment history" />
      <div style={{ opacity: win(f, 0, a(8)) }}>
        <Box x={110} y={250} w={1700} style={{ padding: "26px 30px", ...rise(f, a(1)) }}>
          <div style={{ fontSize: 28, color: K.sub, fontWeight: 700, marginBottom: 16 }}>Your credit report: one record every month</div>
          <div style={{ display: "flex", gap: 12 }}>
            {months.map((m, i) => {
              const d = dpd[i], late = d && f >= d[1];
              return (
                <div key={m} style={{ flex: 1, textAlign: "center", ...rise(f, a(1) + i * 3) }}>
                  <div style={{ height: 90, borderRadius: 16, background: late ? BAD : OK_BG, color: late ? "#fff" : OK, display: "grid", placeItems: "center", fontSize: late ? 34 : 40, fontWeight: 900 }}>{late ? d[0] : "✓"}</div>
                  <div style={{ fontSize: 22, color: K.sub, marginTop: 8 }}>{m}</div>
                </div>
              );
            })}
          </div>
        </Box>
        <div style={{ position: "absolute", left: 110, top: 540, display: "flex", alignItems: "center", gap: 18, ...pop(f, a(2)) }}>
          <Tag tone="dark" style={{ fontSize: 34, padding: "14px 28px" }}>DPD = Days Past Due</Tag>
          <div style={{ fontSize: 30, color: K.sub, ...rise(f, a(3)) }}>30 DPD = paid 30 days late</div>
        </div>
        <div style={{ position: "absolute", left: 110, top: 640, ...rise(f, a(5)) }}>
          <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 10 }}>More days late = more damage</div>
          <Meter w={760} h={34} used={p01(f, a(5) + 6, 30)} color={BAD} />
        </div>
        <div style={{ position: "absolute", left: 960, top: 640, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={pop(f, a(6))}><Tag tone="bad" style={{ fontSize: 30 }}>Even 1 big late payment hurts a lot</Tag></div>
          <div style={pop(f, a(7))}><Tag tone="bad" style={{ fontSize: 30 }}>EMI cheque / auto-debit bounce counts too</Tag></div>
        </div>
      </div>
      <div style={{ opacity: p01(f, a(8) - 4, 10) }}>
        <div style={{ position: "absolute", left: 110, top: 250, fontSize: 30, fontWeight: 800, color: BAD, ...rise(f, a(8)) }}>THE MOST DANGEROUS ONE: LOAN SETTLEMENT</div>
        {[[OK, OK_BG, "CLOSED", "✓", "You repaid the full amount", a(11)], [BAD, BAD_BG, "SETTLED", "✕", "You paid less, the bank closed the matter", a(9)]].map(([c, bg, t, s, d, a0], i) => (
          <Box key={t as string} x={110 + i * 870} y={320} w={830} h={300} style={{ padding: "34px 40px", border: `2.5px solid ${c}`, background: bg as string, ...rise(f, a0 as number) }}>
            <div style={{ fontSize: 76, fontWeight: 900, color: c as string }}>{s} {t}</div>
            <div style={{ fontSize: 32, marginTop: 10 }}>{d}</div>
            {i === 1 ? <div style={{ marginTop: 20, ...pop(f, a(10)) }}><Tag tone="bad" style={{ fontSize: 28 }}>Shows on your report, hurts for years</Tag></div> : null}
          </Box>
        ))}
        <Banner f={f} a={a(11)} tone="ok" y={720}>Get your loan closed, not settled</Banner>
      </div>
    </BoardShell>
  );
};

// 7. Credit utilization
export const B07: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const spend = 80000 * p01(f, a(3), 24) - 50000 * p01(f, a(6), 24);
  const u = spend / 100000;
  return (
    <BoardShell f={f} dur={dur} n={7} chapter="Factor 2: Credit utilization">
      <Title f={f} kicker="FACTOR 2 · ~25%" text="Credit utilization" />
      <Box x={110} y={250} w={820} style={{ padding: "30px 36px", ...rise(f, a(2)) }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: K.sub, fontWeight: 700 }}><span>Card limit</span><span>{Rs(100000)}</span></div>
        <div style={{ fontSize: 28, color: K.sub, fontWeight: 700, marginTop: 18 }}>Spent this month</div>
        <div style={{ fontSize: 76, fontWeight: 900, color: u > 0.3 ? BAD : OK }}>{Rs(spend)}</div>
        <div style={{ marginTop: 14 }}><Meter w={748} h={40} used={u} color={u > 0.3 ? BAD : OK} mark={0.3} /></div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 26 }}>
          <span style={{ fontWeight: 900, color: u > 0.3 ? BAD : OK, fontSize: 40 }}>{Math.round(u * 100)}% used</span><span style={{ color: OK, fontWeight: 800 }}>30% line</span>
        </div>
        <div style={{ marginTop: 14, ...pop(f, a(5)) }}><Tag tone={f >= a(6) ? "ok" : "bad"} style={{ fontSize: 28 }}>{f >= a(6) ? "✓ Under 30%: under ₹30,000 on ₹1 lakh" : "Looks credit-hungry to the bank"}</Tag></div>
      </Box>
      <div style={{ position: "absolute", left: 110, top: 860, display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 800, ...rise(f, a(8)) }}>
        <Tag>Card A: ₹60,000</Tag><span>+</span><Tag>Card B: ₹40,000</Tag><span>=</span><Tag tone="dark">Total limit ₹1 lakh</Tag>
      </div>
      <div style={{ opacity: p01(f, a(9) - 4, 10) }}>
        <div style={{ position: "absolute", left: 1000, top: 250, ...pop(f, a(9)) }}><Tag tone="clay" style={{ fontSize: 30 }}>★ SMART TIP 1</Tag></div>
        <div style={{ position: "absolute", left: 1000, top: 320, display: "flex", flexDirection: "column", gap: 14 }}>
          <Row f={f} a={a(10)} icon={ICON.cal} title="Balance reported on statement date" w={820} />
          <Row f={f} a={a(11)} icon={ICON.cash} title="Pay part of it before that date" w={820} />
          <Row f={f} a={a(12)} icon={ICON.check} tone="ok" title="Lower balance → lower utilization" w={820} />
        </div>
        <div style={{ position: "absolute", left: 1000, top: 700, ...pop(f, a(13)) }}><Tag tone="clay" style={{ fontSize: 30 }}>★ SMART TIP 2: ask for a higher limit</Tag></div>
        <div style={{ position: "absolute", left: 1000, top: 780, display: "flex", alignItems: "center", gap: 20, fontSize: 34, fontWeight: 800, ...rise(f, a(14)) }}>
          <span>₹30k / ₹1L = <span style={{ color: K.clay }}>30%</span></span><span style={{ color: K.sub }}>→</span><span>₹30k / ₹2L = <span style={{ color: OK }}>15%</span></span>
        </div>
      </div>
    </BoardShell>
  );
};

// 8. Credit age + mix
export const B08: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const col = (x: number, t: string, items: [string, string][], c: string, a0: number) => (
    <Box x={x} y={330} w={420} style={{ padding: "26px 30px", border: `2px solid ${c}`, ...rise(f, a0) }}>
      <div style={{ fontSize: 34, fontWeight: 900, color: c }}>{t}</div>
      {items.map(([d, s], i) => <div key={s} style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, marginTop: 16, ...rise(f, a0 + 10 + i * 8) }}><Icon d={d} size={44} color={c} />{s}</div>)}
    </Box>
  );
  return (
    <BoardShell f={f} dur={dur} n={8} chapter="Factor 3: Credit age and mix">
      <Title f={f} kicker="FACTOR 3 · ~25%" text="Credit history length and credit mix" />
      <Box x={110} y={250} w={760} style={{ padding: "30px 36px", ...rise(f, a(1)) }}>
        <div style={{ fontSize: 28, color: K.sub, fontWeight: 700 }}>Your oldest card</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 14 }}>
          <CardArt w={260} />
          <div><div style={{ fontSize: 64, fontWeight: 900 }}>8 years</div><div style={{ fontSize: 26, color: K.sub }}>Older = longer track record</div></div>
        </div>
      </Box>
      <div style={{ position: "absolute", left: 110, top: 590, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={pop(f, a(3))}><Tag tone="bad" style={{ fontSize: 32, padding: "14px 28px" }}>✕ Don't close your oldest card</Tag></div>
        <div style={pop(f, a(4))}><Tag tone="ok" style={{ fontSize: 32, padding: "14px 28px" }}>✓ No heavy fee? Keep it, use it a little</Tag></div>
      </div>
      <div style={{ opacity: p01(f, a(5) - 4, 10) }}>
        <div style={{ position: "absolute", left: 950, top: 250, fontSize: 34, fontWeight: 900, ...rise(f, a(5)) }}>Credit mix: 2 types of loans</div>
        {col(950, "Secured", [[ICON.home, "Home loan"], [ICON.car, "Car loan"], [ICON.gift, "Gold loan"]], OK, a(7))}
        {col(1390, "Unsecured", [[ICON.cash, "Personal loan"], [ICON.idcard, "Credit card"]], K.clay, a(8))}
        <div style={{ position: "absolute", left: 950, top: 680, ...pop(f, a(10)) }}><Tag tone="ok" style={{ fontSize: 30 }}>A healthy mix of both helps your score</Tag></div>
        <Banner f={f} a={a(11)} y={820}>Don't take a loan just to raise your score</Banner>
      </div>
    </BoardShell>
  );
};

// 9. Enquiries
export const B09: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const sc = 762 - 18 * p01(f, a(4), 30);
  return (
    <BoardShell f={f} dur={dur} n={9} chapter="Factor 4: Credit enquiries">
      <Title f={f} kicker="FACTOR 4" text="Credit enquiries: hard vs soft" />
      <Box x={110} y={250} w={900} style={{ padding: "28px 34px", border: `2px solid ${BAD}`, ...rise(f, a(1)) }}>
        <div style={{ fontSize: 34, fontWeight: 900, color: BAD }}>HARD ENQUIRY</div>
        <div style={{ fontSize: 26, color: K.sub }}>You apply → the bank checks your report → recorded</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
          {["Bank A · Personal loan", "Bank B · Credit card", "App C · Loan", "Bank D · Card", "Bank E · Loan"].map((t, i) => (
            <div key={t} style={pop(f, a(3) + i * 7)}><Tag tone="bad" style={{ fontSize: 24 }}>{t}</Tag></div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 20, ...rise(f, a(4)) }}>
          <div style={{ fontSize: 28, color: K.sub }}>Score</div><div style={{ fontSize: 64, fontWeight: 900, color: BAD }}>{Math.round(sc)}</div><div style={{ fontSize: 30, color: BAD, fontWeight: 800 }}>▼ a few points</div>
        </div>
      </Box>
      <div style={{ position: "absolute", left: 110, top: 760, display: "flex", gap: 16 }}>
        <div style={pop(f, a(5))}><Tag tone="bad" style={{ fontSize: 30 }}>✕ Don't apply at 5–6 places at once</Tag></div>
        <div style={pop(f, a(6))}><Tag tone="ok" style={{ fontSize: 30 }}>✓ Compare first, apply once</Tag></div>
      </div>
      <Box x={1080} y={250} w={730} style={{ padding: "28px 34px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(7)) }}>
        <div style={{ fontSize: 34, fontWeight: 900, color: OK }}>SOFT ENQUIRY</div>
        <div style={{ fontSize: 30, marginTop: 10 }}>You check your own score</div>
        <div style={{ fontSize: 56, fontWeight: 900, color: OK, marginTop: 20, ...pop(f, a(8)) }}>No effect ✓</div>
        <div style={{ fontSize: 26, color: K.sub, marginTop: 6, ...pop(f, a(8) + 20) }}>Check as often as you like</div>
      </Box>
    </BoardShell>
  );
};
