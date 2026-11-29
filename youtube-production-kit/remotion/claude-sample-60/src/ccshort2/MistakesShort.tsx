// "Credit card ki 5 galtiyan" vertical Short (1080x1920): hook, 5 mistakes, outro on the measured narration.
// All on-screen text in English, no burned-in subtitles.
import React from "react";
import { Composition, interpolate, useCurrentFrame } from "remotion";
import { FPS, LINES, SCENES, TOTAL } from "./timing";
import { BAD, BAD_BG, CardArt, ICON, Icon, K, Meter, OK, OK_BG, Rs, SANS, SceneProps, Tag, Toggle, at, pop, rise } from "../ccfull/kit";
import { CW, Card, Center, Head, ShortFrame, mid } from "../ccshort/parts";

// 1. Hook
const S1: React.FC<SceneProps> = ({ L, dur }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <>
      <Head f={f} kicker="WATCH OUT"><span style={{ color: BAD }}>5 credit card mistakes</span><br />that cost you money</Head>
      <Center top={640} style={pop(f, 8)}>
        <div style={{ position: "relative" }}>
          <CardArt w={700} tilt={-10} />
          <div style={{ position: "absolute", right: -30, top: -40, width: 150, height: 150, borderRadius: 75, background: BAD, color: "#fff", display: "grid", placeItems: "center", fontSize: 90, fontWeight: 900, boxShadow: "0 14px 34px rgba(179,38,30,0.35)" }}>!</div>
        </div>
      </Center>
      <Center top={1150} style={{ gap: 22 }}>
        {[1, 2, 3, 4, 5].map((n, i) => {
          const hot = n === 3 && f >= a(1);
          return (
            <div key={n} style={{ width: 130, height: 130, borderRadius: 30, display: "grid", placeItems: "center", fontSize: 64, fontWeight: 900, fontFamily: SANS,
              background: hot ? BAD : K.card, color: hot ? "#fff" : K.text, border: `2px solid ${hot ? BAD : K.border}`, transform: hot ? "scale(1.12)" : undefined, ...rise(f, 20 + i * 6) }}>{n}</div>
          );
        })}
      </Center>
      <Center top={1330} style={pop(f, a(1) + 6)}><Tag tone="bad" style={{ fontSize: 38, padding: "16px 32px" }}>Almost everyone makes #3</Tag></Center>
    </>
  );
};

/** Shared layout for one mistake: badge + title on top, the "why" visual below. */
const Mistake: React.FC<{ f: number; n: number; title: React.ReactNode; children: React.ReactNode }> = ({ f, n, title, children }) => (
  <>
    <Center top={250} style={pop(f, 2)}>
      <div style={{ background: BAD, color: "#fff", borderRadius: 999, padding: "14px 36px", fontSize: 36, fontWeight: 900, letterSpacing: 2, fontFamily: SANS }}>✕ MISTAKE #{n}</div>
    </Center>
    <Head f={f} kicker="" top={330}>{title}</Head>
    {children}
  </>
);

// 2. Minimum due
const M1: React.FC<SceneProps> = ({ L, dur }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const row = (t: string, v: string, c: string, a0: number) => (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 44, fontWeight: 800, padding: "12px 0", color: c, ...rise(f, a0) }}><span>{t}</span><span>{v}</span></div>
  );
  return (
    <Mistake f={f} n={1} title={<>Paying only the <span style={{ color: BAD }}>minimum</span></>}>
      <Card top={640}>
        {row("Total bill", Rs(20000), K.text, 10)}
        {row("You paid", Rs(1000), K.sub, 22)}
        <div style={{ height: 2, background: K.border, margin: "10px 0" }} />
        {row("Interest on", Rs(19000), BAD, a(1))}
      </Card>
      <Center top={1060} style={pop(f, mid(L, 1, 0.45))}>
        <div style={{ textAlign: "center", background: BAD_BG, borderRadius: 34, padding: "30px 40px", width: CW, boxSizing: "border-box" }}>
          <div style={{ fontSize: 96, fontWeight: 900, color: BAD, lineHeight: 1 }}>3–4%</div>
          <div style={{ fontSize: 40, fontWeight: 800, color: BAD, marginTop: 8 }}>every month ≈ 36–45% a year</div>
        </div>
      </Center>
    </Mistake>
  );
};

// 3. ATM cash
const M2: React.FC<SceneProps> = ({ L, dur }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <Mistake f={f} n={2} title={<>Cash from an <span style={{ color: BAD }}>ATM</span> on a credit card</>}>
      <Center top={700} style={pop(f, 12)}>
        <div style={{ width: 300, height: 300, borderRadius: 150, background: BAD_BG, display: "grid", placeItems: "center" }}><Icon d={ICON.cash} size={170} color={BAD} /></div>
      </Center>
      <Card top={1060} style={{ padding: "26px 44px" }}>
        {[["Interest from day 1", a(1)], ["+ Cash withdrawal fee (2.5–3.5%)", mid(L, 1, 0.6)]].map(([t, a0]) => (
          <div key={t as string} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 42, fontWeight: 800, color: BAD, padding: "12px 0", ...rise(f, a0 as number) }}>
            <span style={{ fontSize: 46 }}>⚠</span>{t}
          </div>
        ))}
      </Card>
    </Mistake>
  );
};

// 4. Full limit
const M3: React.FC<SceneProps> = ({ L }) => {
  const f = useCurrentFrame();
  const used = interpolate(f, [12, 50], [0, 0.95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Mistake f={f} n={3} title={<>Using your <span style={{ color: BAD }}>full limit</span></>}>
      <Card top={640}>
        <div style={{ fontSize: 34, color: K.sub, fontWeight: 600 }}>Limit used</div>
        <div style={{ fontSize: 96, fontWeight: 900, color: used > 0.3 ? BAD : K.text, margin: "6px 0 22px" }}>{Math.round(used * 100)}%</div>
        <Meter w={CW - 96} h={44} used={used} color={used > 0.3 ? BAD : OK} mark={0.3} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: K.sub, marginTop: 14 }}><span>{Rs(0)}</span><span style={{ color: OK, fontWeight: 800 }}>30% line</span><span>{Rs(100000)}</span></div>
      </Card>
      <Center top={1090} style={pop(f, mid(L, 1, 0.3))}><Tag tone="ok" style={{ fontSize: 40, padding: "18px 34px" }}>Keep it under 30%</Tag></Center>
      <Center top={1220} style={pop(f, mid(L, 1, 0.7))}><Tag tone="bad" style={{ fontSize: 40, padding: "18px 34px" }}>▼ CIBIL score can drop</Tag></Center>
    </Mistake>
  );
};

// 5. Due date
const M4: React.FC<SceneProps> = ({ L, dur }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const on = f >= mid(L, 1, 0.75);
  return (
    <Mistake f={f} n={4} title={<>Forgetting the <span style={{ color: BAD }}>due date</span></>}>
      <Center top={660} style={pop(f, 10)}>
        <div style={{ width: 300, borderRadius: 34, overflow: "hidden", background: K.card, border: `2px solid ${K.border}`, boxShadow: "0 24px 60px rgba(40,35,20,0.08)", textAlign: "center", fontFamily: SANS }}>
          <div style={{ background: BAD, color: "#fff", fontSize: 36, fontWeight: 900, padding: "14px 0" }}>DUE DATE</div>
          <div style={{ fontSize: 150, fontWeight: 900, lineHeight: 1.2 }}>20</div>
        </div>
      </Center>
      <Center top={1060} style={rise(f, a(1))}>
        <Tag tone="bad" style={{ fontSize: 38, padding: "16px 30px" }}>Late fee</Tag><Tag tone="bad" style={{ fontSize: 38, padding: "16px 30px" }}>Score drops</Tag>
      </Center>
      <Card top={1180} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "30px 44px", ...pop(f, mid(L, 1, 0.6)) }}>
        <div style={{ fontSize: 44, fontWeight: 900, color: OK }}>✓ Set up auto pay</div>
        <div style={{ transform: "scale(1.6)", transformOrigin: "right center" }}><Toggle on={on} /></div>
      </Card>
    </Mistake>
  );
};

// 6. OTP / CVV
const M5: React.FC<SceneProps> = ({ L, dur }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <Mistake f={f} n={5} title={<>Telling anyone your <span style={{ color: BAD }}>OTP or CVV</span></>}>
      <Card top={680} style={{ display: "flex", alignItems: "center", gap: 30, ...rise(f, 10) }}>
        <div style={{ width: 120, height: 120, borderRadius: 60, background: BAD_BG, display: "grid", placeItems: "center", flexShrink: 0 }}><Icon d={ICON.phone} size={64} color={BAD} /></div>
        <div>
          <div style={{ fontSize: 30, color: K.sub, fontWeight: 600 }}>Incoming call</div>
          <div style={{ fontSize: 40, fontWeight: 800, marginTop: 6 }}>"I'm from your bank. Tell me the OTP."</div>
        </div>
      </Card>
      <Center top={1020} style={pop(f, a(1) + 4)}>
        <div style={{ textAlign: "center", background: OK_BG, borderRadius: 34, padding: "34px 40px", width: CW, boxSizing: "border-box" }}>
          <div style={{ fontSize: 64, fontWeight: 900, color: OK, lineHeight: 1.1 }}>Banks NEVER ask<br />for your OTP</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: K.text, marginTop: 14 }}>Hang up. Don't share.</div>
        </div>
      </Center>
    </Mistake>
  );
};

// 7. Outro
const S7: React.FC<SceneProps> = ({ L, dur }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  return (
    <>
      <Head f={f} kicker="YOUR TURN" top={360}>Which mistake were<br />you making?</Head>
      <Center top={660} style={pop(f, mid(L, 0, 0.6))}><Tag tone="dark" style={{ fontSize: 44, padding: "20px 40px" }}>💬 Tell me in the comments</Tag></Center>
      <Center top={880} style={pop(f, a(1) + 10)}>
        <div style={{ background: "#CC0000", color: "#fff", borderRadius: 999, padding: "30px 70px", fontSize: 60, fontWeight: 900, fontFamily: SANS }}>Subscribe</div>
      </Center>
      <Center top={1070} style={rise(f, a(1) + 20)}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 88, fontWeight: 900 }}>Service Queries</div>
          <div style={{ fontSize: 36, color: K.sub, marginTop: 8 }}>Money and technology, made simple</div>
        </div>
      </Center>
    </>
  );
};

const SCENE_COMPONENTS = [S1, M1, M2, M3, M4, M5, S7];

export const MistakesShort: React.FC<{ audio?: string }> = ({ audio = "audio/ccshort2_mix.wav" }) => (
  <ShortFrame label="CREDIT CARD MISTAKES" total={TOTAL} audio={audio} scenes={SCENES} lines={LINES} components={SCENE_COMPONENTS} />
);

export const MistakesShortComposition: React.FC = () => (
  <Composition id="CreditCardMistakesShort" component={MistakesShort} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ audio: "audio/ccshort2_mix.wav" }} />
);
