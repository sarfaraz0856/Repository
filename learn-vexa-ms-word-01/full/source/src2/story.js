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

  // ===================================================================== INTRO
  card(0, 'hook');
  card(B('h2').s - 0.15, 'problem');
  card(B('h3').s - 0.15, 'brand');
  card(B('h4').s - 0.2, 'agenda');
  card(B('w1').s - 0.2, 'what');
  chip('w1', 1, 'What is Microsoft Word?');
  card(B('u1').s - 0.2, 'uses');
  chip('u1', 2, 'Uses of MS Word');

  // ===================================================================== 3. OPEN WORD (desktop)
  chip('o1', 3, 'How to Open MS Word');
  set(B('o1').s - 0.2, (S) => { S.screen = 'desktop'; });
  E.move(B('o1').at(0.6), {x: 1180, y: 700});
  // o2: start button
  const tStart = W('o2', 'क्लिक');
  hl(W('o2', 'स्टार्ट') - 0.2, tStart + 0.2, 'start:');
  cam(W('o2', 'टास्कबार') - 0.3, R(782, 1036, 40, 40), 1.6);
  E.click(tStart, 'start:');
  set(tStart + 0.02, (S) => { S.menu = {p0: tStart + 0.02, q: null}; });
  call(W('o2', 'स्टार्ट'), B('o2').e + 0.2, 'START BUTTON', 'start:', {dir: 'above'});
  full(B('o2').e - 0.2);
  // o3: type word
  const tq = W('o3', 'वर्ड') - 0.15;
  const qt = typingTimes('word', 7, 3);
  set(tq, (S) => { S.menu.q = {text: 'word', t0: tq, times: qt}; });
  E.keysfx(tq, qt);
  cam(B('o3').s, R(660, 330, 600, 300), 1.5);
  // o4: click result
  hl(B('o4').at(0.15), W('o4', 'क्लिक'), 'result:');
  const tRes = W('o4', 'क्लिक') + 0.15;
  E.click(tRes, 'result:');
  call(B('o4').at(0.2), tRes, 'WORD APP', 'result:', {dir: 'right'});
  set(tRes + 0.05, (S) => { S.menu = null; S.splash = {t0: tRes + 0.1}; });
  full(tRes);
  // o5: desktop shortcut tip
  E.move(W('o5', 'शॉर्टकट') - 0.1, 'desk:wordShortcut');
  hl(W('o5', 'डेस्कटॉप'), B('o5').e, 'desk:wordShortcut');
  call(W('o5', 'शॉर्टकट'), B('o5').e, 'DESKTOP SHORTCUT  →  DOUBLE CLICK', 'desk:wordShortcut', {dir: 'right'});
  // ===================================================================== 4. START SCREEN
  chip('s1', 4, 'Word Start Screen');
  set(B('s1').s - 0.1, (S) => { S.screen = 'start'; S.splash = null; S.wordOpen = true; });
  E.move(B('s1').at(0.5), {x: 900, y: 470});
  hl(W('s2', 'लेफ़्ट'), B('s2').e, R(0, 90, 250, 144));
  E.move(W('s2', 'होम'), 'ss:navHome'); E.move(W('s2', 'न्यू'), 'ss:navNew'); E.move(W('s2', 'ओपन'), 'ss:navOpen');
  hl(B('s3').s, W('s3', 'रीसेंट'), R(320, 120, 1200, 340));
  hl(W('s3', 'रीसेंट'), B('s3').e + 0.3, R(320, 510, 1120, 230));
  E.move(B('s3').at(0.3), {x: 900, y: 330});
  E.move(W('s3', 'रीसेंट') + 0.2, {x: 800, y: 600});
  E.move(B('s4').at(0.55), 'ss:recent0');
  call(B('s4').at(0.5), B('s4').e, 'RECENT FILES', 'ss:recent0', {dir: 'below'});
  // ===================================================================== 5. BLANK DOCUMENT
  chip('b1', 5, 'Blank Document');
  E.move(B('b1').at(0.6), 'ss:blank');
  hl(B('b1').at(0.5), B('b2').e, 'ss:blank');
  call(B('b1').at(0.6), B('b2').e, 'BLANK DOCUMENT', 'ss:blank', {dir: 'right'});
  // ===================================================================== 6. TEMPLATES
  chip('t1', 6, 'Templates');
  hl(B('t1').at(0.3), B('t1').e, R(540, 160, 1100, 280));
  E.move(B('t1').at(0.6), {x: 1000, y: 300});
  E.click(W('t2', 'क्लिक'), 'ss:moreTemplates');
  set(W('t2', 'क्लिक') + 0.15, (S) => { S.screen = 'templates'; });
  [['रिज़्यूमे', 2], ['लेटर', 3], ['रिपोर्ट', 4], ['इनवॉइस', 5], ['कैलेंडर', 6]].forEach(([w, i]) => E.move(W('t3', w) + 0.1, 'tpl:' + i));
  E.move(B('t4').at(0.3), 'tpl:2');
  call(B('t4').at(0.25), B('t4').e, 'READY-MADE DESIGN', 'tpl:2', {dir: 'right'});
  E.click(W('t5', 'बैक'), {x: 125, y: 114});
  set(W('t5', 'बैक') + 0.1, (S) => { S.screen = 'start'; });
  const tBlank = B('t5').e - 0.2;
  E.click(tBlank, 'ss:blank');
  set(tBlank + 0.25, (S) => { S.screen = 'word'; S.doc.blocks = [{id: 'hd', type: 'p', text: '', style: {}, marks: []}]; S.caret = {pid: 'hd'}; });
  // ===================================================================== 7. INTERFACE
  chip('i1', 7, 'Word Interface');
  E.move(B('i1').at(0.4), {x: 1500, y: 600});
  hl(W('i2', 'सफ़ेद'), B('i2').e, 'pagebox:');
  call(W('i2', 'पेज'), B('i2').e, 'PAGE  (Typing Area)', {x: 960, y: 700}, {dir: 'below'});
  cam(W('i3', 'कर्सर') - 0.6, R(560, 360, 200, 80), 2.4);
  E.move(W('i3', 'कर्सर') - 0.2, {x: 760, y: 460});
  call(W('i3', 'कर्सर'), B('i3').e, 'CURSOR', R(568, 380, 6, 30), {dir: 'right'});
  full(B('i3').e);
  cam(W('i4', 'स्टेटस'), R(0, 1004, 600, 28), 2.2);
  hl(W('i4', 'स्टेटस'), B('i4').e, R(10, 1004, 290, 28));
  hl(W('i4', 'ज़ूम'), B('i4').e, 'status:zoom');
  call(W('i4', 'स्टेटस'), B('i4').e, 'STATUS BAR', R(10, 1004, 290, 28), {dir: 'above'});
  E.move(W('i4', 'वर्ड'), 'status:words');
  full(B('i4').e + 0.1);
  // ===================================================================== 8. TITLE BAR
  chip('tb1', 8, 'Title Bar');
  hl(B('tb1').at(0.3), B('tb1').e + 0.3, R(0, 0, 1920, 48));
  call(B('tb1').at(0.3), B('tb1').e + 0.3, 'TITLE BAR', R(860, 8, 200, 34), {dir: 'below'});
  cam(B('tb2').s, R(760, 0, 400, 48), 2.4);
  E.move(B('tb2').at(0.3), {x: 1000, y: 24});
  hl(W('tb2', 'डॉक्यूमेंट'), B('tb2').e, R(880, 8, 160, 32));
  cam(B('tb3').s, R(1746, 0, 174, 46), 2.4);
  E.move(W('tb3', 'मिनिमाइज़'), 'win:min'); E.move(W('tb3', 'मैक्सिमाइज़'), 'win:max'); E.move(W('tb3', 'क्लोज़'), 'win:close');
  call(W('tb3', 'मिनिमाइज़'), W('tb3', 'मैक्सिमाइज़'), 'MINIMIZE', 'win:min', {dir: 'below'});
  call(W('tb3', 'मैक्सिमाइज़'), W('tb3', 'क्लोज़'), 'MAXIMIZE', 'win:max', {dir: 'below'});
  call(W('tb3', 'क्लोज़'), B('tb3').e + 0.2, 'CLOSE', 'win:close', {dir: 'below'});
  // ===================================================================== 9. QUICK ACCESS TOOLBAR
  chip('q1', 9, 'Quick Access Toolbar');
  cam(B('q1').s, R(40, 0, 200, 48), 2.6);
  E.move(B('q1').at(0.5), 'qat:save');
  hl(B('q1').at(0.4), B('q1').e, R(58, 6, 136, 36));
  call(B('q1').at(0.4), B('q1').e, 'QUICK ACCESS TOOLBAR', R(58, 6, 136, 36), {dir: 'below'});
  E.move(W('q2', 'सेव'), 'qat:save'); E.move(W('q2', 'अनडू'), 'qat:undo'); E.move(W('q2', 'रीडू'), 'qat:redo');
  call(W('q2', 'सेव'), W('q2', 'अनडू'), 'SAVE', 'qat:save', {keys: ['Ctrl', 'S'], dir: 'below'});
  call(W('q2', 'अनडू'), W('q2', 'रीडू'), 'UNDO', 'qat:undo', {keys: ['Ctrl', 'Z'], dir: 'below'});
  call(W('q2', 'रीडू'), B('q2').e, 'REDO', 'qat:redo', {keys: ['Ctrl', 'Y'], dir: 'below'});
  const tQA = W('q3', 'एरो') + 0.1;
  E.click(tQA, 'qat:qatArrow');
  openDD(tQA + 0.05, 'qat');
  checkDD(tQA + 0.05, ['qat:Save', 'qat:Undo', 'qat:Redo']);
  cam(tQA, R(170, 40, 300, 420), 1.8);
  E.move(W('q3', 'पसंद'), 'dd:qat:Quick Print'); E.move(W('q3', 'ऐड'), 'dd:qat:Print Preview and Print');
  closeDD(B('q3').e + 0.1); E.sfx.push({t: B('q3').e + 0.1, k: 'key'});
  full(B('q3').e + 0.1);
  // ===================================================================== 10. RIBBON & TABS
  chip('r1', 10, 'Ribbon and Tabs');
  hl(B('r1').at(0.5), B('r1').e + 0.3, R(0, 50, 1920, 168));
  call(W('r1', 'रिबन'), B('r1').e + 0.3, 'RIBBON', R(800, 150, 300, 60), {dir: 'below'});
  cam(B('r2').s, R(0, 50, 900, 40), 1.9);
  [['फ़ाइल', 'File'], ['होम', 'Home'], ['इन्सर्ट', 'Insert'], ['डिज़ाइन', 'Design'], ['लेआउट', 'Layout']].forEach(([w, n]) => { E.move(W('r2', w) + 0.05, 'tab:' + n); hl(W('r2', w), W('r2', w) + 0.6, 'tab:' + n); });
  call(W('r2', 'टैब्स'), B('r2').e + 0.2, 'TABS', R(14, 52, 700, 38), {dir: 'below'});
  const tIns = W('r3', 'देखिए', true) + 0.3;
  tab(tIns, 'Insert');
  cam(tIns - 0.3, R(0, 50, 1100, 168), 1.6);
  hl(tIns + 0.2, B('r3').e, R(0, 92, 1100, 124));
  tab(B('r4').s + 0.15, 'Home');
  hl(W('r4', 'फ़ॉन्ट'), W('r4', 'पैराग्राफ़', false), grp('Home', 'Font'));
  hl(W('r4', 'पैराग्राफ़'), B('r4').e + 0.3, grp('Home', 'Paragraph'));
  call(W('r4', 'ग्रुप्स'), B('r4').e + 0.3, 'GROUPS', grp('Home', 'Font'), {dir: 'below'});
  E.move(W('r4', 'फ़ॉन्ट'), {x: 470, y: 205}); E.move(W('r4', 'पैराग्राफ़'), {x: 830, y: 205});
  full(B('r4').e + 0.2);
  // ===================================================================== 11. HOME TAB
  chip('hm1', 11, 'Home Tab');
  E.move(B('hm1').at(0.15), 'tab:Home');
  hl(B('hm1').at(0.1), B('hm1').e, 'tab:Home');
  call(B('hm1').at(0.12), B('hm1').at(0.6), 'HOME TAB', 'tab:Home', {dir: 'below'});
  [['क्लिपबोर्ड', 'Clipboard'], ['फ़ॉन्ट', 'Font'], ['पैराग्राफ़', 'Paragraph'], ['स्टाइल्स', 'Styles'], ['एडिटिंग', 'Editing']].forEach(([w, g], i, arr) => {
    const t0 = W('hm2', w), t1 = i < arr.length - 1 ? W('hm2', arr[i + 1][0]) : B('hm2').e + 0.2;
    hl(t0, t1, grp('Home', g));
    call(t0, t1, g.toUpperCase(), grp('Home', g), {dir: 'below'});
    E.move(t0 + 0.05, {x: grp('Home', g).x + grp('Home', g).w / 2, y: 206});
  });
  cam(B('hm2').s, R(0, 90, 1920, 130), 1.25);
  full(B('hm2').e + 0.2);
  // hm3: type sample text
  const tTy = B('hm3').at(0.55);
  E.click(tTy - 0.3, 'pagebox:', {off: [-200, -330]});
  let te = typeSeq(tTy, [
    ['hd', 'LEARN VEXA INSTITUTE'],
    ['p1', 'Microsoft Word is a word processing software. It is used to create letters, applications, reports, resumes and many other professional documnets in offices, schools and businesses.', {squig: [{w: 'documnets', kind: 'spell'}]}],
    ['p2', 'Our Courses:'],
    ['p7', 'Admission are open for all students.', {squig: [{w: 'are', kind: 'grammar'}]}],
    ['p8', ''],
  ], 34);
  ff(tTy, te, '⏩ 4x Speed');
  E.move(tTy + 0.4, {x: 1500, y: 760});
  need('f1', te);
  caretAt(te + 0.05, 'p8');
  // ===================================================================== 12. FONT & SIZE
  chip('f1', 12, 'Font and Font Size');
  call(B('f1').at(0.4), B('f1').e, 'SELECT FIRST  →  THEN FORMAT', 'para:hd', {dir: 'below'});
  selPara(W('f2', 'ड्रैग') - 0.2, W('f2', 'हेडिंग') + 0.5, 'hd');
  cam(B('f2').s, R(500, 380, 700, 60), 1.8);
  const tFA = W('f3', 'एरो') + 0.1;
  cam(tFA - 0.5, R(266, 100, 330, 400), 1.7);
  E.click(tFA, 'rb:fontName', {off: [83, 0]});
  openDD(tFA + 0.05, 'font');
  E.move(W('f3', 'लिस्ट'), 'dd:font:Cambria'); E.move(B('f3').e, 'dd:font:Arial');
  const tAB = W('f4', 'चूज़') + 0.1;
  E.click(tAB, 'dd:font:Arial Black');
  closeDD(tAB + 0.05); fmt(tAB + 0.05, {font: 'Arial Black'}); rv(tAB + 0.05, {fontName: 'Arial Black'});
  cam(tAB + 0.1, R(260, 90, 760, 330), 1.6);
  hl(W('f5', 'फ़ॉन्ट'), B('f5').e, 'rb:fontSize');
  call(W('f5', 'फ़ॉन्ट'), B('f5').e, 'FONT SIZE', 'rb:fontSize', {dir: 'right'});
  const tSz = W('f5', 'छोटा');
  E.click(tSz, 'rb:fontSize', {off: [18, 0]});
  openDD(tSz + 0.05, 'size'); checkDD(tSz + 0.05, ['size:11']);
  E.move(B('f5').e, 'dd:size:16');
  const t24 = W('f6', 'ट्वेंटी') + 0.2;
  E.click(t24, 'dd:size:24');
  closeDD(t24 + 0.05); fmt(t24 + 0.05, {size: 24}); rv(t24 + 0.05, {fontSize: '24'});
  cam(t24 + 0.2, R(440, 300, 1040, 200), 1.5);
  E.move(t24 + 0.6, {x: 1300, y: 560});
  full(B('f6').e + 0.1);
  // ===================================================================== 13. B I U
  chip('bi1', 13, 'Bold, Italic & Underline');
  selWord(B('bi1').at(0.2), B('bi1').at(0.75), 'p1', 'word processing software');
  rv(B('bi1').at(0.2), {fontName: 'Calibri (Body)', fontSize: '11'});
  cam(B('bi1').at(0.6), R(240, 120, 900, 380), 1.7);
  const tB = W('bi2', 'मोटा');
  E.click(tB - 0.25, 'rb:bold'); fmt(tB - 0.25, {bold: true}); active(tB - 0.25, {bold: true});
  keys(W('bi2', 'कंट्रोल'), ['Ctrl', 'B']);
  call(B('bi2').at(0.1), B('bi2').e, 'BOLD', 'rb:bold', {keys: ['Ctrl', 'B'], dir: 'below'});
  const tI = W('bi3', 'तिरछा');
  E.click(tI - 0.25, 'rb:italic'); fmt(tI - 0.25, {italic: true}); active(tI - 0.25, {italic: true});
  keys(W('bi3', 'कंट्रोल'), ['Ctrl', 'I']);
  call(B('bi3').at(0.1), B('bi3').e, 'ITALIC', 'rb:italic', {keys: ['Ctrl', 'I'], dir: 'below'});
  const tU = W('bi4', 'लाइन');
  E.click(tU - 0.3, 'rb:underline'); fmt(tU - 0.3, {underline: true}); active(tU - 0.3, {underline: true});
  keys(W('bi4', 'कंट्रोल'), ['Ctrl', 'U']);
  call(B('bi4').at(0.1), B('bi4').e, 'UNDERLINE', 'rb:underline', {keys: ['Ctrl', 'U'], dir: 'below'});
  E.move(B('bi5').at(0.2), {x: 1400, y: 640});
  cam(B('bi5').s, R(560, 420, 820, 160), 1.6);
  full(B('bi5').e);
  // ===================================================================== 14. FONT COLOR & HIGHLIGHT
  chip('fc1', 14, 'Font Color and Highlight');
  selPara(B('fc1').at(0.45), B('fc1').at(0.62), 'hd');
  active(B('fc1').at(0.45), {bold: false, italic: false, underline: false});
  rv(B('fc1').at(0.45), {fontName: 'Arial Black', fontSize: '24'});
  const tFC = W('fc1', 'एरो') + 0.1;
  cam(tFC - 0.5, R(520, 140, 360, 340), 1.7);
  E.click(tFC, 'rb:fontColorArrow');
  openDD(tFC + 0.05, 'fontColor');
  const tBlue = W('fc2', 'ब्लू') + 0.1;
  E.move(W('fc2', 'यहाँ'), 'dd:color:red');
  E.click(tBlue, 'dd:color:blue');
  closeDD(tBlue + 0.05); fmt(tBlue + 0.05, {color: '#0070C0'});
  call(tBlue + 0.1, B('fc2').e + 0.2, 'FONT COLOR', 'rb:fontColor', {dir: 'below'});
  cam(tBlue + 0.2, R(440, 330, 1040, 140), 1.5);
  full(B('fc2').e);
  const tHLt = W('fc3', 'टेक्स्ट');
  cam(tHLt - 0.3, R(460, 130, 300, 100), 2.2);
  E.move(tHLt, 'rb:highlight');
  hl(tHLt, B('fc3').e, 'rb:highlight');
  call(tHLt, B('fc3').e, 'TEXT HIGHLIGHT COLOR', 'rb:highlight', {dir: 'below'});
  full(B('fc3').e + 0.1);
  selPara(B('fc4').at(0.12), B('fc4').at(0.3), 'p7');
  rv(B('fc4').at(0.12), {fontName: 'Calibri (Body)', fontSize: '11'});
  const tHA = W('fc4', 'येलो') - 0.25;
  E.click(tHA, 'rb:highlightArrow');
  openDD(tHA + 0.05, 'highlight');
  cam(tHA - 0.2, R(480, 140, 260, 220), 1.9);
  const tY = W('fc4', 'हाईलाइट') + 0.2;
  E.click(tY, 'dd:hl:yellow');
  closeDD(tY + 0.05); fmt(tY + 0.05, {hl: '#FFFF00'});
  cam(tY + 0.15, R(500, 520, 700, 100), 1.6);
  full(B('fc4').e + 0.1);
  set(B('fc4').e, (S) => { S.sel = null; });
  // ===================================================================== 15. ALIGNMENT
  chip('al1', 15, 'Text Alignment');
  hl(B('al1').at(0.1), B('al1').e + 0.3, grp('Home', 'Paragraph'));
  cam(B('al1').at(0.1), R(640, 90, 400, 130), 2.0);
  hl(W('al1', 'टेक्स्ट'), B('al1').e + 0.3, R(690, 144, 134, 32));
  E.move(W('al1', 'टेक्स्ट'), 'rb:alignL');
  E.move(W('al2', 'लेफ़्ट'), 'rb:alignL'); E.move(W('al2', 'बीच'), 'rb:alignC'); E.move(W('al2', 'राइट'), 'rb:alignR');
  full(B('al2').e - 0.3);
  clickText(B('al3').at(0.12), 'hd', 5);
  const tC = W('al3', 'सेंटर') + 0.15;
  E.click(tC, 'rb:alignC'); paraStyle(tC, ['hd'], {align: 'center'}); active(tC, {alignC: true});
  call(tC, B('al3').e, 'CENTER', 'rb:alignC', {keys: ['Ctrl', 'E'], dir: 'below'});
  keys(W('al3', 'कंट्रोल'), ['Ctrl', 'E']);
  clickText(B('al4').at(0.05), 'p1', 30); active(B('al4').at(0.05), {alignC: false});
  const tR = W('al4', 'राइट') + 0.1;
  E.click(tR, 'rb:alignR'); paraStyle(tR, ['p1'], {align: 'right'}); active(tR, {alignR: true});
  call(tR, W('al4', 'अलाइन', true) + 1.2, 'ALIGN RIGHT', 'rb:alignR', {keys: ['Ctrl', 'R'], dir: 'below'});
  const tL = W('al4', 'लेफ़्ट') + 0.1;
  E.click(tL, 'rb:alignL'); paraStyle(tL, ['p1'], {align: 'left'}); active(tL, {alignR: false});
  call(tL, B('al4').e + 0.2, 'ALIGN LEFT', 'rb:alignL', {keys: ['Ctrl', 'L'], dir: 'below'});
  const tJ = W('al5', 'जस्टिफ़ाई') + 0.15;
  E.click(tJ, 'rb:alignJ'); paraStyle(tJ, ['p1'], {align: 'justify'}); active(tJ, {alignJ: true});
  call(tJ, B('al5').e, 'JUSTIFY', 'rb:alignJ', {keys: ['Ctrl', 'J'], dir: 'below'});
  hl(tJ + 0.3, B('al5').e, 'para:p1', {color: '#19D3B3'});
  E.move(tJ + 0.7, {x: 1550, y: 620});
  active(B('al5').e + 0.2, {alignJ: false});
  // ===================================================================== 16. BULLETS & NUMBERING
  chip('bu1', 16, 'Bullets and Numbering');
  clickText(B('bu1').at(0.6), 'p2', 'end');
  const tL1 = B('bu2').at(0.42);
  te = typeSeq(tL1, [['l1', 'MS Word', {where: 'after:p2'}], ['l2', 'MS Excel', {where: 'after:l1'}], ['l3', 'PowerPoint', {where: 'after:l2'}], ['l4', 'Internet', {where: 'after:l3'}]], 11);
  E.move(tL1 + 0.3, {x: 1500, y: 720});
  need('bu3', te);
  selParas(B('bu3').s + 0.1, B('bu3').at(0.35), ['l1', 'l2', 'l3', 'l4']);
  const tBu = Math.max(W('bu3', 'बुलेट्स') + 0.15, B('bu3').at(0.35) + 0.45);
  cam(tBu - 0.4, R(640, 90, 500, 420), 1.6);
  E.click(tBu, 'rb:bullets'); paraStyle(tBu, ['l1', 'l2', 'l3', 'l4'], {list: 'bullet'}); active(tBu, {bullets: true});
  call(tBu, W('bu3', 'डॉट') + 0.8, 'BULLETS', 'rb:bullets', {dir: 'right'});
  const tNu = W('bu4', 'नंबरिंग') + 0.15;
  E.click(tNu, 'rb:numbering'); paraStyle(tNu, ['l1', 'l2', 'l3', 'l4'], {list: 'number'}); active(tNu, {bullets: false, numbering: true});
  call(tNu, B('bu4').e, 'NUMBERING', 'rb:numbering', {dir: 'right'});
  full(B('bu4').e);
  set(B('bu4').e, (S) => { S.sel = null; S.active = {}; });
  // ===================================================================== 17. SPACING
  chip('sp1', 17, 'Line and Paragraph Spacing');
  selPara(W('sp2', 'पैराग्राफ़') - 0.2, W('sp2', 'सेलेक्ट') + 0.2, 'p1');
  const tLS = W('sp2', 'क्लिक') - 0.1;
  cam(tLS - 0.5, R(700, 130, 460, 330), 1.8);
  E.click(tLS, 'rb:lineSpacing');
  openDD(tLS + 0.05, 'lineSpacing'); checkDD(tLS + 0.05, ['ls:1.0']);
  const t15 = W('sp3', 'चूज़') - 0.1;
  E.move(B('sp3').s, 'dd:ls:1.15');
  E.click(t15, 'dd:ls:1.5');
  closeDD(t15 + 0.05); paraStyle(t15 + 0.05, ['p1'], {ls: 1.5});
  call(t15 + 0.1, B('sp3').e, 'LINE SPACING 1.5', 'para:p1', {dir: 'below'});
  full(t15 + 0.15);
  const tSpM = B('sp4').at(0.1);
  E.click(tSpM, 'rb:lineSpacing'); openDD(tSpM + 0.05, 'lineSpacing'); checkDD(tSpM + 0.05, ['ls:1.5']);
  cam(tSpM - 0.2, R(700, 130, 460, 330), 1.8);
  E.move(W('sp4', 'पहले'), 'dd:addBefore'); E.move(W('sp4', 'बाद'), 'dd:removeAfter');
  hl(W('sp4', 'पहले'), B('sp4').e, R(830, 470, 320, 66));
  closeDD(B('sp4').e + 0.1); E.sfx.push({t: B('sp4').e + 0.1, k: 'key'});
  full(B('sp4').e + 0.1);
  set(B('sp4').e + 0.1, (S) => { S.sel = null; S.caret = {pid: 'p1'}; });
  // ===================================================================== 18. COPY CUT PASTE
  chip('cc1', 18, 'Copy, Cut and Paste');
  hl(B('cc1').at(0.2), B('cc1').e + 0.3, R(86, 96, 160, 96));
  cam(B('cc1').s, R(0, 90, 400, 130), 2.2);
  E.move(W('cc1', 'कॉपी'), 'rb:copy'); E.move(W('cc1', 'कट'), 'rb:cut'); E.move(W('cc1', 'पेस्ट'), 'rb:paste');
  full(B('cc1').e);
  selPara(W('cc2', 'सेलेक्ट') - 0.5, W('cc2', 'सेलेक्ट') + 0.1, 'p7');
  const tCp = W('cc2', 'कॉपी', true) + 0.6;
  E.click(W('cc2', 'क्लिक') - 0.1, 'rb:copy');
  keys(W('cc2', 'कंट्रोल'), ['Ctrl', 'C']);
  call(W('cc2', 'क्लिक') - 0.1, B('cc2').e, 'COPY', 'rb:copy', {keys: ['Ctrl', 'C'], dir: 'right'});
  cam(W('cc2', 'क्लिक') - 0.5, R(0, 90, 900, 600), 1.25);
  clickText(B('cc3').at(0.22), 'p8', 'start');
  const tPs = W('cc3', 'पेस्ट') + 0.1;
  E.click(tPs, 'rb:paste');
  set(tPs + 0.05, (S) => { const src = blk(S, 'p7'), d = blk(S, 'p8'); d.text = src.text; d.marks = JSON.parse(JSON.stringify(src.marks)); d.style = {...src.style}; d.squig = [{w: 'are', kind: 'grammar'}]; S.caret = {pid: 'p8'}; });
  keys(W('cc3', 'कंट्रोल'), ['Ctrl', 'V']);
  call(tPs, B('cc3').e, 'PASTE', 'rb:paste', {keys: ['Ctrl', 'V'], dir: 'right'});
  hl(tPs + 0.2, B('cc3').e, 'para:p8', {color: '#19D3B3'});
  selPara(B('cc4').at(0.08), B('cc4').at(0.22), 'p8');
  const tCut = Math.max(W('cc4', 'हटा'), B('cc4').at(0.22) + 0.45);
  E.click(tCut, 'rb:cut');
  set(tCut + 0.05, (S) => { const b = blk(S, 'p8'); b.text = ''; b.marks = []; b.squig = []; S.sel = null; S.caret = {pid: 'p8'}; });
  keys(W('cc4', 'कंट्रोल'), ['Ctrl', 'X']);
  call(tCut, B('cc4').e, 'CUT', 'rb:cut', {keys: ['Ctrl', 'X'], dir: 'right'});
  // move it: click at end of heading, Enter, paste
  const tMv = Math.max(W('cc4', 'दूसरी'), tCut + 0.6);
  clickText(tMv, 'hd', 'end');
  set(tMv + 0.35, (S) => { const i = S.doc.blocks.findIndex((x) => x.id === 'hd'); S.doc.blocks.splice(i + 1, 0, {id: 'p0', type: 'p', text: '', style: {}, marks: []}); S.caret = {pid: 'p0'}; });
  E.sfx.push({t: tMv + 0.35, k: 'key'});
  const tP2 = Math.max(W('cc4', 'ले') + 0.2, tMv + 0.8);
  keys(tP2, ['Ctrl', 'V']);
  set(tP2, (S) => { const d = blk(S, 'p0'); d.text = 'Admission are open for all students.'; d.marks = [{a: 0, b: 36, st: {hl: '#FFFF00'}}]; d.squig = [{w: 'are', kind: 'grammar'}]; const p8 = S.doc.blocks.findIndex((x) => x.id === 'p8'); S.doc.blocks.splice(p8, 1); });
  hl(tP2 + 0.2, B('cc4').e + 0.3, 'para:p0', {color: '#19D3B3'});
  E.move(B('cc5').at(0.2), {x: 1500, y: 650});
  call(B('cc5').s, W('cc5', 'कट'), 'COPY  =  Original stays', 'para:p7', {dir: 'below'});
  call(W('cc5', 'कट'), B('cc5').e, 'CUT  =  Text moves', 'para:p0', {dir: 'below'});
  // ===================================================================== 19. UNDO REDO
  chip('ur1', 19, 'Undo and Redo');
  cam(B('ur1').at(0.2), R(40, 0, 200, 48), 2.4);
  E.move(W('ur1', 'अनडू'), 'qat:undo');
  hl(W('ur1', 'अनडू'), B('ur1').e, 'qat:undo');
  call(W('ur1', 'अनडू'), B('ur1').e, 'UNDO', 'qat:undo', {keys: ['Ctrl', 'Z'], dir: 'below'});
  keys(W('ur1', 'कंट्रोल'), ['Ctrl', 'Z']);
  full(B('ur1').e);
  selPara(B('ur2').at(0.1), B('ur2').at(0.25), 'p7');
  const tDel = W('ur2', 'डिलीट');
  keys(tDel, ['Delete'], 1.2);
  set(tDel + 0.05, (S) => { blk(S, 'p7').hidden = true; S.sel = null; S.caret = {pid: 'l4'}; });
  const tUn = W('ur2', 'अनडू') + 0.1;
  E.click(tUn, 'qat:undo');
  set(tUn + 0.05, (S) => { blk(S, 'p7').hidden = false; });
  hl(tUn + 0.2, B('ur2').e, 'para:p7', {color: '#19D3B3'});
  const tRe = W('ur3', 'दोबारा');
  E.click(tRe, 'qat:redo');
  set(tRe + 0.05, (S) => { blk(S, 'p7').hidden = true; });
  call(tRe, B('ur3').e, 'REDO', 'qat:redo', {keys: ['Ctrl', 'Y'], dir: 'below'});
  keys(W('ur3', 'कंट्रोल'), ['Ctrl', 'Y']);
  // ===================================================================== 20. FORMAT PAINTER
  chip('fp1', 20, 'Format Painter');
  cam(B('fp1').at(0.3), R(80, 150, 200, 50), 2.4);
  E.move(W('fp1', 'फ़ॉर्मेट'), 'rb:formatPainter');
  hl(W('fp1', 'फ़ॉर्मेट'), B('fp2').e, 'rb:formatPainter');
  full(B('fp2').s + 0.3);
  clickText(W('fp3', 'फ़ॉर्मेटेड') + 0.3, 'p1', 31);
  active(W('fp3', 'फ़ॉर्मेटेड') + 0.3, {bold: true, italic: true, underline: true});
  const tFP = W('fp3', 'पेंटर') + 0.2;
  E.click(tFP, 'rb:formatPainter');
  set(tFP + 0.05, (S) => { S.painter = true; S.active = {...S.active, formatPainter: true}; });
  call(tFP, B('fp3').e, 'FORMAT PAINTER', 'rb:formatPainter', {keys: ['Ctrl', 'Shift', 'C'], dir: 'right'});
  E.move(W('fp3', 'ब्रश'), {x: 760, y: 620});
  selWord(W('fp4', 'ड्रैग') - 0.3, W('fp4', 'ड्रैग') + 0.4, 'p2', 'Our Courses:');
  set(W('fp4', 'ड्रैग') + 0.45, (S) => { const b = blk(S, 'p2'); b.style = {...b.style, bold: true, italic: true, underline: true}; S.painter = false; S.sel = null; S.active = {}; S.caret = {pid: 'p2'}; });
  hl(W('fp4', 'सेम'), B('fp4').e, 'para:p2', {color: '#19D3B3'});
  E.move(W('fp4', 'सेम') + 0.3, {x: 1500, y: 700});
  // ===================================================================== 21. INSERT TAB
  chip('in1', 21, 'Insert Tab');
  tab(W('in1', 'इन्सर्ट') + 0.1, 'Insert');
  cam(W('in1', 'इन्सर्ट'), R(0, 50, 1400, 168), 1.35);
  [['टेबल', 'table'], ['पिक्चर', 'pictures'], ['शेप्स', 'shapes'], ['हेडर', 'header'], ['फ़ुटर', 'footer'], ['पेज', 'pageNumber']].forEach(([w, id], i, arr) => {
    const t0 = W('in2', w), t1 = i < arr.length - 1 ? W('in2', arr[i + 1][0]) : B('in2').e;
    hl(t0, t1, 'rb:Insert:' + id); E.move(t0 + 0.05, 'rb:Insert:' + id);
  });
  full(B('in2').e);
  // ===================================================================== 22. TABLES
  chip('ta1', 22, 'Tables');
  clickText(B('ta1').at(0.2), 'l4', 'end');
  set(B('ta1').at(0.45), (S) => { const i = S.doc.blocks.findIndex((x) => x.id === 'p7'); S.doc.blocks.splice(i + 1, 0, {id: 'pt', type: 'p', text: '', style: {}, marks: []}); S.caret = {pid: 'pt'}; });
  E.sfx.push({t: B('ta1').at(0.45), k: 'key'});
  scrollShow(B('ta1').at(0.6), B('ta1').at(0.6) + 0.7, 4 * 40 + 20);
  E.sfx.push({t: B('ta1').at(0.62), k: 'scroll'});
  const tTb = W('ta2', 'क्लिक') - 0.1;
  cam(tTb - 0.4, R(180, 90, 360, 460), 1.7);
  E.click(tTb, 'rb:table');
  openDD(tTb + 0.05, 'table');
  const gridT = W('ta2', 'ग्रिड');
  const path = [[1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [3, 4]];
  path.forEach(([c, r], i) => {
    const tt = gridT + 0.2 + i * ((W('ta2', 'सेलेक्ट') - gridT) / path.length);
    E.move(tt, `dd:grid:${c}x${r}`);
    set(tt, (S) => { const ch = {}; for (let rr = 1; rr <= r; rr++) for (let cc = 1; cc <= c; cc++) ch[`grid:${cc}x${rr}`] = true; ch[`gridsize:${c}x${r}`] = true; S.ddChecked = ch; });
  });
  const tTI = W('ta2', 'सेलेक्ट') + 0.15;
  E.click(tTI, 'dd:grid:3x4');
  set(tTI + 0.05, (S) => { S.dd = null; const i = S.doc.blocks.findIndex((x) => x.id === 'pt'); S.doc.blocks.splice(i, 1, {id: 'tb', type: 'table', rows: 4, cols: 3, cells: [['', '', ''], ['', '', ''], ['', '', ''], ['', '', '']], reveal: tTI + 0.05, boldHeader: true}); S.caret = null; S.ctxTabs = ['Table Design']; S.doc.blocks.find((b) => b.id === 'tb').selected = true; });
  call(tTI + 0.3, B('ta2').e + 0.3, '3 x 4 TABLE', 'block:tb', {dir: 'right'});
  full(tTI + 0.1);
  // type cells
  const rows = [['Course', 'Duration', 'Fees'], ['MS Word', '1 Month', 'Rs. 1500'], ['MS Excel', '2 Months', 'Rs. 2500'], ['PowerPoint', '1 Month', 'Rs. 1500']];
  let tc = W('ta3', 'सेल') - 0.3;
  E.click(tc, 'cell:tb:0:0');
  tc += 0.25;
  rows.forEach((row, r) => row.forEach((txt, c) => {
    const fast = r > 0;
    const times = typingTimes(txt, fast ? 30 : 9, r * 10 + c);
    const t0 = tc;
    set(t0, (S) => { const b = blk(S, 'tb'); b.cells[r][c] = txt; b.typing = {...(b.typing || {}), [`${r},${c}`]: {t0, times}}; });
    E.keysfx(t0, times);
    tc = t0 + times[times.length - 1] + (fast ? 0.12 : 0.35);
    if (!(r === 3 && c === 2)) { E.sfx.push({t: tc - 0.08, k: 'key'}); if (r === 0) keys(tc - 0.1, ['Tab'], 0.9); }
    if (r === 0 && c === 2) tc = Math.max(tc, B('ta4').e);
  }));
  ff(B('ta4').e, tc, '⏩ 3x Speed');
  need('ta5', tc);
  E.move(W('ta3', 'डेटा'), {x: 1450, y: 760});
  const tTD = Math.max(tc + 0.2, W('ta5', 'टेबल', true) + 0.4);
  tab(tTD, 'Table Design');
  cam(tTD - 0.3, R(0, 50, 1300, 168), 1.45);
  hl(tTD, B('ta5').e, 'tab:Table Design');
  const tSty = W('ta5', 'डिज़ाइन', true) + 0.6;
  E.move(tSty - 0.5, 'rb:tblStyle1');
  E.click(tSty, 'rb:tblStyle0');
  set(tSty + 0.05, (S) => { blk(S, 'tb').style = 'grid'; });
  call(tSty, B('ta5').e + 0.4, 'TABLE STYLES', 'rb:tblStyle0', {dir: 'below'});
  full(B('ta5').e + 0.3);
  // ===================================================================== 23. PICTURES & SHAPES
  chip('pi1', 23, 'Pictures and Shapes');
  set(B('pi1').s, (S) => { blk(S, 'tb').selected = false; S.ctxTabs = []; });
  tab(B('pi1').at(0.3), 'Insert');
  scrollShow(B('pi1').at(0.1), B('pi1').at(0.35), 340);
  E.sfx.push({t: B('pi1').at(0.12), k: 'scroll'});
  set(B('pi1').at(0.2), (S) => { S.doc.blocks.push({id: 'pp', type: 'p', text: '', style: {}, marks: []}); S.caret = {pid: 'pp'}; });
  const tPi = W('pi1', 'पिक्चर्स') + 0.2;
  cam(tPi - 0.4, R(240, 90, 360, 250), 1.9);
  E.click(tPi, 'rb:pictures');
  openDD(tPi + 0.05, 'pictures');
  const tDev = W('pi1', 'दिस') + 0.3;
  E.click(tDev, 'dd:pic:device');
  full(tDev + 0.1);
  dlg(tDev + 0.15, 'insertPicture');
  const tImg = W('pi2', 'इमेज');
  E.click(tImg, 'dlg:img:lab');
  set(tImg + 0.05, (S) => { S.dlgVals.img = 'img:lab'; });
  const tInsP = W('pi2', 'इन्सर्ट') + 0.1;
  E.click(tInsP, 'dlg:dlgInsert');
  set(tInsP + 0.05, (S) => { S.dlg = null; const i = S.doc.blocks.findIndex((x) => x.id === 'pp'); S.doc.blocks.splice(i, 1, {id: 'pic', type: 'pic', w: 520, reveal: tInsP + 0.05, selected: true}); S.ctxTabs = ['Picture Format']; S.caret = null; });
  call(tInsP + 0.3, B('pi2').e, 'PICTURE INSERTED', 'block:pic', {dir: 'right'});
  // pi3 resize via corner handle
  const tRs0 = W('pi3', 'ड्रैग') - 0.3, tRs1 = tRs0 + 1.0;
  E.drag(tRs0, tRs1, (S) => { const r = resolveRect('block:pic', S, tRs0); return {x: r.x + r.w, y: r.y + r.h}; }, (S) => { const r = resolveRect('block:pic', S, tRs0); return {x: r.x + 400, y: r.y + 400 * 0.62}; });
  set(tRs0, (S) => { blk(S, 'pic').resize = {t0: tRs0, t1: tRs1, w0: 520, w1: 400}; });
  cam(W('pi3', 'कॉर्नर्स') - 0.2, R(560, 520, 600, 380), 1.5);
  call(W('pi3', 'सर्कल्स'), B('pi3').e, 'RESIZE HANDLES', 'block:pic', {dir: 'right'});
  set(tRs1 + 0.05, (S) => { const b = blk(S, 'pic'); b.w = 400; delete b.resize; });
  full(B('pi3').e);
  // shapes
  set(B('pi4').s, (S) => { blk(S, 'pic').selected = false; S.ctxTabs = []; S.tab = 'Insert'; });
  const tShp = W('pi4', 'शेप्स') + 0.1;
  cam(tShp - 0.4, R(330, 90, 440, 420), 1.6);
  E.click(tShp, 'rb:shapes');
  openDD(tShp + 0.05, 'shapes');
  E.move(W('pi4', 'रेक्टेंगल'), 'dd:shape:1_0'); E.move(W('pi4', 'सर्कल'), 'dd:shape:2_0'); E.move(W('pi4', 'एरो'), 'dd:shape:3_1'); E.move(W('pi4', 'स्टार'), 'dd:shape:star5');
  const tStar = W('pi5', 'चूज़') - 0.2;
  E.click(tStar, 'dd:shape:star5');
  closeDD(tStar + 0.05);
  full(tStar + 0.1);
  const sx = 0.66, sy0 = 0.43;
  const tD0 = W('pi5', 'ड्रैग') - 0.3, tD1 = tD0 + 0.9;
  set(tStar + 0.06, (S) => { S.crosshair = true; });
  E.drag(tD0, tD1, (S) => resolveRect(`page:${sx}:${sy0}`, S, tD0), (S) => { const r = resolveRect(`page:${sx}:${sy0}`, S, tD0); return {x: r.x + 220, y: r.y + 210}; });
  set(tD0, (S) => { const pw = 794 * 1.3, ph = 1123 * 1.3; S.doc.shapes.push({id: 'star', x: sx * pw, y: sy0 * ph, w: 220, h: 210, fill: '#4472C4', grow: {t0: tD0, t1: tD1}}); });
  set(tD1 + 0.05, (S) => { S.crosshair = false; const s = S.doc.shapes[0]; delete s.grow; s.selected = true; S.ctxTabs = ['Shape Format']; });
  const tSF = W('pi5', 'शेप फ़ॉर्मेट') + 0.1;
  tab(tSF, 'Shape Format');
  cam(tSF - 0.3, R(0, 50, 900, 300), 1.6);
  const tFill = W('pi5', 'कलर') - 0.3;
  E.click(tFill, 'rb:shapeFill');
  openDD(tFill + 0.05, 'shapeFill');
  const tOr = B('pi5').e - 0.1;
  E.click(tOr, 'dd:color:orange');
  closeDD(tOr + 0.05);
  set(tOr + 0.05, (S) => { S.doc.shapes[0].fill = '#FFC000'; });
  call(tFill, B('pi5').e + 0.5, 'SHAPE FILL', 'rb:shapeFill', {dir: 'right'});
  full(tOr + 0.1);
  // ===================================================================== 24. LAYOUT
  chip('pl1', 24, 'Page Layout');
  set(B('pl1').s, (S) => { S.doc.shapes[0].selected = false; S.ctxTabs = []; });
  scrollTo(B('pl1').s, B('pl1').at(0.25), 0);
  E.sfx.push({t: B('pl1').at(0.02), k: 'scroll'});
  tab(W('pl1', 'लेआउट') + 0.1, 'Layout');
  hl(W('pl1', 'लेआउट') + 0.2, B('pl1').e, 'tab:Layout');
  call(W('pl1', 'पेज'), B('pl1').e + 0.2, 'LAYOUT  (Page Layout)', 'tab:Layout', {dir: 'below'});
  hl(B('pl2').at(0.3), B('pl2').e, grp('Layout', 'Page Setup'));
  cam(B('pl2').s, R(0, 50, 700, 170), 1.8);
  E.move(W('pl2', 'मार्जिन्स'), 'rb:margins'); E.move(W('pl2', 'ओरिएंटेशन'), 'rb:orientation'); E.move(W('pl2', 'साइज़'), 'rb:size');
  // ===================================================================== 25. MARGINS
  chip('mg1', 25, 'Margins');
  full(B('mg1').s);
  hl(B('mg1').at(0.3), B('mg1').e, 'pagebox:');
  call(B('mg1').at(0.3), B('mg1').e + 0.2, 'MARGIN  =  Empty space around page', {x: 960, y: 330}, {dir: 'below'});
  const tMg = W('mg2', 'क्लिक') - 0.2;
  E.click(tMg, 'rb:margins');
  openDD(tMg + 0.05, 'margins'); checkDD(tMg + 0.05, ['mg:Normal']);
  cam(tMg - 0.3, R(10, 100, 380, 460), 1.6);
  E.move(W('mg2', 'नॉर्मल'), 'dd:mg:Normal'); E.move(W('mg2', 'नैरो'), 'dd:mg:Narrow'); E.move(W('mg2', 'मॉडरेट'), 'dd:mg:Moderate'); E.move(W('mg2', 'वाइड'), 'dd:mg:Wide');
  const tNar = B('mg3').s + 0.1;
  E.click(tNar, 'dd:mg:Narrow');
  closeDD(tNar + 0.05); set(tNar + 0.05, (S) => { S.page.margins = 'narrow'; });
  full(tNar + 0.1);
  const tNor = W('mg3', 'नॉर्मल') - 0.5;
  E.click(tNor, 'rb:margins'); openDD(tNor + 0.05, 'margins'); checkDD(tNor + 0.05, ['mg:Narrow']);
  E.click(W('mg3', 'नॉर्मल') + 0.3, 'dd:mg:Normal');
  closeDD(W('mg3', 'नॉर्मल') + 0.35); set(W('mg3', 'नॉर्मल') + 0.35, (S) => { S.page.margins = 'normal'; });
  call(W('mg3', 'नॉर्मल') + 0.4, B('mg3').e, 'OFFICE LETTERS  →  NORMAL', 'rb:margins', {dir: 'right'});
  // ===================================================================== 26. ORIENTATION
  chip('or1', 26, 'Orientation');
  const tOrB = B('or1').at(0.4);
  E.click(tOrB, 'rb:orientation'); openDD(tOrB + 0.05, 'orientation'); checkDD(tOrB + 0.05, ['or:Portrait']);
  cam(tOrB - 0.3, R(60, 100, 280, 260), 1.8);
  E.move(W('or2', 'पोर्ट्रेट'), 'dd:or:Portrait'); E.move(W('or2', 'लैंडस्केप'), 'dd:or:Landscape');
  const tLand = W('or3', 'क्लिक') - 0.1;
  E.click(tLand, 'dd:or:Landscape');
  closeDD(tLand + 0.05); set(tLand + 0.05, (S) => { S.page.orient = 'landscape'; });
  full(tLand + 0.1);
  call(tLand + 0.3, W('or3', 'हम'), 'LANDSCAPE', {x: 960, y: 330}, {dir: 'below'});
  const tPo = W('or3', 'पोर्ट्रेट') - 0.4;
  E.click(tPo, 'rb:orientation'); openDD(tPo + 0.05, 'orientation'); checkDD(tPo + 0.05, ['or:Landscape']);
  E.click(B('or3').e - 0.1, 'dd:or:Portrait');
  closeDD(B('or3').e - 0.05); set(B('or3').e - 0.05, (S) => { S.page.orient = 'portrait'; });
  // ===================================================================== 27. SIZE
  chip('sz1', 27, 'Page Size');
  const tSzB = B('sz1').at(0.3);
  E.click(tSzB, 'rb:size'); openDD(tSzB + 0.05, 'size', []); checkDD(tSzB + 0.05, ['sz:A4']);
  set(tSzB + 0.05, (S) => { S.dd = {name: 'sizeL'}; });
  cam(tSzB - 0.3, R(150, 100, 320, 480), 1.6);
  E.move(W('sz2', 'ए'), 'dd:sz:A4'); E.move(W('sz2', 'लेटर'), 'dd:sz:Letter');
  call(W('sz2', 'ए'), B('sz2').e, 'A4  =  21 x 29.7 cm', 'dd:sz:A4', {dir: 'right'});
  E.click(W('sz3', 'ए'), 'dd:sz:A4');
  closeDD(W('sz3', 'ए') + 0.05);
  full(W('sz3', 'ए') + 0.1);
  // ===================================================================== 28. DESIGN
  chip('de1', 28, 'Design Tab');
  tab(B('de1').at(0.4), 'Design');
  cam(B('de2').s, R(0, 50, 1000, 170), 1.6);
  E.move(W('de2', 'थीम्स'), 'rb:themes'); hl(W('de2', 'थीम्स'), W('de2', 'डॉक्यूमेंट'), 'rb:themes');
  hl(W('de2', 'डॉक्यूमेंट'), B('de2').e, grp('Design', 'Document Formatting'));
  [0, 1, 2, 3].forEach((i) => E.move(W('de2', 'डॉक्यूमेंट') + 0.4 + i * 0.5, 'rb:docFmt' + (i + 1)));
  const tCol = W('de3', 'कलर्स');
  E.move(tCol, 'rb:colors'); hl(tCol, W('de3', 'फ़ॉन्ट्स'), 'rb:colors');
  E.move(W('de3', 'फ़ॉन्ट्स'), 'rb:fonts'); hl(W('de3', 'फ़ॉन्ट्स'), B('de3').e, 'rb:fonts');
  call(tCol, B('de3').e, 'COLORS  &  FONTS', 'rb:colors', {dir: 'below'});
  // ===================================================================== 29. PAGE BORDERS & WATERMARK
  chip('pb1', 29, 'Page Borders and Watermark');
  cam(B('pb1').s, R(1300, 50, 620, 170), 1.8);
  hl(B('pb1').at(0.3), B('pb1').e, grp('Design', 'Page Background'));
  E.move(B('pb1').at(0.5), 'rb:watermark');
  const tPB = W('pb2', 'क्लिक') - 0.1;
  E.click(tPB, 'rb:pageBorders');
  full(tPB + 0.1);
  dlg(tPB + 0.15, 'pageBorders', {pbSetting: 'None', pbStyle: 0});
  const tBox = W('pb2', 'बॉक्स') + 0.1;
  cam(tBox - 0.3, R(560, 160, 800, 700), 1.3);
  E.click(tBox, 'dlg:pb:Box'); set(tBox + 0.05, (S) => { S.dlgVals.pbSetting = 'Box'; });
  E.click(W('pb2', 'स्टाइल') + 0.1, 'dlg:pb:style3'); set(W('pb2', 'स्टाइल') + 0.15, (S) => { S.dlgVals.pbStyle = 3; });
  E.click(W('pb2', 'कलर') - 0.1, 'dlg:pb:color'); set(W('pb2', 'कलर') - 0.05, (S) => { S.dlgVals.pbColorOpen = true; });
  E.click(W('pb2', 'सेलेक्ट') + 0.1, 'dlg:pb:colorBlue'); set(W('pb2', 'सेलेक्ट') + 0.15, (S) => { S.dlgVals.pbColorOpen = false; S.dlgVals.pbColor = 'blue'; });
  const tOK = W('pb2', 'ओके') + 0.1;
  E.click(tOK, 'dlg:dlgOK');
  set(tOK + 0.05, (S) => { S.dlg = null; S.page.border = {style: 'double', width: 5, color: '#0070C0'}; });
  full(tOK + 0.1);
  call(tOK + 0.3, B('pb2').e + 0.3, 'PAGE BORDER', {x: 960, y: 290}, {dir: 'below'});
  E.move(tOK + 0.4, {x: 1600, y: 600});
  const tWm = W('pb4', 'क्लिक') - 0.1;
  cam(B('pb3').s, R(1300, 50, 620, 170), 1.8);
  E.move(W('pb3', 'वॉटरमार्क', true), 'rb:watermark');
  hl(B('pb3').at(0.1), B('pb3').e, 'rb:watermark');
  E.click(tWm, 'rb:watermark');
  openDD(tWm + 0.05, 'watermark');
  cam(tWm, R(1050, 180, 450, 500), 1.6);
  E.move(W('pb4', 'कॉन्फ़िडेंशियल') - 0.3, 'dd:wm:DO NOT COPY');
  const tConf = W('pb4', 'कॉन्फ़िडेंशियल') + 0.4;
  E.click(tConf, 'dd:wm:CONFIDENTIAL');
  closeDD(tConf + 0.05); set(tConf + 0.05, (S) => { S.page.watermark = 'CONFIDENTIAL'; });
  full(tConf + 0.1);
  call(tConf + 0.4, B('pb4').e, 'WATERMARK', {x: 960, y: 640}, {dir: 'below'});
  // ===================================================================== 30. HEADER & FOOTER
  chip('hf1', 30, 'Header and Footer');
  hl(W('hf1', 'हेडर', true) + 0.2, W('hf1', 'फ़ुटर', false) + 0.3, R(444, 262, 1032, 125));
  call(W('hf1', 'हेडर', true) + 0.2, B('hf1').e, 'HEADER AREA  (Top Margin)', R(444, 262, 1032, 125), {dir: 'below'});
  tab(B('hf2').at(0.15), 'Insert');
  hl(B('hf2').at(0.4), B('hf2').e, R(860, 92, 330, 124));
  cam(B('hf2').at(0.3), R(700, 50, 600, 170), 1.8);
  const tHd = W('hf3', 'हेडर') + 0.1;
  E.click(tHd, 'rb:header');
  openDD(tHd + 0.05, 'header');
  cam(tHd, R(800, 100, 420, 520), 1.5);
  const tBl = W('hf3', 'ब्लैंक') + 0.2;
  E.click(tBl, 'dd:hd:Blank');
  set(tBl + 0.05, (S) => { S.dd = null; S.hfEdit = 'header'; S.ctxTabs = ['Header & Footer']; S.tab = 'Header & Footer'; S.header = {text: ''}; S.caret = null; });
  full(tBl + 0.1);
  const tHT = W('hf3', 'टाइप') + 0.2;
  const hTimes = typingTimes('LEARN VEXA Computer Classes', 12, 77);
  set(tHT, (S) => { S.header = {text: 'LEARN VEXA Computer Classes', typing: {t0: tHT, times: hTimes}}; });
  E.keysfx(tHT, hTimes);
  set(tHT + hTimes[hTimes.length - 1] + 0.1, (S) => { delete S.header.typing; });
  E.move(tHT + 0.2, {x: 1300, y: 460});
  cam(tHT, R(500, 280, 700, 120), 1.6);
  full(B('hf3').e + 0.2);
  const tCl = W('hf4', 'क्लोज़') + 0.3;
  cam(tCl - 0.5, R(1200, 50, 700, 170), 1.6);
  E.click(tCl, 'rb:closeHF');
  set(tCl + 0.05, (S) => { S.hfEdit = null; S.ctxTabs = []; S.tab = 'Insert'; S.caret = {pid: 'hd'}; });
  call(tCl - 0.2, B('hf4').e, 'CLOSE HEADER AND FOOTER', 'rb:Header & Footer:closeHF', {dir: 'below'});
  keys(W('hf4', 'डबल'), ['Double Click'], 1.4);
  full(B('hf4').e);
  // ===================================================================== 31. PAGE NUMBERS
  chip('pn1', 31, 'Page Numbers');
  E.move(B('pn1').at(0.4), 'rb:pageNumber');
  const tPN = W('pn2', 'क्लिक') - 0.2;
  cam(tPN - 0.3, R(900, 100, 640, 420), 1.6);
  E.click(tPN, 'rb:pageNumber');
  openDD(tPN + 0.05, 'pageNumber');
  const tBot = W('pn2', 'बॉटम') + 0.1;
  E.move(tBot, 'dd:pn:Bottom of Page');
  set(tBot + 0.15, (S) => { S.dd2 = {name: 'pnBottom'}; });
  E.move(W('pn2', 'सेंटर') - 0.1, 'dd:pnb:1', {});
  const tPlain = W('pn2', 'सेलेक्ट') + 0.1;
  E.click(tPlain, 'dd:pnb:2');
  set(tPlain + 0.05, (S) => { S.dd = null; S.dd2 = null; S.page.pageNumber = true; S.hfEdit = 'footer'; S.ctxTabs = ['Header & Footer']; S.tab = 'Header & Footer'; });
  full(tPlain + 0.1);
  scrollTo(tPlain + 0.1, tPlain + 0.8, 860);
  E.sfx.push({t: tPlain + 0.15, k: 'scroll'});
  call(B('pn3').at(0.4), B('pn3').e + 0.4, 'PAGE NUMBER', 'page:0.5:0.95', {dir: 'above'});
  E.move(B('pn3').at(0.3), 'page:0.55:0.97');
  const tCl2 = B('pn3').e + 0.3;
  E.dbl(tCl2, 'page:0.5:0.6');
  set(tCl2 + 0.15, (S) => { S.hfEdit = null; S.ctxTabs = []; S.tab = 'Insert'; });
  scrollTo(tCl2 + 0.3, tCl2 + 1.0, 0);
  E.sfx.push({t: tCl2 + 0.35, k: 'scroll'});
  // ===================================================================== 32. FIND & REPLACE
  chip('fr1', 32, 'Find and Replace');
  tab(B('fr1').at(0.3), 'Home');
  cam(B('fr1').at(0.5), R(1640, 90, 140, 130), 2.4);
  hl(B('fr1').at(0.5), B('fr1').e, R(1660, 96, 100, 96));
  E.move(B('fr1').at(0.55), 'rb:find');
  full(B('fr1').e);
  const tCF = W('fr2', 'कंट्रोल');
  keys(tCF, ['Ctrl', 'F']);
  set(tCF + 0.3, (S) => { S.pane = 'nav'; S.navQ = ''; });
  const tNQ = W('fr2', 'सर्च') - 0.5;
  const nqTimes = typingTimes('Word', 7, 5);
  set(tNQ, (S) => { S.navQ = {text: 'Word', t0: tNQ, times: nqTimes}; });
  E.keysfx(tNQ, nqTimes);
  set(tNQ + nqTimes[3] + 0.2, (S) => { S.findQ = 'Word'; });
  call(W('fr2', 'नेविगेशन'), W('fr2', 'सर्च'), 'NAVIGATION PANE', R(0, 218, 300, 200), {dir: 'right'});
  call(tNQ + 1, B('fr2').e + 0.2, 'MATCHES HIGHLIGHTED', 'word:p1:Word', {dir: 'below'});
  E.move(tNQ + 0.8, {x: 160, y: 420});
  // close pane, open replace
  const tCH = W('fr3', 'कंट्रोल');
  set(tCH - 0.4, (S) => { S.pane = null; S.findQ = null; });
  E.click(tCH - 0.45, {x: 284, y: 236});
  keys(tCH, ['Ctrl', 'H']);
  dlg(tCH + 0.3, 'replace');
  cam(tCH + 0.3, R(560, 300, 800, 360), 1.6);
  const tFW = W('fr3', 'फ़ाइंड');
  E.click(tFW - 0.2, 'dlg:findWhat');
  dlgType(tFW, 'findWhat', 'MS', 6);
  const tRW = W('fr3', 'रिप्लेस', true);
  E.click(tRW - 0.15, 'dlg:replaceWith');
  dlgType(tRW, 'replaceWith', 'Microsoft', 10);
  const tRA = W('fr4', 'क्लिक') - 0.2;
  E.click(tRA, 'dlg:fr:replaceAll');
  set(tRA + 0.1, (S) => {
    S.doc.blocks.forEach((b) => { delete b.typing; if (b.type === 'p') b.text = b.text.replace(/\bMS\b/g, 'Microsoft'); if (b.type === 'table') b.cells = b.cells.map((r) => r.map((c) => c.replace(/\bMS\b/g, 'Microsoft'))); });
    S.dlg = 'doneMsg'; S.dlgVals = {count: 4};
  });
  E.click(W('fr4', 'बदल') + 0.2, 'dlg:msgOK');
  set(W('fr4', 'बदल') + 0.25, (S) => { S.dlg = null; S.dlgFocus = null; });
  full(W('fr4', 'बदल') + 0.3);
  hl(W('fr4', 'बदल') + 0.4, B('fr4').e + 0.4, R(444, 600, 1032, 300), {color: '#19D3B3'});
  // ===================================================================== 33. SPELLING & GRAMMAR
  chip('sg1', 33, 'Spelling and Grammar');
  cam(W('sg1', 'स्पेलिंग'), R(800, 560, 400, 120), 1.9);
  hl(W('sg1', 'लाल'), B('sg1').e + 0.2, 'word:p1:documnets', {color: '#e3242b'});
  call(W('sg1', 'लाल'), B('sg1').e + 0.2, 'RED LINE  =  SPELLING', 'word:p1:documnets', {dir: 'below'});
  cam(B('sg2').s, R(560, 430, 500, 80), 2.0);
  hl(B('sg2').at(0.2), B('sg2').e, 'word:p0:are', {color: '#2b6cc4'});
  call(B('sg2').at(0.3), B('sg2').e + 0.2, 'BLUE DOUBLE LINE  =  GRAMMAR', 'word:p0:are', {dir: 'below'});
  cam(B('sg3').s, R(800, 560, 400, 280), 1.7);
  const tRC = W('sg3', 'राइट') + 0.2;
  E.rclick(tRC, 'word:p1:documnets');
  set(tRC + 0.05, (S, tt) => { const r = resolveRect('word:p1:documnets', S, tt); S.dd = {name: 'spellCtx', arg: [Math.round(r.x + 30), Math.round(r.y + r.h + 4)]}; });
  const tSug = W('sg3', 'चूज़');
  E.click(tSug, 'dd:sug:documents');
  set(tSug + 0.05, (S) => { S.dd = null; const b = blk(S, 'p1'); b.text = b.text.replace('documnets', 'documents'); b.squig = []; });
  full(B('sg3').e);
  const tRv = W('sg4', 'रिव्यू') + 0.1;
  tab(tRv, 'Review');
  cam(tRv - 0.2, R(0, 50, 500, 170), 2.0);
  const tSp = W('sg4', 'एडिटर') - 0.1;
  E.move(W('sg4', 'स्पेलिंग'), 'rb:spelling');
  E.click(tSp, 'rb:spelling');
  call(W('sg4', 'स्पेलिंग'), B('sg4').e, 'SPELLING & GRAMMAR  /  EDITOR', 'rb:spelling', {keys: ['F7'], dir: 'right'});
  keys(W('sg4', 'एफ़'), ['F7']);
  set(tSp + 0.1, (S) => { S.pane = 'editor'; S.editorDone = false; });
  full(tSp + 0.1);
  const tIs = B('sg4').e + 0.3;
  E.click(tIs, 'ed:sug');
  set(tIs + 0.05, (S) => { const b = blk(S, 'p0'); b.text = b.text.replace('are open', 'is open'); b.squig = []; b.marks = [{a: 0, b: b.text.length, st: {hl: '#FFFF00'}}]; S.editorDone = true; });
  set(tIs + 1.4, (S) => { S.pane = null; });
  // ===================================================================== 34. WORD COUNT
  chip('wc1', 34, 'Word Count');
  cam(B('wc1').s, R(0, 50, 500, 170), 2.0);
  E.move(W('wc1', 'वर्ड'), 'rb:wordCount');
  hl(W('wc1', 'वर्ड'), B('wc1').e + 0.3, 'rb:wordCount');
  const tWC = B('wc1').e + 0.1;
  E.click(tWC, 'rb:wordCount');
  set(tWC + 0.05, (S) => { const ws = []; let chars = 0, sp = 0, paras = 0; S.doc.blocks.forEach((b) => { if (b.hidden) return; const tx = b.type === 'p' ? b.text : b.type === 'table' ? b.cells.flat().join(' ') : ''; if (b.type === 'p' && tx) paras++; ws.push(...tx.split(/\s+/).filter(Boolean)); chars += tx.replace(/\s/g, '').length; sp += tx.length; }); S.dlg = 'wordCount'; S.dlgVals = {pages: 1, words: ws.length, chars, charsSp: sp, paras, lines: paras + 8}; });
  full(tWC + 0.1);
  cam(B('wc2').s, R(760, 300, 400, 400), 1.6);
  E.move(W('wc2', 'पेजेज़'), {x: 1000, y: 400});
  hl(W('wc2', 'वर्ड्स'), B('wc2').e + 0.2, R(790, 425, 340, 28));
  E.click(B('wc3').s + 0.1, 'dlg:wcClose');
  closeDlg(B('wc3').s + 0.15);
  cam(B('wc3').s + 0.2, R(0, 1004, 500, 28), 2.4);
  hl(B('wc3').s + 0.3, B('wc3').e + 0.3, 'status:words');
  E.move(B('wc3').at(0.5), 'status:words');
  full(B('wc3').e + 0.3);
  // ===================================================================== 35. SAVE / SAVE AS
  chip('sv1', 35, 'Save and Save As');
  E.move(B('sv1').at(0.4), 'qat:save');
  hl(B('sv1').at(0.35), B('sv1').e, 'qat:save');
  const tCS = W('sv2', 'कंट्रोल');
  keys(tCS, ['Ctrl', 'S']);
  set(tCS + 0.3, (S) => { S.backstage = 'saveAs'; });
  E.move(W('sv2', 'सेव') + 0.2, 'bs:nav:Save As');
  hl(W('sv2', 'सेव', true), B('sv2').e, 'bs:nav:Save As');
  const tBr = W('sv3', 'ब्राउज़') + 0.1;
  E.click(tBr, 'bs:sa:browse');
  set(tBr + 0.1, (S) => { S.backstage = null; S.dlg = 'saveAs'; S.dlgVals = {fname: 'LEARN VEXA INSTITUTE'}; S.dlgFolder = 'LEARN VEXA'; });
  cam(tBr + 0.2, R(380, 150, 1160, 720), 1.15);
  E.move(W('sv3', 'फ़ोल्डर'), 'dlg:sa:docs');
  const tFN = W('sv3', 'नाम') - 0.4;
  E.click(tFN, 'dlg:fname');
  dlgType(tFN + 0.2, 'fname', 'Word Practice', 11);
  const tSv = W('sv3', 'सेव') + 0.1;
  E.click(tSv, 'dlg:dlgSave');
  set(tSv + 0.05, (S) => { S.dlg = null; S.title = 'Word Practice - Word'; });
  full(tSv + 0.1);
  hl(tSv + 0.3, B('sv3').e + 0.5, R(800, 8, 320, 34));
  call(tSv + 0.3, B('sv3').e + 0.5, 'SAVED: Word Practice.docx', R(800, 8, 320, 34), {dir: 'below'});
  set(B('sv4').s, (S) => { S.overlayCard = 'saveVs'; });
  set(B('sv4').e + 0.3, (S) => { S.overlayCard = null; });
  // ===================================================================== 36. FILE FORMATS
  chip('ff1', 36, 'File Formats: DOCX and PDF');
  keys(B('ff1').at(0.05), ['F12']);
  set(B('ff1').at(0.12), (S) => { S.dlg = 'saveAs'; S.dlgVals = {fname: 'Word Practice'}; });
  const tFT = W('ff1', 'टाइप') - 0.1;
  E.click(tFT, 'dlg:ftype');
  set(tFT + 0.05, (S) => { S.dd = {name: 'saveType'}; });
  cam(tFT, R(620, 640, 600, 380), 1.5);
  E.move(W('ff2', 'वर्ड'), 'dd:ft:0');
  hl(W('ff2', 'वर्ड'), B('ff2').e, 'dd:ft:0');
  call(W('ff2', 'वर्ड'), B('ff2').e, '.DOCX  =  EDITABLE', 'dd:ft:0', {dir: 'right'});
  E.move(W('ff3', 'पीडीएफ़'), 'dd:ft:4');
  hl(W('ff3', 'पीडीएफ़'), B('ff3').e, 'dd:ft:4');
  call(W('ff3', 'पीडीएफ़'), B('ff3').e, '.PDF  =  BEST FOR SHARING', 'dd:ft:4', {dir: 'right'});
  set(B('ff3').e + 0.1, (S) => { S.dd = null; });
  E.sfx.push({t: B('ff3').e + 0.1, k: 'key'});
  full(B('ff3').e + 0.1);
  E.click(B('ff3').e + 0.6, 'dlg:dlgCancel');
  closeDlg(B('ff3').e + 0.65);
  // ===================================================================== 37. PRINT
  chip('pr1', 37, 'Print and Print Preview');
  keys(W('pr1', 'कंट्रोल'), ['Ctrl', 'P']);
  set(W('pr1', 'कंट्रोल') + 0.3, (S) => { S.backstage = 'print'; S.bsVals = {copies: 1}; });
  E.move(W('pr1', 'प्रिंट', true) + 0.6, 'bs:nav:Print');
  hl(B('pr2').at(0.1), B('pr2').e, R(740, 0, 1180, 1032));
  call(B('pr2').at(0.2), B('pr2').e, 'PRINT PREVIEW', R(1100, 60, 460, 40), {dir: 'below'});
  E.move(B('pr2').at(0.4), {x: 1330, y: 520});
  E.click(W('pr3', 'प्रिंटर') + 0.1, 'bs:pr:printer');
  E.move(W('pr3', 'कॉपीज़') - 0.2, 'bs:pr:copies');
  E.click(W('pr3', 'संख्या'), 'bs:pr:copiesUp');
  set(W('pr3', 'संख्या') + 0.05, (S) => { S.bsVals.copies = 2; });
  E.move(W('pr3', 'पेजेज़'), R(270, 480, 420, 60)); E.move(W('pr3', 'ओरिएंटेशन'), R(270, 678, 420, 60));
  cam(B('pr3').s, R(250, 160, 480, 600), 1.5);
  const tPrint = B('pr3').e;
  full(tPrint - 0.6);
  E.click(tPrint, 'bs:pr:print');
  set(tPrint + 0.1, (S) => { S.backstage = null; S.toast = {t0: tPrint + 0.1, text: 'Printing 2 copies on HP LaserJet Pro...'}; });
  set(tPrint + 3, (S) => { S.toast = null; });
  call(B('pr4').at(0.15), B('pr4').e, 'ALWAYS CHECK PREVIEW FIRST', {x: 960, y: 520}, {dir: 'below'});
  // ===================================================================== 38. SHORTCUTS
  chip('ks1', 38, 'Useful Keyboard Shortcuts');
  card(B('ks1').s - 0.1, 'shortcuts');
  // ===================================================================== 39. PROJECT
  chip('pp1', 39, 'Practical Project: Office Application');
  set(B('pp1').s - 0.1, (S) => { S.screen = 'word'; S.title = 'Word Practice - Word'; S.tab = 'Home'; S.ctxTabs = []; S.dd = null; S.dlg = null; });
  call(B('pp1').at(0.2), B('pp1').e, 'PROJECT:  LEAVE APPLICATION', {x: 960, y: 330}, {dir: 'below'});
  const tCN = W('pp2', 'कंट्रोल');
  keys(tCN, ['Ctrl', 'N']);
  set(tCN + 0.4, (S) => { S.title = 'Document2 - Word'; S.doc = {blocks: [{id: 'a0', type: 'p', text: '', style: {}, marks: []}], shapes: []}; S.page = {margins: 'normal', orient: 'portrait', size: 'A4', border: null, watermark: null, pageNumber: false}; S.header = null; S.caret = {pid: 'a0'}; S.sel = null; S.active = {}; S.rv = {fontName: 'Calibri (Body)', fontSize: '11'}; });
  tab(W('pp2', 'लेआउट'), 'Layout');
  const tM2 = W('pp2', 'मार्जिन्स') + 0.1;
  E.click(tM2, 'rb:margins'); openDD(tM2 + 0.05, 'margins'); checkDD(tM2 + 0.05, ['mg:Normal']);
  cam(tM2 - 0.2, R(10, 100, 380, 460), 1.6);
  E.click(W('pp2', 'नॉर्मल') + 0.3, 'dd:mg:Normal'); closeDD(W('pp2', 'नॉर्मल') + 0.35);
  const tS2 = W('pp2', 'साइज़') + 0.1;
  E.click(tS2, 'rb:size'); set(tS2 + 0.05, (S) => { S.dd = {name: 'sizeL'}; S.ddChecked = {'sz:A4': true}; });
  E.click(B('pp2').e - 0.1, 'dd:sz:A4'); closeDD(B('pp2').e - 0.05);
  full(B('pp2').e);
  // pp3 typing address block (No Spacing)
  tab(B('pp3').at(0.08), 'Home');
  const tNS = B('pp3').at(0.22);
  E.click(tNS, 'rb:style1');
  call(tNS, B('pp3').at(0.6), 'NO SPACING STYLE', 'rb:style1', {dir: 'below'});
  const NS = {after: 0, ls: 1.0};
  let tA = W('pp3', 'टू') - 0.1;
  E.click(tA - 0.4, 'pagebox:', {off: [-300, -300]});
  tA = typeSeq(tA, [['a0', 'To,', {style: NS}], ['a1', 'The Branch Manager,', {style: NS}], ['a2', 'ABC Private Limited,', {style: NS}], ['a3', 'Kolkata.', {style: {...NS, after: 14}}]], 16);
  paraStyle(B('pp3').at(0.2), ['a0'], NS);
  E.move(W('pp3', 'टू') + 0.5, {x: 1500, y: 760});
  ff(W('pp3', 'टू'), tA, '⏩ 2x Speed');
  need('pp4', tA);
  let tB2 = Math.max(tA + 0.3, B('pp4').s);
  tB2 = typeSeq(tB2, [['a4', 'Date: 06-12-2026', {style: {...NS, after: 14}, where: 'after:a3'}], ['a5', 'Subject: Application for Leave for Two Days', {style: {...NS, after: 14}, where: 'after:a4'}]], 18);
  ff(Math.max(tA + 0.3, B('pp4').s), tB2, '⏩ 2x Speed');
  const tSubSel = Math.max(tB2 + 0.2, W('pp4', 'सेलेक्ट') - 0.2);
  selPara(tSubSel, tSubSel + 0.6, 'a5');
  cam(tSubSel, R(0, 90, 1000, 560), 1.3);
  E.click(tSubSel + 0.9, 'rb:bold'); fmt(tSubSel + 0.9, {bold: true}); keys(tSubSel + 0.9, ['Ctrl', 'B'], 1.1);
  E.click(tSubSel + 1.6, 'rb:underline'); fmt(tSubSel + 1.6, {underline: true}); keys(tSubSel + 1.6, ['Ctrl', 'U'], 1.1);
  full(tSubSel + 2.0);
  need('pp5', tSubSel + 2.2);
  // pp5 body
  let tC2 = Math.max(tSubSel + 2.2, B('pp5').s);
  E.click(tC2 - 0.2, 'txt:a5:end');
  set(tC2 - 0.2, (S) => { S.sel = null; });
  tC2 = typeSeq(tC2, [['a5', ''], ['a6', 'Respected Sir,', {style: {after: 14, ls: 1.0}, where: 'after:a5'}], ['a7', 'I am writing to inform you that I need leave for two days, on 10th and 11th December 2026, due to a family function at my native place. I will complete all my pending work before leaving, and I will be available on phone for any urgent matter. Kindly grant me leave for the above-mentioned days.', {style: {after: 14, ls: 1.0}, where: 'after:a6'}]], 34);
  ff(Math.max(tSubSel + 2.2, B('pp5').s), tC2, '⏩ 4x Speed');
  E.move(B('pp5').at(0.5), {x: 1500, y: 800});
  need('pp6', tC2);
  // pp6 justify + spacing
  const tJ2 = Math.max(tC2 + 0.3, B('pp6').s);
  selPara(tJ2, tJ2 + 0.7, 'a7');
  E.click(Math.max(tJ2 + 1.0, W('pp6', 'जस्टिफ़ाई')), 'rb:alignJ'); paraStyle(Math.max(tJ2 + 1.0, W('pp6', 'जस्टिफ़ाई')), ['a7'], {align: 'justify'});
  keys(Math.max(tJ2 + 1.0, W('pp6', 'जस्टिफ़ाई')), ['Ctrl', 'J'], 1.1);
  const tLs2 = Math.max(tJ2 + 1.7, W('pp6', 'लाइन'));
  E.click(tLs2, 'rb:lineSpacing'); openDD(tLs2 + 0.05, 'lineSpacing'); checkDD(tLs2 + 0.05, ['ls:1.0']);
  E.click(tLs2 + 0.8, 'dd:ls:1.15'); closeDD(tLs2 + 0.85); paraStyle(tLs2 + 0.85, ['a7'], {ls: 1.15});
  cam(tJ2, R(400, 90, 1000, 600), 1.25);
  full(tLs2 + 1.0);
  set(tLs2 + 1.0, (S) => { S.sel = null; });
  need('pp7', tLs2 + 1.2);
  // pp7 closing
  let tD2 = Math.max(tLs2 + 1.2, B('pp7').s);
  E.click(tD2 - 0.2, 'txt:a7:end');
  tD2 = typeSeq(tD2, [['a7', ''], ['a8', 'Thanking you,', {style: {after: 14, ls: 1.0}, where: 'after:a7'}], ['a9', 'Yours faithfully,', {style: NS, where: 'after:a8'}], ['a10', 'Rahul Sharma', {style: NS, where: 'after:a9'}], ['a11', 'Accounts Department', {style: NS, where: 'after:a10'}]], 18);
  ff(Math.max(tLs2 + 1.2, B('pp7').s), tD2, '⏩ 2x Speed');
  need('pp8', tD2);
  // pp8 heading
  const tH0 = Math.max(tD2 + 0.3, B('pp8').at(0.35));
  E.click(tH0, 'txt:a0:start');
  const tH1 = tH0 + 0.3;
  set(tH1, (S) => { S.doc.blocks.unshift({id: 'ah', type: 'p', text: '', style: {after: 14}, marks: []}); });
  const tH2 = typeP(tH1, 'ah', 'LEAVE APPLICATION', 10, {});
  E.sfx.push({t: tH2 + 0.1, k: 'key'});
  selPara(tH2 + 0.3, tH2 + 0.9, 'ah');
  const tHC = Math.max(tH2 + 1.1, W('pp8', 'सेंटर'));
  E.click(tHC, 'rb:alignC'); paraStyle(tHC, ['ah'], {align: 'center'}); keys(tHC, ['Ctrl', 'E'], 1.1);
  const tHB = Math.max(tHC + 0.7, W('pp8', 'बोल्ड'));
  E.click(tHB, 'rb:bold'); fmt(tHB, {bold: true, size: 16}); keys(tHB, ['Ctrl', 'B'], 1.1);
  cam(tH0 - 0.3, R(300, 90, 1300, 420), 1.3);
  full(tHB + 0.8);
  set(tHB + 0.8, (S) => { S.sel = null; S.caret = {pid: 'ah'}; });
  need('pp9', tHB + 1.0);
  // pp9 header + page number
  const tI2 = Math.max(tHB + 1.0, B('pp9').s);
  tab(tI2, 'Insert');
  E.click(tI2 + 0.6, 'rb:header'); openDD(tI2 + 0.65, 'header');
  E.click(tI2 + 1.4, 'dd:hd:Blank');
  set(tI2 + 1.45, (S) => { S.dd = null; S.hfEdit = 'header'; S.ctxTabs = ['Header & Footer']; S.tab = 'Header & Footer'; S.header = {text: ''}; });
  const hT2 = typingTimes('ABC Private Limited', 14, 9);
  set(tI2 + 1.8, (S) => { S.header = {text: 'ABC Private Limited', typing: {t0: tI2 + 1.8, times: hT2}}; });
  E.keysfx(tI2 + 1.8, hT2);
  const tPN2 = tI2 + 1.8 + hT2[hT2.length - 1] + 0.5;
  set(tPN2 - 0.1, (S) => { delete S.header.typing; });
  E.click(tPN2, 'rb:hfPageNumber');
  set(tPN2 + 0.05, (S) => { S.dd = {name: 'pageNumberHF'}; });
  E.move(tPN2 + 0.5, 'dd:pn:Bottom of Page');
  set(tPN2 + 0.65, (S) => { S.dd2 = {name: 'pnBottomHF'}; });
  E.click(tPN2 + 1.3, 'dd:pnb:2');
  set(tPN2 + 1.35, (S) => { S.dd = null; S.dd2 = null; S.page.pageNumber = true; S.hfEdit = 'footer'; });
  E.click(tPN2 + 2.0, 'rb:closeHF');
  set(tPN2 + 2.05, (S) => { S.hfEdit = null; S.ctxTabs = []; S.tab = 'Insert'; });
  ff(tI2, tPN2 + 2.0, '⏩ 2x Speed');
  need('pp10', tPN2 + 2.3);
  // pp10 save
  const tS3 = Math.max(tPN2 + 2.3, W('pp10', 'कंट्रोल'));
  keys(tS3, ['Ctrl', 'S']);
  set(tS3 + 0.3, (S) => { S.backstage = 'saveAs'; });
  E.click(tS3 + 0.9, 'bs:sa:browse');
  set(tS3 + 1.0, (S) => { S.backstage = null; S.dlg = 'saveAs'; S.dlgVals = {fname: 'LEAVE APPLICATION'}; });
  E.click(tS3 + 1.4, 'dlg:fname');
  const tFN2 = dlgType(tS3 + 1.6, 'fname', 'Leave Application', 14);
  E.click(tFN2 + 0.3, 'dlg:dlgSave');
  set(tFN2 + 0.35, (S) => { S.dlg = null; S.title = 'Leave Application - Word'; });
  need('pp11', tFN2 + 0.8);
  // pp11 Save As -> PDF (File > Save As > Browse > Save as type: PDF)
  const tF = Math.max(tFN2 + 0.8, W('pp11', 'फ़ाइल') - 0.1);
  E.click(tF, 'tab:File');
  set(tF + 0.1, (S) => { S.backstage = 'saveAs'; S.bsVals = {}; });
  const tSA = Math.max(tF + 0.8, W('pp11', 'सेव ऐज़'));
  E.click(tSA, 'bs:nav:Save As');
  hl(tSA, tSA + 1.1, 'bs:nav:Save As');
  const tBr2 = Math.max(tSA + 0.8, W('pp11', 'ब्राउज़'));
  E.click(tBr2, 'bs:sa:browse');
  set(tBr2 + 0.1, (S) => { S.backstage = null; S.dlg = 'saveAs'; S.dlgVals = {fname: 'Leave Application'}; S.dlgFolder = 'LEARN VEXA'; });
  cam(tBr2 + 0.2, R(380, 150, 1160, 720), 1.15);
  need('pp11b', tBr2 + 0.7);
  // pp11b keep name, open Save as type, choose PDF
  hl(Math.max(tBr2 + 0.3, B('pp11b').s), W('pp11b', 'अब'), 'dlg:fname');
  const tLT = Math.max(tBr2 + 0.9, W('pp11b', 'लिस्ट'));
  E.click(tLT, 'dlg:ftype');
  set(tLT + 0.05, (S) => { S.dd = {name: 'saveType'}; });
  cam(tLT, R(620, 640, 600, 380), 1.5);
  const tPD = Math.max(tLT + 0.9, W('pp11b', 'पीडीएफ़'));
  E.move(tPD - 0.6, 'dd:ft:4');
  hl(tPD - 0.4, tPD + 0.3, 'dd:ft:4');
  call(tPD - 0.4, tPD + 0.6, 'PDF (*.pdf)', 'dd:ft:4', {dir: 'right'});
  E.click(tPD, 'dd:ft:4');
  set(tPD + 0.05, (S) => { S.dd = null; S.dlgVals = {...S.dlgVals, ftype: 'pdf'}; });
  need('pp11c', tPD + 0.7);
  // pp11c new PDF options appear; Optimize for: Standard
  const tO = Math.max(tPD + 0.7, B('pp11c').s);
  cam(tO, R(600, 700, 920, 190), 1.75);
  hl(tO + 0.2, W('pp11c', 'ऑप्टिमाइज़'), R(612, 722, 880, 140));
  E.move(W('pp11c', 'ऑप्टिमाइज़'), 'dlg:optStd');
  hl(W('pp11c', 'स्टैंडर्ड'), B('pp11c').e, 'dlg:optStd');
  call(W('pp11c', 'स्टैंडर्ड'), B('pp11c').e + 0.2, 'STANDARD = PRINT + ONLINE', 'dlg:optStd', {dir: 'above'});
  // pp11d tick "Open file after publishing", then Save
  const tTk = Math.max(B('pp11c').e + 0.4, W('pp11d', 'टिक'));
  E.click(tTk, 'dlg:openAfter');
  set(tTk + 0.05, (S) => { S.dlgVals = {...S.dlgVals, openAfter: true}; });
  hl(tTk, W('pp11d', 'अब'), 'dlg:openAfter');
  const tSv2 = Math.max(tTk + 1.2, W('pp11d', 'सेव दबाइए'));
  cam(tSv2 - 0.9, R(380, 150, 1160, 720), 1.15);
  E.click(tSv2, 'dlg:dlgSave');
  hl(tSv2 - 0.5, tSv2 + 0.1, 'dlg:dlgSave');
  set(tSv2 + 0.05, (S) => { S.dlg = null; S.dd = null; S.publishing = {t0: tSv2 + 0.05}; });
  full(tSv2 + 0.1);
  need('pp12', tSv2 + 1.4);
  // pp12 pdf viewer
  const tPdf = Math.max(tSv2 + 1.4, B('pp12').s);
  set(tPdf, (S) => { S.screen = 'pdf'; S.pdfOpen = true; S.publishing = null; });
  call(tPdf + 0.5, B('pp12').e, 'Leave Application.pdf', {x: 960, y: 120}, {dir: 'below'});
  E.move(tPdf + 0.6, {x: 1300, y: 600});
  // pp13 / pp14 docx vs pdf
  set(B('pp13').s, (S) => { S.overlayCard = 'pdfVsDocx'; });
  set(B('pp14').e + 0.45, (S) => { S.overlayCard = null; });
  // ===================================================================== 40. RECAP
  chip('rc1', 40, 'Recap and Next Video');
  card(B('rc1').s - 0.1, 'recap');
  card(B('rc4').s - 0.1, 'next');
  card(B('rc5').s - 0.1, 'outro');

  if (globalThis.__NEED_ONLY) return E;
  E.finalize();
  return E;
}
