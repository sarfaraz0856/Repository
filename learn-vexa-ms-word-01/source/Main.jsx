import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, Easing, spring} from 'remotion';
import TL from './timeline.json';

export const FPS = 30;
const LEAD = TL.lead;
const LN = TL.lines;
const L = (i, f = 0) => LEAD + LN[i].s + f * LN[i].d; // video-time seconds
const AUDIO_END = L(5, 1);
const DEMO_END = AUDIO_END + 0.7;
export const TOTAL = DEMO_END + 2.6;

// ---------- brand ----------
const NAVY = '#0A1630';
const TEAL = '#19D3B3';
const BLUE = '#2E6BFF';
const AMBER = '#FFC845';
const WBLUE = '#185ABD';
const UI = 'Inter, "Liberation Sans", sans-serif';
const DOCFONT = 'Carlito, Calibri, "Liberation Sans", sans-serif';

const ease = Easing.bezier(0.65, 0, 0.35, 1);
const outE = Easing.bezier(0.16, 1, 0.3, 1);
const ramp = (t, a, b, from = 0, to = 1, e = ease) =>
  interpolate(t, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const pop = (t, at, dur = 0.45) => ramp(t, at, at + dur, 0, 1, Easing.bezier(0.34, 1.56, 0.64, 1));

// ---------- subtitles (Roman Hinglish, *term* = highlighted) ----------
const SUBS = [
  ['Kya aapne kabhi socha hai, ki ek simple *Microsoft Word* document se,', 'aap professional *Resume*, *Office Letter*, aur *Business Documents* bana sakte hain?'],
  ['Lekin problem ye hai, ki bahut saare log *Word* use toh karte hain,', 'par unhe iske *important features* pata hi nahi hote.'],
  ['Aaj hum *Word* ko bilkul *zero* se seekhenge.', 'So, welcome to *LEARN VEXA*!'],
  ['Chaliye, *Start menu* se *Word* open karte hain,', 'aur *Blank document* par click karte hain.'],
  ['Upar ye hai *Ribbon*,', 'jisme *Home*, *Insert*, aur *Layout* jaise tabs hain.'],
  ['Aur *Home tab* mein milte hain,', '*Font*, *Bold*, aur *Italic* jaise zaroori tools.'],
];
const subCues = () => {
  const cues = [];
  SUBS.forEach((parts, i) => {
    const lens = parts.map((p) => p.replace(/\*/g, '').length);
    const tot = lens.reduce((a, b) => a + b, 0);
    let acc = 0;
    parts.forEach((p, k) => {
      const s = L(i, acc / tot);
      acc += lens[k];
      cues.push({s, e: k === parts.length - 1 ? L(i, 1) + 0.25 : L(i, acc / tot), text: p});
    });
  });
  return cues;
};
const CUES = subCues();

const Subtitle = ({t}) => {
  const c = CUES.find((q) => t >= q.s && t < q.e);
  if (!c) return null;
  const a = ramp(t, c.s, c.s + 0.12) * ramp(t, c.e - 0.12, c.e, 1, 0);
  const segs = c.text.split('*');
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 74, display: 'flex', justifyContent: 'center', opacity: a}}>
      <div style={{background: 'rgba(8,14,30,0.82)', borderRadius: 14, padding: '14px 30px', maxWidth: 1500, fontFamily: UI, fontWeight: 600, fontSize: 40, lineHeight: 1.3, color: '#fff', textAlign: 'center', boxShadow: '0 8px 30px rgba(0,0,0,0.35)', transform: `translateY(${(1 - ramp(t, c.s, c.s + 0.2)) * 10}px)`}}>
        {segs.map((s, i) => (i % 2 ? <span key={i} style={{color: AMBER}}>{s}</span> : <span key={i}>{s}</span>))}
      </div>
    </div>
  );
};

// ---------- logo ----------
const Mono = ({size = 90}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: `linear-gradient(135deg, ${TEAL}, ${BLUE})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI, fontWeight: 900, fontSize: size * 0.46, color: '#fff', letterSpacing: -size * 0.02, boxShadow: `0 ${size * 0.12}px ${size * 0.4}px rgba(25,211,179,0.35)`}}>
    LV
  </div>
);
const Watermark = ({t}) => {
  const a = ramp(t, 0.3, 0.8) * ramp(t, DEMO_END - 0.2, DEMO_END, 1, 0);
  const demo = t >= L(3, 0) - 0.2;
  return (
    <div style={{position: 'absolute', ...(demo ? {bottom: 72, right: 26} : {top: 26, right: 30}), display: 'flex', alignItems: 'center', gap: 10, opacity: 0.85 * a, background: 'rgba(8,14,30,0.55)', padding: '7px 14px 7px 8px', borderRadius: 12}}>
      <Mono size={34} />
      <span style={{fontFamily: UI, fontWeight: 800, fontSize: 20, color: '#fff', letterSpacing: 2}}>LEARN VEXA</span>
    </div>
  );
};

const BrandBg = ({t}) => (
  <AbsoluteFill style={{background: NAVY, overflow: 'hidden'}}>
    <div style={{position: 'absolute', width: 1400, height: 1400, borderRadius: '50%', left: -300 + Math.sin(t * 0.4) * 80, top: -700, background: `radial-gradient(circle, rgba(46,107,255,0.35), transparent 60%)`}} />
    <div style={{position: 'absolute', width: 1200, height: 1200, borderRadius: '50%', right: -400, bottom: -700 + Math.cos(t * 0.35) * 60, background: `radial-gradient(circle, rgba(25,211,179,0.25), transparent 60%)`}} />
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)', backgroundSize: '40px 40px'}} />
  </AbsoluteFill>
);

// ---------- scene 1: hook ----------
const MiniDoc = ({title, accent, kind}) => (
  <div style={{width: 250, height: 330, background: '#fff', borderRadius: 10, boxShadow: '0 25px 60px rgba(0,0,0,0.45)', padding: 22, boxSizing: 'border-box', fontFamily: UI}}>
    <div style={{height: 8, width: 60, background: accent, borderRadius: 4, marginBottom: 12}} />
    {kind === 'resume' && <div style={{display: 'flex', gap: 12, marginBottom: 14}}><div style={{width: 54, height: 54, borderRadius: '50%', background: '#dfe6f3'}} /><div style={{flex: 1}}><div style={{height: 10, background: '#2b3a55', width: '80%', borderRadius: 3, marginBottom: 8}} /><div style={{height: 7, background: '#c9d1e0', width: '60%', borderRadius: 3}} /></div></div>}
    {kind !== 'resume' && <div style={{height: 12, background: '#2b3a55', width: '70%', borderRadius: 3, marginBottom: 16}} />}
    {Array.from({length: kind === 'report' ? 5 : 9}).map((_, i) => <div key={i} style={{height: 7, background: '#d5dbe6', width: `${[95, 88, 92, 70, 96, 85, 90, 60, 80][i]}%`, borderRadius: 3, marginBottom: 9}} />)}
    {kind === 'report' && <div style={{display: 'flex', alignItems: 'flex-end', gap: 8, height: 70, marginTop: 6}}>{[40, 65, 50, 80, 60].map((h, i) => <div key={i} style={{flex: 1, height: h, background: i === 3 ? accent : '#c6d3ee', borderRadius: 3}} />)}</div>}
    <div style={{position: 'absolute', marginTop: 10, fontWeight: 800, fontSize: 19, color: '#fff', background: accent, padding: '6px 14px', borderRadius: 8, transform: 'translate(-6px, 0)'}}>{title}</div>
  </div>
);
const WordIcon = ({size = 200}) => (
  <div style={{position: 'relative', width: size, height: size * 1.2}}>
    <div style={{position: 'absolute', right: 0, top: 0, width: size * 0.78, height: size * 1.2, background: '#fff', borderRadius: size * 0.06, boxShadow: '0 30px 70px rgba(0,0,0,0.5)', padding: size * 0.1, boxSizing: 'border-box', paddingLeft: size * 0.3}}>
      {Array.from({length: 7}).map((_, i) => <div key={i} style={{height: size * 0.04, background: '#c5d3ef', marginBottom: size * 0.07, borderRadius: 4, width: `${[100, 80, 100, 90, 70, 100, 60][i]}%`}} />)}
    </div>
    <div style={{position: 'absolute', left: 0, top: size * 0.3, width: size * 0.56, height: size * 0.56, background: WBLUE, borderRadius: size * 0.08, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: UI, fontWeight: 800, fontSize: size * 0.36}}>W</div>
  </div>
);

const Hook = ({t}) => {
  const q = pop(t, 0.15, 0.6);
  const icon = pop(t, L(0, 0.22), 0.6);
  const cards = [
    {at: L(0, 0.56), title: 'RESUME', accent: BLUE, kind: 'resume', x: -560, r: -8},
    {at: L(0, 0.68), title: 'OFFICE LETTER', accent: TEAL, kind: 'letter', x: 560, r: 8},
    {at: L(0, 0.82), title: 'BUSINESS DOCS', accent: '#FF7A45', kind: 'report', x: 0, r: 0},
  ];
  const lift = ramp(t, L(0, 0.8), L(0, 0.95));
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 84, color: '#fff', opacity: q, transform: `translateY(${(1 - q) * 30}px) scale(${0.9 + 0.1 * q})`, letterSpacing: -1}}>
        Kya aapne kabhi <span style={{color: AMBER}}>socha</span> hai?
      </div>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: 80}}>
        <div style={{transform: `scale(${icon * (1 - 0.45 * lift)}) translateY(${-lift * 260}px)`, opacity: icon}}><WordIcon size={210} /></div>
        <div style={{position: 'absolute', top: 700, fontFamily: UI, fontWeight: 700, fontSize: 34, color: TEAL, opacity: icon * ramp(t, L(0, 0.5), L(0, 0.56), 1, 0), letterSpacing: 3}}>1 SIMPLE WORD DOCUMENT</div>
        {cards.map((c, i) => {
          const p = pop(t, c.at, 0.55);
          return (
            <div key={i} style={{position: 'absolute', transform: `translate(${c.x * p}px, ${60 + (1 - p) * 40}px) rotate(${c.r * p}deg) scale(${0.3 + 0.7 * p})`, opacity: p}}>
              <MiniDoc {...c} />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Word UI ----------
const TABS = [['File', 14, 62], ['Home', 80, 140], ['Insert', 150, 224], ['Design', 234, 312], ['Layout', 322, 400], ['References', 410, 532], ['Mailings', 542, 636], ['Review', 646, 726], ['View', 736, 798], ['Help', 808, 866]];
const tabRect = (name) => { const r = TABS.find((x) => x[0] === name); return {x: r[1], y: 50, w: r[2] - r[1], h: 38}; };
const R = {
  font: {x: 296, y: 100, w: 196, h: 34},
  size: {x: 498, y: 100, w: 56, h: 34},
  bold: {x: 296, y: 142, w: 34, h: 34},
  italic: {x: 334, y: 142, w: 34, h: 34},
  underline: {x: 372, y: 142, w: 34, h: 34},
  fontGroup: {x: 284, y: 92, w: 404, h: 124},
  ribbon: {x: 0, y: 48, w: 1920, h: 170},
  tabs: {x: 0, y: 48, w: 880, h: 42},
};
const PAGE = {x: 552, y: 252, w: 816};
const TEXT = {x: PAGE.x + 96, y: PAGE.y + 72};
const DOC_STR = 'Welcome to LEARN VEXA';

const Glyph = ({w = 22, h = 22, children}) => <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="1.8" strokeLinecap="round">{children}</svg>;
const Btn = ({style, children, active}) => (
  <div style={{position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4, background: active ? '#c5d9f5' : 'transparent', border: active ? '1px solid #8fb2e6' : '1px solid transparent', boxSizing: 'border-box', ...style}}>{children}</div>
);
const Group = ({x, w, label}) => (
  <>
    <div style={{position: 'absolute', left: x, top: 196, width: w, textAlign: 'center', fontSize: 14, color: '#555', fontFamily: UI}}>{label}</div>
    <div style={{position: 'absolute', left: x + w + 6, top: 96, width: 1, height: 116, background: '#d0d0d0'}} />
  </>
);

const WordWindow = ({typed, sel, bold, italic, caretOn}) => (
  <AbsoluteFill style={{background: '#E6E6E6', fontFamily: UI}}>
    {/* title bar */}
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 90, background: WBLUE}} />
    <div style={{position: 'absolute', left: 18, top: 10, display: 'flex', gap: 18, alignItems: 'center'}}>
      <div style={{width: 26, height: 26, background: '#fff', color: WBLUE, borderRadius: 4, fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>W</div>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="8" y="4" width="8" height="6" /></svg>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 010 12h-3" /></svg>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M15 14l5-5-5-5" /><path d="M20 9H10a6 6 0 000 12h3" /></svg>
    </div>
    <div style={{position: 'absolute', top: 12, width: '100%', textAlign: 'center', color: '#fff', fontSize: 16}}>Document1 - Word</div>
    <div style={{position: 'absolute', right: 0, top: 0, display: 'flex', color: '#fff', fontSize: 18}}>{['—', '☐', '✕'].map((c) => <div key={c} style={{width: 58, height: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{c}</div>)}</div>
    {/* tabs */}
    {TABS.map(([n, a, b]) => (
      <div key={n} style={{position: 'absolute', left: a, top: 52, width: b - a, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: n === 'Home' ? WBLUE : '#fff', background: n === 'Home' ? '#F3F3F3' : 'transparent', borderRadius: '4px 4px 0 0', fontWeight: n === 'Home' ? 600 : 400}}>{n}</div>
    ))}
    {/* ribbon */}
    <div style={{position: 'absolute', left: 0, top: 90, width: 1920, height: 128, background: '#F3F3F3', borderBottom: '1px solid #d6d6d6'}} />
    {/* clipboard */}
    <Btn style={{left: 14, top: 98, width: 70, height: 92, flexDirection: 'column', fontSize: 14, color: '#333'}}>
      <svg width="40" height="44" viewBox="0 0 24 26" fill="none" stroke="#555" strokeWidth="1.5"><rect x="3" y="4" width="15" height="19" rx="2" fill="#fff" /><rect x="7" y="2" width="7" height="4" rx="1" fill="#ddd" /><rect x="10" y="10" width="11" height="14" rx="1" fill="#e8f0fc" stroke={WBLUE} /></svg>
      Paste
    </Btn>
    {[['Cut', 100], ['Copy', 132], ['Format Painter', 164]].map(([n, y]) => (
      <div key={n} style={{position: 'absolute', left: 92, top: y, fontSize: 14, color: '#333', display: 'flex', alignItems: 'center', gap: 6}}><div style={{width: 16, height: 16, border: '1.5px solid #666', borderRadius: 3}} />{n}</div>
    ))}
    <Group x={10} w={262} label="Clipboard" />
    {/* font group */}
    <div style={{position: 'absolute', left: R.font.x, top: R.font.y, width: R.font.w, height: R.font.h, background: '#fff', border: '1px solid #c8c8c8', boxSizing: 'border-box', fontSize: 16, display: 'flex', alignItems: 'center', paddingLeft: 8, color: '#222'}}>Calibri (Body)<span style={{marginLeft: 'auto', marginRight: 8, fontSize: 11}}>▼</span></div>
    <div style={{position: 'absolute', left: R.size.x, top: R.size.y, width: R.size.w, height: R.size.h, background: '#fff', border: '1px solid #c8c8c8', boxSizing: 'border-box', fontSize: 16, display: 'flex', alignItems: 'center', paddingLeft: 8, color: '#222'}}>11<span style={{marginLeft: 'auto', marginRight: 6, fontSize: 11}}>▼</span></div>
    <div style={{position: 'absolute', left: 566, top: 104, fontSize: 19, color: '#333', display: 'flex', gap: 14}}><span>A<sup style={{fontSize: 11}}>▲</sup></span><span style={{fontSize: 15}}>A<sup style={{fontSize: 10}}>▼</sup></span><span style={{fontSize: 17}}>Aa</span></div>
    <Btn active={bold} style={{left: R.bold.x, top: R.bold.y, width: 34, height: 34, fontWeight: 900, fontSize: 21, color: '#222', fontFamily: DOCFONT}}>B</Btn>
    <Btn active={italic} style={{left: R.italic.x, top: R.italic.y, width: 34, height: 34, fontStyle: 'italic', fontSize: 21, color: '#222', fontFamily: 'Liberation Serif, serif'}}>I</Btn>
    <Btn style={{left: R.underline.x, top: R.underline.y, width: 34, height: 34, textDecoration: 'underline', fontSize: 20, color: '#222', fontFamily: DOCFONT}}>U</Btn>
    <div style={{position: 'absolute', left: 416, top: 147, fontSize: 17, color: '#333', display: 'flex', gap: 16, alignItems: 'center'}}>
      <span style={{textDecoration: 'line-through'}}>ab</span><span>x<sub style={{fontSize: 11}}>2</sub></span><span>x<sup style={{fontSize: 11}}>2</sup></span>
      <span style={{borderBottom: '4px solid #ffef00', lineHeight: '18px'}}>ab</span>
      <span style={{borderBottom: '4px solid #e3242b', lineHeight: '18px', fontWeight: 600}}>A</span>
    </div>
    <Group x={284} w={404} label="Font" />
    {/* paragraph */}
    <div style={{position: 'absolute', left: 712, top: 102, display: 'flex', gap: 14}}>
      {[0, 1, 2].map((i) => <Glyph key={i}>{i === 0 ? <><circle cx="4" cy="6" r="1.5" fill="#444" /><circle cx="4" cy="12" r="1.5" fill="#444" /><circle cx="4" cy="18" r="1.5" fill="#444" /><path d="M9 6h12M9 12h12M9 18h12" /></> : i === 1 ? <><path d="M3 4v4M3 11h2l-2 3h2M3 17h2v4H3" strokeWidth="1.2" /><path d="M9 6h12M9 12h12M9 18h12" /></> : <><path d="M3 5h18M7 10h14M7 15h14M3 20h18" /></>}</Glyph>)}
    </div>
    <div style={{position: 'absolute', left: 712, top: 150, display: 'flex', gap: 14}}>
      {['M3 5h18M3 10h12M3 15h18M3 20h12', 'M3 5h18M6 10h12M3 15h18M6 20h12', 'M3 5h18M9 10h12M3 15h18M9 20h12', 'M3 5h18M3 10h18M3 15h18M3 20h18'].map((d, i) => <div key={i} style={{background: i === 0 ? '#c5d9f5' : 'transparent', borderRadius: 3, padding: 2}}><Glyph><path d={d} /></Glyph></div>)}
    </div>
    <Group x={700} w={180} label="Paragraph" />
    {/* styles */}
    {[['Normal', '#222', 400], ['No Spacing', '#222', 400], ['Heading 1', '#2F5496', 400], ['Heading 2', '#2F5496', 400], ['Title', '#222', 300]].map(([n, c, fw], i) => (
      <div key={n} style={{position: 'absolute', left: 904 + i * 112, top: 100, width: 104, height: 84, background: '#fff', border: i === 0 ? `1.5px solid ${WBLUE}` : '1px solid #ddd', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
        <span style={{fontFamily: DOCFONT, fontSize: i === 4 ? 22 : 17, color: c, fontWeight: fw}}>AaBbCcDd</span><span style={{fontSize: 12, color: '#444'}}>{n}</span>
      </div>
    ))}
    <Group x={896} w={570} label="Styles" />
    {[['Find', 102], ['Replace', 134], ['Select', 166]].map(([n, y]) => <div key={n} style={{position: 'absolute', left: 1500, top: y, fontSize: 14, color: '#333', display: 'flex', gap: 8, alignItems: 'center'}}><div style={{width: 15, height: 15, borderRadius: '50%', border: '1.5px solid #666'}} />{n}</div>)}
    <Group x={1490} w={110} label="Editing" />
    {/* ruler */}
    <div style={{position: 'absolute', left: PAGE.x, top: 226, width: PAGE.w, height: 18, background: '#fff', borderBottom: '1px solid #ccc'}}>
      <div style={{position: 'absolute', left: 0, width: 96, height: 18, background: '#dcdcdc'}} /><div style={{position: 'absolute', right: 0, width: 96, height: 18, background: '#dcdcdc'}} />
    </div>
    {/* page */}
    <div style={{position: 'absolute', left: PAGE.x, top: PAGE.y, width: PAGE.w, height: 1100, background: '#fff', boxShadow: '0 1px 6px rgba(0,0,0,0.25)'}} />
    <div style={{position: 'absolute', left: TEXT.x, top: TEXT.y, fontFamily: DOCFONT, fontSize: 34, color: '#111', whiteSpace: 'pre', fontWeight: bold ? 700 : 400, fontStyle: italic ? 'italic' : 'normal', lineHeight: '44px'}}>
      <span style={{position: 'relative'}}>
        {sel > 0 && <span style={{position: 'absolute', left: -2, top: 0, height: 44, width: `calc(${sel * 100}% + 4px)`, background: 'rgba(160,190,240,0.6)'}} />}
        <span style={{position: 'relative'}}>{typed}</span>
      </span>
      <span style={{display: 'inline-block', width: 2, height: 36, background: '#111', marginLeft: 1, verticalAlign: -5, opacity: caretOn ? 1 : 0}} />
    </div>
    {/* status bar */}
    <div style={{position: 'absolute', left: 0, top: 1004, width: 1920, height: 28, background: '#F3F3F3', borderTop: '1px solid #d6d6d6', fontSize: 13, color: '#444', display: 'flex', alignItems: 'center', gap: 26, paddingLeft: 18}}>
      <span>Page 1 of 1</span><span>{typed.trim() ? typed.trim().split(/\s+/).length : 0} words</span><span>English (India)</span><span style={{marginLeft: 'auto', marginRight: 24}}>100%</span>
    </div>
  </AbsoluteFill>
);

const Wallpaper = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 120%, #4f8cff 0%, #1d3f9e 35%, #0b1d52 70%, #07122e 100%)'}}>
    <div style={{position: 'absolute', left: 560, top: 220, width: 800, height: 560, borderRadius: '50%', background: 'radial-gradient(circle, rgba(120,170,255,0.45), transparent 65%)', filter: 'blur(10px)'}} />
  </AbsoluteFill>
);
const Taskbar = () => (
  <div style={{position: 'absolute', left: 0, top: 1032, width: 1920, height: 48, background: 'rgba(235,240,248,0.92)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14}}>
    <div style={{width: 36, height: 36, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, padding: 7, boxSizing: 'border-box'}}>{[0, 1, 2, 3].map((i) => <div key={i} style={{background: '#1f6fe0', borderRadius: 1}} />)}</div>
    <div style={{width: 200, height: 32, borderRadius: 16, background: '#fff', border: '1px solid #ccd', fontFamily: UI, fontSize: 14, color: '#666', display: 'flex', alignItems: 'center', paddingLeft: 14}}>Search</div>
    <div style={{width: 30, height: 24, background: '#f2c14e', borderRadius: 3}} />
    <div style={{width: 28, height: 28, background: WBLUE, borderRadius: 5, color: '#fff', fontFamily: UI, fontWeight: 800, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>W</div>
    <div style={{position: 'absolute', right: 20, fontFamily: UI, fontSize: 13, color: '#222', textAlign: 'right', lineHeight: 1.3}}>10:30 AM<br />06-12-2026</div>
  </div>
);
const START_BTN = {x: 802, y: 1056};
const MENU = {x: 660, y: 330, w: 600, h: 690};
const RESULT = {x: 700, y: 468, w: 520, h: 76};
const StartMenu = ({p, query}) => (
  <div style={{position: 'absolute', left: MENU.x, top: MENU.y + (1 - p) * 60, width: MENU.w, height: MENU.h, opacity: p, background: 'rgba(242,245,250,0.97)', borderRadius: 12, boxShadow: '0 20px 60px rgba(0,0,0,0.45)', fontFamily: UI}}>
    <div style={{margin: 28, height: 50, borderRadius: 25, background: '#fff', border: `2px solid ${WBLUE}`, display: 'flex', alignItems: 'center', paddingLeft: 20, fontSize: 20, color: query ? '#111' : '#888'}}>{query || 'Type here to search'}{query && <span style={{width: 2, height: 24, background: '#111', marginLeft: 2}} />}</div>
    {query.length >= 2 && (
      <>
        <div style={{marginLeft: 40, fontSize: 15, color: '#555', fontWeight: 600}}>Best match</div>
        <div style={{position: 'absolute', left: RESULT.x - MENU.x, top: RESULT.y - MENU.y, width: RESULT.w, height: RESULT.h, borderRadius: 8, background: '#dfe8f7', display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 18, boxSizing: 'border-box'}}>
          <div style={{width: 46, height: 46, background: WBLUE, borderRadius: 8, color: '#fff', fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>W</div>
          <div><div style={{fontSize: 21, fontWeight: 600, color: '#111'}}>Word</div><div style={{fontSize: 14, color: '#555'}}>App</div></div>
        </div>
        {['Wordpad', 'Word documents in Documents'].map((n, i) => <div key={n} style={{position: 'absolute', left: 58, top: 230 + i * 56, fontSize: 17, color: '#333'}}>{n}</div>)}
      </>
    )}
  </div>
);
const Splash = ({p}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: p}}>
    <div style={{width: 640, height: 380, background: WBLUE, boxShadow: '0 20px 60px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, fontFamily: UI, color: '#fff', transform: `scale(${0.94 + 0.06 * p})`}}>
      <div style={{width: 96, height: 96, background: '#fff', color: WBLUE, borderRadius: 14, fontWeight: 900, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>W</div>
      <div style={{fontSize: 44, fontWeight: 300}}>Word</div>
      <div style={{fontSize: 16, opacity: 0.8}}>Starting...</div>
    </div>
  </AbsoluteFill>
);
const BLANK = {x: 330, y: 240, w: 190, h: 246};
const StartScreen = () => (
  <AbsoluteFill style={{background: '#fff', fontFamily: UI}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 250, height: 1032, background: WBLUE, color: '#fff'}}>
      <div style={{padding: '26px 24px', fontSize: 26, fontWeight: 600}}>Word</div>
      {['Home', 'New', 'Open'].map((n, i) => <div key={n} style={{padding: '14px 24px', fontSize: 18, background: i === 0 ? 'rgba(255,255,255,0.18)' : 'transparent'}}>{n}</div>)}
      <div style={{position: 'absolute', bottom: 30, left: 24, fontSize: 17, lineHeight: 2.2, opacity: 0.9}}>Account<br />Feedback<br />Options</div>
    </div>
    <div style={{position: 'absolute', left: 330, top: 60, fontSize: 34, color: '#222'}}>Good morning</div>
    <div style={{position: 'absolute', left: 330, top: 130, fontSize: 19, color: '#333', fontWeight: 600}}>New</div>
    {[['Blank document', 'blank'], ['Welcome to Word', 'tour'], ['Resume', 'resume'], ['Letter', 'letter'], ['Report', 'report']].map(([n, k], i) => (
      <div key={n} style={{position: 'absolute', left: BLANK.x + i * 220, top: BLANK.y - 70}}>
        <div style={{width: BLANK.w, height: BLANK.h, background: '#fff', border: '1px solid #ccc', boxShadow: '0 1px 4px rgba(0,0,0,0.12)', padding: 18, boxSizing: 'border-box'}}>
          {k === 'tour' && <div style={{height: '100%', background: `linear-gradient(135deg, ${WBLUE}, #4a8ae8)`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, textAlign: 'center'}}>Take a tour</div>}
          {k !== 'blank' && k !== 'tour' && Array.from({length: 9}).map((_, j) => <div key={j} style={{height: j === 0 ? 10 : 5, background: j === 0 ? '#4a6fa5' : '#d7dbe3', marginBottom: 9, width: `${[70, 95, 88, 92, 60, 96, 85, 90, 55][j]}%`}} />)}
        </div>
        <div style={{fontSize: 15, color: '#222', marginTop: 10, textAlign: 'center', width: BLANK.w}}>{n}</div>
      </div>
    ))}
    <div style={{position: 'absolute', left: 330, top: 520, fontSize: 19, color: '#333', fontWeight: 600}}>Recent</div>
    {['Office Leave Application.docx', 'Monthly Report.docx', 'My Resume.docx'].map((n, i) => (
      <div key={n} style={{position: 'absolute', left: 330, top: 570 + i * 58, width: 1100, height: 48, borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: 16, fontSize: 16, color: '#333'}}>
        <div style={{width: 22, height: 26, background: WBLUE, borderRadius: 3, color: '#fff', fontSize: 13, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>W</div>{n}<span style={{marginLeft: 'auto', color: '#888'}}>Documents</span>
      </div>
    ))}
  </AbsoluteFill>
);

const Cursor = ({x, y, press}) => (
  <svg style={{position: 'absolute', left: x - 3, top: y - 2, transform: `scale(${1 - press * 0.15})`, transformOrigin: '3px 2px', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.4))'}} width="30" height="42" viewBox="0 0 20 28">
    <path d="M2 1 L2 22 L7 17.5 L10.5 25.5 L14 24 L10.6 16 L17.5 16 Z" fill="#fff" stroke="#000" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);
const Ripple = ({t, at, x, y}) => {
  const p = ramp(t, at, at + 0.5, 0, 1, outE);
  if (t < at || t > at + 0.5) return null;
  return <div style={{position: 'absolute', left: x - 34 * p, top: y - 34 * p, width: 68 * p, height: 68 * p, borderRadius: '50%', border: `4px solid ${AMBER}`, background: 'rgba(255,200,69,0.25)', opacity: 1 - p}} />;
};
const HL = ({r, a, color = AMBER, pad = 4}) => a <= 0 ? null : (
  <div style={{position: 'absolute', left: r.x - pad, top: r.y - pad, width: r.w + pad * 2, height: r.h + pad * 2, border: `3px solid ${color}`, borderRadius: 6, opacity: a, boxShadow: `0 0 0 ${3000}px rgba(0,0,0,${0.0})`, transform: `scale(${1.08 - 0.08 * a})`}} />
);

// camera ---------------------------------------------------------------
const cam = (c) => {
  const hw = 960 / c.s, hh = 540 / c.s;
  return {x: Math.min(Math.max(c.x, hw), 1920 - hw), y: Math.min(Math.max(c.y, hh), 1080 - hh), s: c.s};
};
const toOut = (C, px, py) => ({x: (px - C.x) * C.s + 960, y: (py - C.y) * C.s + 540});
const lerpCam = (a, b, p) => ({x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, s: a.s + (b.s - a.s) * p});

const Callout = ({x, y, a, title, keys, dir = 'down'}) => a <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${dir === 'down' ? 0 : -100}%) translateY(${(1 - a) * 14}px)`, opacity: a, display: 'flex', alignItems: 'center', gap: 12, background: NAVY, border: `2px solid ${TEAL}`, borderRadius: 12, padding: '10px 18px', fontFamily: UI, boxShadow: '0 10px 30px rgba(0,0,0,0.4)', whiteSpace: 'nowrap'}}>
    <span style={{color: '#fff', fontWeight: 800, fontSize: 34, letterSpacing: 1}}>{title}</span>
    {keys && keys.map((k, i) => <React.Fragment key={k}>{i > 0 && <span style={{color: '#9fb0d0', fontSize: 22}}>+</span>}<span style={{background: '#fff', color: NAVY, fontWeight: 800, fontSize: 28, borderRadius: 6, padding: '3px 12px', boxShadow: '0 3px 0 #9fb0d0'}}>{k}</span></React.Fragment>)}
  </div>
);

const center = (r) => ({x: r.x + r.w / 2, y: r.y + r.h / 2});

const Demo = ({t}) => {
  // key times
  const a4 = L(3, 0), d4 = LN[3].d, g4 = L(4, 0) - L(3, 1);
  const kStart = a4 + 0.22 * d4;
  const kTypeA = kStart + 0.25, kTypeB = kTypeA + 0.45;
  const kWord = a4 + 0.5 * d4;
  const kSplashA = kWord + 0.12, kSplashB = kSplashA + 0.75;
  const kBlank = Math.max(L(3, 0.86), kSplashB + 0.9);
  const kDoc = kBlank + 0.3;
  const kTypeDocA = kDoc + 0.35, kTypeDocB = Math.min(kTypeDocA + 0.9, L(4, 0) + 0.2);
  // line 5 (ribbon)
  const kZ1 = L(4, 0) - 0.1, kRib = L(4, 0.12), kHome = L(4, 0.45), kIns = L(4, 0.6), kLay = L(4, 0.75);
  // line 6 (font)
  const kZ2 = L(5, 0.05), kSelA = L(5, 0.2), kSelB = L(5, 0.34), kFont = L(5, 0.48), kBold = L(5, 0.66), kItal = L(5, 0.84);
  const kOut = AUDIO_END + 0.05;

  // screen state
  const phase = t < kSplashB ? 'desktop' : t < kDoc ? 'start' : 'doc';
  const menuP = ramp(t, kStart + 0.03, kStart + 0.25) * ramp(t, kWord + 0.05, kWord + 0.2, 1, 0);
  const q = 'word'.slice(0, Math.floor(ramp(t, kTypeA, kTypeB, 0, 4, Easing.linear)));
  const splash = ramp(t, kSplashA, kSplashA + 0.2) * ramp(t, kSplashB - 0.15, kSplashB, 1, 0);
  const typed = DOC_STR.slice(0, Math.round(ramp(t, kTypeDocA, kTypeDocB, 0, DOC_STR.length, Easing.linear)));
  const sel = ramp(t, kSelA, kSelB, 0, 1, Easing.linear) * (t < kItal + 0.6 ? 1 : ramp(t, kItal + 0.6, kItal + 0.7, 1, 0));
  const bold = t >= kBold, italic = t >= kItal;
  const caretOn = phase === 'doc' && sel === 0 && Math.floor(t * 2) % 2 === 0;

  // text geometry for selection drag
  const textEnd = {x: TEXT.x + (bold ? 360 : 330), y: TEXT.y + 24};
  // cursor path
  const P = [
    {t: a4 - 0.3, x: 1100, y: 640},
    {t: kStart, ...START_BTN},
    {t: kWord - 0.35, ...START_BTN},
    {t: kWord, x: RESULT.x + 120, y: RESULT.y + 40},
    {t: kSplashB + 0.1, x: 900, y: 640},
    {t: kBlank, x: BLANK.x + 95, y: BLANK.y + 50},
    {t: kDoc + 0.25, x: BLANK.x + 95, y: BLANK.y + 50},
    {t: kTypeDocA, x: 1180, y: 560},
    {t: kRib, x: 700, y: 140},
    {t: kHome, ...center(tabRect('Home'))},
    {t: kIns, ...center(tabRect('Insert'))},
    {t: kLay, ...center(tabRect('Layout'))},
    {t: kSelA, x: TEXT.x - 4, y: TEXT.y + 24},
    {t: kSelB, ...textEnd},
    {t: kFont, x: R.font.x + 120, y: R.font.y + 18},
    {t: kBold, ...center(R.bold)},
    {t: kItal, ...center(R.italic)},
    {t: kOut + 0.4, x: 1000, y: 520},
  ];
  let cx = P[0].x, cy = P[0].y;
  for (let i = 0; i < P.length - 1; i++) {
    if (t >= P[i].t && t <= P[i + 1].t) { const p = ramp(t, P[i].t, P[i + 1].t); cx = P[i].x + (P[i + 1].x - P[i].x) * p; cy = P[i].y + (P[i + 1].y - P[i].y) * p; }
    if (t > P[P.length - 1].t) { cx = P[P.length - 1].x; cy = P[P.length - 1].y; }
  }
  const clicks = [
    {at: kStart, ...START_BTN}, {at: kWord, x: RESULT.x + 120, y: RESULT.y + 40}, {at: kBlank, x: BLANK.x + 95, y: BLANK.y + 50},
    {at: kDoc + 0.3, x: 1180, y: 560}, {at: kSelA, x: TEXT.x - 4, y: TEXT.y + 24}, {at: kBold, ...center(R.bold)}, {at: kItal, ...center(R.italic)},
  ];
  const press = clicks.reduce((m, c) => Math.max(m, t >= c.at - 0.05 && t <= c.at + 0.12 ? 1 : 0), 0);

  // camera
  const FULL = {x: 960, y: 540, s: 1};
  const C_START = cam({x: 960, y: 760, s: 1.35});
  const C_RIB = cam({x: 600, y: 160, s: 1.6});
  const C_TABS = cam({x: 420, y: 120, s: 2.1});
  const C_FONT = cam({x: 690, y: 226, s: 2.25});
  let C = FULL;
  const segs = [
    [kStart - 0.5, kStart - 0.05, FULL, C_START], [kWord + 0.05, kSplashA + 0.2, C_START, FULL],
    [kZ1, kZ1 + 0.6, FULL, C_RIB], [kHome - 0.45, kHome - 0.05, C_RIB, C_TABS], [kZ2 - 0.1, kZ2 + 0.5, C_TABS, C_FONT], [kOut, kOut + 0.6, C_FONT, FULL],
  ];
  for (const [s, e, A, B] of segs) { if (t >= s) C = t >= e ? B : lerpCam(A, B, ramp(t, s, e)); }

  // highlights (screen space)
  const win = (s, e) => ramp(t, s, s + 0.2) * ramp(t, e, e + 0.2, 1, 0);
  const hls = [
    {r: {x: START_BTN.x - 20, y: 1036, w: 40, h: 40}, a: win(kStart - 0.3, kStart + 0.25)},
    {r: RESULT, a: win(kWord - 0.35, kWord + 0.05)},
    {r: {x: BLANK.x, y: BLANK.y - 70, w: BLANK.w, h: BLANK.h}, a: phase === 'start' ? win(kBlank - 0.45, kDoc) : 0},
    {r: R.ribbon, a: win(kRib, kHome - 0.4), pad: 2},
    {r: tabRect('Home'), a: win(kHome - 0.05, kIns - 0.1)},
    {r: tabRect('Insert'), a: win(kIns - 0.05, kLay - 0.1)},
    {r: tabRect('Layout'), a: win(kLay - 0.05, kZ2 - 0.2)},
    {r: R.font, a: win(kFont - 0.15, kBold - 0.2)},
    {r: R.bold, a: win(kBold - 0.15, kItal - 0.2)},
    {r: R.italic, a: win(kItal - 0.15, kOut - 0.05)},
  ];
  // callouts in output space
  const oc = (r) => toOut(C, r.x + r.w / 2, r.y + r.h);
  const callouts = [
    {at: oc(R.tabs), a: win(kRib, kHome - 0.4), title: 'RIBBON', dy: 70},
    {at: oc(tabRect('Home')), a: win(kHome, kIns - 0.1), title: 'HOME TAB', dy: 24},
    {at: oc(tabRect('Insert')), a: win(kIns, kLay - 0.1), title: 'INSERT TAB', dy: 24},
    {at: oc(tabRect('Layout')), a: win(kLay, kZ2 - 0.2), title: 'LAYOUT TAB', dy: 24},
    {at: oc({...R.fontGroup, w: 200}), a: win(kFont, kBold - 0.2), title: 'FONT NAME', dy: 26},
    {at: oc({...R.fontGroup, w: 200}), a: win(kBold, kItal - 0.2), title: 'BOLD', keys: ['Ctrl', 'B'], dy: 26},
    {at: oc({...R.fontGroup, w: 200}), a: win(kItal, kOut - 0.05), title: 'ITALIC', keys: ['Ctrl', 'I'], dy: 26},
  ];

  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${960 - C.x * C.s}px, ${540 - C.y * C.s}px) scale(${C.s})`, transformOrigin: '0 0'}}>
        {phase === 'doc' ? (
          <WordWindow typed={typed} sel={sel} bold={bold} italic={italic} caretOn={caretOn} />
        ) : (
          <>
            <Wallpaper />
            {phase === 'start' && <AbsoluteFill style={{opacity: ramp(t, kSplashB - 0.1, kSplashB + 0.15)}}><StartScreen /></AbsoluteFill>}
            {phase === 'desktop' && <StartMenu p={menuP} query={q} />}
            {phase === 'desktop' && splash > 0 && <Splash p={splash} />}
          </>
        )}
        {phase === 'doc' && t < kDoc + 0.25 && <AbsoluteFill style={{background: '#fff', opacity: ramp(t, kDoc, kDoc + 0.25, 1, 0)}} />}
        <Taskbar />
        {hls.map((h, i) => <HL key={i} r={h.r} a={h.a} pad={h.pad ?? 4} />)}
        {clicks.map((c, i) => <Ripple key={i} t={t} at={c.at} x={c.x} y={c.y} />)}
        <Cursor x={cx} y={cy} press={press} />
      </AbsoluteFill>
      {callouts.map((c, i) => <Callout key={i} x={c.at.x + (c.dx || 0)} y={c.at.y + c.dy} a={c.a} title={c.title} keys={c.keys} />)}
    </AbsoluteFill>
  );
};

// ---------- scene 2: problem ----------
const Problem = ({t}) => {
  const a0 = L(1, 0), d = LN[1].d;
  const win = pop(t, a0 + 0.1, 0.6);
  const dim = ramp(t, L(1, 0.55), L(1, 0.7));
  const qs = [[150, 140], [320, 120], [470, 165], [760, 120], [1000, 140], [1250, 140], [1540, 150], [610, 170]];
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 70, color: '#fff', opacity: pop(t, a0 + 0.05)}}>
        Word <span style={{color: TEAL}}>use</span> toh karte hain...
      </div>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 70, color: AMBER, opacity: ramp(t, L(1, 0.6), L(1, 0.72)), transform: `scale(${0.9 + 0.1 * pop(t, L(1, 0.6))})`}}>
        par features pata hi nahi!
      </div>
      <div style={{position: 'absolute', left: 160, top: 360, width: 1600, height: 560, borderRadius: 16, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', opacity: win, transform: `translateY(${(1 - win) * 60}px)`}}>
        <div style={{position: 'absolute', width: 1920, height: 1080, transform: 'scale(0.8333)', transformOrigin: '0 0', filter: `grayscale(${dim * 0.9}) brightness(${1 - dim * 0.25})`}}>
          <WordWindow typed="" sel={0} bold={false} italic={false} caretOn={false} />
        </div>
        {qs.map(([x, y], i) => {
          const p = pop(t, L(1, 0.62) + i * 0.09, 0.4);
          return <div key={i} style={{position: 'absolute', left: x * 0.8333 - 22, top: y * 0.8333 - 22, width: 44, height: 44, borderRadius: '50%', background: '#FF4D4F', color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, boxShadow: '0 4px 14px rgba(0,0,0,0.4)'}}>?</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- scene 3: brand ----------
const Brand = ({t}) => {
  const a0 = L(2, 0);
  const zero = pop(t, a0 + 0.1, 0.5) * ramp(t, L(2, 0.5), L(2, 0.58), 1, 0);
  const lg = pop(t, L(2, 0.55), 0.6);
  const word = ramp(t, L(2, 0.62), L(2, 0.8), 0, 1, outE);
  const tag = ramp(t, L(2, 0.8), L(2, 0.95));
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: zero}}>
        <div style={{fontFamily: UI, fontWeight: 900, fontSize: 130, color: '#fff', transform: `scale(${0.8 + 0.2 * zero})`}}>
          <span style={{color: AMBER}}>ZERO</span> <span style={{color: '#5b6b8c'}}>→</span> <span style={{color: TEAL}}>PRO</span>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: -40}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <div style={{transform: `scale(${lg}) rotate(${(1 - lg) * -20}deg)`}}><Mono size={170} /></div>
          <div style={{overflow: 'hidden'}}>
            <div style={{fontFamily: UI, fontWeight: 900, fontSize: 132, color: '#fff', letterSpacing: 6, transform: `translateX(${(1 - word) * -120}%)`, lineHeight: 1}}>LEARN VEXA</div>
          </div>
        </div>
        <div style={{marginTop: 34, fontFamily: UI, fontWeight: 600, fontSize: 38, color: '#c9d6f2', letterSpacing: 2, opacity: tag}}>
          Learn Smarter. <span style={{color: TEAL}}>Work Better.</span> <span style={{color: AMBER}}>Grow Faster.</span>
        </div>
        <div style={{marginTop: 30, fontFamily: UI, fontWeight: 700, fontSize: 24, color: NAVY, background: '#fff', padding: '8px 20px', borderRadius: 30, letterSpacing: 2, opacity: tag}}>MS WORD COMPLETE COURSE • VIDEO 01</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- end card ----------
const EndCard = ({t}) => {
  const a = DEMO_END;
  const p = pop(t, a + 0.1, 0.6);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: ramp(t, a, a + 0.3)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, transform: `scale(${0.85 + 0.15 * p})`}}><Mono size={110} /><span style={{fontFamily: UI, fontWeight: 900, fontSize: 90, color: '#fff', letterSpacing: 4}}>LEARN VEXA</span></div>
        <div style={{marginTop: 26, fontFamily: UI, fontSize: 32, color: '#c9d6f2', fontWeight: 600}}>Learn Smarter. Work Better. Grow Faster.</div>
        <div style={{marginTop: 50, fontFamily: UI, fontSize: 30, color: '#fff', opacity: ramp(t, a + 0.5, a + 0.8)}}>Full Video: <b style={{color: AMBER}}>MS Word Complete Basics for Beginners</b></div>
        <div style={{marginTop: 26, fontFamily: UI, fontWeight: 800, fontSize: 26, color: '#fff', background: '#E62117', padding: '12px 34px', borderRadius: 8, letterSpacing: 2, opacity: ramp(t, a + 0.8, a + 1.1), transform: `scale(${0.9 + 0.1 * pop(t, a + 0.8)})`}}>SUBSCRIBE</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- main ----------
const XF = 0.25;
const Scene = ({t, s, e, children, first, last}) => {
  if (t < s - XF || t > e + XF) return null;
  const a = (first ? 1 : ramp(t, s - XF, s)) * (last ? 1 : ramp(t, e, e + XF, 1, 0));
  return <AbsoluteFill style={{opacity: a}}>{children}</AbsoluteFill>;
};
export const Main = () => {
  const t = useCurrentFrame() / FPS;
  const b1 = L(1, 0) - 0.15, b2 = L(2, 0) - 0.15, b3 = L(3, 0) - 0.2;
  return (
    <AbsoluteFill style={{background: NAVY}}>
      <Scene t={t} s={0} e={b1} first><Hook t={t} /></Scene>
      <Scene t={t} s={b1} e={b2}><Problem t={t} /></Scene>
      <Scene t={t} s={b2} e={b3}><Brand t={t} /></Scene>
      <Scene t={t} s={b3} e={DEMO_END}><Demo t={t} /></Scene>
      <Scene t={t} s={DEMO_END} e={TOTAL + 1} last><EndCard t={t} /></Scene>
      {t < DEMO_END && <Watermark t={t} />}
      <Subtitle t={t} />
      {/* progress bar */}
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(t / TOTAL) * 100}%`, background: `linear-gradient(90deg, ${TEAL}, ${BLUE})`}} />
    </AbsoluteFill>
  );
};
