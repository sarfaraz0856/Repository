import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import '@fontsource/hind/400.css';
import '@fontsource/hind/500.css';
import '@fontsource/hind/600.css';
import React, {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';

/** Wi-Fi & Internet look: deep ocean (navy → teal), bioluminescent aqua, coral, sun-yellow.
 *  Fonts: Rajdhani (headings) + Hind (body). Different from every earlier video. */
export const C = {
  abyss: '#04101F', navy: '#081B33', deep: '#0B2A4A', teal: '#0E4C5F', sea: '#127085', foam: '#BFF7F0',
  aqua: '#3EF0D8', aquaSoft: '#7FE9DC', coral: '#FF7A59', sun: '#FFD166', text: '#EAF6FF', dim: '#8FB3CC',
  card: 'rgba(9, 32, 58, 0.82)', line: 'rgba(127, 233, 220, 0.35)', sand: '#2A3B4D', rock: '#1C2C3E',
};
export const HEAD = "'Rajdhani', 'Hind', sans-serif";
export const BODY = "'Hind', 'Rajdhani', sans-serif";

export const useWifiFonts = () => {
  const [h] = useState(() => delayRender('wifi-fonts'));
  useEffect(() => {
    Promise.all(['700 20px Rajdhani', '600 20px Rajdhani', '400 20px Hind', '500 20px Hind', '600 20px Hind'].map((x) => document.fonts.load(x, 'Wi-Fi और Internet कैसे काम करते हैं 0.4')))
      .finally(() => continueRender(h));
  }, [h]);
};

/** deterministic pseudo-random */
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** ocean background: depth 0 = night surface/sky, 1 = deep sea. Caustic light + drifting particles. */
export const Ocean: React.FC<{f: number; depth?: number; caustics?: number; particles?: number}> = ({f, depth = 0.6, caustics = 1, particles = 1}) => {
  const top = mix('#0D2E52', '#061A30', depth);
  const bot = mix('#0A3A4E', '#020A16', depth);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${top} 0%, ${bot} 100%)`}} />
      {caustics > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: caustics * (0.55 - 0.35 * depth), mixBlendMode: 'screen'}}>
          {Array.from({length: 7}).map((_, i) => {
            const x = (rnd(i) * 1920 + Math.sin(f / (90 + i * 13) + i) * 160) | 0;
            const y = (rnd(i + 9) * 600 + Math.cos(f / (110 + i * 7) + i) * 60) | 0;
            const r = 260 + rnd(i + 3) * 260;
            return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: 'radial-gradient(circle, rgba(62,240,216,0.22) 0%, rgba(62,240,216,0) 65%)'}} />;
          })}
        </div>
      )}
      {particles > 0 && (
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: particles}}>
          {Array.from({length: 46}).map((_, i) => {
            const sp = 0.25 + rnd(i + 40) * 0.6;
            const x = (rnd(i) * 1920 + Math.sin(f / 40 + i) * 12) % 1920;
            const y = 1080 - ((rnd(i + 20) * 1080 + f * sp) % 1140);
            return <circle key={i} cx={x} cy={y} r={1.2 + rnd(i + 7) * 2.6} fill={C.aquaSoft} opacity={0.15 + rnd(i + 5) * 0.35} />;
          })}
        </svg>
      )}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />
    </>
  );
};

export function mix(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t)))).join(',')})`;
}

/** glass card */
export const Card: React.FC<{x: number; y: number; w?: number; o?: number; accent?: string; pad?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, o = 1, accent = C.aqua, pad = 24, children, style}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - o) * 24}px)`, padding: pad, borderRadius: 22, background: C.card,
      border: `2px solid ${accent}55`, boxShadow: `0 0 0 1px rgba(255,255,255,0.04) inset, 0 18px 50px rgba(0,0,0,0.45), 0 0 30px ${accent}22`, backdropFilter: 'blur(6px)', ...style}}>
      {children}
    </div>
  );

export const T: React.FC<{s?: number; w?: number; c?: string; head?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({s = 40, w = 500, c = C.text, head, style, children}) => (
  <div style={{fontFamily: head ? HEAD : BODY, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, ...style}}>{children}</div>
);

/** small Wi-Fi icon (bars 0..3 lit) */
export const WifiIcon: React.FC<{size?: number; lit?: number; color?: string}> = ({size = 60, lit = 3, color = C.aqua}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M ${50 - (18 + k * 16)} ${78 - (14 + k * 13)} A ${26 + k * 22} ${26 + k * 22} 0 0 1 ${50 + (18 + k * 16)} ${78 - (14 + k * 13)}`}
        stroke={k < lit ? color : 'rgba(255,255,255,0.18)'} strokeWidth={9} fill="none" strokeLinecap="round" />
    ))}
    <circle cx={50} cy={80} r={7} fill={lit > 0 ? color : 'rgba(255,255,255,0.18)'} />
  </svg>
);
