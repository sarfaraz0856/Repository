import React from 'react';
import {EIO, EO, ip} from '../../anim';
import {C, FONT_HEAD, FONT_UI} from '../../theme';

/** Full-screen light "laptop screen" kit for the Wi-Fi & Internet video. All on-screen text is English. 1920×1080 px. */
export const K = {bg: '#F4F6FB', bar: '#E6EAF2', line: '#E3E8F1', ink: C.ink, sub: C.sub, faint: C.faint, blue: C.blue, red: C.red, yellow: '#F5A400', green: C.green,
  coral: '#FF6B4A', purple: '#7B61FF', teal: '#12B5A6', sea: '#CFE8FF', land: '#DDF0D9', landLine: '#9CCB95'};
export const pop = (f: number, a: number, z = 1e9, fi = 14, fo = 12) => Math.min(ip(f, [a, a + fi], [0, 1]), ip(f, [z - fo, z], [1, 0], EIO));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const shadow = '0 10px 30px rgba(30,45,90,0.09), 0 2px 6px rgba(30,45,90,0.05)';
export {EIO, EO, ip, FONT_HEAD, FONT_UI};

export const Frame: React.FC<{title: string; no: number; head: string; tag?: string; f: number; children?: React.ReactNode}> = ({title, no, head, tag, f, children}) => (
  <div style={{position: 'absolute', inset: 0, background: K.bg, fontFamily: FONT_UI, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 64, background: K.bar, display: 'flex', alignItems: 'center', padding: '0 26px', boxSizing: 'border-box', gap: 11}}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} style={{width: 19, height: 19, borderRadius: 10, background: c}} />)}
      <span style={{marginLeft: 20, fontSize: 23, fontWeight: 600, color: K.sub}}>{title}</span>
      <span style={{marginLeft: 'auto', fontSize: 19, fontWeight: 700, letterSpacing: 2, color: K.faint}}>{String(no).padStart(2, '0')} / 14</span>
    </div>
    <div style={{position: 'absolute', left: 80, top: 100, opacity: ip(f, [6, 24], [0, 1]), transform: `translateY(${(1 - ip(f, [6, 24], [0, 1])) * 20}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: K.blue}}>
        <span style={{width: 12, height: 12, borderRadius: 6, background: K.blue}} />{tag ?? `CHAPTER ${String(no).padStart(2, '0')}`}
      </div>
      <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 58, letterSpacing: -1.4, color: K.ink, marginTop: 6, whiteSpace: 'nowrap'}}>{head}</div>
    </div>
    {children}
  </div>
);

/** sub-screen that is visible between frames a..z (slides in from the right, out to the left) */
export const View: React.FC<{f: number; a: number; z?: number; children?: React.ReactNode}> = ({f, a, z = 1e9, children}) => {
  if (f < a - 2 || f > z + 2) return null;
  const i = ip(f, [a, a + 16], [0, 1]), o = ip(f, [z - 14, z], [0, 1], EIO);
  return <div style={{position: 'absolute', inset: 0, opacity: i * (1 - o), transform: `translateX(${(1 - i) * 70 - o * 70}px)`}}>{children}</div>;
};

export const Box: React.FC<{x: number; y: number; w?: number; h?: number; t?: number; pad?: number; r?: number; bg?: string; border?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, t = 1, pad = 28, r = 28, bg = '#fff', border, style, children}) =>
  t <= 0.001 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: pad, borderRadius: r, background: bg, border: border ? `3px solid ${border}` : undefined, boxShadow: shadow, opacity: t, transform: `translateY(${(1 - t) * 22}px)`, ...style}}>{children}</div>
  );

export const Tx: React.FC<{s?: number; w?: number; c?: string; head?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({s = 30, w = 500, c = K.ink, head, style, children}) => (
  <div style={{fontFamily: head ? FONT_HEAD : FONT_UI, fontSize: s, fontWeight: w, color: c, lineHeight: 1.28, letterSpacing: head ? -0.6 : 0, ...style}}>{children}</div>
);
export const Tag: React.FC<{c?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({c = K.faint, children, style}) => (
  <div style={{fontFamily: FONT_UI, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, textTransform: 'uppercase', color: c, ...style}}>{children}</div>
);
/** free-floating text block */
export const At: React.FC<{x: number; y: number; w?: number; t?: number; center?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, t = 1, center, style, children}) =>
  t <= 0.001 ? null : <div style={{position: 'absolute', left: x, top: y, width: w, opacity: t, transform: `translateY(${(1 - t) * 16}px)`, textAlign: center ? 'center' : undefined, ...style}}>{children}</div>;
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({c = K.blue, s = 24, solid, children, style}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: 10, padding: `${s * 0.36}px ${s * 0.8}px`, borderRadius: 999, background: solid ? c : `${c}1F`, color: solid ? '#fff' : c, fontFamily: FONT_UI, fontWeight: 700, fontSize: s, whiteSpace: 'nowrap', ...style}}>{children}</span>
);

/* ---------- icons (24-unit stroke icons) */
const IC: Record<string, React.ReactNode> = {
  laptop: <><rect x={4} y={5} width={16} height={11} rx={1.5} /><path d="M2 19.5h20" /></>,
  phone: <><rect x={7} y={2.5} width={10} height={19} rx={2.2} /><path d="M11 18.5h2" /></>,
  router: <><rect x={3} y={13} width={18} height={6.5} rx={2} /><path d="M7 13 5 5M17 13l2-8M7 16.3h.1M10.5 16.3h.1" /></>,
  server: <><rect x={4} y={3} width={16} height={5} rx={1.2} /><rect x={4} y={9.5} width={16} height={5} rx={1.2} /><rect x={4} y={16} width={16} height={5} rx={1.2} /><path d="M7 5.5h.1M7 12h.1M7 18.5h.1" /></>,
  tower: <><path d="M12 9v12M8 21l4-12 4 12M9.3 17h5.4" /><path d="M8 6.5a5.5 5.5 0 0 1 8 0M5.5 4a9 9 0 0 1 13 0" /></>,
  globe: <><circle cx={12} cy={12} r={9} /><ellipse cx={12} cy={12} rx={4} ry={9} /><path d="M3 12h18M4.5 7h15M4.5 17h15" /></>,
  cloud: <path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10.5a4 4 0 0 1 0 8z" />,
  lock: <><rect x={5} y={10.5} width={14} height={10} rx={2} /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></>,
  tv: <><rect x={3} y={4.5} width={18} height={12} rx={1.5} /><path d="M8 20h8M12 16.5V20" /></>,
  home: <path d="M3.5 11.5 12 4l8.5 7.5M6 10v10h12V10" />,
  ship: <><path d="M3 15h18l-2.5 5h-13zM7 15V9h7l3 6M10 9V5h2" /></>,
  book: <><path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10M9 8h5" /></>,
  mail: <><rect x={3} y={5.5} width={18} height={13} rx={2} /><path d="m3.5 7 8.5 6.5L20.5 7" /></>,
  microwave: <><rect x={2.5} y={5.5} width={19} height={13} rx={1.8} /><rect x={5} y={8} width={10} height={8} rx={1} /><path d="M18 9h.1M18 12h.1M18 15h.1" /></>,
  bt: <path d="m7 7.5 10 9-5 4.5V3l5 4.5-10 9" />,
  check: <path d="m4.5 12.5 5 5L19.5 7" />,
  cross: <path d="M6 6l12 12M18 6 6 18" />,
  play: <path d="M8 5l11 7-11 7z" />,
  down: <path d="M12 4v15M6 13l6 6 6-6" />,
  up: <path d="M12 20V5M6 11l6-6 6 6" />,
  user: <><circle cx={12} cy={8} r={4} /><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" /></>,
  sat: <><rect x={9} y={9} width={6} height={6} rx={1} transform="rotate(45 12 12)" /><path d="m6.5 6.5-3-3M17.5 17.5l3 3M4 9l5-5M15 20l5-5M12 16v4" /></>,
  wifi: <><path d="M2.5 9a14 14 0 0 1 19 0M6 12.5a9 9 0 0 1 12 0M9.3 16a4.2 4.2 0 0 1 5.4 0" /><path d="M12 19.3h.1" /></>,
  image: <><rect x={3} y={4.5} width={18} height={15} rx={2} /><path d="m3.5 16 5-5 4 4 3-3 5 5" /><circle cx={15.5} cy={9} r={1.4} /></>,
  bolt: <path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z" />,
  building: <><path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3" /></>,
  wall: <path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7M15 5v4.7M6 9.7v4.6M12 9.7v4.6M18 9.7v4.6M9 14.3V19M15 14.3V19" />,
  refresh: <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4v4h-4" />,
  shield: <path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z" />,
  gauge: <><path d="M4 17a8.5 8.5 0 1 1 16 0" /><path d="m12 14 4-5" /></>,
  thumb: <path d="M7 10.5v9H4v-9zM7 11l4-7c1.6 0 2.5 1.2 2.2 2.7L12.5 10H18a2 2 0 0 1 2 2.4l-1.2 5.5a2 2 0 0 1-2 1.6H7" />,
  share: <><circle cx={6} cy={12} r={2.5} /><circle cx={17.5} cy={5.5} r={2.5} /><circle cx={17.5} cy={18.5} r={2.5} /><path d="m8.2 10.8 7-4M8.2 13.2l7 4" /></>,
  bell: <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 21h4" />,
  chat: <path d="M4 5h16v11H10l-5 4v-4H4z" />,
};
export const Ico: React.FC<{n: string; size?: number; c?: string; sw?: number; fill?: boolean}> = ({n, size = 48, c = K.ink, sw = 1.8, fill}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? c : 'none'} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0}}>{IC[n]}</svg>
);
/** coloured rounded icon tile centred at (x, y) with a label underneath */
export const Node: React.FC<{x: number; y: number; n: string; label?: string; sub?: string; t?: number; c?: string; size?: number; dim?: number; ring?: number}> = ({x, y, n, label, sub, t = 1, c = K.blue, size = 110, dim = 0, ring = 0}) =>
  t <= 0.001 ? null : (
    <div style={{position: 'absolute', left: x - 200, top: y - size / 2, width: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t * (1 - 0.65 * dim), transform: `scale(${0.85 + 0.15 * t})`, transformOrigin: `50% ${size / 2}px`}}>
      <div style={{width: size, height: size, borderRadius: size * 0.28, background: `linear-gradient(140deg, ${c}BB, ${c})`, boxShadow: `0 12px 26px ${c}44${ring > 0 ? `, 0 0 0 ${8 * ring}px ${c}33` : ''}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Ico n={n} size={size * 0.58} c="#fff" sw={1.9} />
      </div>
      {label && <div style={{marginTop: 12, fontFamily: FONT_UI, fontWeight: 700, fontSize: 26, color: K.ink, whiteSpace: 'nowrap'}}>{label}</div>}
      {sub && <div style={{marginTop: 2, fontFamily: FONT_UI, fontWeight: 500, fontSize: 21, color: K.sub, whiteSpace: 'nowrap'}}>{sub}</div>}
    </div>
  );

/** line from a to b drawn with progress t; optional travelling dots */
export const Link: React.FC<{a: [number, number]; b: [number, number]; t?: number; f?: number; c?: string; w?: number; dots?: number; speed?: number; dash?: boolean; rev?: boolean; op?: number}> = ({a, b, t = 1, f = 0, c = K.blue, w = 6, dots = 0, speed = 0.012, dash, rev, op = 1}) => {
  if (t <= 0.001) return null;
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: op}}>
      <line x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], t)} y2={lerp(a[1], b[1], t)} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '4 16' : undefined} opacity={dots ? 0.35 : 1} />
      {t >= 1 && Array.from({length: dots}).map((_, k) => { let u = (f * speed * (600 / Math.max(L, 1)) + k / dots) % 1; if (rev) u = 1 - u; return <circle key={k} cx={lerp(a[0], b[0], u)} cy={lerp(a[1], b[1], u)} r={w * 1.5} fill="#fff" stroke={c} strokeWidth={w * 0.7} />; })}
    </svg>
  );
};
/** wireless: expanding arcs from (x, y) */
export const Waves: React.FC<{x: number; y: number; f: number; t?: number; c?: string; r?: number; n?: number; from?: number; to?: number; w?: number}> = ({x, y, f, t = 1, c = K.blue, r = 260, n = 4, from = 0, to = 360, w = 6}) => {
  if (t <= 0.001) return null;
  const arc = (rad: number) => {
    if (to - from >= 360) return `M ${x - rad} ${y} a ${rad} ${rad} 0 1 0 ${rad * 2} 0 a ${rad} ${rad} 0 1 0 ${-rad * 2} 0`;
    const p = (d: number) => [x + rad * Math.cos((d * Math.PI) / 180), y + rad * Math.sin((d * Math.PI) / 180)];
    const [s, e] = [p(from), p(to)];
    return `M ${s[0]} ${s[1]} A ${rad} ${rad} 0 ${to - from > 180 ? 1 : 0} 1 ${e[0]} ${e[1]}`;
  };
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: t}}>
      {Array.from({length: n}).map((_, k) => { const u = (f / 46 + k / n) % 1; return <path key={k} d={arc(24 + u * r)} fill="none" stroke={c} strokeWidth={w * (1 - 0.5 * u)} strokeLinecap="round" opacity={(1 - u) * 0.75} />; })}
    </svg>
  );
};
export const Bar: React.FC<{p: number; c?: string; h?: number}> = ({p, c = K.blue, h = 14}) => (
  <div style={{height: h, borderRadius: h, background: 'rgba(30,40,70,0.08)', overflow: 'hidden'}}><div style={{width: `${Math.max(0, Math.min(1, p)) * 100}%`, height: '100%', borderRadius: h, background: c}} /></div>
);
/** row: icon tile + title + subtitle, used inside boxes */
export const Row: React.FC<{n: string; c?: string; title: React.ReactNode; sub?: React.ReactNode; t?: number; size?: number; hi?: number}> = ({n, c = K.blue, title, sub, t = 1, size = 68, hi = 0}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: t, transform: `translateX(${(1 - t) * 24}px)`}}>
    <div style={{width: size, height: size, borderRadius: size * 0.28, background: `linear-gradient(140deg, ${c}BB, ${c})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 8px 18px ${c}44${hi > 0 ? `, 0 0 0 ${6 * hi}px ${c}33` : ''}`}}><Ico n={n} size={size * 0.58} c="#fff" /></div>
    <div>
      <div style={{fontFamily: FONT_UI, fontSize: 30, fontWeight: 700, color: K.ink, lineHeight: 1.25}}>{title}</div>
      {sub && <div style={{fontFamily: FONT_UI, fontSize: 23, fontWeight: 500, color: K.sub, lineHeight: 1.35}}>{sub}</div>}
    </div>
  </div>
);
/** big key-fact banner near the bottom */
export const Fact: React.FC<{t: number; c?: string; n?: string; y?: number; children?: React.ReactNode}> = ({t, c = K.blue, n = 'bolt', y = 930, children}) =>
  t <= 0.001 ? null : (
    <div style={{position: 'absolute', left: 0, width: 1920, top: y, display: 'flex', justifyContent: 'center', opacity: t, transform: `translateY(${(1 - t) * 18}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 34px', borderRadius: 999, background: '#fff', border: `3px solid ${c}`, boxShadow: shadow, fontFamily: FONT_UI, fontSize: 32, fontWeight: 700, color: K.ink, whiteSpace: 'nowrap'}}>
        <Ico n={n} size={36} c={c} sw={2.2} />{children}
      </div>
    </div>
  );
