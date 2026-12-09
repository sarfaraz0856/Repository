// "e-PAN download" video: choreography on the real Protean pages (D1, D2) and on the recreated screens that
// only open after a real Submit + OTP (D3-D5, see recreate.js). Nothing is submitted: the captcha is never solved
// and the Submit button is only highlighted. Sample data is fictional (PAN serial 0000 is never allotted, the
// Aadhaar number fails the Aadhaar checksum). Line indexes follow script_dl.json.
const RC = require('./recreate.js');
const { panz } = require('./zoomhelp.js');
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off; // start of comma-chunk k of line i
const HOME = 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html';
const EPAN = 'https://onlineservices.proteantech.in/paam/requestAndDownloadEPAN.html';
const BTN = 'input[value="Download e-PAN/ e-PAN XML"]';
const show = (name, extra) => async (p) => { await p.evaluate((n) => window.__rc.show(n), name); if (extra) await p.evaluate(extra); };
const prepFor = (name, extra) => async (p) => { await p.evaluate(RC); await show(name, extra)(p); };
const ev = (fn, arg) => (p) => p.evaluate(fn, arg);
const NEXT = '#b_next';
const RADIO = (n) => `#ePanRequest label.radio-inline >> nth=${n}`;
const MONTH = '#request_ePanDiv .select2-selection';
const CAPTCHA = '#capLbl';
const SUBMIT = '#reqEpanSubmitBtnId';

module.exports = {
  // Online PAN page -> "Download e-PAN/ e-PAN XML" button (opens the e-PAN page; shown in D2)
  D1: (L) => ({
    url: HOME, typeUrl: { a: s(L, 0, 0.5), z: s(L, 0, 3.3) }, cursorFrom: s(L, 0, 3.7), hover: false,
    // new-tab look while the address is typed (plain grey shortcut tiles, no search box)
    prep: (p) => p.evaluate(() => {
      const c = document.getElementById('ov-cover'); if (!c) return;
      c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px"><div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#f1f3f4"></div><div style="width:60px;height:8px;border-radius:4px;background:#f1f3f4"></div></div>').join('')}</div></div>`;
    }),
    hl: [{ a: s(L, 1, 0.5), z: e(L, 1, 0.5), sel: BTN }],
    zoom: [{ a: s(L, 1, 0.3), z: e(L, 1, 0.55), sel: BTN, k: 1.5 }],
    actions: [{ at: e(L, 1, 0.15), click: BTN, fake: true }],
    cursorStart: { x: 640, y: 380 }, cursor: [{ at: s(L, 0, 3.8), x: 600, y: 330 }, { at: s(L, 1, 0.3), sel: BTN }],
  }),

  // The real "Get e-PAN Card" page: instructions, both options, filling the PAN option. Submit is NOT clicked.
  D2: (L) => ({
    url: EPAN, hover: false,
    prep: (p) => p.evaluate(() => {
      // give each instruction (a, b, c) its own box so it can be highlighted; the text itself is untouched
      const para = document.querySelector('#ePanReqPage .col-sm-4 p'); if (!para || para.dataset.w) return; para.dataset.w = 1;
      let k = 0;
      for (const n of [...para.childNodes]) if (n.nodeType === 3 && n.textContent.trim().length > 20) { const sp = document.createElement('span'); sp.id = 'ins' + (k++); sp.textContent = n.textContent; n.replaceWith(sp); }
      // same for the 'Validate reCAPTCHA' label (its own box is the full row width)
      for (const d of document.querySelectorAll('#ePanRequest div')) if (!d.children.length && d.textContent.trim() === 'Validate reCAPTCHA') d.innerHTML = '<span id="capLbl">Validate reCAPTCHA</span>';
    }),
    scrolls: [
      { a: s(L, 1, -0.3), z: s(L, 1, 0.4), sel: '#ePanReqPage', frac: 0.24 },
      { a: s(L, 7, -0.55), z: s(L, 7, 0.05), sel: '#request_ePanDiv', frac: 0.25 },
      { a: s(L, 9, -0.2), z: s(L, 9, 0.5), sel: '#consent_div', frac: 0.27 },
      { a: s(L, 10, -0.2), z: s(L, 10, 0.5), sel: CAPTCHA, frac: 0.5 },
    ],
    actions: [
      { at: s(L, 4, 2.6), click: '#ackNumId' },
      { at: s(L, 5, 0.35), click: '#panId' },
      { at: e(L, 5, 0.3), run: (p) => p.keyboard.press('Tab') },                       // leaves the PAN box (the site then checks the PAN format)
      { at: s(L, 6, 0.3), blur: '#reqAadhaarId' },                                      // digits stay hidden while they are typed
      { at: s(L, 6, 2.5), run: async (p) => { await p.keyboard.press('Tab'); await p.evaluate(() => { document.getElementById('reqAadhaarId').style.filter = ''; }); } }, // the site masks it to XXXXXXXX2345 itself
      { at: s(L, 7, 0.7), click: MONTH, wait: 450 },
      { at: s(L, 7, 1.7), click: 'li.select2-results__option:has-text("April")', wait: 300 },
      { at: c(L, 9, 1, 0.9), click: '#consentId' },
    ],
    type: [
      { at: c(L, 5, 1, 0.3), sel: '#reqPanId', text: 'ABCPV0000F', gap: 0.14 },
      { at: s(L, 6, 0.5), sel: '#reqAadhaarId', text: '234523452345', gap: 0.11 },
      { at: Math.max(c(L, 7, 1, 0.5), s(L, 7, 2.6)), sel: '#reqYearId', text: '1996', gap: 0.16 },
    ],
    hl: [
      { a: s(L, 0, 0.3), z: e(L, 0, 0.3), sel: '.page-title h1 span' },
      { a: s(L, 1, 0.5), z: e(L, 1, 0.3), sel: '#ins1', color: '#0B7A3E' },
      { a: s(L, 2, 0.2), z: e(L, 2, 0.3), sel: '#ins2' },
      { a: s(L, 3, 0.9), z: e(L, 3, 0.3), sel: [RADIO(0), RADIO(1)] },
      { a: s(L, 4, 1.6), z: c(L, 4, 1, -0.2), sel: RADIO(0) },
      { a: c(L, 4, 1, -0.2), z: e(L, 4, 0.3), sel: '#reqAckId' },
      { a: s(L, 5, 0.1), z: s(L, 5, 1.8), sel: RADIO(1) },
      { a: c(L, 5, 1, 0.1), z: e(L, 5, 0.2), sel: '#reqPanId' },
      { a: s(L, 6, 0.2), z: e(L, 6, 0.3), sel: '#reqAadhaarId' },
      { a: s(L, 7, 0.3), z: s(L, 7, 2.0), sel: MONTH },
      { a: s(L, 7, 2.0), z: e(L, 7, 0.3), sel: '#reqYearId' },
      { a: s(L, 8, 0.2), z: e(L, 8, 0.3), sel: '#reqGstnId' },
      { a: s(L, 9, 0.6), z: c(L, 9, 1, 0.2), sel: '#consentFlg1', pad: 3 },
      { a: c(L, 9, 1, 0.2), z: e(L, 9, 0.3), sel: '#consentId', pad: 7 },
      { a: s(L, 10, 0.5), z: s(L, 10, 1.9), sel: CAPTCHA },
      { a: s(L, 10, 1.9), z: e(L, 10, 0.5), sel: SUBMIT },
    ],
    zoom: [
      { a: s(L, 1, 0.5), z: e(L, 2, 0.2), sel: '#ins1', k: 1.45 },
      { a: s(L, 3, 0.6), z: e(L, 4, 0.25), sel: RADIO(0), k: 1.4, fit: [RADIO(0), RADIO(1), '#panNum_div label', '#reqPanId'] },
      // the month stop is a fixed point (not a selector) so the open month list and the year box are both inside the frame
      ...panz(1.4, [[s(L, 5, 0.9), '#reqPanId'], [s(L, 6, 0.1), '#reqAadhaarId'], [s(L, 7, 0.4), null], [s(L, 8, 0.1), '#reqGstnId']], e(L, 8, 0.25)).map((w) => (w.sel ? w : { ...w, x: 150, y: 335 })),
      { a: c(L, 9, 1, 0.1), z: e(L, 9, 0.3), sel: '#consentId', k: 1.45, fit: ['#consentId'] },
      { a: s(L, 10, 0.6), z: e(L, 10, 0.5), sel: SUBMIT, k: 1.45, fit: [CAPTCHA, SUBMIT, '#reqEpanResetBtnId'] },
    ],
    cursorStart: { x: 560, y: 380 },
    cursor: [
      { at: 0.4, sel: '.page-title h1 span', dy: 26 },
      { at: s(L, 1, 0.4), sel: '#ins1', dx: 40, dy: 10 },
      { at: s(L, 2, 0.1), sel: '#ins2', dx: 40, dy: 10 },
      { at: s(L, 3, 0.5), sel: RADIO(0), dx: 90, dy: 16 },
      { at: c(L, 3, 1, 1.3), sel: RADIO(1), dx: 30, dy: 16 },
      { at: s(L, 4, 1.6), sel: '#ackNumId' },
      { at: c(L, 4, 1, -0.2), sel: '#reqAckId', dx: 120 },
      { at: s(L, 4, 5.6), sel: '#panId' },
      { at: c(L, 5, 1, 0.0), sel: '#reqPanId', dx: 170, dy: 24 },
      { at: s(L, 6, 0.0), sel: '#reqAadhaarId', dx: 170, dy: 24 },
      { at: s(L, 7, 0.1), sel: MONTH },
      { at: s(L, 7, 1.1), sel: 'li.select2-results__option:has-text("April")', dx: 30 },
      { at: s(L, 7, 2.0), sel: '#reqYearId', dx: 90, dy: 24 },
      { at: s(L, 8, 0.2), sel: '#reqGstnId', dx: 120 },
      { at: s(L, 9, 0.5), sel: '#consentFlg1', dx: 260, dy: -90 },
      { at: c(L, 9, 1, 0.2), sel: '#consentId' },
      { at: s(L, 10, 0.5), sel: CAPTCHA, dx: 60 },
      { at: s(L, 10, 1.8), sel: SUBMIT, dy: 26 },
    ],
  }),

  // RECREATED: PAN details + where to receive the OTP
  D3: (L) => ({
    url: EPAN, prep: prepFor('ep_details'), hover: false,
    scrolls: [{ a: s(L, 2, -0.4), z: s(L, 2, 0.15), sel: NEXT, frac: 0.82 }],
    actions: [
      { at: c(L, 2, 1, 1.9), click: '#om3' },
      { at: s(L, 3, 1.2), click: '#ep_decl' },
      { at: e(L, 3, 0.1), click: NEXT },
    ],
    hl: [
      { a: s(L, 0, 1.2), z: c(L, 0, 1, 0.0), sel: '#ep_pan' },
      { a: c(L, 0, 1, 0.0), z: e(L, 1, 0.3), sel: ['#ep_mob', '#ep_em'], color: '#0B7A3E' },
      { a: s(L, 2, 0.3), z: e(L, 2, 0.3), sel: '#ep_modes' },
      { a: s(L, 3, 0.4), z: c(L, 3, 1, 0.0), sel: 'label:has(#ep_decl)' },
      { a: c(L, 3, 1, 0.0), z: e(L, 3, 0.1), sel: NEXT, color: '#0B7A3E' },
    ],
    zoom: [
      { a: s(L, 0, 1.2), z: e(L, 1, 0.2), sel: '#ep_mob', k: 1.4 },
      { a: s(L, 2, 0.3), z: e(L, 3, 0.15), sel: '#ep_modes', k: 1.3, fit: ['#ep_modes', 'label:has(#ep_decl)', NEXT] },
    ],
    cursorStart: { x: 640, y: 420 },
    cursor: [
      { at: 0.5, sel: '#ep_pan', dx: 330 }, { at: c(L, 0, 1, 0.0), sel: '#ep_mob', dx: 330 }, { at: s(L, 1, 1.4), sel: '#ep_em', dx: 380 },
      { at: c(L, 2, 1, -0.2), sel: '#om1', dx: 30 }, { at: c(L, 2, 1, 0.7), sel: '#om2', dx: 30 }, { at: c(L, 2, 1, 1.4), sel: '#om3' },
      { at: s(L, 3, 0.5), sel: '#ep_decl' }, { at: c(L, 3, 1, 0.0), sel: NEXT },
    ],
  }),

  // RECREATED: OTP entry
  D4: (L) => ({
    url: EPAN, prep: prepFor('ep_otp'), hover: false,
    type: [{ at: s(L, 1, 0.5), sel: '#otp', text: '482913', gap: 0.13 }],
    actions: [{ at: e(L, 1, 0.25), click: NEXT, fake: true }],
    hl: [
      { a: s(L, 0, 0.4), z: e(L, 0, 0.3), sel: '#ep_sent', color: '#0B7A3E' },
      { a: s(L, 1, 0.2), z: Math.max(c(L, 1, 1, 0.3), s(L, 1, 1.8)), sel: '#otp' },
      { a: Math.max(c(L, 1, 1, 0.3), s(L, 1, 1.8)), z: e(L, 1, 0.3), sel: NEXT, color: '#0B7A3E' },
      { a: s(L, 2, 0.4), z: e(L, 2, 0.3), sel: '#otp' },
    ],
    zoom: [{ a: s(L, 0, 0.5), z: e(L, 2, 0.2), sel: '#otp', k: 1.4, fit: ['#ep_sent', '#otp', NEXT] }],
    cursorStart: { x: 620, y: 420 },
    cursor: [{ at: 0.4, sel: '#ep_sent', dx: 200, dy: 16 }, { at: s(L, 1, 0.0), sel: '#otp', dx: 160, dy: 24 }, { at: Math.max(c(L, 1, 1, 0.1), s(L, 1, 1.8)), sel: NEXT }, { at: s(L, 2, 0.3), sel: '#otp', dx: 150, dy: 30 }],
  }),

  // RECREATED: free download (within 30 days) / Rs. 8.26 payment (after 30 days) / Download PDF
  D5: (L) => ({
    url: EPAN, prep: prepFor('ep_dl'), hover: false,
    scrolls: [{ a: s(L, 1, -0.05), z: s(L, 1, 0.3), sel: NEXT, frac: 0.84 }],
    actions: [
      { at: s(L, 1, -0.15), run: show('ep_pay') },
      { at: s(L, 2, -0.15), run: show('ep_dl') },
      { at: c(L, 2, 1, -0.1), click: '#b_dl', fake: true },
      { at: c(L, 2, 1, 0.9), run: ev(() => window.__rc.dlDone('e-PAN.pdf')) },
      { at: s(L, 3, 0.2), run: ev(() => window.__rc.vis('ep_mail')) },
    ],
    hl: [
      { a: s(L, 0, 1.6), z: e(L, 0, 0.2), sel: '#b_dl', color: '#0B7A3E' },
      { a: s(L, 1, 0.3), z: c(L, 1, 2, 0.0), sel: '#ep_fee' },
      { a: c(L, 1, 2, 0.0), z: e(L, 1, 0.2), sel: '#ep_pm', color: '#0B7A3E' },
      { a: s(L, 2, 0.2), z: c(L, 2, 1, 0.8), sel: '#b_dl', color: '#0B7A3E' },
      { a: s(L, 3, 0.4), z: e(L, 3, 0.4), sel: '#ep_mail', color: '#0B7A3E' },
    ],
    zoom: [
      { a: s(L, 0, 0.6), z: e(L, 0, 0.1), sel: '#b_dl', k: 1.3, fit: ['tr:has-text("Charges")', '#b_dl'] },
      { a: s(L, 1, 0.4), z: e(L, 1, 0.1), sel: '#ep_fee', k: 1.3, fit: ['#ep_note', '#ep_fee', '#ep_pm', NEXT] },
      { a: s(L, 3, 0.4), z: e(L, 3, 0.3), sel: '#ep_mail', k: 1.3, fit: ['#b_dl', '#ep_mail'] },
    ],
    cursorStart: { x: 640, y: 430 },
    cursor: [
      { at: 0.5, sel: 'tr:has-text("Charges")', dx: 360 }, { at: s(L, 0, 1.6), sel: '#b_dl', dy: 26 },
      { at: s(L, 1, 0.2), sel: '#ep_fee', dx: 520, dy: 30 }, { at: c(L, 1, 2, -0.1), sel: '#ep_pm', dx: 100, dy: 10 },
      { at: s(L, 2, 0.1), sel: '#b_dl' }, { at: s(L, 3, 0.3), sel: '#ep_mail', dx: 420, dy: 30 },
    ],
  }),
};
