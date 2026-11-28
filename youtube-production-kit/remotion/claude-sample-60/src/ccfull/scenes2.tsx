// Scenes 8-14: cash withdrawal, credit score, benefits, choosing a card, safety, tips, recap.
import React from "react";
import { useCurrentFrame } from "remotion";
import { BoardShell } from "../dub/boards";
import {
  BAD, Banner, Box, CardArt, Dot, Gauge, ICON, Icon, K, Meter, OK, Phone, Row, Rs, SERIF, SceneProps, Tag, Title, Toggle,
  at, p01, pop, rise, win,
} from "./kit";

/** 8 — cash from an ATM on a credit card. */
export const C08: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const cash = p01(f, a(0) + 30, 20);
  return (
    <BoardShell f={f} dur={dur} n={8} chapter="Cash withdrawal">
      <Title f={f} kicker="ANJAANE MEIN HONE WALI GALTI" text="Credit card se ATM cash" />
      <Box x={170} y={250} w={520} h={600} style={{ padding: 0, overflow: "hidden", ...pop(f, a(0) + 6) }}>
        <div style={{ background: K.dark, color: "#fff", padding: "22px 30px", fontSize: 30, fontWeight: 800 }}>ATM</div>
        <div style={{ margin: 30, height: 200, borderRadius: 16, background: "#1F3B57", color: "#fff", display: "grid", placeItems: "center", fontSize: 44, fontWeight: 800 }}>{Rs(10000)}</div>
        <div style={{ margin: "0 30px", height: 18, borderRadius: 9, background: "#D8D3C7" }} />
        <div style={{ position: "relative", height: 200 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: 150 + i * 16, top: -10 + 120 * cash, width: 190, height: 90, borderRadius: 10, background: "#8CC08A", border: "3px solid #5E9A5C", transform: `rotate(${(i - 1) * 6}deg)`, opacity: cash }} />
          ))}
        </div>
      </Box>
      <div style={{ position: "absolute", left: 560, top: 270, ...pop(f, a(0) + 14) }}><CardArt w={230} tilt={-14} /></div>
      <div style={{ position: "absolute", left: 820, top: 300, display: "flex", flexDirection: "column", gap: 24 }}>
        <Row f={f} a={a(1)} icon={ICON.alert} tone="bad" title="Paise lene ka sabse mehenga tareeka" w={960} />
        <Row f={f} a={a(2)} icon={ICON.cash} tone="bad" title="2.5% se 3.5% fee turant" sub="Nikalte hi lag jaati hai" w={960} />
        <Row f={f} a={a(3)} icon={ICON.clock} tone="bad" title="Interest pehle din se" sub="Koi interest-free period nahi" w={960} />
      </div>
      <Banner f={f} a={a(4)} tone="bad" y={880}>Badi emergency na ho, to cash nikalne se bachiye</Banner>
    </BoardShell>
  );
};

/** 9 — credit score / CIBIL and utilization. */
export const C09: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const val = 300 + 480 * p01(f, a(1) + 6, 40);
  const use = 0.3 * p01(f, a(8) + 10, 24);
  return (
    <BoardShell f={f} dur={dur} n={9} chapter="Credit score (CIBIL)">
      <Title f={f} kicker="CIBIL SCORE" text="Credit score kya hai, kaise badhta hai?" />
      <Box x={110} y={250} w={640} h={560} style={{ padding: "30px 40px", textAlign: "center", ...rise(f, a(0) + 6) }}>
        <div style={{ display: "flex", justifyContent: "center" }}><Gauge size={520} value={val} /></div>
        <div style={{ fontSize: 76, fontWeight: 900, marginTop: -6 }}>{Math.round(val)}</div>
        <div style={{ fontSize: 26, color: K.sub, opacity: p01(f, a(1) + 20, 10) }}>300 se 900 ke beech</div>
        <div style={{ marginTop: 16, ...pop(f, a(2)) }}><Tag tone="ok" style={{ fontSize: 30 }}>750+ = achha score</Tag></div>
      </Box>
      {/* stage A: why it matters */}
      <div style={{ opacity: win(f, a(3) - 4, a(5)) }}>
        <div style={{ position: "absolute", left: 830, top: 270, display: "flex", gap: 22 }}>
          {[[ICON.home, "Home loan"], [ICON.car, "Car loan"], [ICON.bag, "Naya card"]].map(([d, t], i) => (
            <Box key={t} x={0} y={0} w={300} h={220} style={{ position: "relative", display: "grid", placeItems: "center", textAlign: "center", ...pop(f, a(3) + i * 10) }}>
              <div><Icon d={d} size={70} /><div style={{ fontSize: 30, fontWeight: 800, marginTop: 8 }}>{t}</div></div>
            </Box>
          ))}
        </div>
        <div style={{ position: "absolute", left: 830, top: 540, fontSize: 30, color: K.sub, ...rise(f, a(3) + 30) }}>Bank sabse pehle yahi score dekhta hai</div>
        <div style={{ position: "absolute", left: 830, top: 610, display: "flex", gap: 16 }}>
          <div style={pop(f, a(4))}><Tag tone="ok" style={{ fontSize: 30 }}>✓ Loan jaldi</Tag></div>
          <div style={pop(f, a(4) + 12)}><Tag tone="ok" style={{ fontSize: 30 }}>✓ Kai baar kam interest</Tag></div>
        </div>
      </div>
      {/* stage B: what moves it */}
      <div style={{ position: "absolute", left: 830, top: 250, opacity: p01(f, a(5) - 4, 10) }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <Row f={f} a={a(5)} n={1} tone="ok" title="Payment history" sub="Sabse bada role: bill time par bhara ya nahi" w={980} />
          <Row f={f} a={a(6)} n={2} tone="ok" title="Credit utilization" sub="Limit ka kitna hissa use karte hain" w={980} />
        </div>
        <Box x={0} y={330} w={980} h={210} style={{ padding: "26px 36px", ...rise(f, a(7)) }}>
          <div style={{ fontSize: 30, fontWeight: 800 }}>Limit ka 30% se kam use karein</div>
          <div style={{ marginTop: 18 }}><Meter w={900} h={40} used={use} color={OK} mark={0.3} /></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, marginTop: 14, opacity: p01(f, a(8), 10) }}>
            <span>Limit: <b>{Rs(100000)}</b></span><span>Kharch: <b style={{ color: OK }}>{Rs(100000 * use)}</b> tak</span>
          </div>
        </Box>
        <div style={{ position: "absolute", left: 0, top: 570 }}><Row f={f} a={a(9)} icon={ICON.alert} tone="bad" title="Baar baar card/loan apply = score par asar" w={980} /></div>
      </div>
    </BoardShell>
  );
};

/** 10 — benefits, when used right. */
const BEN = [
  { k: 1, sk: 2, icon: ICON.gift, t: "Rewards & cashback", s: "Kuch cards par 5% tak" },
  { k: 3, sk: 3, icon: ICON.cal, t: "50 din tak free", s: "Paisa aapke account mein" },
  { k: 4, sk: 5, icon: ICON.emi, t: "No cost EMI", s: "Processing fee + GST check karein" },
  { k: 6, sk: 6, icon: ICON.shield, t: "Fraud se safety", s: "Paisa bank ka phansta hai" },
  { k: 7, sk: 7, icon: ICON.plane, t: "Lounge & insurance", s: "Kuch cards ke saath" },
  { k: 8, sk: 8, icon: ICON.chart, t: "Credit score banta hai", s: "Aage loan mein kaam aata hai" },
];
export const C10: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={10} chapter="Credit card ke fayde">
      <Title f={f} kicker="SAHI TAREEKE SE CHALAYEIN TO" text="Credit card ke 6 fayde" />
      {BEN.map((b, i) => (
        <Box key={b.t} x={110 + (i % 3) * 580} y={260 + Math.floor(i / 3) * 330} w={540} h={290} style={{ padding: "32px 36px", ...rise(f, a(b.k)) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 84, height: 84, borderRadius: 22, background: "#E6F4EA", display: "grid", placeItems: "center" }}><Icon d={b.icon} size={50} color={OK} /></div>
            <div style={{ fontSize: 28, fontWeight: 800, color: K.faint }}>0{i + 1}</div>
          </div>
          <div style={{ fontSize: 38, fontWeight: 800, marginTop: 20 }}>{b.t}</div>
          <div style={{ fontSize: 26, color: i === 2 ? BAD : K.sub, marginTop: 8, fontWeight: i === 2 ? 700 : 400, opacity: p01(f, a(b.sk) + 10, 10) }}>{b.s}</div>
        </Box>
      ))}
    </BoardShell>
  );
};

/** 11 — choosing the right card. */
export const C11: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const fd = p01(f, a(6) + 6, 24);
  return (
    <BoardShell f={f} dur={dur} n={11} chapter="Sahi card kaise chunein">
      <Title f={f} kicker="APNE LIYE" text="Kaun sa card lein?" />
      <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 18 }}>
        <Row f={f} a={a(1)} n={1} title="Pehle apna kharch dekhein" sub="Paisa sabse zyada kahan jaata hai" w={760} />
        <Row f={f} a={a(3)} n={2} title="Annual fee check karein" sub="Tay kharch par fee maaf hoti hai?" w={760} />
        <Row f={f} a={a(4)} n={3} title="Shuruaat: lifetime free card" w={760} />
        <Row f={f} a={a(5)} n={4} title="Pehla card? Secured card (FD par)" w={760} />
        <Row f={f} a={a(7)} n={5} title="Documents" sub="PAN · Aadhaar · Income proof" w={760} />
      </div>
      {/* right: visual per step */}
      <div style={{ opacity: win(f, a(1), a(3)) }}>
        {[[ICON.bag, "Online shopping", "Shopping card"], [ICON.plane, "Travel", "Travel card"], [ICON.fuel, "Fuel", "Fuel card"]].map(([d, t, c], i) => (
          <Box key={t} x={960} y={260 + i * 200} w={850} h={170} style={{ padding: "0 36px", display: "flex", alignItems: "center", gap: 26, ...rise(f, a(2) + i * 10) }}>
            <Icon d={d} size={64} /><div style={{ fontSize: 34, fontWeight: 800, width: 330 }}>{t}</div>
            <div style={{ fontSize: 30, color: K.sub }}>→</div><Tag tone="clay">{c}</Tag>
          </Box>
        ))}
      </div>
      <div style={{ opacity: win(f, a(3), a(5)) }}>
        <Box x={960} y={280} w={850} style={{ padding: "36px 44px", ...rise(f, a(3)) }}>
          <div style={{ fontSize: 30, color: K.sub, fontWeight: 600 }}>Annual fee</div>
          <div style={{ fontSize: 64, fontWeight: 900 }}>{Rs(500)} <span style={{ fontSize: 30, color: K.sub }}>/ saal (example)</span></div>
          <div style={{ marginTop: 14, ...pop(f, a(3) + 30) }}><Tag tone="ok">Tay kharch par fee maaf</Tag></div>
        </Box>
        <div style={{ position: "absolute", left: 960, top: 640, ...pop(f, a(4)) }}><Tag tone="ok" style={{ fontSize: 40, padding: "18px 36px" }}>★ Lifetime free = koi annual fee nahi</Tag></div>
      </div>
      <div style={{ opacity: win(f, a(5), a(7)) }}>
        <Box x={960} y={300} w={300} h={230} style={{ display: "grid", placeItems: "center", textAlign: "center", ...pop(f, a(5) + 6) }}>
          <div><Icon d={ICON.lock} size={70} /><div style={{ fontSize: 34, fontWeight: 800 }}>FD</div><div style={{ fontSize: 26, color: K.sub }}>{Rs(20000)}</div></div>
        </Box>
        <div style={{ position: "absolute", left: 1290, top: 412, width: 120 * fd, height: 6, background: K.clay, borderRadius: 3 }} />
        <div style={{ position: "absolute", left: 1440, top: 320, ...pop(f, a(6) + 20) }}><CardArt w={330} label="SECURED" /></div>
        <div style={{ position: "absolute", left: 960, top: 600, ...rise(f, a(6) + 30) }}><Tag tone="ok">FD ke badle limit · credit score banne lagta hai</Tag></div>
      </div>
      <div style={{ position: "absolute", left: 960, top: 290, display: "flex", flexDirection: "column", gap: 20, opacity: p01(f, a(7), 10) }}>
        {[[ICON.idcard, "PAN card"], [ICON.idcard, "Aadhaar"], [ICON.doc, "Income proof"]].map(([d, t], i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 38, fontWeight: 800, ...rise(f, a(7) + 8 + i * 10) }}><Icon d={d} size={60} />{t}</div>
        ))}
      </div>
    </BoardShell>
  );
};

/** 12 — safety. */
export const C12: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const toggles: [string, boolean][] = [["Online payment", true], ["International", false], ["Contactless (tap)", false]];
  return (
    <BoardShell f={f} dur={dur} n={12} chapter="Card ko safe kaise rakhein">
      <Title f={f} kicker="FRAUD SE BACHAV" text="Card ko safe kaise rakhein?" />
      {/* stage A: scam call */}
      <div style={{ opacity: win(f, a(0), a(3)) }}>
        <Phone x={230} y={230} w={400} h={720} style={pop(f, a(1))}>
          <div style={{ padding: "70px 28px", textAlign: "center" }}>
            <div style={{ fontSize: 24, color: K.sub }}>Incoming call</div>
            <div style={{ fontSize: 34, fontWeight: 800, marginTop: 8 }}>"Bank se bol raha hoon"</div>
            <div style={{ marginTop: 40, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 20, padding: 22, fontSize: 28 }}>"Aapka card block ho jayega, OTP bataiye…"</div>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 40, ...pop(f, a(1) + 30) }}><Dot ok={false} size={110} /></div>
          </div>
        </Phone>
        <div style={{ position: "absolute", left: 760, top: 300, display: "flex", flexDirection: "column", gap: 22 }}>
          <Row f={f} a={a(1) + 8} icon={ICON.lock} tone="bad" title="OTP · CVV · PIN kisi ko nahi" sub="Chahe wo khud ko bank ka aadmi bataye" w={1040} />
          <Row f={f} a={a(2)} icon={ICON.bank} tone="ok" title="Bank kabhi phone par OTP/CVV nahi maangta" w={1040} />
        </div>
      </div>
      {/* stage B: app controls and alerts */}
      <div style={{ opacity: p01(f, a(3) - 4, 10) }}>
        <Phone x={230} y={200} w={430} h={780} style={rise(f, a(3))}>
          <div style={{ padding: "60px 26px" }}>
            <div style={{ fontSize: 30, fontWeight: 800 }}>Card controls</div>
            {toggles.map(([t, on], i) => (
              <div key={t} style={{ marginTop: i ? 14 : 30, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 18, padding: "18px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", ...rise(f, a(3) + 10 + i * 10, 14, 10) }}>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{t}</div><Toggle on={on || f < a(3) + 40 + i * 10} />
              </div>
            ))}
            <div style={{ marginTop: 14, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 18, padding: "18px 20px", fontSize: 24, ...rise(f, a(3) + 50, 14, 10) }}>Online limit: <b>{Rs(10000)}</b></div>
            <div style={{ marginTop: 26, background: K.dark, color: "#fff", borderRadius: 18, padding: "16px 20px", fontSize: 22, display: "flex", gap: 12, alignItems: "center", ...pop(f, a(4) + 6) }}>
              <Icon d={ICON.sms} size={30} color="#fff" />{Rs(2000)} card se kharch hua · SMS alert
            </div>
          </div>
        </Phone>
        <div style={{ position: "absolute", left: 760, top: 300, display: "flex", flexDirection: "column", gap: 22 }}>
          <Row f={f} a={a(3) + 6} icon={ICON.phone} tone="ok" title="Online / international / tap limit set karein" sub="Jo use nahi karte, use band rakhein" w={1040} />
          <Row f={f} a={a(4)} icon={ICON.bell} tone="ok" title="SMS aur email alert chaalu rakhein" w={1040} />
          <Row f={f} a={a(5)} icon={ICON.alert} tone="bad" title="Galat transaction? Turant card block + report" w={1040} />
        </div>
      </div>
    </BoardShell>
  );
};

/** 13 — six golden tips. */
const TIPS = ["Poora bill, due date se pehle", "Card ko extra paisa na samjhein", "Limit ka 30% se kam use", "Cash nikalne se bachein", "Auto pay lagayein", "Har mahine statement check karein"];
export const C13: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <BoardShell f={f} dur={dur} n={13} chapter="6 golden tips">
      <Title f={f} kicker="PAISE BACHANE WALI" text="6 golden tips" />
      {TIPS.map((t, i) => (
        <div key={t} style={{ position: "absolute", left: 110 + (i % 2) * 870, top: 260 + Math.floor(i / 2) * 210 }}>
          <Row f={f} a={a(i + 1)} n={i + 1} tone="ok" title={t} w={830} style={{ padding: "30px 32px" }} />
        </div>
      ))}
    </BoardShell>
  );
};

/** 14 — recap and outro. */
const RECAP = ["Credit card = bank ka udhaar, ek limit ke saath", "Due date tak poora bill = zero interest", "Sirf minimum = baaki par bhaari interest", "Cash se bachein, limit kam use, payment time par"];
export const C14: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const outro = f >= a(6) - 6;
  return (
    <BoardShell f={f} dur={dur} n={14} chapter="Recap">
      <div style={{ opacity: 1 - p01(f, a(6) - 6, 10) }}>
        <Title f={f} kicker="JALDI SE" text="Recap" />
        <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 18 }}>
          {RECAP.map((t, i) => <Row key={t} f={f} a={a(i + 1)} n={i + 1} tone="ok" title={t} w={1100} />)}
        </div>
        <div style={{ position: "absolute", left: 1300, top: 300, ...pop(f, a(1)) }}><CardArt w={480} /></div>
        <Banner f={f} a={a(5)} tone="ok" y={860}>Karza nahi, ek kaam ka tool</Banner>
      </div>
      {outro ? (
        <div style={{ position: "absolute", inset: 0, opacity: p01(f, a(6) - 6, 10) }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", ...rise(f, a(6)) }}>
            <div style={{ fontFamily: SERIF, fontSize: 80 }}>Video kaam ka laga?</div>
            <div style={{ fontSize: 32, color: K.sub, marginTop: 10 }}>Un doston ko bhejiye jo pehli baar credit card le rahe hain</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 480, display: "flex", justifyContent: "center", gap: 26 }}>
            {[["👍  Like", K.dark, 6], ["↗  Share", K.dark, 30], ["Subscribe", "#CC0000", Math.max(0, a(7) - a(6))]].map(([t, c, d]) => (
              <div key={t as string} style={{ background: c as string, color: "#fff", borderRadius: 999, padding: "22px 46px", fontSize: 38, fontWeight: 800, ...pop(f, a(6) + (d as number)) }}>{t}</div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 660, display: "flex", justifyContent: "center", gap: 18, ...rise(f, a(7) + 10) }}>
            <Tag>Paisa</Tag><Tag>Technology</Tag><Tag>Aasaan videos</Tag>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontFamily: SERIF, fontSize: 56, ...rise(f, a(8)) }}>Milte hain agli video mein!</div>
        </div>
      ) : null}
    </BoardShell>
  );
};

