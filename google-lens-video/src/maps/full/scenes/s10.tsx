import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {loc} from '../tl';
import {Badge, C, Card, Chapter, Note, pop, T} from '../kit';

const win = (f: number, a: number, z: number) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));
const SHOPS = ['Kiran Electronics', 'Sharma General Store', 'City Medical', 'Lake View Colony', 'Royal Bakery', 'Green Tea Stall', 'Book Corner', 'Kiran Electronics'];

const Street: React.FC<{shift: number; h?: number}> = ({shift, h = 520}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: 'linear-gradient(#BFDDF0, #EAF4FA 60%)'}}>
    <div style={{position: 'absolute', left: -shift, top: 0, height: h, display: 'flex'}}>
      {[...SHOPS, ...SHOPS].map((t, i) => (
        <div key={i} style={{width: 330, height: h * (0.72 + 0.18 * ((i * 37) % 3) / 2), alignSelf: 'flex-end', background: ['#E9C9A0', '#CFE0C3', '#D7D3EC', '#F0D4C4', '#E4D6B8'][i % 5], border: `4px solid ${C.ink}`, borderBottom: 'none', marginRight: 10, position: 'relative'}}>
          <div style={{margin: 14, padding: '6px 0', background: C.ink, color: '#fff', textAlign: 'center', fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 24, borderRadius: 8}}>{t}</div>
          <div style={{position: 'absolute', left: 40, right: 40, bottom: 0, height: '35%', background: 'rgba(31,42,68,0.2)', borderRadius: '8px 8px 0 0'}} />
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: h, bottom: 0, background: '#8B93A6'}} />
  </div>
);

export const S10: React.FC<{f: number}> = ({f}) => {
  const {c, w, dur} = loc('s10');
  const A = win(f, 0, c(4) - 2);
  const B = win(f, c(4) - 6, c(7) - 2);
  const Cc = win(f, c(7) - 6, dur + 20);
  const dl = ip(f, [w(8, 'Download'), w(8, 'Download') + 60], [0, 100], (t) => t);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 100, right: 100, top: 160, display: 'flex', justifyContent: 'center', gap: 30, opacity: pop(f, c(1), c(2))}}>
        {([['📷', 'Street View'], ['🧭', 'Live View'], ['📥', 'Offline Maps']] as [string, string][]).map(([e, t]) => (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16}}><Badge e={e} size={100} /><T s={46} w={800} head>{t}</T></div>
        ))}
      </div>
      {A > 0 && f > c(2) - 8 && (
        <AbsoluteFill style={{opacity: A}}>
          <div style={{position: 'absolute', left: 120, top: 170, width: 1680, height: 640, borderRadius: 30, overflow: 'hidden', border: `5px solid ${C.ink}`}}>
            <Street shift={ip(f, [c(2), c(4)], [0, 1500], (t) => t)} />
            {/* 360 control */}
            <div style={{position: 'absolute', right: 30, bottom: 30, width: 130, height: 130, borderRadius: 65, background: 'rgba(255,255,255,0.9)', border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 44}}>360°</div>
            <div style={{position: 'absolute', left: 30, bottom: 30, fontSize: 70}}>🧍</div>
          </div>
          <Card x={120} y={850} w={860} o={pop(f, c(2))} pad={20} border={C.route}><T s={42} w={800} head>📷 Street View: असली Photos, चारों तरफ़</T></Card>
          <Card x={1020} y={850} w={780} o={pop(f, c(3))} pad={20}><T s={38} w={700}>🚗 Street View Cars की Photos → नई जगह पहचानो</T></Card>
        </AbsoluteFill>
      )}
      {B > 0 && (
        <AbsoluteFill style={{opacity: B}}>
          {/* phone held up: camera view + AR arrows */}
          <div style={{position: 'absolute', left: 660, top: 150, width: 600, height: 880, borderRadius: 70, background: '#111827', padding: 22, boxSizing: 'border-box', boxShadow: '16px 18px 0 rgba(31,42,68,0.18)'}}>
            <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 50, overflow: 'hidden'}}>
              <div style={{position: 'absolute', inset: 0}}><Street shift={300 + Math.sin(f / 30) * 20} h={600} /></div>
              <svg width={556} height={836} style={{position: 'absolute', left: 0, top: 0}}>
                <g opacity={pop(f, w(5, 'Arrows'))} transform={`translate(278 ${560 + Math.sin(f / 8) * 8})`}>
                  <path d="M -80 130 L -45 -30 L -115 -30 L 0 -150 L 115 -30 L 45 -30 L 80 130 Z" fill={C.route} stroke="#fff" strokeWidth={8} />
                </g>
                <g opacity={pop(f, w(5, 'इमारतों'))}>
                  <rect x={60} y={140} width={200} height={130} fill="none" stroke={C.amber} strokeWidth={6} strokeDasharray="14 8" />
                  <rect x={300} y={170} width={190} height={110} fill="none" stroke={C.amber} strokeWidth={6} strokeDasharray="14 8" />
                </g>
              </svg>
              <div style={{position: 'absolute', left: 20, right: 20, top: 20, padding: '14px 18px', borderRadius: 18, background: C.forest, color: '#fff', fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 34, opacity: pop(f, w(5, 'Arrows'))}}>⬆️ 80 m सीधे · फिर दाएँ</div>
            </div>
          </div>
          <Card x={90} y={200} w={520} o={pop(f, c(4))} pad={22} border={C.route}><T s={46} w={800} head>🧭 Live View</T><T s={34} w={600} c={C.inkSoft}>पैदल · Camera सामने</T></Card>
          <Card x={90} y={470} w={520} o={pop(f, w(5, 'इमारतों'))} pad={22} border={C.amber}><T s={36} w={700}>🏢 इमारतें पहचानी → सही दिशा</T></Card>
          <Card x={1320} y={380} w={520} o={pop(f, c(6))} pad={22} border={C.forest}><T s={42} w={800} head>✨ Augmented Reality</T><T s={34} w={600}>असली दुनिया + Digital जानकारी</T></Card>
        </AbsoluteFill>
      )}
      {Cc > 0 && (
        <AbsoluteFill style={{opacity: Cc}}>
          {/* mountains, no network */}
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
            <path d="M 0 900 L 300 480 L 520 720 L 820 360 L 1120 760 L 1380 420 L 1700 780 L 1920 600 L 1920 1080 L 0 1080 Z" fill="#9DB89A" stroke={C.ink} strokeWidth={5} />
            <path d="M 760 440 L 820 360 L 880 440 Z M 1330 490 L 1380 420 L 1430 490 Z" fill="#fff" />
            <path d="M 160 1080 C 420 900, 700 960, 900 820 S 1300 700, 1500 760" stroke="#E4D6B8" strokeWidth={26} fill="none" strokeDasharray="1 0" />
          </svg>
          <Card x={140} y={170} w={760} o={pop(f, c(7))} border={C.forest}>
            <T s={50} w={800} head>📥 Offline Maps</T>
            <T s={34} w={600} c={C.inkSoft}>Manali area · 180 MB</T>
            <div style={{height: 30, borderRadius: 15, background: C.paper2, marginTop: 16, overflow: 'hidden'}}><div style={{height: '100%', width: `${dl}%`, background: C.forest}} /></div>
            <T s={34} w={800} c={C.forest} style={{marginTop: 8}}>{dl < 100 ? `Downloading… ${Math.round(dl)}%` : '✓ Downloaded'}</T>
          </Card>
          <Card x={1100} y={170} w={680} o={pop(f, c(9))} pad={22} border={C.red}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}><T s={44} w={800} head>📶</T><T s={44} w={800} head c={C.red}>No Network</T></div>
            <T s={38} w={700} c={C.forest}>फिर भी रास्ता दिखेगा ✓</T>
          </Card>
          <Note f={f} a={w(8, 'Internet')} z={c(9)}>बिना Internet के भी रास्ता</Note>
        </AbsoluteFill>
      )}
      <Chapter id="s10" f={f} dur={dur} accent={C.route} />
    </AbsoluteFill>
  );
};
