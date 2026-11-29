import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ip} from '../../../anim';
import {loc} from '../tl';
import {Badge, C, Card, Chapter, Note, pop, T} from '../kit';

/** Chapter 4 – GPS, GLONASS, Galileo, BeiDou, NavIC; multi-system phones */
export const S5: React.FC<{f: number}> = ({f}) => {
  const {c, w, dur} = loc('s5');
  const sys: [string, string, string, string, number][] = [
    ['GPS', 'America', '🇺🇸', C.route, c(1)], ['GLONASS', 'Russia', '🇷🇺', C.red, w(2, 'GLONASS')], ['Galileo', 'Europe', '🇪🇺', '#3557A8', w(2, 'Galileo')],
    ['BeiDou', 'China', '🇨🇳', C.amber, w(2, 'BeiDou')], ['NavIC', 'India · ISRO', '🇮🇳', C.forest, w(3, 'NavIC')],
  ];
  const multi = ip(f, [c(5), c(5) + 30], [0, 1]);
  const bars = ip(f, [c(6), c(6) + 50], [0, 1]);
  return (
    <AbsoluteFill>
      {/* constellation cards (row), NavIC highlighted */}
      {sys.map(([n, ctry, flag, col, a], i) => {
        const o = pop(f, a);
        const isN = i === 4;
        const hl = isN ? ip(f, [c(4), c(4) + 14], [0, 1]) : 0;
        const y = 220 - (isN ? hl * 30 : 0) + multi * 0;
        return (
          <Card key={n} x={80 + i * 360} y={y} w={330} h={isN ? 360 + hl * 170 : 360} o={o * (1 - 0.5 * multi * (isN ? 0 : 0))} border={col} bg={isN && hl > 0.5 ? '#EEF7EF' : '#FFFBF0'}>
            <div style={{fontSize: 90, textAlign: 'center'}}>{flag}</div>
            <T s={isN ? 60 : 52} w={800} head c={col} style={{textAlign: 'center'}}>{n}</T>
            <T s={34} w={600} style={{textAlign: 'center'}}>{ctry}</T>
            <div style={{display: 'flex', justifyContent: 'center', gap: 4, marginTop: 10}}>{Array.from({length: isN ? 3 : 5}).map((_, k) => <span key={k} style={{fontSize: 30, opacity: 0.5 + 0.5 * Math.abs(Math.sin(f / 20 + k))}}>🛰️</span>)}</div>
            {isN && hl > 0 && <div style={{opacity: hl, marginTop: 18, textAlign: 'center'}}><T s={30} w={700} c={C.forest}>India और आसपास के</T><T s={30} w={700} c={C.forest}>इलाके के लिए खास</T></div>}
          </Card>
        );
      })}
      {/* multi-system phone */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, opacity: multi}}>
        <svg width={1920} height={440} style={{position: 'absolute', left: 0, top: 0}}>
          {sys.map(([n, , , col], i) => <line key={n} x1={245 + i * 360} y1={-30} x2={960} y2={250} stroke={col} strokeWidth={5} strokeDasharray="12 10" strokeDashoffset={-f * 2} />)}
        </svg>
        <div style={{position: 'absolute', left: 900, top: 220, fontSize: 120}}>📱</div>
      </div>
      <Card x={1240} y={760} w={600} o={pop(f, c(6))} pad={22} border={C.forest}>
        <T s={38} w={800} head>ज़्यादा Satellites =</T>
        {([['⚡ जल्दी', 0], ['🎯 Accurate', 1]] as [string, number][]).map(([t, k]) => (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 8}}>
            <T s={36} w={700} style={{width: 220}}>{t}</T>
            <div style={{flex: 1, height: 24, borderRadius: 12, background: C.paper2}}><div style={{height: '100%', width: `${(30 + 70 * bars) * (k ? 0.95 : 1)}%`, borderRadius: 12, background: C.forest}} /></div>
          </div>
        ))}
      </Card>
      <div style={{position: 'absolute', left: 140, top: 820, opacity: pop(f, c(4)) * (1 - multi * 0)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Badge e="🚀" size={100} ring={C.forest} /><T s={44} w={800} head>NavIC = ISRO का System</T></div>
      </div>
      <Note f={f} a={c(1)} z={c(2) - 2}>दुनिया में कई Satellite Navigation Systems</Note>
      <Chapter id="s5" f={f} dur={dur} accent={C.forest} />
    </AbsoluteFill>
  );
};
