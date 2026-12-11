import {layoutDoc, charPos, cellPos} from './doc';
import {RIBBONS, tabRect, tabsFor, QAT, WINBTN, START_BTN, STATUS, DESKTOP_ICONS} from './ui';
import {DD, DLG, BS, bsNavRect, BS_NAV, SS, tplRect, TPLS, RESULT, NAV, ED} from './overlays';

export const rng = (seed) => { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return (s % 1000003) / 1000003; }; };

// ---------------------------------------------------------------- human typing rhythm
export function typingTimes(text, cps = 9, seed = 1) {
  const r = rng(seed + text.length * 7);
  const times = [];
  let t = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], prev = text[i - 1];
    let dt = (1 / cps) * (0.55 + r() * 0.9);
    if (prev === ' ') dt *= 1.35;
    if (prev && /[.,:]/.test(prev)) dt *= 2.0;
    if (r() < 0.035) dt += 0.18 + r() * 0.2; // brief thinking pause
    t += i === 0 ? 0 : dt;
    times.push(t);
  }
  return times;
}

// ---------------------------------------------------------------- geometry helpers
const ctr = (r) => ({x: r.x + r.w / 2, y: r.y + r.h / 2});
export const R = (x, y, w, h) => ({x, y, w, h});

export function resolveRect(target, S, t) {
  if (!target) return null;
  if (typeof target === 'function') return resolveRect(target(S, t), S, t);
  if (typeof target === 'object') return target.w !== undefined ? target : {x: target.x - 1, y: target.y - 1, w: 2, h: 2};
  const [kind, ...rest] = target.split(':');
  const id = rest.join(':');
  switch (kind) {
    case 'rb': {
      let tab = S.tab, key = id;
      if (rest.length > 1 && RIBBONS[rest[0]]) { tab = rest[0]; key = rest.slice(1).join(':'); }
      const it = RIBBONS[tab].items.find((i) => i.id === key);
      if (!it) throw new Error('ribbon item ' + target);
      return it;
    }
    case 'tab': return tabRect(id, S.ctxTabs);
    case 'qat': return QAT[id];
    case 'win': return WINBTN[id];
    case 'dd': { if (!S.dd) throw new Error('no dd open for ' + target + ' at ' + t); for (const o of [S.dd2, S.dd]) { if (!o) continue; const d = DD[o.name](...(o.arg || [])); const it = d.items.find((i) => i.id === id); if (it) return it; } throw new Error('dd item ' + target + ' in ' + S.dd.name); }
    case 'dlg': { if (!S.dlg) throw new Error('no dlg for ' + target + ' at ' + t); const r = DLG[S.dlg].items[id]; if (!r) throw new Error('dlg item ' + target); return r; }
    case 'bs': return rest[0] === 'nav' ? bsNavRect(rest.slice(1).join(':')) : BS[id];
    case 'ss': return SS[id];
    case 'tpl': return tplRect(+id);
    case 'start': return START_BTN;
    case 'result': return RESULT;
    case 'desk': { const d = DESKTOP_ICONS.find((x) => x.id === id); return R(d.x, d.y, 90, 96); }
    case 'status': return STATUS[id];
    case 'nav': return NAV[id];
    case 'ed': return ED[id];
    case 'txt': { // txt:pid:index  (index can be 'end' or 'start')
      const L = layoutDoc(S, t + 99);
      const [pid, idxS] = rest;
      const b = S.doc.blocks.find((x) => x.id === pid);
      const idx = idxS === 'end' ? b.text.length : idxS === 'start' ? 0 : +idxS;
      const p = charPos(L, pid, idx);
      return R(p.x, p.y, 2, p.h);
    }
    case 'word': { // word:pid:substring
      const [pid, ...ws] = rest;
      const w = ws.join(':');
      const L = layoutDoc(S, t + 99);
      const b = S.doc.blocks.find((x) => x.id === pid);
      const i = b.text.indexOf(w);
      const a = charPos(L, pid, i), e = charPos(L, pid, i + w.length);
      return R(a.x, a.y, Math.max(4, e.y === a.y ? e.x - a.x : 40), a.h);
    }
    case 'para': { const L = layoutDoc(S, t + 99); const pl = L.blocks.find((x) => x.b.id === id); return R(L.g.cx, pl.y, L.g.cw, pl.h); }
    case 'cell': { const L = layoutDoc(S, t + 99); const [tid, r, c] = rest; const p = cellPos(L, tid, +r, +c); return R(p.x, p.y, Math.min(120, p.w - 16), p.h); }
    case 'block': { const L = layoutDoc(S, t + 99); const pl = L.blocks.find((x) => x.b.id === id); return R(pl.x ?? L.g.cx, pl.y, pl.w ?? L.g.cw, pl.h ?? pl.rh * pl.b.rows); }
    case 'page': { const L = layoutDoc(S, t + 99); const g = L.g; const [fx, fy] = rest.map(Number); return R(g.x + fx * g.w, g.y + fy * g.h, 2, 2); }
    case 'pagebox': { const L = layoutDoc(S, t + 99); return R(L.g.x, L.g.y, L.g.w, Math.min(L.g.h, 1004 - L.g.y)); }
    case 'shape': { const L = layoutDoc(S, t + 99); const sh = S.doc.shapes.find((x) => x.id === rest[0]); return R(L.g.x + sh.x, L.g.y + sh.y, sh.w, sh.h); }
    case 'inl': { const L = layoutDoc(S, t + 99); const pl = L.blocks.find((x) => x.b.id === id); const ip = pl.lines[0].ip || pl.b.inline; return R(L.g.cx, pl.y + 2, ip.w, ip.h); }
    case 'hdr': { const L = layoutDoc(S, t + 99); return R(L.g.cx, L.g.y + 48 * 1.3, L.g.cw, 26); }
    default: throw new Error('unknown target ' + target);
  }
}
export const resolvePt = (target, S, t, off) => {
  const r = resolveRect(target, S, t);
  const c = ctr(r);
  return off ? {x: c.x + off[0], y: c.y + off[1]} : c;
};

// ---------------------------------------------------------------- hover regions
export function regions(S) {
  const out = [];
  const push = (id, r) => r && out.push({id, ...r});
  if (S.screen === 'desktop') {
    if (S.menu) push('wordResult', RESULT);
    DESKTOP_ICONS.forEach((d) => push('desk:' + d.id, R(d.x, d.y, 90, 96)));
    return out;
  }
  if (S.screen === 'start') { push('moreTemplates', SS.moreTemplates); for (let i = 0; i < 5; i++) push('tpl' + i, R(SS.blank.x + i * 220, SS.blank.y, SS.blank.w, SS.blank.h)); for (let i = 0; i < 3; i++) push('recent' + i, R(330, 570 + i * 58, 1100, 48)); ['Home', 'New', 'Open'].forEach((n) => push('nav' + n, SS['nav' + n])); return out; }
  if (S.screen === 'templates') { push('resumesLink', SS.resumesLink); TPLS.forEach((_, i) => push('tpl:' + i, tplRect(i))); ['Home', 'New', 'Open'].forEach((n, i) => push('nav' + n, R(0, 90 + i * 48, 250, 48))); return out; }
  if (S.dlg) { Object.entries(DLG[S.dlg].items).forEach(([k, r]) => push(k, r)); return out; }
  if (S.backstage) { push('back', BS.back); BS_NAV.forEach((n) => push('bs:' + n, bsNavRect(n))); Object.entries(BS).forEach(([k, r]) => k !== 'back' && push(k, r)); for (let i = 0; i < 7; i++) push('pr:set' + i, R(270, 480 + i * 66, 420, 60)); return out; }
  if (S.dd) { const d = DD[S.dd.name](...(S.dd.arg || [])); d.items.forEach((it) => !it.sep && !it.hdr && push(it.id, it)); }
  if (S.dd2) { const d = DD[S.dd2.name](...(S.dd2.arg || [])); d.items.forEach((it) => !it.sep && !it.hdr && push(it.id, it)); }
  ['save', 'undo', 'redo', 'qatArrow'].forEach((k) => push(k, QAT[k]));
  Object.entries(WINBTN).forEach(([k, r]) => push(k, r));
  tabsFor(S.ctxTabs).forEach((tb) => push('tab:' + tb.n, R(tb.x, 52, tb.w, 38)));
  (RIBBONS[S.tab] || RIBBONS.Home).items.forEach((it) => push('rb:' + it.id, it));
  if (S.pane === 'editor') { push('ed:sug', ED.sug); }
  return out;
}
export function hitTest(S, p) {
  const rs = regions(S);
  for (const r of rs) if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) return r.id;
  return null;
}

// ---------------------------------------------------------------- the engine
export function createEngine(S0) {
  const E = {evs: [], mouse: [], cam: [], callouts: [], keycaps: [], hls: [], chips: [], badges: [], sfx: [], seq: 0};
  E.set = (t, fn) => { E.evs.push({t, fn, seq: E.seq++}); };
  E.sorted = null;
  E.stateAt = (t) => {
    if (!E.sorted) E.sorted = [...E.evs].sort((a, b) => a.t - b.t || a.seq - b.seq);
    const S = structuredClone(S0);
    for (const e of E.sorted) { if (e.t > t) break; e.fn(S, e.t); }
    const sa = S.scrollAnim;
    if (sa) { const u = Math.max(0, Math.min(1, (t - sa.t0) / Math.max(0.01, sa.t1 - sa.t0))); const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; S.scroll = sa.from + (sa.to - sa.from) * e; if (u >= 1) S.scrollAnim = null; }
    return S;
  };
  // mouse actions -------------------------------------------------
  E.move = (t, target, opt = {}) => { E.mouse.push({t, target, kind: 'move', ...opt}); return t; };
  E.click = (t, target, opt = {}) => { E.mouse.push({t, target, kind: 'click', ...opt}); E.sfx.push({t, k: 'click'}); return t; };
  E.dbl = (t, target, opt = {}) => { E.mouse.push({t, target, kind: 'dbl', ...opt}); E.sfx.push({t, k: 'click'}, {t: t + 0.13, k: 'click'}); return t; };
  E.rclick = (t, target, opt = {}) => { E.mouse.push({t, target, kind: 'rclick', ...opt}); E.sfx.push({t, k: 'click'}); return t; };
  E.drag = (t0, t1, from, to, opt = {}) => {
    E.mouse.push({t: t0, target: from, kind: 'down', ...opt});
    E.mouse.push({t: t1, target: to, kind: 'up', drag: true, ...opt});
    E.sfx.push({t: t0, k: 'click'}, {t: t1, k: 'release'});
    return t1;
  };
  E.keysfx = (t0, times) => { times.forEach((tt) => E.sfx.push({t: t0 + tt, k: 'key'})); };
  // overlays ------------------------------------------------------
  E.camTo = (t, to, dur = 0.7) => { E.cam.push({t, to, dur}); };
  E.callout = (t0, t1, title, target, opt = {}) => E.callouts.push({t0, t1, title, target, ...opt});
  E.keys = (t, keys, dur = 1.7) => { E.keycaps.push({t, keys, dur}); E.sfx.push({t, k: 'key'}, {t: t + 0.08, k: 'key'}); };
  E.hl = (t0, t1, target, opt = {}) => E.hls.push({t0, t1, target, ...opt});
  E.chip = (t, num, title) => E.chips.push({t, num, title});
  E.badge = (t0, t1, label) => E.badges.push({t0, t1, label});
  // finalize ------------------------------------------------------
  E.finalize = () => {
    E.sorted = [...E.evs].sort((a, b) => a.t - b.t || a.seq - b.seq);
    const acts = [...E.mouse].sort((a, b) => a.t - b.t);
    const res = [];
    for (const a of acts) {
      const S = E.stateAt(a.t - 0.02);
      let p;
      try { p = resolvePt(a.target, S, a.t, a.off); } catch (err) { throw new Error(`mouse target ${JSON.stringify(a.target)} at t=${a.t.toFixed(2)}: ${err.message}`); }
      res.push({...a, p});
    }
    // build segments with human motion
    const segs = [];
    let prev = {t: 0, p: {x: 1100, y: 640}, kind: 'move'};
    res.forEach((a, i) => {
      const r = rng(1000 + i * 31);
      const dx = a.p.x - prev.p.x, dy = a.p.y - prev.p.y;
      const dist = Math.hypot(dx, dy);
      if (a.drag) {
        segs.push({t0: prev.t, t1: a.t, p0: prev.p, p1: a.p, drag: true, seed: r()});
      } else if (dist > 1.5) {
        let dur = (0.32 + 0.13 * Math.log2(1 + dist / 36)) * (0.88 + r() * 0.3);
        dur = Math.min(1.25, dur);
        const settle = a.kind === 'move' ? 0.05 : 0.1 + r() * 0.12; // humans pause a moment before clicking
        const earliest = prev.t + (prev.kind === 'move' ? 0.05 : 0.14);
        let t1 = a.t - settle, t0 = t1 - dur;
        if (t0 < earliest) { t0 = earliest; t1 = Math.max(t0 + 0.16, a.t - settle * 0.5); }
        // a small delay before starting a long-planned move looks natural
        const nx = -dy / (dist || 1), ny = dx / (dist || 1);
        const arc = (r() * 0.16 + 0.04) * (r() < 0.5 ? -1 : 1) * dist;
        const c1 = {x: prev.p.x + dx * 0.28 + nx * arc * 0.9, y: prev.p.y + dy * 0.28 + ny * arc * 0.9};
        const c2 = {x: prev.p.x + dx * 0.72 + nx * arc * 0.55, y: prev.p.y + dy * 0.72 + ny * arc * 0.55};
        let over = null;
        if (dist > 180) {
          const o = Math.min(22, dist * 0.045) * (0.6 + r() * 0.6);
          over = {x: a.p.x + (dx / dist) * o + nx * (r() - 0.5) * 8, y: a.p.y + (dy / dist) * o + ny * (r() - 0.5) * 8};
        }
        segs.push({t0, t1, p0: prev.p, p1: a.p, c1, c2, over, seed: r()});
      }
      prev = a;
    });
    E.segs = segs;
    E.acts = res;
    E.clicks = res.filter((a) => a.kind === 'click' || a.kind === 'dbl' || a.kind === 'rclick' || a.kind === 'down').flatMap((a) => a.kind === 'dbl' ? [{t: a.t, p: a.p}, {t: a.t + 0.13, p: a.p}] : [{t: a.t, p: a.p, right: a.kind === 'rclick'}]);
    E.downs = [];
    res.forEach((a, i) => { if (a.kind === 'down') { const up = res.slice(i + 1).find((b) => b.kind === 'up'); E.downs.push([a.t, up ? up.t : a.t]); } });
    // resolve callouts / hls targets
    E.callouts.forEach((c) => { const S = E.stateAt(c.t0 + 0.01); c.rect = resolveRect(c.target, S, c.t0 + 0.01); });
    E.hls.forEach((h) => { const S = E.stateAt(h.t0 + 0.01); h.rect = resolveRect(h.target, S, h.t0 + 0.01); });
    E.cam.sort((a, b) => a.t - b.t);
  };
  const mj = (v) => v * v * v * (10 - 15 * v + 6 * v * v);
  const bez = (p0, c1, c2, p1, s) => { const u = 1 - s; return {x: u * u * u * p0.x + 3 * u * u * s * c1.x + 3 * u * s * s * c2.x + s * s * s * p1.x, y: u * u * u * p0.y + 3 * u * u * s * c1.y + 3 * u * s * s * c2.y + s * s * s * p1.y}; };
  E.mouseAt = (t) => {
    const segs = E.segs;
    let lastEnd = {t: 0, p: {x: 1100, y: 640}};
    for (const s of segs) {
      if (t < s.t0) break;
      if (t <= s.t1) {
        const u = (t - s.t0) / Math.max(0.001, s.t1 - s.t0);
        if (s.drag) {
          const e = 0.5 - 0.5 * Math.cos(Math.PI * u);
          const wob = Math.sin(u * Math.PI * 3 + s.seed * 6) * 1.5;
          return {x: s.p0.x + (s.p1.x - s.p0.x) * e, y: s.p0.y + (s.p1.y - s.p0.y) * e + wob};
        }
        const split = s.over ? 0.8 : 1;
        if (s.over && u > split) { const v = (u - split) / (1 - split); const e = 1 - Math.pow(1 - v, 3); return {x: s.over.x + (s.p1.x - s.over.x) * e, y: s.over.y + (s.p1.y - s.over.y) * e}; }
        const v = Math.pow(u / split, 0.92);
        return bez(s.p0, s.c1, s.c2, s.over || s.p1, mj(Math.min(1, v)));
      }
      lastEnd = {t: s.t1, p: s.p1};
    }
    // resting: tiny natural drift, larger after long idle
    const idle = t - lastEnd.t;
    const amp = Math.min(1, idle / 2.5);
    return {x: lastEnd.p.x + amp * (2.2 * Math.sin(t * 0.7 + lastEnd.t) + 1.1 * Math.sin(t * 1.9)), y: lastEnd.p.y + amp * (1.8 * Math.sin(t * 0.55 + 2 + lastEnd.t) + 0.9 * Math.cos(t * 2.3))};
  };
  E.pressAt = (t) => E.clicks.some((c) => t >= c.t - 0.05 && t <= c.t + 0.09) || E.downs.some(([a, b]) => t >= a && t <= b);
  E.camAt = (t) => {
    let cur = {x: 960, y: 540, s: 1};
    for (const c of E.cam) {
      if (t < c.t) break;
      const to = c.to;
      const u = Math.min(1, (t - c.t) / c.dur);
      const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      const from = cur;
      cur = u >= 1 ? to : {x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, s: from.s + (to.s - from.s) * e};
      if (u < 1) return clampCam(cur);
    }
    return clampCam(cur);
  };
  return E;
}
export const clampCam = (c) => { const hw = 960 / c.s, hh = 540 / c.s; return {x: Math.min(Math.max(c.x, hw), 1920 - hw), y: Math.min(Math.max(c.y, hh), 1080 - hh), s: c.s}; };
export const focus = (r, s) => ({x: r.x + r.w / 2, y: r.y + r.h / 2, s});
export const FULL = {x: 960, y: 540, s: 1};
