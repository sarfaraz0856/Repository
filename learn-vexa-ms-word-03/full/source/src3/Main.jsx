import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline.json';
import BEATS from './beats.json';
import {buildStory} from './story';
import {hitTest, resolveRect} from './engine';
import {NAVY, TEAL, BLUE, AMBER, WBLUE, UI, SEGOE, TitleBar, Ribbon, StatusBar, Taskbar, Wallpaper, DesktopIcons, Icon} from './ui';
import {layoutDoc, Page, Ruler, wordCount, findMatches} from './doc';
import {Dropdown, Dialog, Backstage, StartScreen, TemplatesPage, StartMenu, Splash, NavPane, EditorPane, typedVal} from './overlays';
import {CARDS, Mono, ramp, pop, outE} from './cards';

export const FPS = 30;
export const TOTAL = TL.total;
const E = buildStory(TL);
const B = (id) => { const x = TL.beats[id]; return {s: x.s, d: x.d, e: x.s + x.d, at: (f) => x.s + f * x.d}; };

// ------------------------------------------------------------------ subtitles
const CUES = (() => {
  const cues = [];
  for (const b of BEATS) {
    const tb = TL.beats[b.id];
    if (!tb) continue;
    const parts = b.en.match(/[^,.?!]+[,.?!]*\s*/g) || [b.en];
    const chunks = [];
    let cur = '';
    for (const p of parts) {
      if ((cur + p).replace(/\*/g, '').length > 62 && cur) { chunks.push(cur.trim()); cur = p; } else cur += p;
    }
    if (cur.trim()) chunks.push(cur.trim());
    // repair *highlight* pairs broken across chunks
    for (let i = 0; i < chunks.length; i++) {
      if ((chunks[i].match(/\*/g) || []).length % 2) { chunks[i] += '*'; if (chunks[i + 1]) chunks[i + 1] = '*' + chunks[i + 1]; }
    }
    const lens = chunks.map((c) => c.replace(/\*/g, '').length + 6);
    const tot = lens.reduce((a, c) => a + c, 0);
    let acc = 0;
    chunks.forEach((c, k) => {
      const s = tb.s + (acc / tot) * tb.d;
      acc += lens[k];
      const e = k === chunks.length - 1 ? tb.s + tb.d + 0.3 : tb.s + (acc / tot) * tb.d;
      cues.push({s, e, text: c});
    });
  }
  return cues;
})();
const Subtitle = ({t}) => {
  const c = CUES.find((q) => t >= q.s && t < q.e);
  if (!c) return null;
  const a = ramp(t, c.s, c.s + 0.1) * ramp(t, c.e - 0.1, c.e, 1, 0);
  const segs = c.text.split('*');
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 64, display: 'flex', justifyContent: 'center', opacity: a}}>
      <div style={{background: 'rgba(8,14,30,0.84)', borderRadius: 14, padding: '12px 28px', maxWidth: 1320, fontFamily: UI, fontWeight: 600, fontSize: 38, lineHeight: 1.3, color: '#fff', textAlign: 'center', boxShadow: '0 8px 30px rgba(0,0,0,0.35)'}}>
        {segs.map((s, i) => (i % 2 ? <span key={i} style={{color: AMBER}}>{s}</span> : <span key={i}>{s}</span>))}
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ cursor
const Arrow = ({press}) => (
  <svg width="30" height="42" viewBox="0 0 20 28" style={{position: 'absolute', left: -3, top: -2, transform: `scale(${1 - press * 0.12})`, transformOrigin: '3px 2px', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.45))'}}>
    <path d="M2 1 L2 22 L7 17.5 L10.5 25.5 L14 24 L10.6 16 L17.5 16 Z" fill="#fff" stroke="#000" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);
const IBeam = () => (
  <svg width="16" height="34" viewBox="0 0 16 34" style={{position: 'absolute', left: -8, top: -17, filter: 'drop-shadow(0 0 1.5px rgba(255,255,255,0.9))'}}>
    <path d="M3 2 Q8 2 8 6 Q8 2 13 2 M8 6 L8 28 M3 32 Q8 32 8 28 Q8 32 13 32 M5 17 L11 17" stroke="#000" strokeWidth="2" fill="none" />
  </svg>
);
const Brush = ({press}) => (
  <div style={{position: 'absolute', left: -9, top: -17}}><IBeam /><svg width="26" height="26" viewBox="0 0 24 24" style={{position: 'absolute', left: 12, top: 18, transform: `scale(${1 - press * 0.1})`}}><path d="M4 3h13v5H4z" fill="#fff" stroke="#000" strokeWidth="1.6" /><path d="M17 5h3v6h-8v3" fill="none" stroke="#000" strokeWidth="1.6" /><rect x="10.5" y="14" width="3" height="8" fill="#e8b23a" stroke="#000" strokeWidth="1.2" /></svg></div>
);
const Cross = () => <svg width="34" height="34" viewBox="0 0 34 34" style={{position: 'absolute', left: -17, top: -17}}><path d="M17 2v30M2 17h30" stroke="#000" strokeWidth="2" /><path d="M17 2v30M2 17h30" stroke="#fff" strokeWidth="0.8" /></svg>;

// ------------------------------------------------------------------ helpers
const toOut = (C, p) => ({x: (p.x - C.x) * C.s + 960, y: (p.y - C.y) * C.s + 540});
const rectOut = (C, r) => { const a = toOut(C, r); return {x: a.x, y: a.y, w: r.w * C.s, h: r.h * C.s}; };
const fade = (t, t0, t1, d = 0.2) => ramp(t, t0, t0 + d) * ramp(t, t1 - d, t1, 1, 0);
const screenKey = (S) => S.screen === 'card' ? 'card:' + S.card : S.screen;

const PdfViewer = ({S, t}) => {
  const S2 = {...S, sel: null, caret: null, hfEdit: null, scroll: 0, pane: null, print: true, doc: {...S.doc, shapes: (S.doc.shapes || []).map((x) => ({...x, selected: false}))}};
  const L = layoutDoc(S2, t);
  return (
    <AbsoluteFill style={{background: '#323639'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 56, background: '#202124', display: 'flex', alignItems: 'center', color: '#e8eaed', fontFamily: SEGOE, fontSize: 18, gap: 18, paddingLeft: 24}}>
        <span style={{background: '#d13438', color: '#fff', fontWeight: 800, fontSize: 13, padding: '4px 7px', borderRadius: 4}}>PDF</span>
        <span>{S.pdfName || 'Document.pdf'}</span>
        <span style={{position: 'absolute', left: 900, color: '#bbb'}}>1 / 1   |   −   100%   +</span>
        <span style={{position: 'absolute', right: 28, color: '#bbb', letterSpacing: 6}}>⤓ 🖶 ⋮</span>
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'translate(0px, -170px) scale(0.86)', transformOrigin: '960px 262px'}}>
        <Page S={S2} t={t + 100} L={L} />
      </div>
    </AbsoluteFill>
  );
};

const WordScreen = ({S, t, hover}) => {
  const L = layoutDoc(S, t);
  const results = [];
  if (S.pane === 'nav') {
    const q = typedVal(S.navQ, t);
    if (q && q.length >= 4) for (const b of S.doc.blocks) if (b.type === 'p' && !b.hidden) for (const [a, e] of findMatches(b.text, q)) results.push([b.text.slice(Math.max(0, a - 18), a), b.text.slice(a, e), b.text.slice(e, e + 26)]);
  }
  const wc = wordCount(S);
  const spellErr = S.doc.blocks.some((b) => b.squig && b.squig.length);
  const rbHover = hover && hover.startsWith('rb:') ? hover.slice(3) : null;
  const values = {fontName: S.rv.fontName, fontSize: S.rv.fontSize, fontColorBar: S.rv.fcBar};
  const ddStateVis = S.dd && S.dd.name !== 'spellCtx';
  return (
    <AbsoluteFill style={{background: '#E9E9E9'}}>
      <div style={{position: 'absolute', left: 0, top: 244, width: 1920, height: 760, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: -244, width: 1920, height: 1080}}><Page S={S} t={t} L={L} /></div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 218, width: 1920, height: 26, background: '#E9E9E9'}} />
      <Ruler g={L.g} />
      {S.pane === 'nav' && <NavPane q={typedVal(S.navQ, t)} results={results} />}
      {S.pane === 'editor' && <EditorPane done={S.editorDone} card={S.editorCard} />}
      <TitleBar title={S.title} tab={S.tab} ctxTabs={S.ctxTabs} hover={hover} />
      <Ribbon tab={S.tab} active={S.active} hover={ddStateVis ? null : rbHover} values={values} />
      <StatusBar words={wc.w} spellErr={spellErr} />
      {S.dlg && <AbsoluteFill style={{background: 'rgba(0,0,0,0.12)'}} />}
      {S.dlg && <Dialog name={S.dlg} S={S} t={t} hover={hover} />}
      {S.dd && <Dropdown name={S.dd.name} hover={hover} checked={S.ddChecked} arg={S.dd.arg} />}
      {S.dd2 && <Dropdown name={S.dd2.name} hover={hover} checked={{}} arg={S.dd2.arg} />}
      {S.publishing && <div style={{position: 'absolute', left: 760, top: 440, width: 400, height: 130, background: '#fff', border: '1px solid #aaa', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', fontFamily: SEGOE, padding: 20, boxSizing: 'border-box'}}><div style={{fontSize: 16}}>Publishing...</div><div style={{marginTop: 26, height: 16, background: '#e5e5e5'}}><div style={{height: 16, width: `${Math.min(100, (t - S.publishing.t0) * 90)}%`, background: '#06b025'}} /></div></div>}
      {S.backstage && <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1032}}><Backstage page={S.backstage} S={S} t={t} hover={hover} preview={<PrintPreview S={S} t={t} />} /></div>}
      {S.toast && <div style={{position: 'absolute', right: 24, bottom: 70, width: 420, background: '#fff', border: '1px solid #ccc', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', fontFamily: SEGOE, padding: 18, display: 'flex', gap: 14, alignItems: 'center', opacity: ramp(t, S.toast.t0, S.toast.t0 + 0.3)}}><Icon n="printer" s={34} /><div><div style={{fontWeight: 700, fontSize: 16}}>Printer</div><div style={{fontSize: 14, color: '#444'}}>{S.toast.text}</div></div></div>}
      <Taskbar wordOpen pdfOpen={S.pdfOpen} />
    </AbsoluteFill>
  );
};
const PrintPreview = ({S, t}) => {
  const S2 = {...S, sel: null, caret: null, hfEdit: null, scroll: 0, pane: null, backstage: null, print: true, doc: {...S.doc, shapes: (S.doc.shapes || []).map((x) => ({...x, selected: false}))}};
  const L = layoutDoc(S2, t);
  const sc = 0.62;
  return (
    <div style={{position: 'absolute', left: 590 - (L.g.x + L.g.w / 2) * sc, top: 60 - L.g.y * sc, width: 1920, height: 1500, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
      <Page S={S2} t={t + 100} L={L} />
    </div>
  );
};

const ScreenView = ({S, t, hover}) => {
  switch (S.screen) {
    case 'desktop':
      return (
        <AbsoluteFill>
          <Wallpaper />
          <DesktopIcons sel={hover === 'desk:wordShortcut' ? 'wordShortcut' : null} />
          {S.menu && <StartMenu p={ramp(t, S.menu.p0, S.menu.p0 + 0.3, 0, 1, outE)} query={S.menu.q ? typedVal(S.menu.q, t) : ''} hover={hover} />}
          {S.splash && <Splash p={ramp(t, S.splash.t0, S.splash.t0 + 0.3)} />}
          <Taskbar wordOpen={!!S.splash} />
        </AbsoluteFill>
      );
    case 'start': return <AbsoluteFill><StartScreen hover={hover} /><Taskbar wordOpen /></AbsoluteFill>;
    case 'templates': return <AbsoluteFill><TemplatesPage hover={hover} set={S.tplSet} /><Taskbar wordOpen /></AbsoluteFill>;
    case 'word': return <WordScreen S={S} t={t} hover={hover} />;
    case 'pdf': return <AbsoluteFill><PdfViewer S={S} t={t} /><Taskbar wordOpen pdfOpen /></AbsoluteFill>;
    default: return null;
  }
};

// render one full scene (screen or card) for state S at time t
const SceneAt = ({S, t}) => {
  if (S.screen === 'card') { const Card = CARDS[S.card]; return <Card t={t} B={B} />; }
  const m = E.mouseAt(t);
  let hover = null;
  try { hover = hitTest(S, m); } catch (e) { hover = null; }
  const C = E.camAt(t);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${960 - C.x * C.s}px, ${540 - C.y * C.s}px) scale(${C.s})`, transformOrigin: '0 0'}}>
        <ScreenView S={S} t={t} hover={hover} />
      </div>
    </AbsoluteFill>
  );
};

// time when screen key last changed before t (within window)
const changeTime = (t, win = 0.35) => {
  const k1 = screenKey(E.stateAt(t)), k0 = screenKey(E.stateAt(t - win));
  if (k1 === k0) return null;
  let a = t - win, b = t;
  for (let i = 0; i < 8; i++) { const m = (a + b) / 2; if (screenKey(E.stateAt(m)) === k1) b = m; else a = m; }
  return b;
};

// ------------------------------------------------------------------ overlays
const Callout = ({c, C, t}) => {
  const a = fade(t, c.t0, c.t1, 0.18);
  if (a <= 0) return null;
  const r = rectOut(C, c.rect);
  const dir = c.dir || 'below';
  let x, y, tr;
  if (dir === 'below') { x = r.x + r.w / 2; y = r.y + r.h + 18; tr = 'translate(-50%, 0)'; }
  else if (dir === 'above') { x = r.x + r.w / 2; y = r.y - 18; tr = 'translate(-50%, -100%)'; }
  else if (dir === 'right') { x = r.x + r.w + 22; y = r.y + r.h / 2; tr = 'translate(0, -50%)'; }
  else { x = r.x - 22; y = r.y + r.h / 2; tr = 'translate(-100%, -50%)'; }
  const estW = c.title.length * 21 + (c.keys ? c.keys.length * 80 : 0) + 50;
  if (dir === 'below' || dir === 'above') x = Math.max(estW / 2 + 20, Math.min(1900 - estW / 2, x));
  if (dir === 'right') x = Math.min(x, 1900 - estW);
  y = Math.max(dir === 'above' ? 120 : 20, Math.min(dir === 'below' ? 900 : 960, y));
  const arrow = dir === 'below' ? {left: '50%', top: -10, transform: 'translateX(-50%) rotate(45deg)'} : dir === 'above' ? {left: '50%', bottom: -10, transform: 'translateX(-50%) rotate(45deg)'} : dir === 'right' ? {left: -10, top: '50%', transform: 'translateY(-50%) rotate(45deg)'} : {right: -10, top: '50%', transform: 'translateY(-50%) rotate(45deg)'};
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `${tr} scale(${0.85 + 0.15 * a})`, opacity: a, display: 'flex', alignItems: 'center', gap: 12, background: NAVY, border: `2px solid ${TEAL}`, borderRadius: 12, padding: '9px 18px', fontFamily: UI, boxShadow: '0 10px 30px rgba(0,0,0,0.45)', whiteSpace: 'nowrap'}}>
      <div style={{position: 'absolute', width: 16, height: 16, background: NAVY, borderLeft: `2px solid ${TEAL}`, borderTop: `2px solid ${TEAL}`, ...arrow, ...(dir === 'above' ? {borderLeft: 'none', borderTop: 'none', borderRight: `2px solid ${TEAL}`, borderBottom: `2px solid ${TEAL}`} : dir === 'left' ? {borderLeft: 'none', borderTop: `2px solid ${TEAL}`, borderRight: `2px solid ${TEAL}`} : dir === 'right' ? {borderTop: 'none', borderBottom: `2px solid ${TEAL}`} : {})}} />
      <span style={{color: '#fff', fontWeight: 800, fontSize: 30, letterSpacing: 0.5, position: 'relative'}}>{c.title}</span>
      {c.keys && c.keys.map((k, i) => <React.Fragment key={k}>{i > 0 && <span style={{color: '#9fb0d0', fontSize: 20}}>+</span>}<span style={{background: '#fff', color: NAVY, fontWeight: 800, fontSize: 24, borderRadius: 6, padding: '2px 10px', boxShadow: '0 3px 0 #9fb0d0'}}>{k}</span></React.Fragment>)}
    </div>
  );
};
const Highlight = ({h, C, t}) => {
  const a = fade(t, h.t0, h.t1, 0.2);
  if (a <= 0) return null;
  const r = rectOut(C, h.rect);
  const col = h.color || AMBER;
  const pulse = 1 + 0.025 * Math.sin((t - h.t0) * 6);
  return <div style={{position: 'absolute', left: r.x - 5, top: r.y - 5, width: r.w + 10, height: r.h + 10, border: `3.5px solid ${col}`, borderRadius: 8, opacity: a, boxShadow: `0 0 18px ${col}88, inset 0 0 12px ${col}33`, transform: `scale(${(1.06 - 0.06 * a) * pulse})`}} />;
};
const Keycaps = ({t}) => {
  const k = [...E.keycaps].reverse().find((x) => t >= x.t - 0.05 && t < x.t + x.dur);
  if (!k) return null;
  const a = fade(t, k.t - 0.05, k.t + k.dur, 0.15);
  return (
    <div style={{position: 'absolute', bottom: 90, width: '100%', display: 'flex', justifyContent: 'center', opacity: a}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(10,22,48,0.9)', padding: '14px 26px', borderRadius: 18, border: `2px solid ${AMBER}`, boxShadow: '0 12px 30px rgba(0,0,0,0.4)'}}>
        
        {k.keys.map((key, i) => { const press = ramp(t, k.t + i * 0.08, k.t + i * 0.08 + 0.08) * ramp(t, k.t + 0.35, k.t + 0.5, 1, 0); return (
          <React.Fragment key={i}>{i > 0 && <span style={{color: '#fff', fontFamily: UI, fontSize: 30, fontWeight: 800}}>+</span>}
            <span style={{minWidth: 60, textAlign: 'center', background: '#fff', color: NAVY, fontFamily: UI, fontWeight: 900, fontSize: 36, borderRadius: 10, padding: '6px 18px', boxShadow: `0 ${6 - press * 4}px 0 #9fb0d0`, transform: `translateY(${press * 4}px)`}}>{key}</span>
          </React.Fragment>); })}
      </div>
    </div>
  );
};
const Chip = ({t, low}) => {
  const c = [...E.chips].reverse().find((x) => t >= x.t - 0.1 && t < x.t + 4.6);
  if (!c) return null;
  const a = fade(t, c.t - 0.1, c.t + 4.6, 0.35);
  const p = pop(t, c.t - 0.1, 0.5);
  return (
    <div style={{position: 'absolute', left: 28, top: low ? 880 : 290, width: 380, opacity: a, transform: `translateX(${(1 - Math.min(1, p)) * -60}px)`}}>
      <div style={{background: NAVY, borderRadius: 16, overflow: 'hidden', boxShadow: '0 14px 34px rgba(0,0,0,0.35)', border: '2px solid rgba(25,211,179,0.6)'}}>
        <div style={{background: `linear-gradient(90deg, ${TEAL}, ${BLUE})`, padding: '8px 18px', fontFamily: UI, fontWeight: 900, fontSize: 22, color: '#fff', letterSpacing: 3}}>STEP {String(c.num).padStart(2, '0')} / {String(NCH).padStart(2, '0')}</div>
        <div style={{padding: '14px 18px 16px', fontFamily: UI, fontWeight: 800, fontSize: 31, color: '#fff', lineHeight: 1.2}}>{c.title}</div>
      </div>
    </div>
  );
};
const Badge = ({t}) => {
  const b = E.badges.find((x) => t >= x.t0 && t < x.t1);
  if (!b) return null;
  const a = fade(t, b.t0, b.t1, 0.2);
  return <div style={{position: 'absolute', right: 30, top: 290, opacity: a, background: 'rgba(10,22,48,0.9)', color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 30, padding: '10px 22px', borderRadius: 30, border: `2px solid ${AMBER}`}}>{b.label}</div>;
};
const Watermark = ({card}) => (
  <div style={{position: 'absolute', ...(card ? {top: 26, right: 30} : {bottom: 96, right: 24}), display: 'flex', alignItems: 'center', gap: 10, opacity: 0.82, background: 'rgba(8,14,30,0.6)', padding: '6px 14px 6px 7px', borderRadius: 12}}>
    <Mono size={32} />
    <span style={{fontFamily: UI, fontWeight: 800, fontSize: 19, color: '#fff', letterSpacing: 2}}>LEARN VEXA</span>
  </div>
);
const CHAPTERS = E.chips.map((c) => c.t);
const NCH = E.chips.length;
const pmap = (x) => Math.min(1, Math.max(0, x / TOTAL));
const Progress = ({t}) => (
  <div style={{position: 'absolute', left: 0, bottom: 0, width: 1920, height: 6, background: 'rgba(0,0,0,0.25)'}}>
    <div style={{height: 6, width: `${pmap(t) * 100}%`, background: `linear-gradient(90deg, ${TEAL}, ${BLUE})`}} />
    {CHAPTERS.map((c, i) => <div key={i} style={{position: 'absolute', left: `${pmap(c) * 100}%`, top: 0, width: 2, height: 6, background: 'rgba(255,255,255,0.7)'}} />)}
  </div>
);

export const Main = () => {
  const t = useCurrentFrame() / FPS;
  const S = E.stateAt(t);
  const tc = changeTime(t);
  const prevS = tc !== null ? E.stateAt(tc - 0.01) : null;
  const xa = tc !== null ? ramp(t, tc, tc + 0.35) : 1;
  const card = S.screen === 'card';
  const C = E.camAt(t);
  // cursor
  let cur = null;
  if (!card) {
    const m = E.mouseAt(t);
    const p = toOut(C, m);
    const press = E.pressAt(t) ? 1 : 0;
    let kind = 'arrow';
    if (S.crosshair) kind = 'cross';
    else if (S.painter) kind = 'brush';
    else if (S.screen === 'word' && !S.dd && !S.dlg && !S.backstage && m.y > 250 && m.y < 1000) {
      const L = layoutDoc(S, t);
      const onPane = (S.pane === 'nav' && m.x < 300) || (S.pane === 'editor' && m.x > 1540);
      const onPic = L.blocks.some((b) => b.b.type === 'pic' && m.x >= b.x && m.x <= b.x + b.w && m.y >= b.y && m.y <= b.y + b.h) || (S.doc.shapes || []).some((sh) => sh.kind === 'photo' && m.x >= L.g.x + sh.x && m.x <= L.g.x + sh.x + sh.w && m.y >= L.g.y + sh.y && m.y <= L.g.y + sh.y + sh.h);
      if (!onPane && !onPic && m.x > L.g.x + 20 && m.x < L.g.x + L.g.w - 20) kind = 'ibeam';
    }
    const sc = 1 + (C.s - 1) * 0.35;
    cur = <div style={{position: 'absolute', left: p.x, top: p.y, transform: `scale(${sc})`, transformOrigin: '0 0'}}>{kind === 'ibeam' ? <IBeam /> : kind === 'brush' ? <Brush press={press} /> : kind === 'cross' ? <Cross /> : <Arrow press={press} />}</div>;
  }
  return (
    <AbsoluteFill style={{background: NAVY}}>
      {prevS && xa < 1 && <AbsoluteFill><SceneAt S={prevS} t={t} /></AbsoluteFill>}
      <AbsoluteFill style={{opacity: xa}}><SceneAt S={S} t={t} /></AbsoluteFill>
      {!card && E.hls.map((h, i) => (t > h.t0 - 0.1 && t < h.t1 + 0.1 ? <Highlight key={i} h={h} C={C} t={t} /> : null))}
      {!card && E.clicks.map((c, i) => { if (t < c.t || t > c.t + 0.5) return null; const p = toOut(C, c.p); const u = ramp(t, c.t, c.t + 0.5, 0, 1, outE); return <div key={i} style={{position: 'absolute', left: p.x - 30 * u, top: p.y - 30 * u, width: 60 * u, height: 60 * u, borderRadius: '50%', border: `4px solid ${c.right ? '#FF7A45' : AMBER}`, background: 'rgba(255,200,69,0.22)', opacity: 1 - u}} />; })}
      {!card && E.callouts.map((c, i) => (t > c.t0 - 0.1 && t < c.t1 + 0.1 ? <Callout key={i} c={c} C={C} t={t} /> : null))}
      {S.overlayCard && CARDS[S.overlayCard] && React.createElement(CARDS[S.overlayCard], {t, B, overlay: true})}
      {cur}
      <Chip t={t} low={S.screen === 'card'} />
      <Badge t={t} />
      <Keycaps t={t} />
      <Watermark card={card || S.overlayCard} />

      <Progress t={t} />
    </AbsoluteFill>
  );
};
