import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {EIO, EO, ip} from '../anim';
import {BODY, C, HEAD, T, useWifiFonts, WifiIcon} from './world';
import data from './timeline.json';

/** Wi-Fi sample, PC version (creator: "PC mai sample do"): the whole frame is a computer desktop.
 *  Browser plays a video → Network details + tracert window → Network Path map → taskbar Wi-Fi panel + router admin page. */
type TL = {fps: number; durationInFrames: number; cues: {file: string; from: number; dur: number}[]; beats: Record<string, number>};
const TLD = data as TL;
const b = TLD.beats;
const win = (f: number, a: number, z: number, fi = 10, fo = 10) => Math.min(ip(f, [a, a + fi], [0, 1]), ip(f, [z - fo, z], [1, 0], EIO));
const pop = (f: number, a: number, z = 1e9) => win(f, a, z);
const W = {bg: '#0E1726', bar: '#16233A', panel: '#132036', row: '#1A2A44', line: '#25395A', text: '#EAF2FF', dim: '#8EA3C2', blue: '#4C8DFF', green: '#2BD67B'};
const TASK = 60;

/* ---------- generic window frame (opens with a scale-in) */
const Win: React.FC<{x: number; y: number; w: number; h: number; title: string; icon: string; o: number; active?: boolean; children: React.ReactNode}> = ({x, y, w, h, title, icon, o, active = true, children}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scale(${0.94 + 0.06 * o})`, transformOrigin: '50% 60%', borderRadius: 14, overflow: 'hidden',
      background: W.bg, border: `1px solid ${active ? '#3A5A86' : '#24354F'}`, boxShadow: active ? '0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03)' : '0 16px 40px rgba(0,0,0,0.45)'}}>
      <div style={{height: 44, background: W.bar, display: 'flex', alignItems: 'center', padding: '0 16px', gap: 10, fontFamily: BODY, fontSize: 19, color: W.text}}>
        <span style={{fontSize: 20}}>{icon}</span><span style={{fontWeight: 500}}>{title}</span>
        <div style={{marginLeft: 'auto', display: 'flex', gap: 22, color: W.dim, fontSize: 18}}><span>—</span><span>▢</span><span>✕</span></div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 44, right: 0, bottom: 0}}>{children}</div>
    </div>
  );

/* ---------- callout card (explainer) */
const Note: React.FC<{x: number; y: number; w: number; o: number; accent?: string; title: string; body: string}> = ({x, y, w, o, accent = C.aqua, title, body}) =>
  o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - o) * 20}px)`, padding: '18px 22px', borderRadius: 18, background: 'rgba(6,20,38,0.92)', border: `2px solid ${accent}`, boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 24px ${accent}33`}}>
      <T head s={38} w={700} c={accent}>{title}</T>
      <T s={27} style={{marginTop: 4}}>{body}</T>
    </div>
  );

/* ---------- browser with a video */
const Browser: React.FC<{f: number}> = ({f}) => {
  const loadEnd = b.click + 12, playing = f >= loadEnd;
  const prog = playing ? ip(f, [loadEnd, loadEnd + 900], [0.02, 0.5], (t) => t) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, background: W.bg}}>
      <div style={{height: 50, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px', background: '#122038'}}>
        <span style={{color: W.dim, fontSize: 22}}>‹ › ⟳</span>
        <div style={{flex: 1, height: 34, borderRadius: 17, background: '#0A1628', color: W.dim, fontFamily: BODY, fontSize: 19, lineHeight: '34px', paddingLeft: 18}}>🔒 video.kirantravels.in/manali-trip</div>
      </div>
      <div style={{display: 'flex', gap: 24, padding: 24}}>
        <div style={{width: 1040}}>
          <div style={{position: 'relative', width: 1040, height: 585, borderRadius: 12, overflow: 'hidden'}}>
            <svg width={1040} height={585} viewBox="0 0 1060 596" preserveAspectRatio="xMidYMid slice">
              <defs><linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB86B" /><stop offset="0.55" stopColor="#FF7A59" /><stop offset="1" stopColor="#5B3A7A" /></linearGradient></defs>
              <rect width={1060} height={596} fill="url(#psky)" />
              <circle cx={530} cy={playing ? 340 - (f - loadEnd) * 0.12 : 340} r={80} fill="#FFE29A" />
              {[0, 1, 2].map((k) => <ellipse key={k} cx={((k * 380 + (playing ? (f - loadEnd) * (0.8 + k * 0.3) : 0)) % 1300) - 120} cy={120 + k * 50} rx={120} ry={28} fill="#fff" opacity={0.35} />)}
              <path d="M0 596 L0 400 L150 260 L260 360 L400 200 L560 380 L700 230 L860 370 L960 280 L1060 360 L1060 596 Z" fill="#2B2350" />
              <path d="M0 596 L0 480 L200 360 L360 470 L520 340 L700 480 L880 390 L1060 490 L1060 596 Z" fill="#1A1838" />
            </svg>
            {!playing && (
              <div style={{position: 'absolute', left: 520 - 60, top: 292 - 60, width: 120, height: 120, borderRadius: 60, background: f >= b.click ? 'rgba(0,0,0,0.45)' : C.coral, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {f < b.click ? <svg width={50} height={50}><path d="M14 6 L44 25 L14 44 Z" fill="#fff" /></svg>
                  : <svg width={78} height={78} style={{transform: `rotate(${(f - b.click) * 30}deg)`}}><circle cx={39} cy={39} r={29} stroke="#fff" strokeWidth={7} fill="none" strokeDasharray="130 60" strokeLinecap="round" /></svg>}
              </div>
            )}
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 52, background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.7))', padding: '0 18px'}}>
              <div style={{marginTop: 18, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.3)'}}><div style={{width: `${prog * 100}%`, height: '100%', background: C.coral, borderRadius: 3}} /></div>
            </div>
          </div>
          <div style={{fontFamily: BODY, fontSize: 30, fontWeight: 600, color: W.text, marginTop: 16}}>Manali Trip · Day 1 🏔️</div>
          <div style={{fontFamily: BODY, fontSize: 21, color: W.dim}}>Kiran Travels · 1.2 lakh views</div>
        </div>
        <div style={{flex: 1}}>
          {[0, 1, 2, 3, 4].map((k) => (
            <div key={k} style={{display: 'flex', gap: 12, marginBottom: 16}}>
              <div style={{width: 170, height: 96, borderRadius: 10, background: ['#3B5B8C', '#7A4E6B', '#2F6B5E', '#6B5A2F', '#4E3B7A'][k]}} />
              <div style={{flex: 1}}><div style={{height: 14, borderRadius: 7, background: W.line, width: '95%'}} /><div style={{height: 14, borderRadius: 7, background: W.line, width: '70%', marginTop: 10}} /><div style={{height: 11, borderRadius: 6, background: W.row, width: '45%', marginTop: 12}} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------- connection details + tracert */
const Details: React.FC<{f: number}> = ({f}) => {
  const km = Math.round(ip(f, [b.km, b.km + 36], [0, 3900]) / 10) * 10;
  const rows: [string, string, number, string?][] = [
    ['Network', 'SharmaHome_5G (Wi-Fi)', b.zoom + 12], ['IP Address', '192.168.1.7', b.zoom + 18], ['Internet Provider', 'SBK Fibernet', b.zoom + 24],
    ['Video Server', 'video-sg-03', b.server - 4, C.coral], ['Server Location', 'Singapore', b.server + 2, C.coral],
  ];
  return (
    <div style={{position: 'absolute', inset: 0, padding: 22, fontFamily: BODY}}>
      <div style={{padding: '16px 20px', borderRadius: 14, background: W.panel, textAlign: 'center', opacity: pop(f, b.km - 4)}}>
        <div style={{fontSize: 20, color: W.dim}}>Video यहाँ से आ रहा है</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.sun, lineHeight: 1.1}}>{km.toLocaleString('en-IN')} km दूर</div>
      </div>
      <div style={{marginTop: 14, borderRadius: 14, background: W.panel}}>
        {rows.map(([k, v, a, col]) => (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '13px 20px', borderBottom: `1px solid ${W.line}`, fontSize: 21, opacity: pop(f, a)}}>
            <span style={{color: W.dim}}>{k}</span><span style={{color: col ?? W.text, fontWeight: 600}}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
const HOPS: [string, string, string][] = [
  ['1', '192.168.1.1', '2 ms   ← आपका Router'], ['2', 'gw.sbkfibernet.in', '6 ms   ← Internet Provider'], ['3', 'mum-core-01', '11 ms  ← Mumbai'],
  ['4', 'chn-landing-02', '24 ms  ← Chennai (Sea Cable)'], ['5', 'sg-edge-07', '58 ms  ← Singapore'], ['6', 'video-sg-03', '62 ms  ← Server ✓'],
];
const Tracert: React.FC<{f: number}> = ({f}) => {
  const typed = 'tracert video.kirantravels.in';
  const n = Math.floor(ip(f, [b.zoom + 20, b.zoom + 50], [0, typed.length], (t) => t));
  return (
    <div style={{position: 'absolute', inset: 0, background: '#050B14', padding: '16px 20px', fontFamily: "'Courier New', monospace", fontSize: 21, color: '#CFE3FF', lineHeight: 1.55}}>
      <div><span style={{color: C.aqua}}>C:\Users\Sharma&gt;</span> {typed.slice(0, n)}<span style={{opacity: f % 20 < 10 && n < typed.length ? 1 : 0}}>▌</span></div>
      {HOPS.map(([i, h, ms], k) => {
        const a = b.km + 4 + k * 12;
        return f >= a ? <div key={i} style={{whiteSpace: 'pre', color: k === HOPS.length - 1 ? C.sun : '#CFE3FF'}}>{`  ${i}   ${h.padEnd(20)} ${ms}`}</div> : null;
      })}
    </div>
  );
};

/* ---------- network path map */
const PATH: [number, number][] = [[1500, 760], [1420, 640], [1290, 520], [1130, 440], [960, 380], [820, 330], [700, 290]];
const pathD = (p: [number, number][]) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
const pathAt = (p: [number, number][], u: number): [number, number] => {
  const seg = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); const L = seg.reduce((a, c) => a + c, 0) * u;
  let acc = 0;
  for (let i = 0; i < seg.length; i++) { if (acc + seg[i] >= L) { const t = (L - acc) / seg[i]; return [p[i][0] + (p[i + 1][0] - p[i][0]) * t, p[i][1] + (p[i + 1][1] - p[i][1]) * t]; } acc += seg[i]; }
  return p[p.length - 1];
};
const MapWin: React.FC<{f: number}> = ({f}) => {
  const draw = ip(f, [b.cable - 8, b.cable + 30], [0, 1], EIO);
  const lightOn = f > b.light - 4;
  const city = ip(f, [b.city - 6, b.city + 10], [0, 1]);
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#0B3550, #071F33)'}}>
      <svg width={1840} height={900} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 20}).map((_, i) => <line key={i} x1={0} y1={i * 50} x2={1840} y2={i * 50} stroke="#11466A" strokeWidth={1} />)}
        {Array.from({length: 38}).map((_, i) => <line key={'v' + i} x1={i * 50} y1={0} x2={i * 50} y2={900} stroke="#11466A" strokeWidth={1} />)}
        {/* schematic land: India (left/top), Sri Lanka, Malay peninsula + Singapore (right/bottom) */}
        <path d="M0 0 L760 0 L740 120 L700 230 L660 300 L620 380 L560 470 L500 540 L450 520 L400 430 L330 330 L250 280 L120 250 L0 260 Z" fill="#1E3B2F" stroke="#3E7A5D" strokeWidth={3} />
        <ellipse cx={600} cy={610} rx={38} ry={58} fill="#1E3B2F" stroke="#3E7A5D" strokeWidth={3} />
        <path d="M1840 300 L1700 380 L1620 480 L1560 600 L1520 720 L1540 800 L1600 820 L1660 760 L1840 700 Z" fill="#1E3B2F" stroke="#3E7A5D" strokeWidth={3} />
        <text x={240} y={140} fontFamily={HEAD} fontWeight={700} fontSize={54} fill="#A8E6C6" letterSpacing={6}>INDIA</text>
        <text x={1600} y={870} fontFamily={HEAD} fontWeight={700} fontSize={36} fill="#A8E6C6" letterSpacing={4}>SINGAPORE</text>
        <text x={1000} y={600} fontFamily={HEAD} fontWeight={600} fontSize={40} fill="#5FA3C7" letterSpacing={4}>BAY OF BENGAL</text>
        <path d={pathD(PATH)} stroke="#04101F" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={pathD(PATH)} stroke={lightOn ? C.aqua : '#3C6E8E'} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${draw * 1400} 1400`} style={{filter: lightOn ? 'drop-shadow(0 0 8px #3EF0D8)' : undefined}} />
        {lightOn && Array.from({length: 6}).map((_, k) => { const p = pathAt(PATH, ((f - b.light) * 0.01 + k / 6) % 1); return <circle key={k} cx={p[0]} cy={p[1]} r={10} fill="#fff" style={{filter: 'drop-shadow(0 0 10px #3EF0D8)'}} />; })}
        <circle cx={1500} cy={760} r={16} fill={C.coral} />
        <circle cx={700} cy={290} r={14 + 10 * city} fill={C.aqua} opacity={0.4 + 0.6 * city} style={{filter: 'drop-shadow(0 0 12px #3EF0D8)'}} />
      </svg>
      <div style={{position: 'absolute', left: 1380, top: 790, padding: '8px 16px', borderRadius: 12, background: 'rgba(4,16,31,0.9)', color: C.coral, fontFamily: HEAD, fontWeight: 700, fontSize: 30}}>🖥️ Server</div>
      <div style={{position: 'absolute', left: 740, top: 250, padding: '8px 16px', borderRadius: 12, background: 'rgba(4,16,31,0.9)', color: C.sun, fontFamily: HEAD, fontWeight: 700, fontSize: 30, opacity: pop(f, b.city)}}>🏙️ Chennai · Cable Landing Station</div>
    </div>
  );
};

/* ---------- router admin page + taskbar Wi-Fi flyout */
const RouterAdmin: React.FC<{f: number}> = ({f}) => {
  const conn = f >= b.device;
  const devs: [string, string, boolean][] = [['💻 Sharma-PC', '5 GHz · 433 Mbps', true], ['📱 Priya-Phone', '5 GHz · 390 Mbps', false], ['📺 Living-Room-TV', '2.4 GHz · 72 Mbps', false]];
  return (
    <div style={{position: 'absolute', inset: 0, background: W.bg, fontFamily: BODY}}>
      <div style={{height: 50, display: 'flex', alignItems: 'center', padding: '0 18px', background: '#122038'}}>
        <div style={{flex: 1, height: 34, borderRadius: 17, background: '#0A1628', color: W.dim, fontSize: 19, lineHeight: '34px', paddingLeft: 18}}>🔒 192.168.1.1 · Router Settings</div>
      </div>
      <div style={{padding: '20px 26px'}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: W.text}}>📡 SBK Home Router</div>
        <div style={{display: 'flex', gap: 16, marginTop: 14}}>
          {[['Internet', '● Online', W.green], ['Wi-Fi', 'SharmaHome_5G', W.text], ['Band', '2.4 + 5 GHz', C.sun]].map(([k, v, c]) => (
            <div key={k} style={{flex: 1, padding: '14px 16px', borderRadius: 14, background: W.panel}}><div style={{fontSize: 18, color: W.dim}}>{k}</div><div style={{fontSize: 24, fontWeight: 600, color: c}}>{v}</div></div>
          ))}
        </div>
        <div style={{marginTop: 18, fontSize: 19, color: W.dim, letterSpacing: 1}}>CONNECTED DEVICES</div>
        <div style={{marginTop: 8, borderRadius: 14, background: W.panel}}>
          {devs.map(([n, s, me], i) => {
            const show = !me || conn;
            return (
              <div key={n} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 18px', borderBottom: i < devs.length - 1 ? `1px solid ${W.line}` : undefined, fontSize: 22, opacity: show ? (me ? pop(f, b.device) : 1) : 0.25, background: me && conn ? 'rgba(43,214,123,0.08)' : undefined}}>
                <span style={{color: W.text}}>{n}{me && conn ? '  (यह PC)' : ''}</span><span style={{color: W.dim}}>{me && !conn ? 'Connecting…' : s}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
const Flyout: React.FC<{f: number; o: number}> = ({f, o}) => {
  const conn = f >= b.device;
  const nets: [string, number][] = [['Kiran_Electronics', 2], ['SBK_Guest', 1], ['Gupta_Home', 2]];
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', right: 20, bottom: TASK + 14, width: 470, opacity: o, transform: `translateY(${(1 - o) * 30}px)`, borderRadius: 16, background: '#111C2E', border: '1px solid #33507A', boxShadow: '0 24px 60px rgba(0,0,0,0.6)', padding: 18, fontFamily: BODY}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12}}><WifiIcon size={34} lit={3} color={W.blue} /><span style={{fontSize: 24, fontWeight: 600, color: W.text}}>Wi-Fi</span><div style={{marginLeft: 'auto', width: 58, height: 32, borderRadius: 16, background: W.blue, position: 'relative'}}><div style={{position: 'absolute', right: 3, top: 3, width: 26, height: 26, borderRadius: 13, background: '#fff'}} /></div></div>
      <div style={{padding: '14px 14px', borderRadius: 12, background: conn ? 'rgba(76,141,255,0.15)' : W.row, display: 'flex', alignItems: 'center', gap: 12}}>
        <WifiIcon size={34} lit={conn ? 3 : 1 + (Math.floor(f / 8) % 3)} color={W.text} />
        <div style={{flex: 1}}><div style={{fontSize: 22, fontWeight: 600, color: W.text}}>SharmaHome_5G 🔒</div><div style={{fontSize: 17, color: conn ? W.green : W.dim}}>{conn ? 'Connected, secured' : 'Connecting…'}</div></div>
      </div>
      {nets.map(([n, l]) => <div key={n} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px'}}><WifiIcon size={30} lit={l} color={W.dim} /><span style={{fontSize: 20, color: W.dim}}>{n}</span></div>)}
    </div>
  );
};

/* ---------- desktop chrome */
const Wallpaper: React.FC<{f: number}> = ({f}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 120% 90% at 70% 20%, #12507A 0%, #0A2A47 45%, #04101F 100%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 0.35}}>
      {Array.from({length: 6}).map((_, i) => <path key={i} d={`M -50 ${620 + i * 70} C 400 ${560 + i * 70 + Math.sin(f / 60 + i) * 20}, 1100 ${700 + i * 60}, 1980 ${600 + i * 70}`} stroke={C.aqua} strokeWidth={2} fill="none" opacity={0.5 - i * 0.07} />)}
    </svg>
  </>
);
const Taskbar: React.FC<{f: number; wifiActive: boolean}> = ({f, wifiActive}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: TASK, background: 'rgba(10,18,32,0.92)', borderTop: '1px solid #22344F', display: 'flex', alignItems: 'center', padding: '0 20px', gap: 18, fontFamily: BODY, color: W.text}}>
    <div style={{width: 40, height: 40, borderRadius: 10, background: C.aqua, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, color: '#04101F', fontSize: 22}}>◆</div>
    {['🌐', '📁', '⌨️', '🗺️', '⚙️'].map((e) => <div key={e} style={{fontSize: 28, opacity: 0.85}}>{e}</div>)}
    <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16, padding: '6px 12px', borderRadius: 10, background: wifiActive ? 'rgba(76,141,255,0.25)' : undefined}}>
      <WifiIcon size={30} lit={3} color={W.text} /><span style={{fontSize: 20}}>🔊</span><span style={{fontSize: 20}}>🔋</span>
    </div>
    <div style={{textAlign: 'right', fontSize: 18, lineHeight: 1.2}}>9:41 PM<br /><span style={{color: W.dim}}>07-12-2026</span></div>
  </div>
);
const Cursor: React.FC<{f: number}> = ({f}) => {
  // keyframed path: → play button → terminal → map → taskbar Wi-Fi icon
  const keys: [number, number, number][] = [
    [0, 1500, 880], [b.click - 30, 1500, 880], [b.click - 4, 580, 436], [b.zoom + 6, 610, 470], [b.zoom + 16, 1280, 760], [b.dive, 1290, 770],
    [b.dive + 30, 980, 540], [b.router - 26, 1000, 560], [b.router - 6, 1818, 1048], [b.title - 20, 1818, 1048],
  ];
  let x = keys[0][1], y = keys[0][2];
  for (let i = 1; i < keys.length; i++) {
    if (f <= keys[i][0]) { const t = ip(f, [keys[i - 1][0], keys[i][0]], [0, 1], EIO); x = keys[i - 1][1] + (keys[i][1] - keys[i - 1][1]) * t; y = keys[i - 1][2] + (keys[i][2] - keys[i - 1][2]) * t; break; }
    x = keys[i][1]; y = keys[i][2];
  }
  const clicks = [b.click, b.zoom + 16, b.router - 6];
  return (
    <>
      {clicks.map((c) => f >= c && f < c + 16 ? <div key={c} style={{position: 'absolute', left: x - 50 * ip(f, [c, c + 16], [0, 1]), top: y - 50 * ip(f, [c, c + 16], [0, 1]), width: 100 * ip(f, [c, c + 16], [0, 1]), height: 100 * ip(f, [c, c + 16], [0, 1]), borderRadius: '50%', border: `3px solid ${C.aqua}`, opacity: 1 - ip(f, [c, c + 16], [0, 1])}} /> : null)}
      <svg width={40} height={52} style={{position: 'absolute', left: x, top: y, opacity: 1 - ip(f, [b.title - 20, b.title - 8], [0, 1])}}><path d="M3 3 L3 40 L13 31 L21 48 L28 45 L20 28 L34 28 Z" fill="#fff" stroke="#000" strokeWidth={2.2} /></svg>
    </>
  );
};

const Title: React.FC<{f: number}> = ({f}) => {
  const u = ip(f, [b.title, b.title + 40], [0, 1], (t) => t);
  const chips = ['💻 PC', '📡 Router', '🌐 ISP', '🌊 Sea Cable', '🖥️ Server'];
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', clipPath: `inset(0 ${(1 - u) * 100}% 0 0)`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 168, color: C.aqua, lineHeight: 1, textShadow: '0 0 30px rgba(62,240,216,0.5)', whiteSpace: 'nowrap'}}>Wi-Fi और Internet</div>
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 92, color: C.text, marginTop: 14, whiteSpace: 'nowrap'}}>कैसे काम करते हैं<span style={{color: C.coral}}>?</span></div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, height: 6, background: `linear-gradient(90deg, rgba(62,240,216,0) 0%, ${C.aqua} ${u * 100}%, rgba(62,240,216,0) ${Math.min(100, u * 100 + 8)}%)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', gap: 14}}>
        {chips.map((c, i) => {
          const o = pop(f, b.step + i * 6);
          return (
            <React.Fragment key={c}>
              <div style={{opacity: o, transform: `translateY(${(1 - o) * 20}px)`, padding: '12px 26px', borderRadius: 40, background: C.card, border: `2px solid ${C.aqua}66`, fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.text, whiteSpace: 'nowrap'}}>{c}</div>
              {i < chips.length - 1 && <div style={{opacity: o, fontFamily: HEAD, fontSize: 40, color: C.aqua, alignSelf: 'center'}}>⇄</div>}
            </React.Fragment>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontFamily: BODY, fontSize: 22, color: C.dim, opacity: pop(f, b.step + 30) * 0.8}}>Illustrative screens · Website / Network / Router नाम काल्पनिक हैं</div>
    </div>
  );
};

export const WifiPCScene: React.FC<{f: number; full?: boolean}> = ({f, full}) => {
  const titleIn = ip(f, [b.title - 14, b.title + 4], [0, 1], EIO);
  const endFade = full ? 0 : ip(f, [TLD.durationInFrames - 24, TLD.durationInFrames], [0, 1]);
  const oBrowser = win(f, 0, b.dive + 10, 16, 12);
  const oDetails = win(f, b.zoom, b.dive + 10);
  const oTerm = win(f, b.zoom + 14, b.dive + 10);
  const oMap = win(f, b.dive, b.router - 4, 14, 12);
  const oAdmin = win(f, b.router - 4, b.title, 14, 12);
  const oFly = win(f, b.router - 4, b.title, 12, 12);
  return (
    <AbsoluteFill style={{background: C.abyss, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, filter: titleIn > 0 ? `blur(${titleIn * 14}px) brightness(${1 - 0.55 * titleIn})` : undefined}}>
        <Wallpaper f={f} />
        <Win x={40} y={30} w={1840} h={930} title="Kiran Videos – Browser" icon="🌐" o={oBrowser} active={f < b.zoom}><Browser f={f} /></Win>
        <Win x={1060} y={70} w={780} h={520} title="Network · Connection Details" icon="📶" o={oDetails} active={f < b.zoom + 14}><Details f={f} /></Win>
        <Win x={1000} y={560} w={880} h={380} title="Command Prompt" icon="⌨️" o={oTerm}><Tracert f={f} /></Win>
        <Win x={40} y={30} w={1840} h={944} title="Network Path · Undersea Cable Map" icon="🗺️" o={oMap}><MapWin f={f} /></Win>
        <Win x={60} y={60} w={1020} h={740} title="Router Settings – Browser" icon="🌐" o={oAdmin}><RouterAdmin f={f} /></Win>
        <Taskbar f={f} wifiActive={oFly > 0.5} />
        <Flyout f={f} o={oFly} />
        {/* explainer callouts */}
        <Note x={1300} y={120} w={540} o={win(f, b.plays - 6, b.zoom + 4)} accent={C.sun} title="⚡ 0.4 sec में शुरू" body="Video आपके PC में नहीं, कहीं दूर एक Server पर रखा है" />
        <Note x={80} y={620} w={560} o={win(f, b.km + 10, b.dive + 6)} accent={C.sun} title="🧭 tracert = रास्ता" body="Data Router → Internet Provider → Mumbai → Chennai → Singapore होकर आता है" />
        <Note x={90} y={640} w={560} o={win(f, b.cable, b.router - 6)} accent={C.aqua} title="🌊 Undersea Fiber Cable" body="समुद्र की तलहटी पर बिछी Cables देशों को जोड़ती हैं" />
        <Note x={1290} y={110} w={560} o={win(f, b.light, b.router - 6)} accent={C.sun} title="💡 Data = Light" body="काँच के पतले धागों में ≈ 2,00,000 km/sec" />
        <Note x={1140} y={120} w={560} o={win(f, b.router, b.title)} accent={C.aqua} title="📡 Wi-Fi Router" body="Cable का Data → हवा में Radio Waves (2.4 / 5 GHz)" />
        <Note x={1140} y={400} w={560} o={win(f, b.device + 8, b.title)} accent={'#2BD67B'} title="✓ PC Connected" body="Wi-Fi Card इन Waves को पकड़कर फिर से Data बना देता है" />
        {/* waves from the router window toward the taskbar icon */}
        {f >= b.waves - 4 && f < b.title && (
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
            {Array.from({length: 5}).map((_, k) => { const u = ((f - b.waves) / 50 + k / 5) % 1; const r = 60 + u * 520; return <circle key={k} cx={1818} cy={1048} r={r} fill="none" stroke={C.aqua} strokeWidth={5 - 3 * u} opacity={(1 - u) * 0.6} />; })}
          </svg>
        )}
        <Cursor f={f} />
      </div>
      {titleIn > 0 && <div style={{position: 'absolute', inset: 0, opacity: titleIn}}><Title f={f} /></div>}
      {endFade > 0 && <AbsoluteFill style={{background: C.abyss, opacity: endFade}} />}
    </AbsoluteFill>
  );
};

export const WifiPCSample: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  useWifiFonts();
  const f = useCurrentFrame();
  return (
    <>
      <WifiPCScene f={f} />
      {withAudio && <Audio src={staticFile('wifi/sample_soundtrack.wav')} />}
    </>
  );
};

void EO;
