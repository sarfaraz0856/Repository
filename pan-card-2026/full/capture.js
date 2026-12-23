// Frame-by-frame capture of the REAL Protean pages for one segment (CDP JPEG screenshots -> ffmpeg).
// Nothing is ever submitted: no captcha solving, no OTP, no payment.
// Usage: node capture.js <segmentName> <timeline.json> <out.mp4>
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');

const [SEG, TL, OUT] = process.argv.slice(2);
const AUDIT = !!process.env.AUDIT; // dry run: no video, writes <out>.audit.json (is every highlighted / typed field inside the zoomed frame?)
const T = JSON.parse(fs.readFileSync(TL, 'utf8')).segments[SEG]; // {dur, lines:[{start,end}]}
// v3: no fake address bar (bigger page), slightly smaller viewport so the site content appears larger,
// captured at 2x so later zoom-ins stay sharp.
// VW / VH / DSF / ADDR can be overridden from the environment (a wider window for sites whose layout needs it).
const SHOT = +process.env.SHOT || 1; // SHOT=2: frames are rendered at twice the window size (sharper when zoomed in)
const FPS = 30, VW = +process.env.VW || 1056, VH = +process.env.VH || 594, DSF = +process.env.DSF || 2, ADDR = +process.env.ADDR || 42;
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

const OVERLAY = (ADDR) => {
  const st = document.createElement('style');
  st.textContent = `
   body{ margin-top:${ADDR}px !important; }
   #ov-addr{zoom:${ADDR ? ADDR / 42 : 1};display:${ADDR ? 'flex' : 'none'} !important;position:fixed !important;left:0 !important;top:0 !important;right:0 !important;width:auto !important;height:42px !important;background:#fff !important;border-bottom:1px solid #DADCE0 !important;z-index:2147483600 !important;align-items:center !important;justify-content:flex-start !important;gap:12px !important;margin:0 !important;padding:0 12px !important;font-family:Inter,Arial,sans-serif !important;box-sizing:border-box !important;transform:none !important;visibility:visible !important;opacity:1 !important}
   #ov-addr .ov-nav{flex:0 0 auto !important;color:#777 !important;font-size:16px !important;line-height:1 !important;letter-spacing:6px !important;margin:0 !important;padding:0 !important;width:auto !important;visibility:visible !important}
   #ov-addr .ov-bar{flex:1 1 auto !important;min-width:0 !important;width:auto !important;max-width:none !important;height:30px !important;border:0 !important;border-radius:15px !important;background:#F1F3F4 !important;display:flex !important;align-items:center !important;justify-content:flex-start !important;margin:0 !important;padding:0 14px !important;font-size:14px !important;color:#202124 !important;white-space:nowrap !important;overflow:hidden !important;box-sizing:border-box !important;visibility:visible !important}
   #ov-addr .ov-bar span{font-family:Inter,Arial,sans-serif !important;color:#202124 !important;text-indent:0 !important;text-transform:none !important;visibility:visible !important;opacity:1 !important;position:static !important;float:none !important;clip:auto !important;max-width:none !important;height:auto !important;line-height:1.2 !important}
   #ov-addr #ov-lock{display:inline-block !important;margin-right:8px !important;font-size:12px !important;flex:0 0 auto !important}
   #ov-addr #ov-url{display:inline-block !important;font-size:14px !important;overflow:hidden !important;text-overflow:clip !important}
   #ov-addr #ov-caret{width:2px !important;height:17px !important;background:#202124 !important;margin-left:1px !important;flex:0 0 auto !important}
   #ov-cover{position:fixed;left:0;right:0;top:${ADDR}px;bottom:0;background:#fff;z-index:2147483500}
   #ov{position:fixed;inset:0;z-index:2147483646;pointer-events:none;font-family:Inter,Arial,sans-serif}
   #ov-cur{position:absolute;width:${Math.round(24 * (ADDR ? ADDR / 42 : 1))}px;height:${Math.round(30 * (ADDR ? ADDR / 42 : 1))}px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}
   .ov-rip{position:absolute;border:3px solid #FF6A00;border-radius:50%}
   .ov-hl{position:absolute;border:3px solid #E11D2E;border-radius:7px;box-shadow:0 0 14px rgba(225,29,46,.5)}
   .ov-call{position:absolute;background:#E11D2E;color:#fff;border-radius:11px;padding:10px 16px;font-weight:800;font-size:19px;box-shadow:0 8px 22px rgba(0,0,0,.28);max-width:400px;line-height:1.3}
   .ov-call small{display:block;font-weight:600;font-size:14.5px;opacity:.95;margin-top:3px}
   .ov-call.g{background:#0B7A3E}.ov-call.b{background:#0A1A33}
   #ov-step{position:absolute;right:14px;bottom:14px;display:flex;border-radius:9px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.3);font-weight:800;font-size:16px}
   #ov-step b{background:#FF8A00;color:#1B1300;padding:7px 11px}
   #ov-step span{background:#0A1A33;color:#fff;padding:7px 13px}`;
  document.head.appendChild(st);
  // keep fixed/sticky site headers below the fake address bar
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if ((cs.position === 'fixed' || cs.position === 'sticky') && parseFloat(cs.top) < 5) el.style.top = ADDR + 'px';
  }
  // an image the site's server refused to send would show as a broken-image box and push the layout around: hide it
  for (const im of document.images) if (im.complete && !im.naturalWidth) im.style.display = 'none';
  const a = document.createElement('div'); a.id = 'ov-addr';
  a.innerHTML = '<span class="ov-nav">←→⟳</span><div class="ov-bar"><span id="ov-lock">🔒</span><span id="ov-url"></span><span id="ov-caret" style="width:2px;height:17px;background:#202124;margin-left:1px"></span></div>';
  document.body.appendChild(a);
  const c = document.createElement('div'); c.id = 'ov-cover'; document.body.appendChild(c);
  const o = document.createElement('div'); o.id = 'ov';
  o.innerHTML = '<div id="ov-hls"></div><div id="ov-calls"></div><div id="ov-step" style="display:none"><b></b><span></span></div><div id="ov-rips"></div>' +
    '<svg id="ov-cur" viewBox="0 0 22 26"><path d="M2 1.5v19l5-4.5 3.4 7.4 3.3-1.5-3.3-7.2 6.8-.3z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  document.body.appendChild(o);
  const SHOW_STEP = false; // step badge removed on request
  const SHOW_CALLS = false; // text callouts removed on request (highlights, cursor and zoom stay)
  window.__ov = (s) => {
    document.getElementById('ov-url').textContent = s.url;
    document.getElementById('ov-caret').style.display = s.caret ? 'inline-block' : 'none';
    const cv = document.getElementById('ov-cover'); cv.style.opacity = s.cover; cv.style.display = s.cover > 0 ? 'block' : 'none';
    const cur = document.getElementById('ov-cur'); cur.style.left = s.cx + 'px'; cur.style.top = s.cy + 'px'; cur.style.opacity = s.cur;
    document.getElementById('ov-rips').innerHTML = s.rips.map(r => `<div class="ov-rip" style="left:${r.x - r.r}px;top:${r.y - r.r}px;width:${2 * r.r}px;height:${2 * r.r}px;opacity:${r.o}"></div>`).join('');
    document.getElementById('ov-hls').innerHTML = s.hls.map(h => `<div class="ov-hl" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;opacity:${h.o};border-color:${h.c || '#E11D2E'}"></div>`).join('');
    document.getElementById('ov-calls').innerHTML = (SHOW_CALLS ? s.calls : []).map(k => `<div class="ov-call ${k.cls || ''}" style="left:${k.x}px;top:${k.y}px;opacity:${k.o};transform:translateY(${(1 - k.o) * 8}px)">${k.html}</div>`).join('');
    const sp = document.getElementById('ov-step');
    if (s.step && SHOW_STEP) { sp.style.display = 'flex'; sp.querySelector('b').textContent = s.step[0]; sp.querySelector('span').textContent = s.step[1]; } else sp.style.display = 'none';
  };
};

const SEGMENTS = { ...require('./segments.js'), ...require('./segments_after_token.js'), ...require('./segments_recreate.js'), ...require('./segments_v3.js'), ...require('./segments_dl.js'), ...require('./segments_st.js'), ...require('./segments_tc.js'), ...require('./segments_cr.js'), ...require('./segments_rp.js'), ...require('./segments_mn.js'), ...require('./segments_mf.js'), ...require('./segments_ep.js'), ...require('./segments_la.js'), ...require('./segments_au.js'), ...require('./segments_nb.js') };

(async () => {
  const cfg = SEGMENTS[SEG](T.lines);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DSF });
  const p = await ctx.newPage();
  await p.goto(cfg.url, { waitUntil: 'networkidle', timeout: 120000 });
  await p.waitForTimeout(800);
  await p.evaluate(OVERLAY, ADDR);
  if (cfg.prep) await cfg.prep(p);
  await p.waitForTimeout(300);
  const cdp = await ctx.newCDPSession(p);
  const ff = AUDIT ? null : spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', OUT]);
  if (ff) ff.stderr.on('data', (d) => process.stderr.write(d));
  const aud = {};
  const audit = async (t, kind, sel, bx) => {
    if (!bx) return;
    const R = 0.45, cl01 = (x) => Math.max(0, Math.min(1, x));
    let Z = 1, sw = 1e-4, sx = 0, sy = 0;
    for (const z of zooms) { const w = cl01((t - z.a) / R) * cl01((z.z - t) / R); const S = w * w * (3 - 2 * w); Z += (z.k - 1) * S; sw += S; sx += z.cx * S; sy += z.cy * S; }
    const cw = VW / Z, ch = VH / Z;
    const L = Math.min(Math.max(sx / sw * VW - cw / 2, 0), VW - cw), Tp = Math.min(Math.max(sy / sw * VH - ch / 2, 0), VH - ch);
    const top = Math.max(Tp, ADDR);
    const iw = Math.min(bx.x + bx.width, L + cw) - Math.max(bx.x, L), ih = Math.min(bx.y + bx.height, Tp + ch) - Math.max(bx.y, top);
    const vis = Math.max(0, iw) * Math.max(0, ih) / Math.max(1, bx.width * bx.height);
    let occ = null;
    try {
      occ = await p.locator(sel).first().evaluate((el, pt) => {
        const e = document.elementFromPoint(pt.x, pt.y);
        return !e || el.contains(e) || e.contains(el) ? null : (e.tagName + (e.id ? '#' + e.id : '') + '.' + String(e.className).slice(0, 30));
      }, { x: bx.x + bx.width / 2, y: bx.y + bx.height / 2 }, { timeout: 400 });
    } catch { /* ignore */ }
    const cutL = Math.max(0, L - bx.x), cutR = Math.max(0, bx.x + bx.width - (L + cw)), cutT = Math.max(0, top - bx.y), cutB = Math.max(0, bx.y + bx.height - (Tp + ch));
    if (vis > 0.985 && !occ) return;
    const key = kind + ' ' + sel;
    const a = aud[key] || (aud[key] = { kind, sel, t0: t, t1: t, vis: 1, zoom: 1, cut: [0, 0, 0, 0], occ: null });
    a.t1 = t; if (vis < a.vis) { a.vis = +vis.toFixed(2); a.zoom = +Z.toFixed(2); a.cut = [cutL, cutT, cutR, cutB].map(Math.round); } if (occ) a.occ = occ;
  };

  const box = async (sel) => { try { return await p.locator(sel).first().boundingBox({ timeout: 400 }); } catch { return null; } };
  const N = Math.round(T.dur * FPS);
  const zooms = []; const zdone = new Set();
  let seed = [...SEG].reduce((q, ch) => q * 31 + ch.charCodeAt(0), 7) >>> 0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const hm = { key: '', vx: 0, vy: 0, d0: 1, nx: 0, ny: 0, amp: 0, k: 150, c: 20, ox: 0, oy: 0 };
  const disp = { x: 0, y: 0 };
  const clicks = [];
  const done = new Set();
  const jobs = (cfg.type || []).map((j) => ({ ...j, n: 0, started: false }));
  let cur = { ...(cfg.cursorStart || { x: VW * 0.7, y: VH * 0.7 }) };
  let scrollY = 0;
  let curUrl = cfg.urlShown || cfg.url;
  const typeUrl = cfg.typeUrl; // {a, z}
  const coverOut = typeUrl ? typeUrl.z + 0.25 : 0.0;

  for (let i = 0; i < N; i++) {
    const t = i / FPS;
    // zoom windows: resolve the target centre once, when the window opens (applied later in ffmpeg)
    for (const [k, zm] of (cfg.zoom || []).entries()) {
      if (!zdone.has(k) && t >= zm.a) {
        zdone.add(k); let cx = 0.5, cy = 0.5, kk = zm.k || 1.3, u = null;
        const add = (bx) => { if (!bx || !bx.width || bx.y + bx.height < ADDR || bx.y > VH) return; const q = { x0: bx.x, y0: bx.y, x1: bx.x + bx.width, y1: bx.y + bx.height }; u = u ? { x0: Math.min(u.x0, q.x0), y0: Math.min(u.y0, q.y0), x1: Math.max(u.x1, q.x1), y1: Math.max(u.y1, q.y1) } : q; };
        if (zm.sel) { const bx = await box(zm.sel); if (bx) { cx = (bx.x + bx.width / 2) / VW; cy = (bx.y + bx.height / 2) / VH; add(bx); } }
        else if (zm.x !== undefined) { cx = zm.x / VW; cy = zm.y / VH; }
        // fit: everything highlighted / typed / clicked while this window is open must stay inside the zoomed frame
        if (zm.fit !== false) {
          const sels = Array.isArray(zm.fit) ? zm.fit : [
            ...(cfg.hl || []).filter((h) => h.a < zm.z - 0.4 && h.z > zm.a + 0.4).flatMap((h) => [].concat(h.sel)),
            ...(cfg.type || []).filter((j) => j.at > zm.a - 0.3 && j.at < zm.z - 0.4).map((j) => j.sel),
            ...(cfg.actions || []).filter((a) => a.click && a.at > zm.a && a.at < zm.z - 0.2).map((a) => a.click)];
          for (const sel of sels) add(await box(sel));
          if (u) {
            const PAD = 16;
            kk = Math.min(kk, VW / (u.x1 - u.x0 + 2 * PAD), VH / (u.y1 - u.y0 + 2 * PAD));
            if (kk < 1.06) kk = 1;
            cx = (u.x0 + u.x1) / 2 / VW; cy = (u.y0 + u.y1) / 2 / VH;
          }
        }
        zooms.push({ a: zm.a, z: zm.z, k: kk, cx, cy });
      }
    }
    // one-shot actions
    for (const [k, act] of (cfg.actions || []).entries()) {
      if (!done.has(k) && t >= act.at) {
        done.add(k);
        if (act.click) { const bx = await box(act.click); if (bx) { const c = { x: bx.x + (act.dx ?? bx.width / 2), y: bx.y + bx.height / 2 }; clicks.push({ at: t, ...c }); if (!act.fake) await p.mouse.click(c.x, c.y); await p.waitForTimeout(act.wait || 300); } }
        if (act.run) await act.run(p);
        if (act.url) curUrl = act.url; // the address bar text after an in-page (single-page app) navigation
        if (act.goto) { await p.goto(act.goto, { waitUntil: 'networkidle', timeout: 120000 }); await p.waitForTimeout(600); await p.evaluate(OVERLAY, ADDR); curUrl = act.goto; scrollY = 0; if (cfg.prep) await cfg.prep(p); }
        if (act.blur) await p.evaluate((s) => { const e = document.querySelector(s); if (e) e.style.filter = 'blur(6px)'; }, act.blur);
      }
    }
    // scroll tweens (to absolute y or to put a selector near a viewport fraction)
    for (const s of cfg.scrolls || []) {
      if (t >= s.a && t <= s.z + 1 / FPS) {
        if (s.fromY === undefined) s.fromY = await p.evaluate(() => window.scrollY);
        if (s.toY === undefined) {
          if (s.sel) { const bx = await box(s.sel); s.toY = Math.max(0, s.fromY + (bx ? bx.y : 0) - (s.frac ?? 0.3) * VH); }
          else s.toY = s.y;
        }
        scrollY = lerp(s.fromY, s.toY, ease((t - s.a) / (s.z - s.a)));
        await p.evaluate((y) => window.scrollTo(0, y), scrollY);
      }
    }
    // opt-in: undo any scrolling the page did by itself since the last frame
    if (cfg.holdScroll) await p.evaluate((y) => { if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y); }, scrollY);
    // typing jobs
    for (const j of jobs) {
      if (!j.started && t >= j.at) {
        j.started = true; const bx = await box(j.sel); j.t0 = t;
        if (bx) { const c = { x: bx.x + Math.min(120, bx.width / 2), y: bx.y + bx.height / 2 }; clicks.push({ at: t, ...c }); await p.mouse.click(c.x, c.y); }
      }
      if (j.started && j.n < j.text.length && t >= j.at + 0.3 + j.n * j.gap) {
        await p.keyboard.type(j.text[j.n]); j.n++;
        if (j.n === j.text.length) { if (j.esc) { await p.keyboard.press('Escape'); await p.mouse.click(VW - 20, VH * 0.6); } if (j.blur) await p.evaluate((s) => { const e = document.querySelector(s); if (e) e.style.filter = 'blur(6px)'; }, j.sel); }
      }
    }
    // cursor: latest target whose time has come (or upcoming typing job)
    let tgt = null;
    for (const c of cfg.cursor || []) if (t >= c.at) tgt = c;
    const nextJob = jobs.find((j) => !j.started && t >= j.at - 0.6);
    if (nextJob) tgt = { sel: nextJob.sel, dx: 120 };
    if (tgt) {
      let pt = null;
      if (tgt.sel) { const bx = await box(tgt.sel); if (bx) pt = { x: bx.x + (tgt.dx ?? bx.width / 2), y: bx.y + bx.height / 2 + (tgt.dy || 0) }; }
      else pt = { x: tgt.x, y: tgt.y };
      if (pt) {
        // human-like pointer: spring with a little overshoot, a curved path, speed that varies per move
        const key = (tgt.sel || '') + '|' + (tgt.at ?? 'job') + '|' + (tgt.x ?? '');
        if (key !== hm.key) {
          hm.key = key; const dx = pt.x - cur.x, dy = pt.y - cur.y; hm.d0 = Math.hypot(dx, dy) || 1;
          hm.nx = -dy / hm.d0; hm.ny = dx / hm.d0; hm.amp = (rnd() - 0.5) * 2 * Math.min(46, hm.d0 * 0.16);
          hm.k = 120 + rnd() * 90; hm.c = 2 * Math.sqrt(hm.k) * (0.72 + rnd() * 0.16);
          hm.ox = (rnd() - 0.5) * 6; hm.oy = (rnd() - 0.5) * 4;   // people rarely hit the exact centre
        }
        const tx = pt.x + hm.ox, ty = pt.y + hm.oy, dt = 1 / FPS;
        hm.vx += (hm.k * (tx - cur.x) - hm.c * hm.vx) * dt; hm.vy += (hm.k * (ty - cur.y) - hm.c * hm.vy) * dt;
        cur.x += hm.vx * dt; cur.y += hm.vy * dt;
        const fr = Math.min(1, Math.hypot(tx - cur.x, ty - cur.y) / hm.d0);
        const arc = hm.amp * Math.sin(Math.PI * fr);
        disp.x = cur.x + hm.nx * arc + Math.sin(t * 1.3 + 1.7) * 0.6;   // + tiny idle hand tremor
        disp.y = cur.y + hm.ny * arc + Math.cos(t * 1.7 + 0.4) * 0.6;
      }
    }
    if (cfg.hover !== false && t > (coverOut || 0)) await p.mouse.move(cur.x, cur.y);
    // opt-in per-frame hook (e.g. to keep a page's own animation in step with video time)
    if (cfg.tick) await cfg.tick(p, t);

    // overlay
    const fade = (a, z) => Math.max(0, Math.min(1, (t - a) / 0.3, (z - t) / 0.3));
    const hls = [], calls = [];
    for (const h of cfg.hl || []) {
      if (t < h.a || t > h.z) continue;
      const sels = Array.isArray(h.sel) ? h.sel : [h.sel];
      for (const sel of sels) {
        const bx = await box(sel); if (!bx) continue; const pad = h.pad ?? 5;
        hls.push({ x: bx.x - pad, y: bx.y - pad, w: bx.width + 2 * pad, h: bx.height + 2 * pad, o: fade(h.a, h.z), c: h.color });
        if (AUDIT && i % 3 === 0 && t > h.a + 0.5 && t < h.z - 0.3) await audit(t, 'highlight', sel, bx);
      }
    }
    for (const k of cfg.calls || []) {
      if (t < k.a || t > k.z) continue;
      let x = k.x, y = k.y;
      if (k.sel) { const bx = await box(k.sel); if (!bx) continue; const pos = k.pos || 'right';
        if (pos === 'right') { x = bx.x + bx.width + 22; y = bx.y - 6; }
        if (pos === 'below') { x = bx.x + (k.ox || 0); y = bx.y + bx.height + 14; }
        if (pos === 'above') { x = bx.x + (k.ox || 0); y = bx.y - 78; }
        if (pos === 'left') { x = bx.x - 420; y = bx.y - 6; }
        x = Math.min(Math.max(8, x), VW - 410); y = Math.min(Math.max(ADDR + 8, y), VH - 110);
      }
      calls.push({ x, y, o: fade(k.a, k.z), html: k.html, cls: k.cls });
    }
    const url = curUrl;
    const nT = typeUrl ? Math.floor(lerp(0, url.length, ease((t - typeUrl.a) / (typeUrl.z - typeUrl.a)))) : url.length;
    const s = {
      url: typeUrl && t < typeUrl.a ? '' : url.slice(0, nT),
      caret: typeUrl ? t < coverOut : false,
      cover: typeUrl ? (t < coverOut ? 1 : Math.max(0, 1 - (t - coverOut) / 0.35)) : Math.max(0, 1 - t / 0.35),
      cx: (disp.x || cur.x) - 3, cy: (disp.y || cur.y) - 2, cur: t > (cfg.cursorFrom ?? 0.3) ? 1 : 0,
      rips: clicks.filter((c) => t >= c.at && t < c.at + 0.6).map((c) => { const q = (t - c.at) / 0.6; return { x: c.x, y: c.y, r: 6 + 28 * q, o: 1 - q }; }),
      hls, calls,
      step: (cfg.steps || []).filter((st) => t >= st.at).map((st) => st.v).pop() || null,
    };
    await p.evaluate((s) => window.__ov(s), s);
    if (AUDIT) {
      if (i % 3 === 0) for (const j of jobs) if (j.started && t < j.t0 + 0.3 + j.text.length * j.gap + 0.5) await audit(t, 'typing', j.sel, await box(j.sel));
      for (const [k, act] of (cfg.actions || []).entries()) if (act.click && t >= act.at - 0.5 && t < act.at - 0.5 + 1 / FPS) await audit(t, 'click', act.click, await box(act.click));
      continue;
    }
    const shot = await cdp.send('Page.captureScreenshot', SHOT > 1 ? { format: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: VW, height: VH, scale: SHOT } } : { format: 'jpeg', quality: 92 });
    if (!ff.stdin.write(Buffer.from(shot.data, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
  }
  if (AUDIT) { fs.writeFileSync(OUT + '.audit.json', JSON.stringify(Object.values(aud), null, 1)); await b.close(); console.log('audit', SEG, Object.keys(aud).length, 'issues'); return; }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  fs.writeFileSync(OUT + '.clicks.json', JSON.stringify(clicks.map((c) => c.at)));
  fs.writeFileSync(OUT + '.zoom.json', JSON.stringify(zooms));
  await b.close();
  console.log('done', SEG, N, 'frames');
})();
