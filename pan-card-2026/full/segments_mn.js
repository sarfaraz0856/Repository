// "Minor (child) PAN card" video: choreography on the real Protean pages only.
//   M1 - Documents to be submitted (Form 93): the Aadhaar row, the birth-certificate row and the two
//        minor notes (Note 1 / Note 3).
//   M3 - the downloads page, where the official Form 93 PDF lives (Part E is shown on a card, MP).
//   M4 - the first page of a new PAN application. Nothing is submitted: the captcha is never solved
//        and Submit is only highlighted. The sample child/parent data is fictional.
//   M2 - the PAN introduction page: the fee tables and the dispatch time.
// Line indexes follow script_mn.json.
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off; // start of comma-chunk k of line i

const DOCS = 'https://tinpan.proteantech.in/services/pan/documents-form_93-form_94.html';
const DOWN = 'https://tinpan.proteantech.in/downloads/pan/downloads-pan.html';
const APPLY = 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html';
const INTRO = 'https://tinpan.proteantech.in/services/pan/pan-introduction.html';
const GREEN = '#0B7A3E';
const RED = '#C62828';

// new-tab look while the address is typed (plain grey shortcut tiles, no search box)
const NEWTAB = (p) => p.evaluate(() => {
  const c = document.getElementById('ov-cover'); if (!c) return;
  c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px"><div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#f1f3f4"></div><div style="width:60px;height:8px;border-radius:4px;background:#f1f3f4"></div></div>').join('')}</div></div>`;
});

// M1 - documents page
const HDR = 'tr:has-text("Nature of Documents")';
const AADR = 'tr:has-text("AADHAAR Card issued by the Unique Identification Authority")';
const BCR = 'tr:has-text("born on and after 01.10.2023")';
const NOTE1 = 'p:has-text("Note 1: In case of a person being a minor")';
const NOTE3 = 'p:has-text("Note 3: In case of a minor")';

// M3 - downloads page
const F93 = 'a:has-text("Form No. 93")';

// M4 - first page of the application
const SELECT = '.select2-selection';
const OPT93 = '.select2-results__option:has-text("Form No. 93")';
const FN = '#f_name_end', MN = '#m_name_end', LN = '#l_name_end';
const DOB = '#date_of_birth_reg', MAIL = '#email_id2', PHONE = '#rvContactNo';
const CONSENT = '#consent';
const CAPTCHA = 'text=Validate reCAPTCHA';
const SUBMIT = 'button:has-text("Submit"), input[value="Submit"]';

// M2 - fees on the introduction page
const FEEA = 'p:has-text("A) If Physical PAN Card is required")';
const R107 = 'tr:has(td:text-is("107")) >> nth=0';
const R101 = 'tr:has(td:text-is("101"))';
const R72 = 'tr:has(td:text-is("72")) >> nth=0';
const R66 = 'tr:has(td:text-is("66"))';
const TWOWK = 'p:has-text("Normally two weeks are required")';

module.exports = {
  // Documents to be submitted for Form 93: Aadhaar, the birth-certificate rule, and the two minor notes
  M1: (L) => ({
    url: DOCS, typeUrl: { a: s(L, 0, 0.4), z: s(L, 0, 2.6) }, cursorFrom: s(L, 0, 3.0), hover: false, prep: NEWTAB,
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: HDR, frac: 0.34 },
      { a: s(L, 2, -0.2), z: s(L, 2, 0.8), sel: AADR, frac: 0.38 },
      { a: s(L, 3, 0.2), z: s(L, 3, 1.4), sel: BCR, frac: 0.34 },
      { a: s(L, 5, -0.2), z: s(L, 5, 1.2), sel: NOTE1, frac: 0.36 },
    ],
    hl: [
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: HDR },
      { a: s(L, 2, 1.0), z: e(L, 2, 0.3), sel: AADR, color: GREEN },
      { a: s(L, 4, 0.6), z: e(L, 4, 0.4), sel: BCR, color: RED },
      { a: s(L, 5, 1.4), z: e(L, 5, 0.3), sel: NOTE1, color: GREEN },
      { a: s(L, 6, 0.5), z: e(L, 7, 0.3), sel: [NOTE1, NOTE3], color: GREEN },
    ],
    zoom: [
      { a: s(L, 2, 1.0), z: e(L, 2, 0.1), sel: AADR, k: 1.3 },
      { a: s(L, 4, 0.6), z: e(L, 4, 0.1), sel: BCR, k: 1.2 },
      { a: s(L, 6, 0.5), z: e(L, 7, 0.1), sel: [NOTE1, NOTE3], k: 1.25 },
    ],
    cursor: [
      { at: s(L, 2, 0.9), sel: AADR, dx: 260 },
      { at: s(L, 4, 0.5), sel: BCR, dx: 240 },
      { at: s(L, 5, 1.3), sel: NOTE1, dx: 200 },
    ],
  }),

  // the downloads page, where the official Form 93 PDF is published
  M3: (L) => ({
    url: DOWN, typeUrl: { a: s(L, 0, 0.4), z: s(L, 0, 2.4) }, cursorFrom: s(L, 0, 2.8), hover: false, prep: NEWTAB,
    scrolls: [{ a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: F93, frac: 0.42 }],
    hl: [{ a: s(L, 1, 1.3), z: e(L, 2, 0.3), sel: F93, pad: 6 }],
    zoom: [{ a: s(L, 1, 1.5), z: e(L, 2, 0.1), sel: F93, k: 1.45 }],
    cursor: [{ at: s(L, 1, 1.2), sel: F93, dx: 120 }],
  }),

  // first page of a new PAN application - filled with a child's details, never submitted
  M4: (L) => ({
    url: APPLY, typeUrl: { a: s(L, 0, 0.4), z: s(L, 0, 2.4) }, cursorFrom: s(L, 0, 2.8), hover: false, prep: NEWTAB,
    actions: [
      { at: s(L, 2, 0.9), click: SELECT, wait: 450 },
      { at: s(L, 2, 2.3), click: OPT93, dx: 140, wait: 600 },
      { at: s(L, 7, 1.0), click: CONSENT },
    ],
    scrolls: [
      { a: s(L, 3, -0.2), z: s(L, 3, 0.9), sel: FN, frac: 0.42 },
      { a: s(L, 6, -0.2), z: s(L, 6, 0.8), sel: MAIL, frac: 0.40 },
      { a: s(L, 7, -0.2), z: s(L, 7, 0.8), sel: CONSENT, frac: 0.34 },
      { a: s(L, 8, -0.2), z: s(L, 8, 0.8), sel: CAPTCHA, frac: 0.38 },
    ],
    type: [
      { at: s(L, 3, 1.2), sel: FN, text: 'AARAV', gap: 0.12 },
      { at: s(L, 3, 2.6), sel: LN, text: 'SHARMA', gap: 0.11 },
      { at: s(L, 5, 0.9), sel: DOB, text: '10/06/2015', gap: 0.08, esc: true },
      { at: s(L, 6, 1.4), sel: MAIL, text: 'rakesh.sharma88@gmail.com', gap: 0.04, blur: true },
      { at: s(L, 6, 3.2), sel: PHONE, text: '9876543210', gap: 0.06, blur: true },
    ],
    hl: [
      { a: s(L, 1, 0.6), z: e(L, 1, 0.3), sel: 'text=Online PAN application' },
      { a: s(L, 2, 0.2), z: s(L, 2, 0.9), sel: SELECT },
      { a: s(L, 2, 1.1), z: s(L, 2, 2.3), sel: OPT93, pad: 2 },
      { a: s(L, 3, 1.0), z: e(L, 3, 0.3), sel: [FN, LN], color: GREEN },
      { a: s(L, 4, 0.4), z: e(L, 4, 0.3), sel: [FN, MN, LN] },
      { a: s(L, 5, 0.6), z: e(L, 5, 0.3), sel: DOB, color: GREEN },
      { a: s(L, 6, 1.1), z: e(L, 6, 0.3), sel: [MAIL, PHONE], color: GREEN },
      { a: s(L, 7, 0.6), z: e(L, 7, 0.3), sel: CONSENT, pad: 6 },
      { a: s(L, 8, 0.4), z: e(L, 8, 0.3), sel: CAPTCHA },
      { a: s(L, 9, 0.3), z: e(L, 10, 0.4), sel: SUBMIT, color: RED },
    ],
    zoom: [
      { a: s(L, 3, 0.9), z: e(L, 4, 0.1), sel: [FN, LN], k: 1.2 },
      { a: s(L, 5, 0.5), z: e(L, 6, 0.1), sel: [DOB, PHONE], k: 1.15 },
      { a: s(L, 9, 0.3), z: e(L, 10, 0.1), sel: SUBMIT, k: 1.3 },
    ],
    cursor: [
      { at: s(L, 2, 0.5), sel: SELECT },
      { at: s(L, 2, 1.1), sel: OPT93, dx: 140 },
      { at: s(L, 3, 1.1), sel: FN, dx: 120 },
      { at: s(L, 6, 1.0), sel: MAIL, dx: 120 },
      { at: s(L, 7, 0.6), sel: CONSENT },
      { at: s(L, 9, 0.4), sel: SUBMIT, dx: 20 },
    ],
  }),

  // the fee tables and the dispatch time on the PAN introduction page
  M2: (L) => {
    // the two e-PAN rows are named at the end of one line, so the switch is timed off that line's end
    const t66 = Math.min(s(L, 4, 3.3), e(L, 4, -1.1));
    return {
    url: INTRO, typeUrl: { a: s(L, 0, 0.4), z: s(L, 0, 2.2) }, cursorFrom: s(L, 0, 2.6), hover: false, prep: NEWTAB,
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 1.2), sel: FEEA, frac: 0.30 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: R107, frac: 0.30 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: R101, frac: 0.30 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: R72, frac: 0.30 },
      { a: t66 - 1.1, z: t66 - 0.1, sel: R66, frac: 0.30 },
      { a: s(L, 5, -0.2), z: s(L, 5, 0.9), sel: TWOWK, frac: 0.34 },
    ],
    hl: [
      { a: s(L, 1, 1.4), z: e(L, 1, 0.3), sel: FEEA },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: R107, color: GREEN },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: R101, color: GREEN },
      { a: s(L, 4, 1.1), z: t66 - 1.2, sel: R72, color: GREEN },
      { a: t66, z: e(L, 4, 0.3), sel: R66, color: GREEN },
      { a: s(L, 5, 1.0), z: e(L, 5, 0.4), sel: TWOWK, color: RED },
    ],
    zoom: [
      { a: s(L, 2, 1.2), z: e(L, 3, 0.1), sel: R107, k: 1.2 },
      { a: s(L, 4, 1.1), z: t66 - 1.2, sel: R72, k: 1.2 },
      { a: t66, z: e(L, 4, 0.1), sel: R66, k: 1.2 },
      { a: s(L, 5, 1.0), z: e(L, 5, 0.1), sel: TWOWK, k: 1.3 },
    ],
    cursor: [
      { at: s(L, 2, 1.1), sel: R107, dx: 320 },
      { at: s(L, 3, 1.1), sel: R101, dx: 320 },
      { at: s(L, 4, 1.0), sel: R72, dx: 320 },
      { at: s(L, 5, 0.9), sel: TWOWK, dx: 160 },
    ],
    };
  },
};
