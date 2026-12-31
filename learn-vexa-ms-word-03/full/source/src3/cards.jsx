import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {NAVY, TEAL, BLUE, AMBER, WBLUE, UI, Icon, TitleBar, Ribbon, StatusBar} from './ui';
import {PhotoArt} from './doc';

export const ease = Easing.bezier(0.65, 0, 0.35, 1);
export const outE = Easing.bezier(0.16, 1, 0.3, 1);
export const ramp = (t, a, b, from = 0, to = 1, e = ease) => interpolate(t, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const pop = (t, at, dur = 0.45) => ramp(t, at, at + dur, 0, 1, Easing.bezier(0.34, 1.56, 0.64, 1));

export const Mono = ({size = 90}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: `linear-gradient(135deg, ${TEAL}, ${BLUE})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI, fontWeight: 900, fontSize: size * 0.46, color: '#fff', letterSpacing: -size * 0.02, boxShadow: `0 ${size * 0.12}px ${size * 0.4}px rgba(25,211,179,0.35)`, flexShrink: 0}}>LV</div>
);
export const BrandBg = ({t}) => (
  <AbsoluteFill style={{background: NAVY, overflow: 'hidden'}}>
    <div style={{position: 'absolute', width: 1400, height: 1400, borderRadius: '50%', left: -300 + Math.sin(t * 0.4) * 80, top: -700, background: 'radial-gradient(circle, rgba(46,107,255,0.35), transparent 60%)'}} />
    <div style={{position: 'absolute', width: 1200, height: 1200, borderRadius: '50%', right: -400, bottom: -700 + Math.cos(t * 0.35) * 60, background: 'radial-gradient(circle, rgba(25,211,179,0.25), transparent 60%)'}} />
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)', backgroundSize: '40px 40px'}} />
  </AbsoluteFill>
);
const MiniDoc = ({title, accent, kind}) => (
  <div style={{width: 250, height: 330, background: '#fff', borderRadius: 10, boxShadow: '0 25px 60px rgba(0,0,0,0.45)', padding: 22, boxSizing: 'border-box', fontFamily: UI, position: 'relative'}}>
    <div style={{height: 8, width: 60, background: accent, borderRadius: 4, marginBottom: 12}} />
    {kind === 'resume' && <div style={{display: 'flex', gap: 12, marginBottom: 14}}><div style={{width: 54, height: 54, borderRadius: '50%', background: '#dfe6f3'}} /><div style={{flex: 1}}><div style={{height: 10, background: '#2b3a55', width: '80%', borderRadius: 3, marginBottom: 8}} /><div style={{height: 7, background: '#c9d1e0', width: '60%', borderRadius: 3}} /></div></div>}
    {kind !== 'resume' && <div style={{height: 12, background: '#2b3a55', width: '70%', borderRadius: 3, marginBottom: 16}} />}
    {Array.from({length: kind === 'report' ? 5 : 9}).map((_, i) => <div key={i} style={{height: 7, background: '#d5dbe6', width: `${[95, 88, 92, 70, 96, 85, 90, 60, 80][i]}%`, borderRadius: 3, marginBottom: 9}} />)}
    {kind === 'report' && <div style={{display: 'flex', alignItems: 'flex-end', gap: 8, height: 70, marginTop: 6}}>{[40, 65, 50, 80, 60].map((h, i) => <div key={i} style={{flex: 1, height: h, background: i === 3 ? accent : '#c6d3ee', borderRadius: 3}} />)}</div>}
    {title && <div style={{position: 'absolute', bottom: -16, left: 16, fontWeight: 800, fontSize: 19, color: '#fff', background: accent, padding: '6px 14px', borderRadius: 8}}>{title}</div>}
  </div>
);
export const WordIcon = ({size = 200}) => (
  <div style={{position: 'relative', width: size, height: size * 1.2}}>
    <div style={{position: 'absolute', right: 0, top: 0, width: size * 0.78, height: size * 1.2, background: '#fff', borderRadius: size * 0.06, boxShadow: '0 30px 70px rgba(0,0,0,0.5)', padding: size * 0.1, boxSizing: 'border-box', paddingLeft: size * 0.3}}>
      {Array.from({length: 7}).map((_, i) => <div key={i} style={{height: size * 0.04, background: '#c5d3ef', marginBottom: size * 0.07, borderRadius: 4, width: `${[100, 80, 100, 90, 70, 100, 60][i]}%`}} />)}
    </div>
    <div style={{position: 'absolute', left: 0, top: size * 0.3, width: size * 0.56, height: size * 0.56, background: WBLUE, borderRadius: size * 0.08, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: UI, fontWeight: 800, fontSize: size * 0.36}}>W</div>
  </div>
);
const Title = ({t, at, children, top = 110, size = 70}) => {
  const p = pop(t, at, 0.55);
  return <div style={{position: 'absolute', top, width: '100%', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: size, color: '#fff', opacity: Math.min(1, p), transform: `translateY(${(1 - p) * 24}px)`, letterSpacing: -0.5}}>{children}</div>;
};
const Tag = ({children, color = TEAL}) => <span style={{color}}>{children}</span>;


// ------------------------------------------------------------------ EP02: resume mock-up used on cards
const RSEC = [['obj', 'CAREER OBJECTIVE', 2], ['edu', 'EDUCATION', 'table'], ['skills', 'SKILLS', 3], ['train', 'TRAINING & EXPERIENCE', 2], ['personal', 'PERSONAL DETAILS', 'pairs'], ['decl', 'DECLARATION', 2]];
export const ResumeMock = ({w = 520, hl = [], accent = '#2F5496', messy = false}) => {
  const k = w / 520;
  const glow = (id) => hl.includes(id);
  const box = (id, children, extra = {}) => <div style={{position: 'relative', padding: `${6 * k}px ${8 * k}px`, margin: `0 ${-8 * k}px`, borderRadius: 8 * k, background: glow(id) ? 'rgba(255,200,69,0.28)' : 'transparent', outline: glow(id) ? `${3 * k}px solid ${AMBER}` : 'none', ...extra}}>{children}</div>;
  const line = (wd, h = 5, c = '#cfd6e2') => <div style={{height: h * k, width: `${wd}%`, background: c, borderRadius: 3, marginBottom: 7 * k}} />;
  if (messy) return (
    <div style={{width: w, height: w * 1.35, background: '#fffdf4', borderRadius: 8 * k, padding: 30 * k, boxSizing: 'border-box', boxShadow: '0 25px 60px rgba(0,0,0,0.45)', fontFamily: 'Liberation Serif', overflow: 'hidden'}}>
      <div style={{fontSize: 30 * k, color: '#d6336c', fontStyle: 'italic', transform: 'rotate(-2deg)'}}>biodata</div>
      <div style={{fontSize: 16 * k, color: '#7a5', marginTop: 8 * k}}>name - rahul.. kumar</div>
      {[88, 40, 95, 60, 30, 75, 92, 50, 66, 85, 35, 70].map((x, i) => <div key={i} style={{height: (i % 3 ? 5 : 9) * k, width: `${x}%`, marginLeft: `${(i * 37) % 20}%`, background: ['#f2a', '#7a5', '#38f', '#fa3', '#999'][i % 5], opacity: 0.6, marginTop: 12 * k, borderRadius: 2}} />)}
    </div>
  );
  return (
    <div style={{width: w, height: w * 1.35, background: '#fff', borderRadius: 8 * k, padding: `${26 * k}px ${30 * k}px`, boxSizing: 'border-box', boxShadow: '0 25px 60px rgba(0,0,0,0.45)', fontFamily: UI, position: 'relative', overflow: 'hidden'}}>
      {box('head', <div style={{display: 'flex', gap: 14 * k, alignItems: 'flex-start'}}>
        <div style={{flex: 1}}>
          <div style={{fontWeight: 900, fontSize: 30 * k, color: accent, letterSpacing: 1 * k}}>PRIYA SHARMA</div>
          <div style={{fontSize: 13 * k, color: '#444', marginTop: 2 * k, fontWeight: 600}}>B.Com Graduate | Accounts Assistant</div>
          <div style={{marginTop: 8 * k}}>{line(55, 4)}{line(65, 4)}{line(50, 4)}</div>
        </div>
        <div style={{width: 74 * k, height: 92 * k, borderRadius: 4 * k, overflow: 'hidden', outline: glow('photo') ? `${3 * k}px solid ${AMBER}` : `${1.5 * k}px solid ${accent}`, background: glow('photo') ? '#fff3cf' : 'transparent'}}><PhotoArt w={74 * k} h={92 * k} /></div>
      </div>)}
      <div style={{height: 2.5 * k, background: '#222', margin: `${4 * k}px 0 ${8 * k}px`}} />
      {RSEC.map(([id, title, kind]) => (
        <React.Fragment key={id}>{box(id, <>
          <div style={{fontWeight: 800, fontSize: 13 * k, color: accent, borderBottom: `${1.5 * k}px solid ${accent}`, paddingBottom: 2 * k, marginBottom: 6 * k, letterSpacing: 0.5 * k}}>{title}</div>
          {kind === 'table' ? <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2 * k, marginBottom: 4 * k}}>{Array.from({length: 12}).map((_, i) => <div key={i} style={{height: 10 * k, background: i < 4 ? '#4472C4' : i % 8 < 4 ? '#D9E2F3' : '#eef2f8'}} />)}</div>
            : kind === 'pairs' ? [0, 1].map((r) => <div key={r} style={{display: 'flex', gap: 10 * k}}><div style={{width: '28%'}}>{line(90, 4, '#9aa6b8')}</div><div style={{flex: 1}}>{line(60, 4)}</div></div>)
            : Array.from({length: kind}).map((_, i) => <div key={i} style={{display: 'flex', gap: 6 * k, alignItems: 'center'}}>{id === 'skills' && <span style={{fontSize: 9 * k, color: '#333', marginTop: -6 * k}}>➢</span>}<div style={{flex: 1}}>{line([96, 88, 70][i])}</div></div>)}
        </>)}</React.Fragment>
      ))}
    </div>
  );
};

// ------------------------------------------------------------------ EP03: letter mock-up used on cards
export const LetterMock = ({w = 520, hl = [], accent = '#111827'}) => {
  const k = w / 520;
  const glow = (id) => hl.includes(id);
  const box = (id, children) => <div style={{padding: `${5 * k}px ${8 * k}px`, margin: `0 ${-8 * k}px ${4 * k}px`, borderRadius: 8 * k, background: glow(id) ? 'rgba(255,200,69,0.28)' : 'transparent', outline: glow(id) ? `${3 * k}px solid ${AMBER}` : 'none'}}>{children}</div>;
  const line = (wd, h = 5, c = '#cfd6e2', mb = 7) => <div style={{height: h * k, width: `${wd}%`, background: c, borderRadius: 3, marginBottom: mb * k}} />;
  const tx = (sz, wt = 600, c = '#333') => ({fontSize: sz * k, color: c, fontWeight: wt});
  return (
    <div style={{width: w, height: w * 1.35, background: '#fff', borderRadius: 8 * k, padding: `${26 * k}px ${34 * k}px`, boxSizing: 'border-box', boxShadow: '0 25px 60px rgba(0,0,0,0.45)', fontFamily: UI, position: 'relative', overflow: 'hidden'}}>
      {box('head', <><div style={{fontWeight: 900, fontSize: 25 * k, color: accent, letterSpacing: 1 * k}}>PRIYA SHARMA</div><div style={{marginTop: 7 * k}}>{line(58, 4.5)}{line(76, 4.5, undefined, 5)}</div><div style={{height: 2.5 * k, background: '#222', marginTop: 4 * k}} /></>)}
      {box('date', <div style={tx(13)}>5 January 2027</div>)}
      {box('addr', <><div style={{...tx(13), marginBottom: 6 * k}}>To,</div>{line(34, 5, '#9aa6b8', 6)}{line(50, 5, '#9aa6b8', 6)}{line(42, 5, '#9aa6b8', 0)}</>)}
      {box('subject', <div style={{...tx(13.5, 800, '#111'), textDecoration: 'underline'}}>Subject: Application for the post of Accounts Assistant</div>)}
      {box('greet', <div style={tx(13)}>Dear Sir/Madam,</div>)}
      {box('body', <>{[[98, 96, 60], [97, 99, 94, 45], [96, 70]].map((p, i) => <div key={i} style={{marginBottom: (i < 2 ? 9 : 0) * k}}>{p.map((x, j) => <React.Fragment key={j}>{line(x, 5, '#cfd6e2', 7)}</React.Fragment>)}</div>)}</>)}
      {box('close', <><div style={tx(13)}>Yours faithfully,</div><div style={{height: 26 * k}} /><div style={tx(13, 800, '#111')}>Priya Sharma</div></>)}
    </div>
  );
};
const Badge = ({children, bg = AMBER, size = 40, style = {}}) => <span style={{fontFamily: UI, fontWeight: 900, fontSize: size, color: NAVY, background: bg, padding: `${size * 0.25}px ${size * 0.75}px`, borderRadius: size * 0.36, whiteSpace: 'nowrap', display: 'inline-block', ...style}}>{children}</span>;

// ------------------------------------------------------------------ hook
const Hook = ({t, B}) => {
  const b = B('h1');
  const q = pop(t, 0.15, 0.6);
  const res = pop(t, 0.35, 0.7);
  const tick = pop(t, b.at(0.14), 0.5);
  const let_ = pop(t, b.at(0.66), 0.7);
  const tag = pop(t, b.at(0.74), 0.5);
  const plus = pop(t, b.at(0.6), 0.45);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <div style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 68, color: '#fff', opacity: Math.min(1, q), transform: `translateY(${(1 - q) * 30}px)`, lineHeight: 1.2}}>Resume ke saath <Tag color={AMBER}>aur kya</Tag> bheja jaata hai?</div>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 70}}>
        <div style={{position: 'relative', transform: `scale(${0.6 + 0.4 * res}) rotate(${-3 * res}deg)`, opacity: Math.min(1, res)}}>
          <ResumeMock w={420} />
          <div style={{position: 'absolute', left: -40, bottom: 36, transform: `rotate(-6deg) scale(${tick})`}}><Badge bg="#21d07a" size={38}>RESUME ✓</Badge></div>
        </div>
        <div style={{fontFamily: UI, fontWeight: 900, fontSize: 150, color: AMBER, transform: `scale(${plus})`, lineHeight: 1}}>+</div>
        <div style={{position: 'relative', transform: `translateX(${(1 - let_) * 300}px) scale(${0.6 + 0.4 * let_}) rotate(${3 * let_}deg)`, opacity: Math.min(1, let_)}}>
          <LetterMock w={420} />
          <div style={{position: 'absolute', right: -50, bottom: 36, transform: `rotate(5deg) scale(${tag})`}}><Badge size={38}>COVER LETTER</Badge></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
const Why = ({t, B}) => {
  const b = B('h2');
  const doc = pop(t, b.s + 0.05, 0.6);
  const chips = [['🎯', 'Kaun si post?', b.at(0.3)], ['🛠', 'Kya skills hain?', b.at(0.52)], ['⭐', 'Aap hi kyon?', b.at(0.74)]];
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={b.s} top={90} size={64}>Cover Letter batata hai: aap <Tag color={AMBER}>sahi kyon hain</Tag></Title>
      <div style={{position: 'absolute', left: 250, top: 240, transform: `scale(${0.6 + 0.4 * doc}) rotate(${(1 - doc) * -8}deg)`, opacity: Math.min(1, doc)}}><LetterMock w={470} /></div>
      <div style={{position: 'absolute', left: 900, top: 300, width: 800}}>
        {chips.map(([ic, n, at]) => { const p = pop(t, at, 0.45); return (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 28, height: 130, marginBottom: 30, padding: '0 36px', borderRadius: 20, background: 'rgba(255,255,255,0.08)', border: `2px solid ${TEAL}`, opacity: Math.min(1, p), transform: `translateX(${(1 - p) * 60}px)`}}>
            <div style={{fontSize: 60}}>{ic}</div><div style={{fontFamily: UI, fontWeight: 800, fontSize: 46, color: '#fff'}}>{n}</div>
          </div>); })}
      </div>
    </AbsoluteFill>
  );
};
const Brand = ({t, B}) => {
  const b = B('h3');
  const zero = pop(t, b.s + 0.1, 0.5) * ramp(t, b.at(0.7), b.at(0.76), 1, 0);
  const lg = pop(t, b.at(0.78), 0.55);
  const word = ramp(t, b.at(0.82), b.at(0.93), 0, 1, outE);
  const tag = ramp(t, b.at(0.92), b.e);
  const l2 = pop(t, b.at(0.5), 0.5);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, zero)}}>
        <div style={{fontFamily: UI, fontWeight: 900, fontSize: 110, color: '#fff', transform: `scale(${0.8 + 0.2 * zero})`, textAlign: 'center', lineHeight: 1.25}}><Tag color={AMBER}>COVER LETTER</Tag><div style={{opacity: Math.min(1, l2), transform: `translateY(${(1 - l2) * 30}px)`}}><span style={{color: '#5b6b8c'}}>+</span> <Tag>JOB APPLICATION</Tag></div></div>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: -40}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <div style={{transform: `scale(${lg}) rotate(${(1 - lg) * -20}deg)`}}><Mono size={170} /></div>
          <div style={{overflow: 'hidden'}}><div style={{fontFamily: UI, fontWeight: 900, fontSize: 132, color: '#fff', letterSpacing: 6, transform: `translateX(${(1 - word) * -120}%)`, lineHeight: 1}}>LEARN VEXA</div></div>
        </div>
        <div style={{marginTop: 34, fontFamily: UI, fontWeight: 600, fontSize: 38, color: '#c9d6f2', letterSpacing: 2, opacity: tag}}>Learn Smarter. <Tag>Work Better.</Tag> <Tag color={AMBER}>Grow Faster.</Tag></div>
        <div style={{marginTop: 30, fontFamily: UI, fontWeight: 700, fontSize: 24, color: NAVY, background: '#fff', padding: '8px 20px', borderRadius: 30, letterSpacing: 2, opacity: tag}}>MS WORD COMPLETE COURSE • VIDEO 03</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ agenda
const AGENDA = [['alignL', 'Letter Format', 0.05], ['dateTime', 'Date & Time', 0.2], ['lineSpacing', 'Line Spacing', 0.34], ['replace', 'Find & Replace', 0.48], ['pdf', 'PDF', 0.62]];
const Agenda = ({t, B}) => {
  const b = B('h4');
  const go = pop(t, b.at(0.86), 0.5);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={b.s} size={64}>Is video mein <Tag>kya seekhenge?</Tag></Title>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 26, flexWrap: 'wrap', padding: '0 150px'}}>
        {AGENDA.map(([ic, n, f]) => {
          const p = pop(t, b.at(f), 0.45);
          return (
            <div key={n} style={{width: 330, height: 160, borderRadius: 18, background: 'rgba(255,255,255,0.07)', border: '2px solid rgba(255,255,255,0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: Math.min(1, p), transform: `scale(${0.7 + 0.3 * p})`}}>
              <div style={{width: 64, height: 64, borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon n={ic} s={40} /></div>
              <div style={{fontFamily: UI, fontWeight: 800, fontSize: 30, color: '#fff'}}>{n}</div>
            </div>
          );
        })}
        {(() => { const p = pop(t, b.at(0.7), 0.5); return (
          <div style={{width: 1042, height: 160, borderRadius: 18, background: `linear-gradient(135deg, ${TEAL}, ${BLUE})`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', boxSizing: 'border-box', opacity: Math.min(1, p), transform: `scale(${0.7 + 0.3 * p})`, boxShadow: '0 20px 50px rgba(0,0,0,0.35)'}}>
            <div style={{transform: 'scale(0.24)', transformOrigin: 'left center', width: 96, height: 130, display: 'flex', alignItems: 'center'}}><LetterMock w={400} /></div>
            <div><div style={{fontFamily: UI, fontWeight: 900, fontSize: 36, color: '#fff'}}>FINAL OUTPUT</div><div style={{fontFamily: UI, fontWeight: 600, fontSize: 26, color: '#eafffb'}}>1-Page Cover Letter + Job Application → PDF</div></div>
          </div>); })()}
      </div>
      <div style={{position: 'absolute', bottom: 170, width: '100%', textAlign: 'center', opacity: Math.min(1, go), transform: `scale(${0.8 + 0.2 * go})`}}>
        <span style={{fontFamily: UI, fontWeight: 900, fontSize: 46, color: NAVY, background: AMBER, padding: '12px 40px', borderRadius: 40}}>CHALIYE SHURU KARTE HAIN! 🚀</span>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ what is a cover letter
const What = ({t, B}) => {
  const w1 = B('w1'), w2 = B('w2'), w3 = B('w3');
  const doc = pop(t, w1.s + 0.2, 0.6);
  const def = pop(t, w2.s, 0.5), withR = pop(t, w2.at(0.6), 0.5);
  const r1 = pop(t, w3.s + 0.1, 0.5), r2 = pop(t, w3.at(0.36), 0.5);
  const row = (p, label, color, text) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 26, opacity: Math.min(1, p), transform: `translateX(${(1 - p) * 40}px)`}}>
      <div style={{flex: '0 0 300px', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 32, color: NAVY, background: color, padding: '12px 0', borderRadius: 14}}>{label}</div>
      <div style={{fontFamily: UI, fontWeight: 700, fontSize: 34, color: '#fff'}}>{text}</div>
    </div>);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={w1.s} size={66}>Cover Letter <Tag>kya hota hai?</Tag></Title>
      <div style={{position: 'absolute', left: 190, top: 240, transform: `scale(${0.6 + 0.4 * doc}) rotate(${(1 - doc) * -10}deg)`, opacity: Math.min(1, doc), transformOrigin: 'center'}}><LetterMock w={470} /></div>
      <div style={{position: 'absolute', left: 800, top: 270, width: 1000}}>
        <div style={{opacity: def, transform: `translateX(${(1 - def) * 40}px)`, fontFamily: UI, fontSize: 46, fontWeight: 800, color: '#fff', lineHeight: 1.3}}><Tag color={AMBER}>1 page</Tag> ka chhota sa letter</div>
        <div style={{opacity: Math.min(1, withR), fontFamily: UI, fontSize: 34, color: '#c9d6f2', fontWeight: 600, marginTop: 10}}>jo <b style={{color: '#fff'}}>Resume ke saath</b> bheja jaata hai</div>
        <div style={{height: 3, background: 'rgba(255,255,255,0.15)', margin: '44px 0 18px', opacity: Math.min(1, r1)}} />
        {row(r1, 'RESUME', '#fff', 'Aapki poori jaankari')}
        {row(r2, 'COVER LETTER', AMBER, 'Kis post ke liye + Kyon')}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ letter format
const STRUCT = [['st2', 0.1, 'head', 'Name & Contact'], ['st2', 0.6, 'date', 'Date'], ['st2', 0.78, 'addr', 'Company Address'], ['st3', 0.15, 'subject', 'Subject Line'], ['st3', 0.48, 'greet', 'Greeting'], ['st4', 0.06, 'body', '3 Short Paragraphs'], ['st4', 0.55, 'close', 'Closing + Name']];
const Structure = ({t, B}) => {
  const s1 = B('st1');
  const doc = pop(t, s1.s + 0.1, 0.6);
  const shown = STRUCT.map(([id, f, key, n]) => ({at: B(id).at(f), key, n}));
  const cur = [...shown].reverse().find((x) => t >= x.at);
  const fin = t > B('st4').e + 0.2;
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={s1.s} top={70} size={62}>Professional letter ka <Tag>format</Tag></Title>
      <div style={{position: 'absolute', left: 240, top: 190, transform: `scale(${0.6 + 0.4 * doc})`, opacity: Math.min(1, doc)}}><LetterMock w={560} hl={fin ? [] : cur ? [cur.key] : []} /></div>
      <div style={{position: 'absolute', left: 1000, top: 230, width: 760}}>
        {shown.map((x, i) => { const p = pop(t, x.at, 0.4); const act = !fin && cur && cur.key === x.key; return (
          <div key={x.key} style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 22, opacity: Math.min(1, p), transform: `translateX(${(1 - p) * 40}px) scale(${act ? 1.05 : 1})`, transformOrigin: 'left center'}}>
            <div style={{width: 58, height: 58, borderRadius: 14, background: act ? AMBER : TEAL, color: NAVY, fontFamily: UI, fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{fontFamily: UI, fontWeight: 800, fontSize: 40, color: act ? AMBER : '#fff'}}>{x.n}</div>
          </div>); })}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ tips
const TIPS = [['tp2', '1', 'Hamesha 1 page', 'Chhota aur saaf'], ['tp3', '2', 'Company ka naam + Post', 'Har company ke liye dhyan se badlein'], ['tp4', '3', 'Email mein PDF attach karein', 'Resume + Cover Letter, dono']];
const Tips = ({t, B}) => {
  const b = B('tp1');
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={b.s} top={80} size={64}>Cover Letter ke <Tag color={AMBER}>zaroori tips</Tag></Title>
      <div style={{position: 'absolute', top: 240, left: 330, right: 330, display: 'grid', gridTemplateColumns: '1fr', gap: 30}}>
        {TIPS.map(([id, n, h, sub]) => { const bt = B(id); const p = pop(t, bt.s + 0.05, 0.5); const act = t >= bt.s && t < bt.e + 0.3; return (
          <div key={id} style={{height: 190, borderRadius: 22, background: act ? 'rgba(25,211,179,0.16)' : 'rgba(255,255,255,0.07)', border: `3px solid ${act ? TEAL : 'rgba(255,255,255,0.15)'}`, padding: '0 44px', boxSizing: 'border-box', opacity: Math.min(1, p), transform: `scale(${(0.7 + 0.3 * p) * (act ? 1.03 : 1)})`, display: 'flex', gap: 36, alignItems: 'center'}}>
            <div style={{flex: '0 0 110px', height: 110, borderRadius: 26, background: act ? AMBER : TEAL, color: NAVY, fontFamily: UI, fontWeight: 900, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
            <div><div style={{fontFamily: UI, fontWeight: 900, fontSize: 46, color: '#fff', lineHeight: 1.15}}>{h}</div><div style={{fontFamily: UI, fontWeight: 600, fontSize: 31, color: '#c9d6f2', marginTop: 12}}>{sub}</div></div>
          </div>); })}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ recap / next / outro
const RECAP = [['Letter Format', 0.02], ['Date & Time', 0.17], ['Shift + Enter', 0.33], ['Line Spacing 1.15', 0.46], ['Spell Check (F7)', 0.6], ['Find & Replace', 0.71], ['Numbering', 0.9], ['Save as PDF', 0.92], ['Job Application', 0.96]];
const Recap = ({t, B}) => {
  const r1 = B('rc1'), r2 = B('rc2'), r3 = B('rc3');
  const hw = pop(t, r3.s + 0.1, 0.6);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={r1.s} size={64}>Aaj humne <Tag>kya seekha?</Tag></Title>
      <div style={{position: 'absolute', top: 260, left: 200, right: 200, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '34px 40px'}}>
        {RECAP.map(([n, f]) => { const p = pop(t, r2.at(f), 0.4); return (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: Math.min(1, p), transform: `translateX(${(1 - p) * -30}px)`}}>
            <div style={{flex: '0 0 46px', height: 46, borderRadius: 12, background: TEAL, color: NAVY, fontSize: 30, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI, transform: `scale(${p})`}}>✓</div>
            <div style={{fontFamily: UI, fontWeight: 800, fontSize: 36, color: '#fff'}}>{n}</div>
          </div>); })}
      </div>
      {hw > 0 && <div style={{position: 'absolute', bottom: 200, width: '100%', textAlign: 'center', opacity: Math.min(1, hw), transform: `scale(${0.8 + 0.2 * hw})`}}><span style={{fontFamily: UI, fontWeight: 900, fontSize: 40, color: NAVY, background: AMBER, padding: '12px 36px', borderRadius: 40}}>📝 HOMEWORK: Apna khud ka Cover Letter likhiye!</span></div>}
    </AbsoluteFill>
  );
};
const MiniTable = ({accent, title, rows = 5, cols = 4}) => (
  <div style={{width: 300, height: 300, background: '#fff', borderRadius: 10, boxShadow: '0 25px 60px rgba(0,0,0,0.45)', padding: 20, boxSizing: 'border-box', fontFamily: UI, position: 'relative'}}>
    <div style={{height: 12, background: '#2b3a55', width: '60%', borderRadius: 3, margin: '0 auto 14px'}} />
    <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 3}}>{Array.from({length: rows * cols}).map((_, i) => <div key={i} style={{height: 34, background: i < cols ? accent : Math.floor(i / cols) % 2 ? '#eef2f8' : '#dfe6f3', borderRadius: 2}} />)}</div>
    {title && <div style={{position: 'absolute', bottom: -18, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontWeight: 800, fontSize: 21, color: '#fff', background: accent, padding: '6px 16px', borderRadius: 8}}>{title}</div>}
  </div>
);
const Next = ({t, B}) => {
  const b = B('rc4');
  const p = pop(t, b.s + 0.1, 0.6), d = pop(t, b.at(0.3), 0.6), d2 = pop(t, b.at(0.62), 0.6), d3 = pop(t, b.at(0.78), 0.6);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', opacity: Math.min(1, p)}}><span style={{fontFamily: UI, fontWeight: 900, fontSize: 34, letterSpacing: 6, color: NAVY, background: TEAL, padding: '8px 26px', borderRadius: 30}}>NEXT VIDEO • EP 04</span></div>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 84, color: '#fff', opacity: Math.min(1, p), transform: `scale(${0.85 + 0.15 * p})`, lineHeight: 1.15}}><Tag color={AMBER}>Tables</Tag> in MS Word<div style={{fontSize: 44, color: '#c9d6f2', marginTop: 8}}>Time Table aur Bill kaise banate hain</div></div>
      <div style={{position: 'absolute', top: 500, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 70}}>
        {[[d, BLUE, null, 5, 4, -5], [d2, '#e8912d', 'TIME TABLE', 5, 5, 0], [d3, '#12a594', 'BILL', 5, 3, 5]].map(([q, c, ti, r, cc, rot], i) => <div key={i} style={{transform: `translateY(${(1 - q) * 120}px) rotate(${rot * q}deg) scale(${i === 1 ? 1.05 : 0.92})`, opacity: Math.min(1, q)}}><MiniTable accent={c} title={ti} rows={r} cols={cc} /></div>)}
      </div>
    </AbsoluteFill>
  );
};
const Outro = ({t, B}) => {
  const b = B('rc5');
  const p = pop(t, b.s + 0.1, 0.6);
  const btns = [['👍', 'LIKE', b.at(0.12)], ['↗', 'SHARE', b.at(0.25)], ['🔔', 'SUBSCRIBE', b.at(0.45)]];
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: -60}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, transform: `scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p)}}><Mono size={120} /><span style={{fontFamily: UI, fontWeight: 900, fontSize: 100, color: '#fff', letterSpacing: 4}}>LEARN VEXA</span></div>
        <div style={{marginTop: 26, fontFamily: UI, fontSize: 34, color: '#c9d6f2', fontWeight: 600, opacity: Math.min(1, p)}}>Learn Smarter. <Tag>Work Better.</Tag> <Tag color={AMBER}>Grow Faster.</Tag></div>
        <div style={{marginTop: 60, display: 'flex', gap: 34}}>
          {btns.map(([ic, n, at], i) => { const q = pop(t, at, 0.45); const sub = i === 2; const clicked = sub && t > b.at(0.62); return (
            <div key={n} style={{fontFamily: UI, fontWeight: 900, fontSize: 34, color: '#fff', background: sub ? (clicked ? '#606060' : '#E62117') : 'rgba(255,255,255,0.12)', border: sub ? 'none' : '2px solid rgba(255,255,255,0.3)', padding: '16px 40px', borderRadius: 12, letterSpacing: 2, opacity: Math.min(1, q), transform: `scale(${(0.6 + 0.4 * q) * (sub ? 1.08 : 1)})`}}>{ic} {clicked ? 'SUBSCRIBED' : n}</div>); })}
        </div>
        <div style={{marginTop: 54, fontFamily: UI, fontWeight: 800, fontSize: 40, color: AMBER, opacity: ramp(t, b.at(0.8), b.at(0.9))}}>Thank you! 🙏</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CARDS = {hook: Hook, why: Why, brand: Brand, agenda: Agenda, what: What, structure: Structure, tips: Tips, recap: Recap, next: Next, outro: Outro};
