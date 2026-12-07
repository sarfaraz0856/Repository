import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/noto-sans-devanagari/400.css';
import '@fontsource/noto-sans-devanagari/500.css';
import '@fontsource/noto-sans-devanagari/600.css';
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {EIO, ip} from '../anim';
import {C, FONT_HEAD, FONT_UI, PHONE} from '../theme';
import {Phone} from '../components/Phone';
import {Card, Dot, IconTile, SH, SW, Tap} from '../long/kit';
import data from './timeline.json';

/** Wi-Fi sample in the Google Lens video's layout (creator asked: "Google Lens ke jaise bana do"):
 *  light backdrop, big phone in the centre, chapter tag + heading + narration text on the left, glass cards on the right. */
type TL = {fps: number; durationInFrames: number; cues: {file: string; text: string; from: number; dur: number}[]; beats: Record<string, number>};
const TLD = data as TL;
const b = TLD.beats;
export const DEV = "'Noto Sans Devanagari', 'Inter', sans-serif";
export const pop = (f: number, a: number, z = 1e9) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));
export const U = {bg: '#F4F6FB', card: '#FFFFFF', line: '#E6EAF2', coral: '#FF6B4A', teal: '#12B5A6'};

export const useFonts = () => {
  const [h] = useState(() => delayRender('wifi-lens-fonts'));
  useEffect(() => {
    const fam = ['400 20px Inter', '500 20px Inter', '600 20px Inter', '700 20px Inter', '800 20px Inter', '800 20px "Plus Jakarta Sans"', '700 20px "Plus Jakarta Sans"', '400 20px "Noto Sans Devanagari"', '500 20px "Noto Sans Devanagari"', '600 20px "Noto Sans Devanagari"'];
    Promise.all(fam.map((x) => document.fonts.load(x, 'आप Laptop या Phone पर एक Video'))).then(() => document.fonts.ready).finally(() => continueRender(h));
  }, [h]);
};

export const Backdrop: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(135deg, #F8FAFD 0%, #EEF2F9 48%, #F5F2FA 100%)'}}>
    {[[260, 180, 900, C.blue], [1700, 240, 760, C.green], [1600, 940, 820, C.yellow], [360, 980, 760, C.red]].map(([x, y, s, c], i) => (
      <div key={i} style={{position: 'absolute', left: (x as number) - (s as number) / 2, top: (y as number) - (s as number) / 2, width: s as number, height: s as number, borderRadius: '50%', background: `radial-gradient(circle, ${c} 0%, transparent 68%)`, opacity: 0.2}} />
    ))}
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(60,80,120,0.16) 1.3px, transparent 1.4px)', backgroundSize: '32px 32px', WebkitMaskImage: 'radial-gradient(ellipse 70% 65% at 50% 50%, #000 0%, transparent 85%)', opacity: 0.5}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(40,55,90,0.10) 100%)'}} />
  </AbsoluteFill>
);

export const Wifi: React.FC<{size?: number; lit?: number; color?: string}> = ({size = 24, lit = 3, color = C.ink}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M ${32 - k * 16} ${64 - k * 13} A ${26 + k * 22} ${26 + k * 22} 0 0 1 ${68 + k * 16} ${64 - k * 13}`} stroke={k < lit ? color : 'rgba(30,40,70,0.16)'} strokeWidth={9} fill="none" strokeLinecap="round" />
    ))}
    <circle cx={50} cy={80} r={7} fill={lit > 0 ? color : 'rgba(30,40,70,0.16)'} />
  </svg>
);

const Status: React.FC<{dark?: boolean}> = ({dark}) => (
  <div style={{position: 'absolute', top: 14, left: 0, width: SW, height: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px', boxSizing: 'border-box', fontFamily: FONT_UI, fontWeight: 700, fontSize: 15, color: dark ? '#fff' : C.ink}}>
    <span>9:41</span>
    <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
      <Wifi size={18} color={dark ? '#fff' : C.ink} />
      <div style={{width: 24, height: 12, borderRadius: 3, border: `1.5px solid ${dark ? '#fff' : C.ink}`, padding: 1.5, boxSizing: 'border-box'}}><div style={{width: '78%', height: '100%', background: dark ? '#fff' : C.ink, borderRadius: 1}} /></div>
    </div>
  </div>
);
const Head: React.FC<{title: string; back?: string}> = ({title, back}) => (
  <div style={{position: 'absolute', top: 56, left: 0, width: SW, height: 50, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', boxSizing: 'border-box', fontFamily: FONT_UI, fontWeight: 700, fontSize: 22, color: C.ink}}>
    {back !== undefined && <span style={{color: C.blue, fontSize: 28, marginTop: -4}}>‹</span>}
    {title}
  </div>
);

/* ---------- screen 1: video app */
const VideoApp: React.FC<{f: number}> = ({f}) => {
  const loadEnd = b.click + 12, playing = f >= loadEnd;
  const prog = playing ? ip(f, [loadEnd, loadEnd + 600], [0.02, 0.45], (t) => t) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, background: U.bg, fontFamily: FONT_UI}}>
      <Status />
      <div style={{position: 'absolute', top: 56, left: 0, width: SW, height: 50, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', boxSizing: 'border-box', fontWeight: 800, fontSize: 22, color: C.ink}}>
        <div style={{width: 32, height: 23, borderRadius: 7, background: U.coral, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={12} height={12}><path d="M2 1 L11 6 L2 11 Z" fill="#fff" /></svg></div>
        Kiran Videos
      </div>
      <div style={{position: 'absolute', top: 112, left: 0, width: SW, height: 226, overflow: 'hidden'}}>
        <svg width={SW} height={226} viewBox="0 0 1060 500" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8CC8FF" /><stop offset="0.6" stopColor="#D8EEFF" /><stop offset="1" stopColor="#FFF1D6" /></linearGradient></defs>
          <rect width={1060} height={500} fill="url(#lsky)" />
          <circle cx={780} cy={playing ? 130 - (f - loadEnd) * 0.08 : 130} r={56} fill="#FFD76A" />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={((k * 380 + (playing ? (f - loadEnd) * (1 + k * 0.4) : 0)) % 1300) - 120} cy={100 + k * 45} rx={110} ry={26} fill="#fff" opacity={0.8} />)}
          <path d="M0 500 L0 330 L150 210 L260 300 L400 160 L560 320 L700 190 L860 310 L960 230 L1060 300 L1060 500 Z" fill="#6E8FB8" />
          <path d="M400 160 L360 205 L400 195 L440 215 Z M700 190 L668 228 L704 220 L736 236 Z" fill="#fff" />
          <path d="M0 500 L0 400 L200 300 L360 390 L520 280 L700 400 L880 320 L1060 410 L1060 500 Z" fill="#3F7D5A" />
        </svg>
        {!playing && (
          <div style={{position: 'absolute', left: SW / 2 - 36, top: 113 - 36, width: 72, height: 72, borderRadius: 36, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {f < b.click ? <svg width={32} height={32}><path d="M9 4 L29 16 L9 28 Z" fill="#fff" /></svg>
              : <svg width={46} height={46} style={{transform: `rotate(${(f - b.click) * 30}deg)`}}><circle cx={23} cy={23} r={17} stroke="#fff" strokeWidth={4.5} fill="none" strokeDasharray="76 36" strokeLinecap="round" /></svg>}
          </div>
        )}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, background: 'rgba(255,255,255,0.5)'}}><div style={{width: `${prog * 100}%`, height: '100%', background: U.coral}} /></div>
      </div>
      <div style={{position: 'absolute', top: 352, left: 20, width: SW - 40}}>
        <div style={{fontSize: 20, fontWeight: 700, color: C.ink}}>Manali Trip · Day 1</div>
        <div style={{fontSize: 14, color: C.faint, marginTop: 4}}>Kiran Travels · 1.2 lakh views</div>
        <div style={{display: 'flex', gap: 8, marginTop: 12}}>{['Like 8.4K', 'Share', 'Save'].map((t) => <div key={t} style={{padding: '7px 14px', borderRadius: 16, background: '#fff', border: `1px solid ${U.line}`, color: C.ink, fontSize: 13.5, fontWeight: 600}}>{t}</div>)}</div>
      </div>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} style={{position: 'absolute', top: 462 + k * 94, left: 20, width: SW - 40, display: 'flex', gap: 12}}>
          <div style={{width: 132, height: 78, borderRadius: 10, background: ['#BFD7FF', '#FFD3C7', '#C9EBD3', '#FFE9A8'][k]}} />
          <div style={{flex: 1, paddingTop: 6}}>
            <div style={{height: 12, borderRadius: 6, background: '#DDE3EE', width: '92%'}} />
            <div style={{height: 12, borderRadius: 6, background: '#DDE3EE', width: '62%', marginTop: 9}} />
            <div style={{height: 9, borderRadius: 5, background: '#E9EDF5', width: '40%', marginTop: 11}} />
          </div>
        </div>
      ))}
      <Tap f={f} at={b.click} x={SW / 2} y={225} />
    </div>
  );
};

/* ---------- screen 2: connection details */
const Details: React.FC<{f: number}> = ({f}) => {
  const km = Math.round(ip(f, [b.km, b.km + 36], [0, 3900]) / 10) * 10;
  const rows: [string, string, number, string?][] = [
    ['Wi-Fi Network', 'SharmaHome_5G', b.zoom + 14],
    ['Router IP', '192.168.1.1', b.zoom + 20],
    ['Internet Provider', 'SBK Fibernet', b.zoom + 26],
    ['Video Server', 'video-sg-03', b.server - 4, U.coral],
    ['Server Location', 'Singapore', b.server + 4, U.coral],
  ];
  return (
    <div style={{position: 'absolute', inset: 0, background: U.bg, fontFamily: FONT_UI}}>
      <Status /><Head title="Connection Details" back="" />
      <div style={{position: 'absolute', top: 120, left: 18, width: SW - 36, boxSizing: 'border-box', padding: '20px 16px', borderRadius: 22, background: '#fff', boxShadow: '0 8px 24px rgba(30,45,90,0.08)', textAlign: 'center', opacity: pop(f, b.km - 6)}}>
        <div style={{fontFamily: DEV, fontSize: 16, color: C.sub}}>Video यहाँ से आ रहा है</div>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 56, color: C.blue, lineHeight: 1.15, letterSpacing: -1}}>{km.toLocaleString('en-IN')} km</div>
        <div style={{fontFamily: DEV, fontSize: 16, color: C.sub}}>दूर · Server तक</div>
      </div>
      <div style={{position: 'absolute', top: 300, left: 18, width: SW - 36, borderRadius: 22, background: '#fff', boxShadow: '0 8px 24px rgba(30,45,90,0.08)', overflow: 'hidden'}}>
        {rows.map(([k, v, a, col], i) => (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '19px 18px', borderBottom: i < rows.length - 1 ? `1px solid ${U.line}` : undefined, opacity: pop(f, a), fontSize: 16}}>
            <span style={{color: C.sub}}>{k}</span><span style={{color: col ?? C.ink, fontWeight: 700}}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 630, left: 18, width: SW - 36, boxSizing: 'border-box', padding: '15px 18px', borderRadius: 18, background: '#E7F6EC', color: '#1E8E3E', fontSize: 16, fontWeight: 600, opacity: pop(f, b.server + 16)}}>✓ Ping 62 ms · Quality 1080p</div>
    </div>
  );
};

/* ---------- screen 3: network path (schematic India ↔ Singapore) */
const PATH: [number, number][] = [[318, 560], [300, 490], [255, 410], [200, 360], [146, 285], [110, 220], [88, 162]];
const pathD = PATH.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
const pathAt = (u: number): [number, number] => {
  const seg = PATH.slice(1).map((q, i) => Math.hypot(q[0] - PATH[i][0], q[1] - PATH[i][1])); const L = seg.reduce((a, c) => a + c, 0) * u;
  let acc = 0;
  for (let i = 0; i < seg.length; i++) { if (acc + seg[i] >= L) { const t = (L - acc) / seg[i]; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * t, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * t]; } acc += seg[i]; }
  return PATH[PATH.length - 1];
};
const NetMap: React.FC<{f: number}> = ({f}) => {
  const draw = ip(f, [b.cable - 6, b.cable + 30], [0, 1], EIO);
  const lightOn = f > b.light - 4;
  const city = ip(f, [b.city - 6, b.city + 10], [0, 1]);
  return (
    <div style={{position: 'absolute', inset: 0, background: U.bg, fontFamily: FONT_UI}}>
      <Status /><Head title="Network Path" back="" />
      <div style={{position: 'absolute', top: 116, left: 14, width: SW - 28, height: 610, borderRadius: 22, overflow: 'hidden', background: 'linear-gradient(#CFE8FF, #B5DAFA)', boxShadow: '0 8px 24px rgba(30,45,90,0.10)'}}>
        <svg width={SW - 28} height={610} viewBox="0 0 374 610">
          {Array.from({length: 11}).map((_, i) => <line key={i} x1={0} y1={i * 56} x2={374} y2={i * 56} stroke="#fff" strokeWidth={1} opacity={0.5} />)}
          {Array.from({length: 7}).map((_, i) => <line key={'v' + i} x1={i * 56} y1={0} x2={i * 56} y2={610} stroke="#fff" strokeWidth={1} opacity={0.5} />)}
          <path d="M0 0 L225 0 L196 58 L140 105 L102 143 L74 162 L38 220 L0 238 Z" fill="#DDF0D9" stroke="#9CCB95" strokeWidth={2} />
          <path d="M374 350 L344 410 L326 488 L308 556 L318 610 L374 610 Z" fill="#DDF0D9" stroke="#9CCB95" strokeWidth={2} />
          <text x={20} y={56} fontFamily="Inter" fontWeight={800} fontSize={19} fill="#3F7D5A">INDIA</text>
          <text x={40} y={430} fontFamily="Inter" fontWeight={600} fontSize={16} fill="#5C93C4">Bay of Bengal</text>
          <path d={pathD} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={pathD} stroke={lightOn ? C.blue : '#8AA7C7'} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${draw * 660} 660`} />
          {lightOn && [0, 1, 2, 3].map((k) => { const p = pathAt(((f - b.light) * 0.012 + k / 4) % 1); return <circle key={k} cx={p[0]} cy={p[1]} r={6.5} fill="#fff" stroke={C.blue} strokeWidth={3} />; })}
          <circle cx={318} cy={560} r={11} fill={U.coral} stroke="#fff" strokeWidth={3} />
          <circle cx={88} cy={162} r={9 + 4 * city} fill={C.green} stroke="#fff" strokeWidth={3} opacity={0.4 + 0.6 * city} />
        </svg>
        <div style={{position: 'absolute', left: 108, top: 150, padding: '6px 12px', borderRadius: 14, background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.12)', color: C.ink, fontWeight: 700, fontSize: 14, opacity: pop(f, b.city)}}>Chennai · Landing Station</div>
        <div style={{position: 'absolute', left: 168, top: 520, padding: '6px 12px', borderRadius: 14, background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.12)', color: U.coral, fontWeight: 700, fontSize: 14}}>Server · Singapore</div>
      </div>
      <div style={{position: 'absolute', top: 742, left: 18, width: SW - 36, boxSizing: 'border-box', padding: '13px 16px', borderRadius: 16, background: '#fff', color: C.ink, fontFamily: DEV, fontSize: 15.5, fontWeight: 500, opacity: pop(f, b.cable)}}>Undersea Fiber Cable · समुद्र के नीचे</div>
    </div>
  );
};

/* ---------- screen 4: Wi-Fi settings */
const WifiSettings: React.FC<{f: number}> = ({f}) => {
  const conn = f >= b.device;
  const nets: [string, number][] = [['Kiran_Electronics', 2], ['SBK_Guest', 1], ['Gupta_Home', 2], ['Sharma_2.4G', 3]];
  return (
    <div style={{position: 'absolute', inset: 0, background: U.bg, fontFamily: FONT_UI}}>
      <Status /><Head title="Settings" back="" />
      <div style={{position: 'absolute', top: 110, left: 20, fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 36, color: C.ink}}>Wi-Fi</div>
      <div style={{position: 'absolute', top: 172, left: 18, width: SW - 36, boxSizing: 'border-box', padding: '16px 18px', borderRadius: 20, background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 17, fontWeight: 600, color: C.ink}}>
        Wi-Fi<div style={{width: 50, height: 30, borderRadius: 15, background: C.green, position: 'relative'}}><div style={{position: 'absolute', right: 3, top: 3, width: 24, height: 24, borderRadius: 12, background: '#fff'}} /></div>
      </div>
      <div style={{position: 'absolute', top: 252, left: 18, width: SW - 36, boxSizing: 'border-box', padding: '18px', borderRadius: 20, background: '#fff', border: `2px solid ${conn ? C.green : C.blue}`, boxShadow: `0 8px 24px ${conn ? 'rgba(52,168,83,0.18)' : 'rgba(66,133,244,0.18)'}`, display: 'flex', alignItems: 'center', gap: 14}}>
        <Wifi size={40} lit={conn ? 3 : 1 + (Math.floor(f / 8) % 3)} color={conn ? C.green : C.blue} />
        <div style={{flex: 1}}>
          <div style={{fontSize: 18, fontWeight: 700, color: C.ink}}>SharmaHome_5G</div>
          <div style={{fontSize: 14, fontWeight: 600, color: conn ? C.green : C.blue, marginTop: 3}}>{conn ? 'Connected · 5 GHz' : 'Connecting…'}</div>
        </div>
        {conn && <span style={{width: 28, height: 28, borderRadius: 14, background: C.green, color: '#fff', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</span>}
      </div>
      <div style={{position: 'absolute', top: 366, left: 22, fontSize: 13, fontWeight: 700, letterSpacing: 1.6, color: C.faint}}>OTHER NETWORKS</div>
      <div style={{position: 'absolute', top: 394, left: 18, width: SW - 36, borderRadius: 20, background: '#fff', overflow: 'hidden'}}>
        {nets.map(([n, l], i) => (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '15px 18px', borderBottom: i < nets.length - 1 ? `1px solid ${U.line}` : undefined, fontSize: 16, fontWeight: 500, color: C.ink}}>
            <Wifi size={26} lit={l} color={C.sub} /><span style={{flex: 1}}>{n}</span>
            <svg width={14} height={17} viewBox="0 0 14 17"><rect x={1} y={7} width={12} height={9} rx={2} fill={C.faint} /><path d="M3.5 7 V4.5 a3.5 3.5 0 0 1 7 0 V7" stroke={C.faint} strokeWidth={2} fill="none" /></svg>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 664, left: 18, width: SW - 36, boxSizing: 'border-box', padding: '14px 18px', borderRadius: 18, background: '#E7F6EC', color: '#1E8E3E', fontFamily: DEV, fontSize: 15.5, fontWeight: 600, opacity: pop(f, b.device + 10)}}>✓ Internet चालू · Video चल रहा है</div>
    </div>
  );
};

const SEG: {from: number; S: React.FC<{f: number}>}[] = [{from: 0, S: VideoApp}, {from: b.zoom, S: Details}, {from: b.dive, S: NetMap}, {from: b.router - 14, S: WifiSettings}];
const Screen: React.FC<{f: number}> = ({f}) => {
  let k = 0;
  SEG.forEach((s, i) => { if (f >= s.from) k = i; });
  const Cur = SEG[k].S, lf = f - SEG[k].from, xf = 16;
  if (k > 0 && lf < xf) {
    const Prev = SEG[k - 1].S;
    return <div style={{position: 'absolute', inset: 0}}><Prev f={f} /><div style={{position: 'absolute', inset: 0, opacity: ip(lf, [0, xf], [0, 1], EIO)}}><Cur f={f} /></div></div>;
  }
  return <div style={{position: 'absolute', inset: 0}}><Cur f={f} /></div>;
};

/* ---------- right-hand glass cards */
const RX = 1290, RW = 520;
const Label: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{fontSize: 14, fontWeight: 700, letterSpacing: 2, color: C.faint, textTransform: 'uppercase', marginBottom: 12}}>{children}</div>;
const Row: React.FC<{color: string; icon: React.ReactNode; title: string; sub: string; t?: number}> = ({color, icon, title, sub, t = 1}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: t, transform: `translateX(${(1 - t) * 20}px)`}}>
    <IconTile color={color} size={58}><span style={{fontSize: 26, fontWeight: 800, fontFamily: FONT_UI}}>{icon}</span></IconTile>
    <div>
      <div style={{fontFamily: DEV, fontSize: 25, fontWeight: 600, color: C.ink, lineHeight: 1.3}}>{title}</div>
      <div style={{fontFamily: DEV, fontSize: 18.5, color: C.sub, lineHeight: 1.45}}>{sub}</div>
    </div>
  </div>
);
export const Side: React.FC<{f: number; dev?: string}> = ({f, dev = 'Phone'}) => {
  const steps: [string, string, string, number][] = [['1', 'Server', C.red, b.title + 20], ['2', 'Undersea Cable', C.blue, b.title + 30], ['3', 'Wi-Fi Router', C.yellow, b.title + 40], ['4', 'आपका Device', C.green, b.title + 50]];
  return (
    <>
      {/* 1: video starts */}
      <Card x={RX} y={300} w={RW} t={pop(f, b.click + 4, b.zoom + 4)}>
        <Label>Tap → Play</Label>
        <Row color={C.blue} icon={<svg width={26} height={26} viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#fff" /></svg>} title="Video Play किया" sub={`${dev} ने Internet से Video माँगा`} />
      </Card>
      <Card x={RX} y={490} w={RW} t={pop(f, b.plays - 40, b.zoom + 4)}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
          <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 68, color: C.green, letterSpacing: -2}}>0.4</span>
          <span style={{fontFamily: DEV, fontSize: 26, fontWeight: 600, color: C.ink}}>sec में Video शुरू</span>
        </div>
        <div style={{fontFamily: DEV, fontSize: 18.5, color: C.sub}}>एक Second से भी कम</div>
      </Card>
      {/* 2: far-away server */}
      <Card x={RX} y={280} w={RW} t={pop(f, b.km, b.dive + 4)}>
        <Label>Video कहाँ रखा है?</Label>
        <Row color={C.red} icon="S" title="दूर किसी Server पर" sub="हज़ारों किलोमीटर दूर · यहाँ Singapore" />
      </Card>
      <Card x={RX} y={490} w={RW} t={pop(f, b.server, b.dive + 4)}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: FONT_UI, fontWeight: 700, fontSize: 19, color: C.ink}}>
          <span style={{display: 'flex', alignItems: 'center', gap: 8}}><Dot c={C.green} />आपका {dev}</span>
          <span style={{flex: 1, height: 3, margin: '0 14px', background: `repeating-linear-gradient(90deg, ${C.blue} 0 10px, transparent 10px 18px)`, backgroundPositionX: -f * 1.2}} />
          <span style={{display: 'flex', alignItems: 'center', gap: 8}}><Dot c={C.red} />Server</span>
        </div>
        <div style={{fontFamily: DEV, fontSize: 18.5, color: C.sub, marginTop: 10, textAlign: 'center'}}>≈ 3,900 km</div>
      </Card>
      {/* 3: undersea cable */}
      <Card x={RX} y={280} w={RW} t={pop(f, b.cable, b.router - 10)}>
        <Label>Undersea Cable</Label>
        <Row color={C.blue} icon={<svg width={32} height={32} viewBox="0 0 32 32"><path d="M3 12 q5 -6 10 0 t10 0 t6 -2 M3 22 q5 -6 10 0 t10 0 t6 -2" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" /></svg>} title="समुद्र के नीचे बिछी Cables" sub="काँच के पतले Fiber · देशों को जोड़ते हैं" />
      </Card>
      <Card x={RX} y={490} w={RW} t={pop(f, b.light, b.router - 10)}>
        <Row color={C.yellow} icon={<svg width={30} height={30} viewBox="0 0 24 24"><path d="M13 2L5 13h6l-1 9 8-11h-6z" fill="#fff" /></svg>} title="Data = Light" sub="Fiber में ≈ 2 लाख km हर Second" />
      </Card>
      <Card x={RX} y={672} w={RW} t={pop(f, b.city, b.router - 10)}>
        <Row color={C.green} icon={<svg width={30} height={30} viewBox="0 0 24 24"><path d="M12 4v14M6 12l6 6 6-6" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>} title="आपके शहर तक" sub="Landing Station → Internet Provider" />
      </Card>
      {/* 4: router + radio waves */}
      <Card x={RX} y={280} w={RW} t={pop(f, b.router, b.title)}>
        <Label>Wi-Fi Router</Label>
        <Row color={C.blue} icon="R" title="Cable का Data → Radio Waves" sub="Router Data को Waves में बदलता है" />
      </Card>
      <Card x={RX} y={490} w={RW} t={pop(f, b.waves, b.title)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <svg width={150} height={64} viewBox="0 0 150 64">
            <path d={Array.from({length: 76}).map((_, i) => `${i ? 'L' : 'M'}${i * 2} ${32 + 20 * Math.sin(i / 5 - f / 5)}`).join(' ')} stroke={C.blue} strokeWidth={4} fill="none" strokeLinecap="round" />
          </svg>
          <div>
            <div style={{fontFamily: DEV, fontSize: 24, fontWeight: 600, color: C.ink}}>हवा के रास्ते</div>
            <div style={{fontFamily: FONT_UI, fontSize: 18, color: C.sub}}>2.4 GHz · 5 GHz</div>
          </div>
        </div>
      </Card>
      <Card x={RX} y={654} w={RW} t={pop(f, b.device + 6, b.title)}>
        <Row color={C.green} icon={<svg width={30} height={30} viewBox="0 0 24 24"><path d="M5 12.5l5 5 9-10" stroke="#fff" strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>} title="Device तक पहुँच गया" sub="SharmaHome_5G · Connected" />
      </Card>
      {/* 5: today's journey */}
      <Card x={RX} y={270} w={RW} t={pop(f, b.title + 10)}>
        <Label>आज का सफ़र · Step by Step</Label>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          {steps.map(([n, t, c, a]) => {
            const v = ip(f, [a, a + 14], [0, 1]);
            return (
              <div key={n} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: v, transform: `translateX(${(1 - v) * 20}px)`}}>
                <span style={{width: 40, height: 40, borderRadius: 20, background: c, color: '#fff', fontFamily: FONT_UI, fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 14px ${c}55`}}>{n}</span>
                <span style={{fontFamily: DEV, fontSize: 26, fontWeight: 600, color: C.ink}}>{t}</span>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
};

/* ---------- left panel: tag, heading, narration text, progress bars */
export const Left: React.FC<{f: number; hs?: number; sw?: number; ss?: number}> = ({f, hs = 68, sw = 540, ss = 24}) => {
  const item = (d: number): React.CSSProperties => { const t = ip(f, [d, d + 18], [0, 1]); return {opacity: t, transform: `translateY(${(1 - t) * 30}px)`, filter: t < 1 ? `blur(${(1 - t) * 7}px)` : undefined}; };
  let sub: React.ReactNode = null;
  TLD.cues.forEach((c, i) => {
    const next = TLD.cues[i + 1];
    const end = next ? next.from - 2 : c.from + c.dur + 60;
    const t = Math.min(ip(f, [c.from - 6, c.from + 8], [0, 1]), ip(f, [end - 8, end], [1, 0]));
    if (t > 0.001) sub = <div key={i} style={{position: 'absolute', top: 0, left: 0, width: sw, opacity: t, transform: `translateY(${(1 - t) * 10}px)`, fontFamily: DEV, fontSize: ss, fontWeight: 500, lineHeight: 1.62, color: C.sub}}>{c.text}</div>;
  });
  return (
    <div style={{position: 'absolute', left: 96, top: 0, width: 560, height: 1080}}>
      <div style={{position: 'absolute', top: 196, ...item(4), display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 10, height: 10, borderRadius: 5, background: C.blue, boxShadow: `0 0 12px ${C.blue}`}} />
        <span style={{fontFamily: FONT_UI, fontSize: 16, fontWeight: 600, letterSpacing: 2.4, textTransform: 'uppercase', color: C.sub}}>An Internet documentary</span>
      </div>
      <div style={{position: 'absolute', top: 246}}>
        {['HOW WI-FI &', 'INTERNET WORK'].map((l, i) => <div key={i} style={{...item(8 + i * 4), fontFamily: FONT_HEAD, fontWeight: 800, fontSize: hs, lineHeight: 1.05, letterSpacing: -1.2, color: C.ink, whiteSpace: 'nowrap'}}>{l}</div>)}
      </div>
      <div style={{position: 'absolute', top: 246 + 2 * hs * 1.05 + 40}}>{sub}</div>
      <div style={{position: 'absolute', top: 1000, display: 'flex', gap: 8, opacity: ip(f, [30, 60], [0, 1])}}>
        {Array.from({length: 12}).map((_, k) => (
          <div key={k} style={{width: 40, height: 5, borderRadius: 3, background: 'rgba(30,40,70,0.10)', overflow: 'hidden'}}>
            <div style={{width: k === 0 ? `${ip(f, [0, TLD.durationInFrames], [0, 100], (v) => v)}%` : 0, height: '100%', background: C.blue}} />
          </div>
        ))}
      </div>
    </div>
  );
};

export const WifiLensScene: React.FC<{f: number}> = ({f}) => {
  const enter = ip(f, [0, 36], [0, 1]);
  const D = TLD.durationInFrames;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Backdrop />
      <AbsoluteFill style={{opacity: enter, transform: `scale(${0.985 + 0.015 * enter})`, transformOrigin: '960px 540px'}}>
        <Phone x={PHONE.x} y={PHONE.y} scale={1.19} screen={<div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH}}><Screen f={f} /></div>} />
      </AbsoluteFill>
      <Side f={f} />
      <Left f={f} />
      <AbsoluteFill style={{background: '#F8FAFD', opacity: ip(f, [0, 14], [1, 0])}} />
      <AbsoluteFill style={{background: '#05070C', opacity: ip(f, [D - 30, D - 1], [0, 1], EIO)}} />
    </AbsoluteFill>
  );
};

export const WifiLensSample: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  return (
    <>
      <WifiLensScene f={f} />
      <Audio src={staticFile('wifi/sample_soundtrack.wav')} />
    </>
  );
};
