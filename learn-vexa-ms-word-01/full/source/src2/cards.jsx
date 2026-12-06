import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {NAVY, TEAL, BLUE, AMBER, WBLUE, UI, Icon, TitleBar, Ribbon, StatusBar} from './ui';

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

// ------------------------------------------------------------------ hook / problem / brand
const Hook = ({t, B}) => {
  const b = B('h1');
  const q = pop(t, 0.15, 0.6);
  const icon = pop(t, b.at(0.22), 0.6);
  const cards = [
    {at: b.at(0.56), title: 'RESUME', accent: BLUE, kind: 'resume', x: -560, r: -8},
    {at: b.at(0.68), title: 'OFFICE LETTER', accent: TEAL, kind: 'letter', x: 560, r: 8},
    {at: b.at(0.82), title: 'BUSINESS DOCS', accent: '#FF7A45', kind: 'report', x: 0, r: 0},
  ];
  const lift = ramp(t, b.at(0.8), b.at(0.95));
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 84, color: '#fff', opacity: q, transform: `translateY(${(1 - q) * 30}px) scale(${0.9 + 0.1 * q})`, letterSpacing: -1}}>Kya aapne kabhi <Tag color={AMBER}>socha</Tag> hai?</div>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: 80}}>
        <div style={{transform: `scale(${icon * (1 - 0.45 * lift)}) translateY(${-lift * 260}px)`, opacity: Math.min(1, icon)}}><WordIcon size={210} /></div>
        <div style={{position: 'absolute', top: 700, fontFamily: UI, fontWeight: 700, fontSize: 34, color: TEAL, opacity: Math.min(1, icon) * ramp(t, b.at(0.5), b.at(0.56), 1, 0), letterSpacing: 3}}>1 SIMPLE WORD DOCUMENT</div>
        {cards.map((c, i) => { const p = pop(t, c.at, 0.55); return <div key={i} style={{position: 'absolute', transform: `translate(${c.x * p}px, ${60 + (1 - p) * 40}px) rotate(${c.r * p}deg) scale(${0.3 + 0.7 * p})`, opacity: Math.min(1, p)}}><MiniDoc {...c} /></div>; })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const MiniWord = ({gray}) => (
  <div style={{position: 'absolute', width: 1920, height: 1080, transform: 'scale(0.8333)', transformOrigin: '0 0', background: '#E9E9E9', filter: `grayscale(${gray * 0.9}) brightness(${1 - gray * 0.25})`}}>
    <TitleBar title="Document1 - Word" tab="Home" ctxTabs={[]} />
    <Ribbon tab="Home" />
    <div style={{position: 'absolute', left: 444, top: 262, width: 1032, height: 742, background: '#fff', boxShadow: '0 0 6px rgba(0,0,0,0.2)'}} />
    <StatusBar words={0} />
  </div>
);
const Problem = ({t, B}) => {
  const b = B('h2');
  const win = pop(t, b.s + 0.1, 0.6);
  const dim = ramp(t, b.at(0.55), b.at(0.7));
  const qs = [[150, 140], [320, 120], [470, 165], [760, 120], [1000, 140], [1250, 140], [1540, 150], [610, 170]];
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={b.s + 0.05}>Word <Tag>use</Tag> toh karte hain...</Title>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 70, color: AMBER, opacity: ramp(t, b.at(0.6), b.at(0.72))}}>par features pata hi nahi!</div>
      <div style={{position: 'absolute', left: 160, top: 360, width: 1600, height: 560, borderRadius: 16, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', opacity: Math.min(1, win), transform: `translateY(${(1 - win) * 60}px)`}}>
        <MiniWord gray={dim} />
        {qs.map(([x, y], i) => { const p = pop(t, b.at(0.62) + i * 0.09, 0.4); return <div key={i} style={{position: 'absolute', left: x * 0.8333 - 22, top: y * 0.8333 - 22, width: 44, height: 44, borderRadius: '50%', background: '#FF4D4F', color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`, boxShadow: '0 4px 14px rgba(0,0,0,0.4)'}}>?</div>; })}
      </div>
    </AbsoluteFill>
  );
};
const Brand = ({t, B}) => {
  const b = B('h3');
  const zero = pop(t, b.s + 0.1, 0.5) * ramp(t, b.at(0.5), b.at(0.58), 1, 0);
  const lg = pop(t, b.at(0.55), 0.6);
  const word = ramp(t, b.at(0.62), b.at(0.8), 0, 1, outE);
  const tag = ramp(t, b.at(0.8), b.at(0.95));
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, zero)}}>
        <div style={{fontFamily: UI, fontWeight: 900, fontSize: 130, color: '#fff', transform: `scale(${0.8 + 0.2 * zero})`}}><Tag color={AMBER}>ZERO</Tag> <span style={{color: '#5b6b8c'}}>→</span> <Tag>PRO</Tag></div>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: -40}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <div style={{transform: `scale(${lg}) rotate(${(1 - lg) * -20}deg)`}}><Mono size={170} /></div>
          <div style={{overflow: 'hidden'}}><div style={{fontFamily: UI, fontWeight: 900, fontSize: 132, color: '#fff', letterSpacing: 6, transform: `translateX(${(1 - word) * -120}%)`, lineHeight: 1}}>LEARN VEXA</div></div>
        </div>
        <div style={{marginTop: 34, fontFamily: UI, fontWeight: 600, fontSize: 38, color: '#c9d6f2', letterSpacing: 2, opacity: tag}}>Learn Smarter. <Tag>Work Better.</Tag> <Tag color={AMBER}>Grow Faster.</Tag></div>
        <div style={{marginTop: 30, fontFamily: UI, fontWeight: 700, fontSize: 24, color: NAVY, background: '#fff', padding: '8px 20px', borderRadius: 30, letterSpacing: 2, opacity: tag}}>MS WORD COMPLETE COURSE • VIDEO 01</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ agenda
const AGENDA = [['printLayout', 'Interface'], ['fonts', 'Formatting'], ['table', 'Tables'], ['margins', 'Page Layout'], ['header', 'Header & Footer'], ['save', 'Saving'], ['pdf', 'PDF Export']];
const Agenda = ({t, B}) => {
  const b4 = B('h4'), b5 = B('h5'), b6 = B('h6');
  const go = pop(t, b6.at(0.55), 0.5);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={b4.s} size={64}>Is video mein <Tag>kya seekhenge?</Tag></Title>
      <div style={{position: 'absolute', top: 260, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 26, flexWrap: 'wrap', padding: '0 150px'}}>
        {AGENDA.map(([ic, n], i) => {
          const p = pop(t, b4.at(0.12 + i * 0.11), 0.45);
          const last = i === AGENDA.length - 1;
          const at = last ? pop(t, b5.at(0.6), 0.45) : p;
          return (
            <div key={n} style={{width: 330, height: 170, borderRadius: 18, background: last ? 'rgba(255,200,69,0.12)' : 'rgba(255,255,255,0.07)', border: `2px solid ${last ? AMBER : 'rgba(255,255,255,0.15)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: Math.min(1, at), transform: `scale(${0.7 + 0.3 * at})`}}>
              <div style={{width: 64, height: 64, borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon n={ic} s={40} /></div>
              <div style={{fontFamily: UI, fontWeight: 800, fontSize: 30, color: '#fff'}}>{n}</div>
            </div>
          );
        })}
        {(() => { const p = pop(t, b5.at(0.08), 0.5); return (
          <div style={{width: 690, height: 170, borderRadius: 18, background: `linear-gradient(135deg, ${TEAL}, ${BLUE})`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', boxSizing: 'border-box', opacity: Math.min(1, p), transform: `scale(${0.7 + 0.3 * p})`, boxShadow: '0 20px 50px rgba(0,0,0,0.35)'}}>
            <div style={{width: 96, height: 120, background: '#fff', borderRadius: 8, padding: 12, boxSizing: 'border-box'}}>{[70, 90, 60, 95, 85, 80].map((w, k) => <div key={k} style={{height: 6, width: `${w}%`, background: k === 0 ? NAVY : '#cdd6e6', marginBottom: 8, borderRadius: 3}} />)}</div>
            <div><div style={{fontFamily: UI, fontWeight: 900, fontSize: 36, color: '#fff'}}>FINAL PROJECT</div><div style={{fontFamily: UI, fontWeight: 600, fontSize: 26, color: '#eafffb'}}>Office Leave Application → PDF</div></div>
          </div>); })()}
      </div>
      <div style={{position: 'absolute', bottom: 210, width: '100%', textAlign: 'center', opacity: Math.min(1, go), transform: `scale(${0.8 + 0.2 * go})`}}>
        <span style={{fontFamily: UI, fontWeight: 900, fontSize: 46, color: NAVY, background: AMBER, padding: '12px 40px', borderRadius: 40}}>CHALIYE SHURU KARTE HAIN! 🚀</span>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ what is word
const What = ({t, B}) => {
  const w1 = B('w1'), w2 = B('w2'), w3 = B('w3'), w4 = B('w4'), w5 = B('w5');
  const ic = pop(t, w1.s + 0.2, 0.6);
  const def = pop(t, w2.s, 0.5);
  const steps = [['Type', 'textBox'], ['Edit', 'cut'], ['Format', 'bold'], ['Print', 'printer']];
  const suite = pop(t, w4.s, 0.5);
  const ext = pop(t, w5.at(0.5), 0.6);
  const phase = t < w4.s - 0.1 ? 0 : t < w5.s - 0.1 ? 1 : 2;
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={w1.s} size={66}>Microsoft Word <Tag>kya hai?</Tag></Title>
      <div style={{position: 'absolute', left: 180, top: 300, transform: `scale(${ic})`, opacity: Math.min(1, ic)}}><WordIcon size={240} /></div>
      <div style={{position: 'absolute', left: 620, top: 270, width: 1150}}>
        {phase === 0 && <>
          <div style={{opacity: def, transform: `translateX(${(1 - def) * 40}px)`, fontFamily: UI, fontSize: 46, fontWeight: 800, color: '#fff', lineHeight: 1.3}}>A <Tag color={AMBER}>Word Processing Software</Tag><div style={{fontSize: 32, color: '#c9d6f2', fontWeight: 600, marginTop: 10}}>made by Microsoft</div></div>
          <div style={{display: 'flex', gap: 22, marginTop: 60}}>
            {steps.map(([n, icn], i) => { const p = pop(t, w3.at(0.25 + i * 0.17), 0.45); return (
              <React.Fragment key={n}>
                {i > 0 && <div style={{alignSelf: 'center', fontSize: 40, color: TEAL, opacity: p}}>→</div>}
                <div style={{width: 200, height: 170, borderRadius: 16, background: 'rgba(255,255,255,0.08)', border: `2px solid ${TEAL}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: Math.min(1, p), transform: `scale(${0.6 + 0.4 * p})`}}>
                  <div style={{width: 64, height: 64, background: '#fff', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon n={icn} s={40} /></div>
                  <div style={{fontFamily: UI, fontWeight: 800, fontSize: 32, color: '#fff'}}>{n}</div>
                </div>
              </React.Fragment>); })}
          </div>
        </>}
        {phase === 1 && <div style={{opacity: suite}}>
          <div style={{fontFamily: UI, fontSize: 44, fontWeight: 800, color: '#fff'}}>Part of <Tag color={AMBER}>Microsoft Office</Tag></div>
          <div style={{display: 'flex', gap: 30, marginTop: 50}}>{[['W', 'Word', WBLUE], ['X', 'Excel', '#107C41'], ['P', 'PowerPoint', '#C43E1C']].map(([l, n, c], i) => { const p = pop(t, w4.at(0.3 + i * 0.15), 0.45); return <div key={n} style={{width: 260, height: 240, borderRadius: 20, background: 'rgba(255,255,255,0.08)', border: i === 0 ? `3px solid ${AMBER}` : '2px solid rgba(255,255,255,0.2)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p)}}><div style={{width: 110, height: 110, borderRadius: 18, background: c, color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{l}</div><div style={{fontFamily: UI, fontWeight: 800, fontSize: 30, color: '#fff'}}>{n}</div></div>; })}</div>
        </div>}
        {phase === 2 && <div style={{opacity: pop(t, w5.s, 0.4)}}>
          <div style={{fontFamily: UI, fontSize: 44, fontWeight: 800, color: '#fff'}}>Word file = <Tag color={AMBER}>Document</Tag></div>
          <div style={{marginTop: 50, display: 'flex', alignItems: 'center', gap: 30, transform: `scale(${0.7 + 0.3 * ext})`, transformOrigin: 'left center', opacity: Math.min(1, ext)}}>
            <div style={{width: 150, height: 190, background: '#fff', borderRadius: 10, position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.4)'}}><div style={{position: 'absolute', left: -20, bottom: 24, background: WBLUE, color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 30, padding: '8px 14px', borderRadius: 8}}>W</div></div>
            <div style={{fontFamily: UI, fontWeight: 900, fontSize: 110, color: '#fff'}}>My Letter<span style={{color: TEAL}}>.docx</span></div>
          </div>
        </div>}
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ uses
const USES = [['u2', 'OFFICE', 'Letters • Applications • Notices • Reports', BLUE, 'letter'], ['u3', 'STUDENTS', 'Assignments • Projects • Notes', TEAL, 'report'], ['u4', 'JOB SEEKERS', 'Resume • Cover Letter', '#FF7A45', 'resume'], ['u5', 'BUSINESS', 'Invoices • Agreements • Proposals', '#9B6BFF', 'report']];
const Uses = ({t, B}) => {
  const u1 = B('u1'), u6 = B('u6');
  const fin = pop(t, u6.s + 0.2, 0.6);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={u1.s} size={64}>Word ka use <Tag>kahan hota hai?</Tag></Title>
      <div style={{position: 'absolute', top: 270, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 34}}>
        {USES.map(([id, n, d, c, kind]) => { const b = B(id); const p = pop(t, b.s, 0.55); const act = t >= b.s && t < b.e + 0.3; return (
          <div key={id} style={{width: 390, height: 520, borderRadius: 22, background: act ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)', border: `3px solid ${act ? c : 'rgba(255,255,255,0.12)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 34, boxSizing: 'border-box', opacity: Math.min(1, p), transform: `translateY(${(1 - p) * 60}px) scale(${act ? 1.04 : 1})`}}>
            <div style={{transform: 'scale(0.75)', transformOrigin: 'top center', height: 260}}><MiniDoc accent={c} kind={kind} /></div>
            <div style={{fontFamily: UI, fontWeight: 900, fontSize: 38, color: c, marginTop: 14}}>{n}</div>
            <div style={{fontFamily: UI, fontWeight: 600, fontSize: 23, color: '#d9e3f7', textAlign: 'center', padding: '10px 24px', lineHeight: 1.4}}>{d}</div>
          </div>); })}
      </div>
      {fin > 0 && <AbsoluteFill style={{background: `rgba(10,22,48,${0.85 * Math.min(1, fin)})`, alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: UI, fontWeight: 900, fontSize: 80, color: '#fff', textAlign: 'center', transform: `scale(${0.8 + 0.2 * fin})`, lineHeight: 1.25}}>Computer seekhna hai?<br /><Tag color={AMBER}>Word aana hi chahiye!</Tag></div>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ shortcuts
const SC = [['ks2', [['Ctrl', 'N', 'New Document'], ['Ctrl', 'O', 'Open File'], ['Ctrl', 'S', 'Save']]], ['ks3', [['Ctrl', 'A', 'Select All'], ['Ctrl', 'C', 'Copy']]], ['ks3b', [['Ctrl', 'X', 'Cut'], ['Ctrl', 'V', 'Paste']]], ['ks4', [['Ctrl', 'Z', 'Undo'], ['Ctrl', 'Y', 'Redo']]], ['ks5', [['Ctrl', 'B', 'Bold'], ['Ctrl', 'I', 'Italic'], ['Ctrl', 'U', 'Underline'], ['Ctrl', 'P', 'Print']]]];
const Key = ({k, big}) => <span style={{display: 'inline-block', minWidth: big ? 70 : 54, textAlign: 'center', background: '#fff', color: NAVY, fontFamily: UI, fontWeight: 900, fontSize: big ? 34 : 28, borderRadius: 8, padding: '6px 12px', boxShadow: '0 4px 0 #9fb0d0'}}>{k}</span>;
const Shortcuts = ({t, B}) => {
  const k1 = B('ks1'), k6 = B('ks6');
  let n = 0;
  const flash = ramp(t, k6.at(0.15), k6.at(0.2)) * ramp(t, k6.at(0.2), k6.at(0.4), 1, 0);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={k1.s} top={70} size={60}>Useful <Tag color={AMBER}>Keyboard Shortcuts</Tag></Title>
      <div style={{position: 'absolute', top: 190, left: 120, right: 120, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22}}>
        {SC.flatMap(([id, list]) => list.map(([a, b, label], i) => {
          const bt = B(id); const p = pop(t, bt.at(0.08 + (i / list.length) * 0.8), 0.4); const act = t >= bt.at(0.08 + (i / list.length) * 0.8) && t < bt.at(0.08 + ((i + 1) / list.length) * 0.8) + 0.2; n++;
          return (
            <div key={id + i} style={{height: 150, borderRadius: 18, background: act ? 'rgba(25,211,179,0.18)' : 'rgba(255,255,255,0.07)', border: `2px solid ${act ? TEAL : 'rgba(255,255,255,0.15)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: Math.min(1, p), transform: `scale(${(0.7 + 0.3 * p) * (act ? 1.05 : 1)})`}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}><Key k={a} /><span style={{color: '#9fb0d0', fontSize: 26, fontFamily: UI}}>+</span><Key k={b} big /></div>
              <div style={{fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff'}}>{label}</div>
            </div>);
        }))}
      </div>
      {t > k6.s && <div style={{position: 'absolute', bottom: 190, width: '100%', textAlign: 'center', opacity: pop(t, k6.s, 0.4)}}><span style={{fontFamily: UI, fontWeight: 900, fontSize: 40, color: NAVY, background: AMBER, padding: '10px 34px', borderRadius: 40}}>📸 Screenshot lijiye & roz practice kijiye!</span></div>}
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.8, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ save vs save as (overlay on word)
export const SaveVs = ({t, B}) => {
  const b = B('sv4');
  const a = ramp(t, b.s, b.s + 0.35) * ramp(t, b.e + 0.05, b.e + 0.35, 1, 0);
  const l = pop(t, b.at(0.12), 0.5), r = pop(t, b.at(0.5), 0.5);
  const Panel = ({p, title, color, icon, lines, file}) => (
    <div style={{width: 640, height: 470, borderRadius: 22, background: 'rgba(255,255,255,0.06)', border: `3px solid ${color}`, padding: 34, boxSizing: 'border-box', opacity: Math.min(1, p), transform: `scale(${0.7 + 0.3 * p})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}><div style={{width: 70, height: 70, borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon n={icon} s={44} /></div><div style={{fontFamily: UI, fontWeight: 900, fontSize: 52, color}}>{title}</div></div>
      <div style={{marginTop: 30, fontFamily: UI, fontSize: 30, color: '#e3ebfb', fontWeight: 600, lineHeight: 1.5}}>{lines}</div>
      <div style={{marginTop: 26, display: 'flex', gap: 16}}>{file.map((f, i) => <div key={i} style={{background: '#fff', borderRadius: 10, padding: '10px 16px', fontFamily: UI, fontWeight: 800, fontSize: 22, color: NAVY}}>📄 {f}</div>)}</div>
    </div>
  );
  if (a <= 0) return null;
  return (
    <AbsoluteFill style={{opacity: a}}>
      <AbsoluteFill style={{background: 'rgba(10,22,48,0.93)'}} />
      <Title t={t} at={b.s} top={120} size={62}>Save <Tag color="#9fb0d0">vs</Tag> <Tag color={AMBER}>Save As</Tag></Title>
      <div style={{position: 'absolute', top: 280, width: '100%', display: 'flex', justifyContent: 'center', gap: 60}}>
        <Panel p={l} title="SAVE" color={TEAL} icon="check" lines={<>Same file ko <b style={{color: '#fff'}}>update</b> karta hai</>} file={['Practice.docx ✓']} />
        <Panel p={r} title="SAVE AS" color={AMBER} icon="folder" lines={<>Nayi <b style={{color: '#fff'}}>copy</b>, naye <b style={{color: '#fff'}}>naam</b> se</>} file={['Practice.docx', 'Practice-2.docx']} />
      </div>
    </AbsoluteFill>
  );
};

export const PdfVsDocx = ({t, B}) => {
  const b = B('pp13'), c = B('pp14');
  const a = ramp(t, b.s, b.s + 0.35) * ramp(t, c.e + 0.1, c.e + 0.45, 1, 0);
  const l = pop(t, b.at(0.15), 0.5), r = pop(t, b.at(0.62), 0.5), st = pop(t, c.s + 0.1, 0.5);
  const RED = '#e5484d';
  const Badge = ({txt, bg}) => <div style={{width: 74, height: 86, borderRadius: 10, background: bg, color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: txt.length > 1 ? 26 : 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{txt}</div>;
  const Panel = ({p, badge, bg, title, color, lines, file}) => (
    <div style={{width: 640, height: 400, borderRadius: 22, background: 'rgba(255,255,255,0.06)', border: `3px solid ${color}`, padding: 34, boxSizing: 'border-box', opacity: Math.min(1, p), transform: `scale(${0.7 + 0.3 * p})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Badge txt={badge} bg={bg} /><div style={{fontFamily: UI, fontWeight: 900, fontSize: 50, color}}>{title}</div></div>
      <div style={{marginTop: 28, fontFamily: UI, fontSize: 30, color: '#e3ebfb', fontWeight: 600, lineHeight: 1.5}}>{lines}</div>
      <div style={{marginTop: 22, display: 'inline-block', background: '#fff', borderRadius: 10, padding: '10px 16px', fontFamily: UI, fontWeight: 800, fontSize: 24, color: NAVY}}>{file}</div>
    </div>
  );
  if (a <= 0) return null;
  return (
    <AbsoluteFill style={{opacity: a}}>
      <AbsoluteFill style={{background: 'rgba(10,22,48,0.93)'}} />
      <Title t={t} at={b.s} top={110} size={60}>Save As <Tag color={RED}>PDF</Tag> ke baad</Title>
      <div style={{position: 'absolute', top: 250, width: '100%', display: 'flex', justifyContent: 'center', gap: 60}}>
        <Panel p={l} badge="W" bg={WBLUE} title="WORD (.docx)" color={TEAL} lines={<>Waisi hi rehti hai.<br/><b style={{color: '#fff'}}>Edit</b> isi mein karein</>} file="Leave Application.docx" />
        <Panel p={r} badge="PDF" bg={RED} title="PDF (.pdf)" color={RED} lines={<>Nayi alag file.<br/><b style={{color: '#fff'}}>Share</b> aur <b style={{color: '#fff'}}>Print</b> ke liye</>} file="Leave Application.pdf" />
      </div>
      <div style={{position: 'absolute', top: 720, width: '100%', display: 'flex', justifyContent: 'center', opacity: Math.min(1, st), transform: `translateY(${(1 - Math.min(1, st)) * 30}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: UI, fontWeight: 800, fontSize: 34, color: '#fff', background: 'rgba(255,255,255,0.08)', border: `2px solid ${AMBER}`, borderRadius: 16, padding: '18px 34px'}}>
          <span style={{color: AMBER}}>Badlav?</span><span>.docx edit karein</span><span style={{color: AMBER}}>→</span><span>Save As</span><span style={{color: AMBER}}>→</span><span>PDF dobara</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ recap / next / outro
const RECAP = ['Interface', 'Formatting', 'Tables', 'Pictures', 'Page Layout', 'Header & Footer', 'Find & Replace', 'Save', 'PDF', 'Print'];
const Recap = ({t, B}) => {
  const r1 = B('rc1'), r2 = B('rc2'), r3 = B('rc3');
  const hw = pop(t, r3.s + 0.1, 0.6);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <Title t={t} at={r1.s} size={64}>Aaj humne <Tag>kya seekha?</Tag></Title>
      <div style={{position: 'absolute', top: 250, left: 260, right: 260, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '18px 60px'}}>
        {RECAP.map((n, i) => { const p = pop(t, r2.at(0.04 + i * 0.09), 0.4); return (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, opacity: Math.min(1, p), transform: `translateX(${(1 - p) * -30}px)`}}>
            <div style={{width: 46, height: 46, borderRadius: 12, background: TEAL, color: NAVY, fontSize: 30, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI, transform: `scale(${p})`}}>✓</div>
            <div style={{fontFamily: UI, fontWeight: 800, fontSize: 38, color: '#fff'}}>{n}</div>
          </div>); })}
      </div>
      {hw > 0 && <div style={{position: 'absolute', bottom: 180, width: '100%', textAlign: 'center', opacity: Math.min(1, hw), transform: `scale(${0.8 + 0.2 * hw})`}}><span style={{fontFamily: UI, fontWeight: 900, fontSize: 40, color: NAVY, background: AMBER, padding: '12px 36px', borderRadius: 40}}>📝 HOMEWORK: Apni Leave Application banaiye!</span></div>}
    </AbsoluteFill>
  );
};
const Next = ({t, B}) => {
  const b = B('rc4');
  const p = pop(t, b.s + 0.1, 0.6), d = pop(t, b.at(0.35), 0.6);
  return (
    <AbsoluteFill>
      <BrandBg t={t} />
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', opacity: Math.min(1, p)}}><span style={{fontFamily: UI, fontWeight: 900, fontSize: 34, letterSpacing: 6, color: NAVY, background: TEAL, padding: '8px 26px', borderRadius: 30}}>NEXT VIDEO • EP 02</span></div>
      <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 86, color: '#fff', opacity: Math.min(1, p), transform: `scale(${0.85 + 0.15 * p})`}}>Professional <Tag color={AMBER}>Resume</Tag> in MS Word</div>
      <div style={{position: 'absolute', top: 400, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 50}}>
        {[-6, 0, 6].map((r, i) => <div key={i} style={{transform: `translateY(${(1 - d) * 120}px) rotate(${r * d}deg) scale(${i === 1 ? 1.1 : 0.9})`, opacity: Math.min(1, d)}}><MiniDoc accent={[BLUE, AMBER, TEAL][i]} kind="resume" title={i === 1 ? 'RESUME' : null} /></div>)}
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

export const CARDS = {hook: Hook, problem: Problem, brand: Brand, agenda: Agenda, what: What, uses: Uses, shortcuts: Shortcuts, recap: Recap, next: Next, outro: Outro};
