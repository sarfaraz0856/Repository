import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {BlueDot, Camera, City, d, HOME, Pin, ROUTE, sub, TRAFFIC, P} from '../../world';
import {loc} from '../tl';
import {Arrow, Badge, C, Card, Chapter, Note, pop, T} from '../kit';

const win = (f: number, a: number, z: number) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));
const HOURS = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
const LOAD = [10, 18, 45, 80, 100, 70, 45, 40, 42, 38, 45, 60, 85, 95, 75, 45, 25, 15];
// alternative route (via Ring Road) for the re-route moment
const ALT: P[] = [[608, 1250], [600, 1250], [900, 1120], [1500, 1160], [1980, 1050], [2020, 704], [2010, 420]];

export const S9: React.FC<{f: number}> = ({f}) => {
  const {c, w, dur} = loc('s9');
  const A = win(f, 0, c(10) - 2);
  const B = win(f, c(10) - 6, dur + 20);
  const bars = ip(f, [w(5, 'पिछले'), w(5, 'पिछले') + 40], [0, 1]);
  const ml = pop(f, c(7), c(9));
  const jam = pop(f, w(11, 'Jam'));
  const alt = ip(f, [w(11, 'नया'), w(11, 'नया') + 40], [0, 1]);
  const wrong = f >= c(12);
  const mover = ip(f, [c(10), w(11, 'Jam')], [0, 0.3]);
  return (
    <AbsoluteFill>
      {A > 0 && (
        <AbsoluteFill style={{opacity: A}}>
          <Card x={560} y={150} w={800} o={pop(f, c(1), c(3))} pad={22} bg={C.ink} border={C.ink}>
            <div style={{display: 'flex', alignItems: 'center', gap: 24}}><T s={110} w={800} head c="#9BE7B4" style={{whiteSpace: 'nowrap'}}>20 min</T><T s={36} w={600} c="#fff">ETA<br />Estimated Time<br />of Arrival</T></div>
          </Card>
          <T s={60} w={800} head style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', opacity: pop(f, w(2, 'कैसे'), c(3))}}>ये Time कैसे निकलता है? 🤔</T>
          {/* two data sources */}
          <Card x={90} y={160} w={760} h={330} o={pop(f, c(4), c(9))} border={C.red}>
            <T s={46} w={800} head>⚡ Live Traffic</T><T s={34} w={600} c={C.inkSoft}>इस वक्त सड़कों का हाल</T>
            <div style={{display: 'flex', gap: 12, marginTop: 30}}>{[C.green, C.green, C.amber, C.red, C.amber, C.green].map((col, i) => <div key={i} style={{flex: 1, height: 26, borderRadius: 13, background: col, opacity: 0.6 + 0.4 * Math.abs(Math.sin(f / 15 + i))}} />)}</div>
          </Card>
          <Card x={90} y={530} w={760} h={420} o={pop(f, c(5), c(9))} border={C.route}>
            <T s={46} w={800} head>📊 Historical Data</T><T s={30} w={600} c={C.inkSoft}>{f > c(6) ? 'Monday · Office वाली सड़क' : 'पिछले हफ़्ते / महीने · वही दिन, वही Time'}</T>
            <div style={{display: 'flex', alignItems: 'flex-end', gap: 6, height: 200, marginTop: 16}}>
              {LOAD.map((v, i) => <div key={i} style={{flex: 1, height: `${v * bars}%`, borderRadius: '6px 6px 0 0', background: f > c(6) && HOURS[i] === 9 ? C.red : C.route, opacity: f > c(6) && HOURS[i] !== 9 ? 0.45 : 1}} />)}
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between'}}><T s={24} w={600}>5 AM</T><T s={24} w={800} c={C.red} style={{opacity: pop(f, c(6))}}>9 AM 🔥</T><T s={24} w={600}>10 PM</T></div>
          </Card>
          <Arrow a={[860, 330]} b={[1100, 520]} p={ip(f, [c(7), c(7) + 20], [0, 1]) * (f < c(9) - 6 ? 1 : 0)} color={C.forest} />
          <Arrow a={[860, 740]} b={[1100, 600]} p={ip(f, [c(7), c(7) + 20], [0, 1]) * (f < c(9) - 6 ? 1 : 0)} color={C.forest} />
          <Card x={1110} y={400} w={720} h={330} o={ml} border={C.forest}>
            <T s={46} w={800} head>🧠 Machine Learning</T>
            <svg width={660} height={160} style={{marginTop: 10}}>
              <path d={Array.from({length: 34}).map((_, k) => `${k ? 'L' : 'M'} ${k * 20} ${100 - 60 * Math.exp(-((k - 14) ** 2) / 40) + 6 * Math.sin(k)}`).join(' ')} stroke={C.forest} strokeWidth={6} fill="none" pathLength={100} strokeDasharray={`${ip(f, [c(7) + 10, c(7) + 50], [0, 100])} 200`} />
              <line x1={330} y1={0} x2={330} y2={160} stroke={C.ink} strokeWidth={3} strokeDasharray="8 8" />
              <text x={340} y={24} fontFamily="Mukta" fontWeight={700} fontSize={26} fill={C.ink}>अब → अगले 30 min</text>
            </svg>
          </Card>
          <Card x={1110} y={770} w={720} o={pop(f, c(8), c(9))} pad={18}><T s={34} w={700}>⏳ आप पहुँचेंगे तब Traffic बदल चुका होगा</T></Card>
          {/* modes */}
          <div style={{position: 'absolute', left: 90, right: 90, top: 400, display: 'flex', justifyContent: 'space-between', opacity: pop(f, c(9))}}>
            {([['🚗', 'Car', '20 min'], ['🏍️', 'Bike', '16 min'], ['🚶', 'पैदल', '74 min'], ['🚌', 'Bus', '32 min']] as [string, string, string][]).map(([e, t, m], i) => (
              <Card key={t} x={0} y={0} w={400} pad={22} style={{position: 'relative', opacity: pop(f, w(9, ['Car', 'Bike', 'पैदल', 'Bus'][i]))}} bg="#FFFBF0">
                <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Badge e={e} size={90} /><div><T s={40} w={800} head>{t}</T><T s={44} w={800} head c={C.terracotta}>{m}</T></div></div>
              </Card>
            ))}
          </div>
        </AbsoluteFill>
      )}
      {B > 0 && (
        <AbsoluteFill style={{opacity: B}}>
          <Camera cx={1310} cy={830} z={0.66}>
            <City />
            <svg width={2400} height={1500} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <path d={d(wrong ? ALT : ROUTE)} stroke="#1D4FB8" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={wrong ? 1 : 1 - alt * 0.7} />
              <path d={d(wrong ? ALT : ROUTE)} stroke={C.route} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={wrong ? 1 : 1 - alt * 0.7} />
              {!wrong && TRAFFIC.map(([u0, u1, col], i) => <path key={i} d={d(sub(ROUTE, u0, u1))} stroke={col} strokeWidth={20} fill="none" strokeLinecap="round" />)}
              {!wrong && <path d={d(sub(ROUTE, 0.3, 0.66))} stroke={C.red} strokeWidth={26} fill="none" strokeLinecap="round" opacity={jam} />}
              {!wrong && alt > 0 && <path d={d(ALT)} stroke={C.forest} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={`${alt * 100} 200`} />}
            </svg>
            <BlueDot p={wrong ? [600, 1250] : sub(ROUTE, 0, Math.max(0.001, mover)).slice(-1)[0]} f={f} />
            <Pin p={HOME} label="दोस्त का घर" />
          </Camera>
          <Card x={70} y={150} w={620} o={pop(f, c(10))} pad={22}><T s={42} w={800} head>🔄 Maps लगातार Check करता है</T></Card>
          <Card x={1230} y={150} w={620} o={jam * (wrong ? 0 : 1)} pad={22} border={C.red}>
            <T s={44} w={800} head c={C.red}>💥 आगे अचानक Jam!</T>
            <T s={40} w={800} head>ETA: <span style={{textDecoration: 'line-through', color: C.inkSoft}}>20</span> → <span style={{color: C.red}}>31 min</span></T>
            <T s={38} w={800} head c={C.forest} style={{opacity: alt}}>✅ नया रास्ता: 23 min</T>
          </Card>
          <Card x={1230} y={150} w={620} o={pop(f, c(12))} pad={22} border={C.route}><T s={44} w={800} head>↩️ गलत Turn?</T><T s={40} w={700} c={C.route}>Recalculating… ✓ नया रास्ता</T></Card>
        </AbsoluteFill>
      )}
      <Note f={f} a={c(3)} z={c(4) - 2}>2 तरह का Data</Note>
      <Chapter id="s9" f={f} dur={dur} />
    </AbsoluteFill>
  );
};
