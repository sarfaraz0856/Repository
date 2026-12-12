// "PAN-Aadhaar Link + Link Status" video: choreography on the Income Tax Department's own
// e-Filing pages only. Nothing is typed into a form, nothing is submitted, and no PAN or
// Aadhaar number is ever entered - the live service needs a real PAN, a real Aadhaar and an
// OTP, so every screen of the process is shown from the department's own published
// screenshots inside its Link Aadhaar User Manual.
//   L1 - the e-Filing home page: the Quick Links box and the Link Aadhaar/View Status link.
//   L2 - the Help Centre page for Link Aadhaar: Videos, FAQ and User Manual.
//   L3 - the FAQ tab on that page: the department's own answers 1 to 4.
//   L4 - the user manual: 1. Overview, the two main steps, 2. Prerequisites.
//   L5 - the manual's section 3: paying the Aadhaar-PAN link fee, steps 1 to 10.
//   L6 - the manual's section 4: submitting the link request, post-login and pre-login.
//   L7 - the manual's three scenarios: payment not found, PAN already linked, payment verified.
//   L8 - the manual's sections 5 and 6: View Link Aadhaar Status, pre-login and post-login.
// Line indexes follow script_la.json.
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;

const HOME = 'https://www.incometax.gov.in/iec/foportal/';
const HELP = 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/link-aadhaar';
const UM = 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/link-aadhaar-um';
const GREEN = '#0B7A3E';
const RED = '#C62828';

// new-tab look while the address is typed (plain grey shortcut tiles, no search box)
const NEWTAB = (p) => p.evaluate(() => {
  const c = document.getElementById('ov-cover'); if (!c) return;
  c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px"><div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#f1f3f4"></div><div style="width:60px;height:8px;border-radius:4px;background:#f1f3f4"></div></div>').join('')}</div></div>`;
});

// the pages lazy-load their images, so walk the whole page once and come back to the top
const PRELOAD = async (p) => {
  await NEWTAB(p);
  await p.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 70)); }
    window.scrollTo(0, 0);
  });
  await p.waitForTimeout(2500);
  await p.evaluate(() => window.scrollTo(0, 0));
};

// L1 - home page
const QL = 'h1:has-text("Quick Links")';
const TILE = 'a:has-text("Link Aadhaar/View Status") >> nth=0';

// L2 - help centre page
const HTITLE = 'h1:has-text("Link Aadhaar")';
const TVID = 'a.panel-title:has-text("Videos")';
const TFAQ = 'a.panel-title:has-text("FAQ")';
const TUM = 'a.panel-title:has-text("User Manual")';

// L3 - the FAQ accordion on the help centre page (one answer open at a time)
const FQ = (t) => `h3.faqfield-question:has-text("${t}")`;
const FA = (t) => `h3.faqfield-question:has-text("${t}") + div`;
const Q1 = 'Who needs to link Aadhaar and PAN';
const Q2 = 'For whom is Aadhaar-PAN linkage not compulsory';
const Q3 = 'How to link Aadhaar and PAN';
const Q4 = 'What will happen if I';
const AP = (k) => `${FA(Q1)} > p >> nth=${k}`;

// L4..L8 - the user manual. "Step 1:" repeats in sections 3, 4, 5 and 6, so the step
// paragraphs are picked by position; the screenshots are picked by their file names.
// the step paragraphs in DOM order, as (step number, nth occurrence of that number)
const SEQ = [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0],
  [1, 1], [2, 1], [1, 2], [2, 2], [3, 1], [4, 1], [5, 1], [6, 1],
  [1, 3], [1, 4], [2, 3], [3, 2], [1, 5], [2, 4], [3, 3], [1, 6], [2, 5]];
const ST = (k) => `p:has-text("Step ${SEQ[k][0]}:") >> nth=${SEQ[k][1]}`;
const IM = (f) => `img[src*="${f}"]`;
const OVER = 'h3:has-text("1. Overview")';
const TWO = 'p:has-text("There are two main steps for linking Aadhaar with PAN")';
const POST = 'p:has-text("Post link Aadhaar with PAN you can check the status")';
const PRE = 'h3:has-text("2. Prerequisites")';
const SEC3 = 'h3:has-text("3. How to make payment")';
const POSTPAY = 'p:has-text("Post payment of fee, you can link your Aadhaar")';
const SEC4 = 'h3:has-text("4. How to Submit")';
const BOTH = 'p:has-text("link request can be made both in the Post login")';
const PAYV = 'p:has-text("payment details will be verified")';
const SC1 = 'p:has-text("Scenario 1:")';
const SC2 = 'p:has-text("Scenario 2:")';
const SC3 = 'p:has-text("Scenario 3:")';
const NOTE1 = 'p:has-text("wait for 4-5 working days")';
const JAO = 'p:has-text("Jurisdictional Assessing Officer")';
const AOL = 'p:has-text("know your JAO")';
const SEC5 = 'h3:has-text("5. View Link Aadhaar Status (Pre-Login)")';
const SEC6 = 'h3:has-text("6. View Link Aadhaar Status (Post-Login)")';
const MSG = 'p:has-text("On successful validation, a message will be displayed") >> nth=0';
const INPROG = 'p:has-text("If the Aadhaar-PAN link is in progress")';
const SUCC = 'p:has-text("If the Aadhaar-PAN linking is successful")';
const UIDAIN = 'li:has-text("pending with UIDAI")';

module.exports = {
  // the e-Filing home page: Quick Links, and the Link Aadhaar/View Status link inside it
  L1: (L) => ({
    url: HOME, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 1.2), sel: QL, frac: 0.22 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: TILE, frac: 0.40 },
    ],
    hl: [
      { a: s(L, 1, 1.4), z: e(L, 1, 0.3), sel: QL, pad: 8 },
      { a: s(L, 2, 1.2), z: e(L, 3, 0.3), sel: TILE, color: GREEN, pad: 6 },
    ],
    zoom: [
      { a: s(L, 2, 1.2), z: e(L, 3, 0.1), sel: TILE, k: 1.6 },
    ],
    cursor: [
      { at: s(L, 1, 1.3), sel: QL, dx: 60 },
      { at: s(L, 2, 1.1), sel: TILE, dx: 20 },
    ],
  }),

  // the Help Centre page for Link Aadhaar
  L2: (L) => ({
    url: HELP, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: TUM, frac: 0.52 },
    ],
    hl: [
      { a: s(L, 1, 0.6), z: e(L, 1, 0.3), sel: HTITLE, color: GREEN },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: [TVID, TUM] },
      { a: s(L, 3, 0.6), z: e(L, 3, 0.3), sel: [TVID, TFAQ] },
      { a: s(L, 4, 0.6), z: e(L, 4, 0.3), sel: TUM, color: GREEN, pad: 4 },
    ],
    zoom: [
      { a: s(L, 2, 1.2), z: e(L, 3, 0.1), sel: [TVID, TUM], k: 1.2 },
    ],
    cursor: [
      { at: s(L, 3, 0.5), sel: TFAQ, dx: 120 },
      { at: s(L, 4, 0.5), sel: TUM, dx: 90 },
    ],
  }),

  // the FAQ tab - the department's own answers, nothing typed and nothing submitted
  L3: (L) => ({
    url: HELP, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    actions: [
      { at: s(L, 0, 3.1), click: TFAQ, wait: 1400 },
      { at: s(L, 6, 0.3), click: FQ(Q2), wait: 900 },
      { at: s(L, 7, 0.3), click: FQ(Q3), wait: 900 },
      { at: s(L, 8, 0.3), click: FQ(Q4), wait: 900 },
    ],
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 0.9), sel: FQ(Q1), frac: 0.30 },
      { a: s(L, 2, -0.2), z: s(L, 2, 0.9), sel: AP(0), frac: 0.34 },
      { a: s(L, 4, -0.2), z: s(L, 4, 0.9), sel: AP(1), frac: 0.34 },
      { a: s(L, 5, -0.2), z: s(L, 5, 0.9), sel: AP(2), frac: 0.34 },
      { a: s(L, 6, -1.5), z: s(L, 6, -0.4), sel: FQ(Q2), frac: 0.22 },
      { a: s(L, 7, -1.5), z: s(L, 7, -0.4), sel: FQ(Q3), frac: 0.22 },
      { a: s(L, 8, -1.5), z: s(L, 8, -0.4), sel: FQ(Q4), frac: 0.22 },
    ],
    hl: [
      { a: s(L, 0, 3.7), z: e(L, 0, 0.3), sel: TFAQ, color: GREEN },
      { a: s(L, 1, 1.0), z: e(L, 1, 0.3), sel: FQ(Q1) },
      { a: s(L, 2, 1.0), z: e(L, 3, 0.3), sel: AP(0), color: GREEN },
      { a: s(L, 4, 1.0), z: e(L, 4, 0.3), sel: AP(1), color: GREEN },
      { a: s(L, 5, 1.0), z: s(L, 6, -1.7), sel: AP(2), color: GREEN },
      { a: s(L, 6, 1.9), z: s(L, 7, -1.7), sel: FA(Q2), color: GREEN },
      { a: s(L, 7, 1.9), z: s(L, 8, -1.7), sel: FA(Q3), color: GREEN },
      { a: s(L, 8, 1.9), z: e(L, 8, 0.3), sel: FA(Q4), color: RED },
    ],
    zoom: [
      { a: s(L, 4, 1.0), z: e(L, 4, 0.2), sel: AP(1), k: 1.35 },
      { a: s(L, 7, 1.9), z: s(L, 8, -1.8), sel: FA(Q3), k: 1.35 },
    ],
    cursor: [
      { at: s(L, 6, 0.1), sel: FQ(Q2), dx: 60 },
      { at: s(L, 7, 0.1), sel: FQ(Q3), dx: 60 },
      { at: s(L, 8, 0.1), sel: FQ(Q4), dx: 60 },
    ],
  }),

  // the user manual: overview, the two main steps, and the prerequisites
  L4: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: TWO, frac: 0.30 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: POST, frac: 0.32 },
      { a: s(L, 5, -0.2), z: s(L, 5, 1.0), sel: PRE, frac: 0.28 },
    ],
    hl: [
      { a: s(L, 0, 2.6), z: e(L, 0, 0.3), sel: OVER },
      { a: s(L, 1, 1.0), z: e(L, 1, 0.3), sel: OVER, color: GREEN },
      { a: s(L, 2, 1.2), z: e(L, 3, 0.3), sel: TWO, color: GREEN },
      { a: s(L, 4, 1.2), z: e(L, 4, 0.3), sel: POST, color: GREEN },
      { a: s(L, 5, 1.2), z: e(L, 5, 0.3), sel: PRE, color: GREEN },
    ],
    zoom: [
      { a: s(L, 2, 1.2), z: e(L, 3, 0.1), sel: TWO, k: 1.3 },
      { a: s(L, 5, 1.2), z: e(L, 5, 0.1), sel: PRE, k: 1.25 },
    ],
    cursor: [
      { at: s(L, 2, 1.1), sel: TWO, dx: 200 },
      { at: s(L, 5, 1.1), sel: PRE, dx: 160 },
    ],
  }),

  // section 3: paying the Aadhaar-PAN link fee, steps 1 to 10
  L5: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 0, 2.2), z: s(L, 0, 3.4), sel: SEC3, frac: 0.22 },
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: ST(0), frac: 0.18 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: IM('image%20%2827%29'), frac: 0.26 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: ST(1), frac: 0.16 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: ST(2), frac: 0.16 },
      { a: s(L, 5, -0.2), z: s(L, 5, 1.0), sel: ST(3), frac: 0.16 },
      { a: s(L, 6, -0.2), z: s(L, 6, 1.0), sel: ST(4), frac: 0.16 },
      { a: s(L, 7, -0.2), z: s(L, 7, 1.0), sel: ST(5), frac: 0.16 },
      { a: s(L, 8, -0.2), z: s(L, 8, 1.0), sel: ST(6), frac: 0.16 },
      { a: s(L, 9, -0.2), z: s(L, 9, 1.0), sel: ST(7), frac: 0.16 },
      { a: s(L, 10, -0.2), z: s(L, 10, 1.0), sel: ST(8), frac: 0.16 },
      { a: s(L, 11, -0.2), z: s(L, 11, 1.0), sel: IM('Screenshot%209'), frac: 0.24 },
      { a: s(L, 12, -0.2), z: s(L, 12, 1.0), sel: ST(9), frac: 0.16 },
      { a: s(L, 13, -0.2), z: s(L, 13, 1.0), sel: POSTPAY, frac: 0.30 },
    ],
    hl: [
      { a: s(L, 0, 3.6), z: e(L, 0, 0.3), sel: SEC3 },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: ST(0), color: GREEN },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: ST(1), color: GREEN },
      { a: s(L, 4, 1.2), z: e(L, 4, 0.3), sel: ST(2), color: GREEN },
      { a: s(L, 5, 1.2), z: e(L, 5, 0.3), sel: ST(3), color: GREEN },
      { a: s(L, 6, 1.2), z: e(L, 6, 0.3), sel: ST(4), color: GREEN },
      { a: s(L, 7, 1.2), z: e(L, 7, 0.3), sel: ST(5), color: GREEN },
      { a: s(L, 8, 1.2), z: e(L, 8, 0.3), sel: ST(6), color: GREEN },
      { a: s(L, 9, 1.2), z: e(L, 9, 0.3), sel: ST(7), color: GREEN },
      { a: s(L, 10, 1.2), z: e(L, 10, 0.3), sel: ST(8), color: GREEN },
      { a: s(L, 12, 1.2), z: e(L, 12, 0.3), sel: ST(9), color: GREEN },
      { a: s(L, 13, 1.2), z: e(L, 13, 0.3), sel: POSTPAY },
    ],
    zoom: [
      { a: s(L, 4, 1.2), z: e(L, 4, 0.1), sel: ST(2), k: 1.3 },
      { a: s(L, 10, 1.2), z: e(L, 10, 0.1), sel: ST(8), k: 1.25 },
    ],
    cursor: [
      { at: s(L, 1, 1.1), sel: ST(0), dx: 200 },
      { at: s(L, 10, 1.1), sel: ST(8), dx: 220 },
    ],
  }),

  // section 4: submitting the link request, post-login and pre-login
  L6: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 0, 2.2), z: s(L, 0, 3.4), sel: SEC4, frac: 0.20 },
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: BOTH, frac: 0.26 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: ST(10), frac: 0.18 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: ST(11), frac: 0.16 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: ST(12), frac: 0.18 },
      { a: s(L, 5, -0.2), z: s(L, 5, 0.8), sel: ST(13), frac: 0.16 },
      { a: s(L, 5, 2.7), z: s(L, 5, 3.5), sel: ST(14), frac: 0.16 },
      { a: s(L, 6, -0.2), z: s(L, 6, 1.0), sel: PAYV, frac: 0.26 },
      { a: s(L, 7, -0.2), z: s(L, 7, 1.0), sel: ST(15), frac: 0.16 },
      { a: s(L, 8, -0.2), z: s(L, 8, 1.0), sel: ST(16), frac: 0.16 },
      { a: s(L, 9, -0.2), z: s(L, 9, 1.0), sel: ST(17), frac: 0.16 },
    ],
    hl: [
      { a: s(L, 0, 3.6), z: e(L, 0, 0.3), sel: SEC4 },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: BOTH, color: GREEN },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: ST(10), color: GREEN },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: ST(11), color: GREEN },
      { a: s(L, 4, 1.2), z: e(L, 4, 0.3), sel: ST(12), color: GREEN },
      { a: s(L, 5, 1.0), z: s(L, 5, 2.6), sel: ST(13), color: GREEN },
      { a: s(L, 5, 3.7), z: e(L, 5, 0.3), sel: ST(14), color: GREEN },
      { a: s(L, 6, 1.2), z: e(L, 6, 0.3), sel: PAYV, color: GREEN },
      { a: s(L, 7, 1.2), z: e(L, 7, 0.3), sel: ST(15), color: GREEN },
      { a: s(L, 8, 1.2), z: e(L, 8, 0.3), sel: ST(16), color: GREEN },
      { a: s(L, 9, 1.2), z: e(L, 9, 0.3), sel: ST(17), color: GREEN },
    ],
    zoom: [
      { a: s(L, 6, 1.2), z: e(L, 6, 0.1), sel: PAYV, k: 1.3 },
      { a: s(L, 8, 1.2), z: e(L, 8, 0.1), sel: ST(16), k: 1.25 },
    ],
    cursor: [
      { at: s(L, 4, 1.1), sel: ST(12), dx: 220 },
      { at: s(L, 9, 1.1), sel: ST(17), dx: 200 },
    ],
  }),

  // the three scenarios the manual describes
  L7: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 0, 2.2), z: s(L, 0, 3.4), sel: SC1, frac: 0.20 },
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: SC1, frac: 0.22 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: ST(18), frac: 0.20 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: IM('Picture25_16'), frac: 0.26 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: NOTE1, frac: 0.28 },
      { a: s(L, 5, -0.2), z: s(L, 5, 1.0), sel: SC2, frac: 0.24 },
      { a: s(L, 6, -0.2), z: s(L, 6, 1.0), sel: JAO, frac: 0.28 },
      { a: s(L, 7, -0.2), z: s(L, 7, 1.0), sel: AOL, frac: 0.28 },
      { a: s(L, 8, -0.2), z: s(L, 8, 1.0), sel: SC3, frac: 0.24 },
    ],
    hl: [
      { a: s(L, 0, 3.6), z: e(L, 0, 0.3), sel: SC1 },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: SC1, color: RED },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: ST(18), color: RED },
      { a: s(L, 4, 1.2), z: e(L, 4, 0.3), sel: NOTE1, color: GREEN },
      { a: s(L, 5, 1.2), z: e(L, 5, 0.3), sel: SC2, color: RED },
      { a: s(L, 6, 1.2), z: e(L, 6, 0.3), sel: JAO, color: GREEN },
      { a: s(L, 7, 1.2), z: e(L, 7, 0.3), sel: AOL, color: GREEN },
      { a: s(L, 8, 1.2), z: e(L, 8, 0.3), sel: SC3, color: GREEN },
    ],
    zoom: [
      { a: s(L, 4, 1.2), z: e(L, 4, 0.1), sel: NOTE1, k: 1.35 },
      { a: s(L, 8, 1.2), z: e(L, 8, 0.1), sel: SC3, k: 1.25 },
    ],
    cursor: [
      { at: s(L, 4, 1.1), sel: NOTE1, dx: 180 },
      { at: s(L, 6, 1.1), sel: JAO, dx: 200 },
    ],
  }),

  // sections 5 and 6: View Link Aadhaar Status, pre-login and post-login
  L8: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 0, 2.2), z: s(L, 0, 3.4), sel: SEC5, frac: 0.20 },
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: ST(22), frac: 0.18 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: ST(23), frac: 0.16 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: ST(24), frac: 0.16 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: MSG, frac: 0.26 },
      { a: s(L, 5, -0.2), z: s(L, 5, 1.0), sel: INPROG, frac: 0.24 },
      { a: s(L, 6, -0.2), z: s(L, 6, 1.0), sel: SEC6, frac: 0.20 },
      { a: s(L, 7, -0.2), z: s(L, 7, 1.0), sel: ST(26), frac: 0.18 },
      { a: s(L, 8, -0.2), z: s(L, 8, 1.0), sel: UIDAIN, frac: 0.28 },
    ],
    hl: [
      { a: s(L, 0, 3.6), z: e(L, 0, 0.3), sel: SEC5 },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: ST(22), color: GREEN },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: ST(23), color: GREEN },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: ST(24), color: GREEN },
      { a: s(L, 4, 1.2), z: e(L, 4, 0.3), sel: MSG, color: GREEN },
      { a: s(L, 5, 1.2), z: e(L, 5, 0.3), sel: [INPROG, SUCC], color: GREEN },
      { a: s(L, 6, 1.2), z: e(L, 6, 0.3), sel: [SEC6, ST(25)] },
      { a: s(L, 7, 1.2), z: e(L, 7, 0.3), sel: ST(26), color: GREEN },
      { a: s(L, 8, 1.2), z: e(L, 8, 0.3), sel: UIDAIN, color: GREEN },
    ],
    zoom: [
      { a: s(L, 3, 1.2), z: e(L, 3, 0.1), sel: ST(24), k: 1.3 },
      { a: s(L, 8, 1.2), z: e(L, 8, 0.1), sel: UIDAIN, k: 1.35 },
    ],
    cursor: [
      { at: s(L, 1, 1.1), sel: ST(22), dx: 220 },
      { at: s(L, 8, 1.1), sel: UIDAIN, dx: 180 },
    ],
  }),
};
