// "Minor (child) PAN card - full step by step" video: choreography on the real Protean pages only.
//   N1 - the Apply Online page: the Services menu, the left PAN menu and the Form 93 / 94 block.
//   N2 - Documents to be submitted (Form 93): Aadhaar row, birth-certificate row, Note 1 / Note 3.
//   N3 - the downloads page, where the official Form 93 PDF lives (its parts are shown on cards).
//   N4 - the AO Codes page: the rule at the top and the region-wise AO code lists.
//   N5 - the first page of a new PAN application. Nothing is submitted: the captcha is never solved
//        and Submit is only highlighted. The sample child/parent data is fictional.
//   N6 - the PAN introduction page: the fee tables and the dispatch time.
//   N7 - Track your PAN/TAN application status. Nothing is typed and nothing is submitted.
// Line indexes follow script_mf.json.
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;

const INDEX = 'https://tinpan.proteantech.in/services/pan/pan-index.html';
const DOCS = 'https://tinpan.proteantech.in/services/pan/documents-form_93-form_94.html';
const DOWN = 'https://tinpan.proteantech.in/downloads/pan/downloads-pan.html';
const AOC = 'https://tinpan.proteantech.in/services/pan/pan-aocode.html';
const APPLY = 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html';
const INTRO = 'https://tinpan.proteantech.in/services/pan/pan-introduction.html';
const STATUS = 'https://tin.tin.proteantech.in/pantan/StatusTrack.html';
const GREEN = '#0B7A3E';
const RED = '#C62828';

// new-tab look while the address is typed (plain grey shortcut tiles, no search box)
const NEWTAB = (p) => p.evaluate(() => {
  const c = document.getElementById('ov-cover'); if (!c) return;
  c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px"><div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#f1f3f4"></div><div style="width:60px;height:8px;border-radius:4px;background:#f1f3f4"></div></div>').join('')}</div></div>`;
});

// N1 - apply online page
const NAVSVC = 'li:has-text("Services") >> nth=0';
const LEFTAPPLY = 'a:has-text("Apply Online")';
const H93 = 'h3:has-text("Application for allotment of New PAN")';
const LGUIDE = 'a:has-text("Read Guidelines") >> nth=0';
const LAPPLY = 'a[href*="endUserRegisterContact"]';

// N2 - documents page
const HDR = 'tr:has-text("Nature of Documents")';
const AADR = 'tr:has-text("AADHAAR Card issued by the Unique Identification Authority")';
const BCR = 'tr:has-text("born on and after 01.10.2023")';
const NOTE1 = 'p:has-text("Note 1: In case of a person being a minor")';
const NOTE3 = 'p:has-text("Note 3: In case of a minor")';

// N3 - downloads page
const F93 = 'a:has-text("Form No. 93")';

// N4 - AO codes page
const AORULE = 'text=It is mandatory for the applicants to mention the AO code';
const AOMUM = 'a:has-text("PAN AO Codes- Other than International Taxation Charge (Mumbai Region)")';
const AOOTH = 'a:has-text("PAN AO Codes- Other than International Taxation Charge (other than Mumbai Region)")';
const AOPUNE = 'a:has-text("AO Codes for Pune Region")';

// N5 - first page of the application
const SELTYPE = '.select2-selection >> nth=0';
const SELCAT = '.select2-selection >> nth=1';
const OPT93 = '.select2-results__option:has-text("Form No. 93")';
const OPTIND = '.select2-results__option:has-text("INDIVIDUAL")';
const FN = '#f_name_end', MN = '#m_name_end', LN = '#l_name_end';
const DOB = '#date_of_birth_reg', MAIL = '#email_id2', PHONE = '#rvContactNo';
const CONSENT = '#consent';
const CAPTCHA = 'text=Validate reCAPTCHA';
const SUBMIT = 'button:has-text("Submit"), input[value="Submit"]';

// N6 - fees on the introduction page
const FEEA = 'p:has-text("A) If Physical PAN Card is required")';
const R107 = 'tr:has(td:text-is("107")) >> nth=0';
const R101 = 'tr:has(td:text-is("101"))';
const R72 = 'tr:has(td:text-is("72")) >> nth=0';
const R66 = 'tr:has(td:text-is("66"))';
const TWOWK = 'p:has-text("Normally two weeks are required")';

// N7 - status page
const STTITLE = 'text=Track your PAN/TAN Application Status';
const STSEL = 'select';
const STACK = 'text=ACKNOWLEDGEMENT NUMBER';
const STSUB = 'input[value="SUBMIT"]';

module.exports = {
  // where the new-PAN process starts: Services menu, the left PAN menu, the Form 93 / 94 block
  N1: (L) => ({
    url: INDEX, typeUrl: { a: s(L, 0, 0.4), z: s(L, 0, 2.6) }, cursorFrom: s(L, 0, 3.0), hover: false, prep: NEWTAB,
    scrolls: [
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: LEFTAPPLY, frac: 0.36 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: H93, frac: 0.38 },
    ],
    hl: [
      { a: s(L, 1, 0.5), z: e(L, 1, 0.3), sel: NAVSVC, pad: 4 },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: LEFTAPPLY, color: GREEN, pad: 6 },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: [H93, LAPPLY], color: GREEN },
    ],
    zoom: [
      { a: s(L, 2, 1.2), z: e(L, 2, 0.1), sel: LEFTAPPLY, k: 1.35 },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.1), sel: [H93, LGUIDE], k: 1.15 },
    ],
    cursor: [
      { at: s(L, 1, 0.4), sel: NAVSVC },
      { at: s(L, 2, 1.1), sel: LEFTAPPLY, dx: 60 },
      { at: s(L, 3, 1.3), sel: LAPPLY, dx: 18 },
    ],
  }),

  // documents to be submitted for Form 93: Aadhaar, the birth-certificate rule, the two minor notes
  N2: (L) => ({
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
  N3: (L) => ({
    url: DOWN, typeUrl: { a: s(L, 0, 0.4), z: s(L, 0, 2.4) }, cursorFrom: s(L, 0, 2.8), hover: false, prep: NEWTAB,
    scrolls: [{ a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: F93, frac: 0.42 }],
    hl: [{ a: s(L, 1, 1.3), z: e(L, 2, 0.3), sel: F93, pad: 6 }],
    zoom: [{ a: s(L, 1, 1.5), z: e(L, 2, 0.1), sel: F93, k: 1.45 }],
    cursor: [{ at: s(L, 1, 1.2), sel: F93, dx: 120 }],
  }),

  // the AO Codes page: the rule at the top and the region-wise lists
  N4: (L) => ({
    url: AOC, typeUrl: { a: s(L, 0, 0.4), z: s(L, 0, 2.6) }, cursorFrom: s(L, 0, 3.0), hover: false, prep: NEWTAB,
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: AORULE, frac: 0.30 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: AOMUM, frac: 0.45 },
    ],
    hl: [
      { a: s(L, 1, 1.2), z: e(L, 2, 0.3), sel: AORULE, color: GREEN },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: [AOMUM, AOPUNE], color: GREEN },
      { a: s(L, 4, 0.6), z: e(L, 4, 0.4), sel: AOOTH, color: RED },
    ],
    zoom: [
      { a: s(L, 1, 1.2), z: e(L, 2, 0.1), sel: AORULE, k: 1.2 },
      { a: s(L, 3, 1.2), z: e(L, 4, 0.1), sel: [AOMUM, AOPUNE], k: 1.2 },
    ],
    cursor: [
      { at: s(L, 1, 1.1), sel: AORULE, dx: 200 },
      { at: s(L, 3, 1.1), sel: AOOTH, dx: 180 },
      { at: s(L, 4, 0.5), sel: AOPUNE, dx: 80 },
    ],
  }),

  // first page of a new PAN application - filled with a child's details, never submitted
  N5: (L) => ({
    url: APPLY, typeUrl: { a: s(L, 0, 0.4), z: s(L, 0, 2.4) }, cursorFrom: s(L, 0, 2.8), hover: false, prep: NEWTAB,
    actions: [
      { at: s(L, 2, 0.9), click: SELTYPE, wait: 450 },
      { at: s(L, 2, 2.3), click: OPT93, dx: 140, wait: 600 },
      { at: s(L, 3, 0.9), click: SELCAT, wait: 450 },
      { at: s(L, 3, 2.1), click: OPTIND, dx: 120, wait: 600 },
      { at: s(L, 8, 1.0), click: CONSENT },
    ],
    scrolls: [
      { a: s(L, 4, -0.2), z: s(L, 4, 0.9), sel: FN, frac: 0.42 },
      { a: s(L, 7, -0.2), z: s(L, 7, 0.8), sel: MAIL, frac: 0.40 },
      { a: s(L, 8, -0.2), z: s(L, 8, 0.8), sel: CONSENT, frac: 0.34 },
      { a: s(L, 9, -0.2), z: s(L, 9, 0.8), sel: CAPTCHA, frac: 0.38 },
      { a: s(L, 10, -0.2), z: s(L, 10, 0.9), sel: FN, frac: 0.42 },
      { a: s(L, 11, -0.3), z: s(L, 11, 0.7), sel: SUBMIT, frac: 0.55 },
    ],
    type: [
      { at: s(L, 4, 1.2), sel: FN, text: 'AARAV', gap: 0.12 },
      { at: s(L, 4, 2.6), sel: LN, text: 'SHARMA', gap: 0.11 },
      { at: s(L, 6, 0.9), sel: DOB, text: '10/06/2015', gap: 0.08, esc: true },
      { at: s(L, 7, 1.4), sel: MAIL, text: 'rakesh.sharma88@gmail.com', gap: 0.04, blur: true },
      { at: s(L, 7, 3.2), sel: PHONE, text: '9876543210', gap: 0.06, blur: true },
    ],
    hl: [
      { a: s(L, 1, 0.6), z: e(L, 1, 0.3), sel: 'text=Online PAN application' },
      { a: s(L, 2, 0.2), z: s(L, 2, 0.9), sel: SELTYPE },
      { a: s(L, 2, 1.1), z: s(L, 2, 2.3), sel: OPT93, pad: 2 },
      { a: s(L, 3, 0.2), z: s(L, 3, 0.9), sel: SELCAT },
      { a: s(L, 3, 1.1), z: s(L, 3, 2.1), sel: OPTIND, pad: 2 },
      { a: s(L, 4, 1.0), z: e(L, 4, 0.3), sel: [FN, LN], color: GREEN },
      { a: s(L, 5, 0.4), z: e(L, 5, 0.3), sel: [FN, MN, LN] },
      { a: s(L, 6, 0.6), z: e(L, 6, 0.3), sel: DOB, color: GREEN },
      { a: s(L, 7, 1.1), z: e(L, 7, 0.3), sel: [MAIL, PHONE], color: GREEN },
      { a: s(L, 8, 0.6), z: e(L, 8, 0.3), sel: CONSENT, pad: 6 },
      { a: s(L, 9, 0.4), z: e(L, 9, 0.3), sel: CAPTCHA },
      { a: s(L, 10, 0.4), z: e(L, 10, 0.3), sel: [FN, DOB], color: GREEN },
      { a: s(L, 11, 0.3), z: e(L, 12, 0.4), sel: SUBMIT, color: RED },
    ],
    zoom: [
      { a: s(L, 4, 0.9), z: e(L, 5, 0.1), sel: [FN, LN], k: 1.2 },
      { a: s(L, 6, 0.5), z: e(L, 7, 0.1), sel: [DOB, PHONE], k: 1.15 },
      { a: s(L, 11, 0.3), z: e(L, 12, 0.1), sel: SUBMIT, k: 1.3 },
    ],
    cursor: [
      { at: s(L, 2, 0.5), sel: SELTYPE },
      { at: s(L, 2, 1.1), sel: OPT93, dx: 140 },
      { at: s(L, 3, 0.5), sel: SELCAT },
      { at: s(L, 4, 1.1), sel: FN, dx: 120 },
      { at: s(L, 7, 1.0), sel: MAIL, dx: 120 },
      { at: s(L, 8, 0.6), sel: CONSENT },
      { at: s(L, 11, 0.4), sel: SUBMIT, dx: 20 },
    ],
  }),

  // the fee tables and the dispatch time on the PAN introduction page
  N6: (L) => {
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

  // track the application status - nothing is typed and nothing is submitted
  N7: (L) => ({
    url: STATUS, typeUrl: { a: s(L, 0, 0.4), z: s(L, 0, 2.6) }, cursorFrom: s(L, 0, 3.0), hover: false, prep: NEWTAB,
    hl: [
      { a: s(L, 1, 0.6), z: e(L, 1, 0.3), sel: STTITLE, pad: 6 },
      { a: s(L, 2, 0.5), z: s(L, 2, 2.6), sel: STSEL, pad: 4 },
      { a: s(L, 2, 2.7), z: e(L, 2, 0.3), sel: STACK, color: GREEN, pad: 6 },
      { a: s(L, 3, 0.6), z: e(L, 3, 0.4), sel: STSUB, color: RED, pad: 6 },
    ],
    zoom: [
      { a: s(L, 2, 0.5), z: e(L, 2, 0.1), sel: [STSEL, STACK], k: 1.3 },
      { a: s(L, 3, 0.6), z: e(L, 3, 0.1), sel: STSUB, k: 1.3 },
    ],
    cursor: [
      { at: s(L, 2, 0.4), sel: STSEL, dx: 60 },
      { at: s(L, 2, 2.6), sel: STACK, dx: 180 },
      { at: s(L, 3, 0.6), sel: STSUB, dx: 20 },
    ],
  }),
};
