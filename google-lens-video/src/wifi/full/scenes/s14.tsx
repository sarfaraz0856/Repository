import React from 'react';
import {At, Box, Frame, Ico, ip, K, Link, Node, Pill, pop, Tx, View, Waves} from '../kit';
import {loc} from '../tl';

const {c, e} = loc('s14');
const X = [200, 500, 830, 1160, 1460, 1740], Y = 560;
const N: [string, string, string, string][] = [['phone', 'Your device', '', K.blue], ['router', 'Router', 'radio waves', K.blue], ['building', 'Internet company', 'fiber cable', K.green], ['book', 'DNS', 'finds the address', K.purple], ['globe', 'Land + sea cables', 'light in glass', K.teal], ['server', 'Server', 'sends the video', K.coral]];

/** Chapter 14 – recap of the whole journey + ending */
export const S14: React.FC<{f: number}> = ({f}) => {
  const step = f >= c(5) ? 5 : f >= c(4) ? 4 : f >= c(3) ? 2 : f >= c(2) ? 1 : 0;
  const back = f >= c(5);
  const btn = (k: number) => ip(f, [c(8) + 60 + k * 70, c(8) + 76 + k * 70], [0, 1]);
  return (
    <Frame title="Recap · The whole journey" no={14} head="The whole journey, one more time" tag="RECAP" f={f}>
      <View f={f} a={0} z={c(8) - 8}>
        <Box x={80} y={270} w={1760} h={560} pad={0} />
        <Waves x={X[1]} y={Y} f={f} r={300} from={160} to={200} t={pop(f, c(2))} />
        {X.slice(1).map((x, i) => i === 0 ? null : <Link key={i} a={[X[i] + 70, Y]} b={[x - 70, Y]} t={step > i ? pop(f, [c(3), c(3), c(4), c(4), c(4) + 60][i]) : 0} f={f} dots={2} rev={back} c={back ? K.coral : K.green} />)}
        {N.map(([n, l, s, col], i) => <Node key={i} x={X[i]} y={Y} n={n} label={l} sub={s} c={col} size={i === 0 || i === 5 ? 130 : 106} t={pop(f, c(1) + i * 6)} dim={step >= i || i === 0 ? 0 : 1} ring={(step === i || (i === 3 && step === 4 && f < c(4) + 60)) && !back ? 1 : 0} />)}
        <At x={110} y={292} t={pop(f, c(2), c(5))}><Pill c={K.green} solid s={26}>Request goes out →</Pill></At>
        <At x={110} y={292} t={pop(f, c(5))}><Pill c={K.coral} solid s={26}>← Video comes back in packets</Pill></At>
        {back && [0, 1, 2, 3, 4, 5].map((k) => { const u = ((f - c(5)) / 150 + k / 6) % 1; return <div key={k} style={{position: 'absolute', left: X[5] - (X[5] - X[0]) * u - 20, top: Y - 150 + 14 * Math.sin(u * 20 + k), width: 40, height: 40, borderRadius: 10, background: [K.blue, K.red, K.yellow, K.green, K.purple, K.teal][k], color: '#fff', fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.sin(Math.PI * u)}}>{k + 1}</div>; })}
        <Box x={560} y={860} w={800} t={pop(f, c(6))} pad={20} border={K.green}><div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 16}}><Tx head s={66} w={800} c={K.green} style={{lineHeight: 1}}>&lt; 1 second</Tx><Tx s={30} w={600}>for the whole trip</Tx></div></Box>
      </View>
      <View f={f} a={c(8) - 8}>
        <At x={0} y={300} w={1920} center t={pop(f, c(8))}><Tx head s={84} w={800}>Enjoyed this video?</Tx></At>
        <div style={{position: 'absolute', left: 0, width: 1920, top: 470, display: 'flex', justifyContent: 'center', gap: 36}}>
          {([['thumb', 'Like', K.blue], ['share', 'Share', K.green], ['bell', 'Subscribe', K.red]] as const).map(([n, t, col], k) => { const v = btn(k); return (
            <div key={n} style={{width: 360, padding: '36px 0', borderRadius: 36, background: v > 0.5 ? col : '#fff', boxShadow: `0 16px 40px ${col}33`, border: `4px solid ${col}`, textAlign: 'center', opacity: 0.35 + 0.65 * v, transform: `scale(${0.94 + 0.06 * v})`}}>
              <Ico n={n} size={110} c={v > 0.5 ? '#fff' : col} sw={1.8} /><div style={{fontFamily: 'Plus Jakarta Sans', fontWeight: 800, fontSize: 52, color: v > 0.5 ? '#fff' : col, marginTop: 8}}>{t}</div>
            </div>
          ); })}
        </div>
        <Box x={460} y={800} w={1000} t={pop(f, c(9))} pad={26}><div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}><Ico n="chat" size={54} c={K.purple} sw={2} /><Tx s={34} w={700}>Comment: which topic should be next?</Tx></div></Box>
        <At x={0} y={940} w={1920} center t={pop(f, e(9) - 40)}><Tx head s={64} w={800} c={K.blue}>Thank you!</Tx></At>
      </View>
    </Frame>
  );
};
