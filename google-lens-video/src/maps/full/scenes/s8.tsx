import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {at, Camera, City, d, ROADS, sub} from '../../world';
import {loc} from '../tl';
import {Badge, C, Card, Chapter, Note, pop, T} from '../kit';

const win = (f: number, a: number, z: number) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));
const MG = ROADS[0].pts;

/** Chapter 7 – live traffic from anonymous phone speeds + the Berlin "99 phones" story */
export const S8: React.FC<{f: number}> = ({f}) => {
  const {c, w, dur} = loc('s8');
  const A = win(f, 0, c(10) - 2);
  const B = win(f, c(10) - 6, dur + 20);
  // phones moving on MG Road: fast in the first part, crawling in the middle part
  const phones = Array.from({length: 18}).map((_, i) => {
    const slow = i % 3 !== 0;
    const base = (i * 0.137) % 1;
    const u = slow ? 0.42 + ((base * 0.16 + f * 0.0004) % 0.16) : (base + f * 0.004) % 1;
    return {p: at(MG, Math.max(0.01, u)), slow};
  });
  const colour = (u0: number, u1: number, col: string, a: number) => <path d={d(sub(MG, u0, u1))} stroke={col} strokeWidth={22} fill="none" strokeLinecap="round" opacity={pop(f, a)} />;
  // Berlin: handcart pulled along an empty street, street turns red behind it
  const cart = ip(f, [c(12), c(13) + 20], [0, 1], (t) => t);
  const red = ip(f, [w(13, 'लाल'), w(13, 'लाल') + 30], [0, 1]);
  return (
    <AbsoluteFill>
      {A > 0 && (
        <AbsoluteFill style={{opacity: A}}>
          <Camera cx={1150} cy={700} z={1.05}>
            <City />
            <svg width={2400} height={1500} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              {colour(0, 0.4, C.green, w(7, 'हरी'))}
              {colour(0.4, 0.47, C.amber, w(8, 'नारंगी'))}
              {colour(0.47, 0.56, C.red, w(8, 'लाल'))}
              {colour(0.56, 0.62, C.amber, w(8, 'नारंगी'))}
              {colour(0.62, 1, C.green, w(7, 'हरी'))}
              {f > c(2) && phones.map((q, i) => <g key={i} opacity={pop(f, c(2) + i)}><circle cx={q.p[0]} cy={q.p[1]} r={16} fill="#fff" stroke={q.slow && f > c(5) ? C.red : C.route} strokeWidth={6} /><circle cx={q.p[0]} cy={q.p[1]} r={7} fill={q.slow && f > c(5) ? C.red : C.route} /></g>)}
            </svg>
          </Camera>
          {/* anonymous data card */}
          <Card x={70} y={150} w={620} o={pop(f, c(3), c(5))} pad={22} border={C.route}>
            <T s={32} w={700} c={C.inkSoft}>📱 Phone भेजता है:</T>
            <T s={42} w={800} head>📍 जगह · 🚗 32 km/h</T>
            <T s={38} w={700} c={C.red} style={{opacity: pop(f, c(4)), textDecoration: 'line-through'}}>👤 नाम · पहचान</T>
            <T s={34} w={700} c={C.forest} style={{opacity: pop(f, w(4, 'Anonymous'))}}>✓ Anonymous</T>
          </Card>
          <Card x={70} y={150} w={620} o={pop(f, c(5), c(7))} pad={22} border={C.red}><T s={44} w={800} head>🐢 बहुत Phones · बहुत धीरे</T><T s={44} w={800} head c={C.red} style={{opacity: pop(f, c(6))}}>= Traffic!</T></Card>
          <Card x={70} y={150} w={560} o={pop(f, c(7), c(9))} pad={22}>
            {([[C.green, 'Normal Speed', w(7, 'हरी')], [C.amber, 'थोड़ा धीमा', w(8, 'नारंगी')], [C.red, 'बहुत धीमा / रुका', w(8, 'लाल')]] as [string, string, number][]).map(([col, t, a]) => (
              <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '6px 0', opacity: pop(f, a)}}><div style={{width: 80, height: 22, borderRadius: 11, background: col}} /><T s={40} w={700}>{t}</T></div>
            ))}
          </Card>
          <Card x={70} y={150} w={620} o={pop(f, c(9))} pad={22} border={C.amber}><T s={40} w={800} head>📣 User Reports</T><T s={38} w={700}>💥 Accident · 🚧 सड़क बंद · 🏗️ Construction</T></Card>
        </AbsoluteFill>
      )}
      {B > 0 && (
        <AbsoluteFill style={{opacity: B}}>
          {/* empty street (top view) */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 470, height: 200, background: '#9AA2B4'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 566, height: 8, backgroundImage: 'repeating-linear-gradient(90deg, #fff 0 60px, transparent 60px 120px)'}} />
          <div style={{position: 'absolute', left: 0, width: `${cart * 100}%`, top: 470, height: 200, background: C.red, opacity: 0.55 * red}} />
          {/* map strip on top showing the same street going red */}
          <Card x={1180} y={130} w={680} h={250} o={pop(f, c(12))} pad={18}>
            <T s={30} w={700} c={C.inkSoft}>📱 Maps पर वही सड़क:</T>
            <div style={{position: 'relative', height: 40, marginTop: 30, borderRadius: 20, background: C.green}}><div style={{position: 'absolute', inset: 0, width: `${cart * 100}%`, borderRadius: 20, background: C.red, opacity: red}} /></div>
            <T s={36} w={800} head c={C.red} style={{marginTop: 18, opacity: red}}>“भारी Traffic Jam” 🤯</T>
          </Card>
          <div style={{position: 'absolute', left: -280 + cart * 1900, top: 455}}>
            <div style={{fontSize: 90, position: 'absolute', left: -110, top: 40}}>🚶</div>
            <div style={{width: 250, height: 150, borderRadius: 16, background: '#C77B48', border: `5px solid ${C.ink}`, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', padding: 8, gap: 3, boxSizing: 'border-box'}}>
              {Array.from({length: 40}).map((_, i) => <div key={i} style={{background: '#22324F', borderRadius: 3, border: '1px solid #9CC2FF'}} />)}
            </div>
            <div style={{position: 'absolute', left: 30, top: 140, width: 40, height: 40, borderRadius: 20, background: C.ink}} /><div style={{position: 'absolute', left: 180, top: 140, width: 40, height: 40, borderRadius: 20, background: C.ink}} />
          </div>
          <Card x={70} y={130} w={700} o={pop(f, w(11, 'दो'))} pad={22} border={C.terracotta}>
            <T s={34} w={700} c={C.terracotta}>सच्ची कहानी</T>
            <T s={50} w={800} head>📍 Berlin, Germany · 2020</T>
            <T s={40} w={700} style={{opacity: pop(f, w(11, 'निन्यानवे'))}}>🛒 हाथगाड़ी + <span style={{color: C.terracotta}}>99 Smartphones</span></T>
          </Card>
          <Card x={300} y={760} w={1320} o={pop(f, c(14))} pad={22} border={C.forest}><T s={44} w={800} head style={{textAlign: 'center'}}>Live Traffic = Phones की Speed 📱🚗</T></Card>
          <Note f={f} a={c(15)} z={dur}>सच्चा Data = सही अंदाज़ा</Note>
          <div style={{position: 'absolute', left: 1700, top: 820, opacity: pop(f, c(10), c(14))}}><Badge e="📖" size={110} ring={C.terracotta} /></div>
        </AbsoluteFill>
      )}
      <Chapter id="s8" f={f} dur={dur} accent={C.red} />
    </AbsoluteFill>
  );
};
