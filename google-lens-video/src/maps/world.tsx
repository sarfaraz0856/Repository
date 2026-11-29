import '@fontsource/baloo-2/700.css';
import '@fontsource/baloo-2/800.css';
import '@fontsource/mukta/500.css';
import '@fontsource/mukta/700.css';
import React, {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';

/** Google Maps video look: warm paper + topographic contour lines, ink-navy text,
 *  terracotta / forest-green / route-blue accents. Fonts: Baloo 2 (headings) + Mukta (body). */
export const C = {
  paper: '#F3EAD7', paper2: '#EADDC3', ink: '#1F2A44', inkSoft: '#4A5675', terracotta: '#D9653B', forest: '#2F7D5B',
  route: '#2B6CF0', water: '#8EC5D6', park: '#B9D9A3', block: '#E4D6B8', road: '#FFFDF7', roadEdge: '#CDBB97',
  amber: '#F2A33A', red: '#D94141', green: '#3BA55C',
};
export const HEAD = "'Baloo 2', 'Mukta', sans-serif";
export const BODY = "'Mukta', 'Baloo 2', sans-serif";

export const useMapFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['800 20px "Baloo 2"', '700 20px "Baloo 2"', '500 20px Mukta', '700 20px Mukta'].map((x) => document.fonts.load(x, 'Maps कैसे काम करता है 18 min')))
      .finally(() => continueRender(h));
  }, [h]);
};

export type P = [number, number];
export const WORLD = {w: 2400, h: 1500};

export const ROADS: {pts: P[]; w: number; name?: string; at?: number}[] = [
  {pts: [[-100, 700], [400, 690], [800, 680], [1400, 720], [2020, 704], [2500, 700]], w: 30, name: 'MG Road', at: 0.18},
  {pts: [[-100, 300], [900, 320], [1700, 280], [2500, 330]], w: 24, name: 'Station Road', at: 0.62},
  {pts: [[150, 1350], [900, 1120], [1500, 1160], [2500, 1000]], w: 24, name: 'Ring Road', at: 0.72},
  {pts: [[600, -100], [620, 700], [608, 1250], [600, 1600]], w: 22},
  {pts: [[1500, -100], [1450, 720], [1520, 1600]], w: 22},
  {pts: [[2000, -100], [2010, 420], [2020, 704], [1980, 1600]], w: 22},
  {pts: [[1000, 320], [1040, 690]], w: 14}, {pts: [[300, 690], [260, 1000], [420, 1290]], w: 14},
  {pts: [[1100, 1140], [1150, 1500]], w: 14}, {pts: [[1700, 290], [1760, 714]], w: 14}, {pts: [[2200, 330], [2240, 700]], w: 14},
  {pts: [[620, 950], [1000, 900], [1460, 960]], w: 14}, {pts: [[2020, 520], [2400, 540]], w: 14},
];
export const RIVER = 'M -60 1010 C 500 900, 860 1330, 1300 1020 S 2050 560, 2500 640';
export const PARKS: [number, number, number, number][] = [[1050, 470, 170, 105], [1820, 1270, 190, 110], [330, 470, 140, 90]];
export const PLACES: {p: P; t: string; e: string}[] = [
  {p: [820, 610], t: 'Kiran Market', e: '🛍️'}, {p: [1270, 250], t: 'City Station', e: '🚉'}, {p: [1050, 470], t: 'Lake Park', e: '🌳'},
  {p: [1760, 860], t: 'City Hospital', e: '🏥'}, {p: [380, 1180], t: 'Sharma General Store', e: '🏪'}, {p: [2250, 900], t: 'Bus Stand', e: '🚌'},
];
/** the cold-open route: blue dot (start) -> friend's home */
export const START: P = [608, 1250];
export const HOME: P = [2010, 420];
export const ROUTE: P[] = [[608, 1250], [620, 700], [800, 680], [1400, 720], [2020, 704], [2010, 420]];
export const TRAFFIC: [number, number, string][] = [[0.36, 0.47, C.amber], [0.47, 0.56, C.red], [0.56, 0.62, C.amber]];

const seg = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export const plen = (pts: P[]) => pts.slice(1).reduce((s, p, i) => s + seg(pts[i], p), 0);
/** sub-polyline between fractions u0..u1 of the length */
export const sub = (pts: P[], u0: number, u1: number): P[] => {
  const L = plen(pts), a = u0 * L, b = u1 * L, out: P[] = []; let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const s = seg(pts[i - 1], pts[i]), lerp = (d: number): P => [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * (d / s), pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * (d / s)];
    if (acc + s >= a && acc <= b) {
      if (!out.length) out.push(lerp(Math.max(0, a - acc)));
      out.push(lerp(Math.min(s, b - acc)));
    }
    acc += s;
  }
  return out;
};
export const at = (pts: P[], u: number): P => { const s = sub(pts, 0, Math.max(0.0001, u)); return s[s.length - 1]; };
export const d = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

/** topographic contour lines on paper (background, screen space) */
export const Paper: React.FC<{tint?: number}> = ({tint = 0}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 90% 80% at 50% 45%, ${C.paper} 0%, ${C.paper2} 100%)`}} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 0.35}}>
      {Array.from({length: 14}).map((_, i) => (
        <path key={i} d={`M -50 ${80 + i * 75} C 400 ${20 + i * 75 + (i % 3) * 30}, 900 ${150 + i * 75}, 1300 ${60 + i * 75} S 1800 ${140 + i * 70}, 1980 ${90 + i * 75}`} stroke="#C8B48C" strokeWidth={1.6} fill="none" />
      ))}
    </svg>
    {tint > 0 && <div style={{position: 'absolute', inset: 0, background: '#14203D', opacity: tint * 0.55, mixBlendMode: 'multiply'}} />}
  </>
);

/** the illustrated city (world space). Put it inside <Camera>. */
export const City: React.FC<{labels?: number; night?: number}> = ({labels = 1, night = 0}) => (
  <svg width={WORLD.w} height={WORLD.h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <rect x={-400} y={-400} width={WORLD.w + 800} height={WORLD.h + 800} fill={C.paper} opacity={0.0} />
    {/* blocks */}
    {Array.from({length: 11}).map((_, i) => Array.from({length: 7}).map((__, j) => (
      <rect key={`${i}-${j}`} x={-60 + i * 230 + (j % 2) * 40} y={20 + j * 215} width={150} height={120} rx={14} fill={C.block} opacity={0.75} />
    )))}
    {PARKS.map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={C.park} stroke="#9CC486" strokeWidth={3} />)}
    <path d={RIVER} stroke={C.water} strokeWidth={70} fill="none" strokeLinecap="round" />
    <path d={RIVER} stroke="#B7DCE6" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.7} />
    {ROADS.map((r, i) => <path key={'e' + i} d={d(r.pts)} stroke={C.roadEdge} strokeWidth={r.w + 8} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    {ROADS.map((r, i) => <path key={'r' + i} d={d(r.pts)} stroke={C.road} strokeWidth={r.w} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    {/* street lights at night */}
    {night > 0 && ROADS.slice(0, 6).flatMap((r, i) => Array.from({length: 9}).map((_, k) => {
      const p = at(r.pts, (k + 0.5) / 9);
      return <circle key={`l${i}-${k}`} cx={p[0]} cy={p[1]} r={9} fill="#FFD27A" opacity={night * 0.9} style={{filter: 'blur(3px)'}} />;
    }))}
    {labels > 0 && ROADS.filter((r) => r.name).map((r) => {
      const p = at(r.pts, r.at ?? 0.5);
      return <text key={r.name} x={p[0]} y={p[1] - 26} fontFamily={BODY} fontWeight={700} fontSize={30} fill={C.inkSoft} opacity={labels} textAnchor="middle">{r.name}</text>;
    })}
    {labels > 0 && PLACES.map((pl) => (
      <g key={pl.t} opacity={labels}>
        <circle cx={pl.p[0]} cy={pl.p[1]} r={26} fill="#fff" stroke={C.roadEdge} strokeWidth={3} />
        <text x={pl.p[0]} y={pl.p[1] + 11} fontSize={30} textAnchor="middle">{pl.e}</text>
        <text x={pl.p[0]} y={pl.p[1] + 62} fontFamily={BODY} fontWeight={700} fontSize={28} fill={C.ink} textAnchor="middle">{pl.t}</text>
      </g>
    ))}
  </svg>
);

/** camera over the world: centre (cx, cy) in world units, zoom z, slight rotation r (deg) */
export const Camera: React.FC<{cx: number; cy: number; z: number; r?: number; vw?: number; vh?: number; children: React.ReactNode}> = ({cx, cy, z, r = 0, vw = 1920, vh = 1080, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: WORLD.w, height: WORLD.h, transformOrigin: '0 0',
    transform: `translate(${vw / 2}px, ${vh / 2}px) rotate(${r}deg) scale(${z}) translate(${-cx}px, ${-cy}px)`}}>{children}</div>
);

/** pulsing blue location dot with accuracy circle */
export const BlueDot: React.FC<{p: P; f: number; o?: number; acc?: number}> = ({p, f, o = 1, acc = 70}) => {
  const pulse = (f % 45) / 45;
  return (
    <svg width={WORLD.w} height={WORLD.h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <circle cx={p[0]} cy={p[1]} r={acc} fill={C.route} opacity={0.14} />
      <circle cx={p[0]} cy={p[1]} r={22 + pulse * 40} fill="none" stroke={C.route} strokeWidth={4} opacity={0.5 * (1 - pulse)} />
      <circle cx={p[0]} cy={p[1]} r={22} fill="#fff" />
      <circle cx={p[0]} cy={p[1]} r={15} fill={C.route} />
    </svg>
  );
};

/** map pin (world space) */
export const Pin: React.FC<{p: P; color?: string; drop?: number; label?: string; emoji?: string}> = ({p, color = C.terracotta, drop = 1, label, emoji = '🏠'}) => (
  <div style={{position: 'absolute', left: p[0] - 40, top: p[1] - 110 - (1 - drop) * 160, width: 80, opacity: Math.min(1, drop * 2), textAlign: 'center'}}>
    <svg width={80} height={110} viewBox="0 0 80 110"><path d="M40 106 C 40 106, 4 62, 4 40 A 36 36 0 1 1 76 40 C 76 62, 40 106, 40 106 Z" fill={color} stroke="#fff" strokeWidth={4} /><circle cx={40} cy={40} r={22} fill="#fff" /></svg>
    <div style={{position: 'absolute', top: 20, width: 80, fontSize: 30}}>{emoji}</div>
    {label && <div style={{position: 'absolute', top: -58, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', padding: '6px 16px', borderRadius: 14, background: C.ink, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 30}}>{label}</div>}
  </div>
);
