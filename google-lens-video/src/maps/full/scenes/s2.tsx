import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ip} from '../../../anim';
import {Camera, City, Pin} from '../../world';
import {loc} from '../tl';
import {Badge, C, Card, Chapter, lerp, Note, pop, T} from '../kit';

/** Chapter 1 – who uses Maps, since 2005, the 3 big jobs */
export const S2: React.FC<{f: number}> = ({f}) => {
  const {c, w, dur} = loc('s2');
  const mapO = Math.min(1, ip(f, [0, 20], [0, 1])) * ip(f, [c(4) - 12, c(4) + 6], [1, 0.12]);
  const users: [number, number, string, string, number][] = [[820, 610, '🛺', 'Auto', w(2, 'Auto')], [1400, 1150, '🛵', 'Delivery', w(2, 'Delivery')], [1050, 470, '🧳', 'Tourist', w(2, 'Tourist')]];
  const jobs: [string, string, string, number][] = [['🗺️', 'Map बनाना', 'और Update रखना', w(5, 'पहला')], ['📍', 'आप कहाँ हैं?', 'Location पता करना', w(6, 'दूसरा')], ['🛣️', 'सबसे अच्छा रास्ता', 'और ETA बताना', w(7, 'तीसरा')]];
  const focus = ip(f, [c(9) - 4, c(9) + 10], [0, 1]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: mapO}}>
        <Camera cx={lerp(f, 0, c(4), 1250, 1150)} cy={820} z={lerp(f, 0, c(4), 0.62, 0.7)}>
          <City />
          {users.map(([x, y, e, , at]) => <Pin key={e} p={[x, y]} emoji={e} color={C.forest} drop={pop(f, at)} />)}
        </Camera>
      </AbsoluteFill>
      {users.map(([, , e, t, at], i) => (
        <div key={t} style={{position: 'absolute', left: 120 + i * 300, top: 830, opacity: pop(f, at, c(3)), display: 'flex', alignItems: 'center', gap: 14}}>
          <Badge e={e} size={90} /><T s={40} w={700} head>{t}</T>
        </div>
      ))}
      {/* since 2005 */}
      <Card x={1240} y={760} w={560} o={pop(f, w(3, 'दो'), c(4))}>
        <T s={30} c={C.inkSoft} w={700}>शुरुआत</T>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}><T s={110} head w={800} c={C.terracotta}>2005</T><T s={44} w={700}>→ आज</T></div>
        <div style={{height: 14, borderRadius: 7, background: C.paper2, marginTop: 6, overflow: 'hidden'}}><div style={{height: '100%', width: `${ip(f, [w(3, 'लगातार'), w(3, 'लगातार') + 40], [5, 100])}%`, background: C.forest}} /></div>
      </Card>
      {/* 3 jobs */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: pop(f, w(4, 'तीन'), dur)}}>
        <T s={66} head w={800}>Google Maps के <span style={{color: C.terracotta}}>3 बड़े काम</span></T>
      </div>
      {jobs.map(([e, t, sub, at], i) => {
        const o = pop(f, at);
        const dim = i === 0 ? 1 : 1 - 0.6 * focus;
        return (
          <Card key={t} x={130 + i * 570} y={440} w={520} h={400} o={o * dim} rot={[-2, 1, 2][i]} border={i === 0 && focus > 0.5 ? C.terracotta : C.ink}>
            <div style={{position: 'absolute', right: 26, top: 18, fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 90, color: C.paper2}}>{i + 1}</div>
            <Badge e={e} size={130} ring={[C.terracotta, C.route, C.forest][i]} />
            <T s={56} head w={800} style={{marginTop: 26}}>{t}</T>
            <T s={38} w={500} c={C.inkSoft}>{sub}</T>
          </Card>
        );
      })}
      <Note f={f} a={w(8, 'अलग-अलग')} z={c(9) - 4}>हर काम के पीछे अलग Technology</Note>
      <Note f={f} a={c(9) + 6} z={dur} color={C.terracotta}>पहला सवाल: Map बनता कैसे है?</Note>
      <Chapter id="s2" f={f} dur={dur} />
    </AbsoluteFill>
  );
};
