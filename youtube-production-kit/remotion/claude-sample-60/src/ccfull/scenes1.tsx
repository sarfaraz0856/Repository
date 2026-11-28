// Scenes 1-7: intro, what a card is, a swipe, how banks earn, billing cycle, total vs minimum, late payment.
import React from "react";
import { useCurrentFrame } from "remotion";
import { BoardShell } from "../dub/boards";
import {
  Arrow, BAD, BAD_BG, Banner, Box, CardArt, Coin, DebitArt, Dot, Gauge, ICON, Icon, K, Meter, OK, OK_BG, Phone, Row, Rs, SERIF, SceneProps, Tag, Title, Toggle,
  at, p01, pop, rise, win,
} from "./kit";

/** 1 — intro: risk or reward, what's in the video. */
export const C01: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const agenda = f >= a(5) - 6;
  return (
    <BoardShell f={f} dur={dur} n={1} chapter="Intro">
      <div style={{ position: "absolute", left: 0, right: 0, top: 96, textAlign: "center", ...rise(f, 2) }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 4, color: K.clay }}>POORI JAANKARI, AASAAN BHASHA MEIN</div>
        <div style={{ fontFamily: SERIF, fontSize: 86, marginTop: 6, letterSpacing: -1 }}>Credit Card Kaise Kaam Karta Hai?</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", ...pop(f, 8, 18), opacity: p01(f, 8, 14) * (agenda ? 1 - p01(f, a(5) - 6, 12) : 1) }}>
        <CardArt w={500} tilt={(1 - p01(f, 8, 40)) * -30} />
      </div>
      {!agenda || f < a(5) + 6 ? (
        <div style={{ opacity: 1 - p01(f, a(5) - 6, 10) }}>
          <Box x={150} y={360} w={460} h={250} style={{ padding: 34, border: `2.5px solid ${BAD}`, ...rise(f, a(2)) }}>
            <Icon d={ICON.alert} size={58} color={BAD} />
            <div style={{ fontSize: 40, fontWeight: 800, marginTop: 14 }}>Karze mein phans gaye</div>
            <div style={{ fontSize: 26, color: K.sub, marginTop: 6 }}>Kuch logon ke saath</div>
          </Box>
          <Box x={1310} y={360} w={460} h={250} style={{ padding: 34, border: `2.5px solid ${OK}`, ...rise(f, a(3)) }}>
            <Icon d={ICON.gift} size={58} color={OK} />
            <div style={{ fontSize: 40, fontWeight: 800, marginTop: 14 }}>Cashback & rewards</div>
            <div style={{ fontSize: 26, color: K.sub, marginTop: 6 }}>Har mahine, kuch logon ko</div>
          </Box>
          <Banner f={f} a={a(4)} y={760}>Fark card mein nahi, samajh mein hota hai</Banner>
        </div>
      ) : null}
      {agenda ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          {["Card kaam kaise karta hai", "Bill kaise banta hai", "Interest kab lagta hai", "Kin galtiyon se bachna hai"].map((t, i) => (
            <Row key={t} f={f} a={a(5) + i * 14} n={i + 1} title={t} w={760} />
          ))}
          <div style={{ marginTop: 14, ...pop(f, a(6)) }}><Tag tone="clay" style={{ fontSize: 30, padding: "14px 28px" }}>Aakhir mein: paise bachane wali tips</Tag></div>
        </div>
      ) : null}
    </BoardShell>
  );
};

/** 2 — what a credit card is: debit vs credit, then the limit. */
export const C02: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const limitView = f >= a(4) - 8;
  const used = 0.4 * p01(f, a(7) + 10, 24) - 0.4 * p01(f, a(8) + 10, 24);
  return (
    <BoardShell f={f} dur={dur} n={2} chapter="Credit card kya hai?">
      <Title f={f} kicker="BASICS" text="Credit card hota kya hai?" />
      <div style={{ position: "absolute", left: 130, top: 300, ...pop(f, a(1)) }}>
        <CardArt w={520} />
        <div style={{ marginTop: 34, textAlign: "center", ...rise(f, a(1) + 12) }}><Tag tone="clay" style={{ fontSize: 32, padding: "14px 30px" }}>Bank ka diya hua udhaar</Tag></div>
      </div>
      {!limitView || f < a(4) + 8 ? (
        <div style={{ opacity: 1 - p01(f, a(4) - 8, 10) }}>
          <Box x={820} y={290} w={960} h={230} style={{ padding: "30px 40px", display: "flex", alignItems: "center", gap: 40, ...rise(f, a(2)) }}>
            <DebitArt w={250} />
            <div>
              <div style={{ fontSize: 40, fontWeight: 800 }}>Debit card</div>
              <div style={{ fontSize: 30, color: K.sub, marginTop: 8 }}>Paisa <b style={{ color: K.text }}>aapke account</b> se katta hai</div>
            </div>
          </Box>
          <Box x={820} y={560} w={960} h={230} style={{ padding: "30px 40px", display: "flex", alignItems: "center", gap: 40, border: `2.5px solid ${K.clay}`, ...rise(f, a(3)) }}>
            <CardArt w={250} />
            <div>
              <div style={{ fontSize: 40, fontWeight: 800 }}>Credit card</div>
              <div style={{ fontSize: 30, color: K.sub, marginTop: 8 }}>Paisa <b style={{ color: K.clayDark }}>bank ka</b>, baad mein lautana hai</div>
            </div>
          </Box>
        </div>
      ) : null}
      {limitView ? (
        <Box x={820} y={290} w={960} h={520} style={{ padding: "40px 50px", ...rise(f, a(4)) }}>
          <div style={{ fontSize: 30, color: K.sub, fontWeight: 600 }}>Credit limit</div>
          <div style={{ fontSize: 96, fontWeight: 900, marginTop: 4, opacity: p01(f, a(5), 12) }}>{Rs(50000)}</div>
          <div style={{ marginTop: 26, opacity: p01(f, a(5) + 8, 12) }}><Meter w={860} h={44} used={used} /></div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18, fontSize: 30, opacity: p01(f, a(7), 12) }}>
            <span>Kharch: <b style={{ color: K.clayDark }}>{Rs(20000 * (used / 0.4 || 0))}</b></span>
            <span>Bachi limit: <b style={{ color: OK }}>{Rs(50000 - 20000 * (used / 0.4 || 0))}</b></span>
          </div>
          <div style={{ marginTop: 34, display: "flex", gap: 16 }}>
            <div style={{ ...rise(f, a(6)), opacity: win(f, a(6), a(7)) }}><Tag>Account mein paise hon ya na hon</Tag></div>
          </div>
          <div style={{ position: "absolute", left: 50, bottom: 40, ...pop(f, a(8) + 6), opacity: win(f, a(8) + 6, a(9)) }}><Tag tone="ok">✓ Bill chukaya, limit phir se poori</Tag></div>
          <div style={{ position: "absolute", left: 50, bottom: 40, display: "flex", gap: 14 }}>
            {["Income", "Credit history", "Bank ke niyam"].map((t, i) => <div key={t} style={rise(f, a(9) + 10 + i * 8)}><Tag tone="plain">{t}</Tag></div>)}
          </div>
        </Box>
      ) : null}
    </BoardShell>
  );
};

/** 3 — a card payment, step by step. */
const NODES = [
  { x: 110, icon: ICON.user, t: "Aap", s: "Card swipe / tap" },
  { x: 560, icon: ICON.pos, t: "Dukaan ki machine", s: "Payment request" },
  { x: 1010, icon: ICON.globe, t: "Card network", s: "Visa · Mastercard · RuPay" },
  { x: 1460, icon: ICON.bank, t: "Aapka bank", s: "Card issue karne wala" },
];
export const C03: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const pay = p01(f, a(6) + 8, 40);
  return (
    <BoardShell f={f} dur={dur} n={3} chapter="Swipe karne par kya hota hai?">
      <Title f={f} kicker="PEECHE KA PROCESS" text="Card se payment kaise hoti hai?" />
      {NODES.map((n, i) => (
        <Box key={n.t} x={n.x} y={260} w={350} h={260} style={{ display: "grid", placeItems: "center", textAlign: "center", ...pop(f, a(Math.min(i, 3)) + (i === 0 ? 0 : 4)) }}>
          <div>
            <Icon d={n.icon} size={84} />
            <div style={{ fontSize: 32, fontWeight: 800, marginTop: 8 }}>{n.t}</div>
            <div style={{ fontSize: 22, color: K.sub, marginTop: 4 }}>{n.s}</div>
          </div>
        </Box>
      ))}
      <div style={{ position: "absolute", left: 120, top: 210, ...pop(f, a(1) + 6) }}><Tag tone="clay">Saaman: {Rs(2000)}</Tag></div>
      <Arrow x={462} y={390} len={96} p={p01(f, a(1) + 10, 14)} dashed />
      <Arrow x={912} y={390} len={96} p={p01(f, a(2) + 6, 14)} dashed />
      <Arrow x={1362} y={390} len={96} p={p01(f, a(3) + 4, 14)} dashed />
      {/* checks under the bank */}
      <div style={{ position: "absolute", left: 1030, top: 548, display: "flex", flexDirection: "column", gap: 12 }}>
        {["Card sahi hai?", "Limit bachi hai?"].map((t, i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, fontWeight: 700, ...rise(f, a(4) + 6 + i * 14) }}><Dot ok size={40} />{t}</div>
        ))}
        <div style={{ marginTop: 6, ...pop(f, a(5) + 4) }}><Tag tone="ok" style={{ fontSize: 30 }}>✓ Approved · kuch hi second mein</Tag></div>
      </div>
      {/* money back to the shop */}
      {f >= a(6) ? (
        <>
          <div style={{ position: "absolute", left: 735, top: 757, width: 900 * pay, height: 6, background: OK, borderRadius: 3, transform: "translateX(0)", marginLeft: 900 * (1 - pay) }} />
          <div style={{ position: "absolute", left: 720, top: 743, width: 0, height: 0, borderTop: "14px solid transparent", borderBottom: "14px solid transparent", borderRight: `22px solid ${OK}`, opacity: pay > 0.9 ? 1 : 0 }} />
          <Coin x={1635 - 900 * pay} y={760} size={70} />
          <div style={{ position: "absolute", left: 560, top: 640, ...rise(f, a(6) + 10) }}><Tag tone="ok">Bank dukaandaar ko paise deta hai</Tag></div>
          <div style={{ position: "absolute", left: 735, top: 520, width: 6, height: 240 * p01(f, a(6), 10), background: OK }} />
          <div style={{ position: "absolute", left: 1632, top: 520, width: 6, height: 240 * p01(f, a(6), 10), background: OK }} />
        </>
      ) : null}
      <Box x={110} y={850} w={760} h={170} style={{ padding: "26px 36px", display: "flex", alignItems: "center", gap: 30, ...rise(f, a(7)) }}>
        <div>
          <div style={{ fontSize: 24, color: K.sub, fontWeight: 600 }}>Aapka bank account</div>
          <div style={{ fontSize: 50, fontWeight: 800 }}>{Rs(25000)}</div>
        </div>
        <Tag tone="bad">✕ Ek rupaya bhi nahi kata</Tag>
      </Box>
      <Box x={930} y={850} w={880} h={170} style={{ padding: "26px 36px", display: "flex", alignItems: "center", gap: 24, ...rise(f, a(8)) }}>
        <Icon d={ICON.doc} size={60} />
        <div>
          <div style={{ fontSize: 34, fontWeight: 800 }}>Card ke khaate mein {Rs(2000)}</div>
          <div style={{ fontSize: 26, color: K.sub }}>Ye baad mein bill mein aayega</div>
        </div>
      </Box>
    </BoardShell>
  );
};

/** 4 — how the bank earns. */
export const C04: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const cards = [
    { k: 1, icon: ICON.shop, t: "Dukaandaar se", big: "1–3%", s: "har card payment par fee", sk: 2 },
    { k: 3, icon: ICON.chart, t: "Interest se", big: "3–4%", s: "har mahina, jab poora bill nahi bharte", sk: 3 },
    { k: 4, icon: ICON.cash, t: "Fees se", big: "₹₹₹", s: "Annual · Late payment · Cash withdrawal", sk: 4 },
  ];
  return (
    <BoardShell f={f} dur={dur} n={4} chapter="Bank kaise kamata hai?">
      <Title f={f} kicker="SAWAAL" text="Free udhaar? Bank ki kamai kahan se?" />
      {cards.map((c, i) => (
        <Box key={c.t} x={110 + i * 580} y={270} w={540} h={440} style={{ padding: "40px 40px", ...rise(f, a(c.k)) }}>
          <div style={{ width: 90, height: 90, borderRadius: 24, background: "#FBEDE6", display: "grid", placeItems: "center" }}><Icon d={c.icon} size={54} /></div>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700, marginTop: 26 }}>KAMAI #{i + 1}</div>
          <div style={{ fontSize: 44, fontWeight: 800, marginTop: 4 }}>{c.t}</div>
          <div style={{ fontSize: 72, fontWeight: 900, color: K.clayDark, marginTop: 14, opacity: p01(f, a(c.sk) + 10, 12) }}>{c.big}</div>
          <div style={{ fontSize: 27, color: K.sub, marginTop: 6, opacity: p01(f, a(c.sk) + 14, 12) }}>{c.s}</div>
        </Box>
      ))}
      <div style={{ opacity: win(f, a(5), a(6) + 4) }}><Banner f={f} a={a(5)} tone="ok" y={780}>✓ Poora bill, time par = lagbhag free udhaar</Banner></div>
      <Banner f={f} a={a(6)} tone="bad" y={780}>Bill taalne wale = bank ki sabse badi kamai</Banner>
    </BoardShell>
  );
};

/** 5 — billing cycle, statement date, due date, interest-free period. */
const X0 = 150, X1 = 1770, D = (day: number) => X0 + ((day - 1) / 49) * (X1 - X0);   // day 1..50 (1st of month 1 .. 20th of month 2)
export const C05: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const cyc = p01(f, a(1) + 6, 30), Y = 560;
  const buys = [4, 9, 13, 18, 22, 27];
  const arcA = p01(f, a(9) + 6, 30), arcB = p01(f, a(11) + 4, 24);
  return (
    <BoardShell f={f} dur={dur} n={5} chapter="Billing cycle aur due date">
      <Title f={f} kicker="SABSE ZAROORI" text="Billing cycle · Statement date · Due date" />
      {/* axis */}
      <div style={{ position: "absolute", left: X0, top: Y, width: (X1 - X0) * p01(f, a(0) + 10, 30), height: 6, background: K.border, borderRadius: 3 }} />
      {/* billing cycle band */}
      <div style={{ position: "absolute", left: D(1), top: Y - 40, width: (D(30) - D(1)) * cyc, height: 86, background: "rgba(217,119,87,0.16)", border: `2px solid ${K.clay}`, borderRadius: 16, opacity: p01(f, a(1), 8) }} />
      <div style={{ position: "absolute", left: D(9), top: Y + 56, ...rise(f, a(2)) }}><Tag tone="clay">Billing cycle: 1 se 30 tarikh</Tag></div>
      {[1, 30].map((d) => (
        <div key={d} style={{ position: "absolute", left: D(d) - 40, top: Y + 64, width: 80, textAlign: "center", fontSize: 24, color: K.sub, fontWeight: 700, opacity: p01(f, a(2) + 6, 10) }}>{d}</div>
      ))}
      {buys.map((d, i) => <Coin key={d} x={D(d)} y={Y + 3} size={44} label="₹" />).map((c, i) => <div key={i} style={{ opacity: p01(f, a(3) + i * 7, 8) }}>{c}</div>)}
      {/* statement */}
      <div style={{ position: "absolute", left: D(31) - 30, top: Y - 130, width: 4, height: 190, background: K.dark, opacity: p01(f, a(4), 10) }} />
      <Box x={D(31) - 170} y={Y + 110} w={330} style={{ padding: "22px 26px", ...rise(f, a(4)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}><Icon d={ICON.doc} size={42} /><div style={{ fontSize: 30, fontWeight: 800 }}>Statement</div></div>
        <div style={{ fontSize: 22, color: K.sub, marginTop: 4 }}>Bill banta hai (1 tarikh)</div>
        {["Kahan kharch kiya", "Total kitna dena hai", "Kab tak dena hai"].map((t, i) => (
          <div key={t} style={{ fontSize: 22, marginTop: 8, display: "flex", gap: 8, ...rise(f, a(5) + 8 + i * 10, 10, 10) }}><span style={{ color: OK }}>✓</span>{t}</div>
        ))}
      </Box>
      {/* 15-20 days to pay */}
      <div style={{ position: "absolute", left: D(31), top: Y - 70, width: (D(50) - D(31)) * p01(f, a(6) + 6, 20), borderTop: `4px dashed ${K.sub}` }} />
      <div style={{ position: "absolute", left: D(37), top: Y + 24, ...rise(f, a(6) + 10) }}><Tag>15–20 din payment ke liye</Tag></div>
      {/* due date */}
      <div style={{ position: "absolute", left: D(50) - 2, top: Y - 150, width: 6, height: 210, background: BAD, opacity: p01(f, a(7), 10) }} />
      <div style={{ position: "absolute", left: D(50) - 150, top: Y + 110, width: 300, textAlign: "center", ...pop(f, a(7) + 4) }}>
        <Tag tone="bad" style={{ fontSize: 30 }}>Due date: 20 tarikh</Tag>
      </div>
      <div style={{ position: "absolute", left: D(50) - 150, top: Y + 180, width: 300, textAlign: "center", fontSize: 22, color: K.sub, opacity: p01(f, a(8), 10) }}>Agle mahine ki</div>
      {/* arcs: day 1 -> due (~50 days), day 30 -> due (20 days) */}
      <svg style={{ position: "absolute", left: 0, top: 0 }} width={1920} height={1080}>
        <path d={`M ${D(1)} ${Y - 50} Q ${(D(1) + D(50)) / 2} ${Y - 330} ${D(50)} ${Y - 50}`} stroke={OK} strokeWidth={6} fill="none" strokeDasharray="2200" strokeDashoffset={2200 * (1 - arcA)} />
        <path d={`M ${D(30)} ${Y - 50} Q ${(D(30) + D(50)) / 2} ${Y - 190} ${D(50)} ${Y - 50}`} stroke={K.clay} strokeWidth={6} fill="none" strokeDasharray="900" strokeDashoffset={900 * (1 - arcB)} />
      </svg>
      <div style={{ position: "absolute", left: 640, top: Y - 290, ...pop(f, a(10)) }}><Tag tone="ok" style={{ fontSize: 30 }}>~50 din, bina interest</Tag></div>
      <div style={{ position: "absolute", left: D(35), top: Y - 225, ...pop(f, a(11) + 16) }}><Tag tone="clay">sirf 20 din</Tag></div>
      <Banner f={f} a={a(12)} tone="dark" y={955}>Interest-free period: 18 se 50 din</Banner>
      <div style={{ opacity: p01(f, a(13), 10) }}>
        <Box x={1180} y={180} w={640} style={{ padding: "20px 28px", display: "flex", alignItems: "center", gap: 18, ...rise(f, a(13)) }}>
          <Icon d={ICON.cal} size={48} />
          <div style={{ fontSize: 26, fontWeight: 700 }}>Tip: billing date ko salary ki tarikh ke hisaab se set karein</div>
        </Box>
      </div>
    </BoardShell>
  );
};

/** 6 — total amount due vs minimum amount due. */
export const C06: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const hl = f >= a(3) ? "min" : f >= a(2) ? "total" : undefined;
  const intr = 19000 * 0.035 * p01(f, a(9) + 20, 30);
  return (
    <BoardShell f={f} dur={dur} n={6} chapter="Total due vs Minimum due">
      <Title f={f} kicker="SABSE BADI GALTI" text="Total Amount Due vs Minimum Amount Due" />
      <Box x={110} y={250} w={620} style={{ padding: "34px 40px", ...rise(f, a(1)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}><Icon d={ICON.doc} size={50} /><div style={{ fontSize: 38, fontWeight: 800 }}>Is mahine ka bill</div></div>
        <div style={{ height: 1.5, background: K.border, margin: "22px 0 10px" }} />
        {([["Total Amount Due", 20000, "total", 2], ["Minimum Amount Due", 1000, "min", 3]] as const).map(([n, v, k, kk]) => (
          <div key={n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 34, fontWeight: 800, padding: "14px 16px", margin: "6px -16px", borderRadius: 14,
            background: hl === k ? (k === "total" ? OK_BG : BAD_BG) : "transparent", color: hl === k ? (k === "total" ? OK : BAD) : K.text, ...rise(f, a(1) + 10 + (k === "min" ? 10 : 0), 14, 10) }}>
            <span>{n}</span><span>{Rs(v)}</span>
          </div>
        ))}
        <div style={{ marginTop: 16, fontSize: 25, color: K.sub, opacity: p01(f, a(2) + 8, 10) }}>Total = poora bill, jitna aapne kharch kiya</div>
        <div style={{ marginTop: 8, fontSize: 25, color: K.sub, opacity: p01(f, a(3) + 8, 10) }}>Minimum = kam se kam itna, taaki default na ho</div>
        <div style={{ marginTop: 18, ...pop(f, a(4) + 4) }}><Tag tone="bad">Minimum ≈ total ka 5%</Tag></div>
      </Box>
      {/* stage A: the tempting thought */}
      <div style={{ opacity: win(f, a(6) - 4, a(8)) }}>
        <Box x={820} y={280} w={960} style={{ padding: "36px 44px", borderRadius: 40, ...pop(f, a(6)) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>Bahut log sochte hain…</div>
          <div style={{ fontFamily: SERIF, fontSize: 52, marginTop: 10 }}>"Chalo {Rs(1000)} bhar dete hain, baaki agle mahine dekh lenge"</div>
        </Box>
        <div style={{ position: "absolute", left: 820, top: 640, ...pop(f, a(7)) }}><Tag tone="bad" style={{ fontSize: 40, padding: "18px 36px" }}>⚠ Yahin asli khel hota hai</Tag></div>
      </div>
      {/* stage B: interest on the rest */}
      <div style={{ opacity: win(f, a(8) - 4, a(11)) }}>
        <Box x={820} y={250} w={960} style={{ padding: "34px 44px", border: `2.5px solid ${BAD}`, ...rise(f, a(8)) }}>
          <div style={{ fontSize: 30, color: K.sub, fontWeight: 600 }}>Bacha hua amount</div>
          <div style={{ fontSize: 80, fontWeight: 900 }}>{Rs(19000)} <span style={{ fontSize: 34, color: BAD }}>par interest shuru</span></div>
          <div style={{ display: "flex", gap: 16, marginTop: 18, opacity: p01(f, a(9), 12) }}>
            <Tag tone="bad" style={{ fontSize: 30 }}>3–4% har mahina</Tag><Tag tone="bad" style={{ fontSize: 30 }}>≈ 36–45% saal ka</Tag>
          </div>
          <div style={{ fontSize: 30, marginTop: 20, opacity: p01(f, a(9) + 20, 12) }}>Example: 3.5% = lagbhag <b style={{ color: BAD }}>{Rs(intr)}</b> har mahina</div>
        </Box>
        <Box x={820} y={640} w={960} h={190} style={{ padding: "26px 44px", ...rise(f, a(10)) }}>
          {([["Credit card interest", 1, BAD], ["Personal loan", 0.4, K.faint]] as const).map(([t, v, c], i) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: i ? 18 : 0 }}>
              <div style={{ width: 300, fontSize: 26, fontWeight: 700 }}>{t}</div>
              <div style={{ height: 40, borderRadius: 10, background: c, width: 560 * v * p01(f, a(10) + 8 + i * 8, 20) }} />
            </div>
          ))}
        </Box>
      </div>
      {/* stage C: more catches */}
      <div style={{ position: "absolute", left: 820, top: 270, display: "flex", flexDirection: "column", gap: 18, opacity: win(f, a(11) - 4, a(14)) }}>
        <Row f={f} a={a(11)} icon={ICON.cal} tone="bad" title="Interest kharidari ke din se" sub="Due date se nahi" w={960} />
        <Row f={f} a={a(12)} icon={ICON.bag} tone="bad" title="Nayi kharidari par bhi free period nahi" sub="Jab tak purana bill poora na chuke" w={960} />
        <Row f={f} a={a(13)} icon={ICON.alert} tone="bad" title="Interest par +18% GST" w={960} />
      </div>
      {/* stage D: the rule */}
      <div style={{ position: "absolute", left: 820, top: 300, display: "flex", flexDirection: "column", gap: 20, opacity: p01(f, a(14) - 4, 10) }}>
        <Row f={f} a={a(14)} icon={ICON.check} tone="ok" title="Hamesha Total Amount Due bharein" w={960} />
        <Row f={f} a={a(15)} icon={ICON.alert} tone="bad" title="Minimum due = sirf emergency" sub="Aadat nahi banani" w={960} />
      </div>
    </BoardShell>
  );
};

/** 7 — missing the due date. */
export const C07: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const score = 780 - 130 * p01(f, a(3) + 10, 40);
  const auto = f >= a(7) + 20;
  return (
    <BoardShell f={f} dur={dur} n={7} chapter="Late payment ka nuksaan">
      <Title f={f} kicker="DUE DATE MISS HO GAYI?" text="Late payment ka nuksaan" />
      {/* stage A: fees */}
      <div style={{ opacity: win(f, 0, a(3)) }}>
        <Box x={130} y={270} w={520} h={470} style={{ padding: 40, textAlign: "center", ...pop(f, a(0) + 10) }}>
          <Icon d={ICON.cal} size={110} />
          <div style={{ fontSize: 40, fontWeight: 800, marginTop: 10 }}>Due date: 20</div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 26, ...pop(f, a(0) + 30) }}><Dot ok={false} size={90} /></div>
          <div style={{ fontSize: 28, color: BAD, fontWeight: 700, marginTop: 14, opacity: p01(f, a(0) + 40, 10) }}>Minimum bhi nahi bhara</div>
        </Box>
        <div style={{ position: "absolute", left: 740, top: 290, display: "flex", flexDirection: "column", gap: 22 }}>
          <Row f={f} a={a(1)} icon={ICON.cash} tone="bad" title="Late payment fee" sub="Bill ke hisaab se kuch sau se ₹1,000+ tak" w={1050} />
          <Row f={f} a={a(2)} icon={ICON.alert} tone="bad" title="Upar se GST + interest chalta rahega" w={1050} />
        </div>
      </div>
      {/* stage B: credit score */}
      <div style={{ opacity: win(f, a(3) - 4, a(6)) }}>
        <Box x={130} y={270} w={640} h={460} style={{ padding: "34px 40px", textAlign: "center", ...rise(f, a(3)) }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: K.sub }}>Credit score</div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}><Gauge size={460} value={score} /></div>
          <div style={{ fontSize: 64, fontWeight: 900, color: score < 700 ? BAD : K.text }}>{Math.round(score)}</div>
        </Box>
        <div style={{ position: "absolute", left: 860, top: 300, display: "flex", flexDirection: "column", gap: 22 }}>
          <Row f={f} a={a(4)} icon={ICON.clock} tone="bad" title="30+ din late = credit bureau ko report" w={930} />
          <Row f={f} a={a(5)} icon={ICON.doc} tone="bad" title="Ye record kai saal tak dikh sakta hai" w={930} />
        </div>
      </div>
      {/* stage C: auto pay */}
      <div style={{ opacity: p01(f, a(6) - 4, 10) }}>
        <Phone x={260} y={190} w={430} h={800} style={rise(f, a(6))}>
          <div style={{ padding: "60px 30px" }}>
            <div style={{ fontSize: 30, fontWeight: 800 }}>Bank app</div>
            <div style={{ fontSize: 22, color: K.sub, marginTop: 4 }}>Credit card · Auto pay</div>
            <div style={{ marginTop: 40, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 20, padding: 24, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontSize: 28, fontWeight: 700 }}>Auto pay</div><Toggle on={auto} />
            </div>
            <div style={{ marginTop: 18, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 20, padding: 24, opacity: p01(f, a(7) + 30, 10) }}>
              <div style={{ fontSize: 22, color: K.sub }}>Kitna kaatna hai</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: OK, marginTop: 6 }}>● Total amount due</div>
              <div style={{ fontSize: 24, color: K.faint, marginTop: 6 }}>○ Minimum amount due</div>
            </div>
          </div>
        </Phone>
        <div style={{ position: "absolute", left: 820, top: 330, display: "flex", flexDirection: "column", gap: 22 }}>
          <Row f={f} a={a(6) + 10} icon={ICON.check} tone="ok" title="Sabse aasaan bachav: Auto pay" w={960} />
          <Row f={f} a={a(7) + 10} icon={ICON.cal} tone="ok" title="Due date par poora bill apne aap" sub="Bank app mein auto debit set karein" w={960} />
        </div>
      </div>
    </BoardShell>
  );
};
