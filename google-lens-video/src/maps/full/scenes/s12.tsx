import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {loc} from '../tl';
import {C, Card, Chapter, pop, T} from '../kit';

const win = (f: number, a: number, z: number) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));
const Toggle: React.FC<{on: boolean; label: string; o: number}> = ({on, label, o}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: `2px dashed ${C.roadEdge}`, opacity: o}}>
    <T s={40} w={700}>{label}</T>
    <div style={{width: 110, height: 56, borderRadius: 28, background: on ? C.forest : '#C9C2B2', position: 'relative'}}><div style={{position: 'absolute', top: 6, left: on ? 60 : 6, width: 44, height: 44, borderRadius: 22, background: '#fff'}} /></div>
  </div>
);

export const S12: React.FC<{f: number}> = ({f}) => {
  const {c, w, dur} = loc('s12');
  const tips: [string, string, number][] = [['🔐', 'Location Permission सोच-समझकर', c(2)], ['👨‍👩‍👧', 'Live Location: भरोसेमंद लोग', c(4)], ['⚠️', 'आँख बंद करके भरोसा नहीं', c(6)], ['📱', 'Drive में Phone Holder', c(9)], ['📥', 'Trip से पहले Offline Map', c(10)]];
  const active = tips.reduce((k, t, i) => (f >= t[2] - 4 ? i : k), -1);
  return (
    <AbsoluteFill>
      <T s={64} w={800} head style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: pop(f, 40, c(2) - 4)}}>Maps का use: <span style={{color: C.forest}}>Safe</span> और <span style={{color: C.route}}>Smart</span> 💡</T>
      {/* tip list */}
      {tips.map(([e, t, a], i) => (
        <div key={t} style={{position: 'absolute', left: 70, top: 170 + i * 168, width: 720, opacity: pop(f, a), transform: `translateX(${i === active ? 20 : 0}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 26px', borderRadius: 22, background: i === active ? C.ink : '#FFFBF0', border: `3px solid ${C.ink}`, boxShadow: '8px 10px 0 rgba(31,42,68,0.12)'}}>
            <div style={{fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 52, color: i === active ? C.amber : C.terracotta, width: 50}}>{i + 1}</div>
            <div style={{fontSize: 50}}>{e}</div>
            <T s={38} w={700} c={i === active ? '#fff' : C.ink}>{t}</T>
          </div>
        </div>
      ))}
      {/* visuals */}
      {win(f, c(2) - 4, c(4) - 2) > 0 && (
        <Card x={900} y={200} w={940} o={win(f, c(2) - 4, c(4) - 2)} border={C.forest}>
          <T s={44} w={800} head>⚙️ Location Settings</T>
          <Toggle label="🗺️ Maps" on o={1} />
          <Toggle label="🎮 Game App" on={f < w(2, 'ज़रूरी') + 20} o={1} />
          <Toggle label="🔦 Torch App" on={f < w(2, 'ज़रूरी') + 30} o={1} />
          <div style={{opacity: pop(f, c(3))}}>
            <Toggle label="🕒 Timeline / Location History" on={f < w(3, 'Off')} o={1} />
            <div style={{marginTop: 14, display: 'inline-block', padding: '10px 24px', borderRadius: 14, background: C.red, color: '#fff', fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 34, opacity: pop(f, w(3, 'Delete'))}}>🗑️ Delete History</div>
          </div>
        </Card>
      )}
      {win(f, c(4) - 4, c(6) - 2) > 0 && (
        <Card x={900} y={200} w={940} o={win(f, c(4) - 4, c(6) - 2)} border={C.route}>
          <T s={44} w={800} head>📍 Live Location Share</T>
          {[['👩 माँ', true], ['👨 पापा', true], ['❓ Unknown Number', false]].map(([n, ok]) => (
            <div key={n as string} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: `2px dashed ${C.roadEdge}`}}><T s={42} w={700}>{n as string}</T><T s={42} w={800} head c={ok ? C.forest : C.red}>{ok ? '✓' : '✗'}</T></div>
          ))}
          <T s={36} w={700} c={C.inkSoft} style={{marginTop: 14}}>⏱️ काम होने के बाद: Sharing बंद</T>
          <T s={36} w={700} c={C.forest} style={{opacity: pop(f, c(5))}}>🌙 Late Night सफ़र में घर वालों के साथ</T>
        </Card>
      )}
      {win(f, c(6) - 4, c(9) - 2) > 0 && (
        <AbsoluteFill style={{opacity: win(f, c(6) - 4, c(9) - 2)}}>
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
            <path d="M 900 900 L 1840 900 L 1840 1000 L 900 1000 Z" fill="#8B93A6" />
            <path d="M 1350 900 C 1400 700, 1500 600, 1700 560" stroke="#C9B79A" strokeWidth={60} fill="none" strokeDasharray="1 0" opacity={0.9} />
            <path d="M 1350 900 C 1400 700, 1500 600, 1700 560" stroke={C.route} strokeWidth={14} fill="none" strokeDasharray="20 14" />
            <path d="M 1640 520 L 1760 520 L 1760 600 L 1640 600 Z" fill={C.red} opacity={pop(f, c(7))} />
          </svg>
          <div style={{position: 'absolute', left: 1600, top: 470, fontSize: 90, opacity: pop(f, c(7))}}>🚧</div>
          <Card x={900} y={200} w={940} o={pop(f, c(6))} pad={24} border={C.amber}>
            <T s={42} w={800} head>⚠️ Map हमेशा Updated नहीं</T>
            <T s={36} w={700} style={{opacity: pop(f, c(7))}}>रास्ता बंद · कच्चा · संकरा हो सकता है</T>
            <T s={36} w={700} c={C.forest} style={{opacity: pop(f, c(8))}}>🪧 Sign Boards · 👮 Police · 🧠 अपनी समझ पहले</T>
          </Card>
        </AbsoluteFill>
      )}
      {win(f, c(9) - 4, c(10) - 2) > 0 && (
        <AbsoluteFill style={{opacity: win(f, c(9) - 4, c(10) - 2)}}>
          {/* car dashboard with a phone in a holder */}
          <div style={{position: 'absolute', left: 900, top: 230, width: 940, height: 640, borderRadius: 40, background: 'linear-gradient(#BFD9EA, #E6F1F8 45%, #3B4254 45%)', border: `5px solid ${C.ink}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 120, top: 360, width: 260, height: 260, borderRadius: 130, border: '26px solid #1F2433'}} />
            <div style={{position: 'absolute', left: 560, top: 150, width: 200, height: 330, borderRadius: 26, background: '#111827', padding: 10, boxSizing: 'border-box'}}>
              <div style={{width: '100%', height: '100%', borderRadius: 18, background: C.paper, overflow: 'hidden', position: 'relative'}}>
                <svg width={180} height={310}><path d="M 90 300 L 90 150 L 150 90" stroke={C.route} strokeWidth={16} fill="none" strokeLinecap="round" /></svg>
                <div style={{position: 'absolute', left: 8, right: 8, top: 8, padding: 6, borderRadius: 8, background: C.forest, color: '#fff', fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 20}}>↗ 200 m</div>
              </div>
            </div>
            <div style={{position: 'absolute', left: 600, top: 470, width: 120, height: 60, background: '#1F2433', borderRadius: 10}} />
            <div style={{position: 'absolute', left: 790, top: 180, fontSize: 70, opacity: Math.abs(Math.sin(f / 10)) > 0.3 ? 1 : 0.4}}>🔊</div>
          </div>
          <Card x={1000} y={890} w={760} o={pop(f, c(9))} pad={18} border={C.forest}><T s={36} w={800} head style={{textAlign: 'center'}}>✋❌ हाथ में नहीं · Holder + Voice Navigation ✓</T></Card>
        </AbsoluteFill>
      )}
      {win(f, c(10) - 4, dur + 20) > 0 && (
        <Card x={900} y={260} w={940} o={win(f, c(10) - 4, dur + 20)} border={C.forest}>
          <T s={50} w={800} head>🧳 Long Trip Checklist</T>
          {['📥 Offline Map Download', '🔋 Phone Charged', '📍 Live Location: घर वालों के साथ'].map((t, i) => <T key={t} s={42} w={700} style={{padding: '12px 0', opacity: pop(f, c(10) + 10 + i * 12)}}>✅ {t}</T>)}
        </Card>
      )}
      <Chapter id="s12" f={f} dur={dur} accent={C.forest} />
    </AbsoluteFill>
  );
};
