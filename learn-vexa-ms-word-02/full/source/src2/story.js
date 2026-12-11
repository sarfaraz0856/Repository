import {createEngine, typingTimes, focus, FULL, R, resolveRect} from './engine';
import {layoutDoc} from './doc';
import {RIBBONS, tabRect} from './ui';
import {DD} from './overlays';
import BEATS from './beats.json';

export const S0 = {
  screen: 'card', card: 'hook', tplSet: null, pdfName: null,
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

  // ===================================================================== EP02 — PROFESSIONAL RESUME
  const BLUE2 = '#2F5496';
  const HEAD = {bold: true, size: 12, color: BLUE2, bdrB: {color: '#111', w: 1}, before: 12};
  const NS = {after: 0, ls: 1.0};
  const scrollTop = (t0, t1) => { scrollTo(t0, t1, 0); E.sfx.push({t: t0 + 0.02, k: 'scroll'}); };
  // scroll so that block `pid` sits near screen y `yScreen`
  const scrollToBlock = (t0, t1, pid, yScreen = 420) => {
    set(t0, (S, tt) => {
      const from = S.scrollAnim ? S.scrollAnim.to : S.scroll; S.scroll = from;
      const L = layoutDoc(S, tt + 99); const pl = L.blocks.find((x) => x.b.id === pid);
      const to = Math.max(0, from + (pl.y - yScreen));
      S.scrollAnim = {t0, t1, from, to};
    });
    E.sfx.push({t: t0 + 0.02, k: 'scroll'});
  };
  const newPara = (t, id, where, style = {}) => { set(t, (S) => { insertBlock(S, {id, type: 'p', text: '', style: {...style}, marks: []}, where); S.caret = {pid: id}; S.sel = null; }); E.sfx.push({t, k: 'key'}); };
  const insertTable = (t, at, id, rows, cols, extra = {}) => set(t, (S) => {
    S.dd = null;
    const i = S.doc.blocks.findIndex((x) => x.id === at);
    S.doc.blocks.splice(i, 0, {id, type: 'table', rows, cols, cells: Array.from({length: rows}, () => Array(cols).fill('')), reveal: t, ...extra});
    S.caret = null; S.ctxTabs = ['Table Design'];
  });
  // type table cells; returns end time
  const typeCells = (t, tid, rows, fastFrom = 1, slow = 10, fast = 30) => {
    let tc = t;
    rows.forEach((row, r) => row.forEach((txt, c) => {
      const isFast = r >= fastFrom;
      const times = typingTimes(txt, isFast ? fast : slow, hash(tid + r + '_' + c));
      const t0 = tc;
      set(t0, (S) => { const b = blk(S, tid); b.cells[r][c] = txt; b.typing = {...(b.typing || {}), [`${r},${c}`]: {t0, times}}; });
      E.keysfx(t0, times);
      tc = t0 + times[times.length - 1] + (isFast ? 0.12 : 0.3);
      if (!(r === rows.length - 1 && c === row.length - 1)) E.sfx.push({t: tc - 0.08, k: 'key'});
    }));
    return tc;
  };
  const gridPick = (tOpen, tPick, cols, rows) => {
    const path = [];
    for (let k = 1; k <= Math.max(cols, rows); k++) path.push([Math.min(k, cols), Math.min(k, rows)]);
    path.forEach(([c, r], i) => {
      const tt = tOpen + 0.25 + i * ((tPick - tOpen - 0.35) / path.length);
      E.move(tt, `dd:grid:${c}x${r}`);
      set(tt, (S) => { const ch = {}; for (let rr = 1; rr <= r; rr++) for (let cc = 1; cc <= c; cc++) ch[`grid:${cc}x${rr}`] = true; ch[`gridsize:${c}x${r}`] = true; S.ddChecked = ch; });
    });
    E.click(tPick, `dd:grid:${cols}x${rows}`);
  };

  // ===================================================================== INTRO (cards)
  card(0, 'hook');
  card(B('h2').s - 0.15, 'seconds');
  card(B('h4').s - 0.15, 'brand');
  card(B('h5').s - 0.2, 'agenda');
  card(B('w1').s - 0.2, 'what');
  chip('w1', 1, 'What is a Resume?');
  card(B('st1').s - 0.2, 'structure');
  chip('st1', 2, 'Resume Structure');

  // ===================================================================== 3. TEMPLATES
  chip('t1', 3, 'Ready-made Resume Templates');
  set(B('t1').s - 0.2, (S) => { S.screen = 'start'; S.wordOpen = true; });
  E.move(B('t1').at(0.3), {x: 900, y: 470});
  hl(B('t1').at(0.35), B('t1').e, R(320, 160, 1120, 280));
  E.move(B('t1').at(0.7), 'tpl:2');
  const tMT = W('t2', 'मोर') + 0.15;
  E.click(tMT, 'ss:moreTemplates');
  set(tMT + 0.1, (S) => { S.screen = 'templates'; });
  const tRL = W('t2', 'रिज़्यूम्स') + 0.2;
  E.move(tRL - 0.5, 'ss:resumesLink');
  hl(tRL - 0.4, tRL + 0.4, 'ss:resumesLink');
  E.click(tRL + 0.3, 'ss:resumesLink');
  set(tRL + 0.4, (S) => { S.tplSet = 'resumes'; });
  [0.1, 0.3, 0.5, 0.7].forEach((f, i) => E.move(B('t3').at(f), 'tpl:' + [0, 2, 3, 4][i]));
  call(B('t3').at(0.15), B('t3').e, 'READY-MADE RESUME DESIGNS', 'tpl:0', {dir: 'right'});
  const tHome = W('t4', 'ब्लैंक') - 0.1;
  E.click(tHome, {x: 125, y: 114});
  set(tHome + 0.1, (S) => { S.screen = 'start'; S.tplSet = null; });
  const tBlank = Math.max(tHome + 0.9, W('t4', 'बनाएंगे'));
  E.click(tBlank, 'ss:blank');
  call(tHome + 0.3, tBlank + 0.1, 'BLANK DOCUMENT', 'ss:blank', {dir: 'right'});
  set(tBlank + 0.25, (S) => { S.screen = 'word'; S.title = 'Document1 - Word'; S.doc.blocks = [{id: 'nm', type: 'p', text: '', style: {}, marks: []}]; S.caret = {pid: 'nm'}; });

  // ===================================================================== 4. PAGE SETUP
  chip('ps1', 4, 'Page Setup: Margins & Size');
  E.move(B('ps1').at(0.5), {x: 1400, y: 600});
  const tLay = W('ps2', 'लेआउट') + 0.1;
  tab(tLay, 'Layout');
  cam(tLay - 0.2, R(0, 50, 700, 170), 1.8);
  const tMg = W('ps2', 'मार्जिन्स') + 0.1;
  E.click(tMg, 'rb:margins');
  openDD(tMg + 0.05, 'margins'); checkDD(tMg + 0.05, ['mg:Normal']);
  cam(tMg + 0.1, R(10, 100, 380, 460), 1.6);
  E.move(W('ps2', 'क्लिक') + 0.2, 'dd:mg:Normal');
  const tNar = W('ps2', 'नैरो') + 0.15;
  E.click(tNar, 'dd:mg:Narrow');
  closeDD(tNar + 0.05); set(tNar + 0.05, (S) => { S.page.margins = 'narrow'; });
  full(tNar + 0.15);
  hl(B('ps3').at(0.05), B('ps3').e, 'pagebox:');
  call(B('ps3').at(0.1), B('ps3').e, 'NARROW = 1.27 cm', {x: 960, y: 330}, {dir: 'below'});
  E.move(B('ps3').at(0.3), {x: 1500, y: 640});
  const tSz = W('ps4', 'साइज़') + 0.1;
  E.click(tSz, 'rb:size');
  set(tSz + 0.05, (S) => { S.dd = {name: 'sizeL'}; S.ddChecked = {'sz:A4': true}; });
  cam(tSz - 0.2, R(150, 100, 320, 480), 1.6);
  E.move(W('ps4', 'ए') + 0.1, 'dd:sz:A4');
  call(W('ps4', 'ए'), B('ps4').e, 'A4  =  21 x 29.7 cm', 'dd:sz:A4', {dir: 'right'});
  E.click(B('ps4').e - 0.3, 'dd:sz:A4');
  closeDD(B('ps4').e - 0.25);
  full(B('ps4').e - 0.2);

  // ===================================================================== 5. NAME & CONTACT
  chip('nm1', 5, 'Name and Contact Details');
  tab(W('nm1', 'होम') + 0.1, 'Home');
  const tN0 = W('nm1', 'नाम') + 0.1;
  E.click(tN0 - 0.4, 'pagebox:', {off: [-300, -360]});
  caretAt(tN0 - 0.35, 'nm');
  let te = typeP(tN0, 'nm', 'PRIYA SHARMA', 9);
  E.move(tN0 + 0.4, {x: 1500, y: 700});
  need('nm2', te);
  // nm2 select + size 26
  const tSN = Math.max(te + 0.2, B('nm2').s);
  selPara(tSN, tSN + 0.5, 'nm');
  cam(tSN + 0.4, R(260, 90, 760, 420), 1.5);
  const tSzA = Math.max(tSN + 0.9, W('nm2', 'साइज़') + 0.1);
  E.click(tSzA, 'rb:fontSize', {off: [18, 0]});
  openDD(tSzA + 0.05, 'size'); checkDD(tSzA + 0.05, ['size:11']);
  E.move(tSzA + 0.5, 'dd:size:20');
  const t26 = Math.max(tSzA + 1.0, W('nm2', 'छब्बीस') + 0.2);
  E.click(t26, 'dd:size:26');
  closeDD(t26 + 0.05); fmt(t26 + 0.05, {size: 26}); rv(t26 + 0.05, {fontSize: '26'});
  call(t26 + 0.1, B('nm2').e, 'FONT SIZE 26', 'rb:fontSize', {dir: 'right'});
  // nm3 bold + color
  const tBo = W('nm3', 'बोल्ड');
  E.click(tBo, 'rb:bold'); fmt(tBo, {bold: true}); active(tBo, {bold: true});
  keys(tBo, ['Ctrl', 'B'], 1.1);
  const tFCa = W('nm3', 'कलर') - 0.2;
  E.click(tFCa, 'rb:fontColorArrow');
  openDD(tFCa + 0.05, 'fontColor');
  cam(tFCa - 0.2, R(520, 140, 360, 360), 1.7);
  E.move(W('nm3', 'डार्क') - 0.1, 'dd:th4_3');
  const tDB = W('nm3', 'चुन') + 0.1;
  E.click(tDB, 'dd:th4_4');
  closeDD(tDB + 0.05); fmt(tDB + 0.05, {color: BLUE2}); rv(tDB + 0.05, {fcBar: BLUE2});
  call(tDB + 0.1, B('nm3').e + 0.4, 'DARK BLUE', 'rb:fontColor', {dir: 'below'});
  full(tDB + 0.2);
  set(B('nm3').e + 0.2, (S) => { S.sel = null; S.caret = {pid: 'nm'}; S.active = {}; });
  // nm4 subtitle line
  const tSub = Math.max(B('nm4').at(0.5), W('nm4', 'जैसे') - 0.6);
  E.click(tSub - 0.4, 'txt:nm:end');
  te = typeSeq(tSub, [['nm', ''], ['sub', 'B.Com Graduate | Accounts Assistant', {where: 'after:nm'}]], 12);
  set(tSub, (S) => { S.rv = {fontName: 'Calibri (Body)', fontSize: '11'}; });
  ff(tSub, te, '⏩ 2x Speed');
  E.move(tSub + 0.5, {x: 1500, y: 720});
  need('nm5', te);
  // nm5 contact lines
  const tCt = Math.max(te + 0.2, B('nm5').at(0.25));
  te = typeSeq(tCt, [['sub', ''], ['c1', 'Phone: +91 98765 43210', {where: 'after:sub'}], ['c2', 'Email: priya.sharma@email.com', {where: 'after:c1'}], ['c3', 'Address: Salt Lake, Kolkata, West Bengal', {where: 'after:c2'}], ['e0', '', {where: 'after:c3'}]], 22);
  ff(tCt, te, '⏩ 3x Speed');
  need('nm6', te);
  cam(B('nm6').s, R(420, 380, 700, 150), 1.6);
  hl(W('nm6', 'ईमेल'), B('nm6').e, 'para:c2');
  call(W('nm6', 'प्रोफेशनल'), B('nm6').e, 'PROFESSIONAL EMAIL ID', 'para:c2', {dir: 'below'});
  full(B('nm6').e);
  // nm7 no spacing
  const tSel3 = Math.max(B('nm7').s, te + 0.2);
  selParas(tSel3, tSel3 + 0.7, ['c1', 'c2', 'c3']);
  const tNS = Math.max(tSel3 + 1.1, W('nm7', 'नो') + 0.1);
  cam(tNS - 0.4, R(980, 90, 700, 140), 1.6);
  E.click(tNS, 'rb:style1');
  paraStyle(tNS + 0.05, ['c1', 'c2', 'c3'], NS);
  call(tNS, B('nm7').e + 0.2, 'NO SPACING STYLE', 'rb:style1', {dir: 'below'});
  full(B('nm7').e);
  set(B('nm7').e, (S) => { S.sel = null; S.caret = {pid: 'c3'}; });

  // ===================================================================== 6. HORIZONTAL LINE
  chip('hl1', 6, 'Horizontal Line with Borders');
  hl(B('hl1').at(0.3), B('hl1').e, R(440, 540, 1040, 40), {color: '#19D3B3'});
  E.move(B('hl1').at(0.4), {x: 1300, y: 650});
  const tC3 = W('hl2', 'पता') + 0.1;
  clickText(tC3, 'c3', 12);
  const tBA = W('hl2', 'एरो') + 0.1;
  cam(tBA - 0.5, R(640, 90, 560, 470), 1.6);
  E.click(tBA, 'rb:bordersArrow');
  openDD(tBA + 0.05, 'borders');
  E.move(W('hl2', 'क्लिक') + 0.2, 'dd:bd:top');
  const tBB = W('hl3', 'बॉटम') + 0.15;
  E.click(tBB, 'dd:bd:bottom');
  closeDD(tBB + 0.05); paraStyle(tBB + 0.05, ['c3'], {bdrB: {color: '#111', w: 1.5}});
  full(tBB + 0.15);
  cam(tBB + 0.4, R(440, 450, 1040, 160), 1.5);
  hl(W('hl3', 'देखिए'), B('hl3').e + 0.3, (S, tt) => { const r = resolveRect('para:c3', S, tt); return R(r.x - 8, r.y + r.h - 14, r.w + 16, 18); }, {color: '#19D3B3'});
  call(W('hl3', 'देखिए'), B('hl3').e + 0.3, 'BOTTOM BORDER', 'para:c3', {dir: 'below'});
  full(B('hl3').e + 0.3);
  call(B('hl4').at(0.3), B('hl4').e, 'PARAGRAPH BORDER  (moves with text)', 'para:c3', {dir: 'below'});
  // hl5 tip:  ---  + Enter
  call(W('hl5', 'हाइफ़न') - 0.4, B('hl5').e + 0.2, 'TIP:  type  - - -  then Enter', {x: 960, y: 700}, {dir: 'above'});
  keys(W('hl5', 'एंटर'), ['-', '-', '-', 'Enter'], 1.6);

  // ===================================================================== 7. CAREER OBJECTIVE
  chip('co1', 7, 'Career Objective');
  const tE0 = B('co1').at(0.35);
  E.click(tE0, (S, tt) => { const r = resolveRect('para:e0', S, tt); return {x: r.x + 40, y: r.y + 12}; });
  caretAt(tE0, 'e0');
  te = typeP(W('co1', 'करियर') + 0.1, 'e0', 'CAREER OBJECTIVE', 11);
  E.move(te + 0.2, {x: 1500, y: 760});
  call(B('co2').at(0.05), B('co2').at(0.6), 'HEADINGS IN CAPITAL LETTERS', 'para:e0', {dir: 'below'});
  need('co3', te + 0.3);
  const tOb = Math.max(te + 0.3, B('co3').s);
  te = typeSeq(tOb, [['e0', ''], ['obj', 'To start my career as an Accounts Assistant in a reputed company, where I can use my accounting and computer skills, keep learning new things, and help the company grow.', {where: 'after:e0'}]], 40);
  ff(tOb, te, '⏩ 4x Speed');
  need('co4', te + 0.2);
  const tJ = Math.max(te + 0.2, B('co4').s);
  clickText(tJ, 'obj', 40);
  const tJc = Math.max(tJ + 0.6, W('co4', 'जस्टिफ़ाई'));
  cam(tJc - 0.4, R(640, 90, 500, 130), 2.0);
  E.click(tJc, 'rb:alignJ'); paraStyle(tJc, ['obj'], {align: 'justify'}); active(tJc, {alignJ: true});
  keys(tJc, ['Ctrl', 'J'], 1.2);
  call(tJc, B('co4').e, 'JUSTIFY', 'rb:alignJ', {keys: ['Ctrl', 'J'], dir: 'below'});
  full(tJc + 1.0);
  hl(tJc + 1.1, B('co4').e + 0.3, 'para:obj', {color: '#19D3B3'});
  set(B('co4').e + 0.2, (S) => { S.active = {}; });

  // ===================================================================== 8. EDUCATION TABLE
  chip('ed1', 8, 'Education Table');
  E.move(B('ed1').at(0.4), {x: 1500, y: 650});
  const tEd = B('ed2').s + 0.2;
  E.click(tEd - 0.25, 'txt:obj:end');
  te = typeSeq(tEd, [['obj', ''], ['hEd', 'EDUCATION', {where: 'after:obj'}], ['pT1', '', {where: 'after:hEd'}]], 11);
  scrollShow(tEd, tEd + 0.6, 260);
  const tIn = Math.max(te + 0.3, W('ed2', 'इन्सर्ट') + 0.1);
  tab(tIn, 'Insert');
  const tTb = Math.max(tIn + 0.7, W('ed2', 'टेबल', true) + 0.1);
  cam(tTb - 0.4, R(180, 90, 420, 460), 1.7);
  E.click(tTb, 'rb:table');
  openDD(tTb + 0.05, 'table');
  const tG = Math.max(tTb + 0.3, B('ed3').s);
  const tGP = Math.max(tG + 1.6, W('ed3', 'सेलेक्ट') + 0.1);
  gridPick(tG, tGP, 4, 4);
  insertTable(tGP + 0.05, 'pT1', 'tbE', 4, 4);
  set(tGP + 0.05, (S) => { blk(S, 'tbE').selected = true; S.tab = 'Table Design'; });
  full(tGP + 0.1);
  call(tGP + 0.3, B('ed3').e + 0.4, '4 x 4 TABLE', 'block:tbE', {dir: 'below'});
  // ed4 header row (typed at normal speed), ed5/ed6 rows
  let tc = Math.max(tGP + 0.6, B('ed4').at(0.25));
  E.click(tc - 0.3, 'cell:tbE:0:0');
  const EDU = [['Qualification', 'Board / University', 'Year', 'Marks'], ['B.Com', 'University of Calcutta', '2025', '72%'], ['Class XII', 'WBCHSE', '2022', '78%'], ['Class X', 'WBBSE', '2020', '81%']];
  tc = typeCells(tc, 'tbE', EDU.slice(0, 1), 1, 16);
  E.move(tc - 0.5, {x: 1500, y: 760});
  ff(Math.max(tGP + 0.6, B('ed4').at(0.25)), tc, '⏩ 2x Speed');
  keys(W('ed5', 'टैब'), ['Tab'], 1.0);
  call(W('ed5', 'टैब'), W('ed5', 'अब'), 'TAB  =  NEXT CELL', 'cell:tbE:0:1', {dir: 'below'});
  need('ed5', tc);
  const tR1 = Math.max(tc + 0.2, W('ed5', 'नीचे'));
  const EDUROWS = EDU.slice(1);
  let tcc = tR1;
  EDUROWS.forEach((row, ri) => row.forEach((txt, c) => {
    const r = ri + 1; const times = typingTimes(txt, 30, hash('tbE' + r + c)); const t0 = tcc;
    set(t0, (S) => { const b = blk(S, 'tbE'); b.cells[r][c] = txt; b.typing = {...(b.typing || {}), [`${r},${c}`]: {t0, times}}; });
    E.keysfx(t0, times); tcc = t0 + times[times.length - 1] + 0.12; E.sfx.push({t: tcc - 0.08, k: 'key'});
  }));
  ff(tR1, tcc, '⏩ 4x Speed');
  need('td1', tcc + 0.3);
  call(W('ed6', 'लेटेस्ट'), B('ed6').e, 'LATEST DEGREE FIRST', 'cell:tbE:1:0', {dir: 'right'});
  hl(W('ed6', 'लेटेस्ट'), B('ed6').e, (S, tt) => { const r = resolveRect('block:tbE', S, tt); return R(r.x, r.y + r.h / 4, r.w, r.h / 4); }, {color: '#19D3B3'});

  // ===================================================================== 9. TABLE DESIGN
  chip('td1', 9, 'Table Design');
  const tTD = Math.max(tcc + 0.3, B('td1').at(0.15));
  E.click(tTD, 'cell:tbE:2:1');
  tab(Math.max(tTD + 0.5, W('td1', 'टेबल डिज़ाइन') + 0.1), 'Table Design');
  cam(tTD + 0.3, R(0, 50, 1300, 168), 1.45);
  hl(W('td1', 'टेबल डिज़ाइन'), B('td1').e, 'tab:Table Design');
  call(W('td1', 'टेबल डिज़ाइन') + 0.1, B('td1').e, 'TABLE DESIGN TAB', 'tab:Table Design', {dir: 'below'});
  const tSt = W('td2', 'ब्लू') + 0.1;
  E.move(W('td2', 'स्टाइल्स'), 'rb:tblStyle1');
  E.move(tSt - 0.5, 'rb:tblStyle4');
  E.click(tSt, 'rb:tblStyle0');
  set(tSt + 0.05, (S) => { blk(S, 'tbE').style = 'grid'; });
  call(tSt, W('td2', 'हेडर'), 'TABLE STYLE', 'rb:tblStyle0', {dir: 'below'});
  full(W('td2', 'हेडर') - 0.2);
  hl(W('td2', 'हेडर'), B('td2').e + 0.2, (S, tt) => { const r = resolveRect('block:tbE', S, tt); return R(r.x, r.y, r.w, r.h / 4); });
  call(B('td3').at(0.1), B('td3').e, '1–2 COLORS ONLY', 'block:tbE', {dir: 'below'});
  E.move(B('td3').at(0.3), {x: 1520, y: 700});

  // ===================================================================== 10. SKILLS
  chip('sk1', 10, 'Skills with Custom Bullets');
  set(B('sk1').s, (S) => { blk(S, 'tbE').selected = false; S.ctxTabs = []; S.tab = 'Home'; });
  const tSk = W('sk1', 'नीचे') + 0.1;
  E.click(tSk, (S, tt) => { const r = resolveRect('para:pT1', S, tt); return {x: r.x + 30, y: r.y + 12}; });
  caretAt(tSk, 'pT1');
  scrollShow(tSk + 0.1, tSk + 0.7, 300);
  te = typeP(Math.max(tSk + 0.6, W('sk1', 'स्किल्स', true)), 'pT1', 'SKILLS', 10);
  need('sk2', te);
  const tS1 = Math.max(te + 0.2, B('sk2').at(0.4));
  te = typeSeq(tS1, [['pT1', ''], ['s1', 'MS Office (Word, Excel, PowerPoint)', {where: 'after:pT1'}], ['s2', 'Tally Prime with GST', {where: 'after:s1'}], ['s3', 'Typing Speed: 40 WPM (English)', {where: 'after:s2'}], ['s4', 'Good Comunication and Teamwork', {where: 'after:s3', squig: [{w: 'Comunication', kind: 'spell'}]}]], 26);
  ff(tS1, te, '⏩ 3x Speed');
  E.move(tS1 + 0.3, {x: 1500, y: 760});
  need('sk4', te + 0.2);
  const tSS = Math.max(te + 0.2, B('sk4').s);
  selParas(tSS, tSS + 0.8, ['s1', 's2', 's3', 's4']);
  const tBl = Math.max(tSS + 1.2, W('sk4', 'एरो') + 0.1);
  cam(tBl - 0.4, R(640, 90, 420, 400), 1.7);
  E.click(tBl, 'rb:bulletsArrow');
  openDD(tBl + 0.05, 'bullets');
  E.move(W('sk5', 'लाइब्रेरी'), 'dd:bl:dot'); E.move(W('sk5', 'लाइब्रेरी') + 0.5, 'dd:bl:diamond');
  const tAr = W('sk5', 'एरो') + 0.2;
  E.click(tAr, 'dd:bl:arrow');
  closeDD(tAr + 0.05); paraStyle(tAr + 0.05, ['s1', 's2', 's3', 's4'], {list: '➢'}); active(tAr + 0.05, {bullets: true});
  call(tAr + 0.1, B('sk5').e + 0.2, 'ARROW BULLETS  ➢', 'rb:bullets', {dir: 'right'});
  full(tAr + 0.3);
  set(B('sk5').e + 0.2, (S) => { S.sel = null; S.caret = {pid: 's4'}; S.active = {}; });

  // ===================================================================== 11. TRAINING & EXPERIENCE
  chip('tr1', 11, 'Training and Experience');
  const tTr = B('tr1').at(0.15);
  E.click(tTr, 'txt:s4:end');
  set(tTr + 0.25, (S) => { const i = S.doc.blocks.findIndex((x) => x.id === 's4'); S.doc.blocks.splice(i + 1, 0, {id: 'hTr', type: 'p', text: '', style: {}, marks: []}); S.caret = {pid: 'hTr'}; });
  E.sfx.push({t: tTr + 0.25, k: 'key'});
  scrollShow(tTr + 0.3, tTr + 0.9, 200);
  te = typeP(Math.max(tTr + 0.5, W('tr1', 'ट्रेनिंग') - 0.2), 'hTr', 'TRAINING & EXPERIENCE', 13);
  need('tr2', te);
  const tR = Math.max(te + 0.2, B('tr2').at(0.3));
  te = typeSeq(tR, [['hTr', ''], ['r1', 'Diploma in Computer Applications (DCA), LEARN VEXA Institute, 2025', {where: 'after:hTr'}], ['r2', '3-Month Internship as Accounts Assistant at ABC Traders, Kolkata', {where: 'after:r1'}]], 34);
  ff(tR, te, '⏩ 4x Speed');
  need('tr3', te + 0.2);
  const tRS = Math.max(te + 0.2, B('tr3').s);
  selParas(tRS, tRS + 0.7, ['r1', 'r2']);
  const tBu = Math.max(tRS + 1.0, W('tr3', 'बटन') + 0.1);
  cam(tBu - 0.4, R(640, 90, 420, 140), 2.0);
  E.click(tBu, 'rb:bullets'); paraStyle(tBu, ['r1', 'r2'], {list: '➢'}); active(tBu, {bullets: true});
  call(tBu, B('tr3').e + 0.2, 'BULLETS  (last used)', 'rb:bullets', {dir: 'below'});
  full(B('tr3').e + 0.2);
  set(B('tr3').e + 0.3, (S) => { S.sel = null; S.caret = {pid: 'r2'}; S.active = {}; });
  call(B('tr4').at(0.1), B('tr4').e, 'COMPANY  •  POST  •  DURATION', {x: 960, y: 640}, {dir: 'above'});
  E.move(B('tr4').at(0.2), {x: 1500, y: 700});

  // ===================================================================== 12. PERSONAL DETAILS
  chip('pd1', 12, 'Personal Details: Borderless Table');
  const tPd = B('pd1').at(0.2);
  E.click(tPd, 'txt:r2:end');
  set(tPd + 0.25, (S) => { const i = S.doc.blocks.findIndex((x) => x.id === 'r2'); S.doc.blocks.splice(i + 1, 0, {id: 'hPd', type: 'p', text: '', style: {}, marks: []}); S.caret = {pid: 'hPd'}; });
  E.sfx.push({t: tPd + 0.25, k: 'key'});
  scrollShow(tPd + 0.3, tPd + 0.9, 250);
  te = typeP(Math.max(tPd + 0.5, W('pd1', 'पर्सनल')), 'hPd', 'PERSONAL DETAILS', 12);
  call(W('pd1', 'प्रो'), B('pd1').e + 0.3, 'PRO TRICK: TABLE WITHOUT BORDERS', {x: 960, y: 640}, {dir: 'above'});
  need('pd2', te + 0.2);
  const tPd2 = Math.max(te + 0.2, B('pd2').s);
  newPara(tPd2, 'pT2', 'after:hPd');
  set(tPd2, (S) => { const i = S.doc.blocks.findIndex((x) => x.id === 'hPd'); const b = S.doc.blocks.splice(i + 1, 1)[0]; S.doc.blocks.splice(i + 1, 0, b); });
  tab(tPd2 + 0.4, 'Insert');
  const tTb2 = tPd2 + 1.1;
  cam(tTb2 - 0.4, R(180, 90, 420, 460), 1.7);
  E.click(tTb2, 'rb:table');
  openDD(tTb2 + 0.05, 'table');
  const tGP2 = Math.max(tTb2 + 1.6, W('pd2', 'इन्सर्ट') + 0.1);
  gridPick(tTb2 + 0.1, tGP2, 2, 4);
  insertTable(tGP2 + 0.05, 'pT2', 'tbP', 4, 2, {colW: [0.3, 0.7]});
  set(tGP2 + 0.05, (S) => { blk(S, 'tbP').selected = true; S.tab = 'Table Design'; });
  full(tGP2 + 0.1);
  const PD = [["Father's Name", 'Mr. Rajesh Sharma'], ['Date of Birth', '15 August 2003'], ['Languages', 'Hindi, English and Bengali'], ['Hobbies', 'Reading and Music']];
  const tPc = Math.max(tGP2 + 0.5, B('pd3').at(0.1));
  E.click(tPc - 0.3, 'cell:tbP:0:0');
  const tPe = typeCells(tPc, 'tbP', PD, 0, 30, 30);
  ff(tPc, tPe, '⏩ 4x Speed');
  E.move(tPc + 0.5, {x: 1550, y: 760});
  call(W('pd3', 'लेफ़्ट'), W('pd3', 'राइट'), 'LABELS', 'cell:tbP:0:0', {dir: 'left'});
  call(W('pd3', 'राइट'), B('pd3').at(0.6), 'DETAILS', 'cell:tbP:0:1', {dir: 'right'});
  need('pd4', tPe + 0.2);
  // pd4 select whole table (move handle) -> Table Design -> Borders -> No Border
  const tHd = Math.max(tPe + 0.2, W('pd4', 'सेलेक्ट') - 0.3);
  E.click(tHd, (S, tt) => { const r = resolveRect('block:tbP', S, tt); return {x: r.x - 12, y: r.y - 12}; });
  set(tHd + 0.05, (S) => { blk(S, 'tbP').allSel = true; S.caret = null; });
  cam(tHd - 0.3, R(380, 300, 1100, 400), 1.3);
  const tTBo = Math.max(tHd + 0.9, W('pd4', 'बॉर्डर्स') + 0.1);
  set(tTBo - 0.6, (S) => { S.tab = 'Table Design'; });
  E.click(tTBo - 0.6, 'tab:Table Design');
  cam(tTBo - 0.3, R(900, 90, 700, 480), 1.5);
  E.click(tTBo, 'rb:Table Design:tblBorders');
  set(tTBo + 0.05, (S) => { S.dd = {name: 'tblBorders'}; S.ddChecked = {'bd:all': true}; });
  E.move(tTBo + 0.6, 'dd:bd:all');
  const tNB = Math.max(tTBo + 1.1, W('pd4', 'नो') + 0.1);
  E.click(tNB, 'dd:bd:none');
  closeDD(tNB + 0.05); set(tNB + 0.05, (S) => { blk(S, 'tbP').borders = 'none'; });
  call(tNB + 0.1, B('pd4').e + 0.3, 'NO BORDER', 'rb:Table Design:tblBorders', {dir: 'below'});
  full(B('pd4').e + 0.2);
  const tDs = B('pd5').s + 0.1;
  E.click(tDs, (S, tt) => { const r = resolveRect('block:tbP', S, tt); return {x: r.x + r.w + 60, y: r.y + r.h + 30}; });
  set(tDs + 0.05, (S) => { const b = blk(S, 'tbP'); b.allSel = false; b.selected = false; S.ctxTabs = []; S.tab = 'Home'; });
  cam(tDs + 0.2, R(440, 300, 1040, 400), 1.35);
  hl(W('pd5', 'टेक्स्ट'), B('pd5').e + 0.2, 'block:tbP', {color: '#19D3B3'});
  call(B('pd6').at(0.1), B('pd6').e, 'GRIDLINES: SCREEN ONLY (not printed)', 'block:tbP', {dir: 'below'});
  full(B('pd6').e);

  // ===================================================================== 13. DECLARATION
  chip('dc1', 13, 'Declaration and Signature');
  const tDc = B('dc1').at(0.1);
  E.click(tDc, (S, tt) => { const r = resolveRect('para:pT2', S, tt); return {x: r.x + 30, y: r.y + 12}; });
  caretAt(tDc, 'pT2');
  scrollShow(tDc + 0.1, tDc + 0.7, 330);
  te = typeP(Math.max(tDc + 0.4, W('dc1', 'डिक्लेरेशन') - 0.1), 'pT2', 'DECLARATION', 11);
  need('dc2', te);
  const tDl = Math.max(te + 0.2, B('dc2').at(0.15));
  te = typeSeq(tDl, [['pT2', ''], ['dcl', 'I hereby declare that all the information given above is true and correct to the best of my knowledge.', {where: 'after:pT2'}]], 40);
  ff(tDl, te, '⏩ 4x Speed');
  need('dc3', te + 0.2);
  const tDP = Math.max(te + 0.2, B('dc3').at(0.1));
  te = typeSeq(tDP, [['dcl', ''], ['d1', 'Date:', {where: 'after:dcl', style: NS}], ['d2', 'Place: Kolkata', {where: 'after:d1', style: NS}], ['d3', '(PRIYA SHARMA)', {where: 'after:d2', style: NS}]], 20);
  ff(tDP, te, '⏩ 2x Speed');
  E.move(tDP + 0.4, {x: 1550, y: 760});
  need('dc4', te + 0.2);
  const tD3 = Math.max(te + 0.2, B('dc4').at(0.1));
  clickText(tD3, 'd3', 4);
  const tAR = Math.max(tD3 + 0.6, W('dc4', 'राइट') + 0.1);
  cam(tAR - 0.4, R(640, 90, 420, 140), 2.0);
  E.click(tAR, 'rb:alignR'); paraStyle(tAR, ['d3'], {align: 'right'}); active(tAR, {alignR: true});
  call(tAR, B('dc4').e, 'ALIGN RIGHT', 'rb:alignR', {keys: ['Ctrl', 'R'], dir: 'below'});
  keys(W('dc4', 'कंट्रोल'), ['Ctrl', 'R'], 1.4);
  full(W('dc4', 'कंट्रोल') - 0.2);
  hl(W('dc4', 'कंट्रोल'), B('dc4').e + 0.3, 'para:d3', {color: '#19D3B3'});
  set(B('dc4').e + 0.3, (S) => { S.active = {}; });

  // ===================================================================== 14. HEADINGS + FORMAT PAINTER
  chip('fh1', 14, 'Headings with Format Painter');
  scrollToBlock(B('fh1').at(0.2), B('fh1').at(0.2) + 0.8, 'e0', 330);
  const tH1 = W('fh2', 'सेलेक्ट') - 0.4;
  selPara(tH1, tH1 + 0.6, 'e0');
  rv(tH1, {fontName: 'Calibri (Body)', fontSize: '11'});
  cam(tH1 + 0.4, R(240, 90, 760, 420), 1.6);
  const tHB = W('fh2', 'बोल्ड');
  E.click(tHB, 'rb:bold'); fmt(tHB, {bold: true}); active(tHB, {bold: true});
  const tHS = W('fh2', 'साइज़') + 0.05;
  E.click(tHS, 'rb:fontSize', {off: [18, 0]});
  openDD(tHS + 0.05, 'size'); checkDD(tHS + 0.05, ['size:11']);
  const t12 = W('fh2', 'बारह') + 0.2;
  E.click(t12, 'dd:size:12');
  closeDD(t12 + 0.05); fmt(t12 + 0.05, {size: 12}); rv(t12 + 0.05, {fontSize: '12'});
  const tHC = W('fh2', 'ब्लू') + 0.1;
  E.click(tHC, 'rb:fontColor'); fmt(tHC, {color: BLUE2});
  call(tHC, B('fh2').e + 0.2, 'FONT COLOR  (last used)', 'rb:fontColor', {dir: 'below'});
  const tHBA = W('fh3', 'बॉर्डर्स') + 0.1;
  cam(tHBA - 0.4, R(640, 90, 560, 470), 1.6);
  E.click(tHBA, 'rb:bordersArrow');
  openDD(tHBA + 0.05, 'borders');
  const tHBB = W('fh3', 'बॉटम') + 0.15;
  E.click(tHBB, 'dd:bd:bottom');
  closeDD(tHBB + 0.05); paraStyle(tHBB + 0.05, ['e0'], {bdrB: HEAD.bdrB});
  const tLS = W('fh4', 'लाइन') + 0.1;
  E.click(tLS, 'rb:lineSpacing');
  openDD(tLS + 0.05, 'lineSpacing'); checkDD(tLS + 0.05, ['ls:1.08']);
  cam(tLS - 0.3, R(700, 130, 460, 420), 1.7);
  E.move(W('fh4', 'ऐड') - 0.1, 'dd:addBefore');
  const tAB = W('fh4', 'चुनिए');
  E.click(tAB, 'dd:addBefore');
  closeDD(tAB + 0.05); paraStyle(tAB + 0.05, ['e0'], {before: 12});
  call(tAB + 0.05, B('fh4').e + 0.2, 'ADD SPACE BEFORE PARAGRAPH', 'para:e0', {dir: 'below'});
  full(tAB + 0.15);
  // fh5 double-click Format Painter (source selection still on the heading)
  const tFPd = W('fh5', 'डबल') + 0.1;
  cam(tFPd - 0.6, R(80, 150, 240, 50), 2.4);
  E.dbl(tFPd, 'rb:formatPainter');
  set(tFPd + 0.15, (S) => { S.painter = true; S.active = {...S.active, formatPainter: true}; });
  call(tFPd, B('fh5').e + 0.3, 'DOUBLE CLICK  =  STAYS ON', 'rb:formatPainter', {dir: 'right'});
  full(B('fh5').e + 0.2);
  set(B('fh5').e + 0.2, (S) => { S.sel = null; });
  // fh6 paint each heading
  const HEADS = ['hEd', 'pT1', 'hTr', 'hPd', 'pT2'];
  const t60 = B('fh6').at(0.45), t61 = Math.max(B('fh6').e + 2.2, t60 + HEADS.length * 1.9);
  HEADS.forEach((pid, i) => {
    const a = t60 + i * ((t61 - t60) / HEADS.length);
    scrollToBlock(a - 0.05, a + 0.45, pid, 470);
    const d0 = a + 0.55, d1 = a + 1.15;
    E.mouse.push({t: d0, target: `txt:${pid}:start`, kind: 'down'});
    E.mouse.push({t: d1, target: `txt:${pid}:end`, kind: 'up', drag: true});
    E.sfx.push({t: d0, k: 'click'}, {t: d1, k: 'release'});
    set(d0, (S) => { S.sel = {ranges: [{pid, a: 0, b: blk(S, pid).text.length}], t0: d0, t1: d1}; S.caret = null; });
    set(d1 + 0.02, (S) => { const b = blk(S, pid); b.style = {...b.style, ...HEAD}; S.sel = null; });
  });
  need('fh7', t61 + 0.1);
  const tEsc = Math.max(t61 + 0.2, W('fh7', 'एस्केप'));
  keys(tEsc, ['Esc'], 1.2);
  set(tEsc + 0.05, (S) => { S.painter = false; S.active = {}; S.caret = {pid: 'pT2'}; });
  call(B('fh7').at(0.05), W('fh7', 'काम'), 'ALL HEADINGS SAME STYLE ✓', {x: 960, y: 560}, {dir: 'above'});
  E.move(tEsc + 0.3, {x: 1550, y: 720});

  // ===================================================================== 15. PHOTO
  chip('ph1', 15, 'Insert Photo and Wrap Text');
  scrollTop(W('ph1', 'स्क्रॉल'), W('ph1', 'स्क्रॉल') + 0.9);
  const tPc0 = W('ph2', 'शुरुआत') + 0.1;
  clickText(tPc0, 'nm', 'start');
  cam(tPc0 - 0.3, R(440, 300, 700, 140), 1.6);
  const tIP = W('ph2', 'इन्सर्ट') + 0.1;
  full(tIP - 0.2);
  tab(tIP, 'Insert');
  const tPics = W('ph2', 'पिक्चर्स') + 0.1;
  cam(tPics - 0.3, R(240, 90, 400, 260), 1.9);
  E.click(tPics, 'rb:pictures');
  openDD(tPics + 0.05, 'pictures');
  const tDev = W('ph2', 'दिस') + 0.2;
  E.click(tDev, 'dd:pic:device');
  full(tDev + 0.1);
  dlg(tDev + 0.15, 'insertPicture');
  const tImg = W('ph3', 'फ़ोटो') + 0.1;
  E.click(tImg, 'dlg:img:photo');
  set(tImg + 0.05, (S) => { S.dlgVals.img = 'img:photo'; });
  const tInP = W('ph3', 'इन्सर्ट') + 0.1;
  E.click(tInP, 'dlg:dlgInsert');
  const PW = 132, PH = 170;
  set(tInP + 0.05, (S) => { S.dlg = null; blk(S, 'nm').inline = {w: PW, h: PH, reveal: tInP + 0.05, selected: true}; S.ctxTabs = ['Picture Format']; S.tab = 'Picture Format'; S.caret = null; });
  cam(tInP + 0.3, R(440, 260, 900, 330), 1.35);
  call(B('ph4').at(0.05), W('ph4', 'ठीक'), 'IN LINE WITH TEXT', 'inl:nm', {dir: 'right'});
  full(B('ph4').e - 0.2);
  const tWT = W('ph5', 'रैप') + 0.1;
  cam(tWT - 0.4, R(800, 90, 700, 470), 1.5);
  E.click(tWT, 'rb:wrapText');
  set(tWT + 0.05, (S) => { S.dd = {name: 'wrap'}; S.ddChecked = {'wr:In Line with Text': true}; });
  E.move(tWT + 0.7, 'dd:wr:In Line with Text');
  const tSq = W('ph5', 'स्क्वेयर') + 0.1;
  E.click(tSq, 'dd:wr:Square');
  set(tSq + 0.05, (S, tt) => {
    S.dd = null; S.ddChecked = {};
    const L = layoutDoc(S, tt + 99); const pl = L.blocks.find((x) => x.b.id === 'nm');
    delete blk(S, 'nm').inline;
    S.doc.shapes.push({id: 'ph', kind: 'photo', x: L.g.cx - L.g.x, y: pl.y + 2 - L.g.y, w: PW, h: PH, selected: true, anchor: true});
  });
  call(tSq + 0.1, B('ph5').e + 0.2, 'WRAP TEXT: SQUARE', 'rb:wrapText', {dir: 'below'});
  full(B('ph5').e + 0.1);
  // ph6 drag to top-right
  const tDg0 = W('ph6', 'ड्रैग') - 0.2, tDg1 = tDg0 + 1.3;
  const finalPos = (S) => { const L = layoutDoc(S, 999); return {x: L.g.ml + L.g.cw - PW, y: L.g.mt}; };
  E.drag(tDg0, tDg1, (S) => { const sh = S.doc.shapes.find((x) => x.id === 'ph'); const L = layoutDoc(S, 999); return {x: L.g.x + sh.x + PW / 2, y: L.g.y + sh.y + PH / 2}; }, (S) => { const L = layoutDoc(S, 999); const f = finalPos(S); return {x: L.g.x + f.x + PW / 2, y: L.g.y + f.y + PH / 2}; });
  set(tDg0, (S) => { const sh = S.doc.shapes.find((x) => x.id === 'ph'); const f = finalPos(S); sh.mv = {t0: tDg0, t1: tDg1, x0: sh.x, y0: sh.y}; sh.x = f.x; sh.y = f.y; });
  call(tDg1, B('ph6').e + 0.2, 'TOP RIGHT', 'shape:ph', {dir: 'left'});
  // ph7 resize from bottom-left corner + picture border
  const PW2 = 118, PH2 = 152;
  const tRz0 = W('ph7', 'कॉर्नर') - 0.1, tRz1 = tRz0 + 0.9;
  cam(tRz0 - 0.3, R(1100, 250, 500, 330), 1.5);
  E.drag(tRz0, tRz1, (S) => { const L = layoutDoc(S, 999); const sh = S.doc.shapes.find((x) => x.id === 'ph'); return {x: L.g.x + sh.x, y: L.g.y + sh.y + sh.h}; }, (S) => { const L = layoutDoc(S, 999); const sh = S.doc.shapes.find((x) => x.id === 'ph'); return {x: L.g.x + sh.x + (PW - PW2), y: L.g.y + sh.y + PH2}; });
  set(tRz0, (S) => { const sh = S.doc.shapes.find((x) => x.id === 'ph'); sh.rs = {t0: tRz0, t1: tRz1, w0: sh.w, h0: sh.h}; sh.mv = {t0: tRz0, t1: tRz1, x0: sh.x, y0: sh.y}; sh.x += PW - PW2; sh.w = PW2; sh.h = PH2; });
  const tPB = Math.max(tRz1 + 0.4, W('ph7', 'पिक्चर') + 0.1);
  cam(tPB - 0.4, R(600, 90, 700, 420), 1.5);
  E.click(tPB, 'rb:picBorder');
  openDD(tPB + 0.05, 'picBorder');
  const tPBc = Math.max(tPB + 0.8, W('ph7', 'पतली') + 0.1);
  E.click(tPBc, 'dd:th4_4');
  closeDD(tPBc + 0.05); set(tPBc + 0.05, (S) => { const sh = S.doc.shapes.find((x) => x.id === 'ph'); sh.border = {color: BLUE2, w: 2, t0: tPBc + 0.05}; });
  full(tPBc + 0.2);
  call(tPBc + 0.3, B('ph7').e + 0.4, 'PICTURE BORDER', 'shape:ph', {dir: 'left'});
  need('fc1', tPBc + 0.6);

  // ===================================================================== 16. FINAL CHECK
  chip('fc1', 16, 'Final Check: Spelling & One Page');
  const tUn = Math.max(tPBc + 0.6, B('fc1').at(0.1));
  E.click(tUn, {x: 1700, y: 700});
  set(tUn + 0.05, (S) => { S.doc.shapes.forEach((x) => { x.selected = false; }); S.ctxTabs = []; S.tab = 'Home'; S.caret = null; });
  scrollToBlock(B('fc1').at(0.5), B('fc1').at(0.5) + 1.2, 'r2', 520);
  scrollToBlock(B('fc2').s, B('fc2').s + 0.6, 's4', 560);
  cam(W('fc2', 'लाल') - 0.2, R(440, 480, 800, 200), 1.6);
  hl(W('fc2', 'लाल'), W('fc2', 'राइट'), 'word:s4:Comunication', {color: '#e3242b'});
  const tRC = W('fc2', 'राइट') + 0.2;
  E.rclick(tRC, 'word:s4:Comunication');
  set(tRC + 0.05, (S, tt) => { const r = resolveRect('word:s4:Comunication', S, tt); S.dd = {name: 'spellCtx', arg: [Math.round(r.x + 30), Math.round(r.y + r.h + 4), ['Communication', 'Communications']]}; });
  cam(tRC + 0.1, R(440, 480, 800, 460), 1.3);
  const tFix = Math.max(tRC + 1.0, W('fc2', 'ठीक'));
  E.click(tFix, 'dd:sug:Communication');
  set(tFix + 0.05, (S) => { S.dd = null; const b = blk(S, 's4'); b.text = b.text.replace('Comunication', 'Communication'); b.squig = []; });
  call(tFix + 0.1, B('fc2').e + 0.3, 'SPELLING FIXED ✓', 'para:s4', {dir: 'below'});
  full(B('fc2').e + 0.2);
  const tCP = W('fc3', 'कंट्रोल');
  keys(tCP, ['Ctrl', 'P']);
  set(tCP + 0.3, (S) => { S.backstage = 'print'; S.bsVals = {copies: 1}; });
  hl(W('fc3', 'प्रीव्यू'), B('fc3').e + 0.4, R(740, 40, 1180, 990));
  call(W('fc3', 'एक'), B('fc3').e + 0.4, 'ONE PAGE ✓', R(1100, 60, 460, 40), {dir: 'below'});
  E.move(W('fc3', 'प्रीव्यू') + 0.3, {x: 1330, y: 560});
  const tBk = B('fc3').e + 0.5;
  E.click(tBk, 'bs:back');
  set(tBk + 0.1, (S) => { S.backstage = null; });
  need('sv1', tBk + 0.4);

  // ===================================================================== 17. SAVE + PDF
  chip('sv1', 17, 'Save as DOCX and PDF');
  const tCS = W('sv1', 'कंट्रोल');
  keys(tCS, ['Ctrl', 'S']);
  set(tCS + 0.3, (S) => { S.backstage = 'saveAs'; S.bsVals = {}; });
  const tBr = W('sv1', 'ब्राउज़') + 0.1;
  E.click(tBr, 'bs:sa:browse');
  set(tBr + 0.1, (S) => { S.backstage = null; S.dlg = 'saveAs'; S.dlgVals = {fname: 'PRIYA SHARMA'}; S.dlgFolder = 'LEARN VEXA'; });
  cam(tBr + 0.2, R(380, 150, 1160, 720), 1.15);
  const tFN = W('sv2', 'नाम') - 0.2;
  E.click(tFN, 'dlg:fname');
  const tFNe = dlgType(Math.max(tFN + 0.3, W('sv2', 'जैसे')), 'fname', 'Priya Sharma Resume', 12);
  const tSv = Math.max(tFNe + 0.3, W('sv2', 'सेव') + 0.1);
  E.click(tSv, 'dlg:dlgSave');
  set(tSv + 0.05, (S) => { S.dlg = null; S.title = 'Priya Sharma Resume - Word'; });
  full(tSv + 0.1);
  call(tSv + 0.3, B('sv2').e + 0.6, 'SAVED: Priya Sharma Resume.docx', R(800, 8, 320, 34), {dir: 'below'});
  need('sv3', tSv + 0.6);
  call(B('sv3').at(0.2), B('sv3').e, 'PDF  =  DESIGN SAFE ON EVERY DEVICE', {x: 960, y: 600}, {dir: 'above'});
  E.move(B('sv3').at(0.3), {x: 1500, y: 700});
  // sv4 File > Save As > Browse > PDF
  const tF = W('sv4', 'फ़ाइल') - 0.1;
  E.click(tF, 'tab:File');
  set(tF + 0.1, (S) => { S.backstage = 'saveAs'; S.bsVals = {}; });
  const tSA = Math.max(tF + 0.7, W('sv4', 'सेव ऐज़'));
  E.click(tSA, 'bs:nav:Save As');
  const tBr2 = Math.max(tSA + 0.7, W('sv4', 'ब्राउज़'));
  E.click(tBr2, 'bs:sa:browse');
  set(tBr2 + 0.1, (S) => { S.backstage = null; S.dlg = 'saveAs'; S.dlgVals = {fname: 'Priya Sharma Resume'}; S.dlgFolder = 'LEARN VEXA'; });
  cam(tBr2 + 0.2, R(380, 150, 1160, 720), 1.15);
  const tLT = Math.max(tBr2 + 0.8, W('sv4', 'टाइप') - 0.1);
  E.click(tLT, 'dlg:ftype');
  set(tLT + 0.05, (S) => { S.dd = {name: 'saveType'}; });
  cam(tLT + 0.1, R(620, 640, 600, 380), 1.5);
  const tPD = Math.max(tLT + 0.8, W('sv4', 'पीडीएफ़'));
  E.move(tPD - 0.5, 'dd:ft:4');
  call(tPD - 0.4, tPD + 0.6, 'PDF (*.pdf)', 'dd:ft:4', {dir: 'right'});
  E.click(tPD, 'dd:ft:4');
  set(tPD + 0.05, (S) => { S.dd = null; S.dlgVals = {...S.dlgVals, ftype: 'pdf'}; });
  cam(tPD + 0.2, R(380, 150, 1160, 720), 1.15);
  need('sv5', tPD + 0.5);
  const tTk = Math.max(tPD + 0.5, W('sv5', 'टिक') - 0.2);
  cam(tTk - 0.4, R(600, 700, 920, 190), 1.75);
  E.click(tTk, 'dlg:openAfter');
  set(tTk + 0.05, (S) => { S.dlgVals = {...S.dlgVals, openAfter: true}; });
  hl(tTk, tTk + 1.0, 'dlg:openAfter');
  const tSv2 = Math.max(tTk + 1.0, W('sv5', 'सेव'));
  cam(tSv2 - 0.6, R(380, 150, 1160, 720), 1.15);
  E.click(tSv2, 'dlg:dlgSave');
  set(tSv2 + 0.05, (S) => { S.dlg = null; S.dd = null; S.publishing = {t0: tSv2 + 0.05}; });
  full(tSv2 + 0.1);
  need('sv6', tSv2 + 1.3);
  const tPdf = Math.max(tSv2 + 1.3, B('sv6').s);
  set(tPdf, (S) => { S.screen = 'pdf'; S.pdfOpen = true; S.publishing = null; S.pdfName = 'Priya Sharma Resume.pdf'; });
  call(tPdf + 0.5, B('sv6').e, 'Priya Sharma Resume.pdf', {x: 1480, y: 230}, {dir: 'below'});
  E.move(tPdf + 0.6, {x: 1400, y: 600});

  // ===================================================================== 18. TIPS / 19. RECAP
  chip('tp1', 18, 'Resume Tips');
  card(B('tp1').s - 0.15, 'tips');
  chip('rc1', 19, 'Recap and Next Video');
  card(B('rc1').s - 0.1, 'recap');
  card(B('rc4').s - 0.1, 'next');
  card(B('rc5').s - 0.1, 'outro');

  if (globalThis.__NEED_ONLY) return E;
  E.finalize();
  return E;
}
