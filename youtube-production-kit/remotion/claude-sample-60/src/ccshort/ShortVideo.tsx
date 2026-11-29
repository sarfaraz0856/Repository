// "Credit card kaise kaam karta hai" vertical Short (1080x1920): 8 scenes on the measured narration.
// All on-screen text in English, no burned-in subtitles. Content stays in the centre safe area
// (Shorts UI covers the bottom ~380 px and the right edge).
import React from "react";
import { AbsoluteFill, Composition, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { FPS, LINES, SCENES, TOTAL } from "./timing";
import { BAD, BAD_BG, CardArt, ICON, Icon, K, Meter, OK, OK_BG, Rs, SANS, SERIF, SceneProps, Tag, at, p01, pop, rise, win } from "../ccfull/kit";

const W = 1080, PAD = 80, CW = W - 2 * PAD;
/** Frame at fraction x of local line k. */
const mid = (L: SceneProps["L"], k: number, x: number) => (k < L.length ? L[k].s + L[k].d * x : 1e6);

const Head: React.FC<{ f: number; kicker: string; children: React.ReactNode; color?: string; top?: number }> = ({ f, kicker, children, color = K.text, top = 250 }) => (
  <div style={{ position: "absolute", left: PAD, width: CW, top, textAlign: "center", ...rise(f, 2) }}>
    <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 3, color: K.clay }}>{kicker}</div>
    <div style={{ fontFamily: SERIF, fontSize: 80, lineHeight: 1.08, marginTop: 14, color }}>{children}</div>
  </div>
);
const Card: React.FC<{ top: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ top, style, children }) => (
  <div style={{ position: "absolute", left: PAD, width: CW, top, background: K.card, border: `2px solid ${K.border}`, borderRadius: 34, boxShadow: "0 24px 60px rgba(40,35,20,0.08)", padding: "40px 48px", boxSizing: "border-box", fontFamily: SANS, ...style }}>{children}</div>
);
const Center: React.FC<{ top: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ top, style, children }) => (
  <div style={{ position: "absolute", left: PAD, width: CW, top, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, ...style }}>{children}</div>
);

// 1. Hook
const S1: React.FC<SceneProps> = ({ L }) => {
  const f = useCurrentFrame(), q = mid(L, 0, 0.55);
  const tilt = interpolate(f, [0, 30], [-35, -8], { extrapolateRight: "clamp" });
  return (
    <>
      <Head f={f} kicker="CREDIT CARD">You paid by card.<br />Your account: <span style={{ color: K.clay }}>₹0 gone?</span></Head>
      <Center top={640} style={pop(f, 6)}><CardArt w={760} tilt={tilt} /></Center>
      <Card top={1160} style={rise(f, 30)}>
        <div style={{ fontSize: 32, color: K.sub, fontWeight: 600 }}>Bank account balance</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
          <div style={{ fontSize: 72, fontWeight: 900 }}>{Rs(25000)}</div><Tag tone="ok" style={{ fontSize: 30 }}>Unchanged</Tag>
        </div>
      </Card>
      <Center top={1420} style={pop(f, q)}><Tag tone="clay" style={{ fontSize: 40, padding: "18px 36px" }}>So where does the money come from?</Tag></Center>
    </>
  );
};

// 2. Loan + limit
const S2: React.FC<SceneProps> = ({ L, dur }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const used = interpolate(f, [a(1) + 20, a(1) + 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Head f={f} kicker="WHAT IT IS">A credit card is a <span style={{ color: K.clay }}>small loan</span> from the bank</Head>
      <Center top={660} style={pop(f, 10)}>
        <div style={{ display: "grid", placeItems: "center", width: 200, height: 200, borderRadius: 100, background: "#FBEDE6" }}><Icon d={ICON.bank} size={110} /></div>
        <div style={{ fontSize: 70, color: K.sub }}>→</div>
        <CardArt w={420} />
      </Center>
      <Card top={1010} style={rise(f, a(1))}>
        <div style={{ fontSize: 34, color: K.sub, fontWeight: 600 }}>Your credit limit</div>
        <div style={{ fontSize: 96, fontWeight: 900, margin: "6px 0 22px" }}>{Rs(50000 * used)}</div>
        <Meter w={CW - 96} h={40} used={used} />
        <div style={{ fontSize: 30, color: K.sub, marginTop: 18 }}>Spend up to this, even with ₹0 in your account</div>
      </Card>
    </>
  );
};

// 3. Swipe flow
const S3: React.FC<SceneProps> = ({ L }) => {
  const f = useCurrentFrame(), m = (x: number) => mid(L, 0, x);
  const steps: [string, string, string, number][] = [
    [ICON.user, "You swipe the card", "₹2,000 purchase", m(0.02)],
    [ICON.bank, "The bank pays the shop", "Your account stays untouched", m(0.35)],
    [ICON.doc, "Added to your card bill", "You pay it later", m(0.7)],
  ];
  return (
    <>
      <Head f={f} kicker="WHEN YOU SWIPE">Who pays the shop?</Head>
      {steps.map(([d, t, s, a0], i) => (
        <React.Fragment key={t}>
          <Card top={560 + i * 300} style={{ display: "flex", alignItems: "center", gap: 34, padding: "34px 44px", ...rise(f, a0) }}>
            <div style={{ display: "grid", placeItems: "center", width: 120, height: 120, borderRadius: 30, background: i === 1 ? OK_BG : "#FBEDE6", flexShrink: 0 }}><Icon d={d} size={70} color={i === 1 ? OK : K.clay} /></div>
            <div><div style={{ fontSize: 46, fontWeight: 900 }}>{t}</div><div style={{ fontSize: 32, color: K.sub, marginTop: 6 }}>{s}</div></div>
          </Card>
          {i < 2 ? <div style={{ position: "absolute", left: W / 2 - 4, top: 560 + i * 300 + 222, width: 8, height: 78 * p01(f, steps[i + 1][3] - 8, 10), background: K.clay, borderRadius: 4 }} /> : null}
        </React.Fragment>
      ))}
    </>
  );
};

// 4. Bill + 50 days
const S4: React.FC<SceneProps> = ({ L, dur }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const g1 = p01(f, a(0) + 6, 30), g2 = p01(f, mid(L, 1, 0.15), 30);
  const BW = CW - 96, w1 = BW * 0.6, w2 = BW * 0.4;
  return (
    <>
      <Head f={f} kicker="THE BILL">Up to <span style={{ color: OK }}>50 days</span><br /><span style={{ whiteSpace: "nowrap" }}>interest-free</span></Head>
      <Card top={620}>
        <div style={{ display: "flex", height: 90, borderRadius: 20, overflow: "hidden", background: "#EFEBE1" }}>
          <div style={{ width: w1 * g1, background: K.clay }} />
          <div style={{ width: w2 * g2, background: OK }} />
        </div>
        <div style={{ display: "flex", marginTop: 22 }}>
          <div style={{ width: w1, opacity: g1 }}><div style={{ fontSize: 40, fontWeight: 900 }}>~30 days</div><div style={{ fontSize: 30, color: K.sub }}>You spend</div></div>
          <div style={{ width: w2, opacity: g2 }}><div style={{ fontSize: 40, fontWeight: 900, color: OK }}>+20 days</div><div style={{ fontSize: 30, color: K.sub }}>To pay</div></div>
        </div>
      </Card>
      <Center top={1000} style={pop(f, mid(L, 0, 0.5))}><Tag tone="dark" style={{ fontSize: 38, padding: "18px 34px" }}>📄 Bill made at month end</Tag></Center>
      <Center top={1170} style={pop(f, mid(L, 1, 0.55))}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 150, fontWeight: 900, color: OK, lineHeight: 1 }}>50 DAYS</div>
          <div style={{ fontSize: 40, fontWeight: 700, color: K.sub, marginTop: 10 }}>of interest-free credit</div>
        </div>
      </Center>
    </>
  );
};

// 5. Full bill = zero interest
const S5: React.FC<SceneProps> = ({ L }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Head f={f} kicker="RULE NO. 1">Paid the <span style={{ color: OK }}>full bill</span> by the due date?</Head>
      <Center top={700} style={pop(f, mid(L, 0, 0.45))}>
        <div style={{ width: 560, height: 560, borderRadius: 280, background: OK_BG, display: "grid", placeItems: "center", textAlign: "center" }}>
          <div><div style={{ fontSize: 170, fontWeight: 900, color: OK, lineHeight: 1 }}>₹0</div><div style={{ fontSize: 50, fontWeight: 800, color: OK }}>interest</div></div>
        </div>
      </Center>
    </>
  );
};

// 6. Minimum due trap
const S6: React.FC<SceneProps> = ({ L, dur }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const row = (t: string, v: string, c: string, a0: number) => (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 42, fontWeight: 800, padding: "14px 0", color: c, ...rise(f, a0) }}><span>{t}</span><span>{v}</span></div>
  );
  return (
    <>
      <Head f={f} kicker="THE TRAP" color={K.text}>Paid only the <span style={{ color: BAD }}>minimum?</span></Head>
      <Card top={580}>
        {row("Total bill", Rs(20000), K.text, 8)}
        {row("You paid (minimum)", Rs(1000), K.sub, 20)}
        <div style={{ height: 2, background: K.border, margin: "10px 0" }} />
        {row("Interest charged on", Rs(19000), BAD, mid(L, 0, 0.4))}
      </Card>
      <Center top={1020} style={pop(f, mid(L, 0, 0.7))}><Tag tone="bad" style={{ fontSize: 46, padding: "20px 40px" }}>3–4% every month</Tag></Center>
      <Center top={1160} style={pop(f, a(1) + 4)}>
        <div style={{ textAlign: "center", background: BAD_BG, borderRadius: 34, padding: "34px 50px", width: CW, boxSizing: "border-box" }}>
          <div style={{ fontSize: 100, fontWeight: 900, color: BAD, lineHeight: 1 }}>36–45%</div>
          <div style={{ fontSize: 40, fontWeight: 800, color: BAD, marginTop: 6 }}>a year</div>
          <div style={{ fontSize: 34, color: K.text, marginTop: 16, ...rise(f, mid(L, 1, 0.55)) }}>⚠ Costlier than a personal loan</div>
        </div>
      </Center>
    </>
  );
};

// 7. Takeaway
const S7: React.FC<SceneProps> = ({ L }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Head f={f} kicker="REMEMBER" top={420}>Always pay the</Head>
      <Center top={640} style={pop(f, mid(L, 0, 0.35))}><div style={{ fontSize: 130, fontWeight: 900, color: OK, textAlign: "center", lineHeight: 1.05 }}>FULL BILL</div></Center>
      <Center top={820} style={pop(f, mid(L, 0, 0.65))}><div style={{ fontSize: 130, fontWeight: 900, color: K.clay, textAlign: "center", lineHeight: 1.05 }}>ON TIME</div></Center>
      <Center top={1060} style={rise(f, mid(L, 0, 0.8))}>
        <Tag tone="ok" style={{ fontSize: 34, padding: "16px 30px" }}>✓ Zero interest</Tag><Tag tone="ok" style={{ fontSize: 34, padding: "16px 30px" }}>✓ Better CIBIL</Tag>
      </Center>
    </>
  );
};

// 8. Outro
const S8: React.FC<SceneProps> = ({ L }) => {
  const f = useCurrentFrame(), s = mid(L, 0, 0.45);
  return (
    <>
      <Head f={f} kicker="WANT THE DETAILS?" top={380}>Full video on the channel</Head>
      <Center top={760} style={pop(f, s)}>
        <div style={{ background: "#CC0000", color: "#fff", borderRadius: 999, padding: "30px 70px", fontSize: 60, fontWeight: 900, fontFamily: SANS }}>Subscribe</div>
      </Center>
      <Center top={950} style={rise(f, s + 10)}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 88, fontWeight: 900 }}>Service Queries</div>
          <div style={{ fontSize: 36, color: K.sub, marginTop: 8 }}>Money and technology, made simple</div>
        </div>
      </Center>
      <Center top={1180} style={pop(f, s + 40)}><Tag tone="dark" style={{ fontSize: 34, padding: "14px 30px" }}>🔔 Turn on the bell</Tag></Center>
    </>
  );
};

const SCENE_COMPONENTS = [S1, S2, S3, S4, S5, S6, S7, S8];

export const ShortVideo: React.FC<{ audio?: string }> = ({ audio = "audio/ccshort_mix.wav" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: K.page, fontFamily: SANS, color: K.text }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${K.border} 1.6px, transparent 1.6px)`, backgroundSize: "34px 34px", opacity: 0.6 }} />
      <div style={{ position: "absolute", left: PAD, right: PAD, top: 120, height: 10, borderRadius: 5, background: "#EFEBE1" }}>
        <div style={{ width: `${(f / TOTAL) * 100}%`, height: "100%", borderRadius: 5, background: K.clay }} />
      </div>
      <div style={{ position: "absolute", left: PAD, top: 150, fontSize: 28, fontWeight: 800, color: K.sub, letterSpacing: 2 }}>HOW A CREDIT CARD WORKS</div>
      {SCENES.map((s, i) => {
        const Scene = SCENE_COMPONENTS[i];
        const L = LINES.filter((l) => l.scene === i + 1).map((l) => ({ s: l.from - s.from, d: l.dur }));
        return (
          <Sequence key={i} from={s.from} durationInFrames={s.dur} name={`Scene ${i + 1}`}>
            <Fade dur={s.dur} last={i === SCENES.length - 1}><Scene dur={s.dur} L={L} /></Fade>
          </Sequence>
        );
      })}
      {audio ? <Audio src={staticFile(audio)} /> : null}
    </AbsoluteFill>
  );
};
const Fade: React.FC<{ dur: number; last: boolean; children: React.ReactNode }> = ({ dur, last, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: last ? 1 : win(f, 0, dur, 8) }}>{children}</AbsoluteFill>;
};

export const ShortComposition: React.FC = () => (
  <Composition id="CreditCardShort" component={ShortVideo} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ audio: "audio/ccshort_mix.wav" }} />
);
