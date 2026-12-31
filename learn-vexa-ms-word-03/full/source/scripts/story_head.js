import {createEngine, typingTimes, focus, FULL, R, resolveRect} from './engine';
import {layoutDoc} from './doc';
import {RIBBONS, tabRect} from './ui';
import {DD} from './overlays';
import BEATS from './beats.json';

export const S0 = {
  screen: 'card', card: 'hook',
  tab: 'Home', ctxTabs: [], dd: null, dd2: null, ddChecked: {}, dlg: null, dlgVals: {}, dlgFocus: null,
  pane: null, navQ: '', editorDone: false, backstage: null, bsVals: {},
  doc: {blocks: [], shapes: []},
  page: {margins: 'normal', orient: 'portrait', size: 'A4', border: null, watermark: null, pageNumber: false},
  header: null, hfEdit: null, title: 'Document1 - Word',
  sel: null, caret: null, findQ: null, painter: false, scroll: 0, scrollAnim: null,
  menu: null, splash: null, active: {}, rv: {fontName: 'Calibri (Body)', fontSize: '11'},
  ctxMenu: null, wordOpen: false, pdfOpen: false, overlayCard: null,
};

const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const blk = (S, id) => S.doc.blocks.find((b) => b.id === id);
const grp = (tab, label) => { const g = RIBBONS[tab].groups.find((x) => x.label === label); return R(g.x, 92, g.w, 124); };
const rbR = (tab, id) => RIBBONS[tab].items.find((i) => i.id === id);

export function buildStory(TL) {
  const E = createEngine(S0);
  const set = E.set;
  const hiText = Object.fromEntries(BEATS.map((b) => [b.id, b.hi]));
  const B = (id) => { const x = TL.beats[id]; if (!x) throw new Error('beat ' + id); return {s: x.s, d: x.d, e: x.s + x.d, n: x.n, at: (f) => x.s + f * x.d}; };
  // time of a word inside a beat (char-proportional)
  const W = (id, word, after = false) => {
    const b = B(id); const txt = hiText[id] || '';
    const i = txt.indexOf(word);
    if (i < 0) throw new Error(`word ${word} not in ${id}`);
    return b.at(Math.min(0.98, (i + (after ? word.length : 0)) / txt.length));
  };
  const chip = (id, num, title) => E.chip(B(id).s, num, title);
  const card = (t, name) => set(t, (S) => { S.screen = 'card'; S.card = name; });
  const cam = (t, r, s = 1.8, dur = 0.7) => E.camTo(t, r ? focus(r, s) : FULL, dur);
  const camXY = (t, x, y, s, dur = 0.7) => E.camTo(t, {x, y, s}, dur);
  const full = (t, dur = 0.7) => E.camTo(t, FULL, dur);
  const call = (t0, t1, title, target, opt) => E.callout(t0, t1, title, target, opt);
  const hl = (t0, t1, target, opt) => E.hl(t0, t1, target, opt);
  const keys = (t, k, dur) => E.keys(t, k, dur);

  // --------------------------------------------------- doc helpers
  const insertBlock = (S, b, where) => {
    if (!where) { S.doc.blocks.push(b); return; }
    const [mode, id] = where.split(':');
    const i = S.doc.blocks.findIndex((x) => x.id === id);
    S.doc.blocks.splice(mode === 'after' ? i + 1 : i, 0, b);
  };
  const typeP = (t, pid, text, cps = 9, opt = {}) => {
    const times = typingTimes(text, cps, hash(pid + text));
    set(t, (S) => {
      let b = blk(S, pid);
      if (!b) { b = {id: pid, type: 'p', text: '', style: {...(opt.style || {})}, marks: [], squig: opt.squig || []}; insertBlock(S, b, opt.where); }
      const base = b.text.length;
      b.text += text; b.typing = {t0: t, times, base};
      S.caret = {pid}; S.sel = null;
    });
    const end = t + times[times.length - 1] + 0.06;
    set(end, (S) => { const b = blk(S, pid); if (b) delete b.typing; });
    E.keysfx(t, times);
    return end;
  };
  // type several paragraphs separated by Enter
  const typeSeq = (t, items, cps = 9) => {
    let tt = t;
    items.forEach(([pid, text, opt], i) => {
      if (i > 0) { E.sfx.push({t: tt, k: 'key'}); tt += 0.22; }
      tt = text ? typeP(tt, pid, text, cps, opt || {}) : (set(tt, (S) => { if (!blk(S, pid)) insertBlock(S, {id: pid, type: 'p', text: '', style: {...((opt || {}).style || {})}, marks: []}, (opt || {}).where); S.caret = {pid}; }), tt + 0.05);
    });
    return tt;
  };
  const caretAt = (t, pid, pos) => set(t, (S) => { S.sel = null; S.caret = {pid, pos}; });
  const clickText = (t, pid, idx) => { E.click(t, `txt:${pid}:${idx}`); caretAt(t, pid, idx === 'end' ? undefined : idx === 'start' ? 0 : idx); };
  const selRange = (t0, t1, ranges, mouse = true) => {
    if (mouse) { const a = ranges[0], z = ranges[ranges.length - 1]; E.drag(t0, t1, `txt:${a.pid}:${a.a}`, `txt:${z.pid}:${z.b}`); }
    set(t0, (S) => { S.sel = {ranges: ranges.map((r) => ({...r})), t0, t1}; S.caret = null; });
  };
  const selPara = (t0, t1, pid, mouse = true) => set(t0 - 0.001, (S) => {}) || (() => {
    // resolve full paragraph length at call time via state lookup in event
    E.mouse.push({t: t0, target: `txt:${pid}:start`, kind: 'down'});
    E.mouse.push({t: t1, target: `txt:${pid}:end`, kind: 'up', drag: true});
    E.sfx.push({t: t0, k: 'click'}, {t: t1, k: 'release'});
    set(t0, (S) => { const b = blk(S, pid); S.sel = {ranges: [{pid, a: 0, b: b.text.length}], t0, t1}; S.caret = null; });
  })();
  const selParas = (t0, t1, pids) => {
    E.mouse.push({t: t0, target: `txt:${pids[0]}:start`, kind: 'down'});
    E.mouse.push({t: t1, target: `txt:${pids[pids.length - 1]}:end`, kind: 'up', drag: true});
    E.sfx.push({t: t0, k: 'click'}, {t: t1, k: 'release'});
    set(t0, (S) => { S.sel = {ranges: pids.filter((p) => blk(S, p)).map((pid) => ({pid, a: 0, b: blk(S, pid).text.length})), t0, t1}; S.caret = null; });
  };
  const selWord = (t0, t1, pid, word) => {
    E.mouse.push({t: t0, target: (S) => `txt:${pid}:${blk(S, pid).text.indexOf(word)}`, kind: 'down'});
    E.mouse.push({t: t1, target: (S) => `txt:${pid}:${blk(S, pid).text.indexOf(word) + word.length}`, kind: 'up', drag: true});
    E.sfx.push({t: t0, k: 'click'}, {t: t1, k: 'release'});
    set(t0, (S) => { const i = blk(S, pid).text.indexOf(word); S.sel = {ranges: [{pid, a: i, b: i + word.length}], t0, t1}; S.caret = null; });
  };
  const fmt = (t, st) => set(t, (S) => {
    if (!S.sel) return;
    for (const r of S.sel.ranges) {
      const b = blk(S, r.pid);
      if (r.a === 0 && r.b >= b.text.length) b.style = {...b.style, ...st};
      else b.marks.push({a: r.a, b: r.b, st});
    }
  });
  const paraStyle = (t, pids, st) => set(t, (S) => { pids.forEach((p) => { const b = blk(S, p); b.style = {...b.style, ...st}; }); });
  const active = (t, patch) => set(t, (S) => { S.active = {...S.active, ...patch}; });
  const rv = (t, patch) => set(t, (S) => { S.rv = {...S.rv, ...patch}; });
  const openDD = (t, name, arg) => set(t, (S) => { S.dd = {name, arg}; S.ddChecked = {}; });
  const checkDD = (t, ids) => set(t, (S) => { S.ddChecked = Object.fromEntries(ids.map((i) => [i, true])); });
  const closeDD = (t) => set(t, (S) => { S.dd = null; S.dd2 = null; S.ddChecked = {}; });
  const tab = (t, name, click = true) => { if (click) E.click(t, 'tab:' + name); set(t, (S) => { S.tab = name; S.dd = null; }); };
  const rb = (t, id) => E.click(t, 'rb:' + id);
  const scrollTo = (t0, t1, y) => set(t0, (S) => { const from = S.scrollAnim ? S.scrollAnim.to : S.scroll; S.scroll = from; S.scrollAnim = {t0, t1, from, to: y}; });
  // scroll so the bottom of the content (plus `extra` px still to come) is visible
  const scrollShow = (t0, t1, extra = 0, bottom = 930) => set(t0, (S, tt) => {
    const from = S.scrollAnim ? S.scrollAnim.to : S.scroll; S.scroll = from;
    const L = layoutDoc(S, tt + 99);
    const to = Math.max(0, from + (L.endY + extra - bottom));
    S.scrollAnim = {t0, t1, from, to};
  });
  const dlg = (t, name, vals) => set(t, (S) => { S.dlg = name; S.dlgVals = {...(vals || {})}; S.dlgFocus = null; S.dd = null; });
  const dlgType = (t, field, text, cps = 10) => {
    const times = typingTimes(text, cps, hash(field + text));
    set(t, (S) => { S.dlgVals[field] = {text, t0: t, times}; S.dlgFocus = field; });
    E.keysfx(t, times);
    return t + times[times.length - 1] + 0.1;
  };
  const closeDlg = (t) => set(t, (S) => { S.dlg = null; S.dlgFocus = null; });
  const ff = (t0, t1, label = '3x Speed') => E.badge(t0, t1, label);
  E.need = {};
  // require that an action ending at t finishes before beat `id` starts (records missing pad for the beat before it)
  const need = (id, t, margin = 0.25) => { const ov = t + margin - B(id).s; if (ov > 0) E.need[id] = Math.max(E.need[id] || 0, ov); };
