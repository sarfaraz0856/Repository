// "PAN address change (Aadhaar e-KYC)" video: choreography on Protean's own pages only.
// Nothing is submitted: the captcha is never solved, no OTP is requested and the Submit button
// is only highlighted. The PAN / Aadhaar typed into the real form are fictional samples (PAN
// serial 0000 is never allotted, the Aadhaar number fails the Aadhaar checksum) and the
// Aadhaar digits stay blurred while they are typed - the site then masks them itself.
//   U1 - Protean PAN services home page: the notice, 'PAN Services links', the address link.
//   U2 - Address Update Facility page: the seven instructions on the right.
//   U3 - the same page: the three inputs, the consent, language + audio, captcha, Submit.
//   U4 - PAN FAQ: 'update only the communication address' (the change request form route).
//   U5 - home page again: 'Re-print PAN Card' and 'Link PAN to Aadhar'.
// Line indexes follow script_au.json.
const { panz } = require('./zoomhelp.js');
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off; // start of comma-chunk k of line i

const HOME = 'https://tinpan.proteantech.in/';
const AU = 'https://onlineservices.proteantech.in/paam/endUserAddressUpdate.html';
const FAQ = 'https://tinpan.proteantech.in/faqs/pan/faq-pan-reqfornewpan.html';
const GREEN = '#0B7A3E';

// new-tab look while the address is typed (plain grey shortcut tiles, no search box)
const NEWTAB = (p) => p.evaluate(() => {
  const c = document.getElementById('ov-cover'); if (!c) return;
  c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px"><div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#F1F3F4"></div><div style="width:64px;height:9px;border-radius:5px;background:#F1F3F4"></div></div>').join('')}</div></div>`;
});
// the home page lazy-loads its pictures: walk the page once and come back to the top
const WALK = async (p) => {
  await p.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await p.waitForTimeout(1500);
  await p.evaluate(() => window.scrollTo(0, 0));
};

// U1 / U5 - home page
const CONT = 'button:has-text("Continue")';
const NOTICE = 'div.rounded-xl:has(> button:has-text("Continue"))';
const PSL = 'h2:has-text("PAN Services links")';
const OSL = 'h2:has-text("Other Services links")';
const ALINK = 'a:has-text("Address/Mobile number/Email ID update in PAN")';
const REPRINT = 'a:has-text("Re-print PAN Card")';
const LINKAAD = 'a:has-text("Link PAN to Aadhar")';

// U2 / U3 - Address Update Facility page
const INS = (k) => `#ins${k}`;
const PAN = '#panNumber';
const AAD = '#aadhaarNumber';
const MONTH = '.select2-selection';
const YEAR = '#year';
const DOB = 'div.row:has(> .col-xs-6 #year)';
const LEFT = 'div.col-sm-4:has(#panNumber)';
const CONSENT = '#consentFlg';
const TICK = '#consent';
const LANG = '#languageDropdown';
const PLAY = '#playAudio';
const CAPTCHA = '#capLbl';
const SUBMIT = '#addressUpdateSubmit';
const RESET = '#addressUpdateReset';
// give each instruction its own box so it can be highlighted; the text itself is untouched
const PREP_AU = (p) => p.evaluate(() => {
  const para = document.querySelector('#reprintPage .col-sm-6 p');
  if (para && !para.dataset.w) {
    para.dataset.w = 1;
    const groups = [[]];
    for (const n of [...para.childNodes]) { if (n.nodeName === 'BR') { if (groups[groups.length - 1].length) groups.push([]); } else if (n.nodeType !== 3 || n.textContent.trim()) groups[groups.length - 1].push(n); }
    groups.filter((g) => g.length).forEach((g, k) => { const sp = document.createElement('span'); sp.id = 'ins' + k; g[0].before(sp); g.forEach((n) => sp.appendChild(n)); });
  }
  // same for the 'Validate reCAPTCHA' label (its own box is the full row width)
  for (const d of document.querySelectorAll('form div')) if (!d.children.length && d.textContent.trim() === 'Validate reCAPTCHA') d.innerHTML = '<span id="capLbl">Validate reCAPTCHA</span>';
});

// U4 - FAQ page
const FH = 'h2.primary-title';
const QT = 'a.accordion-toggle[href="#english-collapseThirteen"]';
const LI = (k) => `#english-collapseThirteen li >> nth=${k}`;

module.exports = {
  // Home page: notice -> Continue, scroll to 'PAN Services links', the address link (opens the page shown in U2)
  U1: (L) => ({
    url: HOME, urlShown: HOME, typeUrl: { a: s(L, 0, 0.5), z: s(L, 0, 3.0) }, cursorFrom: s(L, 0, 3.4), hover: false,
    prep: async (p) => { await NEWTAB(p); await WALK(p); },
    scrolls: [{ a: s(L, 2, 0.2), z: s(L, 2, 1.5), sel: PSL, frac: 0.2 }],
    actions: [
      { at: e(L, 1, 0.3), click: CONT, wait: 500 },
      { at: e(L, 4, 0.25), click: ALINK, fake: true },
    ],
    hl: [
      { a: s(L, 1, 0.3), z: c(L, 1, 1, 0.2), sel: NOTICE },
      { a: c(L, 1, 1, 0.2), z: e(L, 1, 0.28), sel: CONT, color: GREEN },
      { a: s(L, 2, 1.7), z: e(L, 2, 0.3), sel: PSL },
      { a: s(L, 3, 0.3), z: e(L, 4, 0.35), sel: ALINK, color: GREEN },
    ],
    zoom: [{ a: s(L, 3, 0.2), z: e(L, 4, 0.45), sel: ALINK, k: 1.5 }],
    cursorStart: { x: 640, y: 380 },
    cursor: [
      { at: s(L, 0, 3.5), x: 600, y: 330 }, { at: s(L, 1, 0.3), sel: NOTICE, dx: 330, dy: 40 }, { at: c(L, 1, 1, 0.0), sel: CONT },
      { at: s(L, 2, 0.3), x: 560, y: 420 }, { at: s(L, 2, 1.7), sel: PSL, dx: 80, dy: 22 }, { at: s(L, 3, 0.2), sel: ALINK, dx: 210 },
    ],
  }),

  // Address Update Facility: the seven instructions, one by one
  U2: (L) => ({
    url: AU, hover: false, prep: PREP_AU,
    // the fixed site header leaves 480 px of page, the instruction block is 496 px tall: two scroll positions
    scrolls: [{ a: s(L, 1, -0.3), z: s(L, 1, 0.35), sel: INS(0), frac: 0.22 }, { a: e(L, 7, 0.03), z: e(L, 7, 0.3), sel: INS(5), frac: 0.45 }],
    hl: [
      { a: s(L, 0, 0.3), z: e(L, 0, 0.3), sel: 'h1' },
      { a: s(L, 1, 0.6), z: e(L, 1, 0.3), sel: INS(0) },
      { a: s(L, 2, 0.2), z: e(L, 2, 0.3), sel: INS(1), color: GREEN },
      { a: s(L, 3, 0.2), z: e(L, 4, 0.3), sel: INS(2) },
      { a: s(L, 5, 0.2), z: e(L, 5, 0.3), sel: INS(3) },
      { a: s(L, 6, 0.2), z: e(L, 7, 0.0), sel: INS(4) },
      { a: s(L, 8, 0.3), z: e(L, 8, 0.3), sel: INS(5), color: GREEN },
      { a: s(L, 9, 0.2), z: e(L, 9, 0.3), sel: INS(6) },
      { a: s(L, 10, 0.2), z: e(L, 10, 0.3), sel: INS(7) },
    ],
    zoom: panz(1.5, [[s(L, 1, 0.6), INS(0)], [s(L, 2, 0.1), INS(1)], [s(L, 3, 0.1), INS(2)], [s(L, 5, 0.1), INS(3)], [s(L, 6, 0.1), INS(4)],
      [s(L, 8, 0.2), INS(5)], [s(L, 9, 0.1), INS(6)], [s(L, 10, 0.1), INS(7)]], e(L, 10, 0.3)),
    cursorStart: { x: 620, y: 400 },
    cursor: [
      { at: 0.4, sel: 'h1', dx: 150, dy: 30 }, { at: s(L, 1, 0.5), sel: INS(0), dx: 60, dy: 14 },
      { at: s(L, 2, 0.1), sel: INS(1), dx: 40, dy: 12 }, { at: s(L, 3, 0.1), sel: INS(2), dx: 40, dy: 14 }, { at: s(L, 5, 0.1), sel: INS(3), dx: 40, dy: 14 },
      { at: s(L, 6, 0.1), sel: INS(4), dx: 40, dy: 14 }, { at: s(L, 8, 0.1), sel: INS(5), dx: 40, dy: 14 }, { at: s(L, 9, 0.1), sel: INS(6), dx: 40, dy: 14 },
      { at: s(L, 10, 0.1), sel: INS(7), dx: 40, dy: 14 },
    ],
  }),

  // The form: PAN, Aadhaar, month and year of birth, consent, language + audio, captcha. Submit is NOT clicked.
  U3: (L) => ({
    url: AU, hover: false, prep: PREP_AU,
    scrolls: [
      { a: s(L, 0, 0.2), z: s(L, 0, 1.0), sel: PAN, frac: 0.3 },
      { a: s(L, 7, -0.35), z: s(L, 7, 0.3), sel: CONSENT, frac: 0.3 },
      { a: s(L, 12, -0.35), z: s(L, 12, 0.3), sel: CAPTCHA, frac: 0.42 },
    ],
    actions: [
      { at: e(L, 1, 0.3), run: (p) => p.keyboard.press('Tab') },                        // leaves the PAN box
      { at: s(L, 2, 0.3), blur: AAD },                                                   // digits stay hidden while they are typed
      { at: s(L, 2, 2.5), run: async (p) => { await p.keyboard.press('Tab'); await p.evaluate(() => { document.getElementById('aadhaarNumber').style.filter = ''; }); } }, // the site masks it to XXXXXXXX2345 itself
      { at: s(L, 4, 0.5), click: MONTH, wait: 450 },
      { at: s(L, 4, 1.5), click: 'li.select2-results__option:has-text("April")', wait: 300 },
      { at: s(L, 9, 1.4), click: TICK },
      { at: e(L, 11, -1.9), run: async (p) => { await p.selectOption('#languageDropdown', { label: 'Hindi' }); await p.waitForTimeout(300); } },
      { at: e(L, 11, -0.3), click: PLAY, fake: true },
    ],
    type: [
      { at: s(L, 1, 0.5), sel: PAN, text: 'ABCPV0000F', gap: 0.14 },
      { at: s(L, 2, 0.5), sel: AAD, text: '234523452345', gap: 0.11 },
      { at: Math.max(c(L, 4, 1, 0.4), s(L, 4, 2.4)), sel: YEAR, text: '1996', gap: 0.16 },
    ],
    hl: [
      { a: s(L, 0, 1.4), z: e(L, 0, 0.3), sel: [PAN, AAD, DOB] },
      { a: s(L, 1, 0.2), z: e(L, 1, 0.3), sel: PAN },
      { a: s(L, 2, 0.2), z: e(L, 2, 0.3), sel: AAD },
      { a: s(L, 3, 0.2), z: e(L, 3, 0.3), sel: DOB },
      { a: s(L, 4, 0.2), z: s(L, 4, 2.0), sel: MONTH },
      { a: s(L, 4, 2.0), z: e(L, 4, 0.3), sel: YEAR },
      { a: s(L, 5, 0.3), z: e(L, 5, 0.3), sel: LEFT },
      { a: s(L, 6, 0.3), z: e(L, 6, 0.3), sel: INS(5), color: GREEN },
      // (no box round the consent: it is wider than the zoomed frame, the zoom itself points at it)
      { a: s(L, 9, 0.3), z: e(L, 9, 0.3), sel: TICK, pad: 7 },
      { a: s(L, 10, 0.3), z: e(L, 11, -1.4), sel: LANG },
      { a: e(L, 11, -1.4), z: e(L, 11, 0.3), sel: PLAY, color: GREEN },
      { a: s(L, 12, 0.4), z: e(L, 12, 0.3), sel: CAPTCHA },
      { a: s(L, 13, 0.3), z: e(L, 13, 0.4), sel: SUBMIT },
    ],
    zoom: [
      // the month stop is a fixed point (not a selector) so the open month list and the year box are both inside the frame
      ...panz(1.45, [[s(L, 1, 0.2), PAN], [s(L, 2, 0.1), AAD], [s(L, 3, 0.1), null]], e(L, 4, 0.3)).map((w) => (w.sel ? w : { ...w, x: 215, y: 400 })),
      { a: s(L, 6, 0.3), z: e(L, 6, 0.3), sel: INS(5), k: 1.4 },
      // the consent is one wide block of small print: zoom on its left part (where each of its three points starts), then pan to the tick box
      ...panz(1.5, [[s(L, 7, 0.7), null], [s(L, 9, 0.3), TICK]], e(L, 9, 0.3)).map((w) => (w.sel ? w : { ...w, x: 380, y: 285 })),
      { a: s(L, 10, 0.3), z: e(L, 11, 0.3), sel: PLAY, k: 1.45, fit: [LANG, PLAY, '#pauseAudio'] },
      { a: s(L, 12, 0.5), z: e(L, 13, 0.4), sel: SUBMIT, k: 1.45, fit: [CAPTCHA, SUBMIT, RESET] },
    ],
    cursorStart: { x: 600, y: 380 },
    cursor: [
      { at: 0.4, x: 520, y: 300 },
      { at: s(L, 0, 1.4), sel: PAN, dx: 200, dy: 40 },
      { at: s(L, 1, 0.0), sel: PAN, dx: 120 },
      { at: s(L, 2, 0.0), sel: AAD, dx: 120 },
      { at: s(L, 3, 0.2), sel: DOB, dx: 150, dy: -30 },
      { at: s(L, 4, 0.1), sel: MONTH },
      { at: s(L, 4, 1.1), sel: 'li.select2-results__option:has-text("April")', dx: 30 },
      { at: s(L, 4, 2.0), sel: YEAR, dx: 70 },
      { at: s(L, 5, 0.3), sel: LEFT, dx: 250, dy: 60 },
      { at: s(L, 6, 0.3), sel: INS(5), dx: 60, dy: 14 },
      { at: s(L, 7, 0.4), sel: CONSENT, dx: 300, dy: -60 },
      { at: s(L, 9, 0.5), sel: TICK },
      { at: s(L, 10, 0.3), sel: LANG, dy: 4 },
      { at: e(L, 11, -1.4), sel: PLAY },
      { at: s(L, 12, 0.4), sel: CAPTCHA, dx: 60 },
      { at: s(L, 13, 0.3), sel: SUBMIT, dy: 26 },
    ],
  }),

  // FAQ: 'update only the communication address' -> the change request form route
  U4: (L) => ({
    url: FAQ, hover: false,
    scrolls: [
      { a: s(L, 3, -0.3), z: s(L, 3, 0.6), sel: QT, frac: 0.5 },
      { a: s(L, 4, -0.15), z: s(L, 4, 0.25), sel: LI(0), frac: 0.52 },
      { a: s(L, 5, -0.15), z: s(L, 5, 0.25), sel: LI(1), frac: 0.52 },
      { a: s(L, 6, -0.15), z: s(L, 6, 0.25), sel: LI(2), frac: 0.56 },
      { a: s(L, 7, -0.15), z: s(L, 7, 0.25), sel: LI(5), frac: 0.56 },
    ],
    actions: [{ at: e(L, 3, 0.02), click: QT, wait: 450 }],
    hl: [
      { a: s(L, 2, 0.3), z: e(L, 2, 0.3), sel: FH },
      { a: s(L, 3, 0.8), z: e(L, 3, 0.0), sel: QT },
      { a: s(L, 4, 0.5), z: e(L, 4, 0.3), sel: LI(0) },
      { a: s(L, 5, 0.5), z: e(L, 5, 0.3), sel: LI(1) },
      { a: s(L, 6, 0.5), z: e(L, 6, 0.3), sel: LI(2) },
      { a: s(L, 7, 0.5), z: e(L, 8, 0.3), sel: LI(5), color: GREEN },
    ],
    zoom: [
      { a: s(L, 3, 0.9), z: e(L, 3, 0.0), sel: QT, k: 1.5 },
      ...panz(1.5, [[s(L, 4, 0.6), LI(0)], [s(L, 5, 0.6), LI(1)], [s(L, 6, 0.6), LI(2)], [s(L, 7, 0.6), LI(5)]], e(L, 8, 0.3)),
    ],
    cursorStart: { x: 640, y: 420 },
    cursor: [
      { at: 0.5, x: 560, y: 360 }, { at: s(L, 2, 0.3), sel: FH, dx: 200, dy: 30 }, { at: s(L, 3, 0.7), sel: QT, dx: 200 },
      { at: s(L, 4, 0.5), sel: LI(0), dx: 60, dy: 20 }, { at: s(L, 5, 0.5), sel: LI(1), dx: 60, dy: 20 }, { at: s(L, 6, 0.5), sel: LI(2), dx: 60, dy: 12 },
      { at: s(L, 7, 0.5), sel: LI(5), dx: 60, dy: 12 },
    ],
  }),

  // Home page again: 'Re-print PAN Card' and 'Link PAN to Aadhar'
  U5: (L) => ({
    url: HOME, urlShown: HOME, hover: false,
    prep: async (p) => {
      await WALK(p);
      try { await p.locator(CONT).first().click({ timeout: 3000 }); } catch { /* notice not shown */ }
      await p.waitForTimeout(500);
      await p.evaluate((sel) => { const h = [...document.querySelectorAll('h2')].find((x) => x.textContent.includes(sel)); if (h) window.scrollTo(0, h.getBoundingClientRect().y + window.scrollY - 120); }, 'PAN Services links');
    },
    scrolls: [{ a: s(L, 2, -0.3), z: s(L, 2, 0.5), sel: OSL, frac: 0.25 }],
    hl: [
      { a: s(L, 0, 0.5), z: e(L, 0, 0.3), sel: PSL },
      { a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: REPRINT, color: GREEN },
      { a: s(L, 2, 0.9), z: e(L, 2, 0.4), sel: LINKAAD, color: GREEN },
    ],
    zoom: [
      { a: s(L, 1, 0.2), z: e(L, 1, 0.2), sel: REPRINT, k: 1.5 },
      { a: s(L, 2, 1.0), z: e(L, 2, 0.4), sel: LINKAAD, k: 1.5 },
    ],
    cursorStart: { x: 620, y: 420 },
    cursor: [{ at: 0.5, sel: PSL, dx: 80, dy: 22 }, { at: s(L, 1, 0.2), sel: REPRINT, dx: 150 }, { at: s(L, 2, 0.8), sel: LINKAAD, dx: 150 }],
  }),
};
