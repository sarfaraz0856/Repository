import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {EIO, EO, ip} from '../anim';
import {BODY, C, Card, HEAD, Ocean, rnd, T, useWifiFonts, WifiIcon} from './world';
import data from './timeline.json';

/** Wi-Fi sample, "UI" version (creator asked for phone/app screens): a big phone in the centre runs realistic
 *  app screens (video app → connection details → network path → Wi-Fi settings), explainer cards on both sides. */
type TL = {fps: number; durationInFrames: number; cues: {file: string; from: number; dur: number}[]; beats: Record<string, number>};
const TLD = data as TL;
const b = TLD.beats;
const win = (f: number, a: number, z: number, fi = 12, fo = 12) => Math.min(ip(f, [a, a + fi], [0, 1]), ip(f, [z - fo, z], [1, 0], EIO));
const pop = (f: number, a: number, z = 1e9) => win(f, a, z);

const PW = 470, PH = 960, PX = 960 - PW / 2, PY = 60;
const SW = PW - 28, SH = PH - 28;
const UI = {bg: '#0D1626', panel: '#152238', row: '#1A2A44', line: '#243756', text: '#EAF2FF', dim: '#8EA3C2', blue: '#4C8DFF', green: '#2BD67B'};

const StatusBar: React.FC<{f: number}> = ({f}) => (
  <div style={{height: 46, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', fontFamily: HEAD, fontWeight: 700, fontSize: 22, color: UI.text}}>
    <span>9:41</span>
    <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
      <WifiIcon size={26} lit={3} color={UI.text} />
      <div style={{width: 34, height: 16, borderRadius: 4, border: `2px solid ${UI.text}`, padding: 2, boxSizing: 'border-box'}}><div style={{width: '78%', height: '100%', background: UI.text, borderRadius: 1}} /></div>
    </div>
  </div>
);

const Tap: React.FC<{f: number; at: number; x: number; y: number}> = ({f, at, x, y}) => {
  if (f < at - 10 || f > at + 18) return null;
  const pre = ip(f, [at - 10, at], [0, 1]), r = ip(f, [at, at + 18], [0, 1]);
  return (
    <>
      <div style={{position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(255,255,255,0.35)', opacity: pre * (1 - r), transform: `scale(${0.7 + 0.3 * pre})`}} />
      <div style={{position: 'absolute', left: x - 60 * r - 20, top: y - 60 * r - 20, width: 40 + 120 * r, height: 40 + 120 * r, borderRadius: '50%', border: '3px solid rgba(255,255,255,0.8)', opacity: (1 - r) * (f >= at ? 1 : 0)}} />
    </>
  );
};

/* ---------- screen 1: a generic video app */
const VideoApp: React.FC<{f: number}> = ({f}) => {
  const loadEnd = b.click + 12, playing = f >= loadEnd;
  const prog = playing ? ip(f, [loadEnd, loadEnd + 600], [0.02, 0.45], (t) => t) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, background: UI.bg}}>
      <div style={{height: 56, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 10, fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: UI.text}}>
        <div style={{width: 34, height: 24, borderRadius: 6, background: C.coral, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14}}>▶</div>Kiran Videos
        <span style={{marginLeft: 'auto', fontSize: 24, color: UI.dim}}>🔍</span>
      </div>
      <div style={{position: 'relative', width: SW, height: 250, overflow: 'hidden'}}>
        <svg width={SW} height={250} viewBox="0 0 1060 500" preserveAspectRatio="xMidYMid slice">
          <defs><linearGradient id="usky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB86B" /><stop offset="0.55" stopColor="#FF7A59" /><stop offset="1" stopColor="#5B3A7A" /></linearGradient></defs>
          <rect width={1060} height={500} fill="url(#usky)" />
          <circle cx={530} cy={playing ? 300 - (f - loadEnd) * 0.15 : 300} r={70} fill="#FFE29A" />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={((k * 380 + (playing ? (f - loadEnd) * (1 + k * 0.4) : 0)) % 1300) - 120} cy={110 + k * 45} rx={110} ry={26} fill="#fff" opacity={0.35} />)}
          <path d="M0 500 L0 330 L150 210 L260 300 L400 160 L560 320 L700 190 L860 310 L960 230 L1060 300 L1060 500 Z" fill="#2B2350" />
          <path d="M0 500 L0 400 L200 300 L360 390 L520 280 L700 400 L880 320 L1060 410 L1060 500 Z" fill="#1A1838" />
        </svg>
        {!playing && (
          <div style={{position: 'absolute', left: SW / 2 - 40, top: 125 - 40, width: 80, height: 80, borderRadius: 40, background: f >= b.click ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {f < b.click ? <svg width={36} height={36}><path d="M10 5 L32 18 L10 31 Z" fill="#fff" /></svg>
              : <svg width={52} height={52} style={{transform: `rotate(${(f - b.click) * 30}deg)`}}><circle cx={26} cy={26} r={19} stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="85 40" strokeLinecap="round" /></svg>}
          </div>
        )}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 5, background: 'rgba(255,255,255,0.25)'}}><div style={{width: `${prog * 100}%`, height: '100%', background: C.coral}} /></div>
      </div>
      <div style={{padding: '16px 22px', fontFamily: BODY}}>
        <div style={{fontSize: 26, fontWeight: 600, color: UI.text}}>Manali Trip · Day 1 🏔️</div>
        <div style={{fontSize: 19, color: UI.dim, marginTop: 4}}>Kiran Travels · 1.2 lakh views</div>
        <div style={{display: 'flex', gap: 10, marginTop: 14}}>{['👍 8.4K', '↗ Share', '⬇ Save'].map((t) => <div key={t} style={{padding: '8px 14px', borderRadius: 18, background: UI.row, color: UI.text, fontSize: 18}}>{t}</div>)}</div>
      </div>
      {[0, 1, 2].map((k) => (
        <div key={k} style={{display: 'flex', gap: 14, padding: '10px 22px'}}>
          <div style={{width: 150, height: 86, borderRadius: 10, background: ['#3B5B8C', '#7A4E6B', '#2F6B5E'][k]}} />
          <div style={{flex: 1}}>
            <div style={{height: 16, borderRadius: 8, background: UI.line, width: '90%'}} />
            <div style={{height: 16, borderRadius: 8, background: UI.line, width: '60%', marginTop: 10}} />
            <div style={{height: 12, borderRadius: 6, background: UI.row, width: '40%', marginTop: 12}} />
          </div>
        </div>
      ))}
      <Tap f={f} at={b.click} x={SW / 2} y={56 + 125} />
    </div>
  );
};

/* ---------- screen 2: connection details (where is the video coming from?) */
const Details: React.FC<{f: number}> = ({f}) => {
  const km = Math.round(ip(f, [b.km, b.km + 36], [0, 3900]) / 10) * 10;
  const rows: [string, string, number, string?][] = [
    ['📶 Network', 'SharmaHome_5G', b.zoom + 14],
    ['🏠 Router IP', '192.168.1.1', b.zoom + 20],
    ['🌐 Internet', 'SBK Fibernet', b.zoom + 26],
    ['🖥️ Video Server', 'video-sg-03', b.server - 4, C.coral],
    ['📍 Server Location', 'Singapore', b.server + 4, C.coral],
  ];
  return (
    <div style={{position: 'absolute', inset: 0, background: UI.bg, fontFamily: BODY}}>
      <div style={{height: 56, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 12, color: UI.text, fontFamily: HEAD, fontWeight: 700, fontSize: 28}}><span style={{color: UI.blue}}>‹</span>Connection Details</div>
      <div style={{margin: '10px 18px', padding: 22, borderRadius: 20, background: UI.panel, textAlign: 'center', opacity: pop(f, b.km - 4)}}>
        <div style={{fontSize: 20, color: UI.dim}}>Video यहाँ से आ रहा है</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 66, color: C.sun, lineHeight: 1.1}}>{km.toLocaleString('en-IN')} km</div>
        <div style={{fontSize: 20, color: UI.dim}}>दूर · Server तक</div>
      </div>
      <div style={{margin: '8px 18px', borderRadius: 20, background: UI.panel, overflow: 'hidden'}}>
        {rows.map(([k, v, a, col]) => (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '20px 20px', borderBottom: `1px solid ${UI.line}`, opacity: pop(f, a), fontSize: 22}}>
            <span style={{color: UI.dim}}>{k}</span><span style={{color: col ?? UI.text, fontWeight: 600}}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{margin: '16px 18px', padding: '16px 20px', borderRadius: 16, background: '#1B2E1F', color: UI.green, fontSize: 21, opacity: pop(f, b.server + 16)}}>✓ Ping 62 ms · Video Quality 1080p</div>
    </div>
  );
};

/* ---------- screen 3: network path map (undersea cable India ↔ Singapore, schematic) */
const PATH: [number, number][] = [[350, 600], [330, 520], [280, 430], [220, 380], [160, 300], [120, 230], [96, 170]];
const pathD = (p: [number, number][]) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
const pathAt = (p: [number, number][], u: number): [number, number] => {
  const seg = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); const L = seg.reduce((a, c) => a + c, 0) * u;
  let acc = 0;
  for (let i = 0; i < seg.length; i++) { if (acc + seg[i] >= L) { const t = (L - acc) / seg[i]; return [p[i][0] + (p[i + 1][0] - p[i][0]) * t, p[i][1] + (p[i + 1][1] - p[i][1]) * t]; } acc += seg[i]; }
  return p[p.length - 1];
};
const NetMap: React.FC<{f: number}> = ({f}) => {
  const draw = ip(f, [b.cable - 6, b.cable + 30], [0, 1], EIO);
  const lightOn = f > b.light - 4;
  return (
    <div style={{position: 'absolute', inset: 0, background: UI.bg, fontFamily: BODY}}>
      <div style={{height: 56, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 12, color: UI.text, fontFamily: HEAD, fontWeight: 700, fontSize: 28}}><span style={{color: UI.blue}}>‹</span>Network Path</div>
      <div style={{position: 'relative', margin: '6px 14px', height: 640, borderRadius: 20, overflow: 'hidden', background: 'linear-gradient(#0B3550, #082337)'}}>
        <svg width={SW - 28} height={640} viewBox="0 0 414 640">
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={i * 56} x2={414} y2={i * 56} stroke="#12486A" strokeWidth={1} />)}
          {Array.from({length: 8}).map((_, i) => <line key={'v' + i} x1={i * 56} y1={0} x2={i * 56} y2={640} stroke="#12486A" strokeWidth={1} />)}
          {/* schematic land: India (top-left), Singapore / Malay peninsula (bottom-right) */}
          <path d="M0 0 L240 0 L210 60 L150 110 L110 150 L80 170 L40 230 L0 250 Z" fill="#1E3B2F" stroke="#3E7A5D" strokeWidth={2} />
          <path d="M414 380 L380 440 L360 520 L340 590 L352 640 L414 640 Z" fill="#1E3B2F" stroke="#3E7A5D" strokeWidth={2} />
          <text x={22} y={60} fontFamily={HEAD} fontWeight={700} fontSize={22} fill="#A8E6C6">INDIA</text>
          <text x={290} y={620} fontFamily={HEAD} fontWeight={700} fontSize={20} fill="#A8E6C6">SINGAPORE</text>
          <text x={175} y={330} fontFamily={HEAD} fontWeight={600} fontSize={20} fill="#5FA3C7" transform="rotate(-50 175 330)">Bay of Bengal</text>
          <path d={pathD(PATH)} stroke="#06121F" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={pathD(PATH)} stroke={lightOn ? C.aqua : '#3C6E8E'} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${draw * 700} 700`} style={{filter: lightOn ? 'drop-shadow(0 0 6px #3EF0D8)' : undefined}} />
          {lightOn && [0, 1, 2, 3].map((k) => { const p = pathAt(PATH, ((f - b.light) * 0.012 + k / 4) % 1); return <circle key={k} cx={p[0]} cy={p[1]} r={7} fill="#fff" style={{filter: 'drop-shadow(0 0 8px #3EF0D8)'}} />; })}
          <circle cx={350} cy={600} r={12} fill={C.coral} />
          <circle cx={96} cy={170} r={10 + 6 * ip(f, [b.city - 6, b.city + 10], [0, 1])} fill={C.aqua} opacity={0.4 + 0.6 * ip(f, [b.city - 6, b.city + 10], [0, 1])} />
        </svg>
        <div style={{position: 'absolute', left: 120, top: 160, padding: '6px 12px', borderRadius: 12, background: 'rgba(4,16,31,0.85)', color: C.sun, fontFamily: HEAD, fontWeight: 700, fontSize: 20, opacity: pop(f, b.city)}}>🏙️ Chennai · Landing Station</div>
        <div style={{position: 'absolute', left: 200, top: 545, padding: '6px 12px', borderRadius: 12, background: 'rgba(4,16,31,0.85)', color: C.coral, fontFamily: HEAD, fontWeight: 700, fontSize: 20}}>🖥️ Server</div>
      </div>
      <div style={{margin: '10px 18px', padding: '14px 18px', borderRadius: 16, background: UI.panel, color: UI.text, fontSize: 21, opacity: pop(f, b.cable)}}>🌊 Undersea Fiber Cable · समुद्र के नीचे</div>
    </div>
  );
};

/* ---------- screen 4: Wi-Fi settings */
const WifiSettings: React.FC<{f: number}> = ({f}) => {
  const conn = f >= b.device;
  const nets: [string, number, boolean][] = [['Kiran_Electronics', 2, true], ['SBK_Guest', 1, false], ['Gupta_Home', 2, true], ['Sharma_2.4G', 3, true]];
  return (
    <div style={{position: 'absolute', inset: 0, background: UI.bg, fontFamily: BODY}}>
      <div style={{height: 56, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 12, color: UI.text, fontFamily: HEAD, fontWeight: 700, fontSize: 28}}><span style={{color: UI.blue}}>‹ Settings</span></div>
      <div style={{padding: '0 22px', fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: UI.text}}>Wi-Fi</div>
      <div style={{margin: '14px 18px', borderRadius: 20, background: UI.panel, overflow: 'hidden'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', borderBottom: `1px solid ${UI.line}`}}>
          <span style={{fontSize: 24, color: UI.text, fontWeight: 600}}>Wi-Fi</span>
          <div style={{width: 64, height: 36, borderRadius: 18, background: UI.green, position: 'relative'}}><div style={{position: 'absolute', right: 3, top: 3, width: 30, height: 30, borderRadius: 15, background: '#fff'}} /></div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 20px'}}>
          <span style={{fontSize: 24, color: conn ? UI.blue : 'transparent', width: 24}}>✓</span>
          <div style={{flex: 1}}>
            <div style={{fontSize: 25, color: UI.text, fontWeight: 600}}>SharmaHome_5G</div>
            <div style={{fontSize: 18, color: conn ? UI.green : UI.dim}}>{conn ? 'Connected · 5 GHz' : f >= b.waves ? 'Connecting…' : 'Saved'}</div>
          </div>
          <span style={{fontSize: 20}}>🔒</span><WifiIcon size={34} lit={conn ? 3 : f >= b.waves ? 1 + (Math.floor(f / 8) % 3) : 2} color={UI.text} />
        </div>
      </div>
      <div style={{padding: '12px 26px 6px', fontSize: 19, color: UI.dim, letterSpacing: 1}}>OTHER NETWORKS</div>
      <div style={{margin: '0 18px', borderRadius: 20, background: UI.panel, overflow: 'hidden'}}>
        {nets.map(([n, bars, lock], i) => (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 20px 18px 58px', borderBottom: i < nets.length - 1 ? `1px solid ${UI.line}` : undefined}}>
            <span style={{flex: 1, fontSize: 23, color: UI.text}}>{n}</span>{lock && <span style={{fontSize: 18}}>🔒</span>}<WifiIcon size={30} lit={bars} color={UI.text} />
          </div>
        ))}
      </div>
      {/* toast */}
      <div style={{position: 'absolute', left: 30, right: 30, bottom: 40, padding: '16px 20px', borderRadius: 18, background: '#1B2E1F', color: UI.green, fontSize: 22, fontWeight: 600, opacity: pop(f, b.device + 4), transform: `translateY(${(1 - pop(f, b.device + 4)) * 30}px)`}}>✓ SharmaHome_5G से Connected</div>
    </div>
  );
};

/* ---------- side visuals */
const Router: React.FC<{f: number}> = ({f}) => {
  const RX = 300, RY = 640;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {f >= b.waves - 4 && Array.from({length: 6}).map((_, k) => {
        const u = ((f - b.waves) / 55 + k / 6) % 1; const r = 70 + u * 480, a = 0.85;
        return <path key={k} d={`M ${RX + r * Math.cos(-a)} ${RY - 20 + r * Math.sin(-a)} A ${r} ${r} 0 0 1 ${RX + r * Math.cos(a)} ${RY - 20 + r * Math.sin(a)}`} stroke={C.aqua} strokeWidth={6 - 4 * u} fill="none" strokeLinecap="round" opacity={(1 - u) * 0.85} />;
      })}
      {[-60, 0, 60].map((dx, i) => <rect key={i} x={RX + dx - 6} y={RY - 140} width={12} height={110} rx={6} fill="#E9EEF5" transform={`rotate(${dx / 6} ${RX + dx} ${RY - 30})`} />)}
      <rect x={RX - 130} y={RY - 40} width={260} height={84} rx={18} fill="#F4F7FB" />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={RX - 80 + k * 32} cy={RY + 2} r={7} fill={(f + k * 5) % 14 < 7 ? '#2BD67B' : '#9BE7BE'} />)}
      <path d={`M ${RX - 130} ${RY + 20} L 0 ${RY + 20}`} stroke={C.aqua} strokeWidth={6} style={{filter: 'drop-shadow(0 0 8px #3EF0D8)'}} />
    </svg>
  );
};

const Title: React.FC<{f: number}> = ({f}) => {
  const u = ip(f, [b.title, b.title + 40], [0, 1], (t) => t);
  const chips = ['📱 Phone', '📡 Router', '🌐 ISP', '🌊 Sea Cable', '🖥️ Server'];
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', clipPath: `inset(0 ${(1 - u) * 100}% 0 0)`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 168, color: C.aqua, lineHeight: 1, textShadow: '0 0 30px rgba(62,240,216,0.5)', whiteSpace: 'nowrap'}}>Wi-Fi और Internet</div>
        <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 92, color: C.text, marginTop: 14, whiteSpace: 'nowrap'}}>कैसे काम करते हैं<span style={{color: C.coral}}>?</span></div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, height: 6, background: `linear-gradient(90deg, rgba(62,240,216,0) 0%, ${C.aqua} ${u * 100}%, rgba(62,240,216,0) ${Math.min(100, u * 100 + 8)}%)`, filter: 'drop-shadow(0 0 10px #3EF0D8)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 770, display: 'flex', justifyContent: 'center', gap: 14}}>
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
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontFamily: BODY, fontSize: 22, color: C.dim, opacity: pop(f, b.step + 30) * 0.8}}>Illustrative screens · App / Network नाम काल्पनिक हैं</div>
    </div>
  );
};

/* ---------- composition */
export const WifiUIScene: React.FC<{f: number; full?: boolean}> = ({f, full}) => {
  // phone screen index changes with app-like horizontal slides
  const keys = [b.zoom, b.dive, b.router - 10];
  const slide = (k: number) => ip(f, [k - 8, k + 10], [0, 1], EIO);
  const s1 = slide(keys[0]), s2 = slide(keys[1]), s3 = slide(keys[2]);
  const pos = s1 + s2 + s3; // 0..3
  const screens = [VideoApp, Details, NetMap, WifiSettings];
  const phoneOut = ip(f, [b.title - 14, b.title + 6], [0, 1], EIO);
  const enter = ip(f, [0, 24], [0, 1], EO);
  const endFade = full ? 0 : ip(f, [TLD.durationInFrames - 24, TLD.durationInFrames], [0, 1]);
  return (
    <AbsoluteFill style={{background: C.abyss, overflow: 'hidden'}}>
      <Ocean f={f} depth={0.55} caustics={0.6} particles={0.6} />
      {/* phone */}
      {phoneOut < 1 && (
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 64, background: '#05080F', border: '3px solid #2A3E5C',
          boxShadow: '0 40px 100px rgba(0,0,0,0.65), 0 0 60px rgba(62,240,216,0.18)', transform: `translateY(${(1 - enter) * 120 + phoneOut * 1100}px) scale(${1 - 0.1 * phoneOut})`, opacity: enter}}>
          <div style={{position: 'absolute', left: 14, top: 14, width: SW, height: SH, borderRadius: 52, overflow: 'hidden', background: UI.bg}}>
            <StatusBar f={f} />
            <div style={{position: 'absolute', left: 0, top: 46, width: SW, height: SH - 46, overflow: 'hidden'}}>
              {screens.map((S, i) => {
                const x = (i - pos) * SW;
                if (Math.abs(i - pos) >= 1) return null;
                return <div key={i} style={{position: 'absolute', left: x, top: 0, width: SW, height: SH - 46}}><S f={f} /></div>;
              })}
            </div>
            <div style={{position: 'absolute', left: SW / 2 - 70, bottom: 10, width: 140, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.5)'}} />
          </div>
          <div style={{position: 'absolute', left: PW / 2 - 60, top: 26, width: 120, height: 30, borderRadius: 15, background: '#000'}} />
        </div>
      )}
      {/* side cards per screen */}
      <Card x={80} y={180} w={560} o={pop(f, b.plays - 6, b.zoom + 4)} accent={C.sun} style={{textAlign: 'center'}}>
        <T head s={84} w={700} c={C.sun}>⚡ 0.4 sec</T>
        <T s={34}>Play दबाया → Video शुरू</T>
      </Card>
      <Card x={1290} y={180} w={560} o={pop(f, b.click + 20, b.zoom + 4)} accent={C.aqua}>
        <T head s={40} w={700} c={C.aqua}>इतनी जल्दी कैसे?</T>
        <T s={30}>Video आपके Phone में नहीं, कहीं दूर एक Server पर रखा है</T>
      </Card>
      <Card x={80} y={240} w={560} o={pop(f, b.km, b.dive + 4)} accent={C.sun}>
        <T head s={40} w={700} c={C.sun}>🖥️ Server = बड़ा Computer</T>
        <T s={30}>जो दिन-रात चालू रहता है और लाखों लोगों को Video भेजता है</T>
      </Card>
      <Card x={1290} y={420} w={560} o={pop(f, b.server + 10, b.dive + 4)} accent={C.coral}>
        <T head s={40} w={700} c={C.coral}>📍 Server कहाँ?</T>
        <T s={30}>इस Example में Singapore · Mumbai से लगभग 3,900 km</T>
      </Card>
      <Card x={80} y={260} w={560} o={pop(f, b.cable, b.router - 8)} accent={C.aqua}>
        <T head s={40} w={700} c={C.aqua}>🌊 Undersea Fiber Cable</T>
        <T s={30}>देशों को जोड़ने वाली Cables, समुद्र की तलहटी पर बिछी होती हैं</T>
      </Card>
      <Card x={1290} y={300} w={560} o={pop(f, b.light, b.router - 8)} accent={C.sun}>
        <div style={{display: 'flex', gap: 20, alignItems: 'center'}}>
          <svg width={130} height={130} viewBox="0 0 150 150">
            <circle cx={75} cy={75} r={70} fill="#101820" />
            <circle cx={75} cy={75} r={54} fill="none" stroke="#9AA7B4" strokeWidth={10} strokeDasharray="4 3" />
            <circle cx={75} cy={75} r={40} fill="#C77B48" /><circle cx={75} cy={75} r={30} fill="#1B2A3C" />
            {Array.from({length: 8}).map((_, k) => { const a = (k / 8) * Math.PI * 2; return <circle key={k} cx={75 + Math.cos(a) * 15} cy={75 + Math.sin(a) * 15} r={6} fill={(f + k * 4) % 16 < 8 ? '#fff' : C.aqua} />; })}
          </svg>
          <div><T head s={38} w={700} c={C.sun}>Data = Light</T><T s={26}>काँच के पतले धागे</T><T head s={32} w={700}>≈ 2,00,000 km/sec</T></div>
        </div>
      </Card>
      {f >= b.router - 20 && f < b.title + 8 && (
        <div style={{position: 'absolute', inset: 0, opacity: win(f, b.router - 16, b.title + 6)}}>
          <Router f={f} />
          <Card x={60} y={110} w={520} o={1} accent={C.aqua} pad={20}>
            <T head s={42} w={700} c={C.aqua}>📡 Wi-Fi Router</T>
            <T s={28}>Cable का Data → Radio Waves</T>
          </Card>
          <Card x={1290} y={260} w={560} o={pop(f, b.waves + 6)} accent={C.sun}>
            <T head s={40} w={700} c={C.sun}>〰️ हवा में Radio Waves</T>
            <T s={30}>Phone इन्हें पकड़ता है · 2.4 GHz / 5 GHz</T>
          </Card>
          <Card x={1290} y={520} w={560} o={pop(f, b.device + 6)} accent={'#2BD67B'}>
            <T head s={40} w={700} c={'#2BD67B'}>✓ Connected</T>
            <T s={30}>अब Video, Router से हवा के रास्ते आपके Phone में</T>
          </Card>
        </div>
      )}
      {f >= b.title - 6 && <Title f={f} />}
      {endFade > 0 && <AbsoluteFill style={{background: C.abyss, opacity: endFade}} />}
    </AbsoluteFill>
  );
};

export const WifiUISample: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  useWifiFonts();
  const f = useCurrentFrame();
  return (
    <>
      <WifiUIScene f={f} />
      {withAudio && <Audio src={staticFile('wifi/sample_soundtrack.wav')} />}
    </>
  );
};

void rnd;
