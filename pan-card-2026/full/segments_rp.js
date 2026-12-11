// "Reprint PAN card" video: choreography on the real Protean pages (R1: PAN services page, R2: the reprint
// form at ReprintEPan.html) and on the recreated screens that only open after a real Submit (R3, see
// recreate.js; rebuilt from the reprint page's own instructions and from Protean's reprint guidelines PDF).
// Nothing is submitted: the captcha is never solved, no OTP is requested and Submit is only highlighted.
// Sample data is fictional (PAN serial 0000 is never allotted; the Aadhaar box is kept blurred).
// Line indexes follow script_rp.json.
const RC = require('./recreate.js');
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off; // start of comma-chunk k of line i
const INDEX = 'https://tinpan.proteantech.in/services/pan/pan-index.html';
const RP = 'https://onlineservices.proteantech.in/paam/ReprintEPan.html';
const show = (name, extra) => async (p) => { await p.evaluate((n) => window.__rc.show(n), name); if (extra) await p.evaluate(extra); };
const prepFor = (name, extra) => async (p) => { await p.evaluate(RC); await show(name, extra)(p); };
const ev = (fn, arg) => (p) => p.evaluate(fn, arg);
const NEXT = '#b_next';
const GREEN = '#0B7A3E';
const RED = '#C62828';
// new-tab look while the address is typed (plain grey shortcut tiles, no search box)
const NEWTAB = (p) => p.evaluate(() => {
  const c = document.getElementById('ov-cover'); if (!c) return;
  c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px"><div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#f1f3f4"></div><div style="width:60px;height:8px;border-radius:4px;background:#f1f3f4"></div></div>').join('')}</div></div>`;
});

// R1: PAN services page -> "Reprint of PAN Card"
const H3R = 'h3.secondary-title:has-text("Reprint of PAN Card")';
const PINTRO = 'p:has-text("This application should be used when PAN has already been allotted")';
const PA = 'p:has-text("PAN applicants can now apply online for Reprint of PAN card")';
const PC = 'p:has-text("There is no requirement of submitting any application form")';
const HERE = PA + ' >> a:text-is("here")';
const GUID = PC + ' >> a:text-is("guidelines")';

// R2: the real reprint form. Ids are added by prepRP (the page itself has none on these blocks).
const PAN = '#reprintrvPanNum';
const AAD = '#reprintRVAadhaarNum';
const MON = 'span.select2-selection';
const YEAR = '#year';
const GST = '#reprintgst';
const CONS = '#rp_cons';
const CAPTCHA = 'div.g-recaptcha';
const SUBMIT = '#reprintDownloadEPANSubmit';
const INS4 = ['#rp_i1', '#rp_i2', '#rp_i3', '#rp_i4']; // the four instruction items (the panel itself is taller than the window)
const OPT = (t) => `.select2-results__option:text-is("${t}")`;
// scrolls only the open month list (never the page) until the named option is fully inside it
const listTo = (t) => (p) => p.evaluate((t) => {
  const ul = document.querySelector('.select2-results__options');
  const o = ul && [...ul.querySelectorAll('.select2-results__option')].find((x) => x.textContent.trim() === t);
  if (!o) return;
  const u = ul.getBoundingClientRect(), r = o.getBoundingClientRect();
  if (r.bottom > u.bottom) ul.scrollTop += r.bottom - u.bottom + 2; else if (r.top < u.top) ul.scrollTop -= u.top - r.top + 2;
}, t);
// gives the blocks of the real form the ids used above, and splits the instructions panel into its four items
const prepRP = (p) => p.evaluate(() => {
  const ip = [...document.querySelectorAll('div.col-sm-4')].find((d) => /Instructions/.test(d.textContent)).querySelector('p');
  ip.id = 'rp_ins';
  const parts = ip.innerHTML.split(/<br><br>/i);
  ip.innerHTML = parts.map((t, i) => (i === 0 ? t : `<span id="rp_i${i}">${t}</span>`)).join('<br><br>');
  document.getElementById('consent').closest('div.col-sm-12').id = 'rp_cons';
  const g = (id, gid) => { const el = document.getElementById(id); if (el && el.closest('div.form-group')) el.closest('div.form-group').id = gid; };
  g('reprintrvPanNum', 'rp_pg'); g('reprintRVAadhaarNum', 'rp_ag'); g('month', 'rp_mg'); g('year', 'rp_yg'); g('reprintgst', 'rp_gg');
  const dl = [...document.querySelectorAll('label')].find((l) => l.textContent.trim() === 'Date of Birth*');
  if (dl) dl.id = 'rp_dl';
});
// the Aadhaar box stays blurred while it is filled: the number is fictional, but it reads as a real one
const blurAad = ev(() => { document.getElementById('reprintRVAadhaarNum').style.filter = 'blur(5px)'; });

module.exports = {
  // PAN services page -> "Reprint of PAN Card" -> the "here" link (opens the reprint form; shown in R2)
  R1: (L) => {
    const tG = s(L, 2, 1.0), tH = Math.max(c(L, 2, 1, 0.1), tG + 1.6);
    return {
      url: INDEX, typeUrl: { a: s(L, 0, 0.5), z: s(L, 0, 3.3) }, cursorFrom: s(L, 0, 3.7), hover: false, prep: NEWTAB,
      scrolls: [
        { a: s(L, 1, -0.2), z: s(L, 1, 1.2), sel: H3R, frac: 0.42 },
        { a: s(L, 2, -0.35), z: s(L, 2, 0.45), sel: PA, frac: 0.48 },
      ],
      hl: [
        { a: s(L, 1, 1.3), z: Math.max(c(L, 1, 1, 0.0), s(L, 1, 2.2)), sel: H3R },
        { a: Math.max(c(L, 1, 1, 0.0), s(L, 1, 2.2)), z: e(L, 1, 0.3), sel: PINTRO, color: GREEN },
        { a: s(L, 2, 0.5), z: tG, sel: PA, color: GREEN },
        { a: tG, z: tH, sel: GUID, pad: 4 },
        { a: tH, z: e(L, 2, 0.5), sel: HERE, pad: 5 },
      ],
      zoom: [
        { a: s(L, 1, 1.3), z: e(L, 1, 0.25), sel: PINTRO, k: 1.4, fit: [H3R, PINTRO] },
        { a: s(L, 2, 0.5), z: e(L, 2, 0.55), sel: HERE, k: 1.45, fit: [PA, GUID] },
      ],
      actions: [{ at: e(L, 2, 0.15), click: HERE, fake: true }],
      cursorStart: { x: 640, y: 380 },
      cursor: [
        { at: s(L, 0, 3.8), x: 600, y: 330 },
        { at: s(L, 1, 1.2), sel: H3R, dx: 260, dy: 26 },
        { at: Math.max(c(L, 1, 1, -0.1), s(L, 1, 2.1)), sel: PINTRO, dx: 330, dy: 34 },
        { at: s(L, 2, 0.4), sel: PA, dx: 360, dy: 40 },
        { at: tG - 0.1, sel: GUID, dx: 30, dy: 6 },
        { at: tH, sel: HERE, dx: 12, dy: 6 },
      ],
    };
  },

  // The real reprint form. The captcha is never solved and Submit is never clicked.
  R2: (L) => {
    const tPan = s(L, 4, 1.5);
    const tAad = s(L, 5, 1.2);
    const tMon = Math.max(c(L, 6, 1, 0.0), s(L, 6, 1.6)), tApr = tMon + 1.7, tYr = Math.max(c(L, 6, 2, -0.2), tApr + 1.5);
    const tTick = s(L, 9, 0.9);
    const tCap = s(L, 10, 1.7);
    const tSub = s(L, 11, 0.9);
    return {
      url: RP, prep: prepRP, hover: false,
      scrolls: [
        { a: s(L, 1, -0.35), z: s(L, 1, 0.45), y: 177 },
        { a: s(L, 6, -0.5), z: s(L, 6, 0.35), y: 300 },
        { a: s(L, 8, -0.35), z: s(L, 8, 0.6), sel: CONS, frac: 0.3 },
        { a: s(L, 10, -0.35), z: s(L, 10, 0.7), sel: CAPTCHA, frac: 0.42 },
      ],
      actions: [
        { at: tMon, click: MON, wait: 450 },
        { at: tApr - 0.5, run: listTo('April') },
        { at: tApr, click: OPT('April'), dx: 30, wait: 450 },
        { at: tAad - 0.15, run: blurAad },
        { at: tTick, click: '#consent' },
      ],
      type: [
        { at: tPan, sel: PAN, text: 'ABCPV0000F', gap: 0.13 },
        { at: tAad, sel: AAD, text: '234567890123', gap: 0.08 },
        { at: tYr, sel: YEAR, text: '1996', gap: 0.14, blur: true },
      ],
      hl: [
        { a: 0.5, z: e(L, 0, 0.2), sel: '.page-title h1 span' },
        { a: s(L, 1, 0.5), z: s(L, 2, 0.2), sel: INS4, pad: 6 },
        { a: s(L, 2, 0.2), z: e(L, 2, 0.4), sel: '#rp_i3', pad: 4, color: GREEN },
        { a: s(L, 3, 0.3), z: e(L, 3, 0.3), sel: ['#rp_pg', '#rp_gg'] },
        { a: s(L, 4, 0.3), z: e(L, 4, 0.3), sel: '#rp_pg' },
        { a: s(L, 5, 0.3), z: e(L, 5, 0.35), sel: '#rp_ag' },
        { a: s(L, 6, 0.3), z: tMon + 0.1, sel: ['#rp_dl', '#rp_mg', '#rp_yg'] },
        { a: tMon + 0.9, z: tApr + 0.05, sel: OPT('April'), pad: 2 },
        { a: tApr + 0.5, z: tYr - 0.1, sel: '#rp_mg', color: GREEN },
        { a: tYr - 0.1, z: e(L, 6, 0.3), sel: '#rp_yg' },
        { a: s(L, 7, 0.3), z: e(L, 7, 0.3), sel: '#rp_gg', color: GREEN },
        { a: s(L, 8, 0.5), z: tTick - 0.1, sel: CONS, pad: 4 },
        { a: tTick - 0.1, z: Math.min(e(L, 9, 0.3), s(L, 10, -0.5)), sel: '#consent', pad: 8 },
        { a: s(L, 10, 0.7), z: e(L, 10, 0.4), sel: CAPTCHA, pad: 3 },
        { a: tSub, z: e(L, 11, 0.6), sel: SUBMIT, pad: 4 },
      ],
      zoom: [
        { a: 0.5, z: e(L, 0, 0.1), sel: '.page-title h1 span', k: 1.3 },
        { a: s(L, 1, 0.5), z: s(L, 2, 0.15), sel: '#rp_i2', k: 1.1, fit: INS4 },
        { a: s(L, 2, 0.2), z: e(L, 2, 0.45), sel: '#rp_i3', k: 1.7, fit: ['#rp_i3'] },
        { a: s(L, 3, 0.3), z: e(L, 5, 0.4), sel: '#rp_ag', k: 1.45, fit: ['#rp_pg', '#rp_gg'] },
        { a: s(L, 6, -0.1), z: e(L, 7, 0.35), x: 230, y: 300, k: 1.2, fit: false },
        { a: tSub - 0.3, z: e(L, 11, 0.6), sel: SUBMIT, k: 1.45, fit: [CAPTCHA, SUBMIT, '#resetEpanReprint'] },
      ],
      cursorStart: { x: 600, y: 400 },
      cursor: [
        { at: 0.4, sel: '.page-title h1 span', dy: 26 },
        { at: s(L, 1, 0.4), sel: '#rp_i2', dx: 160, dy: 26 },
        { at: s(L, 2, 0.2), sel: '#rp_i3', dx: 150, dy: 30 },
        { at: s(L, 3, 0.3), sel: '#rp_pg', dx: 330, dy: 30 },
        { at: tPan - 0.4, sel: PAN },
        { at: tAad - 0.4, sel: AAD },
        { at: tMon - 0.3, sel: MON },
        { at: tApr - 0.4, sel: OPT('April'), dx: 30 },
        { at: tYr - 0.4, sel: YEAR },
        { at: s(L, 7, 0.3), sel: GST },
        { at: s(L, 8, 0.5), sel: CONS, dx: 420, dy: 120 },
        { at: tTick - 0.2, sel: '#consent' },
        { at: s(L, 10, 0.8), sel: CAPTCHA, dx: 30, dy: 39 },
        { at: tSub, sel: SUBMIT, dy: 4 },
      ],
    };
  },

  // RECREATED: OTP mode -> OTP -> payment (Rs 50) -> acknowledgement number
  R3: (L) => {
    const tBoth = Math.max(c(L, 1, 2, 0.0), s(L, 1, 3.2));
    const tDecl = s(L, 4, 0.5), tGen = tDecl + 1.1, tOtp = tGen + 1.0, tVer = Math.max(c(L, 4, 1, 0.0), tOtp + 1.8);
    return {
      url: RP, prep: prepFor('rp_otp'), hover: false,
      scrolls: [
        { a: s(L, 1, -0.3), z: s(L, 1, 0.4), y: 110 },
        { a: s(L, 3, -0.3), z: s(L, 3, 0.4), y: 200 },
        { a: tDecl - 0.9, z: tDecl - 0.25, y: 300 },
        { a: s(L, 7, -0.05), z: s(L, 7, 0.45), y: 120 },
      ],
      actions: [
        { at: tBoth, click: '#om3' },
        { at: tDecl, click: '#rp_decl' },
        { at: tGen, click: NEXT, run: show('rp_otp2') },
        { at: tVer, click: NEXT, fake: true },
        { at: s(L, 5, -0.15), run: show('rp_pay') },
        { at: s(L, 7, -0.15), run: show('rp_ack') },
      ],
      type: [{ at: tOtp, sel: '#otp', text: '482913', gap: 0.13 }],
      hl: [
        { a: s(L, 1, 0.4), z: tBoth + 0.4, sel: '#rp_modes', pad: 5 },
        { a: s(L, 2, 0.3), z: e(L, 2, 0.3), sel: ['#rp_mob', '#rp_em'], pad: 3 },
        { a: s(L, 3, 0.3), z: e(L, 3, 0.3), sel: '#rp_note', pad: 3, color: RED },
        { a: tOtp - 0.3, z: tVer, sel: '#otp' },
        { a: tVer, z: e(L, 4, 0.5), sel: NEXT },
        { a: s(L, 5, 0.5), z: e(L, 5, 0.4), sel: '#rp_fee', pad: 4 },
        { a: s(L, 6, 0.3), z: e(L, 6, 0.3), sel: '#rp_pm', pad: 4, color: GREEN },
        { a: s(L, 7, 0.8), z: e(L, 7, 0.4), sel: '#rp_ackn', pad: 6 },
        { a: s(L, 8, 0.3), z: e(L, 8, 0.4), sel: '#rp_ackm', pad: 4, color: GREEN },
      ],
      zoom: [
        { a: s(L, 1, 0.4), z: e(L, 2, 0.35), sel: '#rp_modes', k: 1.3, fit: ['#rp_mob', '#rp_em', '#rp_modes'] },
        { a: s(L, 3, 0.3), z: e(L, 3, 0.4), sel: '#rp_note', k: 1.4, fit: ['#rp_note'] },
        { a: tOtp - 0.5, z: e(L, 4, 0.5), sel: '#otp', k: 1.4, fit: ['#rp_sent', '#otp', NEXT] },
        { a: s(L, 5, 0.4), z: e(L, 6, 0.35), sel: '#rp_fee', k: 1.4, fit: ['#rp_fee', '#rp_pm'] },
        { a: s(L, 7, 0.7), z: e(L, 8, 0.45), sel: '#rp_ackn', k: 1.4, fit: ['#rp_ackt'] },
      ],
      cursorStart: { x: 620, y: 420 },
      cursor: [
        { at: s(L, 1, 0.3), sel: '#om1', dx: 10, dy: 8 },
        { at: s(L, 1, 1.8), sel: '#om2', dx: 10, dy: 8 },
        { at: tBoth - 0.2, sel: '#om3', dx: 10, dy: 8 },
        { at: s(L, 2, 0.3), sel: '#rp_mob', dx: 420, dy: 14 },
        { at: s(L, 3, 0.3), sel: '#rp_note', dx: 380, dy: 30 },
        { at: tDecl - 0.2, sel: '#rp_decl', dx: 6, dy: 6 },
        { at: tGen - 0.2, sel: NEXT, dy: 4 },
        { at: tOtp - 0.4, sel: '#otp' },
        { at: tVer - 0.1, sel: NEXT, dy: 4 },
        { at: s(L, 5, 0.4), sel: '#rp_fee', dx: 300, dy: 40 },
        { at: s(L, 6, 0.3), sel: '#rp_pm', dx: 120, dy: 30 },
        { at: s(L, 7, 0.7), sel: '#rp_ackn', dx: 150, dy: 10 },
        { at: s(L, 8, 0.3), sel: '#rp_ackm', dx: 300, dy: 12 },
      ],
    };
  },
};
