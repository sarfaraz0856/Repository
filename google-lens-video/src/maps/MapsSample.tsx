import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {EIO, EO, ip} from '../anim';
import {BlueDot, BODY, C, Camera, City, d, HEAD, HOME, Paper, Pin, ROUTE, START, sub, TRAFFIC, useMapFonts, WORLD} from './world';
import data from './timeline.json';

type TL = {fps: number; durationInFrames: number; cues: {file: string; from: number; dur: number}[]; beats: Record<string, number>};
const T = data as TL;
const b = T.beats;

/** keyframe helper (smooth in-out between keys) */
export const kf = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) return ip(f, [keys[i - 1][0], keys[i][0]], [keys[i - 1][1], keys[i][1]], EIO);
  return keys[keys.length - 1][1];
};

const Tag: React.FC<{f: number; at: number; x: number; y: number; emoji: string; text: string; rot: number}> = ({f, at, x, y, emoji, text, rot}) => {
  const s = ip(f, [at, at + 14], [0, 1], EO) * ip(f, [b.title - 4, b.title + 10], [1, 0], EIO);
  if (s <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * s})`, opacity: s, transformOrigin: '50% 0%'}}>
      <div style={{position: 'absolute', left: '50%', top: -18, width: 26, height: 26, marginLeft: -13, borderRadius: 13, background: C.terracotta, boxShadow: '0 3px 6px rgba(0,0,0,0.3)'}} />
      <div style={{padding: '22px 34px', background: '#FFFBF0', border: `3px solid ${C.ink}`, borderRadius: 18, boxShadow: '8px 10px 0 rgba(31,42,68,0.18)', fontFamily: HEAD, fontWeight: 800, fontSize: 50, color: C.ink, whiteSpace: 'nowrap'}}>
        <span style={{marginRight: 14}}>{emoji}</span>{text}
      </div>
    </div>
  );
};

const SearchCard: React.FC<{f: number}> = ({f}) => {
  const o = Math.min(ip(f, [b.open, b.open + 14], [0, 1]), ip(f, [b.q1 - 16, b.q1 - 4], [1, 0], EIO));
  if (o <= 0) return null;
  const q = 'Lake View Colony, House 12';
  const n = Math.floor(ip(f, [b.search, b.search + 40], [0, q.length], (t) => t));
  return (
    <div style={{position: 'absolute', left: 70, top: 60, width: 760, opacity: o, transform: `translateY(${(1 - o) * -30}px)`, background: '#FFFBF0', borderRadius: 26, border: `3px solid ${C.ink}`, boxShadow: '10px 12px 0 rgba(31,42,68,0.15)', padding: '22px 30px', fontFamily: BODY}}>
      <div style={{fontSize: 26, color: C.inkSoft, fontWeight: 700, letterSpacing: 2}}>DESTINATION</div>
      <div style={{fontSize: 44, fontWeight: 700, color: C.ink, marginTop: 4}}>🔍 {q.slice(0, n)}<span style={{opacity: (f % 20) < 10 && n < q.length ? 1 : 0}}>|</span></div>
    </div>
  );
};

const Eta: React.FC<{f: number}> = ({f}) => {
  const s = ip(f, [b.eta, b.eta + 14], [0, 1], EO) * ip(f, [b.q1 - 16, b.q1 - 4], [1, 0], EIO);
  if (s <= 0) return null;
  return (
    <div style={{position: 'absolute', right: 80, bottom: 80, transform: `scale(${0.7 + 0.3 * s})`, opacity: s, transformOrigin: '100% 100%', display: 'flex', alignItems: 'center', gap: 24, padding: '24px 36px', background: C.ink, borderRadius: 28, color: '#fff', boxShadow: '10px 12px 0 rgba(31,42,68,0.2)'}}>
      <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 84, lineHeight: 1, color: '#9BE7B4'}}>20 min</div>
      <div style={{fontFamily: BODY, fontSize: 32, lineHeight: 1.25}}>6.2 km<br /><span style={{color: C.amber}}>● आगे Traffic</span></div>
    </div>
  );
};

const Title: React.FC<{f: number}> = ({f}) => {
  const a = b.title;
  const unroll = ip(f, [a + 8, a + 34], [0, 1], EO);
  const drop = ip(f, [a, a + 18], [0, 1], (t) => 1 - Math.pow(1 - t, 3));
  const bounce = f > a + 18 ? Math.sin((f - a - 18) / 3) * Math.exp(-(f - a - 18) / 8) * 14 : 0;
  if (f < a - 2) return null;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(243,234,215,0.78)', opacity: ip(f, [a - 2, a + 12], [0, 1])}} />
      <div style={{position: 'absolute', left: 960 - 60, top: 150 - (1 - drop) * 300 + bounce, width: 120, opacity: drop}}>
        <svg width={120} height={165} viewBox="0 0 80 110"><path d="M40 106 C 40 106, 4 62, 4 40 A 36 36 0 1 1 76 40 C 76 62, 40 106, 40 106 Z" fill={C.terracotta} stroke="#fff" strokeWidth={4} /><circle cx={40} cy={40} r={16} fill="#fff" /></svg>
      </div>
      <div style={{position: 'absolute', left: 160, top: 360, width: 1600, height: 300, overflow: 'hidden', clipPath: `inset(0 ${(1 - unroll) * 100}% 0 0)`}}>
        <div style={{position: 'absolute', inset: 0, background: '#FFFBF0', border: `4px solid ${C.ink}`, borderRadius: 30, boxShadow: '14px 16px 0 rgba(31,42,68,0.18)'}} />
        <div style={{position: 'absolute', width: '100%', top: 40, textAlign: 'center', fontFamily: HEAD, fontWeight: 800, fontSize: 100, lineHeight: 1.1, color: C.ink, whiteSpace: 'nowrap'}}>
          Google Maps <span style={{color: C.terracotta}}>कैसे काम</span> करता है?
        </div>
        <div style={{position: 'absolute', width: '100%', top: 200, textAlign: 'center', fontFamily: BODY, fontWeight: 700, fontSize: 44, color: C.forest, letterSpacing: 2}}>GPS · Routing · Live Traffic · ETA</div>
      </div>
      {/* fold shadow at the unrolling edge */}
      {unroll < 1 && <div style={{position: 'absolute', top: 360, left: 160 + 1600 * unroll - 30, width: 60, height: 300, background: 'linear-gradient(90deg, rgba(0,0,0,0), rgba(31,42,68,0.25))', borderRadius: 30}} />}
    </AbsoluteFill>
  );
};

/** the cold-open scene (also scene 1 of the full video); full=true drops the sample's own audio + end fade */
export const SampleScene: React.FC<{f: number; full?: boolean}> = ({f, full}) => {
  const night = ip(f, [b.open, b.route + 30], [1, 0.15], EIO);
  const cx = kf(f, [[0, 760], [b.dest - 10, 760], [b.dest + 40, 1310], [b.traffic - 6, 1310], [b.traffic + 30, 1150], [b.q1 - 10, 1150], [b.q1 + 30, 1200], [b.title - 6, 1250], [b.title + 40, 1900]]);
  const cy = kf(f, [[0, 1130], [b.dest - 10, 1080], [b.dest + 40, 820], [b.traffic - 6, 820], [b.traffic + 30, 760], [b.q1 - 10, 760], [b.q1 + 30, 760], [b.title - 6, 760], [b.title + 40, 520]]);
  const z = kf(f, [[0, 1.45], [b.dest - 10, 1.25], [b.dest + 40, 0.66], [b.traffic - 6, 0.66], [b.traffic + 30, 1.0], [b.q1 - 10, 1.0], [b.q1 + 30, 0.58], [b.title - 6, 0.6], [b.title + 40, 1.4]]);
  const r = kf(f, [[0, -4], [b.dest + 40, 0], [b.title - 6, 0], [b.title + 40, 6]]);
  const draw = ip(f, [b.route, b.route + 60], [0, 1], EIO);
  const trafficO = ip(f, [b.traffic, b.traffic + 20], [0, 1]);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: C.paper}}>
      {!full && <Audio src={staticFile('maps/sample_soundtrack.wav')} />}
      <Paper />
      <Camera cx={cx} cy={cy} z={z} r={r}>
        <City night={night} labels={ip(f, [b.dest, b.dest + 20], [0.4, 1])} />
        <svg width={WORLD.w} height={WORLD.h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {draw > 0 && <path d={d(sub(ROUTE, 0, draw))} stroke="#1D4FB8" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          {draw > 0 && <path d={d(sub(ROUTE, 0, draw))} stroke={C.route} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          {TRAFFIC.map(([u0, u1, col], i) => <path key={i} d={d(sub(ROUTE, u0, u1))} stroke={col} strokeWidth={20} fill="none" strokeLinecap="round" opacity={trafficO} />)}
        </svg>
        <BlueDot p={START} f={f} o={ip(f, [b.dot, b.dot + 12], [0, 1])} />
        <Pin p={HOME} drop={ip(f, [b.dest, b.dest + 16], [0, 1], EO)} label="दोस्त का घर" />
      </Camera>
      <AbsoluteFill style={{background: '#101A33', opacity: night * 0.6, mixBlendMode: 'multiply'}} />
      {/* clock chip (cold open) */}
      <div style={{position: 'absolute', left: 70, top: 60, opacity: Math.min(ip(f, [6, 20], [0, 1]), ip(f, [b.open - 12, b.open], [1, 0])), padding: '16px 30px', borderRadius: 22, background: '#FFFBF0', border: `3px solid ${C.ink}`, fontFamily: HEAD, fontWeight: 800, fontSize: 52, color: C.ink}}>
        🌙 8:00 PM · <span style={{color: C.terracotta}}>नया शहर</span>
      </div>
      <SearchCard f={f} />
      <Eta f={f} />
      <Tag f={f} at={b.q1} x={180} y={200} emoji="📍" text="आप कहाँ हैं?" rot={-4} />
      <Tag f={f} at={b.q2} x={1120} y={330} emoji="🛣️" text="सबसे Fast रास्ता?" rot={3} />
      <Tag f={f} at={b.q3} x={520} y={700} emoji="🚦" text="Traffic कहाँ है?" rot={-2} />
      <Title f={f} />
      <div style={{position: 'absolute', right: 30, bottom: 18, fontFamily: BODY, fontSize: 22, color: C.inkSoft, opacity: 0.8}}>Illustrative map · fictional places</div>
      {!full && <AbsoluteFill style={{background: C.paper, opacity: ip(f, [T.durationInFrames - 15, T.durationInFrames - 1], [0, 1])}} />}
    </AbsoluteFill>
  );
};

export const MapsSample: React.FC = () => {
  useMapFonts();
  return <SampleScene f={useCurrentFrame()} />;
};
