import '@fontsource/anton/400.css';
import '@fontsource/teko/devanagari-700.css';
import '@fontsource/teko/latin-700.css';
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile} from 'remotion';

/** Wi-Fi & Internet thumbnails, v3 – built from REAL screenshots of our own video (rendered at 2x),
 *  big outlined Hindi/English words, hand-drawn red circles & arrows. No AI imagery.
 *  A = black + status cards, B = full-bleed undersea-cable map, C = white + speed-math card. */
const AN = "'Anton', 'Teko', sans-serif";
const TK = "'Teko', 'Anton', sans-serif";

const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['400 40px Anton', '700 40px Teko'].map((x) => document.fonts.load(x, 'Wi-Fi फिर भी नहीं समुद्र सिर्फ़ 12.5')))
      .finally(() => continueRender(h));
  }, [h]);
};

/** crop (x,y,w,h in 1920x1080 frame space) of a real 2x video still, shown `width` px wide */
const Shot: React.FC<{src: string; x: number; y: number; w: number; h: number; width: number; style?: React.CSSProperties}> = ({src, x, y, w, h, width, style}) => {
  const s = width / w;
  return (
    <div style={{width, height: h * s, overflow: 'hidden', position: 'relative', ...style}}>
      <Img src={staticFile(`wifi/thumb/${src}`)} style={{position: 'absolute', left: -x * s, top: -y * s, width: 1920 * s, height: 1080 * s, maxWidth: 'none'}} />
    </div>
  );
};

/** outlined thumbnail word */
const W: React.FC<{size: number; c: string; f?: string; sw?: number; sc?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({size, c, f = AN, sw, sc = '#000', style, children}) => (
  <span style={{fontFamily: f, fontSize: size, color: c, WebkitTextStroke: `${sw ?? Math.round(size * 0.09)}px ${sc}`, paintOrder: 'stroke fill', lineHeight: 0.92, textShadow: `0 ${Math.round(size * 0.05)}px 0 rgba(0,0,0,0.55)`, ...style}}>{children}</span>
);

/** hand-drawn looking red ring */
const Ring: React.FC<{x: number; y: number; w: number; h: number; rot?: number}> = ({x, y, w, h, rot = -4}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', transform: `rotate(${rot}deg)`}} width={w} height={h}>
    <path d={`M ${w * 0.08} ${h * 0.32} C ${w * 0.25} ${-h * 0.02}, ${w * 0.85} ${-h * 0.06}, ${w * 0.97} ${h * 0.42} C ${w * 1.04} ${h * 0.86}, ${w * 0.4} ${h * 1.06}, ${w * 0.1} ${h * 0.8} C ${-w * 0.04} ${h * 0.62}, ${w * 0.02} ${h * 0.3}, ${w * 0.22} ${h * 0.12}`}
      fill="none" stroke="#FF1F1F" strokeWidth={11} strokeLinecap="round" style={{filter: 'drop-shadow(0 3px 0 rgba(0,0,0,0.45))'}} />
  </svg>
);

/** thick red arrow with white outline, from (x1,y1) to (x2,y2) */
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; bend?: number}> = ({x1, y1, x2, y2, bend = 0.25}) => {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const a = Math.atan2(y2 - my, x2 - mx), L = 46, S = 0.55;
  const hx = x2 - Math.cos(a) * 18, hy = y2 - Math.sin(a) * 18;
  const head = `M ${x2} ${y2} L ${hx - Math.cos(a - S) * L} ${hy - Math.sin(a - S) * L} L ${hx - Math.cos(a + S) * L} ${hy - Math.sin(a + S) * L} Z`;
  const body = `M ${x1} ${y1} Q ${mx} ${my} ${hx - Math.cos(a) * 20} ${hy - Math.sin(a) * 20}`;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1280} height={720}>
      <path d={body} fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" />
      <path d={head} fill="#fff" stroke="#fff" strokeWidth={14} strokeLinejoin="round" />
      <path d={body} fill="none" stroke="#FF1F1F" strokeWidth={14} strokeLinecap="round" />
      <path d={head} fill="#FF1F1F" stroke="#FF1F1F" strokeWidth={4} strokeLinejoin="round" />
    </svg>
  );
};

const card: React.CSSProperties = {borderRadius: 14, border: '6px solid #fff', boxShadow: '0 18px 40px rgba(0,0,0,0.6)'};

/** A – "Wi-Fi FULL, फिर भी Internet नहीं?" – black, real status cards on the right */
export const WifiThumbA: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 78% 55%, #4A0C12 0%, #16070A 45%, #050506 100%)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 44, top: 40, display: 'flex', flexDirection: 'column', gap: 0}}>
        <div><W size={132} c="#fff">WI-FI </W><W size={132} c="#2BFF6A">FULL</W></div>
        <W size={140} c="#fff" f={TK} style={{lineHeight: 1.0, marginTop: 10}}>फिर भी</W>
        <W size={132} c="#FFE600">INTERNET</W>
        <W size={138} c="#FF2626" f={TK} sc="#fff" sw={9} style={{lineHeight: 1.0, marginTop: 30, textShadow: '0 8px 0 rgba(0,0,0,0.7)'}}>नहीं चलता?</W>
      </div>
      {/* real screenshots from the video */}
      <div style={{position: 'absolute', left: 646, top: 64, transform: 'rotate(2.5deg)'}}>
        <Shot src="s75.png" x={135} y={470} w={760} h={215} width={590} style={card} />
      </div>
      <div style={{position: 'absolute', left: 660, top: 286, transform: 'rotate(-2deg)'}}>
        <Shot src="s75.png" x={90} y={822} w={540} h={98} width={570} style={card} />
      </div>
      <div style={{position: 'absolute', left: 650, top: 452, transform: 'rotate(2deg)'}}>
        <Shot src="s75.png" x={990} y={826} w={480} h={98} width={580} style={{...card, border: '6px solid #FF2626'}} />
      </div>
      <Ring x={630} y={427} w={630} h={175} rot={-2} />
      <Arrow x1={600} y1={700} x2={760} y2={612} bend={-0.25} />
    </AbsoluteFill>
  );
};

/** B – undersea cables – dark sea band with words, real world-cable map below */
export const WifiThumbB: React.FC = () => {
  useFonts();
  const k = 1280 / 1760, X = (sx: number) => k * (sx - 80), Y = (sy: number) => 300 + k * (sy - 335);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #021226 0%, #052A52 100%)', overflow: 'hidden'}}>
      <Shot src="s345.png" x={80} y={335} w={1760} h={576} width={1280} style={{position: 'absolute', left: 0, top: 300, filter: 'saturate(1.3) contrast(1.05)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 296, height: 8, background: '#FFE600'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center'}}>
        <W size={140} c="#fff">INTERNET</W>
        <div style={{marginTop: 4}}><W size={124} c="#FFE600" f={TK} style={{lineHeight: 1.0}}>समुद्र के नीचे से आता है!</W></div>
      </div>
      <Ring x={X(960)} y={Y(640)} w={X(1330) - X(960)} h={120} rot={-6} />
      <Arrow x1={X(560)} y1={Y(700)} x2={X(990)} y2={Y(690)} bend={0.22} />
    </AbsoluteFill>
  );
};

/** C – "100 Mbps में सिर्फ़ 12.5 MB?" – white board, real speed-math cards */
export const WifiThumbC: React.FC = () => {
  useFonts();
  const g = 700 / 865;
  return (
    <AbsoluteFill style={{background: '#FFFFFF', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#EEF0F4 2px, transparent 2px), linear-gradient(90deg, #EEF0F4 2px, transparent 2px)', backgroundSize: '64px 64px'}} />
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 26, background: '#FF1F1F'}} />
      <div style={{position: 'absolute', left: 62, top: 30}}>
        <W size={140} c="#111" sw={0} style={{textShadow: 'none'}}>100 MBPS </W>
        <W size={140} c="#111" f={TK} sw={0} style={{textShadow: 'none'}}>में</W>
        <div style={{marginTop: -4}}>
          <W size={150} c="#FF1F1F" f={TK} sw={0} style={{textShadow: 'none', lineHeight: 0.85}}>सिर्फ़ </W>
          <W size={150} c="#FF1F1F" sw={0} style={{textShadow: 'none'}}>12.5 MB?</W>
        </div>
      </div>
      <div style={{position: 'absolute', left: 58, top: 384, transform: 'rotate(-2deg)'}}>
        <Shot src="s548.png" x={975} y={272} w={865} h={240} width={700} style={{...card, border: '6px solid #111', boxShadow: '0 16px 34px rgba(0,0,0,0.28)'}} />
        <Ring x={g * (1214 - 975)} y={g * (330 - 272)} w={g * 290} h={g * 122} rot={-4} />
      </div>
      <div style={{position: 'absolute', left: 800, top: 360, transform: 'rotate(4deg)'}}>
        <Shot src="s548.png" x={82} y={272} w={620} h={220} width={430} style={{...card, border: '6px solid #111', boxShadow: '0 16px 34px rgba(0,0,0,0.28)'}} />
      </div>
      <div style={{position: 'absolute', right: 40, bottom: 34, background: '#111', padding: '8px 26px 0', borderRadius: 10, transform: 'rotate(-2deg)', boxShadow: '0 10px 22px rgba(0,0,0,0.3)'}}>
        <W size={70} c="#FFE600" f={TK} sw={0} style={{textShadow: 'none', lineHeight: 1}}>धोखा नहीं, Math है!</W>
      </div>
    </AbsoluteFill>
  );
};
