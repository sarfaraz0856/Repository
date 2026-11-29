import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {Camera, City, C as WC} from '../../world';
import {loc} from '../tl';
import {Badge, C, Card, Chapter, Note, pop, T} from '../kit';

const win = (f: number, a: number, z: number) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));
const Ripple: React.FC<{x: number; y: number; f: number; col: string; max?: number}> = ({x, y, f, col, max = 160}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    {[0, 1, 2].map((k) => { const p = ((f + k * 20) % 60) / 60; return <circle key={k} cx={x} cy={y} r={20 + p * max} fill="none" stroke={col} strokeWidth={5} opacity={1 - p} />; })}
  </svg>
);

export const S6: React.FC<{f: number}> = ({f}) => {
  const {c, w, dur} = loc('s6');
  const A = win(f, 0, c(4));
  const B = win(f, c(4) - 6, c(9));
  const D = win(f, c(9) - 6, c(11));
  const E = win(f, c(11) - 6, dur + 20);
  const wifiOn = f > c(6) - 4;
  const acc = f < c(13) ? 70 : f < w(13, 'बड़ा') ? ip(f, [c(13), c(13) + 20], [70, 30]) : ip(f, [w(13, 'बड़ा'), w(13, 'बड़ा') + 20], [30, 150]);
  const beamA = -40 + 25 * Math.sin(f / 25);
  return (
    <AbsoluteFill>
      {A > 0 && (
        <AbsoluteFill style={{opacity: A}}>
          {/* urban canyon */}
          {[[240, 260, 230], [520, 180, 200], [1200, 220, 220], [1460, 300, 260]].map(([x, top, wd], i) => (
            <div key={i} style={{position: 'absolute', left: x, top, width: wd, bottom: 120, background: ['#C9B79A', '#B7A98F', '#C2B59C', '#AE9F85'][i], border: `4px solid ${C.ink}`, borderBottom: 'none', backgroundImage: 'linear-gradient(rgba(255,255,255,0.35) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.35) 2px, transparent 2px)', backgroundSize: '40px 50px'}} />
          ))}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: '#8B93A6'}} />
          <div style={{position: 'absolute', left: 880, top: 120, fontSize: 110}}>🛰️</div>
          {[[-200, 1], [0, 0], [200, 1]].map(([dx, blocked], i) => (
            <svg key={i} width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
              <line x1={940} y1={230} x2={940 + dx * (blocked ? 1.6 : 1)} y2={blocked ? 560 : 860} stroke={blocked ? C.red : C.amber} strokeWidth={6} strokeDasharray="14 10" opacity={pop(f, w(2, 'Signal'))} />
              {blocked ? <text x={940 + dx * 1.6} y={600} fontSize={60} textAnchor="middle" opacity={pop(f, w(2, 'कमज़ोर'))}>❌</text> : null}
            </svg>
          ))}
          <div style={{position: 'absolute', left: 900, top: 840, fontSize: 90}}>📱</div>
          <Card x={1500} y={160} w={360} o={pop(f, w(2, 'कमज़ोर'))} pad={20} border={C.red}><T s={36} w={800} head c={C.red}>GPS Signal</T><div style={{display: 'flex', gap: 8, alignItems: 'flex-end', height: 70}}>{[1, 2, 3, 4].map((k) => <div key={k} style={{width: 34, height: k * 16, background: k <= 1 ? C.red : C.paper2, borderRadius: 4}} />)}</div></Card>
          <Note f={f} a={c(3)} z={c(4) - 2}>तब Phone दूसरे तरीके use करता है</Note>
        </AbsoluteFill>
      )}
      {B > 0 && (
        <AbsoluteFill style={{opacity: B}}>
          <AbsoluteFill style={{opacity: 0.35}}><Camera cx={1100} cy={760} z={0.62}><City labels={0} /></Camera></AbsoluteFill>
          {/* towers */}
          {([[380, 330], [1500, 360], [940, 900]] as [number, number][]).map(([x, y], i) => (
            <React.Fragment key={i}>
              <Ripple x={x} y={y} f={f + i * 10} col={C.terracotta} max={120} />
              <div style={{position: 'absolute', left: x - 50, top: y - 70, fontSize: 100, opacity: pop(f, c(4) + i * 6)}}>📡</div>
            </React.Fragment>
          ))}
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
            <circle cx={960} cy={560} r={ip(f, [c(5), c(5) + 30], [0, 260])} fill={C.terracotta} fillOpacity={0.1} stroke={C.terracotta} strokeWidth={5} strokeDasharray="16 12" />
            <circle cx={960} cy={560} r={ip(f, [w(8, 'Match'), w(8, 'Match') + 30], [0, 90])} fill={C.route} fillOpacity={0.16} stroke={C.route} strokeWidth={5} />
          </svg>
          {/* Wi-Fi routers */}
          {wifiOn && ([[700, 450], [1180, 470], [880, 700], [1100, 680]] as [number, number][]).map(([x, y], i) => (
            <React.Fragment key={i}>
              <Ripple x={x} y={y} f={f + i * 15} col={C.route} max={70} />
              <div style={{position: 'absolute', left: x - 34, top: y - 40, fontSize: 60, opacity: pop(f, w(6, 'Wi-Fi') + i * 5)}}>📶</div>
            </React.Fragment>
          ))}
          <div style={{position: 'absolute', left: 920, top: 500, fontSize: 80}}>📱</div>
          <Card x={60} y={170} w={540} o={pop(f, c(4))} pad={20} border={C.terracotta}><T s={42} w={800} head>📡 Mobile Towers</T><T s={32} w={600} c={C.inkSoft}>मोटा-मोटा अंदाज़ा</T></Card>
          <Card x={1320} y={600} w={540} o={pop(f, w(6, 'Wi-Fi'))} pad={20} border={C.route}><T s={42} w={800} head>📶 Wi-Fi Networks</T><T s={32} w={600} c={C.inkSoft}>Connect न हों, तब भी</T></Card>
          <Card x={1320} y={800} w={540} o={pop(f, w(8, 'Database'))} pad={20}>
            <T s={30} w={700} c={C.inkSoft}>🗄️ Database Match</T>
            <T s={32} w={700}>“SharmaStore_WiFi” → Kiran Market के पास ✓</T>
          </Card>
        </AbsoluteFill>
      )}
      {D > 0 && (
        <AbsoluteFill style={{opacity: D}}>
          <Card x={240} y={260} w={640} h={560} o={pop(f, c(9))} border={C.terracotta}>
            <T s={50} w={800} head style={{textAlign: 'center'}}>🧭 Compass</T>
            <svg width={580} height={360} viewBox="-180 -180 360 360" style={{display: 'block', margin: '10px auto 0'}}>
              <circle r={150} fill="#fff" stroke={C.ink} strokeWidth={6} />
              {['N', 'E', 'S', 'W'].map((d, k) => <text key={d} x={115 * Math.sin(k * Math.PI / 2)} y={-115 * Math.cos(k * Math.PI / 2) + 14} fontSize={40} fontWeight={800} textAnchor="middle" fill={d === 'N' ? C.red : C.ink}>{d}</text>)}
              <g transform={`rotate(${30 * Math.sin(f / 18) + 20})`}><path d="M 0 -110 L 18 0 L 0 20 L -18 0 Z" fill={C.red} /><path d="M 0 110 L 18 0 L -18 0 Z" fill={C.inkSoft} /></g>
            </svg>
            <T s={34} w={600} style={{textAlign: 'center'}}>आपका मुँह किस दिशा में</T>
          </Card>
          <Card x={1040} y={260} w={640} h={560} o={pop(f, w(10, 'Accelerometer'))} border={C.forest}>
            <T s={50} w={800} head style={{textAlign: 'center'}}>📈 Accelerometer</T>
            <svg width={580} height={300} style={{display: 'block', margin: '20px auto 0'}}>
              <path d={Array.from({length: 58}).map((_, k) => `${k ? 'L' : 'M'} ${k * 10} ${150 + (f % 120 < 70 ? 70 * Math.sin((k + f) / 3) : 4 * Math.sin(k))}`).join(' ')} stroke={C.forest} strokeWidth={6} fill="none" />
            </svg>
            <T s={38} w={700} style={{textAlign: 'center'}}>{f % 120 < 70 ? '🚶 चल रहे हैं' : '🧍 रुके हुए हैं'}</T>
          </Card>
        </AbsoluteFill>
      )}
      {E > 0 && (
        <AbsoluteFill style={{opacity: E}}>
          <Camera cx={720} cy={1150} z={1.6}>
            <City />
            <svg width={2400} height={1500} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <path d={`M 608 1150 L ${608 + 260 * Math.cos(((beamA - 90 - 22) * Math.PI) / 180)} ${1150 + 260 * Math.sin(((beamA - 90 - 22) * Math.PI) / 180)} A 260 260 0 0 1 ${608 + 260 * Math.cos(((beamA - 90 + 22) * Math.PI) / 180)} ${1150 + 260 * Math.sin(((beamA - 90 + 22) * Math.PI) / 180)} Z`} fill={WC.route} opacity={0.25 * pop(f, c(14))} />
              <circle cx={608} cy={1150} r={acc} fill={WC.route} opacity={0.16} stroke={WC.route} strokeWidth={2} strokeOpacity={0.5} />
              <circle cx={608} cy={1150} r={24 + ((f % 45) / 45) * 30} fill="none" stroke={WC.route} strokeWidth={4} opacity={0.5 * (1 - (f % 45) / 45)} />
              <circle cx={608} cy={1150} r={26} fill="#fff" /><circle cx={608} cy={1150} r={18} fill={WC.route} />
            </svg>
          </Camera>
          <Card x={1230} y={170} w={620} o={pop(f, c(11))} pad={22}><T s={46} w={800} head>🔵 नीला Dot</T><T s={32} w={600} c={C.inkSoft}>GPS + Towers + Wi-Fi + Sensors</T></Card>
          <Card x={1230} y={400} w={620} o={pop(f, c(12))} pad={22} border={C.route}>
            <T s={38} w={800} head>हल्का नीला गोला = Accuracy</T>
            <T s={34} w={700} c={C.forest} style={{opacity: pop(f, c(13))}}>छोटा गोला → पक्की Location ✓</T>
            <T s={34} w={700} c={C.red} style={{opacity: pop(f, w(13, 'बड़ा'))}}>बड़ा गोला → Phone Confused 🤔</T>
          </Card>
          <Card x={1230} y={700} w={620} o={pop(f, c(14))} pad={22} border={C.terracotta}><T s={38} w={800} head>🔦 Beam = Phone की दिशा</T></Card>
        </AbsoluteFill>
      )}
      <Chapter id="s6" f={f} dur={dur} />
    </AbsoluteFill>
  );
};
