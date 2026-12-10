// "PAN card correction" video: choreography on the real Protean pages (K1: PAN services page, K2: online PAN
// application page, KD: instructions for the change request form, KF: fee table) and on the recreated screens that
// only open after a real Submit (K3-K5, see recreate.js; rebuilt from the official form PAN CR-01).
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

// K2: online PAN application page
const TYPE = '.select2-selection >> nth=0';
const CAT = '.select2-selection >> nth=1';
const OPT_CR = '.select2-results__option:has-text("Changes or Correction")';
const OPT_IND = '.select2-results__option:text-is("INDIVIDUAL")';
const CAPTCHA = 'text=Validate reCAPTCHA';

// KD: instructions page
const D_PAN_H = 'h4:has-text("Proof of PAN")';
const D_PAN = 'li:has-text("Proof of PAN can be one of the following only")';
const D_CHG_H = 'h4:has-text("Proof for Change Requested")';
const D_CHG_P = 'p:has-text("further documentary proof to support request for correction")';
const D_SPELL = 'li:has-text("marginal correction like spelling correction")';
const D_MARR = 'li:has-text("For married ladies") >> nth=1';
const D_DOB = 'li:has-text("Request for correction of date of birth")';

// KF: fee table
const F_HEAD = 'thead:has-text("inclusive of applicable taxes") >> nth=0';
const F_101 = 'tr:has(td:text-is("101"))';
const F_66 = 'tr:has(td:text-is("66"))';

module.exports = {
  // PAN services page -> "Change/Correction in PAN Data" -> Apply (opens the online PAN application page; shown in K2)
  K1: (L) => ({
    url: INDEX, typeUrl: { a: s(L, 0, 0.5), z: s(L, 0, 3.3) }, cursorFrom: s(L, 0, 3.7), hover: false, prep: NEWTAB,
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 1.2), sel: H3, frac: 0.42 },
      { a: s(L, 3, -0.3), z: s(L, 3, 0.5), sel: APPLY, frac: 0.62 },
    ],
    hl: [
      { a: s(L, 1, 1.3), z: e(L, 1, 0.3), sel: H3 },
      { a: s(L, 2, 0.3), z: e(L, 2, 0.3), sel: P1, color: GREEN },
      { a: s(L, 3, 0.7), z: e(L, 3, 0.5), sel: APPLY, pad: 5 },
    ],
    zoom: [
      { a: s(L, 1, 1.3), z: e(L, 2, 0.2), sel: P1, k: 1.4, fit: [H3, P1, P2] },
      { a: s(L, 3, 0.6), z: e(L, 3, 0.55), sel: APPLY, k: 1.5, fit: [APPLY, 'ul.default li a:has-text("Read Guidelines") >> nth=3'] },
    ],
    actions: [{ at: e(L, 3, 0.15), click: APPLY, fake: true }],
    cursorStart: { x: 640, y: 380 },
    cursor: [
      { at: s(L, 0, 3.8), x: 600, y: 330 },
      { at: s(L, 1, 1.2), sel: H3, dx: 300, dy: 30 },
      { at: s(L, 2, 0.2), sel: P1, dx: 330, dy: 44 },
      { at: s(L, 3, 0.6), sel: APPLY },
    ],
  }),

  // The real online PAN application page with the change / correction type. Submit is NOT clicked.
  K2: (L) => {
    const tOpen = s(L, 1, 1.2), tPick = Math.max(e(L, 1, -0.3), s(L, 1, 3.6));
    const tCat = s(L, 2, 0.5), tInd = s(L, 2, 1.9);
    const tPan = Math.max(c(L, 5, 1, 0.7), s(L, 5, 2.6));
    const tCap = Math.max(c(L, 6, 1, 0.0), s(L, 6, 1.9)), tSub = Math.max(c(L, 6, 2, 0.0), tCap + 1.2);
    return {
      url: HOME, hover: false,
      scrolls: [
        { a: s(L, 1, -0.35), z: s(L, 1, 0.35), y: 235 },
        { a: s(L, 3, -0.3), z: s(L, 3, 0.4), sel: '#f_name_end', frac: 0.42 },
        { a: s(L, 5, -0.3), z: s(L, 5, 0.4), sel: '#rvPanNum', frac: 0.5 },
        { a: s(L, 6, -0.3), z: s(L, 6, 0.5), sel: '#consent', frac: 0.2 },
      ],
      actions: [
        { at: tOpen, click: TYPE, wait: 450 },
        { at: tPick, click: OPT_CR, dx: 150, wait: 600 },
        { at: tCat, click: CAT, wait: 450 },
        { at: tInd, click: OPT_IND, dx: 60, wait: 500 },
        { at: s(L, 5, 1.3), click: '#citizenCr1' },
        { at: tPan + 1.9, run: (p) => p.keyboard.press('Tab') },
        { at: s(L, 6, 1.1), click: '#consent' },
      ],
      type: [
        { at: s(L, 3, 0.6), sel: '#f_name_end', text: 'AMIT', gap: 0.1 },
        { at: s(L, 3, 1.4), sel: '#m_name_end', text: 'KUMAR', gap: 0.09 },
        { at: s(L, 3, 2.2), sel: '#l_name_end', text: 'VERMA', gap: 0.09 },
        { at: s(L, 3, 3.1), sel: '#date_of_birth_reg', text: '12/04/1996', gap: 0.08, esc: true },
        { at: s(L, 3, 4.5), sel: '#email_id2', text: 'amit.verma1996@gmail.com', gap: 0.04, blur: true },
        { at: s(L, 3, 5.9), sel: '#rvContactNo', text: '9876543210', gap: 0.06, blur: true },
        { at: tPan, sel: '#rvPanNum', text: 'ABCPV0000F', gap: 0.13 },
      ],
      hl: [
        { a: 0.5, z: e(L, 0, 0.2), sel: '.page-title h1 span' },
        { a: s(L, 1, 0.4), z: tOpen + 0.1, sel: TYPE },
        { a: tOpen + 0.8, z: tPick + 0.05, sel: OPT_CR, pad: 2 },
        { a: tPick + 0.7, z: e(L, 1, 0.3), sel: TYPE, color: GREEN },
        { a: s(L, 2, 0.1), z: tCat + 0.1, sel: CAT },
        { a: tInd + 0.6, z: e(L, 2, 0.4), sel: CAT, color: GREEN },
        { a: s(L, 4, 0.3), z: e(L, 4, 0.3), sel: ['#f_name_end', '#m_name_end', '#l_name_end', '#date_of_birth_reg'], color: GREEN },
        { a: s(L, 5, 0.5), z: c(L, 5, 1, 0.2), sel: 'label:has(#citizenCr1)', pad: 6 },
        { a: c(L, 5, 1, 0.2), z: e(L, 5, 0.3), sel: '#rvPanNum' },
        { a: s(L, 6, 0.4), z: tCap, sel: '#consent', pad: 7 },
        { a: tCap, z: tSub, sel: CAPTCHA },
        { a: tSub, z: e(L, 6, 0.55), sel: SUBMIT },
      ],
      zoom: [
        { a: 0.5, z: e(L, 0, 0.1), sel: '.page-title h1 span', k: 1.3 },
        { a: s(L, 1, 0.4), z: e(L, 2, 0.35), x: 380, y: 318, k: 1.24, fit: false },
        // no zoom while the name / date / email / mobile boxes are filled: the row is as wide as the page
        { a: s(L, 5, 0.5), z: e(L, 5, 0.3), sel: '#rvPanNum', k: 1.4, fit: ['label:has(#citizenCr1)', '#rvPanNum'] },
        { a: tCap - 0.2, z: e(L, 6, 0.55), sel: SUBMIT, k: 1.4, fit: [CAPTCHA, SUBMIT, 'button:has-text("Reset"), input[value="Reset"]'] },
      ],
      cursorStart: { x: 600, y: 400 },
      cursor: [
        { at: 0.4, sel: '.page-title h1 span', dy: 26 },
        { at: s(L, 1, 0.3), sel: TYPE },
        { at: tOpen + 0.6, sel: OPT_CR, dx: 150 },
        { at: s(L, 2, 0.0), sel: CAT },
        { at: tCat + 0.5, sel: OPT_IND, dx: 60 },
        { at: s(L, 4, 0.2), sel: '#m_name_end', dx: 150, dy: 30 },
        { at: s(L, 5, 0.4), sel: '#citizenCr1' },
        { at: s(L, 6, 0.4), sel: '#consent' },
        { at: tCap, sel: CAPTCHA, dx: 60 },
        { at: tSub, sel: SUBMIT, dy: 4 },
      ],
    };
  },

  // RECREATED: token number -> how the documents are submitted -> physical card or only e-PAN
  K3: (L) => {
    const tM2 = Math.min(c(L, 3, 1, -0.5), s(L, 3, 2.4));
    return {
      url: HOME, prep: prepFor('token'), hover: false,
      scrolls: [{ a: s(L, 5, -0.3), z: s(L, 5, 0.4), sel: '#cr_card', frac: 0.5 }],
      actions: [
        { at: e(L, 1, 0.05), click: '#tok_continue', fake: true },
        { at: s(L, 2, -0.15), run: show('cr_mode') },
        { at: tM2, click: '#m2' },
        { at: Math.max(c(L, 5, 1, 0.9), s(L, 5, 2.2)), click: '#c1' },
      ],
      hl: [
        { a: s(L, 0, 1.0), z: e(L, 0, 0.3), sel: 'b:has-text("0047 8821 93")', color: GREEN, pad: 6 },
        { a: Math.max(c(L, 1, 1, 0.0), s(L, 1, 1.2)), z: e(L, 1, 0.1), sel: '#tok_continue' },
        { a: s(L, 2, 0.5), z: e(L, 2, 0.3), sel: '#cr_modes' },
        { a: s(L, 3, 0.4), z: e(L, 4, 0.3), sel: 'label:has(#m2)', color: GREEN, pad: 6 },
        { a: s(L, 5, 0.6), z: e(L, 5, 0.5), sel: '#cr_card' },
      ],
      zoom: [
        { a: s(L, 0, 0.8), z: e(L, 1, 0.0), sel: '#tok_continue', k: 1.3, fit: ['div:has(> b:has-text("0047 8821 93"))', '#tok_continue'] },
        { a: s(L, 2, 0.4), z: e(L, 4, 0.2), sel: '#cr_modes', k: 1.3, fit: ['label:has(#m1)', 'label:has(#m2)', 'label:has(#m3)'] },
        { a: s(L, 5, 0.5), z: e(L, 5, 0.5), sel: '#cr_card', k: 1.3, fit: ['label:has(#c1)', 'label:has(#c2)'] },
      ],
      cursorStart: { x: 640, y: 430 },
      cursor: [
        { at: 0.5, sel: 'b:has-text("0047 8821 93")', dy: 24 },
        { at: s(L, 1, 0.6), sel: '#tok_continue' },
        { at: s(L, 2, 0.2), sel: '#m1', dx: 200, dy: 4 },
        { at: s(L, 3, 0.3), sel: '#m2' },
        { at: s(L, 4, 0.4), sel: 'label:has(#m2)', dx: 330, dy: 16 },
        { at: s(L, 5, 0.5), sel: '#c1', dx: 120 },
        { at: Math.max(c(L, 5, 1, 0.2), s(L, 5, 1.5)), sel: '#c1' },
      ],
    };
  },

  // RECREATED: the change request form (PAN CR-01): tick box on the left of the detail that has to be changed
  K4: (L) => {
    const tName = Math.max(c(L, 2, 1, 0.3), s(L, 2, 1.8)), tDob = Math.max(c(L, 3, 1, 0.2), s(L, 3, 1.6));
    const TK = ['#tk_name_b', '#tk_aname_b', '#tk_gen_b', '#tk_dob_b'];
    return {
      url: HOME, prep: prepFor('cr_form'), hover: false,
      scrolls: [
        { a: s(L, 0, 1.6), z: s(L, 0, 2.4), sel: '#tk_head', frac: 0.2 },
        { a: s(L, 5, -0.3), z: s(L, 5, 0.4), sel: '#c_aad', frac: 0.28 },
        { a: s(L, 6, -0.3), z: s(L, 6, 0.4), sel: '#tk_fa_row', frac: 0.2 },
        { a: s(L, 7, 0.0), z: s(L, 7, 0.1), sel: '#tk_addr_row', frac: 0.3 },
      ],
      actions: [
        { at: tName, click: '#tk_name' },
        { at: tDob, click: '#tk_dob' },
        { at: s(L, 5, 0.5), blur: '#c_aad' },
        { at: c(L, 6, 1, 1.6), click: '#pp1' },
        { at: e(L, 6, 0.1), click: NEXT, fake: true },
        { at: s(L, 7, -0.12), run: show('cr_addr') },
        { at: s(L, 7, 2.5), run: ev(() => { document.getElementById('st').selectedIndex = 1; }) },
      ],
      type: [
        { at: s(L, 5, 0.6), sel: '#c_aad', text: '234523452345', gap: 0.07 },
        { at: Math.max(c(L, 5, 1, 0.1), s(L, 5, 1.9)), sel: '#c_aname', text: 'AMIT KUMAR VERMA', gap: 0.06 },
        { at: s(L, 6, 0.6), sel: '#f_l', text: 'VERMA', gap: 0.08 },
        { at: s(L, 6, 1.3), sel: '#f_f', text: 'RAJESH', gap: 0.07 },
        { at: s(L, 6, 2.0), sel: '#f_m', text: 'KUMAR', gap: 0.07 },
        { at: s(L, 7, 0.5), sel: '#a1', text: '24, SHANTI NIWAS', gap: 0.04 },
        { at: s(L, 7, 1.4), sel: '#a4', text: 'RAJENDRA NAGAR', gap: 0.04 },
        { at: s(L, 7, 2.2), sel: '#a5', text: 'PATNA', gap: 0.05 },
        { at: s(L, 7, 2.9), sel: '#pin', text: '800016', gap: 0.06 },
      ],
      hl: [
        { a: s(L, 0, 2.6), z: e(L, 0, 0.3), sel: TK },
        { a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: TK },
        { a: s(L, 2, 0.4), z: tName + 0.2, sel: '#tk_name_b' },
        { a: tName + 0.2, z: e(L, 2, 0.3), sel: ['#p_l', '#p_f', '#p_m'], color: GREEN },
        { a: s(L, 3, 0.3), z: tDob + 0.2, sel: '#tk_dob_b' },
        { a: tDob + 0.2, z: e(L, 3, 0.3), sel: '#p_dob', color: GREEN },
        { a: s(L, 4, 0.3), z: c(L, 4, 2, 0.0), sel: ['#tk_aname_b', '#tk_gen_b'] },
        { a: c(L, 4, 2, 0.1), z: e(L, 4, 0.3), sel: ['label:has-text("Last Name / Surname") >> nth=0', 'label:has-text("Name as per Aadhaar")', 'label:has-text("Gender")', 'label:has-text("Date of Birth")'], color: '#C62828', pad: 3 },
        { a: s(L, 5, 0.5), z: Math.max(c(L, 5, 1, 0.1), s(L, 5, 1.9)), sel: '#c_aad' },
        { a: Math.max(c(L, 5, 1, 0.1), s(L, 5, 1.9)), z: e(L, 5, 0.3), sel: '#c_aname' },
        { a: s(L, 6, 0.5), z: c(L, 6, 1, 0.2), sel: ['#f_l', '#f_f', '#f_m'] },
        { a: c(L, 6, 1, 0.3), z: e(L, 6, 0.1), sel: '#cr_print', color: GREEN },
        { a: s(L, 7, 0.4), z: e(L, 7, 0.5), sel: '#cr_addr_in', color: GREEN },
      ],
      zoom: [
        { a: s(L, 0, 2.6), z: e(L, 4, 0.25), sel: '#tk_gen_b', k: 1.22, fit: ['#tk_name_b', '#tk_dob_b', '#p_m'] },
        { a: s(L, 5, 0.5), z: e(L, 5, 0.25), sel: '#c_aname', k: 1.25, fit: ['#c_pan', '#c_aad', '#c_aname'] },
        { a: s(L, 6, 0.5), z: e(L, 6, 0.05), sel: '#f_f', k: 1.2, fit: ['#tk_fa_b', '#f_m', '#cr_print'] },
        { a: s(L, 7, 0.4), z: e(L, 7, 0.5), sel: '#cr_addr_in', k: 1.15, fit: ['#tk_addr_b', '#cr_addr_in'] },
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
        { at: s(L, 4, 0.3), sel: '#tk_gen_b', dx: 50, dy: 14 },
        { at: c(L, 4, 2, 0.1), sel: 'label:has-text("Gender")', dx: 70, dy: 14 },
        { at: c(L, 6, 1, 0.3), sel: '#pp1', dx: 60, dy: 18 },
        { at: c(L, 6, 1, 1.2), sel: '#pp1' },
        { at: e(L, 6, -0.3), sel: NEXT },
      ],
    };
  },

  // The real instructions page of the change request form: proof of PAN and proof for the change
  KD: (L) => ({
    url: INSTR, hover: false,
    scrolls: [
      { a: 0.3, z: s(L, 0, 1.3), sel: D_PAN_H, frac: 0.38 },
      { a: s(L, 2, -0.3), z: s(L, 2, 0.5), sel: D_CHG_H, frac: 0.38 },
      { a: s(L, 3, -0.3), z: s(L, 3, 0.4), sel: D_SPELL, frac: 0.42 },
      { a: s(L, 4, -0.3), z: s(L, 4, 0.4), sel: D_MARR, frac: 0.45 },
      { a: s(L, 5, -0.3), z: s(L, 5, 0.4), sel: D_DOB, frac: 0.5 },
    ],
    hl: [
      { a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: D_PAN, color: GREEN },
      { a: s(L, 2, 0.6), z: e(L, 2, 0.3), sel: [D_CHG_H, D_CHG_P] },
      { a: s(L, 3, 0.5), z: e(L, 3, 0.3), sel: D_SPELL, color: GREEN },
      { a: s(L, 4, 0.5), z: e(L, 4, 0.3), sel: D_MARR, color: GREEN },
      { a: s(L, 5, 0.5), z: e(L, 5, 0.4), sel: D_DOB, color: GREEN },
    ],
    zoom: [
      { a: s(L, 0, 1.3), z: e(L, 1, 0.2), sel: D_PAN, k: 1.5, fit: [D_PAN_H, D_PAN] },
      { a: s(L, 2, 0.6), z: e(L, 2, 0.2), sel: D_CHG_P, k: 1.5, fit: [D_CHG_H, D_CHG_P] },
      { a: s(L, 3, 0.5), z: e(L, 3, 0.2), sel: D_SPELL, k: 1.5, fit: [D_SPELL] },
      { a: s(L, 4, 0.5), z: e(L, 4, 0.2), sel: D_MARR, k: 1.5, fit: [D_MARR] },
      { a: s(L, 5, 0.5), z: e(L, 5, 0.4), sel: D_DOB, k: 1.5, fit: [D_DOB] },
    ],
    cursorStart: { x: 640, y: 400 },
    cursor: [
      { at: s(L, 1, 0.2), sel: D_PAN, dx: 200, dy: 20 },
      { at: s(L, 2, 0.5), sel: D_CHG_H, dx: 220, dy: 20 },
      { at: s(L, 3, 0.4), sel: D_SPELL, dx: 240, dy: 30 },
      { at: s(L, 4, 0.4), sel: D_MARR, dx: 240, dy: 36 },
      { at: s(L, 5, 0.4), sel: D_DOB, dx: 240, dy: 30 },
    ],
  }),

  // The real fee table on the guidelines page
  KF: (L) => ({
    url: FEES, hover: false,
    scrolls: [
      { a: 0.3, z: s(L, 0, 1.2), sel: F_HEAD, frac: 0.36 },
      { a: s(L, 1, -0.3), z: s(L, 1, 0.6), sel: F_101, frac: 0.5 },
      { a: s(L, 2, -0.3), z: s(L, 2, 0.7), sel: F_66, frac: 0.5 },
    ],
    hl: [
      { a: s(L, 1, 0.7), z: e(L, 1, 0.3), sel: F_101, color: GREEN },
      { a: s(L, 2, 0.8), z: e(L, 3, 0.4), sel: F_66, color: GREEN },
    ],
    zoom: [
      { a: s(L, 1, 0.7), z: e(L, 1, 0.2), sel: F_101, k: 1.5, fit: [F_101] },
      { a: s(L, 2, 0.8), z: e(L, 3, 0.4), sel: F_66, k: 1.5, fit: [F_66] },
    ],
    cursorStart: { x: 640, y: 420 },
    cursor: [
      { at: s(L, 0, 1.2), sel: F_HEAD, dx: 200, dy: 40 },
      { at: s(L, 1, 0.6), sel: F_101 + ' >> td >> nth=3' },
      { at: s(L, 2, 0.7), sel: F_66 + ' >> td >> nth=3' },
    ],
  }),

  // RECREATED: documents + upload -> check and pay -> e-Sign with Aadhaar OTP -> acknowledgement number
  K5: (L) => {
    const tUp = Math.max(c(L, 0, 1, 0.2), s(L, 0, 3.0));
    const tPay = Math.max(c(L, 1, 1, -0.1), s(L, 1, 2.2));
    return {
      url: HOME, prep: prepFor('cr_docs'), hover: false,
      scrolls: [
        { a: 0.15, z: 0.25, sel: '#cr_proofs', frac: 0.2 },
        { a: s(L, 1, -0.1), z: s(L, 1, 0.3), sel: '#cr_sum', frac: 0.2 },
        { a: tPay - 0.1, z: tPay + 0.05, sel: '#cr_fee', frac: 0.45 },
        { a: s(L, 2, 0.9), z: s(L, 2, 1.4), sel: '#esdlg', frac: 0.3 },
      ],
      actions: [
        { at: s(L, 0, 0.5), click: '#poi', fake: true, run: ev(() => window.__rc.open('poi')) },
        { at: s(L, 0, 1.2), click: '#poi_o1', fake: true, run: ev(() => { window.__rc.pick('poi', 1); window.__rc.pick('poa', 1); }) },
        { at: s(L, 0, 1.7), run: ev(() => { window.__rc.pick('pdob', 4); }) },
        { at: s(L, 0, 2.0), run: ev(() => { window.__rc.pick('pchg', 1); }) },
        { at: s(L, 0, 2.3), run: ev(() => { window.__rc.pick('ppan', 1); }) },
        { at: tUp, click: '#upP', fake: true, run: ev(() => window.__rc.file('upP', 'photo.jpg')) },
        { at: tUp + 0.8, click: '#upS', fake: true, run: ev(() => window.__rc.file('upS', 'signature.jpg')) },
        { at: tUp + 1.6, click: '#upD', fake: true, run: ev(() => window.__rc.file('upD', 'documents.pdf')) },
        { at: e(L, 0, 0.15), click: NEXT, fake: true },
        { at: s(L, 1, -0.15), run: show('cr_preview') },
        { at: tPay - 0.15, run: show('cr_pay') },
        { at: tPay + 0.5, click: '#pm2' },
        { at: tPay + 1.1, click: '#terms' },
        { at: e(L, 1, 0.15), click: NEXT, fake: true },
        { at: s(L, 2, -0.15), run: show('esign') },
        { at: s(L, 2, 0.5), click: '#b_esign', run: ev(() => window.__rc.showEl('esdlg')) },
        { at: s(L, 2, 1.7), click: '#es_ok' },
        { at: s(L, 2, 2.5), click: '#es_send', run: ev(() => { window.__rc.showEl('es_otp'); window.__rc.showEl('es_ver', 'inline-block'); document.getElementById('es_send').style.display = 'none'; }) },
        { at: e(L, 3, 0.1), click: '#es_ver', fake: true },
        { at: s(L, 4, -0.15), run: show('cr_ack') },
      ],
      type: [{ at: Math.max(c(L, 2, 1, 0.2), s(L, 2, 3.2)), sel: '#es_o', text: '739105', gap: 0.11 }],
      hl: [
        { a: s(L, 0, 1.5), z: tUp - 0.1, sel: '#cr_proofs' },
        { a: tUp, z: e(L, 0, 0.1), sel: '#cr_up', color: GREEN },
        { a: s(L, 1, 0.4), z: tPay - 0.2, sel: '#cr_sum' },
        { a: tPay + 0.2, z: e(L, 1, 0.1), sel: '#cr_fee', color: GREEN },
        { a: s(L, 3, 0.3), z: e(L, 3, 0.1), sel: '#es_o', color: '#C62828' },
        { a: Math.max(c(L, 4, 1, 0.0), s(L, 4, 1.2)), z: e(L, 4, 0.5), sel: 'tr:has(#cr_ackn)', color: GREEN },
      ],
      zoom: [
        { a: s(L, 2, 1.5), z: e(L, 3, 0.05), sel: '#esdlg', k: 1.3, fit: ['#esdlg'] },
        { a: s(L, 4, 0.8), z: e(L, 4, 0.5), sel: '#cr_ackn', k: 1.35, fit: ['#cr_ackt'] },
      ],
      cursorStart: { x: 640, y: 430 },
      cursor: [
        { at: 0.3, sel: '#poi' },
        { at: s(L, 0, 0.8), sel: '#poi_o1', dx: 120 },
        { at: s(L, 0, 1.5), sel: '#pchg', dx: 200, dy: 22 },
        { at: tUp - 0.5, sel: '#upP' }, { at: tUp + 0.4, sel: '#upS' }, { at: tUp + 1.2, sel: '#upD' },
        { at: e(L, 0, -0.3), sel: NEXT },
        { at: s(L, 1, 0.3), sel: '#cr_sum', dx: 520, dy: 150 },
        { at: tPay, sel: '#pm2' }, { at: tPay + 0.8, sel: '#terms' }, { at: e(L, 1, -0.4), sel: NEXT },
        { at: s(L, 2, 0.0), sel: '#b_esign' }, { at: s(L, 2, 1.2), sel: '#es_ok' }, { at: s(L, 2, 2.1), sel: '#es_send' },
        { at: s(L, 3, 0.3), sel: '#es_o', dx: 170, dy: 28 }, { at: e(L, 3, -0.4), sel: '#es_ver' },
        { at: s(L, 4, 0.2), sel: '#cr_ackn', dx: 240, dy: 20 },
      ],
    };
  },
};
