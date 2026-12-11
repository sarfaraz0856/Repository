import React from 'react';
import {fontCss, SEGOE, WBLUE} from './ui';

export const Z = 1.3; // document zoom (130%)
export const PT = (pt) => pt * (96 / 72) * Z;
export const DEFAULT_STYLE = {font: 'Calibri', size: 11, bold: false, italic: false, underline: false, color: '#111111', hl: null, align: 'left', list: null, ls: 1.08, after: 8};

// ------------------------------------------------------------------ measurement
let ctx = null;
const cache = new Map();
const fontString = (st) => {
  const f = fontCss(st.font);
  const w = st.bold ? (f.weight >= 700 ? 900 : 700) : f.weight;
  return `${st.italic ? 'italic ' : ''}${w} ${PT(st.size).toFixed(2)}px "${f.family}"`;
};
export const measure = (text, st) => {
  const fs = fontString(st);
  const key = fs + '|' + text;
  if (cache.has(key)) return cache.get(key);
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  ctx.font = fs;
  const w = ctx.measureText(text).width;
  cache.set(key, w);
  return w;
};

// ------------------------------------------------------------------ page geometry
export const pageGeom = (S) => {
  const P = S.page;
  const land = P.orient === 'landscape';
  const w = (land ? 1123 : 794) * Z, h = (land ? 794 : 1123) * Z;
  const cx = S.pane === 'nav' ? 300 + (1920 - 300) / 2 : S.pane === 'editor' ? (1920 - 380) / 2 : 960;
  const m = (P.margins === 'narrow' ? 48 : 96) * Z;
  const x = Math.round(cx - w / 2), y = 262 - (S.scroll || 0);
  return {x, y, w, h, ml: m, mr: m, mt: m, mb: m, cx: x + m, cw: w - 2 * m};
};

// ------------------------------------------------------------------ helpers on state
export const visibleLen = (b, t) => {
  if (!b.typing) return b.text.length;
  const {t0, times, base} = b.typing;
  let n = 0;
  for (const tt of times) { if (t0 + tt <= t) n++; else break; }
  return Math.min(b.text.length, base + n);
};
const styleAt = (b, i) => {
  let st = {...DEFAULT_STYLE, ...b.style};
  for (const m of b.marks || []) if (i >= m.a && i < m.b) st = {...st, ...m.st};
  return st;
};
const sameRun = (a, b) => a.font === b.font && a.size === b.size && a.bold === b.bold && a.italic === b.italic && a.underline === b.underline && a.color === b.color && a.hl === b.hl;

// ------------------------------------------------------------------ paragraph layout
function layoutPara(b, t, x0, width, listIndex) {
  const n = visibleLen(b, t);
  const ip = b.inline && (b.inline.reveal === undefined || t >= b.inline.reveal) ? b.inline : null;
  const ipw = ip ? ip.w + 6 : 0;
  const text = b.text.slice(0, n);
  const base = {...DEFAULT_STYLE, ...b.style};
  const indent = base.list ? 62 * (Z / 1.3) * 1.3 / 1.3 * 1 : 0;
  const tx = x0 + (base.list ? 0.5 * 96 * Z : 0);
  const avail = width - (base.list ? 0.5 * 96 * Z : 0);
  // tokens: words incl. trailing space
  const tokens = [];
  const re = /\S+\s*|\s+/g;
  let m;
  while ((m = re.exec(text))) tokens.push({a: m.index, b: m.index + m[0].length});
  const tokW = (a, b2) => {
    let w = 0, i = a;
    while (i < b2) {
      const st = styleAt(b, i);
      let j = i + 1;
      while (j < b2 && sameRun(styleAt(b, j), st)) j++;
      w += measure(text.slice(i, j), st);
      i = j;
    }
    return w;
  };
  const lines = [];
  let cur = {a: 0, b: 0, w: 0};
  for (const tk of tokens) {
    const word = text.slice(tk.a, tk.b);
    const trimmed = word.replace(/\s+$/, '');
    const wFull = tokW(tk.a, tk.b), wTrim = tokW(tk.a, tk.a + trimmed.length);
    if (cur.b > cur.a && cur.w + wTrim > avail - (lines.length ? 0 : ipw)) { lines.push(cur); cur = {a: tk.a, b: tk.a, w: 0}; }
    cur.b = tk.b; cur.w += wFull;
  }
  lines.push(cur);
  const maxSize = Math.max(base.size, ...(b.marks || []).filter((mk) => mk.st.size).map((mk) => mk.st.size));
  const lh0 = PT(maxSize) * 1.22 * base.ls;
  return lines.map((ln, li) => {
    const lead = li === 0 ? ipw : 0;
    const lh = li === 0 && ip ? Math.max(lh0, ip.h + 4) : lh0;
    const lineText = text.slice(ln.a, ln.b);
    const trimmedLen = lineText.replace(/\s+$/, '').length;
    const contentW = tokW(ln.a, ln.a + trimmedLen);
    let off = 0, extra = 0;
    const last = li === lines.length - 1;
    const av = avail - lead;
    if (base.align === 'center') off = (av - contentW) / 2;
    else if (base.align === 'right') off = av - contentW;
    else if (base.align === 'justify' && !last) { const sp = (lineText.slice(0, trimmedLen).match(/ /g) || []).length; extra = sp ? (av - contentW) / sp : 0; }
    // char x positions
    const xs = [];
    let x = tx + off + lead;
    let i = ln.a;
    while (i <= ln.b) {
      xs.push(x);
      if (i === ln.b) break;
      const ch = text[i];
      x += measure(ch === ' ' ? ' ' : ch, styleAt(b, i));
      if (ch === ' ' && i < ln.a + trimmedLen) x += extra;
      i++;
    }
    // more accurate: recompute xs by run widths for prefix (kerning ignored, fine)
    const runs = [];
    i = ln.a;
    while (i < ln.b) {
      const st = styleAt(b, i);
      let j = i + 1;
      while (j < ln.b && sameRun(styleAt(b, j), st)) j++;
      runs.push({a: i, b: j, st, x: xs[i - ln.a], text: text.slice(i, j)});
      i = j;
    }
    return {a: ln.a, b: ln.b, xs, runs, lh, extra, li, tx, th: lh0, tdy: lh - lh0, ip: li === 0 ? ip : null};
  });
}

export function layoutDoc(S, t) {
  const g = pageGeom(S);
  const out = {g, blocks: []};
  let y = g.y + g.mt;
  let listN = 0;
  const blocks = S.doc.blocks;
  blocks.forEach((b, bi) => {
    if (b.hidden) return;
    if (b.type === 'p') {
      const base = {...DEFAULT_STYLE, ...b.style};
      if (base.list) listN++; else listN = 0;
      if (base.before) y += PT(base.before);
      const lines = layoutPara(b, t, g.cx, g.cw, listN);
      const pl = {b, y, lines, listN, base};
      lines.forEach((ln) => { ln.y = y; y += ln.lh; });
      if (base.bdrB) { pl.bdrY = y + 3; y += 7; }
      const next = blocks[bi + 1];
      const contextual = base.list && next && next.type === 'p' && next.style && next.style.list;
      y += contextual ? 0 : PT(base.after ?? 8);
      pl.h = y - pl.y;
      out.blocks.push(pl);
    } else if (b.type === 'table') {
      const rh = PT(11) * 1.22 * 1.08 + 12;
      const vis = b.reveal === undefined ? 1 : Math.max(0, Math.min(1, (t - b.reveal) / 0.25));
      const cws = (b.colW || Array(b.cols).fill(1 / b.cols)).map((f) => f * g.cw);
      const cxs = cws.reduce((a, w, i) => [...a, a[i] + w], [0]);
      const pl = {b, y, rh, cw: g.cw / b.cols, cws, cxs, x: g.cx, w: g.cw, vis};
      y += rh * b.rows + PT(8);
      out.blocks.push(pl);
    } else if (b.type === 'pic') {
      let w = b.w;
      if (b.resize && t >= b.resize.t0) { const p = Math.min(1, (t - b.resize.t0) / (b.resize.t1 - b.resize.t0)); w = b.resize.w0 + (b.resize.w1 - b.resize.w0) * p; }
      const h = w * 0.62;
      const pl = {b, y, x: g.cx, w, h};
      y += h + PT(8);
      out.blocks.push(pl);
    }
  });
  out.endY = y;
  return out;
}

// character position lookup (for cursor targeting)
export function charPos(L, pid, idx) {
  const pl = L.blocks.find((x) => x.b.id === pid);
  if (!pl || !pl.lines) return null;
  for (const ln of pl.lines) {
    if (idx >= ln.a && (idx < ln.b || ln === pl.lines[pl.lines.length - 1])) {
      const k = Math.min(idx - ln.a, ln.xs.length - 1);
      return {x: ln.xs[k], y: ln.y + (ln.tdy || 0), h: ln.th || ln.lh};
    }
  }
  const ln = pl.lines[pl.lines.length - 1];
  return {x: ln.xs[ln.xs.length - 1], y: ln.y + (ln.tdy || 0), h: ln.th || ln.lh};
}
export function cellPos(L, tid, r, c) {
  const pl = L.blocks.find((x) => x.b.id === tid);
  if (!pl) return null;
  return {x: pl.x + pl.cxs[c] + 8, y: pl.y + r * pl.rh, w: pl.cws[c], h: pl.rh};
}

// ------------------------------------------------------------------ rendering
const Squiggle = ({x, y, w, kind}) => kind === 'grammar'
  ? <div style={{position: 'absolute', left: x, top: y, width: w, height: 5, borderTop: '1.5px solid #2b6cc4', borderBottom: '1.5px solid #2b6cc4'}} />
  : <svg style={{position: 'absolute', left: x, top: y}} width={w} height={6}><path d={`M0 3 ${Array.from({length: Math.ceil(w / 4)}).map((_, i) => `L${i * 4 + 2} ${i % 2 ? 1 : 5}`).join(' ')}`} stroke="#e3242b" strokeWidth="1.4" fill="none" /></svg>;

const runStyle = (st) => {
  const f = fontCss(st.font);
  return {fontFamily: `"${f.family}"`, fontWeight: st.bold ? (f.weight >= 700 ? 900 : 700) : f.weight, fontStyle: st.italic ? 'italic' : 'normal', fontSize: PT(st.size), color: st.color, textDecoration: st.underline ? 'underline' : 'none', textUnderlineOffset: 3, background: st.hl || 'transparent', whiteSpace: 'pre'};
};

export const PicArt = ({w, h}) => (
  <svg width={w} height={h} viewBox="0 0 300 186" preserveAspectRatio="none" style={{display: 'block'}}>
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ec5ff" /><stop offset="1" stopColor="#e3f1ff" /></linearGradient></defs>
    <rect width="300" height="186" fill="url(#sky)" />
    <rect x="0" y="130" width="300" height="56" fill="#c9b79c" />
    <rect x="70" y="52" width="160" height="96" rx="6" fill="#2b2f3a" />
    <rect x="78" y="60" width="144" height="80" rx="2" fill="#fff" />
    <rect x="78" y="60" width="144" height="12" fill={WBLUE} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="90" y={80 + i * 11} width={[110, 96, 118, 80, 100][i]} height="4" rx="2" fill="#c6d3ee" />)}
    <path d="M50 150h200l14 16H36z" fill="#3a3f4b" />
    <circle cx="260" cy="40" r="16" fill="#ffd54a" />
    <rect x="14" y="96" width="38" height="44" rx="4" fill="#5aa469" /><rect x="28" y="140" width="10" height="10" fill="#8a6d2b" />
  </svg>
);

// animated geometry of a floating picture: sh.mv = {t0,t1,x0,y0}, sh.rs = {t0,t1,w0,h0}
export const shapeBox = (sh, t) => {
  const e = (u) => u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  let {x, y, w, h} = sh;
  if (sh.mv && t < sh.mv.t1) { const u = e(Math.max(0, (t - sh.mv.t0) / (sh.mv.t1 - sh.mv.t0))); x = sh.mv.x0 + (x - sh.mv.x0) * u; y = sh.mv.y0 + (y - sh.mv.y0) * u; }
  if (sh.rs && t < sh.rs.t1) { const u = e(Math.max(0, (t - sh.rs.t0) / (sh.rs.t1 - sh.rs.t0))); w = sh.rs.w0 + (w - sh.rs.w0) * u; h = sh.rs.h0 + (h - sh.rs.h0) * u; }
  return {x, y, w, h, bc: sh.border && t >= (sh.border.t0 ?? -9) ? sh.border.color : null, bw: sh.border ? sh.border.w : 0};
};
// passport-style photo (illustrated, not a real person)
export const PhotoArt = ({w, h}) => (
  <svg width={w} height={h} viewBox="0 0 140 180" preserveAspectRatio="none" style={{display: 'block'}}>
    <defs><linearGradient id="pbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe9f7" /><stop offset="1" stopColor="#b9cde9" /></linearGradient></defs>
    <rect width="140" height="180" fill="url(#pbg)" />
    <path d="M18 180c2-34 22-50 52-50s50 16 52 50z" fill="#1F3864" />
    <path d="M56 132l14 22 14-22z" fill="#fff" />
    <rect x="61" y="104" width="18" height="24" rx="6" fill="#d9a27e" />
    <path d="M40 72c0-30 14-44 30-44s30 14 30 44c0 22-6 40-10 48l-40 0c-4-8-10-26-10-48z" fill="#2b1d16" />
    <ellipse cx="70" cy="80" rx="22" ry="27" fill="#e3b28f" />
    <path d="M46 70c4-20 16-28 26-28 12 0 22 8 24 26-10-2-22-8-30-16-4 8-12 14-20 18z" fill="#2b1d16" />
    <ellipse cx="62" cy="80" rx="2.4" ry="2" fill="#3a2a22" /><ellipse cx="78" cy="80" rx="2.4" ry="2" fill="#3a2a22" />
    <path d="M64 94c4 3 8 3 12 0" stroke="#a5614a" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

const Star = ({w, h, fill}) => {
  const pts = Array.from({length: 10}).map((_, i) => { const r = i % 2 ? 0.42 : 1; const a = -Math.PI / 2 + i * Math.PI / 5; return `${50 + 50 * r * Math.cos(a)},${50 + 50 * r * Math.sin(a)}`; }).join(' ');
  return <svg width={w} height={h} viewBox="0 0 100 100" preserveAspectRatio="none" style={{overflow: 'visible'}}><polygon points={pts} fill={fill} stroke="#2F5496" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg>;
};
const Handles = ({x, y, w, h, rot}) => {
  const pts = [[0, 0], [0.5, 0], [1, 0], [1, 0.5], [1, 1], [0.5, 1], [0, 1], [0, 0.5]];
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: '1px solid #5b8bd6', boxSizing: 'border-box'}} />
      {pts.map(([a, b], i) => <div key={i} style={{position: 'absolute', left: x + a * w - 6, top: y + b * h - 6, width: 12, height: 12, borderRadius: '50%', background: '#fff', border: '1.5px solid #5b8bd6', boxSizing: 'border-box'}} />)}
      {rot && <div style={{position: 'absolute', left: x + w / 2 - 9, top: y - 34, width: 18, height: 18, borderRadius: '50%', border: '2px solid #5b8bd6', borderLeftColor: 'transparent', background: '#fff', boxSizing: 'border-box'}} />}
    </>
  );
};

export const findMatches = (text, q) => {
  if (!q) return [];
  const out = [];
  const lt = text.toLowerCase(), lq = q.toLowerCase();
  let i = lt.indexOf(lq);
  while (i >= 0) { out.push([i, i + q.length]); i = lt.indexOf(lq, i + 1); }
  return out;
};

export const Page = ({S, t, L}) => {
  const {g} = L;
  const P = S.page;
  const hfEdit = S.hfEdit;
  const bodyOpacity = hfEdit ? 0.45 : 1;
  const sel = S.sel;
  let selProg = 1;
  if (sel && sel.t0 !== undefined) selProg = Math.max(0, Math.min(1, (t - sel.t0) / Math.max(0.01, sel.t1 - sel.t0)));
  const caretOn = S.caret && !sel && Math.floor(t * 1.9) % 2 === 0;
  const els = [];
  // selection rects
  const selRanges = [];
  if (sel) {
    const ranges = sel.ranges || [{pid: sel.pid, a: sel.a, b: sel.b}];
    const total = ranges.reduce((s, r) => s + (r.b - r.a), 0);
    let budget = total * selProg;
    for (const r of ranges) { const take = Math.min(r.b - r.a, budget); budget -= take; if (take > 0) selRanges.push({...r, b: r.a + take}); }
  }
  L.blocks.forEach((pl) => {
    const b = pl.b;
    if (b.type === 'p') {
      const matches = S.findQ ? findMatches(b.text.slice(0, visibleLen(b, t)), S.findQ) : [];
      pl.lines.forEach((ln) => {
        // list marker
        if (ln.li === 0 && pl.base.list) {
          const mk = pl.base.list === 'bullet' ? '•' : pl.base.list === 'number' ? `${pl.listN}.` : pl.base.list;
          const sym = pl.base.list !== 'bullet' && pl.base.list !== 'number';
          els.push(<div key={b.id + 'mk'} style={{position: 'absolute', left: g.cx + 0.25 * 96 * Z, top: ln.y, height: ln.lh, display: 'flex', alignItems: 'center', ...runStyle({...pl.base, bold: false, italic: false, underline: false, hl: null}), fontSize: PT(pl.base.size) * (pl.base.list === 'bullet' ? 1.1 : sym ? 0.95 : 1), ...(sym ? {fontFamily: '"DejaVu Sans"', fontWeight: 400, color: pl.base.listColor || '#111'} : {})}}>{mk}</div>);
        }
        // selection
        for (const r of selRanges) {
          if (r.pid !== b.id) continue;
          const a = Math.max(r.a, ln.a), e = Math.min(r.b, ln.b);
          if (e > a) els.push(<div key={b.id + 'sel' + ln.li + r.a} style={{position: 'absolute', left: ln.xs[a - ln.a], top: ln.y + (ln.tdy || 0), width: ln.xs[e - ln.a] - ln.xs[a - ln.a], height: ln.th || ln.lh, background: 'rgba(150,185,240,0.55)'}} />);
        }
        for (const [a0, e0] of matches) {
          const a = Math.max(a0, ln.a), e = Math.min(e0, ln.b);
          if (e > a) els.push(<div key={b.id + 'f' + a0 + ln.li} style={{position: 'absolute', left: ln.xs[a - ln.a], top: ln.y + (ln.tdy || 0) + 2, width: ln.xs[e - ln.a] - ln.xs[a - ln.a], height: (ln.th || ln.lh) - 4, background: '#ffef00'}} />);
        }
        ln.runs.forEach((rn, ri) => {
          els.push(<div key={b.id + 'r' + ln.li + '_' + ri} style={{position: 'absolute', left: rn.x, top: ln.y + (ln.tdy || 0), height: ln.th || ln.lh, display: 'flex', alignItems: 'center', ...runStyle(rn.st), wordSpacing: ln.extra || 0, opacity: bodyOpacity}}>{rn.text}</div>);
        });
        // squiggles
        for (const sq of b.squig || []) {
          const i0 = b.text.indexOf(sq.w);
          if (i0 < 0 || i0 + sq.w.length > visibleLen(b, t)) continue;
          const a = Math.max(i0, ln.a), e = Math.min(i0 + sq.w.length, ln.b);
          if (e > a) els.push(<Squiggle key={b.id + 'sq' + sq.w + ln.li} x={ln.xs[a - ln.a]} y={ln.y + (ln.tdy || 0) + (ln.th || ln.lh) * 0.82} w={ln.xs[e - ln.a] - ln.xs[a - ln.a]} kind={sq.kind} />);
        }
      });
      const ln0 = pl.lines[0];
      if (ln0 && ln0.ip) els.push(<div key={b.id + 'ip'} style={{position: 'absolute', left: g.cx, top: ln0.y + 2, opacity: Math.min(1, Math.max(0, (t - (ln0.ip.reveal ?? -9)) / 0.3)) * bodyOpacity}}><PhotoArt w={ln0.ip.w} h={ln0.ip.h} />{ln0.ip.selected && <Handles x={0} y={0} w={ln0.ip.w} h={ln0.ip.h} rot />}</div>);
      if (pl.base.bdrB) els.push(<div key={b.id + 'bdr'} style={{position: 'absolute', left: g.cx - 6, top: pl.bdrY, width: g.cw + 12, height: 0, borderTop: `${pl.base.bdrB.w || 1.5}px solid ${pl.base.bdrB.color || '#111'}`, opacity: bodyOpacity}} />);
      if (caretOn && S.caret.pid === b.id) {
        const len = visibleLen(b, t);
        const pos = S.caret.pos === undefined ? len : Math.min(S.caret.pos, len);
        const cp = charPos(L, b.id, pos) || {x: g.cx, y: pl.y, h: PT(11) * 1.3};
        els.push(<div key="caret" style={{position: 'absolute', left: cp.x, top: cp.y + 3, width: 2, height: cp.h - 6, background: '#111'}} />);
      }
    } else if (b.type === 'table') {
      const hdr = b.style === 'grid' ? '#4472C4' : null;
      const nob = b.borders === 'none';
      for (let r = 0; r < b.rows; r++) for (let c = 0; c < b.cols; c++) {
        const cell = (b.cells[r] || [])[c] || '';
        let shown = cell;
        const ty = b.typing && b.typing[`${r},${c}`];
        if (ty) { let k = 0; for (const tt of ty.times) { if (ty.t0 + tt <= t) k++; } shown = cell.slice(0, k); }
        const bg = hdr ? (r === 0 ? hdr : r % 2 ? '#D9E2F3' : '#fff') : 'transparent';
        const bdr = nob ? (S.print ? '1px solid transparent' : '1px dashed #9db9e6') : `1px solid ${hdr ? '#8EAADB' : '#000'}`;
        els.push(<div key={b.id + r + '_' + c} style={{position: 'absolute', left: pl.x + pl.cxs[c], top: pl.y + r * pl.rh, width: pl.cws[c] + (c ? 1 : 0), height: pl.rh + (r ? 1 : 0), border: bdr, boxSizing: 'border-box', marginLeft: c ? -1 : 0, marginTop: r ? -1 : 0, background: bg, display: 'flex', alignItems: 'center', paddingLeft: 8, opacity: pl.vis * bodyOpacity, ...runStyle({...DEFAULT_STYLE, bold: hdr ? r === 0 : (r === 0 && b.boldHeader) || (c === 0 && b.boldCol0), color: hdr && r === 0 ? '#fff' : '#111'}), background: bg}}>
          {S.findQ ? (() => { const ms = findMatches(shown, S.findQ); if (!ms.length) return shown; const [a, e] = ms[0]; return <>{shown.slice(0, a)}<span style={{background: '#ffef00'}}>{shown.slice(a, e)}</span>{shown.slice(e)}</>; })() : shown}
        </div>);
      }
      if (b.allSel) els.push(<div key={b.id + 'as'} style={{position: 'absolute', left: pl.x, top: pl.y, width: pl.w, height: pl.rh * b.rows, background: 'rgba(150,185,240,0.45)'}} />);
      if (b.selected) els.push(<div key={b.id + 'hdl'} style={{position: 'absolute', left: pl.x - 20, top: pl.y - 20, width: 16, height: 16, border: '1px solid #666', background: '#fff', fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✥</div>);
    } else if (b.type === 'pic') {
      els.push(<div key={b.id} style={{position: 'absolute', left: pl.x, top: pl.y, opacity: (b.reveal === undefined ? 1 : Math.min(1, Math.max(0, (t - b.reveal) / 0.3))) * bodyOpacity}}><PicArt w={pl.w} h={pl.h} /></div>);
      if (b.selected) els.push(<Handles key={b.id + 'h'} x={pl.x} y={pl.y} w={pl.w} h={pl.h} rot />);
    }
  });
  // shapes
  for (const sh of S.doc.shapes || []) {
    let p = 1;
    if (sh.grow) p = Math.max(0, Math.min(1, (t - sh.grow.t0) / (sh.grow.t1 - sh.grow.t0)));
    if (sh.grow && t < sh.grow.t0) continue;
    const w = Math.max(2, sh.w * p), h = Math.max(2, sh.h * p);
    if (sh.kind === 'photo') {
      const q = shapeBox(sh, t);
      els.push(<div key={sh.id} style={{position: 'absolute', left: g.x + q.x, top: g.y + q.y, opacity: bodyOpacity, boxShadow: q.bc ? `0 0 0 ${q.bw}px ${q.bc}` : 'none'}}><PhotoArt w={q.w} h={q.h} /></div>);
      if (sh.selected) els.push(<Handles key={sh.id + 'h'} x={g.x + q.x} y={g.y + q.y} w={q.w} h={q.h} rot />);
      if (sh.selected && sh.anchor) els.push(<div key={sh.id + 'an'} style={{position: 'absolute', left: g.cx - 26, top: g.y + g.mt + 4, fontSize: 18, color: '#555'}}>⚓</div>);
      continue;
    }
    els.push(<div key={sh.id} style={{position: 'absolute', left: g.x + sh.x, top: g.y + sh.y}}><Star w={w} h={h} fill={sh.fill} /></div>);
    if (sh.selected && p >= 1) els.push(<Handles key={sh.id + 'h'} x={g.x + sh.x} y={g.y + sh.y} w={w} h={h} rot />);
  }
  return (
    <>
      <div style={{position: 'absolute', left: g.x, top: g.y, width: g.w, height: g.h, background: '#fff', boxShadow: '0 1px 6px rgba(0,0,0,0.28)'}} />
      {P.border && <div style={{position: 'absolute', left: g.x + 32 * Z, top: g.y + 32 * Z, width: g.w - 64 * Z, height: g.h - 64 * Z, border: `${P.border.width || 4}px ${P.border.style || 'double'} ${P.border.color || '#1F3864'}`, boxSizing: 'border-box'}} />}
      {P.watermark && <div style={{position: 'absolute', left: g.x, top: g.y + g.h * 0.32, width: g.w, textAlign: 'center', transform: 'rotate(-45deg)', fontFamily: 'Carlito', fontSize: 130 * Z * (P.orient === 'landscape' ? 0.8 : 1), color: 'rgba(160,160,160,0.38)', fontWeight: 400, letterSpacing: 4, pointerEvents: 'none'}}>{P.watermark}</div>}
      {/* header & footer */}
      {(hfEdit === 'header' || hfEdit === 'footer') && <>
        <div style={{position: 'absolute', left: g.x, top: g.y + g.mt - 14, width: g.w, borderTop: '1.5px dashed #2b6cc4'}} />
        <div style={{position: 'absolute', left: g.x + 4, top: g.y + g.mt - 12, background: '#dbe6f7', color: '#2b6cc4', fontSize: 13, padding: '2px 8px', fontFamily: SEGOE}}>Header</div>
        <div style={{position: 'absolute', left: g.x, top: g.y + g.h - g.mb + 14, width: g.w, borderTop: '1.5px dashed #2b6cc4'}} />
        <div style={{position: 'absolute', left: g.x + 4, top: g.y + g.h - g.mb - 10, background: '#dbe6f7', color: '#2b6cc4', fontSize: 13, padding: '2px 8px', fontFamily: SEGOE}}>Footer</div>
      </>}
      {S.header && (() => {
        let txt = S.header.text;
        if (S.header.typing) { let k = 0; for (const tt of S.header.typing.times) if (S.header.typing.t0 + tt <= t) k++; txt = txt.slice(0, k); }
        return <div style={{position: 'absolute', left: g.cx, top: g.y + 48 * Z, height: PT(11) * 1.3, display: 'flex', alignItems: 'center', ...runStyle({...DEFAULT_STYLE, color: hfEdit ? '#111' : '#777', bold: !!S.header.bold})}}>{txt}{hfEdit === 'header' && Math.floor(t * 1.9) % 2 === 0 && <span style={{display: 'inline-block', width: 2, height: PT(11) * 1.1, background: '#111', marginLeft: 1}} />}</div>;
      })()}
      {P.pageNumber && <div style={{position: 'absolute', left: g.x, width: g.w, textAlign: 'center', top: g.y + g.h - 70 * Z, ...runStyle({...DEFAULT_STYLE, color: hfEdit ? '#111' : '#777'})}}>{S.hfEdit === 'footer' ? <span style={{background: '#e3e3e3'}}>1</span> : '1'}</div>}
      {els}
    </>
  );
};

export const Ruler = ({g}) => (
  <div style={{position: 'absolute', left: g.x, top: 226, width: g.w, height: 18, background: '#fff', borderBottom: '1px solid #ccc'}}>
    <div style={{position: 'absolute', left: 0, width: g.ml, height: 18, background: '#d4d4d4'}} />
    <div style={{position: 'absolute', right: 0, width: g.mr, height: 18, background: '#d4d4d4'}} />
    {Array.from({length: Math.floor(g.w / (Z * 37.8))}).map((_, i) => <div key={i} style={{position: 'absolute', left: g.ml + i * Z * 37.8, top: i % 2 ? 11 : 6, width: 1, height: i % 2 ? 4 : 8, background: '#888'}} />)}
  </div>
);

export const wordCount = (S) => {
  let w = 0, c = 0;
  for (const b of S.doc.blocks) {
    if (b.hidden) continue;
    const txt = b.type === 'p' ? b.text : b.type === 'table' ? b.cells.flat().join(' ') : '';
    const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    w += words; c += txt.replace(/\s/g, '').length;
  }
  return {w, c};
};
