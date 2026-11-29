import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {BlueDot, Camera, City} from '../../world';
import {loc} from '../tl';
import {Arrow, Badge, C, Card, Chapter, Note, pop, T} from '../kit';

const win = (f: number, a: number, z: number) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));

export const Earth: React.FC<{x: number; y: number; r: number; f: number; sats?: number; orbit?: number}> = ({x, y, r, f, sats = 8, orbit = 1.75}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    {[0, 60, 120].map((rot, k) => <ellipse key={k} cx={x} cy={y} rx={r * orbit} ry={r * orbit * 0.38} fill="none" stroke={C.inkSoft} strokeWidth={2.5} strokeDasharray="10 10" transform={`rotate(${rot - 20} ${x} ${y})`} opacity={0.6} />)}
    <circle cx={x} cy={y} r={r} fill="#7FB8D0" stroke={C.ink} strokeWidth={5} />
    <path d={`M ${x - r * 0.6} ${y - r * 0.5} q ${r * 0.3} ${-r * 0.2} ${r * 0.55} ${r * 0.05} t ${r * 0.2} ${r * 0.4} q ${-r * 0.4} ${r * 0.3} ${-r * 0.65} ${r * 0.05} z`} fill={C.park} stroke={C.ink} strokeWidth={3} />
    <path d={`M ${x + r * 0.15} ${y + r * 0.1} q ${r * 0.35} ${-r * 0.15} ${r * 0.55} ${r * 0.15} q ${-r * 0.05} ${r * 0.4} ${-r * 0.4} ${r * 0.45} q ${-r * 0.25} ${-r * 0.3} ${-r * 0.15} ${-r * 0.6} z`} fill={C.park} stroke={C.ink} strokeWidth={3} />
    {Array.from({length: sats}).map((_, i) => {
      const k = i % 3, a = (i / sats) * Math.PI * 2 + f / 90 * (k + 1) * 0.5;
      const ex = r * orbit * Math.cos(a), ey = r * orbit * 0.38 * Math.sin(a), rot = ((k * 60 - 20) * Math.PI) / 180;
      const sx = x + ex * Math.cos(rot) - ey * Math.sin(rot), sy = y + ex * Math.sin(rot) + ey * Math.cos(rot);
      return <text key={i} x={sx} y={sy + 16} fontSize={46} textAnchor="middle">🛰️</text>;
    })}
  </svg>
);

export const S4: React.FC<{f: number}> = ({f}) => {
  const {c, e, w, dur} = loc('s4');
  const A = win(f, 0, c(5));
  const B = win(f, c(5) - 6, c(7));
  const Cc = win(f, c(7) - 6, c(11));
  const D = win(f, c(11) - 6, c(16));
  const E = win(f, c(16) - 6, c(19));
  const F = win(f, c(19) - 6, dur + 20);
  const travel = ip(f, [w(8, 'Speed'), e(8)], [0, 1], (t) => t);
  // trilateration circles (screen space over a faded map)
  const dot: [number, number] = [980, 620];
  const circles: [number, number, number, string, number][] = [[640, 330, 445, C.terracotta, c(11)], [1420, 360, 512, C.forest, c(12)], [1060, 1040, 428, C.route, c(13)]];
  return (
    <AbsoluteFill>
      {A > 0 && (
        <AbsoluteFill style={{opacity: A}}>
          <Earth x={640} y={600} r={250} f={f} />
          <Card x={1180} y={200} w={640} o={pop(f, c(2))} border={C.route}><T s={70} w={800} head c={C.route}>GPS</T><T s={38} w={600}>Global Positioning System</T></Card>
          <Card x={1180} y={460} w={640} o={pop(f, w(3, 'बीस'))} pad={22}><T s={44} w={800} head>↕ ~20,200 km ऊँचाई</T><T s={40} w={700} c={C.inkSoft}>🛰️ 30+ GPS Satellites</T></Card>
          <Card x={1180} y={700} w={640} o={pop(f, c(4))} pad={22} border={C.forest}><T s={42} w={800} head>🇺🇸 America का System</T><T s={38} w={700} c={C.forest}>पूरी दुनिया के लिए Free</T></Card>
        </AbsoluteFill>
      )}
      {B > 0 && (
        <AbsoluteFill style={{opacity: B}}>
          <div style={{position: 'absolute', left: 230, top: 260, fontSize: 300, transform: `rotate(${Math.sin(f / 30) * 4}deg)`}}>🛰️</div>
          <Card x={240} y={700} w={520} o={pop(f, w(5, 'Atomic'))} pad={22} border={C.amber}><T s={46} w={800} head>⏱️ Atomic Clock</T><T s={34} w={600} c={C.inkSoft}>बहुत ही Accurate Time</T></Card>
          {/* signal message */}
          <Card x={900} y={250} w={860} o={pop(f, w(6, 'Signal'))} border={C.route}>
            <T s={32} w={700} c={C.route}>📡 SIGNAL</T>
            {([['मैं कौन हूँ', 'SAT-07', w(6, 'कौन')], ['मैं कहाँ हूँ', 'Orbit Position', w(6, 'कहाँ')], ['कब भेजा', '08:00:00.000000', w(6, 'Time')]] as [string, string, number][]).map(([k, v, a]) => (
              <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderTop: `2px dashed ${C.roadEdge}`, opacity: pop(f, a)}}>
                <T s={44} w={700}>{k}</T><T s={44} w={800} head c={C.terracotta}>{v}</T>
              </div>
            ))}
          </Card>
        </AbsoluteFill>
      )}
      {Cc > 0 && (
        <AbsoluteFill style={{opacity: Cc}}>
          <div style={{position: 'absolute', left: 140, top: 150, fontSize: 150}}>🛰️</div>
          <div style={{position: 'absolute', left: 1520, top: 640, fontSize: 170}}>📱</div>
          <Arrow a={[300, 300]} b={[1540, 700]} p={1} dash color={C.inkSoft} w={4} />
          {travel > 0 && travel < 1 && <div style={{position: 'absolute', left: 300 + 1240 * travel - 30, top: 300 + 400 * travel - 30, width: 60, height: 60, borderRadius: 30, background: '#FFD27A', boxShadow: '0 0 40px #F2A33A'}} />}
          <Card x={1300} y={420} w={480} o={pop(f, w(7, 'Receiver'))} pad={20}><T s={36} w={800} head>📱 GPS Receiver</T><T s={30} w={600} c={C.inkSoft}>Signals सुनता रहता है</T></Card>
          <Card x={160} y={560} w={760} o={pop(f, c(9))} pad={24}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}><T s={38} w={700}>भेजा</T><T s={38} w={800} head>08:00:00.000000</T></div>
            <div style={{display: 'flex', justifyContent: 'space-between', opacity: pop(f, w(9, 'पहुँचा'))}}><T s={38} w={700}>पहुँचा</T><T s={38} w={800} head>08:00:00.067000</T></div>
            <div style={{display: 'flex', justifyContent: 'space-between', opacity: pop(f, w(10, 'Difference')), borderTop: `3px solid ${C.ink}`, marginTop: 10, paddingTop: 10}}><T s={40} w={800}>फ़र्क</T><T s={40} w={800} head c={C.terracotta}>0.067 सेकंड</T></div>
          </Card>
          <Card x={160} y={860} w={1600} o={pop(f, w(10, 'Calculate'))} pad={20} border={C.forest}>
            <T s={42} w={800} head style={{textAlign: 'center'}}>दूरी = Light की Speed × Time ≈ 3,00,000 km/s × 0.067 s ≈ <span style={{color: C.forest}}>20,100 km</span></T>
          </Card>
        </AbsoluteFill>
      )}
      {D > 0 && (
        <AbsoluteFill style={{opacity: D}}>
          <AbsoluteFill style={{opacity: 0.45}}><Camera cx={1000} cy={720} z={0.75}><City labels={0} /></Camera></AbsoluteFill>
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
            {circles.map(([x, y, r, col, a], i) => {
              const p = ip(f, [a, a + 30], [0, 1], EIO);
              return p > 0 && <g key={i}><circle cx={x} cy={y} r={r * p} fill={col} fillOpacity={0.08} stroke={col} strokeWidth={7} /><text x={x} y={y + 22} fontSize={64} textAnchor="middle">🛰️</text></g>;
            })}
          </svg>
          {f > c(13) + 20 && <Camera cx={960} cy={540} z={1}><BlueDot p={dot} f={f} acc={30} /></Camera>}
          <Card x={1300} y={160} w={560} o={pop(f, c(11))} pad={22}>
            {([['1 Satellite', 'एक बड़ा गोला', c(11)], ['2 Satellites', 'जगह छोटी', c(12)], ['3 Satellites', 'लगभग एक Point', c(13)], ['4th Satellite', '⏱️ Clock की गलती ठीक', c(14)]] as [string, string, number][]).map(([k, v, a]) => (
              <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', opacity: pop(f, a)}}><T s={36} w={800} head>{k}</T><T s={34} w={600}>{v}</T></div>
            ))}
          </Card>
          <Note f={f} a={c(15)} z={c(16) - 4}>Trilateration = दूरी से Position</Note>
        </AbsoluteFill>
      )}
      {E > 0 && (
        <AbsoluteFill style={{opacity: E}}>
          <Card x={260} y={250} w={1400} o={pop(f, c(16))} border={C.red}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around'}}>
              <T s={90} w={800} head c={C.red}>1 µs</T><T s={70} w={800}>गलती</T><T s={80} w={800}>→</T><T s={90} w={800} head c={C.red}>~300 m</T>
            </div>
            <div style={{position: 'relative', height: 60, marginTop: 30, borderRadius: 30, background: C.paper2, overflow: 'hidden'}}>
              <div style={{position: 'absolute', inset: 0, width: `${ip(f, [w(16, 'तीन'), w(16, 'तीन') + 30], [0, 100])}%`, background: `repeating-linear-gradient(90deg, ${C.red} 0 40px, #E86F6F 40px 80px)`}} />
            </div>
            <T s={34} w={600} c={C.inkSoft} style={{marginTop: 14}}>(1 Microsecond = 10 लाखवाँ हिस्सा एक सेकंड का)</T>
          </Card>
          <Card x={260} y={700} w={660} o={pop(f, c(17))} pad={22} border={C.amber}><T s={42} w={800} head>⏱️ Satellites में Atomic Clocks</T><T s={34} w={600}>Time लगातार ठीक किया जाता है</T></Card>
          <Card x={1000} y={700} w={660} o={pop(f, c(18))} pad={22} border={C.forest}><T s={42} w={800} head>☀️ खुले आसमान में</T><T s={40} w={700} c={C.forest}>कुछ Meters तक सही</T></Card>
        </AbsoluteFill>
      )}
      {F > 0 && (
        <AbsoluteFill style={{opacity: F}}>
          <div style={{position: 'absolute', left: 300, top: 180, fontSize: 170}}>🛰️</div>
          <div style={{position: 'absolute', left: 1400, top: 560, fontSize: 170}}>📱</div>
          <Arrow a={[470, 330]} b={[1380, 620]} p={ip(f, [c(20), c(20) + 24], [0, 1])} color={C.forest} w={10} curve={-0.08} />
          <Arrow a={[1380, 720]} b={[470, 420]} p={ip(f, [w(20, 'वापस'), w(20, 'वापस') + 24], [0, 1])} color={C.red} w={10} curve={-0.08} dash />
          <div style={{position: 'absolute', left: 850, top: 310, opacity: pop(f, c(20)), fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 54, color: C.forest}}>✅ Signal</div>
          <div style={{position: 'absolute', left: 820, top: 700, opacity: pop(f, w(20, 'वापस')), fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 54, color: C.red}}>❌ कुछ नहीं</div>
          <Card x={460} y={860} w={1000} o={pop(f, c(21))} pad={20} border={C.route}><T s={44} w={800} head style={{textAlign: 'center'}}>📱 Location आपका Phone खुद निकालता है</T></Card>
          <div style={{position: 'absolute', left: 120, top: 160, opacity: pop(f, c(19))}}><Badge e="➡️" size={110} ring={C.terracotta} /><T s={44} w={800} head style={{marginTop: 10}}>एक तरफ़ा</T></div>
        </AbsoluteFill>
      )}
      <Chapter id="s4" f={f} dur={dur} accent={C.route} />
    </AbsoluteFill>
  );
};
