// "PAN card correction" video: choreography on the real Protean pages (K1: PAN services page, K2: online PAN
// application page, KD: instructions for the change request form, KF: fee table) and on the recreated screens that
// only open after a real Submit (K3, K4, KP, K5, see recreate.js; rebuilt from the official form PAN CR-01).
// Nothing is submitted: the captcha is never solved and the Submit button is only highlighted. Sample data is
// fictional (PAN serial 0000 is never allotted, the Aadhaar number fails the Aadhaar checksum).
// Line indexes follow script_cr.json.
const RC = require('./recreate.js');
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off; // start of comma-chunk k of line i
const INDEX = 'https://tinpan.proteantech.in/services/pan/pan-index.html';
const HOME = 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html';
const INSTR = 'https://tinpan.proteantech.in/services/pan/instructionscorr.html';
const FEES = 'https://tinpan.proteantech.in/services/pan/correction.html';
const show = (name, extra) => async (p) => { await p.evaluate((n) => window.__rc.show(n), name); if (extra) await p.evaluate(extra); };
const prepFor = (name, extra) => async (p) => { await p.evaluate(RC); await show(name, extra)(p); };
const ev = (fn, arg) => (p) => p.evaluate(fn, arg);
const NEXT = '#b_next';
const SUBMIT = 'button:has-text("Submit"), input[value="Submit"]';
const GREEN = '#0B7A3E';
// new-tab look while the address is typed (plain grey shortcut tiles, no search box)
const NEWTAB = (p) => p.evaluate(() => {
  const c = document.getElementById('ov-cover'); if (!c) return;
  c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px"><div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#f1f3f4"></div><div style="width:60px;height:8px;border-radius:4px;background:#f1f3f4"></div></div>').join('')}</div></div>`;
});

// K1: PAN services page
const H3 = 'h3.secondary-title:has-text("Change/Correction in PAN Data")';
const P1 = 'p:has-text("wants to make change/correction in PAN data")';
const P2 = 'p:has-text("Appropriate check boxes in front of the relevant core details")';
const APPLY = 'ul.default li a:text-is("Apply") >> nth=3'; // the Apply link under "Change/Correction in PAN Data"
const LINKS = APPLY + ' >> xpath=ancestor::ul[1]';
const LK = (i) => `${LINKS} >> li >> nth=${i} >> a`; // 0 guidelines, 1 instructions, 2 documents, 3 do's and don'ts, 4 Apply

// K2: online PAN application page
const TYPE = '.select2-selection >> nth=0';
const CAT = '.select2-selection >> nth=1';
const OPT_CR = '.select2-results__option:has-text("Changes or Correction")';
const OPT = (t) => `.select2-results__option:text-is("${t}")`;
const OPT_IND = OPT('INDIVIDUAL');
const CAPTCHA = 'text=Validate reCAPTCHA';
const NAMES = ['#f_name_end', '#m_name_end', '#l_name_end'];
// scrolls only the open select2 list (never the page) until the named option is fully inside it
const listTo = (t) => (p) => p.evaluate((t) => { const ul = document.querySelector('.select2-results__options'); const o = ul && [...ul.querySelectorAll('.select2-results__option')].find((x) => x.textContent.trim() === t); if (!o) return;
  const u = ul.getBoundingClientRect(), r = o.getBoundingClientRect(); if (t === 'INDIVIDUAL') ul.scrollTop = 0; else if (r.bottom > u.bottom) ul.scrollTop += r.bottom - u.bottom + 2; else if (r.top < u.top) ul.scrollTop -= u.top - r.top + 2; }, t);

// KD: instructions page + documents list
const DOCS = 'https://tinpan.proteantech.in/services/pan/documents-req.html';
const D_PAN_H = 'h4:has-text("Proof of PAN")';
const D_PREQ = 'li:has-text("Proof of PAN is required for the PAN currently in use")';
const D_PAN = 'li:has-text("Proof of PAN can be one of the following only")';
const D_CHG_H = 'h4:has-text("Proof for Change Requested")';
const D_CHG_P = 'p:has-text("further documentary proof to support request for correction")';
const D_SPELL = 'li:has-text("marginal correction like spelling correction")';
const D_MARR = 'li:has-text("For married ladies") >> nth=1';
const D_OTH = 'li:has-text("For individual applicants other than married ladies") >> nth=1';
const D_DOB = 'li:has-text("Request for correction of date of birth")';
const D_NAME = 'li:has-text("Proof of Identity and address must be in the full expanded name")';
const T_HEAD = 'tr:has-text("Nature of Documents") >> nth=0';
const T_AAD = 'tr:has-text("AADHAAR Card issued by the Unique Identification Authority") >> nth=0';

// KF: fee tables on the guidelines page (first table: physical PAN card, second table: only e-PAN)
const F_HEAD = 'thead:has-text("inclusive of applicable taxes") >> nth=0';
const F_HEAD2 = 'thead:has-text("inclusive of applicable taxes") >> nth=1';
const F_PL = (i) => `tr:has-text("paperless modes") >> nth=${i}`;
const F_PH = (i) => `tr:has-text("using physical mode") >> nth=${i}`;
const F_ROW = (v) => `tr:has(td:text-is("${v}"))`;
const F_PAY = 'li:has-text("then the payment can be made only through credit card/debit card or Net banking")';
const F_INTRO = 'li:has-text("If Physical PAN Card is required")'; // the paragraph above the first fee table
const F_RP = 'tr:has-text("Request for Reprint of PAN card")'; // heading row of the reprint fee (Rs 50)

module.exports = {
  // PAN services page -> "Change/Correction in PAN Data" -> Apply (opens the online PAN application page; shown in K2)
  K1: (L) => ({
    url: INDEX, typeUrl: { a: s(L, 0, 0.5), z: s(L, 0, 3.3) }, cursorFrom: s(L, 0, 3.7), hover: false, prep: NEWTAB,
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 1.2), sel: H3, frac: 0.36 },
      { a: s(L, 4, -0.3), z: s(L, 4, 0.5), sel: LINKS, frac: 0.42 },
    ],
    hl: [
      { a: s(L, 1, 1.3), z: e(L, 1, 0.3), sel: H3 },
      { a: s(L, 2, 0.3), z: e(L, 2, 0.3), sel: P1, color: GREEN },
      { a: s(L, 3, 0.3), z: e(L, 3, 0.3), sel: P2, color: GREEN },
      { a: s(L, 4, 0.6), z: e(L, 4, 0.3), sel: [LK(0), LK(1), LK(2)], pad: 4 },
      { a: s(L, 5, 0.7), z: e(L, 5, 0.5), sel: APPLY, pad: 5 },
    ],
    zoom: [
      { a: s(L, 1, 1.3), z: e(L, 3, 0.2), sel: P1, k: 1.4, fit: [H3, P1, P2] },
      { a: s(L, 4, 0.6), z: e(L, 5, 0.55), sel: LK(2), k: 1.5, fit: [LK(0), LK(2), APPLY] },
    ],
    actions: [{ at: e(L, 5, 0.15), click: APPLY, fake: true }],
    cursorStart: { x: 640, y: 380 },
    cursor: [
      { at: s(L, 0, 3.8), x: 600, y: 330 },
      { at: s(L, 1, 1.2), sel: H3, dx: 300, dy: 30 },
      { at: s(L, 2, 0.2), sel: P1, dx: 330, dy: 44 },
      { at: s(L, 3, 0.2), sel: P2, dx: 330, dy: 36 },
      { at: s(L, 4, 0.5), sel: LK(0), dx: 150, dy: 6 },
      { at: s(L, 4, 2.0), sel: LK(1), dx: 150, dy: 6 },
      { at: s(L, 4, 3.4), sel: LK(2), dx: 190, dy: 6 },
      { at: s(L, 5, 0.6), sel: APPLY },
    ],
  }),

  // The real online PAN application page with the change / correction type. Submit is NOT clicked.
  K2: (L) => {
    const tOpen = s(L, 1, 1.2), tPick = e(L, 2, -0.5);
    const tCat = s(L, 3, 0.4), tInd = Math.max(e(L, 3, -0.3), s(L, 3, 1.6));
    const tC2 = s(L, 4, 0.5), tFirm = s(L, 4, 1.9), tBack = e(L, 4, -0.95), tInd2 = e(L, 4, -0.35);
    const tF = s(L, 6, 0.9), tM = Math.max(s(L, 6, 2.2), tF + 1.0), tLn = Math.max(c(L, 6, 1, 0.6), tM + 1.1), tReq = Math.max(c(L, 6, 2, 0.1), tLn + 1.3);
    const tDob = s(L, 8, 0.6), tEm = s(L, 9, 0.5), tMob = s(L, 9, 2.2);
    const tPanH = Math.max(c(L, 10, 1, 0.2), s(L, 10, 2.0)), tPan = tPanH + 0.5;
    const tCap = s(L, 12, 2.0), tSub = Math.max(c(L, 12, 1, 0.0), tCap + 1.2);
    return {
      url: HOME, hover: false,
      scrolls: [
        { a: s(L, 1, -0.35), z: s(L, 1, 0.35), y: 235 },
        { a: s(L, 5, -0.3), z: s(L, 5, 0.4), sel: '#f_name_end', frac: 0.42 },
        { a: s(L, 10, -0.3), z: s(L, 10, 0.4), sel: '#rvPanNum', frac: 0.5 },
        { a: s(L, 12, -0.3), z: s(L, 12, 0.5), sel: '#consent', frac: 0.2 },
      ],
      actions: [
        { at: tOpen, click: TYPE, wait: 450 },
        { at: tPick, click: OPT_CR, dx: 150, wait: 600 },
        { at: tCat, click: CAT, wait: 450 },
        { at: tInd, click: OPT_IND, dx: 60, wait: 500 },
        { at: tC2, click: CAT, wait: 450 },                     // the list is opened once more to show the other categories
        { at: tFirm, run: listTo('FIRM') },
        { at: tBack, run: listTo('INDIVIDUAL') },
        { at: tInd2, click: OPT_IND, dx: 60, wait: 500 },
        { at: s(L, 10, 1.3), click: '#citizenCr1' },
        { at: tPan + 1.9, run: (p) => p.keyboard.press('Tab') },
        { at: s(L, 12, 1.0), click: '#consent' },
      ],
      type: [
        { at: tF, sel: '#f_name_end', text: 'AMIT', gap: 0.1 },
        { at: tM, sel: '#m_name_end', text: 'KUMAR', gap: 0.09 },
        { at: tLn, sel: '#l_name_end', text: 'VERMA', gap: 0.09 },
        { at: tDob, sel: '#date_of_birth_reg', text: '12/04/1996', gap: 0.08, esc: true },
        { at: tEm, sel: '#email_id2', text: 'amit.verma1996@gmail.com', gap: 0.04, blur: true },
        { at: tMob, sel: '#rvContactNo', text: '9876543210', gap: 0.06, blur: true },
        { at: tPan, sel: '#rvPanNum', text: 'ABCPV0000F', gap: 0.13 },
      ],
      hl: [
        { a: 0.5, z: e(L, 0, 0.2), sel: '.page-title h1 span' },
        { a: s(L, 1, 0.4), z: tOpen + 0.1, sel: TYPE },
        { a: tOpen + 0.8, z: tPick + 0.05, sel: OPT_CR, pad: 2 },
        { a: tPick + 0.7, z: s(L, 3, 0.0), sel: TYPE, color: GREEN },
        { a: s(L, 3, 0.1), z: tCat + 0.1, sel: CAT },
        { a: tInd + 0.6, z: e(L, 3, 0.3), sel: CAT, color: GREEN },
        { a: tC2 + 0.7, z: tFirm - 0.15, sel: OPT('COMPANY'), pad: 2 },
        { a: tFirm + 0.25, z: tBack - 0.05, sel: OPT('FIRM'), pad: 2 },
        { a: tInd2 + 0.6, z: e(L, 4, 0.35), sel: CAT, color: GREEN },
        { a: s(L, 5, 0.4), z: e(L, 5, 0.3), sel: [...NAMES, '#date_of_birth_reg', '#email_id2', '#rvContactNo'] },
        { a: tF - 0.3, z: tM - 0.2, sel: '#f_name_end' },
        { a: tM - 0.2, z: tLn - 0.2, sel: '#m_name_end' },
        { a: tLn - 0.2, z: tReq, sel: '#l_name_end' },
        { a: tReq, z: e(L, 6, 0.3), sel: '#l_name_end', color: '#C62828' },
        { a: s(L, 7, 0.3), z: e(L, 7, 0.3), sel: NAMES, color: '#C62828' },
        { a: s(L, 8, 0.3), z: e(L, 8, 0.3), sel: [...NAMES, '#date_of_birth_reg'], color: GREEN },
        { a: s(L, 9, 0.3), z: e(L, 9, 0.3), sel: ['#email_id2', '#rvContactNo'] },
        { a: s(L, 10, 0.5), z: tPanH, sel: 'label:has(#citizenCr1)', pad: 6 },
        { a: tPanH, z: e(L, 10, 0.3), sel: '#rvPanNum' },
        { a: s(L, 11, 0.3), z: e(L, 11, 0.3), sel: '#rvPanNum', color: '#C62828' },
        { a: s(L, 12, 0.4), z: tCap, sel: '#consent', pad: 7 },
        { a: tCap, z: tSub, sel: CAPTCHA },
        { a: tSub, z: e(L, 12, 0.55), sel: SUBMIT },
      ],
      zoom: [
        { a: 0.5, z: e(L, 0, 0.1), sel: '.page-title h1 span', k: 1.3 },
        { a: s(L, 1, 0.4), z: e(L, 4, 0.35), x: 380, y: 318, k: 1.24, fit: false },
        // no zoom while the name / date / email / mobile boxes are filled: the row is as wide as the page
        { a: s(L, 10, 0.5), z: e(L, 11, 0.3), sel: '#rvPanNum', k: 1.4, fit: ['label:has(#citizenCr1)', '#rvPanNum'] },
        { a: tCap - 0.2, z: e(L, 12, 0.55), sel: SUBMIT, k: 1.4, fit: [CAPTCHA, SUBMIT, 'button:has-text("Reset"), input[value="Reset"]'] },
      ],
      cursorStart: { x: 600, y: 400 },
      cursor: [
        { at: 0.4, sel: '.page-title h1 span', dy: 26 },
        { at: s(L, 1, 0.3), sel: TYPE },
        { at: tOpen + 0.6, sel: OPT_CR, dx: 150 },
        { at: s(L, 3, 0.0), sel: CAT },
        { at: tCat + 0.5, sel: OPT_IND, dx: 60 },
        { at: s(L, 4, 0.1), sel: CAT },
        { at: tC2 + 0.6, sel: OPT('COMPANY'), dx: 60 },
        { at: tFirm + 0.3, sel: OPT('FIRM'), dx: 60 },
        { at: tBack + 0.25, sel: OPT_IND, dx: 60 },
        { at: s(L, 5, 0.3), sel: '#m_name_end', dx: 150, dy: 30 },
        { at: tF - 0.4, sel: '#f_name_end' }, { at: tM - 0.4, sel: '#m_name_end' }, { at: tLn - 0.4, sel: '#l_name_end' },
        { at: s(L, 7, 0.3), sel: '#m_name_end', dx: 120, dy: 30 },
        { at: tDob - 0.4, sel: '#date_of_birth_reg' },
        { at: tEm - 0.4, sel: '#email_id2' }, { at: tMob - 0.4, sel: '#rvContactNo' },
        { at: s(L, 10, 0.4), sel: '#citizenCr1' },
        { at: tPan - 0.3, sel: '#rvPanNum' },
        { at: s(L, 11, 0.3), sel: '#rvPanNum', dx: 150, dy: 30 },
        { at: s(L, 12, 0.4), sel: '#consent' },
        { at: tCap, sel: CAPTCHA, dx: 60 },
        { at: tSub, sel: SUBMIT, dy: 4 },
      ],
    };
  },

  // RECREATED: token number -> the four ways to submit the documents -> physical card or only e-PAN
  K3: (L) => {
    const tM2 = Math.max(c(L, 8, 1, -0.6), s(L, 8, 2.6));
    const tC1 = Math.max(e(L, 10, -0.5), s(L, 10, 2.2));
    const tEp = Math.max(c(L, 11, 1, 0.0), s(L, 11, 2.3));
    const M = (i) => `label:has(#m${i})`;
    return {
      url: HOME, prep: prepFor('token'), hover: false,
      scrolls: [{ a: s(L, 10, -0.3), z: s(L, 10, 0.4), sel: '#cr_card', frac: 0.5 }],
      actions: [
        { at: e(L, 2, 0.05), click: '#tok_continue', fake: true },
        { at: s(L, 3, -0.15), run: show('cr_mode') },
        { at: tM2, click: '#m2' },
        { at: tC1, click: '#c1' },
      ],
      hl: [
        { a: s(L, 0, 1.0), z: e(L, 1, 0.3), sel: 'b:has-text("0047 8821 93")', color: GREEN, pad: 6 },
        { a: s(L, 2, 1.3), z: e(L, 2, 0.1), sel: '#tok_continue' },
        { a: s(L, 3, 0.5), z: e(L, 3, 0.3), sel: '#cr_modes' },
        { a: s(L, 4, 0.3), z: e(L, 4, 0.3), sel: M(1), pad: 6 },
        { a: s(L, 5, 0.3), z: e(L, 5, 0.3), sel: M(2), pad: 6 },
        { a: s(L, 6, 0.3), z: e(L, 6, 0.3), sel: M(3), pad: 6 },
        { a: s(L, 7, 0.3), z: e(L, 7, 0.3), sel: M(4), pad: 6 },
        { a: s(L, 8, 0.4), z: e(L, 9, 0.3), sel: M(2), color: GREEN, pad: 6 },
        { a: s(L, 10, 0.6), z: e(L, 10, 0.3), sel: '#cr_card' },
        { a: s(L, 11, 0.3), z: tEp, sel: 'label:has(#c1)', color: GREEN, pad: 6 },
        { a: tEp + 0.1, z: e(L, 11, 0.5), sel: 'label:has(#c2)', pad: 6 },
      ],
      zoom: [
        { a: s(L, 0, 0.8), z: e(L, 2, 0.0), sel: '#tok_continue', k: 1.3, fit: ['div:has(> b:has-text("0047 8821 93"))', '#tok_continue'] },
        { a: s(L, 3, 0.4), z: e(L, 9, 0.2), sel: '#cr_modes', k: 1.3, fit: [M(1), M(2), M(3), M(4)] },
        { a: s(L, 10, 0.5), z: e(L, 11, 0.5), sel: '#cr_card', k: 1.3, fit: ['label:has(#c1)', 'label:has(#c2)'] },
      ],
      cursorStart: { x: 640, y: 430 },
      cursor: [
        { at: 0.5, sel: 'b:has-text("0047 8821 93")', dy: 24 },
        { at: s(L, 2, 0.6), sel: '#tok_continue' },
        { at: s(L, 3, 0.2), sel: '#m1', dx: 200, dy: 4 },
        { at: s(L, 4, 0.2), sel: '#m1', dx: 30, dy: 16 },
        { at: s(L, 5, 0.2), sel: '#m2', dx: 30, dy: 16 },
        { at: s(L, 6, 0.2), sel: '#m3', dx: 30, dy: 16 },
        { at: s(L, 7, 0.2), sel: '#m4', dx: 30, dy: 16 },
        { at: s(L, 8, 0.3), sel: '#m2' },
        { at: s(L, 9, 0.4), sel: M(2), dx: 330, dy: 16 },
        { at: s(L, 10, 0.5), sel: '#c1', dx: 120 },
        { at: tC1 - 0.5, sel: '#c1' },
        { at: tEp, sel: '#c2', dx: 30, dy: 16 },
      ],
    };
  },

  // RECREATED: the change request form (PAN CR-01): tick box on the left of the detail that has to be changed
  K4: (L) => {
    const tName = Math.max(c(L, 2, 1, 0.5), s(L, 2, 2.0)), tDob = Math.max(c(L, 3, 1, 0.3), s(L, 3, 1.7));
    const tStar = Math.max(c(L, 6, 2, 0.1), s(L, 6, 3.4));
    const tAn = Math.max(e(L, 7, -1.7), s(L, 7, 1.9));
    const tPp = Math.max(e(L, 9, -1.9), s(L, 9, 2.9));
    const TK = ['#tk_name_b', '#tk_aname_b', '#tk_gen_b', '#tk_dob_b'];
    const FA = ['#f_l', '#f_f', '#f_m'];
    return {
      url: HOME, prep: prepFor('cr_form'), hover: false,
      scrolls: [
        { a: s(L, 0, 1.6), z: s(L, 0, 2.4), sel: '#tk_head', frac: 0.2 },
        { a: s(L, 7, -0.3), z: s(L, 7, 0.4), sel: '#c_aad', frac: 0.28 },
        { a: s(L, 9, -0.3), z: s(L, 9, 0.4), sel: '#tk_fa_row', frac: 0.2 },
        { a: s(L, 12, 0.0), z: s(L, 12, 0.1), sel: '#tk_addr_row', frac: 0.3 },
        { a: s(L, 16, -0.3), z: s(L, 16, 0.4), sel: '#tk_con_row', frac: 0.5 },
      ],
      actions: [
        { at: tName, click: '#tk_name' },
        { at: tDob, click: '#tk_dob' },
        { at: s(L, 5, 0.8), click: '#g1' },
        { at: s(L, 7, 0.5), blur: '#c_aad' },
        { at: tPp, click: '#pp1' },
        { at: e(L, 11, 0.1), click: NEXT, fake: true },
        { at: s(L, 12, -0.12), run: show('cr_addr') },
        { at: s(L, 12, 2.6), run: ev(() => { document.getElementById('st').selectedIndex = 1; }) },
      ],
      type: [
        { at: s(L, 7, 0.6), sel: '#c_aad', text: '234523452345', gap: 0.07 },
        { at: tAn, sel: '#c_aname', text: 'AMIT KUMAR VERMA', gap: 0.06 },
        { at: s(L, 9, 0.6), sel: '#f_l', text: 'VERMA', gap: 0.08 },
        { at: s(L, 9, 1.3), sel: '#f_f', text: 'RAJESH', gap: 0.07 },
        { at: s(L, 9, 2.0), sel: '#f_m', text: 'KUMAR', gap: 0.07 },
        { at: s(L, 12, 0.5), sel: '#a1', text: '24, SHANTI NIWAS', gap: 0.04 },
        { at: s(L, 12, 1.4), sel: '#a4', text: 'RAJENDRA NAGAR', gap: 0.04 },
        { at: s(L, 12, 2.2), sel: '#a5', text: 'PATNA', gap: 0.05 },
        { at: s(L, 14, 0.4), sel: '#a2', text: 'ROAD NO. 6, NEAR CITY PARK', gap: 0.035 },
        { at: s(L, 14, 1.7), sel: '#pin', text: '800016', gap: 0.06 },
      ],
      hl: [
        { a: s(L, 0, 2.6), z: e(L, 1, 0.3), sel: TK },
        { a: s(L, 2, 0.4), z: tName + 0.2, sel: '#tk_name_b' },
        { a: tName + 0.2, z: e(L, 2, 0.3), sel: ['#p_l', '#p_f', '#p_m'], color: GREEN },
        { a: s(L, 3, 0.3), z: tDob + 0.2, sel: '#tk_dob_b' },
        { a: tDob + 0.2, z: e(L, 4, 0.3), sel: '#p_dob', color: GREEN },
        { a: s(L, 5, 0.2), z: e(L, 5, 0.4), sel: ['label:has(#g1)', 'label:has(#g3)'], pad: 6 },
        { a: s(L, 6, 0.3), z: tStar, sel: ['#tk_aname_b', '#tk_gen_b'] },
        { a: tStar, z: e(L, 6, 0.3), sel: ['label:has-text("Last Name / Surname") >> nth=0', 'label:has-text("Name as per Aadhaar")', 'label:has-text("Gender")', 'label:has-text("Date of Birth")'], color: '#C62828', pad: 3 },
        { a: s(L, 7, 0.5), z: tAn, sel: '#c_aad' },
        { a: tAn, z: e(L, 8, 0.3), sel: '#c_aname' },
        { a: s(L, 9, 0.5), z: tPp - 0.5, sel: FA },
        { a: tPp - 0.4, z: e(L, 9, 0.3), sel: '#cr_print', color: GREEN },
        { a: s(L, 10, 0.4), z: e(L, 10, 0.3), sel: FA, color: GREEN },
        { a: s(L, 11, 0.4), z: e(L, 11, 0.0), sel: '#tk_fa_b' },
        { a: s(L, 12, 0.4), z: e(L, 12, 0.3), sel: '#cr_addr_in', color: GREEN },
        { a: s(L, 13, 0.4), z: e(L, 13, 0.3), sel: ['label:has(#ac1)', 'label:has(#ac2)'], pad: 6 },
        { a: s(L, 14, 0.3), z: e(L, 14, 0.3), sel: ['#a2', '#pin'] },
        { a: s(L, 15, 0.5), z: e(L, 15, 0.3), sel: '#tk_addr_b' },
        { a: s(L, 16, 0.5), z: e(L, 16, 0.5), sel: ['#mob', '#em'], color: GREEN },
      ],
      zoom: [
        { a: s(L, 0, 2.6), z: e(L, 6, 0.25), sel: '#tk_gen_b', k: 1.22, fit: ['#tk_name_b', '#tk_dob_b', '#p_m'] },
        { a: s(L, 7, 0.5), z: e(L, 8, 0.25), sel: '#c_aname', k: 1.25, fit: ['#c_pan', '#c_aad', '#c_aname'] },
        { a: s(L, 9, 0.5), z: e(L, 11, 0.05), sel: '#f_f', k: 1.2, fit: ['#tk_fa_b', '#f_m', '#cr_print'] },
        { a: s(L, 12, 0.4), z: e(L, 15, 0.3), sel: '#cr_addr_in', k: 1.15, fit: ['#tk_addr_b', '#cr_addr_in'] },
        { a: s(L, 16, 0.5), z: e(L, 16, 0.5), sel: '#mob', k: 1.2, fit: ['#tk_con_b', '#em'] },
      ],
      cursorStart: { x: 640, y: 420 },
      cursor: [
        { at: 0.5, sel: '#c_pan', dx: 200, dy: 30 },
        { at: s(L, 0, 2.6), sel: '#tk_name_b', dx: 60, dy: 20 },
        { at: s(L, 1, 0.3), sel: '#tk_name_b', dx: 50, dy: 14 },
        { at: s(L, 1, 1.6), sel: '#tk_gen_b', dx: 50, dy: 14 },
        { at: s(L, 1, 2.8), sel: '#tk_dob_b', dx: 50, dy: 14 },
        { at: s(L, 2, 0.3), sel: '#tk_name' },
        { at: tName + 0.5, sel: '#p_f', dx: 80, dy: 26 },
        { at: s(L, 3, 0.2), sel: '#tk_dob' },
        { at: tDob + 0.5, sel: '#p_dob', dx: 150, dy: 26 },
        { at: s(L, 5, 0.2), sel: '#g1' },
        { at: s(L, 6, 0.3), sel: '#tk_gen_b', dx: 50, dy: 14 },
        { at: tStar, sel: 'label:has-text("Gender")', dx: 70, dy: 14 },
        { at: s(L, 7, 0.4), sel: '#c_aad' }, { at: tAn - 0.3, sel: '#c_aname' },
        { at: s(L, 8, 0.4), sel: '#c_aname', dx: 260, dy: 28 },
        { at: s(L, 9, 0.4), sel: '#f_l' },
        { at: tPp - 0.5, sel: '#pp1' },
        { at: s(L, 10, 0.4), sel: '#f_f', dx: 80, dy: 28 },
        { at: s(L, 11, 0.4), sel: '#tk_fa_b', dx: 50, dy: 14 },
        { at: e(L, 11, -0.3), sel: NEXT },
        { at: s(L, 12, 0.3), sel: '#a1' },
        { at: s(L, 13, 0.4), sel: '#ac1', dx: 40, dy: 16 },
        { at: s(L, 13, 2.6), sel: '#ac2', dx: 40, dy: 16 },
        { at: s(L, 14, 0.2), sel: '#a2' }, { at: s(L, 14, 1.4), sel: '#pin' },
        { at: s(L, 15, 0.4), sel: '#tk_addr_b', dx: 50, dy: 14 },
        { at: s(L, 16, 0.4), sel: '#mob', dx: 60, dy: 28 },
      ],
    };
  },

  // The real instructions page of the change request form (proof of PAN, proof for the change) and, for one line,
  // the real documents list (Aadhaar row: identity Yes, address Yes, date of birth No)
  KD: (L) => {
    const tDocs = s(L, 8, -0.35), tBack = s(L, 9, -0.35), tNo = Math.max(c(L, 8, 1, 0.0), s(L, 8, 3.6));
    const CELL = (i) => `${T_AAD} >> td >> nth=${i}`;
    return {
      url: INSTR, hover: false,
      scrolls: [
        { a: 0.3, z: s(L, 0, 1.3), sel: D_PAN_H, frac: 0.3 },
        { a: s(L, 3, -0.3), z: s(L, 3, 0.5), sel: D_CHG_H, frac: 0.38 },
        { a: s(L, 4, -0.3), z: s(L, 4, 0.4), sel: D_SPELL, frac: 0.42 },
        { a: s(L, 5, -0.3), z: s(L, 5, 0.4), sel: D_MARR, frac: 0.45 },
        { a: s(L, 6, -0.3), z: s(L, 6, 0.4), sel: D_OTH, frac: 0.5 },
        { a: s(L, 7, -0.3), z: s(L, 7, 0.4), sel: D_DOB, frac: 0.5 },
        { a: tDocs + 0.05, z: tDocs + 0.7, sel: T_HEAD, frac: 0.14 },
        { a: tBack + 0.05, z: tBack + 0.7, sel: D_NAME, frac: 0.45 },
      ],
      actions: [{ at: tDocs, goto: DOCS }, { at: tBack, goto: INSTR }],
      hl: [
        { a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: D_PREQ },
        { a: s(L, 2, 0.3), z: e(L, 2, 0.3), sel: D_PAN, color: GREEN },
        { a: s(L, 3, 0.6), z: e(L, 3, 0.3), sel: [D_CHG_H, D_CHG_P] },
        { a: s(L, 4, 0.5), z: e(L, 4, 0.3), sel: D_SPELL, color: GREEN },
        { a: s(L, 5, 0.5), z: e(L, 5, 0.3), sel: D_MARR, color: GREEN },
        { a: s(L, 6, 0.5), z: e(L, 6, 0.3), sel: D_OTH, color: GREEN },
        { a: s(L, 7, 0.5), z: e(L, 7, 0.3), sel: D_DOB, color: GREEN },
        { a: s(L, 8, 0.6), z: tNo, sel: [CELL(2), CELL(3)], color: GREEN, pad: 2 },
        { a: tNo + 0.1, z: e(L, 8, 0.3), sel: CELL(4), color: '#C62828', pad: 2 },
        { a: s(L, 9, 0.6), z: e(L, 9, 0.4), sel: D_NAME, color: GREEN },
      ],
      zoom: [
        { a: s(L, 0, 1.3), z: e(L, 2, 0.2), sel: D_PAN, k: 1.5, fit: [D_PAN_H, D_PAN] },
        { a: s(L, 3, 0.6), z: e(L, 3, 0.2), sel: D_CHG_P, k: 1.5, fit: [D_CHG_H, D_CHG_P] },
        { a: s(L, 4, 0.5), z: e(L, 4, 0.2), sel: D_SPELL, k: 1.5, fit: [D_SPELL] },
        { a: s(L, 5, 0.5), z: e(L, 5, 0.2), sel: D_MARR, k: 1.5, fit: [D_MARR] },
        { a: s(L, 6, 0.5), z: e(L, 6, 0.2), sel: D_OTH, k: 1.5, fit: [D_OTH] },
        { a: s(L, 7, 0.5), z: e(L, 7, 0.2), sel: D_DOB, k: 1.5, fit: [D_DOB] },
        { a: s(L, 8, 0.5), z: e(L, 8, 0.2), sel: T_AAD, k: 1.3, fit: [T_HEAD, T_AAD] },
        { a: s(L, 9, 0.6), z: e(L, 9, 0.4), sel: D_NAME, k: 1.5, fit: [D_NAME] },
      ],
      cursorStart: { x: 640, y: 400 },
      cursor: [
        { at: s(L, 1, 0.2), sel: D_PREQ, dx: 200, dy: 20 },
        { at: s(L, 2, 0.2), sel: D_PAN, dx: 200, dy: 60 },
        { at: s(L, 3, 0.5), sel: D_CHG_H, dx: 220, dy: 20 },
        { at: s(L, 4, 0.4), sel: D_SPELL, dx: 240, dy: 30 },
        { at: s(L, 5, 0.4), sel: D_MARR, dx: 240, dy: 36 },
        { at: s(L, 6, 0.4), sel: D_OTH, dx: 240, dy: 30 },
        { at: s(L, 7, 0.4), sel: D_DOB, dx: 240, dy: 30 },
        { at: s(L, 8, 0.5), sel: CELL(1), dx: 60, dy: 30 },
        { at: tNo, sel: CELL(4) },
        { at: s(L, 9, 0.5), sel: D_NAME, dx: 240, dy: 30 },
      ],
    };
  },

  // The real fee tables on the guidelines page
  KF: (L) => ({
    url: FEES, hover: false,
    scrolls: [
      { a: 0.3, z: s(L, 0, 1.2), sel: F_INTRO, frac: 0.22 },
      { a: s(L, 2, -0.3), z: s(L, 2, 0.6), sel: F_PL(0), frac: 0.3 },
      { a: s(L, 3, -0.3), z: s(L, 3, 0.7), sel: F_PL(1), frac: 0.3 },
      { a: s(L, 4, -0.3), z: s(L, 4, 0.7), sel: F_RP, frac: 0.3 },
      { a: s(L, 5, -0.3), z: s(L, 5, 0.6), sel: F_HEAD, frac: 0.3 },
      { a: s(L, 6, -0.3), z: s(L, 6, 0.7), sel: F_PAY, frac: 0.42 },
    ],
    hl: [
      { a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: F_INTRO, pad: 4 },
      { a: s(L, 2, 0.7), z: e(L, 2, 0.3), sel: F_ROW('101'), color: GREEN },
      { a: s(L, 3, 0.8), z: e(L, 3, 0.3), sel: F_ROW('66'), color: GREEN },
      { a: s(L, 4, 0.8), z: e(L, 4, 0.3), sel: F_RP },
      { a: s(L, 4, 0.8), z: e(L, 4, 0.3), sel: F_ROW('50') },
      { a: s(L, 5, 0.7), z: e(L, 5, 0.3), sel: F_HEAD + ' >> th >> nth=3' },
      { a: s(L, 6, 0.8), z: e(L, 6, 0.4), sel: F_PAY, color: GREEN },
    ],
    zoom: [
      { a: s(L, 2, 0.7), z: e(L, 2, 0.2), sel: F_ROW('101'), k: 1.45, fit: [F_PL(0), F_ROW('101')] },
      { a: s(L, 3, 0.8), z: e(L, 3, 0.2), sel: F_ROW('66'), k: 1.45, fit: [F_PL(1), F_ROW('66')] },
      { a: s(L, 4, 0.8), z: e(L, 4, 0.2), sel: F_ROW('50'), k: 1.45, fit: [F_RP, F_ROW('50')] },
      { a: s(L, 5, 0.7), z: e(L, 5, 0.2), sel: F_HEAD, k: 1.45, fit: [F_HEAD] },
      { a: s(L, 6, 0.8), z: e(L, 6, 0.4), sel: F_PAY, k: 1.5, fit: [F_PAY] },
    ],
    cursorStart: { x: 640, y: 420 },
    cursor: [
      { at: s(L, 0, 1.2), sel: F_INTRO, dx: 200, dy: 60 },
      { at: s(L, 2, 0.6), sel: F_ROW('101') + ' >> td >> nth=3' },
      { at: s(L, 3, 0.7), sel: F_ROW('66') + ' >> td >> nth=3' },
      { at: s(L, 4, 0.7), sel: F_ROW('50') + ' >> td >> nth=3' },
      { at: s(L, 5, 0.6), sel: F_HEAD + ' >> th >> nth=3', dy: 30 },
      { at: s(L, 6, 0.7), sel: F_PAY, dx: 240, dy: 50 },
    ],
  }),

  // RECREATED: the documents page - the three proofs are explained while they are chosen, then proof of change,
  // proof of PAN and the three upload rows (what the files must look like is the card KG that follows)
  KP: (L) => {
    const O = (id, i) => `#${id}_o${i}`;
    const open = (at, id) => ({ at, click: '#' + id, fake: true, run: ev((x) => window.__rc.open(x), id) });
    const hov = (at, id, i) => ({ at, run: ev(([x, k]) => window.__rc.hover(x, k), [id, i]) });
    const pick = (at, id, i) => ({ at, click: O(id, i), fake: true, run: ev(([x, k]) => window.__rc.pick(x, k), [id, i]) });
    const cur = (at, id, i) => ({ at: at - 0.3, sel: O(id, i), dx: 150 });
    // [time, option] pairs: the option is lit while its name is spoken
    const idn = [[c(L, 1, 1, 0.15), 1], [c(L, 1, 2), 2], [c(L, 1, 3), 3], [c(L, 1, 4, 0.1), 4]];
    const adr = [[c(L, 2, 1, 0.3), 1], [c(L, 2, 2), 2], [c(L, 2, 3), 3], [c(L, 2, 4, 0.1), 4], [s(L, 3, 0.5), 7], [s(L, 3, 1.8), 11]];
    const dob = [[c(L, 5, 1, 0.15), 5], [c(L, 5, 2), 4], [c(L, 5, 3), 1], [c(L, 5, 4, 0.1), 2]];
    const ok = (arr, from) => arr.filter(([t]) => t > from); // a missing chunk mark falls back to the line start: skip it
    const I = ok(idn, s(L, 1, 0.6)), A = ok(adr, s(L, 2, 0.6)), D = ok(dob, s(L, 5, 0.6));
    return {
      url: HOME, prep: prepFor('cr_docs'), hover: false,
      scrolls: [
        { a: 0.15, z: 0.25, sel: '#cr_proofs', frac: 0.3 },
        { a: s(L, 9, -0.2), z: s(L, 9, 0.5), sel: '#cr_up', frac: 0.3 },
      ],
      actions: [
        open(s(L, 1, 0.5), 'poi'), ...I.map(([t, i]) => hov(t, 'poi', i)), hov(e(L, 1, -0.2), 'poi', 1), pick(e(L, 1, 0.15), 'poi', 1),
        open(s(L, 2, 0.5), 'poa'), ...A.map(([t, i]) => hov(t, 'poa', i)), hov(s(L, 4, 0.3), 'poa', 1), pick(s(L, 4, 1.0), 'poa', 1),
        open(s(L, 5, 0.5), 'pdob'), ...D.map(([t, i]) => hov(t, 'pdob', i)), hov(e(L, 6, -0.6), 'pdob', 4), pick(e(L, 6, 0.1), 'pdob', 4),
        open(s(L, 7, 0.5), 'pchg'), hov(Math.max(c(L, 7, 1, 0.1), s(L, 7, 1.2)), 'pchg', 1), pick(e(L, 7, 0.1), 'pchg', 1),
        open(s(L, 8, 0.4), 'ppan'), hov(Math.max(c(L, 8, 1, 0.1), s(L, 8, 1.0)), 'ppan', 1), pick(e(L, 8, 0.1), 'ppan', 1),
      ],
      hl: [
        { a: s(L, 0, 1.6), z: e(L, 0, 0.2), sel: '#poi_g' }, { a: s(L, 0, 1.6), z: e(L, 0, 0.2), sel: '#poa_g' }, { a: s(L, 0, 1.6), z: e(L, 0, 0.2), sel: '#pdob_g' },
        { a: c(L, 3, 1, 0.1), z: e(L, 3, 0.2), sel: O('poa', 7), pad: 1 }, { a: c(L, 3, 1, 0.1), z: e(L, 3, 0.2), sel: O('poa', 11), pad: 1 },
        { a: s(L, 4, 1.3), z: e(L, 4, 0.3), sel: '#poi_g', color: GREEN }, { a: s(L, 4, 1.3), z: e(L, 4, 0.3), sel: '#poa_g', color: GREEN },
        { a: s(L, 6, 0.4), z: e(L, 6, -0.7), sel: '#rc-list', pad: 2 },
        { a: e(L, 7, 0.3), z: s(L, 8, 0.3), sel: '#pchg_g', color: GREEN },
        { a: e(L, 8, 0.3), z: s(L, 9, 0.2), sel: '#ppan_g', color: GREEN },
        { a: c(L, 9, 1, 0.0), z: e(L, 9, 0.5), sel: '#upP_row', pad: 3 },
        { a: c(L, 9, 2, 0.0), z: e(L, 9, 0.5), sel: '#upS_row', pad: 3 },
        { a: c(L, 9, 3, 0.0), z: e(L, 9, 0.5), sel: '#upD_row', pad: 3 },
      ],
      zoom: [
        { a: s(L, 9, 0.7), z: e(L, 9, 0.4), sel: '#cr_up', k: 1.25, fit: ['#cr_up'] },
      ],
      cursorStart: { x: 640, y: 430 },
      cursor: [
        { at: s(L, 0, 1.4), sel: '#poi', dy: 30 },
        { at: s(L, 1, 0.1), sel: '#poi' }, ...I.map(([t, i]) => cur(t, 'poi', i)), cur(e(L, 1, -0.2), 'poi', 1),
        { at: s(L, 2, 0.1), sel: '#poa' }, ...A.map(([t, i]) => cur(t, 'poa', i)), cur(s(L, 4, 0.3), 'poa', 1),
        { at: s(L, 5, 0.1), sel: '#pdob' }, ...D.map(([t, i]) => cur(t, 'pdob', i)), cur(e(L, 6, -0.6), 'pdob', 4),
        { at: s(L, 7, 0.1), sel: '#pchg' }, cur(Math.max(c(L, 7, 1, 0.1), s(L, 7, 1.2)), 'pchg', 1),
        { at: s(L, 8, 0.0), sel: '#ppan' }, cur(Math.max(c(L, 8, 1, 0.1), s(L, 8, 1.0)), 'ppan', 1),
        { at: s(L, 9, 0.6), sel: '#upP', dx: 60, dy: 10 }, { at: c(L, 9, 2, -0.2), sel: '#upS', dx: 60, dy: 10 }, { at: c(L, 9, 3, -0.2), sel: '#upD', dx: 60, dy: 10 },
      ],
    };
  },

  // RECREATED: upload -> check and pay -> e-Sign with Aadhaar OTP -> acknowledgement number
  K5: (L) => {
    const tUp = Math.max(c(L, 0, 1, 0.2), s(L, 0, 1.6));
    const tSub = s(L, 1, 1.0), tEd = Math.max(c(L, 1, 1, 0.2), s(L, 1, 4.6));
    const tPay = Math.max(c(L, 2, 1, -0.4), s(L, 2, 2.4));
    const tOtp = Math.max(c(L, 3, 1, 0.2), s(L, 3, 3.2));
    const tDl = Math.max(c(L, 6, 1, 0.0), s(L, 6, 3.4));
    const filled = () => { const r = window.__rc; r.pick('poi', 1); r.pick('poa', 1); r.pick('pdob', 4); r.pick('pchg', 1); r.pick('ppan', 1); };
    return {
      url: HOME, prep: prepFor('cr_docs', filled), hover: false,
      scrolls: [
        { a: 0.15, z: 0.25, sel: '#cr_proofs', frac: 0.3 },
        { a: tSub - 1.1, z: tSub - 0.6, sel: '#cr_up', frac: 0.2 },
        { a: tSub + 0.55, z: tSub + 0.65, sel: '#cr_sum', frac: 0.2 },
        { a: tPay + 0.2, z: tPay + 0.3, sel: '#cr_fee', frac: 0.45 },
        { a: s(L, 3, 0.9), z: s(L, 3, 1.4), sel: '#esdlg', frac: 0.3 },
        { a: s(L, 5, 0.0), z: s(L, 5, 0.1), sel: '#cr_ackt', frac: 0.3 },
      ],
      actions: [
        { at: tUp, click: '#upP', fake: true, run: ev(() => window.__rc.file('upP', 'photo.jpg')) },
        { at: tUp + 0.8, click: '#upS', fake: true, run: ev(() => window.__rc.file('upS', 'signature.jpg')) },
        { at: tUp + 1.6, click: '#upD', fake: true, run: ev(() => window.__rc.file('upD', 'documents.pdf')) },
        { at: tSub, click: NEXT, fake: true },
        { at: tSub + 0.5, run: show('cr_preview') },
        { at: tPay, click: NEXT, fake: true },
        { at: tPay + 0.15, run: show('cr_pay') },
        { at: tPay + 0.9, click: '#pm2' },
        { at: tPay + 1.5, click: '#terms' },
        { at: e(L, 2, 0.15), click: NEXT, fake: true },
        { at: s(L, 3, -0.15), run: show('esign') },
        { at: s(L, 3, 0.5), click: '#b_esign', run: ev(() => window.__rc.showEl('esdlg')) },
        { at: s(L, 3, 1.7), click: '#es_ok' },
        { at: s(L, 3, 2.5), click: '#es_send', run: ev(() => { window.__rc.showEl('es_otp'); window.__rc.showEl('es_ver', 'inline-block'); document.getElementById('es_send').style.display = 'none'; }) },
        { at: e(L, 4, 0.1), click: '#es_ver', fake: true },
        { at: s(L, 5, -0.15), run: show('cr_ack') },
        { at: e(L, 6, -0.4), click: '#b_dl', fake: true },
      ],
      type: [{ at: tOtp, sel: '#es_o', text: '739105', gap: 0.11 }],
      hl: [
        { a: s(L, 0, 0.3), z: tUp - 0.2, sel: '#cr_proofs' },
        { a: tUp - 0.1, z: e(L, 0, 0.4), sel: '#cr_up', color: GREEN },
        { a: s(L, 1, 0.3), z: tSub + 0.1, sel: NEXT },
        { a: tSub + 1.0, z: tEd, sel: '#cr_sum' },
        { a: tEd, z: e(L, 1, 0.3), sel: '#b_edit', color: GREEN },
        { a: s(L, 2, 0.3), z: tPay - 0.1, sel: '#cr_sum' },
        { a: tPay + 0.6, z: e(L, 2, 0.1), sel: '#cr_fee', color: GREEN },
        { a: s(L, 4, 0.3), z: e(L, 4, 0.1), sel: '#es_o', color: '#C62828' },
        { a: s(L, 5, 1.2), z: e(L, 5, 0.3), sel: 'tr:has(#cr_ackn)', color: GREEN },
        { a: s(L, 6, 0.4), z: tDl, sel: 'tr:has(#cr_ackm)' },
        { a: tDl, z: e(L, 6, 0.3), sel: '#b_dl', color: GREEN },
        { a: s(L, 7, 0.4), z: e(L, 7, 0.5), sel: 'tr:has(#cr_ackp)', color: GREEN },
      ],
      zoom: [
        { a: s(L, 3, 1.5), z: e(L, 4, 0.05), sel: '#esdlg', k: 1.3, fit: ['#esdlg'] },
        { a: s(L, 5, 0.8), z: e(L, 7, 0.5), sel: '#cr_ackn', k: 1.25, fit: ['#cr_ackt', '#b_dl'] },
      ],
      cursorStart: { x: 640, y: 300 },
      cursor: [
        { at: s(L, 0, 0.3), sel: '#pchg', dx: 200, dy: 22 },
        { at: tUp - 0.5, sel: '#upP' }, { at: tUp + 0.4, sel: '#upS' }, { at: tUp + 1.2, sel: '#upD' },
        { at: s(L, 1, 0.2), sel: NEXT },
        { at: tSub + 1.0, sel: '#cr_sum', dx: 520, dy: 150 },
        { at: tEd, sel: '#b_edit' },
        { at: s(L, 2, 0.3), sel: '#cr_sum', dx: 520, dy: 110 },
        { at: tPay - 0.5, sel: NEXT },
        { at: tPay + 0.6, sel: '#pm2' }, { at: tPay + 1.2, sel: '#terms' }, { at: e(L, 2, -0.4), sel: NEXT },
        { at: s(L, 3, 0.0), sel: '#b_esign' }, { at: s(L, 3, 1.2), sel: '#es_ok' }, { at: s(L, 3, 2.1), sel: '#es_send' },
        { at: s(L, 4, 0.3), sel: '#es_o', dx: 170, dy: 28 }, { at: e(L, 4, -0.4), sel: '#es_ver' },
        { at: s(L, 5, 0.2), sel: '#cr_ackn', dx: 240, dy: 20 },
        { at: s(L, 6, 0.3), sel: '#cr_ackm', dx: 200, dy: 16 },
        { at: tDl, sel: '#b_dl' },
        { at: s(L, 7, 0.3), sel: '#cr_ackp', dx: 300, dy: 16 },
      ],
    };
  },
};
