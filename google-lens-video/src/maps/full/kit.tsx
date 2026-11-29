import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, EO, ip} from '../../anim';
import {BODY, C, HEAD} from '../world';

export {C, HEAD, BODY};
/** appear at a (scale + fade), optionally disappear at z */
export const pop = (f: number, a: number, z = 1e9, dur = 14) => Math.min(ip(f, [a, a + dur], [0, 1], EO), ip(f, [z - 10, z], [1, 0], EIO));
export const lerp = (f: number, a: number, b: number, v0: number, v1: number, ease = EIO) => ip(f, [a, b], [v0, v1], ease);

export const HI_TITLES: Record<string, [string, string]> = {
  s2: ['CHAPTER 1', 'Google Maps के 3 बड़े काम'], s3: ['CHAPTER 2', 'Map बनता कैसे है?'], s4: ['CHAPTER 3', 'GPS: आप कहाँ हैं?'],
  s5: ['CHAPTER 4', 'NavIC और दूसरे Systems'], s6: ['CHAPTER 5', 'Wi-Fi, Towers और नीला Dot'], s7: ['CHAPTER 6', 'सबसे Fast रास्ता'],
  s8: ['CHAPTER 7', 'Live Traffic'], s9: ['CHAPTER 8', 'ETA: पहुँचने का Time'], s10: ['CHAPTER 9', 'Street View · Live View · Offline'],
  s11: ['CHAPTER 10', 'Myth vs Fact'], s12: ['CHAPTER 11', 'Safety और Privacy Tips'], s13: ['SUMMARY', 'पूरी कहानी एक नज़र में'],
};

/** chapter title: big in the centre for ~1.2 s, then shrinks into the top-left corner (a "morph" transition) */
export const Chapter: React.FC<{id: string; f: number; dur: number; accent?: string}> = ({id, f, dur, accent = C.terracotta}) => {
  const [k, t] = HI_TITLES[id];
  const inn = ip(f, [0, 14], [0, 1], EO);
  const m = ip(f, [26, 46], [0, 1], EIO);
  const out = ip(f, [dur - 12, dur], [1, 0], EIO);
  const x = 960 + (60 - 960) * m, y = 470 + (36 - 470) * m, s = 1 - 0.55 * m;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateX(${-50 * (1 - m)}%) scale(${s * (0.85 + 0.15 * inn)})`, transformOrigin: m > 0.5 ? '0 0' : '50% 0', opacity: inn * out, whiteSpace: 'nowrap', zIndex: 50}}>
      <div style={{display: 'inline-block', padding: '6px 20px', borderRadius: 12, background: accent, color: '#fff', fontFamily: HEAD, fontWeight: 800, fontSize: 34, letterSpacing: 3}}>{k}</div>
      <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 96, color: C.ink, lineHeight: 1.1, marginTop: 6, textShadow: '0 2px 0 rgba(255,255,255,0.6)'}}>{t}</div>
    </div>
  );
};

/** paper card */
export const Card: React.FC<{x: number; y: number; w: number; h?: number; o?: number; rot?: number; children: React.ReactNode; bg?: string; border?: string; pad?: number; style?: React.CSSProperties}> =
  ({x, y, w, h, o = 1, rot = 0, children, bg = '#FFFBF0', border = C.ink, pad = 28, style}) => o <= 0.001 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, padding: pad, boxSizing: 'border-box', background: bg, border: `3px solid ${border}`, borderRadius: 24,
      boxShadow: '10px 12px 0 rgba(31,42,68,0.14)', opacity: o, transform: `translateY(${(1 - o) * 30}px) rotate(${rot}deg) scale(${0.92 + 0.08 * o})`, fontFamily: BODY, color: C.ink, ...style}}>{children}</div>
  );

export const T: React.FC<{s?: number; w?: number; c?: string; head?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({s = 40, w = 700, c = C.ink, head, children, style}) => (
  <div style={{fontFamily: head ? HEAD : BODY, fontWeight: w, fontSize: s, color: c, lineHeight: 1.2, ...style}}>{children}</div>
);

/** emoji / icon badge */
export const Badge: React.FC<{e: string; size?: number; bg?: string; ring?: string}> = ({e, size = 110, bg = '#fff', ring = C.roadEdge}) => (
  <div style={{width: size, height: size, borderRadius: size / 2, background: bg, border: `4px solid ${ring}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.52, boxShadow: '0 6px 0 rgba(31,42,68,0.12)'}}>{e}</div>
);

/** arrow between two screen points, drawn progressively (p 0..1); curve bends it sideways */
export const Arrow: React.FC<{a: [number, number]; b: [number, number]; p: number; color?: string; w?: number; curve?: number; dash?: boolean}> = ({a, b, p, color = C.ink, w = 6, curve = 0, dash}) => {
  if (p <= 0) return null;
  const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * curve, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * curve;
  const path = `M ${a[0]} ${a[1]} Q ${mx} ${my} ${b[0]} ${b[1]}`;
  const ang = Math.atan2(b[1] - my, b[0] - mx);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      {dash ? <path d={path} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray="14 14" opacity={p} />
        : <path d={path} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" pathLength={100} strokeDasharray={`${p * 100} 200`} />}
      {p >= 0.97 && <path d={`M ${b[0]} ${b[1]} l ${-26 * Math.cos(ang - 0.45)} ${-26 * Math.sin(ang - 0.45)} M ${b[0]} ${b[1]} l ${-26 * Math.cos(ang + 0.45)} ${-26 * Math.sin(ang + 0.45)}`} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none" />}
    </svg>
  );
};

/** soft paper backdrop panel used by diagram scenes (on top of the global paper) */
export const Stage: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill>{children}</AbsoluteFill>;

/** small caption strip at the bottom (keywords, not subtitles) */
export const Note: React.FC<{f: number; a: number; z: number; children: React.ReactNode; color?: string}> = ({f, a, z, children, color = C.forest}) => {
  const o = pop(f, a, z);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}>
      <span style={{display: 'inline-block', padding: '14px 34px', borderRadius: 20, background: C.ink, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>
        <span style={{color: color === C.forest ? '#9BE7B4' : color}}>●</span> {children}
      </span>
    </div>
  );
};
