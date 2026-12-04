import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {EI, EIO, EO, ip} from '../anim';
import {BODY, C, Card, HEAD, Ocean, rnd, T, useWifiFonts, WifiIcon} from './world';
import data from './timeline.json';

type TL = {fps: number; durationInFrames: number; cues: {file: string; from: number; dur: number}[]; beats: Record<string, number>};
const TLD = data as TL;
const b = TLD.beats;

const win = (f: number, a: number, z: number, fi = 14, fo = 14) => Math.min(ip(f, [a, a + fi], [0, 1]), ip(f, [z - fo, z], [1, 0], EIO));
const pop = (f: number, a: number, z = 1e9) => win(f, a, z, 12, 12);

/* ------------------------------------------------------------------ A. laptop + play */
const Laptop: React.FC<{f: number}> = ({f}) => {
  const clickF = b.click;
  const loadEnd = clickF + 12;
  const playing = f >= loadEnd;
  const cur = ip(f, [clickF - 34, clickF - 4], [0, 1], EIO);
  const cx = 1330 + (960 - 1330) * cur, cy = 820 + (470 - 820) * cur;
  const ripple = ip(f, [clickF, clickF + 16], [0, 1]);
  const prog = playing ? ip(f, [loadEnd, loadEnd + 900], [0.02, 0.6], (t) => t) : 0;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {/* desk glow */}
      <div style={{position: 'absolute', left: 260, right: 260, top: 860, height: 220, background: 'radial-gradient(ellipse at 50% 0%, rgba(62,240,216,0.18), rgba(0,0,0,0) 70%)'}} />
      {/* screen bezel */}
      <div style={{position: 'absolute', left: 400, top: 130, width: 1120, height: 690, borderRadius: 28, background: '#0A1424', border: '3px solid #24405E', boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(62,240,216,0.15)'}}>
        <div style={{position: 'absolute', left: 30, top: 30, width: 1060, height: 630, borderRadius: 10, overflow: 'hidden', background: '#0E1B2E'}}>
          {/* top bar of a generic video player */}
          <div style={{height: 54, background: '#101F35', display: 'flex', alignItems: 'center', padding: '0 22px', gap: 12}}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
            <div style={{marginLeft: 20, flex: 1, height: 30, borderRadius: 15, background: '#0A1628', color: C.dim, fontFamily: BODY, fontSize: 18, lineHeight: '30px', paddingLeft: 16}}>🔒 video.kirantravels.in / manali-trip</div>
          </div>
          {/* video area */}
          <div style={{position: 'absolute', left: 0, top: 54, width: 1060, height: 500, overflow: 'hidden'}}>
            <svg width={1060} height={500} viewBox="0 0 1060 500">
              <defs>
                <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB86B" /><stop offset="0.55" stopColor="#FF7A59" /><stop offset="1" stopColor="#5B3A7A" /></linearGradient>
              </defs>
              <rect width={1060} height={500} fill="url(#sky)" />
              <circle cx={530} cy={playing ? 300 - (f - loadEnd) * 0.12 : 300} r={70} fill="#FFE29A" opacity={0.95} />
              {[0, 1, 2].map((k) => <ellipse key={k} cx={((k * 380 + (playing ? (f - loadEnd) * (0.8 + k * 0.3) : 0)) % 1300) - 120} cy={110 + k * 45} rx={110} ry={26} fill="#fff" opacity={0.35} />)}
              <path d="M0 500 L0 330 L150 210 L260 300 L400 160 L560 320 L700 190 L860 310 L960 230 L1060 300 L1060 500 Z" fill="#2B2350" />
              <path d="M0 500 L0 400 L200 300 L360 390 L520 280 L700 400 L880 320 L1060 410 L1060 500 Z" fill="#1A1838" />
            </svg>
            {/* play button / spinner */}
            {!playing && (
              <div style={{position: 'absolute', left: 530 - 70, top: 250 - 70, width: 140, height: 140, borderRadius: 70, background: f >= clickF ? 'rgba(0,0,0,0.35)' : C.coral, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}}>
                {f < clickF ? <svg width={60} height={60}><path d="M18 8 L52 30 L18 52 Z" fill="#fff" /></svg>
                  : <svg width={90} height={90} style={{transform: `rotate(${(f - clickF) * 30}deg)`}}><circle cx={45} cy={45} r={34} stroke="#fff" strokeWidth={8} fill="none" strokeDasharray="150 80" strokeLinecap="round" /></svg>}
              </div>
            )}
          </div>
          {/* controls */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 554, height: 76, background: '#0B1728', padding: '0 26px'}}>
            <div style={{position: 'relative', marginTop: 16, height: 8, borderRadius: 4, background: '#22344F'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${prog * 100}%`, borderRadius: 4, background: C.coral}} />
            </div>
            <div style={{marginTop: 10, fontFamily: BODY, fontSize: 22, color: C.dim, display: 'flex', gap: 24}}>
              <span>{playing ? '❚❚' : '▶'}</span><span>Manali Trip · Day 1</span>
            </div>
          </div>
        </div>
      </div>
      {/* base */}
      <div style={{position: 'absolute', left: 300, top: 820, width: 1320, height: 34, borderRadius: '6px 6px 40px 40px', background: 'linear-gradient(#2A4566, #142236)'}} />
      {/* cursor + ripple */}
      {f >= clickF && f < clickF + 16 && <div style={{position: 'absolute', left: 960 - 90 * ripple, top: 470 - 90 * ripple, width: 180 * ripple, height: 180 * ripple, borderRadius: '50%', border: `4px solid ${C.aqua}`, opacity: 1 - ripple}} />}
      <svg width={46} height={60} style={{position: 'absolute', left: cx, top: cy, opacity: ip(f, [clickF + 30, clickF + 45], [1, 0])}}><path d="M4 4 L4 46 L16 35 L25 55 L33 51 L24 32 L40 32 Z" fill="#fff" stroke="#000" strokeWidth={2.5} /></svg>
    </div>
  );
};

/* ------------------------------------------------------------------ B. planet panorama: server far away, sea between */
const R0 = 2700, CY = 3400;
const surf = (x: number, r = R0) => CY - Math.sqrt(r * r - (x - 960) ** 2);
const cablePts = (() => {
  const p: [number, number][] = [];
  for (let x = 1510; x >= 410; x -= 20) {
    const sea = x > 640 && x < 1300;
    p.push([x, sea ? surf(x, R0 - 70) : surf(x, R0 - 6)]);
  }
  return p;
})();
const polyLen = (p: [number, number][]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const CABLE_LEN = polyLen(cablePts);
const pointAt = (p: [number, number][], u: number): [number, number] => {
  let acc = 0; const L = polyLen(p) * u;
  for (let i = 1; i < p.length; i++) {
    const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (acc + s >= L) { const t = (L - acc) / s; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; }
    acc += s;
  }
  return p[p.length - 1];
};
const pathD = (p: [number, number][]) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');

const Skyline: React.FC<{x: number; y: number; s?: number; lit?: number}> = ({x, y, s = 1, lit = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-90, 70, 34], [-52, 110, 30], [-18, 84, 26], [12, 140, 34], [50, 96, 28], [82, 60, 30]].map(([dx, h, w], i) => (
      <g key={i}>
        <rect x={dx} y={-h} width={w} height={h} fill="#14304D" stroke="#2C5577" strokeWidth={2} />
        {Array.from({length: Math.floor(h / 18)}).map((_, k) => <rect key={k} x={dx + 7} y={-h + 8 + k * 18} width={w - 14} height={6} fill={C.sun} opacity={lit * (rnd(i * 10 + k) > 0.35 ? 0.85 : 0.15)} />)}
      </g>
    ))}
  </g>
);

const Planet: React.FC<{f: number}> = ({f}) => {
  const draw = ip(f, [b.server + 8, b.dive - 10], [0, 1], EIO);
  const km = Math.round(ip(f, [b.km, b.km + 40], [0, 7000], EO) / 100) * 100;
  const city: [number, number] = [430, surf(430)];
  const srv: [number, number] = [1510, surf(1510)];
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
                    <radialGradient id="atm" cx="0.5" cy="1" r="0.75"><stop offset="0.82" stopColor="rgba(62,240,216,0)" /><stop offset="0.9" stopColor="rgba(62,240,216,0.25)" /><stop offset="1" stopColor="rgba(62,240,216,0)" /></radialGradient>
        </defs>
        {/* stars */}
        {Array.from({length: 70}).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 100) * 620} r={0.8 + rnd(i + 3) * 1.6} fill="#fff" opacity={0.2 + 0.6 * Math.abs(Math.sin(f / 30 + i))} />)}
        <circle cx={960} cy={CY} r={R0 + 60} fill="url(#atm)" />
        <circle cx={960} cy={CY} r={R0} fill="#123049" stroke="#2E6A86" strokeWidth={3} />
        <path d={`${pathD(Array.from({length: 34}).map((_, i) => [640 + i * 20, surf(640 + i * 20)] as [number, number]))} ${Array.from({length: 34}).map((_, i) => `L${1300 - i * 20} ${surf(1300 - i * 20, R0 - 150)}`).join(' ')} Z`} fill="#0B5F80" />
        <path d={`M 640 ${surf(640)} Q 970 ${surf(970) - 4} 1300 ${surf(1300)}`} stroke={C.aquaSoft} strokeWidth={3} fill="none" opacity={0.6} strokeDasharray="10 10" strokeDashoffset={-f * 0.6} />
        {/* grid on land */}
        {Array.from({length: 18}).map((_, i) => <circle key={i} cx={960} cy={CY} r={R0 - 40 - i * 40} fill="none" stroke="#2E6A86" strokeWidth={1} opacity={0.25} />)}
        {/* cable */}
        <path d={pathD(cablePts)} stroke={C.aqua} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`${CABLE_LEN * draw} ${CABLE_LEN}`} style={{filter: 'drop-shadow(0 0 8px rgba(62,240,216,0.9))'}} />
        {draw > 0.98 && [0, 1, 2].map((k) => { const p = pointAt(cablePts, ((f * 0.02 + k / 3) % 1)); return <circle key={k} cx={p[0]} cy={p[1]} r={9} fill="#fff" style={{filter: 'drop-shadow(0 0 10px #3EF0D8)'}} />; })}
        <Skyline x={city[0]} y={city[1] + 4} s={0.9} />
        {/* data centre */}
        <g transform={`translate(${srv[0] - 70} ${srv[1] - 120})`} opacity={pop(f, b.server - 6)}>
          <rect width={140} height={120} rx={10} fill="#16324F" stroke={C.coral} strokeWidth={3} />
          {[0, 1, 2, 3].map((k) => <g key={k}><rect x={14} y={12 + k * 26} width={112} height={18} rx={4} fill="#0B1B2E" />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={28 + j * 10} cy={21 + k * 26} r={3} fill={(f + j * 7 + k * 5) % 20 < 10 ? C.aqua : '#1E3A57'} />)}</g>)}
        </g>
        <circle cx={city[0]} cy={city[1] - 150} r={10 + 4 * Math.sin(f / 6)} fill={C.aqua} opacity={pop(f, b.zoom + 30)} />
      </svg>
      <div style={{position: 'absolute', left: city[0] - 160, top: city[1] - 300, width: 320, textAlign: 'center', opacity: pop(f, b.zoom + 30)}}>
        <T head s={44} w={700}>📍 आप यहाँ हैं</T>
      </div>
      <div style={{position: 'absolute', left: srv[0] - 210, top: srv[1] - 260, width: 420, textAlign: 'center', opacity: pop(f, b.server)}}>
        <T head s={44} w={700} c={C.coral}>🖥️ Server</T>
        <T s={28} c={C.dim}>Data Center · वीडियो यहाँ रखा है</T>
      </div>
      <Card x={710} y={120} w={500} o={pop(f, b.km)} accent={C.sun} style={{textAlign: 'center', whiteSpace: 'nowrap'}}>
        <T s={28} c={C.dim}>दूरी</T>
        <T head s={84} w={700} c={C.sun}>≈ {km.toLocaleString('en-IN')} km</T>
      </Card>
      <div style={{position: 'absolute', left: 820, top: surf(970) + 46, width: 300, textAlign: 'center', opacity: pop(f, b.server + 20) * 0.9}}>
        <T head s={34} w={600} c={C.aquaSoft}>🌊 समुद्र</T>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ C. under the sea */
const SURF = 150;
const seaCable: [number, number][] = (() => {
  const p: [number, number][] = [];
  for (let x = 1980; x >= 420; x -= 20) p.push([x, 905 + Math.sin(x / 140) * 18 + (x < 700 ? (700 - x) * 0.05 : 0)]);
  // climb the slope to the landing station
  const pts: [number, number][] = [[400, 930], [360, 700], [320, 460], [280, 260], [240, 150], [210, 112]];
  return p.concat(pts);
})();
const SEA_LEN = polyLen(seaCable);

const UnderSea: React.FC<{f: number}> = ({f}) => {
  const lightOn = f >= b.light - 4;
  const arrived = ip(f, [b.city - 10, b.city + 10], [0, 1]);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {/* sky strip */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: SURF, background: 'linear-gradient(#050E1E, #0C2442)'}} />
      {Array.from({length: 30}).map((_, i) => <div key={i} style={{position: 'absolute', left: rnd(i + 5) * 1920, top: rnd(i + 50) * 110, width: 3, height: 3, borderRadius: 2, background: '#fff', opacity: 0.5}} />)}
      {/* water */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#11607A" /><stop offset="0.45" stopColor="#0A3552" /><stop offset="1" stopColor="#041427" /></linearGradient>
        </defs>
        <path d={`M0 ${SURF} ${Array.from({length: 49}).map((_, i) => `L${i * 40} ${SURF + Math.sin(i / 2 + f / 10) * 6}`).join(' ')} L1920 1080 L0 1080 Z`} fill="url(#water)" />
        {/* light rays */}
        {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${500 + k * 300 + Math.sin(f / 50 + k) * 30} ${SURF} L${380 + k * 300} 1080 L${470 + k * 300} 1080 Z`} fill="#7FE9DC" opacity={0.05} />)}
        {/* seabed */}
        <path d={`M420 1080 L420 ${930} ${Array.from({length: 40}).map((_, i) => `L${420 + i * 40} ${940 + Math.sin(i * 1.3) * 14}`).join(' ')} L1980 1080 Z`} fill="#16263A" />
        {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={460 + rnd(i) * 1450} cy={960 + rnd(i + 3) * 60} rx={20 + rnd(i + 1) * 40} ry={10 + rnd(i + 2) * 14} fill="#1F3550" />)}
        {/* land / shore */}
        <path d={`M0 1080 L0 ${SURF - 40} L210 ${SURF - 40} L260 ${SURF + 10} L330 ${SURF + 160} L380 520 L430 930 L440 1080 Z`} fill="#1B2A3C" stroke="#2C4560" strokeWidth={3} />
        <Skyline x={95} y={SURF - 40} s={0.85} lit={0.6 + 0.4 * arrived} />
        {/* landing station */}
        <rect x={180} y={SURF - 82} width={70} height={42} rx={6} fill="#16324F" stroke={C.aqua} strokeWidth={3} opacity={1} />
        <circle cx={215} cy={SURF - 61} r={8 + 10 * arrived} fill={C.aqua} opacity={0.3 + 0.7 * arrived} style={{filter: 'drop-shadow(0 0 12px #3EF0D8)'}} />
        {/* cable */}
        <path d={pathD(seaCable)} stroke="#06121F" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={pathD(seaCable)} stroke={lightOn ? C.aqua : '#2F5470'} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
        {lightOn && Array.from({length: 9}).map((_, k) => {
          const u = ((f - b.light) * 0.006 + k / 9) % 1;
          const p = pointAt(seaCable, u), q = pointAt(seaCable, Math.max(0, u - 0.025));
          return <g key={k}><line x1={q[0]} y1={q[1]} x2={p[0]} y2={p[1]} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} style={{filter: 'drop-shadow(0 0 10px #3EF0D8)'}} /><circle cx={p[0]} cy={p[1]} r={8} fill="#fff" /></g>;
        })}
        {/* fish silhouettes */}
        {[0, 1, 2].map((k) => { const x = 2000 - ((f * (1.2 + k * 0.5) + k * 600) % 2300); const y = 330 + k * 150; return <path key={k} d={`M${x} ${y} q 30 -18 60 0 q -30 18 -60 0 Z M${x + 58} ${y} l 18 -12 l 0 24 Z`} fill="#0E2E48" opacity={0.8} />; })}
      </svg>
      {/* depth gauge */}
      <div style={{position: 'absolute', right: 40, top: SURF + 20, bottom: 40, width: 8, borderRadius: 4, background: 'linear-gradient(#3EF0D8, rgba(62,240,216,0.1))', opacity: 0.6}} />
      {[['0 m', SURF + 20], ['1 km', 420], ['2 km', 640], ['3–4 km', 880]].map(([t, y]) => <div key={t as string} style={{position: 'absolute', right: 64, top: (y as number) - 16, fontFamily: HEAD, fontWeight: 600, fontSize: 28, color: C.aquaSoft}}>{t as string}</div>)}
      {/* cards */}
      <Card x={600} y={250} w={720} o={pop(f, b.cable)} accent={C.aqua}>
        <T head s={52} w={700} c={C.aqua}>Undersea Fiber Optic Cable</T>
        <T s={32} c={C.text}>समुद्र की तलहटी पर बिछी, हज़ारों km लंबी</T>
      </Card>
      <Card x={1240} y={500} w={520} o={pop(f, b.light)} accent={C.sun}>
        <div style={{display: 'flex', gap: 22, alignItems: 'center'}}>
          <svg width={150} height={150} viewBox="0 0 150 150">
            <circle cx={75} cy={75} r={70} fill="#101820" />
            <circle cx={75} cy={75} r={54} fill="none" stroke="#9AA7B4" strokeWidth={10} strokeDasharray="4 3" />
            <circle cx={75} cy={75} r={40} fill="#C77B48" />
            <circle cx={75} cy={75} r={30} fill="#1B2A3C" />
            {Array.from({length: 8}).map((_, k) => { const a = (k / 8) * Math.PI * 2; return <circle key={k} cx={75 + Math.cos(a) * 15} cy={75 + Math.sin(a) * 15} r={6} fill={(f + k * 4) % 16 < 8 ? '#fff' : C.aqua} style={{filter: 'drop-shadow(0 0 6px #3EF0D8)'}} />; })}
          </svg>
          <div>
            <T head s={40} w={700} c={C.sun}>Data = Light</T>
            <T s={28}>काँच के बाल जितने पतले धागे</T>
            <T head s={34} w={700} style={{marginTop: 8}}>≈ 2,00,000 km/sec</T>
          </div>
        </div>
      </Card>
      <Card x={40} y={SURF + 60} w={430} o={pop(f, b.city)} accent={C.sun} pad={18}>
        <T head s={38} w={700} c={C.sun}>🏙️ आपका शहर</T>
        <T s={26}>Cable Landing Station</T>
      </Card>
    </div>
  );
};

/* ------------------------------------------------------------------ D. home: router -> radio waves -> devices */
const Home: React.FC<{f: number}> = ({f}) => {
  const RX = 720, RY = 600;
  const waves = f >= b.waves - 4;
  const conn = ip(f, [b.device, b.device + 18], [0, 3], (t) => t);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {/* house cut-away */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path d="M200 380 L960 110 L1720 380" stroke="#2E6A86" strokeWidth={10} fill="none" strokeLinejoin="round" />
        <rect x={250} y={370} width={1420} height={600} rx={18} fill="#0D2440" stroke="#2E6A86" strokeWidth={6} />
        <rect x={250} y={900} width={1420} height={70} fill="#13304F" />
        {/* fiber entering through the wall */}
        <path d={`M0 1000 L180 1000 L180 ${RY + 110} L ${RX - 140} ${RY + 110} L ${RX - 140} ${RY + 40}`} stroke={C.aqua} strokeWidth={6} fill="none" opacity={0.9} style={{filter: 'drop-shadow(0 0 8px #3EF0D8)'}} />
        {Array.from({length: 3}).map((_, k) => { const u = ((f * 0.03 + k / 3) % 1); const L = [[0, 1000], [180, 1000], [180, RY + 110], [RX - 140, RY + 110], [RX - 140, RY + 40]] as [number, number][]; const p = pointAt(L, u); return <circle key={k} cx={p[0]} cy={p[1]} r={7} fill="#fff" />; })}
        {/* shelf */}
        <rect x={RX - 260} y={RY + 40} width={420} height={18} rx={6} fill="#24405E" />
        {/* ONT box */}
        <rect x={RX - 200} y={RY - 10} width={110} height={50} rx={8} fill="#E9EEF5" />
        <text x={RX - 145} y={RY + 22} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={20} fill="#334">ONT</text>
        {/* router */}
        {[-60, 0, 60].map((dx, i) => <rect key={i} x={RX + dx - 5} y={RY - 120} width={10} height={100} rx={5} fill="#E9EEF5" transform={`rotate(${dx / 6} ${RX + dx} ${RY - 20})`} />)}
        <rect x={RX - 70} y={RY - 30} width={220} height={70} rx={14} fill="#F4F7FB" />
        {[0, 1, 2, 3].map((k) => <circle key={k} cx={RX - 40 + k * 26} cy={RY + 5} r={6} fill={(f + k * 5) % 14 < 7 ? '#2BD67B' : '#9BE7BE'} />)}
        {/* radio waves */}
        {waves && Array.from({length: 6}).map((_, k) => {
          const u = ((f - b.waves) / 60 + k / 6) % 1;
          return <circle key={k} cx={RX + 40} cy={RY} r={40 + u * 700} fill="none" stroke={C.aqua} strokeWidth={5 - u * 3} opacity={(1 - u) * 0.8} />;
        })}
        {/* desk + devices */}
        <rect x={1180} y={760} width={420} height={16} rx={6} fill="#24405E" />
        <rect x={1215} y={600} width={250} height={160} rx={12} fill="#0A1424" stroke="#2E6A86" strokeWidth={4} />
        <rect x={1230} y={614} width={220} height={130} rx={6} fill={conn > 2.5 ? '#FF9E6E' : '#13243A'} />
        <rect x={1185} y={756} width={320} height={12} rx={4} fill="#2A4566" />
        <rect x={1520} y={640} width={66} height={120} rx={12} fill="#0A1424" stroke="#2E6A86" strokeWidth={4} />
        <rect x={1527} y={652} width={52} height={96} rx={6} fill={conn > 2.5 ? '#FF9E6E' : '#13243A'} />
      </svg>
      <div style={{position: 'absolute', left: 1290, top: 520}}><WifiIcon size={70} lit={Math.floor(conn)} /></div>
      <div style={{position: 'absolute', left: 1518, top: 572}}><WifiIcon size={60} lit={Math.floor(conn)} /></div>
      <Card x={300} y={180} w={560} o={pop(f, b.router - 4)} accent={C.aqua} pad={20}>
        <T head s={44} w={700} c={C.aqua}>📡 Wi-Fi Router</T>
        <T s={30}>Cable का Data → Radio Waves</T>
      </Card>
      <Card x={1150} y={180} w={520} o={pop(f, b.waves + 6)} accent={C.sun} pad={20}>
        <T head s={40} w={700} c={C.sun}>〰️ हवा में Radio Waves</T>
        <T s={30}>2.4 GHz · 5 GHz</T>
      </Card>
      <div style={{position: 'absolute', left: 1200, top: 820, opacity: pop(f, b.device + 10), padding: '10px 26px', borderRadius: 30, background: '#2BD67B', color: '#04101F', fontFamily: HEAD, fontWeight: 700, fontSize: 36}}>✓ Connected</div>
    </div>
  );
};

/* ------------------------------------------------------------------ E. title: a light pulse writes the title */
const fiberPts: [number, number][] = Array.from({length: 61}).map((_, i) => [-60 + i * 34, 640 + Math.sin(i / 6) * 40]);
const Title: React.FC<{f: number}> = ({f}) => {
  const u = ip(f, [b.title, b.title + 50], [0, 1], (t) => t);
  const head = pointAt(fiberPts, u);
  const reveal = Math.max(0, Math.min(1, (head[0] - 160) / 1600));
  const glow = 0.5 + 0.5 * Math.sin(f / 12);
  const chips = ['🖥️ Server', '🌊 Sea Cable', '🏙️ शहर', '📡 Router', '💻 आप'];
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path d={pathD(fiberPts)} stroke="#163A57" strokeWidth={10} fill="none" />
        <path d={pathD(fiberPts)} stroke={C.aqua} strokeWidth={5} fill="none" strokeDasharray={`${polyLen(fiberPts) * u} 99999`} style={{filter: 'drop-shadow(0 0 10px #3EF0D8)'}} />
        {u < 1 && <circle cx={head[0]} cy={head[1]} r={16} fill="#fff" style={{filter: 'drop-shadow(0 0 22px #3EF0D8)'}} />}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 168, letterSpacing: 2, color: C.aqua, lineHeight: 1, textShadow: `0 0 ${20 + 20 * glow}px rgba(62,240,216,0.55)`, whiteSpace: 'nowrap'}}>Wi-Fi और Internet</div>
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 92, color: C.text, marginTop: 14, whiteSpace: 'nowrap'}}>कैसे काम करते हैं<span style={{color: C.coral}}>?</span></div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', gap: 16}}>
        {chips.map((c, i) => {
          const o = pop(f, b.step + i * 6);
          return (
            <React.Fragment key={c}>
              <div style={{opacity: o, transform: `translateY(${(1 - o) * 20}px)`, padding: '12px 26px', borderRadius: 40, background: C.card, border: `2px solid ${C.aqua}66`, fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.text, whiteSpace: 'nowrap'}}>{c}</div>
              {i < chips.length - 1 && <div style={{opacity: o, fontFamily: HEAD, fontSize: 40, color: C.aqua, alignSelf: 'center'}}>→</div>}
            </React.Fragment>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontFamily: BODY, fontSize: 22, color: C.dim, opacity: pop(f, b.step + 30) * 0.8}}>Illustrative animation · नाम काल्पनिक हैं</div>
    </div>
  );
};

/* ------------------------------------------------------------------ composition */
export const WifiScene: React.FC<{f: number; full?: boolean}> = ({f, full}) => {
  // A: laptop, zooms out into the planet
  const zoom = ip(f, [b.zoom, b.zoom + 42], [0, 1], EI);
  const aO = 1 - ip(f, [b.zoom + 26, b.zoom + 42], [0, 1]);
  // B: planet (appears behind the shrinking laptop), dives down into the sea
  const bIn = ip(f, [b.zoom + 10, b.zoom + 36], [0, 1]);
  const dive = ip(f, [b.dive, b.dive + 34], [0, 1], EIO);
  // C: under the sea comes up from below
  // D: home, via a light-streak wipe
  const wipe = ip(f, [b.router - 18, b.router + 2], [0, 1], EIO);
  const tWipe = ip(f, [b.title - 16, b.title + 4], [0, 1], EIO);
  const endFade = full ? 0 : ip(f, [TLD.durationInFrames - 24, TLD.durationInFrames], [0, 1]);
  return (
    <AbsoluteFill style={{background: C.abyss, overflow: 'hidden'}}>
      <Ocean f={f} depth={f < b.dive ? 0.15 : f < b.router ? 0.55 : 0.85} caustics={f < b.zoom ? 0.6 : 1} />
      {aO > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: aO, transformOrigin: '430px 560px', transform: `scale(${1 - 0.94 * zoom})`}}>
          <Laptop f={f} />
          <Card x={1390} y={70} w={420} o={pop(f, b.plays - 6, b.zoom + 10)} accent={C.sun} pad={18} style={{textAlign: 'center'}}>
            <T head s={56} w={700} c={C.sun}>⚡ 0.4 sec</T>
            <T s={28}>में Video शुरू</T>
          </Card>
        </div>
      )}
      {f >= b.zoom && f < b.dive + 40 && (
        <div style={{position: 'absolute', inset: 0, opacity: bIn, transform: `translateY(${-dive * 1080}px) scale(${1 + dive * 0.4})`, transformOrigin: '970px 760px'}}>
          <Planet f={f} />
        </div>
      )}
      {f >= b.dive && f < b.router + 4 && (
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - dive) * 1080}px)`, clipPath: `inset(0 0 0 ${wipe * 100}%)`}}>
          <UnderSea f={f} />
        </div>
      )}
      {f >= b.router - 18 && f < b.title + 6 && (
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`}}>
          <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${tWipe * 100}%)`}}><Home f={f} /></div>
        </div>
      )}
      {/* light streaks on the wipes */}
      {[[wipe, b.router - 18, b.router + 2], [tWipe, b.title - 16, b.title + 4]].map(([w, a, z], i) => f > (a as number) && f < (z as number) ? (
        <div key={i} style={{position: 'absolute', top: 0, bottom: 0, left: `calc(${(w as number) * 100}% - 60px)`, width: 120, background: 'linear-gradient(90deg, rgba(62,240,216,0), rgba(191,247,240,0.9), rgba(62,240,216,0))', filter: 'blur(4px)'}} />
      ) : null)}
      {f >= b.title - 16 && <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - tWipe) * 100}% 0 0)`}}><Title f={f} /></div>}
      {endFade > 0 && <AbsoluteFill style={{background: C.abyss, opacity: endFade}} />}
    </AbsoluteFill>
  );
};

export const WifiSample: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  useWifiFonts();
  const f = useCurrentFrame();
  return (
    <>
      <WifiScene f={f} />
      {withAudio && <Audio src={staticFile('wifi/sample_soundtrack.wav')} />}
    </>
  );
};
