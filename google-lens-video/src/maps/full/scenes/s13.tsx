import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {BlueDot, Camera, City, d, HOME, Pin, ROUTE, START} from '../../world';
import {loc} from '../tl';
import {Badge, C, Card, Chapter, pop, T} from '../kit';

const win = (f: number, a: number, z: number) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));

export const S13: React.FC<{f: number}> = ({f}) => {
  const {c, e, w, dur} = loc('s13');
  const R: [string, string, string, string, number][] = [
    ['🗺️', 'Map बनता है', 'Satellite · Street View · Government · Users', C.terracotta, c(2)],
    ['📍', 'Location', 'GPS · Towers · Wi-Fi · Sensors', C.route, c(3)],
    ['🛣️', 'सबसे Fast रास्ता', 'Road Network + Algorithms', C.forest, c(4)],
    ['🚦', 'Traffic + ETA', 'Anonymous Speed Data + Machine Learning', C.red, c(5)],
  ];
  const A = win(f, 0, c(6) - 2);
  const B = win(f, c(6) - 6, c(7) - 2);
  const Cc = win(f, c(7) - 6, dur + 30);
  const fly = ip(f, [c(6), e(6)], [0, 1], EIO);
  return (
    <AbsoluteFill>
      {A > 0 && (
        <AbsoluteFill style={{opacity: A}}>
          {R.map(([em, t, s, col, a], i) => (
            <Card key={t} x={150 + (i % 2) * 830} y={190 + Math.floor(i / 2) * 400} w={790} h={350} o={pop(f, a)} border={col} rot={[-1.5, 1, 1, -1][i]}>
              <div style={{display: 'flex', alignItems: 'center', gap: 24}}><Badge e={em} size={120} ring={col} /><T s={58} w={800} head>{t}</T></div>
              <T s={40} w={700} c={C.inkSoft} style={{marginTop: 30}}>{s}</T>
            </Card>
          ))}
        </AbsoluteFill>
      )}
      {B > 0 && (
        <AbsoluteFill style={{opacity: B}}>
          <Camera cx={1310 - 300 * fly} cy={830 + 200 * fly} z={0.62 + 0.4 * fly} r={-4 * fly}>
            <City />
            <svg width={2400} height={1500} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <path d={d(ROUTE)} stroke="#1D4FB8" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d={d(ROUTE)} stroke={C.route} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <BlueDot p={START} f={f} />
            <Pin p={HOME} label="दोस्त का घर" />
          </Camera>
          <div style={{position: 'absolute', left: 120, top: 120, fontSize: 110, transform: `translate(${fly * 120}px, ${fly * 40}px)`}}>🛰️</div>
          <div style={{position: 'absolute', left: 1650, top: 150, fontSize: 90}}>🛰️</div>
          <Card x={360} y={860} w={1200} o={pop(f, w(6, 'अंतरिक्ष'))} pad={20} border={C.forest}><T s={42} w={800} head style={{textAlign: 'center'}}>🛰️ अंतरिक्ष से 📱 जेब तक · एक पूरी Team</T></Card>
        </AbsoluteFill>
      )}
      {Cc > 0 && (
        <AbsoluteFill style={{opacity: Cc}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', gap: 60}}>
            {([['👍', 'Like', w(7, 'Like')], ['↗️', 'Share', w(7, 'Share')], ['🔔', 'Subscribe', w(7, 'Subscribe')]] as [string, string, number][]).map(([em, t, a]) => {
              const hit = pop(f, a);
              const o = Math.max(0.45 * pop(f, c(7) - 4), hit);
              return (
                <div key={t} style={{textAlign: 'center', opacity: o, transform: `scale(${0.75 + 0.25 * hit}) translateY(${Math.sin((f - a) / 6) * 6 * hit}px)`}}>
                  <div style={{width: 230, height: 230, borderRadius: 115, background: t === 'Subscribe' ? C.red : '#FFFBF0', border: `5px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110, boxShadow: '10px 12px 0 rgba(31,42,68,0.15)'}}>{em}</div>
                  <T s={50} w={800} head style={{marginTop: 18}}>{t}</T>
                </div>
              );
            })}
          </div>
          <Card x={460} y={640} w={1000} o={pop(f, c(8))} pad={24} border={C.route}><T s={42} w={800} head style={{textAlign: 'center'}}>💬 अगला Video किस Technology पर? Comment करें</T></Card>
          <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', opacity: pop(f, c(9)), transform: `scale(${0.8 + 0.2 * pop(f, c(9))})`}}>
            <T s={120} w={800} head c={C.terracotta}>Thank you! 🙏</T>
          </div>
        </AbsoluteFill>
      )}
      <Chapter id="s13" f={f} dur={dur} accent={C.ink} />
    </AbsoluteFill>
  );
};
