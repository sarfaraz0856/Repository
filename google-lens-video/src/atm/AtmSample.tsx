import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Easing, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import TL from './timeline.json';

/** ATM video – NEW look (differs from Lens / UPI / FASTag / OTP / Maps / Wi-Fi):
 *  night city in indigo-plum, sodium-amber street light, teal ATM screen glow; Space Grotesk + Manrope;
 *  cold-open story; transitions = camera push-in, diagonal wipe, rolling metal shutter for the title. All on-screen text English. */
const B = TL.beats;
const C = {
  sky0: '#090817', sky1: '#1C1338', plum: '#2B1B4D', street: '#120F1E', amber: '#FFB547', teal: '#2EE6C5',
  cash: '#7BD88F', ink: '#F4F1FF', dim: '#A9A3C9', metal: '#2B3047', metal2: '#3A4160', red: '#FF6B6B',
};
const HEAD = "'Space Grotesk', sans-serif";
const BODY = "'Manrope', sans-serif";
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const lerp = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], {...cl, easing: ease});
const sp = (f: number, at: number, damping = 14) => spring({frame: f - at, fps: 30, config: {damping, mass: 0.7}});

const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['700 40px "Space Grotesk"', '500 40px "Space Grotesk"', '800 40px Manrope', '700 40px Manrope', '500 40px Manrope'].map((x) => document.fonts.load(x, 'ATM 0123')))
      .finally(() => continueRender(h));
  }, [h]);
};

/* ---------------------------------------------------------------- scene 1: night street */
const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Skyline: React.FC<{f: number}> = ({f}) => {
  const blds = Array.from({length: 16}, (_, i) => ({x: i * 128 - 40 + rand(i) * 30, w: 110 + rand(i + 9) * 60, h: 260 + rand(i + 3) * 360}));
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {blds.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={760 - b.h} width={b.w} height={b.h} fill={i % 2 ? '#15112A' : '#1A1533'} />
          {Array.from({length: Math.floor(b.h / 46)}, (_, r) => Array.from({length: Math.floor(b.w / 34)}, (_, k) => {
            const id = i * 400 + r * 20 + k; const on = rand(id) > 0.72;
            if (!on) return null;
            const flick = rand(id + 1) > 0.93 ? 0.4 + 0.6 * Math.abs(Math.sin(f / 9 + id)) : 1;
            return <rect key={k} x={b.x + 12 + k * 34} y={760 - b.h + 18 + r * 46} width={16} height={22} rx={2} fill={rand(id + 2) > 0.5 ? '#FFCF7A' : '#8FA2FF'} opacity={0.55 * flick} />;
          }))}
        </g>
      ))}
    </svg>
  );
};

const Stars: React.FC<{f: number}> = ({f}) => (
  <svg width={1920} height={600} style={{position: 'absolute', inset: 0}}>
    {Array.from({length: 70}, (_, i) => (
      <circle key={i} cx={rand(i + 50) * 1920} cy={rand(i + 90) * 420} r={rand(i + 7) * 1.6 + 0.4} fill="#fff" opacity={0.25 + 0.5 * Math.abs(Math.sin(f / 23 + i))} />
    ))}
  </svg>
);

/** ATM booth seen from the street */
const Booth: React.FC<{f: number; glow: number}> = ({f, glow}) => (
  <div style={{position: 'absolute', left: 1040, top: 430, width: 420, height: 400}}>
    {/* light spill on the pavement */}
    <div style={{position: 'absolute', left: -160, top: 360, width: 740, height: 160, borderRadius: '50%', background: `radial-gradient(ellipse at center, ${C.teal}55 0%, transparent 70%)`, opacity: glow}} />
    <div style={{position: 'absolute', inset: 0, background: '#221B3A', borderRadius: 10, boxShadow: `0 0 ${60 * glow}px ${C.teal}66`}} />
    {/* sign */}
    <div style={{position: 'absolute', left: 30, top: 22, right: 30, height: 64, borderRadius: 8, background: '#0E0C1C', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', boxShadow: `0 0 ${36 * glow}px ${C.teal}aa`}}>
      <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.teal, textShadow: `0 0 ${18 * glow}px ${C.teal}`, opacity: 0.35 + 0.65 * glow}}>ATM</span>
      <span style={{fontFamily: BODY, fontWeight: 800, fontSize: 22, color: C.amber, opacity: 0.4 + 0.6 * glow}}>24×7</span>
    </div>
    {/* glass door with the machine inside */}
    <div style={{position: 'absolute', left: 30, top: 108, right: 30, bottom: 0, background: `linear-gradient(180deg, ${C.teal}22, #0D0B1A 85%)`, border: `3px solid #3A3160`, borderBottom: 'none'}}>
      <div style={{position: 'absolute', left: 120, top: 46, width: 120, height: 200, background: C.metal, borderRadius: '8px 8px 0 0'}}>
        <div style={{position: 'absolute', left: 16, top: 18, width: 88, height: 60, borderRadius: 4, background: C.teal, opacity: 0.35 + 0.65 * glow, boxShadow: `0 0 ${30 * glow}px ${C.teal}`}} />
        <div style={{position: 'absolute', left: 30, top: 100, width: 60, height: 40, borderRadius: 4, background: '#1B1F33'}} />
      </div>
    </div>
  </div>
);

const Lamp: React.FC<{f: number}> = ({f}) => {
  const fl = 0.9 + 0.1 * Math.sin(f / 4) * (rand(Math.floor(f / 6)) > 0.85 ? 1 : 0);
  return (
    <>
      <div style={{position: 'absolute', left: 420, top: 300, width: 10, height: 540, background: '#2A2440'}} />
      <div style={{position: 'absolute', left: 420, top: 300, width: 120, height: 10, background: '#2A2440'}} />
      <div style={{position: 'absolute', left: 500, top: 306, width: 60, height: 18, borderRadius: '0 0 30px 30px', background: C.amber, boxShadow: `0 0 50px ${C.amber}`}} />
      <div style={{position: 'absolute', left: 300, top: 320, width: 460, height: 520, background: `linear-gradient(180deg, ${C.amber}33, transparent)`, clipPath: 'polygon(44% 0, 56% 0, 100% 100%, 0 100%)', opacity: fl}} />
    </>
  );
};

const SceneStreet: React.FC<{f: number}> = ({f}) => {
  const glow = lerp(f, B.glow - 10, B.glow + 12, 0.25, 1);
  const push = interpolate(f, [0, B.zoom + 20], [1, 1.12], cl);
  const zoom = lerp(f, B.zoom - 6, B.zoom + 20, 1, 3.2); // dive into the booth
  const car = interpolate(f, [B.street - 10, B.street + 40], [-400, 2300], cl);
  const clockIn = sp(f, 12);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.sky0} 0%, ${C.sky1} 55%, ${C.plum} 70%)`, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${push * zoom})`, transformOrigin: '1250px 640px'}}>
        <Stars f={f} />
        <div style={{position: 'absolute', left: 1580, top: 120, width: 90, height: 90, borderRadius: '50%', background: '#F6EFD8', boxShadow: '0 0 80px #F6EFD866'}} />
        <Skyline f={f} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, bottom: 0, background: C.street}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 900, height: 8, background: 'repeating-linear-gradient(90deg, #3A3355 0 90px, transparent 90px 170px)'}} />
        <Lamp f={f} />
        <Booth f={f} glow={glow} />
        {/* passing car lights */}
        <div style={{position: 'absolute', left: car, top: 930, width: 380, height: 10, borderRadius: 5, background: `linear-gradient(90deg, transparent, ${C.red}cc)`, filter: 'blur(2px)'}} />
        <div style={{position: 'absolute', left: car + 360, top: 926, width: 26, height: 18, borderRadius: 9, background: '#FFF3D6', boxShadow: '0 0 30px #FFF3D6'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 80, top: 70, opacity: clockIn, transform: `translateY(${(1 - clockIn) * -20}px)`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 88, color: C.ink, letterSpacing: -2, textShadow: '0 4px 24px #000'}}>11:04 <span style={{color: C.amber}}>PM</span></div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.dim, marginTop: 4, textShadow: '0 2px 12px #000'}}>A quiet street · one ATM still awake</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- scene 2: ATM close-up */
const Note: React.FC<{d: number; i: number}> = ({d, i}) => (
  <div style={{position: 'absolute', left: 22 + i * 6, top: -d - i * 4, width: 300, height: 130, borderRadius: 8, background: `linear-gradient(135deg, #C9B6F2, #9C86D8)`, border: '3px solid #E6DCFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', boxShadow: '0 8px 20px rgba(0,0,0,0.35)'}}>
    <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: '#3D2A73'}}>₹500</span>
    <div style={{width: 64, height: 64, borderRadius: '50%', border: '4px solid #3D2A7355'}} />
  </div>
);

const SceneMachine: React.FC<{f: number}> = ({f}) => {
  const enter = lerp(f, B.zoom, B.zoom + 22, 1.35, 1);
  const op = lerp(f, B.zoom, B.zoom + 14, 0, 1);
  const cardIn = lerp(f, B.card - 6, B.card + 22, 0, 1);
  const dots = Math.max(0, Math.min(4, Math.floor((f - B.pin) / 7) + 1));
  const screen = f < B.card + 18 ? 'welcome' : f < B.pin - 4 ? 'pin0' : f < B.pin + 34 ? 'pin' : f < B.cash - 6 ? 'proc' : 'take';
  const cashOut = lerp(f, B.cash - 4, B.cash + 26, 0, 150);
  const keyLit = f >= B.pin && f < B.pin + 30 ? [5, 2, 9, 1][Math.min(3, Math.floor((f - B.pin) / 7))] : -99;
  const steps = [['Insert card', B.card], ['Enter PIN', B.pin], ['Take cash', B.cash]] as const;
  const timer = Math.max(0, Math.min(30, (f - B.card) / 30));
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 35% 40%, #241A45 0%, ${C.sky0} 70%)`, opacity: op}}>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#ffffff10 1.5px, transparent 1.5px)', backgroundSize: '36px 36px'}} />
      <AbsoluteFill style={{transform: `scale(${enter})`, transformOrigin: '600px 540px'}}>
        {/* machine face */}
        <div style={{position: 'absolute', left: 150, top: 90, width: 900, height: 900, borderRadius: 36, background: `linear-gradient(180deg, ${C.metal2}, ${C.metal})`, boxShadow: '0 40px 90px rgba(0,0,0,0.55), inset 0 2px 0 #ffffff22'}}>
          <div style={{position: 'absolute', left: 60, top: 40, fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: C.dim, letterSpacing: 6}}>SBK BANK · ATM</div>
          {/* screen */}
          <div style={{position: 'absolute', left: 60, top: 100, width: 560, height: 380, borderRadius: 18, background: '#07131A', border: '10px solid #161A2B', boxShadow: `0 0 50px ${C.teal}44`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${C.teal}22, transparent)`}} />
            <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, fontFamily: BODY, color: C.ink}}>
              {screen === 'welcome' && <><div style={{fontWeight: 800, fontSize: 44}}>Welcome</div><div style={{fontWeight: 600, fontSize: 30, color: C.teal}}>Please insert your card</div></>}
              {(screen === 'pin0' || screen === 'pin') && <>
                <div style={{fontWeight: 800, fontSize: 40}}>Enter your PIN</div>
                <div style={{display: 'flex', gap: 22}}>{[0, 1, 2, 3].map((i) => (
                  <div key={i} style={{width: 54, height: 54, borderRadius: 12, border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    {screen === 'pin' && i < dots && <div style={{width: 20, height: 20, borderRadius: 10, background: C.teal}} />}
                  </div>))}
                </div>
              </>}
              {screen === 'proc' && <><div style={{fontWeight: 800, fontSize: 40}}>Processing…</div>
                <div style={{width: 300, height: 10, borderRadius: 5, background: '#ffffff22', overflow: 'hidden'}}><div style={{width: `${lerp(f, B.pin + 34, B.cash - 6, 5, 100)}%`, height: '100%', background: C.amber}} /></div>
                <div style={{fontWeight: 600, fontSize: 24, color: C.dim}}>Talking to your bank</div></>}
              {screen === 'take' && <><div style={{fontWeight: 800, fontSize: 44, color: C.cash}}>Please take your cash</div><div style={{fontWeight: 600, fontSize: 30}}>₹2,000</div></>}
            </div>
          </div>
          {/* card slot */}
          <div style={{position: 'absolute', left: 680, top: 140, width: 170, height: 150}}>
            <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 20, color: C.dim, marginBottom: 10}}>CARD</div>
            <div style={{position: 'absolute', top: 44, left: 0, width: 170, height: 22, borderRadius: 11, background: '#0B0D18', boxShadow: `0 0 ${f > B.card - 20 && f < B.card + 30 ? 24 : 0}px ${C.cash}`, border: `2px solid ${C.cash}88`}} />
            {/* card sliding in */}
            <div style={{position: 'absolute', left: 25, top: lerp(f, B.card - 30, B.card - 6, 210, 150) - cardIn * 92, width: 120, height: 180, borderRadius: 12, background: `linear-gradient(160deg, ${C.amber}, #E07A2E)`, clipPath: `inset(${Math.max(0, 0)}px 0 0 0)`, opacity: f < B.card - 30 ? 0 : 1, boxShadow: '0 10px 20px rgba(0,0,0,0.4)'}}>
              <div style={{position: 'absolute', left: 16, top: 22, width: 34, height: 26, borderRadius: 5, background: '#F7D98B'}} />
            </div>
            {/* slot cover hides the inserted part */}
            <div style={{position: 'absolute', left: -10, top: -60, width: 190, height: 115, background: `linear-gradient(180deg, ${C.metal2}, ${C.metal2})`}}>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 20, color: C.dim, position: 'absolute', left: 10, top: 74}}>CARD</div>
            </div>
          </div>
          {/* keypad */}
          <div style={{position: 'absolute', left: 140, top: 520, display: 'grid', gridTemplateColumns: 'repeat(3, 110px)', gap: 16}}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, -1, 0, -2].map((k, i) => (
              <div key={i} style={{height: 62, borderRadius: 12, background: k === keyLit ? C.teal : '#1C2034', color: k === keyLit ? '#06201B' : C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 30, boxShadow: 'inset 0 -4px 0 #00000055'}}>
                {k >= 0 ? k : k === -1 ? '✕' : '✓'}
              </div>
            ))}
          </div>
          {/* cash slot */}
          <div style={{position: 'absolute', left: 560, top: 640, width: 340, height: 230}}>
            <div style={{position: 'absolute', left: 0, top: 160, width: 340, height: 30, borderRadius: 15, background: '#0B0D18', border: `2px solid ${f > B.cash - 6 ? C.cash : '#ffffff22'}`, boxShadow: f > B.cash - 6 ? `0 0 30px ${C.cash}` : 'none'}} />
            <div style={{position: 'absolute', left: 0, top: 0, width: 340, height: 175, overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 6, top: 200}}>
                {[0, 1, 2, 3].map((i) => <Note key={i} d={Math.max(0, cashOut + 25 - i * 12) * (cashOut > 0 ? 1 : 0)} i={i} />)}
              </div>
            </div>
            <div style={{position: 'absolute', left: 0, top: 200, fontFamily: BODY, fontWeight: 700, fontSize: 20, color: C.dim}}>CASH</div>
          </div>
        </div>
      </AbsoluteFill>
      {/* right column: the 3 steps + stopwatch */}
      <div style={{position: 'absolute', left: 1170, top: 170, width: 640}}>
        <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 28, color: C.amber, letterSpacing: 4}}>WHAT YOU SEE</div>
        {steps.map(([t, at], i) => {
          const on = sp(f, at - 4);
          return (
            <div key={t} style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 24, opacity: 0.25 + 0.75 * on, transform: `translateX(${(1 - on) * 40}px)`}}>
              <div style={{width: 74, height: 74, borderRadius: 20, background: on > 0.5 ? C.teal : '#ffffff14', color: '#071A17', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 38}}>{i + 1}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 54, color: C.ink}}>{t}</div>
            </div>
          );
        })}
        <div style={{marginTop: 70, display: 'flex', alignItems: 'baseline', gap: 18, opacity: lerp(f, B.secs - 10, B.secs + 6, 0, 1)}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 120, color: C.amber, letterSpacing: -3}}>{timer.toFixed(1)}s</div>
          <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.dim}}>card to cash</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- scene 3: what happens behind the screen */
const Node: React.FC<{x: number; y: number; title: string; sub: string; icon: string; on: number; col: string}> = ({x, y, title, sub, icon, on, col}) => (
  <div style={{position: 'absolute', left: x - 170, top: y - 120, width: 340, textAlign: 'center', opacity: 0.2 + 0.8 * on, transform: `scale(${0.85 + 0.15 * on})`}}>
    <div style={{margin: '0 auto', width: 170, height: 170, borderRadius: 44, background: `${col}22`, border: `4px solid ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, boxShadow: `0 0 ${50 * on}px ${col}66`}}>{icon}</div>
    <div style={{marginTop: 22, fontFamily: HEAD, fontWeight: 700, fontSize: 42, color: C.ink}}>{title}</div>
    <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.dim}}>{sub}</div>
  </div>
);

const SceneNetwork: React.FC<{f: number}> = ({f}) => {
  const P = [[330, 470], [960, 470], [1590, 470]] as const;
  const go = lerp(f, B.net + 30, B.bank, 0, 1);
  const back = lerp(f, B.back, B.back + 40, 0, 1);
  const pos = (t: number) => (t < 0.5 ? [P[0][0] + (P[1][0] - P[0][0]) * t * 2, P[0][1]] : [P[1][0] + (P[2][0] - P[1][0]) * (t - 0.5) * 2, P[0][1]]);
  const [gx, gy] = pos(go); const [rx, ry] = pos(1 - back);
  const checks = [['PIN matched', B.chkPin], ['Balance ₹18,450 – enough', B.chkBal], ['Daily limit OK', B.chkBal + 22]] as const;
  const stamp = sp(f, B.yes, 10);
  const wipe = lerp(f, B.net - 8, B.net + 16, 0, 1);
  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg, #0E0B22 0%, #1A1236 100%)`, clipPath: `polygon(${wipe * 140 - 40}% 0, ${wipe * 140}% 0, ${wipe * 140 - 40}% 100%, ${wipe * 140 - 80}% 100%, 0 100%, 0 0)`}}>
      <div style={{position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${C.teal}10 1px, transparent 1px), linear-gradient(90deg, ${C.teal}10 1px, transparent 1px)`, backgroundSize: '80px 80px'}} />
      <div style={{position: 'absolute', left: 80, top: 60, fontFamily: BODY, fontWeight: 800, fontSize: 28, color: C.amber, letterSpacing: 4}}>WHAT YOU DON'T SEE</div>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={P[0][0] + 100} y1={470} x2={P[2][0] - 100} y2={470} stroke="#ffffff30" strokeWidth={6} strokeDasharray="14 16" strokeDashoffset={-f * 2} />
      </svg>
      <Node x={P[0][0]} y={P[0][1]} title="ATM" sub="on your street" icon="🏧" on={1} col={C.teal} />
      <Node x={P[1][0]} y={P[1][1]} title="Card network" sub="routes the request" icon="🔀" on={lerp(f, B.net + 40, B.net + 60, 0, 1)} col={C.amber} />
      <Node x={P[2][0]} y={P[2][1]} title="SBK Bank" sub="your account lives here" icon="🏦" on={lerp(f, B.bank - 10, B.bank + 6, 0, 1)} col={C.cash} />
      <div style={{position: 'absolute', left: 960 - 220, top: 640, width: 440, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.amber, opacity: lerp(f, B.km - 6, B.km + 10, 0, 1)}}>
        ~ 600 km
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.dim}}>there and back in seconds</div>
      </div>
      {go > 0 && go < 1 && (
        <div style={{position: 'absolute', left: gx - 150, top: gy - 120, width: 300, padding: '12px 0', borderRadius: 40, background: C.amber, color: '#2A1600', textAlign: 'center', fontFamily: BODY, fontWeight: 800, fontSize: 26, boxShadow: `0 0 40px ${C.amber}`}}>Withdraw ₹2,000?</div>
      )}
      {back > 0 && back < 1 && (
        <div style={{position: 'absolute', left: rx - 120, top: ry + 60, width: 240, padding: '12px 0', borderRadius: 40, background: C.cash, color: '#062010', textAlign: 'center', fontFamily: BODY, fontWeight: 800, fontSize: 26, boxShadow: `0 0 40px ${C.cash}`}}>Reply →</div>
      )}
      {/* bank check panel */}
      <div style={{position: 'absolute', left: 1290, top: 720, width: 560, padding: '26px 32px', borderRadius: 24, background: '#ffffff0d', border: '2px solid #ffffff22', opacity: lerp(f, B.chkPin - 14, B.chkPin, 0, 1)}}>
        {checks.map(([t, at]) => {
          const on = sp(f, at);
          return (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 12, opacity: on, transform: `translateY(${(1 - on) * 14}px)`}}>
              <div style={{width: 40, height: 40, borderRadius: 20, background: C.cash, color: '#062010', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 26, fontFamily: BODY}}>✓</div>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.ink}}>{t}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 1400, top: 150, padding: '10px 34px', border: `6px solid ${C.cash}`, borderRadius: 14, fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.cash, transform: `rotate(-8deg) scale(${2 - stamp})`, opacity: stamp}}>APPROVED</div>
      <div style={{position: 'absolute', left: 160, top: 720, width: 380, padding: '22px 28px', borderRadius: 24, background: `${C.teal}14`, border: `2px solid ${C.teal}66`, opacity: lerp(f, B.count - 10, B.count + 6, 0, 1)}}>
        <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 24, color: C.teal, letterSpacing: 3}}>ATM: COUNTING NOTES</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.ink}}>{Math.min(4, Math.max(0, Math.floor((f - B.count) / 6) + 1))} × ₹500</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- scene 4: title behind a rolling shutter */
const SceneTitle: React.FC<{f: number}> = ({f}) => {
  const up = lerp(f, B.title + 6, B.title + 40, 0, 1);
  const tIn = sp(f, B.title + 26, 16);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #2A1D52 0%, ${C.sky0} 75%)`, opacity: lerp(f, B.title - 6, B.title + 4, 0, 1)}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 32, color: C.amber, letterSpacing: 10, opacity: tIn}}>EXPLAINED</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 190, color: C.ink, letterSpacing: -6, lineHeight: 1, transform: `translateY(${(1 - tIn) * 40}px)`, opacity: tIn}}>
          How an <span style={{color: C.teal, textShadow: `0 0 40px ${C.teal}88`}}>ATM</span> works
        </div>
        <div style={{marginTop: 34, display: 'flex', gap: 28, alignItems: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 48}}>
          <span style={{color: C.amber, opacity: lerp(f, B.card2 - 6, B.card2 + 8, 0.25, 1)}}>Card</span>
          <span style={{color: C.dim}}>→ PIN → Bank →</span>
          <span style={{color: C.cash, opacity: lerp(f, B.cash2 - 6, B.cash2 + 8, 0.25, 1)}}>Cash</span>
        </div>
        <div style={{marginTop: 22, fontFamily: BODY, fontWeight: 600, fontSize: 28, color: C.dim, opacity: tIn}}>step by step</div>
      </div>
      {/* metal shutter */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: `${(1 - up) * 100}%`, background: 'repeating-linear-gradient(180deg, #4A5170 0 34px, #363C58 34px 40px, #2B3047 40px 44px)', boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: '50%', bottom: 30, transform: 'translateX(-50%)', width: 160, height: 22, borderRadius: 11, background: '#1A1E30'}} />
      </div>
      <div style={{position: 'absolute', right: 40, bottom: 28, fontFamily: BODY, fontWeight: 600, fontSize: 20, color: '#ffffff55'}}>Illustrative · "SBK Bank" is a made-up name</div>
    </AbsoluteFill>
  );
};

export const AtmSample: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  useFonts();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.sky0}}>
      {f < B.zoom + 24 && <SceneStreet f={f} />}
      {f >= B.zoom && f < B.net + 20 && <SceneMachine f={f} />}
      {f >= B.net - 8 && f < B.title + 10 && <SceneNetwork f={f} />}
      {f >= B.title - 6 && <SceneTitle f={f} />}
      {withAudio && <Audio src={staticFile('atm/sample_soundtrack.wav')} />}
    </AbsoluteFill>
  );
};
