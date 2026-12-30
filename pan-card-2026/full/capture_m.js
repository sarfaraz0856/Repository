// Phone-view recording of the REAL official pages for one segment.
// The page is opened in a phone-size browser window (Playwright's Pixel 7 profile: 412 px wide, mobile user agent),
// so the site serves its own mobile layout. This is a browser window of phone size, not a physical handset.
// Nothing is ever submitted: no captcha solving, no OTP, no payment.
//
// Usage: node capture_m.js <segmentName> <timeline.json> <outBase>
//   <outBase>.phone.mp4   the phone screen (412 x VH css px, rendered at 2x)
//   <outBase>.mag.mp4     a 412 x 206 css px strip around the highlighted area, rendered at 3x (the "zoomed view")
//   <outBase>.track.json  { fps, n, url:[{at,url}], taps:[t], cy:[...] }  (cy = centre of the zoomed strip, viewport px)
// SNAP=t1,t2,...  dry run: no video, writes <outBase>.snap-<t>.png (phone) and .snapm-<t>.png (zoomed strip)
const { chromium, devices } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');

const [SEG, TL, OUT] = process.argv.slice(2);
const T = JSON.parse(fs.readFileSync(TL, 'utf8')).segments[SEG];
const SNAP = process.env.SNAP ? process.env.SNAP.split(',').map(Number) : null;
const FPS = 30, VW = 412, VH = +process.env.VH || 704, MH = 206;
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

const OVERLAY = () => {
  if (document.getElementById('ov')) return;
  const st = document.createElement('style');
  st.textContent = `
   #ov-cover{position:fixed;inset:0;background:#fff;z-index:2147483500}
   #ov{position:fixed;inset:0;z-index:2147483646;pointer-events:none}
   .ov-hl{position:absolute;border:2px solid #E11D2E;border-radius:5px;box-shadow:0 0 8px rgba(225,29,46,.5)}
   .ov-rip{position:absolute;border:2px solid #FF6A00;border-radius:50%}
   #ov-dot{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(30,30,30,.30);border:2px solid rgba(255,255,255,.92);box-shadow:0 1px 5px rgba(0,0,0,.4)}`;
  document.head.appendChild(st);
  // an image the site's own server does not send would show as a broken-image box: hide it
  for (const im of document.images) if (im.complete && !im.naturalWidth) im.style.display = 'none';
  const c = document.createElement('div'); c.id = 'ov-cover'; document.body.appendChild(c);
  const o = document.createElement('div'); o.id = 'ov';
  o.innerHTML = '<div id="ov-hls"></div><div id="ov-rips"></div><div id="ov-dot"></div>';
  document.body.appendChild(o);
  window.__ov = (s) => {
    const cv = document.getElementById('ov-cover'); cv.style.opacity = s.cover; cv.style.display = s.cover > 0 ? 'block' : 'none';
    const d = document.getElementById('ov-dot'); d.style.left = s.dx + 'px'; d.style.top = s.dy + 'px'; d.style.opacity = s.dot; d.style.transform = `scale(${s.ds})`;
    document.getElementById('ov-rips').innerHTML = s.rips.map((r) => `<div class="ov-rip" style="left:${r.x - r.r}px;top:${r.y - r.r}px;width:${2 * r.r}px;height:${2 * r.r}px;opacity:${r.o}"></div>`).join('');
    document.getElementById('ov-hls').innerHTML = s.hls.map((h) => `<div class="ov-hl" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;opacity:${h.o}"></div>`).join('');
  };
};

const SEGMENTS = require('./segments_pm.js');

(async () => {
  const cfg = SEGMENTS[SEG](T.lines);
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['Pixel 7'], viewport: { width: VW, height: VH } });
  const p = await ctx.newPage();
  const open = async (url) => { await p.goto(url, { waitUntil: 'networkidle', timeout: 120000 }).catch(() => {}); await p.waitForTimeout(900); await p.evaluate(OVERLAY); if (cfg.prep) await cfg.prep(p); await p.waitForTimeout(250); };
  await open(cfg.url);
  if (cfg.start) { const bx = await p.locator(cfg.start.sel).first().boundingBox(); await p.evaluate((y) => window.scrollTo(0, y), Math.max(0, bx.y - (cfg.start.frac ?? 0.3) * VH)); }
  const cdp = await ctx.newCDPSession(p);
  const enc = (path, w, h) => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-vf', `scale=${w}:${h}:flags=lanczos`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', path]);
  const ffP = SNAP ? null : enc(OUT + '.phone.mp4', VW * 2, VH * 2);
  const ffM = SNAP ? null : enc(OUT + '.mag.mp4', VW * 3, MH * 3);
  for (const f of [ffP, ffM]) if (f) f.stderr.on('data', (d) => process.stderr.write(d));

  const box = async (sel) => { try { return await p.locator(sel).first().boundingBox({ timeout: 400 }); } catch { return null; } };
  const N = Math.round(T.dur * FPS);
  const taps = [], urls = [{ at: 0, url: cfg.url }], cys = [];
  const done = new Set();
  const jobs = (cfg.type || []).map((j) => ({ ...j, n: 0, started: false }));
  // every tap is known in advance: the touch dot is shown shortly before and after each one
  const tapPlan = [...(cfg.actions || []).filter((a) => a.tap).map((a) => ({ at: a.at, sel: a.tap, dx: a.dx })), ...jobs.map((j) => ({ at: j.at, sel: j.sel, dx: 110 }))].sort((x, y) => x.at - y.at);
  let coverFrom = 0, cy = cfg.focusStart ?? VH * 0.42, vcy = 0, dot = { x: VW * 0.5, y: VH * 0.5 };

  for (let i = 0; i < N; i++) {
    const t = i / FPS;
    for (const [k, act] of (cfg.actions || []).entries()) {
      if (!done.has(k) && t >= act.at) {
        done.add(k);
        if (act.tap) { const bx = await box(act.tap); if (bx) { const c = { x: bx.x + (act.dx ?? bx.width / 2), y: bx.y + bx.height / 2 }; taps.push({ at: t, ...c }); if (!act.fake) { await p.mouse.click(c.x, c.y); await p.waitForTimeout(act.wait || 350); } } }
        if (act.run) await act.run(p);
        if (act.goto) { await open(act.goto); urls.push({ at: t, url: act.goto }); coverFrom = t; }
        if (act.blur) await p.evaluate((s) => { const e = document.querySelector(s); if (e) e.style.filter = 'blur(6px)'; }, act.blur);
      }
    }
    // vertical page scroll (to an absolute y, or to put a selector at a fraction of the screen height)
    for (const s of cfg.scrolls || []) {
      if (t >= s.a && t <= s.z + 1 / FPS) {
        if (s.fromY === undefined) s.fromY = await p.evaluate(() => window.scrollY);
        if (s.toY === undefined) { if (s.sel) { const bx = await box(s.sel); s.toY = Math.max(0, s.fromY + (bx ? bx.y : 0) - (s.frac ?? 0.3) * VH); } else s.toY = s.y; }
        await p.evaluate((y) => window.scrollTo(0, y), lerp(s.fromY, s.toY, ease((t - s.a) / (s.z - s.a))));
      }
    }
    // sideways scroll inside an element (a wide table inside a narrow screen)
    for (const s of cfg.hscrolls || []) {
      if (t >= s.a && t <= s.z + 1 / FPS) {
        if (s.from === undefined) s.from = await p.evaluate((q) => document.querySelector(q).scrollLeft, s.sel);
        await p.evaluate(([q, x]) => { document.querySelector(q).scrollLeft = x; }, [s.sel, lerp(s.from, s.x, ease((t - s.a) / (s.z - s.a)))]);
      }
    }
    for (const j of jobs) {
      if (!j.started && t >= j.at) {
        j.started = true; const bx = await box(j.sel);
        if (bx) { const c = { x: bx.x + Math.min(110, bx.width / 2), y: bx.y + bx.height / 2 }; taps.push({ at: t, ...c }); await p.mouse.click(c.x, c.y); }
      }
      if (j.started && j.n < j.text.length && t >= j.at + 0.35 + j.n * j.gap) {
        await p.keyboard.type(j.text[j.n]); j.n++;
        if (j.n === j.text.length) { if (j.esc) await p.keyboard.press('Escape'); if (j.blur) await p.evaluate((s) => { const e = document.querySelector(s); if (e) e.style.filter = 'blur(5px)'; }, j.sel); }
      }
    }
    if (cfg.tick) await cfg.tick(p, t);

    // highlights
    const fade = (a, z) => Math.max(0, Math.min(1, (t - a) / 0.3, (z - t) / 0.3));
    const hls = []; let u = null;
    for (const h of cfg.hl || []) {
      if (t < h.a || t > h.z) continue;
      for (const sel of [].concat(h.sel)) {
        const bx = await box(sel); if (!bx) continue; const pad = h.pad ?? 4;
        const x0 = Math.max(3, bx.x - pad), x1 = Math.min(VW - 3, bx.x + bx.width + pad);
        if (x1 - x0 < 8) continue;
        hls.push({ x: x0, y: bx.y - pad, w: x1 - x0, h: bx.height + 2 * pad, o: fade(h.a, h.z) });
        if (h.focus !== false) u = u ? { y0: Math.min(u.y0, bx.y), y1: Math.max(u.y1, bx.y + bx.height) } : { y0: bx.y, y1: bx.y + bx.height };
      }
    }
    // centre of the zoomed strip: explicit focus > what is being typed / tapped > the highlighted area > stay
    let tgt = null;
    for (const f of cfg.focus || []) if (t >= f.a && t <= f.z) { if (f.sel) { const bx = await box(f.sel); if (bx) tgt = bx.y + bx.height / 2 + (f.dy || 0); } else tgt = f.y; }
    if (tgt === null) { const j = jobs.find((q) => t >= q.at - 0.5 && t <= q.at + 0.6 + q.text.length * q.gap + 0.6); if (j) { const bx = await box(j.sel); if (bx) tgt = bx.y + bx.height / 2; } }
    if (tgt === null && u) tgt = u.y1 - u.y0 > MH - 26 ? u.y0 + (MH - 26) / 2 : (u.y0 + u.y1) / 2;
    if (tgt !== null) { tgt = Math.min(Math.max(tgt, MH / 2), VH - MH / 2); const k = 60, c = 2 * Math.sqrt(k), dt = 1 / FPS; vcy += (k * (tgt - cy) - c * vcy) * dt; cy += vcy * dt; }
    cy = Math.min(Math.max(cy, MH / 2), VH - MH / 2);
    cys.push(+cy.toFixed(1));

    // touch dot
    const nx = tapPlan.find((q) => t >= q.at - 0.75 && t <= q.at + 0.4);
    let dop = 0, ds = 1;
    if (nx) { const bx = await box(nx.sel); if (bx) { const c = { x: bx.x + (nx.dx ?? bx.width / 2), y: bx.y + bx.height / 2 }; const q = ease((t - (nx.at - 0.75)) / 0.6); dot = { x: c.x + (1 - q) * 46, y: c.y + (1 - q) * 70 }; dop = Math.min(1, (t - (nx.at - 0.75)) / 0.2, (nx.at + 0.4 - t) / 0.2); ds = t >= nx.at && t < nx.at + 0.18 ? 0.8 : 1; } }
    await p.evaluate((s) => window.__ov && window.__ov(s), {
      cover: Math.max(0, 1 - (t - coverFrom) / 0.35), dx: dot.x, dy: dot.y, dot: Math.max(0, dop), ds,
      rips: taps.filter((c) => t >= c.at && t < c.at + 0.55).map((c) => { const q = (t - c.at) / 0.55; return { x: c.x, y: c.y, r: 8 + 24 * q, o: 1 - q }; }),
      hls,
    });
    if (SNAP && !SNAP.some((s) => Math.abs(s - t) < 0.5 / FPS)) continue;
    const sy = await p.evaluate(() => window.scrollY);
    const a = await cdp.send('Page.captureScreenshot', { format: SNAP ? 'png' : 'jpeg', quality: 93, clip: { x: 0, y: sy, width: VW, height: VH, scale: 2 } });
    const m = await cdp.send('Page.captureScreenshot', { format: SNAP ? 'png' : 'jpeg', quality: 93, clip: { x: 0, y: sy + cy - MH / 2, width: VW, height: MH, scale: 3 } });
    if (SNAP) { fs.writeFileSync(`${OUT}.snap-${t.toFixed(1)}.png`, Buffer.from(a.data, 'base64')); fs.writeFileSync(`${OUT}.snapm-${t.toFixed(1)}.png`, Buffer.from(m.data, 'base64')); continue; }
    if (!ffP.stdin.write(Buffer.from(a.data, 'base64'))) await new Promise((r) => ffP.stdin.once('drain', r));
    if (!ffM.stdin.write(Buffer.from(m.data, 'base64'))) await new Promise((r) => ffM.stdin.once('drain', r));
  }
  if (!SNAP) { for (const f of [ffP, ffM]) { f.stdin.end(); await new Promise((r) => f.on('close', r)); } }
  fs.writeFileSync(OUT + '.track.json', JSON.stringify({ fps: FPS, n: N, vw: VW, vh: VH, mh: MH, url: urls, taps: taps.map((c) => +c.at.toFixed(2)), cy: cys }));
  await b.close();
  console.log('done', SEG, N, 'frames', SNAP ? '(snap)' : '');
})();
