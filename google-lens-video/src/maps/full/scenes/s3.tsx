import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {at, Camera, City, ROADS} from '../../world';
import {loc} from '../tl';
import {Arrow, Badge, C, Card, Chapter, lerp, Note, pop, T} from '../kit';

const win = (f: number, a: number, z: number) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));

/** Street View style car (side view) with a camera mast */
const Car: React.FC<{x: number; y: number; flash: number}> = ({x, y, flash}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    <svg width={360} height={260} viewBox="0 0 360 260" style={{overflow: 'visible'}}>
      <rect x={168} y={10} width={14} height={90} fill={C.ink} />
      <circle cx={175} cy={22} r={30} fill="#fff" stroke={C.ink} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={175 + 18 * Math.cos(k * 1.05)} cy={22 + 18 * Math.sin(k * 1.05)} r={6} fill={C.route} />)}
      <circle cx={175} cy={22} r={30 + flash * 60} fill="none" stroke="#FFD27A" strokeWidth={6} opacity={1 - flash} />
      <path d="M 20 190 L 40 130 Q 60 100 110 100 L 250 100 Q 290 100 310 140 L 340 160 Q 350 170 350 190 Z" fill={C.route} stroke={C.ink} strokeWidth={5} />
      <path d="M 70 130 Q 85 112 115 112 L 165 112 L 165 140 L 62 140 Z M 180 112 L 245 112 Q 270 112 285 140 L 180 140 Z" fill="#CFE6F5" stroke={C.ink} strokeWidth={4} />
      <circle cx={90} cy={195} r={30} fill={C.ink} /><circle cx={90} cy={195} r={12} fill="#ddd" />
      <circle cx={280} cy={195} r={30} fill={C.ink} /><circle cx={280} cy={195} r={12} fill="#ddd" />
    </svg>
  </div>
);

export const S3: React.FC<{f: number}> = ({f}) => {
  const {c, e, w, dur} = loc('s3');
  // part A (lines 1-4): photos from above
  const A = win(f, 0, c(5));
  const scan = ip(f, [w(1, 'ऊपर'), c(3)], [0, 1]);
  const plane = ip(f, [w(2, 'हवाई'), c(4)], [-200, 2100]);
  // part B (5-8): Street View car + sign reading
  const B = win(f, c(5) - 6, c(9));
  const drive = ip(f, [c(5), e(7)], [-380, 1300]);
  const flash = ((f - c(6)) % 22) / 22;
  // part C (9-13): other sources → digital map
  const Cc = win(f, c(9) - 6, c(14));
  // part D (14-19): tiles + zoom
  const D = win(f, c(14) - 6, c(20));
  // part E (20-21): vector vs raster
  const E = win(f, c(20) - 6, dur + 20);
  const zoomLv = f < w(18, 'Zoom') ? 0 : f < w(19, 'Zoom') ? 1 : f < w(19, 'In') ? 2 : 3;
  return (
    <AbsoluteFill>
      {/* A: aerial photo – the city map in "photo" colours, revealed by a satellite scan */}
      {A > 0 && (
        <AbsoluteFill style={{opacity: A}}>
          <div style={{position: 'absolute', left: 160, top: 170, width: 1600, height: 780, borderRadius: 30, overflow: 'hidden', border: `4px solid ${C.ink}`}}>
            <div style={{position: 'absolute', inset: 0, background: '#6E7F5A'}} />
            <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - scan) * 100}% 0 0)`, filter: 'saturate(0.55) contrast(1.15) sepia(0.35) hue-rotate(40deg) brightness(0.8)'}}>
              <Camera cx={1200} cy={760} z={0.72} vw={1600} vh={780}><City labels={0} /></Camera>
            </div>
            <div style={{position: 'absolute', left: `${scan * 100}%`, top: 0, bottom: 0, width: 8, background: '#FFD27A', boxShadow: '0 0 30px #FFD27A', opacity: scan < 1 ? 1 : 0}} />
            <div style={{position: 'absolute', left: plane, top: 90, fontSize: 90, transform: 'rotate(10deg)'}}>✈️</div>
            {/* labels missing: question marks on roads (line 4) */}
            {ROADS.slice(0, 3).map((r, i) => {
              const p = at(r.pts, 0.45); const o = pop(f, w(4, 'नाम') + i * 6);
              return <div key={i} style={{position: 'absolute', left: (p[0] - 1200) * 0.72 + 800 - 40, top: (p[1] - 760) * 0.72 + 390 - 50, width: 80, height: 80, borderRadius: 40, background: C.terracotta, color: '#fff', fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 56, textAlign: 'center', lineHeight: '86px', opacity: o, transform: `scale(${o})`}}>?</div>;
            })}
          </div>
          <div style={{position: 'absolute', left: 1500, top: 120, fontSize: 120, transform: `translateX(${(1 - pop(f, w(1, 'ऊपर'))) * 300}px)`}}>🛰️</div>
          <Card x={200} y={820} w={980} o={pop(f, c(3))} pad={22}><T s={42} w={700}>🛣️ सड़कें · 🏢 इमारतें · 🌊 नदियाँ · 🌾 खेत · 🌳 Parks</T></Card>
          <Card x={1220} y={820} w={520} o={pop(f, w(4, 'नाम'))} pad={22} border={C.terracotta}><T s={40} w={700} c={C.terracotta}>सड़क का नाम? ❌</T></Card>
        </AbsoluteFill>
      )}
      {/* B: Street View car */}
      {B > 0 && (
        <AbsoluteFill style={{opacity: B}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 640, height: 170, background: '#8B93A6'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 718, height: 12, backgroundImage: 'repeating-linear-gradient(90deg, #fff 0 60px, transparent 60px 120px)'}} />
          {/* shop facades */}
          {['Kiran Electronics', 'Sharma General Store', 'City Medical', 'Lake View Colony'].map((t, i) => (
            <div key={t} style={{position: 'absolute', left: 60 + i * 470, top: 300, width: 420, height: 340, background: ['#E9C9A0', '#CFE0C3', '#D7D3EC', '#F0D4C4'][i], border: `4px solid ${C.ink}`, borderBottom: 'none'}}>
              <div style={{margin: 18, padding: '10px 0', background: C.ink, color: '#fff', textAlign: 'center', fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 32, borderRadius: 8,
                outline: f > w(8, 'Signboards') + i * 8 ? `5px solid ${C.amber}` : 'none', outlineOffset: 6}}>{t}</div>
              <div style={{position: 'absolute', left: 30, right: 30, bottom: 0, height: 150, background: 'rgba(31,42,68,0.18)', borderRadius: '8px 8px 0 0'}} />
              <div style={{position: 'absolute', right: 18, top: 100, padding: '4px 12px', background: '#fff', border: `3px solid ${C.ink}`, borderRadius: 8, fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 26}}>#{12 + i * 7}</div>
            </div>
          ))}
          <Car x={drive} y={560} flash={f > c(6) ? flash : 1} />
          {/* GPS pins dropped along the drive (line 7) */}
          {[0, 1, 2, 3, 4].map((k) => {
            const x = 140 + k * 360; const o = f > c(7) && drive > x - 300 ? 1 : 0;
            return <div key={k} style={{position: 'absolute', left: x, top: 860, opacity: o, fontFamily: "'Mukta'", fontWeight: 700, fontSize: 26, color: C.ink}}>📍 {(18.52 + k * 0.001).toFixed(3)}, 73.85</div>;
          })}
          <Card x={1240} y={130} w={600} o={pop(f, w(8, 'Software'), c(9))} pad={22} border={C.amber}>
            <T s={30} w={700} c={C.inkSoft}>Software ने पढ़ा:</T>
            <T s={36} w={700}>“Kiran Electronics” · “#12” · “Sharma General Store”</T>
          </Card>
          <Card x={70} y={130} w={620} o={pop(f, c(5) + 10, c(8))} pad={22}><T s={42} w={800} head>📷 Street View Car</T><T s={32} w={500} c={C.inkSoft}>360° Cameras + GPS + Sensors</T></Card>
        </AbsoluteFill>
      )}
      {/* C: other sources → digital map */}
      {Cc > 0 && (
        <AbsoluteFill style={{opacity: Cc}}>
          {([['🛰️', 'Satellite + Aerial', 170, c(9)], ['🚗', 'Street View', 400, c(9) + 8], ['🏛️', 'Government Data', 630, w(9, 'Government')], ['👥', 'Users', 860, w(10, 'Users')]] as [string, string, number, number][]).map(([em, t, y, a]) => (
            <React.Fragment key={t}>
              <div style={{position: 'absolute', left: 120, top: y - 20, display: 'flex', alignItems: 'center', gap: 22, opacity: pop(f, a)}}><Badge e={em} size={100} /><T s={44} w={800} head>{t}</T></div>
              <Arrow a={[640, y + 30]} b={[1180, 560]} p={ip(f, [c(13), c(13) + 20], [0, 1])} color={C.forest} curve={0.08} />
            </React.Fragment>
          ))}
          <Card x={620} y={160} w={540} o={pop(f, w(9, 'Pin'), c(11))} pad={20}><T s={36} w={700}>📮 PIN 411001 · 🛣️ MG Road · ┅ सीमाएँ</T></Card>
          <Card x={620} y={420} w={560} o={pop(f, c(11), c(13))} pad={22} border={C.forest}>
            <T s={30} w={700} c={C.forest}>+ नई जगह जोड़ी गई</T>
            <T s={44} w={800} head>🏪 Sharma General Store</T>
            <T s={34} w={600}>⭐ 4.5 · 📷 12 Photos · ✍️ 38 Reviews</T>
          </Card>
          <Card x={620} y={700} w={560} o={pop(f, c(12), c(13))} pad={22} border={C.red}><T s={40} w={800} c={C.red}>🚧 Report: सड़क बंद है</T></Card>
          <Card x={1200} y={340} w={600} h={440} o={pop(f, w(13, 'Digital'))} border={C.forest}>
            <div style={{position: 'absolute', inset: 22, borderRadius: 16, overflow: 'hidden'}}><Camera cx={1150} cy={760} z={0.22} vw={550} vh={390}><City labels={0} /></Camera></div>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: -70, textAlign: 'center'}}><T s={46} w={800} head c={C.forest}>Digital Map 🗺️</T></div>
          </Card>
        </AbsoluteFill>
      )}
      {/* D: tiles */}
      {D > 0 && (
        <AbsoluteFill style={{opacity: D}}>
          <div style={{position: 'absolute', left: 140, top: 190, width: 840, height: 760, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8}}>
            {Array.from({length: 36}).map((_, i) => {
              const r = Math.floor(i / 6), k = i % 6, inView = r >= 1 && r <= 4 && k >= 1 && k <= 4;
              const split = pop(f, w(16, 'चौकोर') + (r + k) * 2);
              const dl = inView ? pop(f, w(17, 'Download') + (r + k) * 3) : 0;
              return <div key={i} style={{position: 'relative', borderRadius: 8, overflow: 'hidden', border: `3px solid ${dl > 0.5 ? C.forest : C.roadEdge}`, opacity: 0.35 + 0.65 * split, background: C.block}}>
                <div style={{position: 'absolute', inset: 0, opacity: f < w(17, 'Download') ? 1 : 0.25 + 0.75 * dl}}><Camera cx={(k + 0.5) * 400} cy={(r + 0.5) * 250} z={0.33} vw={134} vh={120}><City labels={0} /></Camera></div>
                {dl > 0.5 && <div style={{position: 'absolute', right: 6, top: 4, fontSize: 26}}>⬇️</div>}
              </div>;
            })}
          </div>
          {/* phone screen viewport */}
          <div style={{position: 'absolute', left: 140 + 140 + 4, top: 190 + 127, width: 560 - 8, height: 507, border: `8px solid ${C.route}`, borderRadius: 18, opacity: pop(f, c(17))}} />
          <Card x={1060} y={190} w={720} o={pop(f, c(15))} border={C.terracotta}><T s={72} w={800} head c={C.terracotta}>Map Tiles 🧩</T><T s={38} w={500}>छोटे चौकोर टुकड़े · सिर्फ़ Screen वाले Download</T></Card>
          {/* zoom pyramid */}
          <div style={{position: 'absolute', left: 1080, top: 470, opacity: pop(f, c(18))}}>
            {[1, 2, 4, 8].map((n, lv) => (
              <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18, opacity: lv <= zoomLv ? 1 : 0.3}}>
                <div style={{width: 140, fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 34, color: lv === zoomLv ? C.terracotta : C.ink}}>Zoom {lv * 5 + 3}</div>
                <div style={{display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 2, width: 96, height: 96}}>{Array.from({length: n * n}).map((_, i) => <div key={i} style={{background: lv === zoomLv ? C.terracotta : C.roadEdge}} />)}</div>
                <T s={34} w={600}>{['🇮🇳 पूरा देश', '🏙️ शहर', '🏘️ मोहल्ला', '🏠 आपकी गली'][lv]}</T>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}
      {/* E: raster vs vector */}
      {E > 0 && (
        <AbsoluteFill style={{opacity: E}}>
          {[0, 1].map((k) => {
            const rot = ip(f, [c(21), c(21) + 40], [0, 18]) + ip(f, [c(21) + 40, c(21) + 80], [0, -18]);
            const zoom = 1 + 0.6 * ip(f, [c(21) + 10, c(21) + 50], [0, 1]);
            return (
              <Card key={k} x={150 + k * 860} y={200} w={760} h={600} border={k ? C.forest : C.red}>
                <div style={{position: 'absolute', inset: 24, borderRadius: 16, overflow: 'hidden', background: C.paper}}>
                  <div style={{position: 'absolute', inset: 0, transform: `rotate(${rot}deg) scale(${zoom})`, filter: k ? 'none' : 'blur(1.6px)', imageRendering: 'pixelated'}}>
                    <Camera cx={900} cy={650} z={0.55} vw={700} vh={540}><City /></Camera>
                  </div>
                  {!k && <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)', backgroundSize: '14px 14px'}} />}
                </div>
                <div style={{position: 'absolute', left: 0, right: 0, bottom: -86, textAlign: 'center'}}><T s={48} w={800} head c={k ? C.forest : C.red}>{k ? '✅ Vector: Lines + Shapes' : '❌ Photo (Raster): धुंधला'}</T></div>
              </Card>
            );
          })}
        </AbsoluteFill>
      )}
      <Note f={f} a={w(21, 'Data')} z={dur}>Text साफ़ · Data कम खर्च</Note>
      <Chapter id="s3" f={f} dur={dur} />
    </AbsoluteFill>
  );
};
