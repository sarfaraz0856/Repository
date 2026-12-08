import '@fontsource/inter/800.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/noto-sans-devanagari/800.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import {Ico} from '../full/kit';

/** Wi-Fi & Internet thumbnails – deliberately unlike the dark, centred OTP set:
 *  A = bright white split "≠" card, B = deep ocean with a glowing seabed cable, C = loud yellow with a speed gauge.
 *  Text sits left / top-left, big objects on the right. */
const HI = "'Poppins', 'Noto Sans Devanagari', sans-serif";
const HEAD = "'Poppins', 'Plus Jakarta Sans', sans-serif";

const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['800 20px "Plus Jakarta Sans"', '800 20px Inter', '800 20px "Noto Sans Devanagari"', '800 20px Poppins', '700 20px Poppins'].map((x) => document.fonts.load(x, 'Wi-Fi कैसे समुद्र नहीं हैं 95%')))
      .finally(() => continueRender(h));
  }, [h]);
};

const Tile: React.FC<{n: string; c: string; size: number; label?: string; dark?: boolean}> = ({n, c, size, label, dark}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
    <div style={{width: size, height: size, borderRadius: size * 0.26, background: `linear-gradient(140deg, ${c}CC, ${c})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 ${size * 0.12}px ${size * 0.3}px ${c}66`}}>
      <Ico n={n} size={size * 0.6} c="#fff" sw={2} />
    </div>
    {label && <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 34, color: dark ? '#fff' : '#111827'}}>{label}</div>}
  </div>
);

/** A – "Wi-Fi और Internet एक नहीं!" (white, split ≠) */
export const WifiThumbA: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(120deg, #FFFFFF 0%, #EEF3FF 60%, #E3ECFF 100%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', right: -160, top: -160, width: 620, height: 620, borderRadius: '50%', background: '#4285F4', opacity: 0.08}} />
      <div style={{position: 'absolute', left: 60, top: 46, width: 600, fontFamily: HI, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1}}>
        <div style={{fontSize: 112, color: '#1A73E8'}}>Wi-Fi <span style={{fontSize: 80, color: '#111827'}}>और</span></div>
        <div style={{fontSize: 108, color: '#188038'}}>Internet</div>
        <div style={{display: 'inline-block', marginTop: 26, fontSize: 84, color: '#fff', background: '#EA4335', padding: '4px 26px 10px', borderRadius: 18, transform: 'rotate(-2deg)', boxShadow: '0 12px 26px #EA433555'}}>एक नहीं हैं!</div>
      </div>
      <div style={{position: 'absolute', right: 44, top: 200, display: 'flex', alignItems: 'center', gap: 16}}>
        <Tile n="wifi" c="#1A73E8" size={205} label="Wi-Fi" />
        <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 150, color: '#EA4335', marginTop: -50}}>≠</div>
        <Tile n="globe" c="#188038" size={205} label="Internet" />
      </div>
      <div style={{position: 'absolute', left: 64, bottom: 44, fontFamily: HI, fontWeight: 800, fontSize: 36, color: '#374151'}}>
        Router → Fiber → Server · <span style={{color: '#1A73E8'}}>पूरी जानकारी</span>
      </div>
    </AbsoluteFill>
  );
};

/** B – undersea cable (deep ocean) */
export const WifiThumbB: React.FC = () => {
  useFonts();
  const W = 1280;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0A5F8C 0%, #064468 38%, #03263F 75%, #021A2C 100%)', overflow: 'hidden'}}>
      {/* light rays */}
      <svg width={W} height={720} style={{position: 'absolute', inset: 0, opacity: 0.16}}>
        {[160, 420, 700, 980].map((x, i) => <polygon key={i} points={`${x},0 ${x + 90},0 ${x + 260},720 ${x + 120},720`} fill="#9FE3FF" />)}
      </svg>
      {/* bubbles */}
      {[[1080, 120, 14], [1130, 200, 9], [1050, 260, 7], [900, 90, 10], [1190, 330, 12]].map(([x, y, r], i) => (
        <div key={i} style={{position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: '50%', border: '3px solid #BFEFFF', opacity: 0.6}} />
      ))}
      {/* seabed + glowing cable */}
      <svg width={W} height={720} style={{position: 'absolute', inset: 0}}>
        <path d="M0 610 C 200 570, 380 640, 620 600 S 1000 560, 1280 610 L1280 720 L0 720 Z" fill="#0B2233" />
        <path d="M-20 590 C 240 540, 420 650, 680 588 S 1060 540, 1300 596" stroke="#FFD54A" strokeWidth={26} fill="none" opacity={0.25} />
        <path d="M-20 590 C 240 540, 420 650, 680 588 S 1060 540, 1300 596" stroke="#FFC107" strokeWidth={12} fill="none" />
        <path d="M-20 590 C 240 540, 420 650, 680 588 S 1060 540, 1300 596" stroke="#FFF6C9" strokeWidth={4} fill="none" strokeDasharray="18 26" />
      </svg>
      {/* cable cross-section */}
      <div style={{position: 'absolute', right: 90, top: 150, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, #FFF7D6 0 14%, #F6C548 15% 30%, #1F2937 31% 44%, #9CA3AF 45% 60%, #374151 61% 100%)', boxShadow: '0 0 0 10px #ffffff22, 0 30px 60px #00000088'}} />
      <div style={{position: 'absolute', right: 112, top: 470, fontFamily: HEAD, fontWeight: 800, fontSize: 28, color: '#BFEFFF'}}>Fiber cable · glass + steel</div>
      <div style={{position: 'absolute', left: 60, top: 60, width: 760, fontFamily: HI, fontWeight: 800, lineHeight: 1.12, color: '#fff', textShadow: '0 6px 20px #00000088'}}>
        <div style={{fontSize: 84}}>Internet आता है</div>
        <div style={{fontSize: 96, color: '#FFD54A'}}>समुद्र के नीचे से!</div>
      </div>
      <div style={{position: 'absolute', left: 60, top: 330, display: 'flex', gap: 18}}>
        {[['95%', 'data cables से'], ['500+', 'undersea cables']].map(([a, b]) => (
          <div key={a} style={{background: '#ffffff18', border: '3px solid #9FE3FF', borderRadius: 22, padding: '12px 26px'}}>
            <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 64, color: '#fff', lineHeight: 1}}>{a}</div>
            <div style={{fontFamily: HI, fontWeight: 800, fontSize: 26, color: '#BFEFFF'}}>{b}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** C – "Wi-Fi Slow? ये 6 Tips" (yellow, gauge) */
export const WifiThumbC: React.FC = () => {
  useFonts();
  const ang = -62; // needle near the slow end
  return (
    <AbsoluteFill style={{background: '#FFD234', overflow: 'hidden'}}>
      <svg width={1280} height={720} style={{position: 'absolute', inset: 0, opacity: 0.12}}>
        {Array.from({length: 14}).map((_, i) => <line key={i} x1={i * 110 - 200} y1={0} x2={i * 110 + 200} y2={720} stroke="#111" strokeWidth={34} />)}
      </svg>
      <div style={{position: 'absolute', left: 60, top: 58, fontFamily: HI, fontWeight: 800, lineHeight: 1.08, color: '#111827'}}>
        <div style={{fontSize: 108}}>Wi-Fi Slow?</div>
        <div style={{fontSize: 80, marginTop: 6}}>ये <span style={{background: '#111827', color: '#FFD234', padding: '0 22px', borderRadius: 16}}>6 Tips</span></div>
        <div style={{fontSize: 80, color: '#D93025', marginTop: 14}}>Speed बढ़ाएँ!</div>
      </div>
      <div style={{position: 'absolute', left: 60, bottom: 52, display: 'flex', gap: 14}}>
        {['2.4 vs 5 GHz', 'Router कहाँ रखें', 'Mbps vs MB/s'].map((t) => (
          <div key={t} style={{fontFamily: HI, fontWeight: 800, fontSize: 30, color: '#111827', background: '#fff', border: '4px solid #111827', borderRadius: 999, padding: '6px 22px'}}>{t}</div>
        ))}
      </div>
      {/* gauge */}
      <div style={{position: 'absolute', right: 60, top: 90, width: 470, height: 470, borderRadius: '50%', background: '#111827', boxShadow: '0 26px 0 #00000033'}}>
        <svg width={470} height={470} style={{position: 'absolute', inset: 0}}>
          <path d="M 75 320 A 170 170 0 0 1 395 320" stroke="#374151" strokeWidth={34} fill="none" strokeLinecap="round" />
          <path d="M 75 320 A 170 170 0 0 1 150 120" stroke="#EA4335" strokeWidth={34} fill="none" strokeLinecap="round" />
          <path d="M 320 120 A 170 170 0 0 1 395 320" stroke="#34A853" strokeWidth={34} fill="none" strokeLinecap="round" />
          <g transform={`rotate(${ang} 235 300)`}>
            <line x1={235} y1={300} x2={235} y2={150} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
          </g>
          <circle cx={235} cy={300} r={22} fill="#FFD234" />
        </svg>
        <div style={{position: 'absolute', width: '100%', top: 345, textAlign: 'center', fontFamily: HEAD, fontWeight: 800, color: '#fff', fontSize: 70, lineHeight: 1}}>2.1<span style={{fontSize: 30, color: '#9CA3AF'}}> Mbps</span></div>
      </div>
      <div style={{position: 'absolute', right: 40, top: 470}}>
        <Tile n="router" c="#1A73E8" size={150} />
      </div>
    </AbsoluteFill>
  );
};
