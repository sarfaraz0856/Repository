import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {EIO, ip} from '../anim';
import {C, FONT_HEAD, FONT_UI} from '../theme';
import {Backdrop, DEV, Left, pop, Side, U, useFonts, Wifi} from './WifiLensSample';
import data from './timeline.json';

/** Google Lens layout, but the device in the centre is a LAPTOP (creator's choice: "Lens style + Laptop/PC"). */
type TL = {fps: number; durationInFrames: number; cues: {text: string; from: number; dur: number}[]; beats: Record<string, number>};
const TLD = data as unknown as TL;
const b = TLD.beats;
const LW = 1040, LH = 650; // laptop screen design units
const FullCtx = React.createContext(false);
const shadow = '0 8px 24px rgba(30,45,90,0.08)';

const TitleBar: React.FC<{title: string}> = ({title}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: LW, height: 44, background: '#E6EAF2', display: 'flex', alignItems: 'center', padding: '0 16px', boxSizing: 'border-box', gap: 8, fontFamily: FONT_UI, fontSize: 16, fontWeight: 600, color: C.sub}}>
    {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} style={{width: 13, height: 13, borderRadius: 7, background: c}} />)}
    <span style={{marginLeft: 14}}>{title}</span>
  </div>
);

/* ---------- 1: browser with a video site */
const Browser: React.FC<{f: number}> = ({f}) => {
  const loadEnd = b.click + 12, playing = f >= loadEnd;
  const prog = playing ? ip(f, [loadEnd, loadEnd + 600], [0.02, 0.45], (t) => t) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, background: U.bg, fontFamily: FONT_UI}}>
      <TitleBar title="Kiran Videos" />
      <div style={{position: 'absolute', left: 0, top: 44, width: LW, height: 42, background: '#fff', borderBottom: `1px solid ${U.line}`, display: 'flex', alignItems: 'center', padding: '0 16px', boxSizing: 'border-box', gap: 12, color: C.faint, fontSize: 18}}>
        <span>←</span><span>→</span><span>⟳</span>
        <div style={{flex: 1, height: 28, borderRadius: 14, background: U.bg, display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 14.5, color: C.sub, gap: 8}}>
          <svg width={11} height={13} viewBox="0 0 14 17"><rect x={1} y={7} width={12} height={9} rx={2} fill={C.green} /><path d="M3.5 7 V4.5 a3.5 3.5 0 0 1 7 0 V7" stroke={C.green} strokeWidth={2} fill="none" /></svg>
          video.kirantravels.in/watch
        </div>
      </div>
      <div style={{position: 'absolute', left: 24, top: 98, display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: 22, color: C.ink}}>
        <div style={{width: 32, height: 23, borderRadius: 7, background: U.coral, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={12} height={12}><path d="M2 1 L11 6 L2 11 Z" fill="#fff" /></svg></div>
        Kiran Videos
      </div>
      <div style={{position: 'absolute', left: 24, top: 140, width: 640, height: 360, borderRadius: 14, overflow: 'hidden', boxShadow: shadow}}>
        <svg width={640} height={360} viewBox="0 0 1060 596" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="lpsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8CC8FF" /><stop offset="0.6" stopColor="#D8EEFF" /><stop offset="1" stopColor="#FFF1D6" /></linearGradient></defs>
          <rect width={1060} height={596} fill="url(#lpsky)" />
          <circle cx={800} cy={playing ? 150 - (f - loadEnd) * 0.08 : 150} r={58} fill="#FFD76A" />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={((k * 380 + (playing ? (f - loadEnd) * (1 + k * 0.4) : 0)) % 1300) - 120} cy={110 + k * 50} rx={110} ry={26} fill="#fff" opacity={0.8} />)}
          <path d="M0 596 L0 400 L150 270 L260 370 L400 210 L560 390 L700 250 L860 380 L960 290 L1060 370 L1060 596 Z" fill="#6E8FB8" />
          <path d="M400 210 L360 258 L400 247 L440 268 Z M700 250 L668 290 L704 281 L736 298 Z" fill="#fff" />
          <path d="M0 596 L0 480 L200 380 L360 470 L520 360 L700 480 L880 400 L1060 490 L1060 596 Z" fill="#3F7D5A" />
        </svg>
        {!playing && (
          <div style={{position: 'absolute', left: 320 - 42, top: 180 - 42, width: 84, height: 84, borderRadius: 42, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {f < b.click ? <svg width={36} height={36}><path d="M10 5 L32 18 L10 31 Z" fill="#fff" /></svg>
              : <svg width={50} height={50} style={{transform: `rotate(${(f - b.click) * 30}deg)`}}><circle cx={25} cy={25} r={18} stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="80 38" strokeLinecap="round" /></svg>}
          </div>
        )}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 6, background: 'rgba(255,255,255,0.5)'}}><div style={{width: `${prog * 100}%`, height: '100%', background: U.coral}} /></div>
      </div>
      <div style={{position: 'absolute', left: 24, top: 514}}>
        <div style={{fontSize: 24, fontWeight: 700, color: C.ink}}>Manali Trip · Day 1</div>
        <div style={{fontSize: 15, color: C.faint, marginTop: 4}}>Kiran Travels · 1.2 lakh views</div>
        <div style={{display: 'flex', gap: 8, marginTop: 10}}>{['Like 8.4K', 'Share', 'Save'].map((t) => <div key={t} style={{padding: '6px 14px', borderRadius: 16, background: '#fff', border: `1px solid ${U.line}`, color: C.ink, fontSize: 14, fontWeight: 600}}>{t}</div>)}</div>
      </div>
      {[0, 1, 2, 3, 4].map((k) => (
        <div key={k} style={{position: 'absolute', top: 140 + k * 100, left: 690, width: 326, display: 'flex', gap: 12}}>
          <div style={{width: 150, height: 86, borderRadius: 10, background: ['#BFD7FF', '#FFD3C7', '#C9EBD3', '#FFE9A8', '#E0D2FA'][k]}} />
          <div style={{flex: 1, paddingTop: 8}}>
            <div style={{height: 13, borderRadius: 6, background: '#DDE3EE', width: '92%'}} />
            <div style={{height: 13, borderRadius: 6, background: '#DDE3EE', width: '62%', marginTop: 10}} />
            <div style={{height: 10, borderRadius: 5, background: '#E9EDF5', width: '40%', marginTop: 12}} />
          </div>
        </div>
      ))}
    </div>
  );
};

/* ---------- 2: connection details */
const Details: React.FC<{f: number}> = ({f}) => {
  const km = Math.round(ip(f, [b.km, b.km + 36], [0, 3900]) / 10) * 10;
  const rows: [string, string, number, string?][] = [
    ['Wi-Fi Network', 'SharmaHome_5G', b.zoom + 14],
    ['Laptop IP', '192.168.1.7', b.zoom + 20],
    ['Internet Provider', 'SBK Fibernet', b.zoom + 26],
    ['Video Server', 'video-sg-03', b.server - 4, U.coral],
    ['Server Location', 'Singapore', b.server + 4, U.coral],
  ];
  return (
    <div style={{position: 'absolute', inset: 0, background: U.bg, fontFamily: FONT_UI}}>
      <TitleBar title="Network · Connection Details" />
      <div style={{position: 'absolute', top: 76, left: 28, width: 420, height: 380, boxSizing: 'border-box', borderRadius: 24, background: '#fff', boxShadow: shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: pop(f, b.km - 6)}}>
        <div style={{fontFamily: DEV, fontSize: 21, color: C.sub}}>This video is coming from</div>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 84, color: C.blue, lineHeight: 1.2, letterSpacing: -2}}>{km.toLocaleString('en-IN')} km</div>
        <div style={{fontFamily: DEV, fontSize: 21, color: C.sub}}>away · to the server</div>
      </div>
      <div style={{position: 'absolute', top: 484, left: 28, width: 420, boxSizing: 'border-box', padding: '24px 22px', borderRadius: 20, background: '#E7F6EC', color: '#1E8E3E', fontSize: 21, fontWeight: 600, opacity: pop(f, b.server + 16)}}>✓ Ping 62 ms · Quality 1080p</div>
      <div style={{position: 'absolute', top: 76, left: 476, width: 536, borderRadius: 24, background: '#fff', boxShadow: shadow, overflow: 'hidden'}}>
        {rows.map(([k, v, a, col], i) => (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '35px 26px', borderBottom: i < rows.length - 1 ? `1px solid ${U.line}` : undefined, opacity: pop(f, a), fontSize: 22}}>
            <span style={{color: C.sub}}>{k}</span><span style={{color: col ?? C.ink, fontWeight: 700}}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------- 3: network path map (schematic) */
const PATH: [number, number][] = [[880, 520], [800, 450], [690, 400], [570, 350], [450, 290], [340, 230], [262, 186]];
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
  const full = React.useContext(FullCtx);
  return (
    <div style={{position: 'absolute', inset: 0, background: U.bg, fontFamily: FONT_UI}}>
      <TitleBar title="Network Path · Undersea Cable" />
      <div style={{position: 'absolute', top: 44, left: 0, width: LW, height: LH - 44, overflow: 'hidden', background: 'linear-gradient(#CFE8FF, #B5DAFA)'}}>
        <svg width={LW} height={LH - 44} viewBox={`0 0 ${LW} ${LH - 44}`}>
          {Array.from({length: 11}).map((_, i) => <line key={i} x1={0} y1={i * 60} x2={LW} y2={i * 60} stroke="#fff" strokeWidth={1} opacity={0.5} />)}
          {Array.from({length: 18}).map((_, i) => <line key={'v' + i} x1={i * 60} y1={0} x2={i * 60} y2={LH} stroke="#fff" strokeWidth={1} opacity={0.5} />)}
          <path d="M0 0 L470 0 L420 70 L330 130 L270 180 L230 215 L170 300 L90 330 L0 350 Z" fill="#DDF0D9" stroke="#9CCB95" strokeWidth={2.5} />
          <path d="M1040 300 L960 360 L910 450 L880 520 L900 606 L1040 606 Z" fill="#DDF0D9" stroke="#9CCB95" strokeWidth={2.5} />
          <text x={40} y={70} fontFamily="Inter" fontWeight={800} fontSize={30} fill="#3F7D5A">INDIA</text>
          <text x={330} y={450} fontFamily="Inter" fontWeight={600} fontSize={22} fill="#5C93C4">Bay of Bengal</text>
          <path d={pathD} stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={pathD} stroke={lightOn ? C.blue : '#8AA7C7'} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${draw * 900} 900`} />
          {lightOn && [0, 1, 2, 3].map((k) => { const p = pathAt(((f - b.light) * 0.012 + k / 4) % 1); return <circle key={k} cx={p[0]} cy={p[1]} r={9} fill="#fff" stroke={C.blue} strokeWidth={4} />; })}
          <circle cx={880} cy={520} r={15} fill={U.coral} stroke="#fff" strokeWidth={4} />
          <circle cx={262} cy={186} r={12 + 5 * city} fill={C.green} stroke="#fff" strokeWidth={4} opacity={0.4 + 0.6 * city} />
        </svg>
        <div style={{position: 'absolute', left: 296, top: 150, padding: '8px 16px', borderRadius: 18, background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.12)', color: C.ink, fontWeight: 700, fontSize: 20, opacity: pop(f, b.city)}}>Chennai · Landing Station</div>
        <div style={{position: 'absolute', left: 640, top: 540, padding: '8px 16px', borderRadius: 18, background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.12)', color: U.coral, fontWeight: 700, fontSize: 20}}>Server · Singapore</div>
        <div style={{position: 'absolute', left: 24, top: 540, padding: '10px 18px', borderRadius: 18, background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.12)', color: C.ink, fontFamily: DEV, fontSize: 20, fontWeight: 500, opacity: full ? 0 : pop(f, b.cable)}}>Undersea Fiber Cable · under the sea</div>
      </div>
    </div>
  );
};

/* ---------- 4: Wi-Fi settings */
const WifiSettings: React.FC<{f: number}> = ({f}) => {
  const conn = f >= b.device;
  const full = React.useContext(FullCtx);
  const nets = ([['Kiran_Electronics', 2], ['SBK_Guest', 1], ['Gupta_Home', 2], ['Sharma_2.4G', 3], ['Verma_Fiber', 1]] as [string, number][]).slice(0, full ? 4 : 5);
  return (
    <div style={{position: 'absolute', inset: 0, background: U.bg, fontFamily: FONT_UI}}>
      <TitleBar title="Settings › Network & Internet › Wi-Fi" />
      <div style={{position: 'absolute', top: 66, left: 28, fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 44, color: C.ink}}>Wi-Fi</div>
      <div style={{position: 'absolute', top: 140, left: 28, width: 470, boxSizing: 'border-box', padding: '20px 22px', borderRadius: 22, background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 22, fontWeight: 600, color: C.ink}}>
        Wi-Fi<div style={{width: 60, height: 34, borderRadius: 17, background: C.green, position: 'relative'}}><div style={{position: 'absolute', right: 4, top: 4, width: 26, height: 26, borderRadius: 13, background: '#fff'}} /></div>
      </div>
      <div style={{position: 'absolute', top: 236, left: 28, width: 470, boxSizing: 'border-box', padding: '24px 22px', borderRadius: 22, background: '#fff', border: `3px solid ${conn ? C.green : C.blue}`, boxShadow: `0 8px 24px ${conn ? 'rgba(52,168,83,0.18)' : 'rgba(66,133,244,0.18)'}`, display: 'flex', alignItems: 'center', gap: 18}}>
        <Wifi size={58} lit={conn ? 3 : 1 + (Math.floor(f / 8) % 3)} color={conn ? C.green : C.blue} />
        <div style={{flex: 1}}>
          <div style={{fontSize: 25, fontWeight: 700, color: C.ink}}>SharmaHome_5G</div>
          <div style={{fontSize: 19, fontWeight: 600, color: conn ? C.green : C.blue, marginTop: 4}}>{conn ? 'Connected · 5 GHz' : 'Connecting…'}</div>
        </div>
        {conn && <span style={{width: 36, height: 36, borderRadius: 18, background: C.green, color: '#fff', fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</span>}
      </div>
      <div style={{position: 'absolute', top: 392, left: 28, width: 470, boxSizing: 'border-box', padding: '18px 22px', borderRadius: 20, background: '#E7F6EC', color: '#1E8E3E', fontFamily: DEV, fontSize: 21, fontWeight: 600, opacity: pop(f, b.device + 10)}}>✓ Internet is on · Video is playing</div>
      <div style={{position: 'absolute', top: 484, left: 28, width: 470, boxSizing: 'border-box', padding: '20px 22px', borderRadius: 20, background: '#fff', display: 'flex', justifyContent: 'space-between', fontSize: 20, color: C.sub, opacity: pop(f, b.device + 20)}}><span>Signal: <b style={{color: C.ink}}>Excellent</b></span><span>Speed: <b style={{color: C.ink}}>300 Mbps</b></span></div>
      <div style={{position: 'absolute', top: 112, left: 530, fontSize: 15, fontWeight: 700, letterSpacing: 1.8, color: C.faint}}>OTHER NETWORKS</div>
      <div style={{position: 'absolute', top: 140, left: 526, width: 486, borderRadius: 22, background: '#fff', overflow: 'hidden'}}>
        {nets.map(([n, l], i) => (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '30px 22px', borderBottom: i < nets.length - 1 ? `1px solid ${U.line}` : undefined, fontSize: 21, fontWeight: 500, color: C.ink}}>
            <Wifi size={34} lit={l} color={C.sub} /><span style={{flex: 1}}>{n}</span>
            <svg width={17} height={21} viewBox="0 0 14 17"><rect x={1} y={7} width={12} height={9} rx={2} fill={C.faint} /><path d="M3.5 7 V4.5 a3.5 3.5 0 0 1 7 0 V7" stroke={C.faint} strokeWidth={2} fill="none" /></svg>
          </div>
        ))}
      </div>
    </div>
  );
};

const SEG: {from: number; S: React.FC<{f: number}>}[] = [{from: 0, S: Browser}, {from: b.zoom, S: Details}, {from: b.dive, S: NetMap}, {from: b.router - 14, S: WifiSettings}];
const KEYS: [number, number, number][] = [[0, 820, 600], [b.click - 34, 820, 600], [b.click - 6, 344, 326], [b.zoom, 344, 326], [b.zoom + 24, 760, 250], [b.dive, 760, 250], [b.cable, 560, 420], [b.router - 14, 560, 420], [b.router + 16, 300, 300], [1e6, 300, 300]];
const Cursor: React.FC<{f: number}> = ({f}) => {
  let i = 0;
  while (i < KEYS.length - 2 && f >= KEYS[i + 1][0]) i++;
  const [f0, x0, y0] = KEYS[i], [f1, x1, y1] = KEYS[i + 1];
  const t = ip(f, [f0, f1], [0, 1], EIO);
  const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
  const ring = ip(f, [b.click, b.click + 18], [0, 1]);
  return (
    <>
      {f >= b.click && ring < 1 && <div style={{position: 'absolute', left: 344 - 20 - 40 * ring, top: 326 - 20 - 40 * ring, width: 40 + 80 * ring, height: 40 + 80 * ring, borderRadius: '50%', border: `4px solid ${C.blue}`, opacity: 1 - ring}} />}
      <svg width={34} height={34} viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.35))'}}><path d="M4 2 L4 19 L8.5 15 L11.5 22 L14.5 20.7 L11.6 14 L18 14 Z" fill="#fff" stroke="#1A1F2B" strokeWidth={1.6} strokeLinejoin="round" /></svg>
    </>
  );
};
const Screen: React.FC<{f: number}> = ({f}) => {
  let k = 0;
  SEG.forEach((s, i) => { if (f >= s.from) k = i; });
  const Cur = SEG[k].S, lf = f - SEG[k].from, xf = 16;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {k > 0 && lf < xf && React.createElement(SEG[k - 1].S, {f})}
      <div style={{position: 'absolute', inset: 0, opacity: k > 0 ? ip(lf, [0, xf], [0, 1], EIO) : 1}}><Cur f={f} /></div>
      <Cursor f={f} />
    </div>
  );
};

/* ---------- laptop shell */
const LX = 585, LY = 240, LWD = 800, BZ = 16;
const SC = (LWD - BZ * 2) / LW; // screen scale
const LHT = LH * SC + BZ * 2;
const Laptop: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', left: LX, top: LY, width: LWD}}>
    <div style={{position: 'absolute', left: 20, right: 20, top: LHT + 26, height: 50, borderRadius: '50%', background: 'rgba(30,40,80,0.25)', filter: 'blur(24px)'}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: LWD, height: LHT, borderRadius: 22, background: 'linear-gradient(145deg, #5A606C 0%, #2B2F37 30%, #1A1D23 60%, #474D58 100%)', boxShadow: '0 40px 90px rgba(30,45,90,0.26), 0 14px 34px rgba(30,45,90,0.16), inset 0 0 0 1.5px rgba(255,255,255,0.18)'}} />
    <div style={{position: 'absolute', left: 4, top: 4, width: LWD - 8, height: LHT - 8, borderRadius: 18, background: '#0B0C0F'}} />
    <div style={{position: 'absolute', left: LWD / 2 - 4, top: 5, width: 8, height: 8, borderRadius: 4, background: '#2b3550'}} />
    <div style={{position: 'absolute', left: BZ, top: BZ, width: LW * SC, height: LH * SC, borderRadius: 6, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: LW, height: LH, transform: `scale(${SC})`, transformOrigin: '0 0'}}>{children}</div>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 28%, transparent 40%)'}} />
    </div>
    {/* base */}
    <div style={{position: 'absolute', left: -24, top: LHT - 2, width: LWD + 48, height: 22, borderRadius: '4px 4px 16px 16px', background: 'linear-gradient(180deg, #D9DEE7 0%, #AEB6C4 55%, #8D96A6 100%)', boxShadow: '0 10px 20px rgba(30,45,90,0.18)'}}>
      <div style={{position: 'absolute', left: '50%', marginLeft: -62, top: 0, width: 124, height: 8, borderRadius: '0 0 8px 8px', background: '#9CA5B4'}} />
    </div>
  </div>
);

export const WifiLensPCScene: React.FC<{f: number}> = ({f}) => {
  const enter = ip(f, [0, 36], [0, 1]);
  const D = TLD.durationInFrames;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Backdrop />
      <AbsoluteFill style={{opacity: enter, transform: `scale(${0.985 + 0.015 * enter})`, transformOrigin: '960px 540px'}}>
        <Laptop><Screen f={f} /></Laptop>
      </AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: 'scale(0.78)', transformOrigin: '1860px 520px'}}><Side f={f} dev="Laptop" /></div>
      <div style={{position: 'absolute', left: -30, top: 0, width: 1920, height: 1080}}><Left f={f} hs={56} sw={470} ss={22} /></div>
      <AbsoluteFill style={{background: '#F8FAFD', opacity: ip(f, [0, 14], [1, 0])}} />
      <AbsoluteFill style={{background: '#05070C', opacity: ip(f, [D - 30, D - 1], [0, 1], EIO)}} />
    </AbsoluteFill>
  );
};

export const WifiLensPCSample: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  return (
    <>
      <WifiLensPCScene f={f} />
      <Audio src={staticFile('wifi/sample_soundtrack.wav')} />
    </>
  );
};

/* ================= FULL-SCREEN version: the laptop screen fills the whole frame (creator: "Full Screen mai dikhao") */
const FS = 1080 / LH, FWU = 1920 / FS, FM = (FWU - LW) / 2; // scale, canvas width in units, side margin
const glassCard: React.CSSProperties = {background: 'linear-gradient(135deg, rgba(255,255,255,0.94), rgba(255,255,255,0.84))', border: '1px solid rgba(255,255,255,0.95)', boxShadow: '0 24px 60px rgba(30,45,90,0.18), 0 4px 14px rgba(30,45,90,0.08)', borderRadius: 26};
const Callout: React.FC<{x: number; y: number; t: number; color: string; big?: string; title: string; sub: string}> = ({x, y, t, color, big, title, sub}) =>
  t <= 0.001 ? null : (
    <div style={{position: 'absolute', left: x, top: y, padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 20, opacity: t, transform: `translateY(${(1 - t) * 24}px)`, ...glassCard}}>
      {big ? <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 76, color, letterSpacing: -2, lineHeight: 1}}>{big}</span> : <span style={{width: 16, height: 64, borderRadius: 8, background: color}} />}
      <div>
        <div style={{fontFamily: DEV, fontSize: 32, fontWeight: 600, color: C.ink, lineHeight: 1.3, whiteSpace: 'nowrap'}}>{title}</div>
        <div style={{fontFamily: DEV, fontSize: 23, color: C.sub, lineHeight: 1.45, whiteSpace: 'nowrap'}}>{sub}</div>
      </div>
    </div>
  );

export const WifiLensFullScene: React.FC<{f: number; caps?: boolean; full?: boolean}> = ({f, caps = true, full}) => {
  const D = TLD.durationInFrames;
  // on-screen text is English only (creator's instruction); the voice stays Hinglish
  const EN = [
    'You press Play on a laptop or phone, and in under a second the video starts.',
    'But that video is stored on a server, maybe thousands of kilometres away.',
    'The data travels through undersea cables, at the speed of light, to your city.',
    'Your Wi-Fi router turns it into radio waves and sends it through the air to your device.',
    'Today we will follow this whole journey of the Internet, step by step.',
  ];
  let cap: React.ReactNode = null;
  TLD.cues.forEach((c, i) => {
    const next = TLD.cues[i + 1];
    const end = next ? next.from - 2 : c.from + c.dur + 60;
    const t = Math.min(ip(f, [c.from - 6, c.from + 8], [0, 1]), ip(f, [end - 8, end], [1, 0]));
    if (t > 0.001) cap = (
      <div key={i} style={{position: 'absolute', left: 0, width: 1920, top: 972, display: 'flex', justifyContent: 'center', opacity: t, transform: `translateY(${(1 - t) * 12}px)`}}>
        <div style={{padding: '16px 34px', fontFamily: FONT_UI, fontSize: 28, fontWeight: 500, color: C.ink, whiteSpace: 'nowrap', ...glassCard, borderRadius: 40}}>{EN[i] ?? c.text}</div>
      </div>
    );
  });
  const steps: [string, string, string][] = [['1', 'Server', C.red], ['2', 'Undersea Cable', C.blue], ['3', 'Wi-Fi Router', C.yellow], ['4', 'Your Device', C.green]];
  const tt = pop(f, b.title + 8);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: U.bg}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: FWU, height: LH, transform: `scale(${FS})`, transformOrigin: '0 0', background: U.bg}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: FWU, height: 44, background: '#E6EAF2'}} />
        <div style={{position: 'absolute', left: 0, top: 44, width: FWU, height: 42, background: '#fff', borderBottom: `1px solid ${U.line}`, opacity: ip(f, [b.zoom, b.zoom + 16], [1, 0])}} />
        <div style={{position: 'absolute', left: FM, top: 0, width: LW, height: LH}}><FullCtx.Provider value={true}><Screen f={f} /></FullCtx.Provider></div>
      </div>
      <Callout x={1210} y={610} t={pop(f, b.plays - 40, b.zoom + 4)} color={C.green} big="0.4" title="sec · Video starts" sub="Less than one second" />
      <Callout x={1180} y={130} t={pop(f, b.light, b.router - 10)} color={C.yellow} title="Data = Light" sub="≈ 200,000 km per second in fiber" />
      <Callout x={1100} y={300} t={pop(f, b.city + 10, b.router - 10)} color={C.green} title="Reaches your city" sub="Landing Station → Internet Provider" />
      <Callout x={1040} y={850} t={pop(f, b.waves, b.title)} color={C.blue} title="Cable data → Radio waves" sub="The router sends it through the air · 2.4 / 5 GHz" />
      {tt > 0.001 && (
        <div style={{position: 'absolute', inset: 0, background: `rgba(244,246,251,${0.72 * tt})`, backdropFilter: `blur(${10 * tt}px)`}}>
          <div style={{position: 'absolute', left: 0, width: 1920, top: 190, textAlign: 'center', opacity: tt, transform: `translateY(${(1 - tt) * 30}px)`}}>
            <div style={{fontFamily: FONT_UI, fontSize: 20, fontWeight: 600, letterSpacing: 3, color: C.sub}}>AN INTERNET DOCUMENTARY</div>
            <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 104, letterSpacing: -2, color: C.ink, lineHeight: 1.15, marginTop: 10}}>HOW WI-FI &amp; INTERNET WORK</div>
            <div style={{fontFamily: DEV, fontWeight: 600, fontSize: 46, color: C.blue, marginTop: 6}}>From a far-away server to your screen, step by step</div>
          </div>
          <div style={{position: 'absolute', left: 0, width: 1920, top: 590, display: 'flex', justifyContent: 'center', gap: 26}}>
            {steps.map(([n, t, c], i) => {
              const v = ip(f, [b.title + 24 + i * 10, b.title + 38 + i * 10], [0, 1]);
              return (
                <div key={n} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '20px 30px', opacity: v, transform: `translateY(${(1 - v) * 24}px)`, ...glassCard}}>
                  <span style={{width: 50, height: 50, borderRadius: 25, background: c, color: '#fff', fontFamily: FONT_UI, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</span>
                  <span style={{fontFamily: DEV, fontSize: 32, fontWeight: 600, color: C.ink, whiteSpace: 'nowrap'}}>{t}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {caps && cap}
      <AbsoluteFill style={{background: '#F8FAFD', opacity: ip(f, [0, 14], [1, 0])}} />
      {!full && <AbsoluteFill style={{background: '#05070C', opacity: ip(f, [D - 30, D - 1], [0, 1], EIO)}} />}
    </AbsoluteFill>
  );
};

export const WifiLensFullSample: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  return (
    <>
      <WifiLensFullScene f={f} />
      <Audio src={staticFile('wifi/sample_soundtrack.wav')} />
    </>
  );
};
