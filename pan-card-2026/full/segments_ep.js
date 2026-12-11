// "Instant e-PAN (free PAN through Aadhaar)" video: choreography on the Income Tax Department's
// own e-Filing pages only. Nothing is typed, nothing is submitted and no Aadhaar number is ever
// entered - the service itself needs a real Aadhaar and DigiLocker login, so the steps are shown
// from the department's own published screenshots inside its Instant E-PAN User Manual.
//   P1 - the e-Filing home page: the Quick Links box and the Instant E-PAN tile.
//   P2 - the Help Centre page for Instant e-PAN: Videos, FAQ and User Manual.
//   P8 - the FAQ tab on that Help Centre page: the department's own answers 1 to 5.
//   P3 - the user manual: 1. Overview, the consent line, 2. Pre-requisites, 3. Step-by-Step Guide.
//   P4 - the manual's steps 1 to 4 (quick link, Get New e-PAN, the five checkboxes, disclaimer).
//   P5 - the manual's steps 5 to 8 (DigiLocker: Aadhaar/VID, OTP, security PIN, Allow).
//   P6 - the manual's steps 9 to 11 (Aadhaar validation, OTP, father's name, I Accept, Submit).
//   P7 - the manual's section 3.2 (Check Status / Download e-PAN).
// Line indexes follow script_ep.json.
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;

const HOME = 'https://www.incometax.gov.in/iec/foportal/';
const HELP = 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/instant-e-pan';
const UM = 'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/instant-e-pan/instant-UM';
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

// P1 - home page
const QL = 'h1:has-text("Quick Links")';
const TILE = 'a:has-text("Instant E-PAN") >> nth=0';

// P2 - help centre page
const HTITLE = 'h1:has-text("Instant e-PAN")';
const HTAG = 'p:has-text("No Waiting, No Worries")';
const TVID = 'a.panel-title:has-text("Videos")';
const TFAQ = 'a.panel-title:has-text("FAQ")';
const TUM = 'a.panel-title:has-text("User Manual")';

// P8 - the FAQ accordion inside the Help Centre page (one answer open at a time)
const FQ = (t) => `h3.faqfield-question:has-text("${t}")`;
const FA = (t) => `h3.faqfield-question:has-text("${t}") + div`;
const Q1 = 'What is Instant e-PAN';
const Q2 = 'Is there any fee';
const Q3 = 'Who is not eligible';
const Q4 = 'What are the prerequisites';
const Q5 = 'How can I apply for new e-PAN';
const MORE = 'button.faq-load-more';

// P3..P7 - the user manual. Step paragraphs repeat in sections 3.1, 3.2 and 3.3, so they are
// picked by position; the step screenshots have stable alt texts ("1", "2", ... "30").
const ST = (n, k = 0) => `p:has-text("Step ${n}:") >> nth=${k}`;
const IM = (a) => `img[alt="${a}"]`;
const TITLE = 'h1:has-text("Instant E-PAN User Manual")';
const OVER = 'h4:has-text("1. Overview")';
const OVP = 'p:has-text("The Instant e-PAN service is available to all Individual taxpayers")';
const DOCP = 'p:has-text("The applicant shall select any one of the prescribed documents")';
const USEP = 'p:has-text("Using Instant e-PAN pre-login service, you can")';
const PRE = 'h4:has-text("2. Pre-requisites")';
const PREP = 'p:has-text("Individual who has not been allotted a PAN")';
const GUIDE = 'h4:has-text("3. Step-by-Step Guide")';
const GEN = 'h4:has-text("3.1 Generate New e-PAN")';
const QLINK = 'p:has-text("In the quick links click")';
const VIDNOTE = 'p:has-text("VID (Virtual ID) is a temporary 16-digit number")';
const PINNOTE = 'p:has-text("DigiLocker Security PIN is a 6-digit code")';
const MULTI = 'p:has-text("You can select multiple documents")';
const ERR1 = 'p:has-text("If your Aadhaar details are not matching")';
const ERR2 = 'p:has-text("If PAN is already allotted and link with the Aadhaar")';
const OTPN = 'p:has-text("OTP will be valid for 15 minutes only") >> nth=0';
const MAILN = 'p:has-text("Linking / Validating email ID")';
const ACKP = 'p:has-text("On successful submission, a success message is displayed")';
const SEC32 = 'h4:has-text("3.2 Check status of pending e-PAN request")';

module.exports = {
  // the e-Filing home page: Quick Links, and the Instant E-PAN tile inside it
  P1: (L) => ({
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

  // the Help Centre page for this service
  P2: (L) => ({
    url: HELP, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: TUM, frac: 0.52 },
    ],
    hl: [
      { a: s(L, 0, 2.6), z: e(L, 0, 0.3), sel: [HTITLE, HTAG], color: GREEN },
      { a: s(L, 1, 0.8), z: e(L, 1, 0.3), sel: [TVID, TUM] },
      { a: s(L, 2, 0.8), z: e(L, 2, 0.3), sel: TUM, color: GREEN, pad: 4 },
    ],
    zoom: [
      { a: s(L, 1, 0.8), z: e(L, 2, 0.1), sel: [TVID, TUM], k: 1.2 },
    ],
    cursor: [
      { at: s(L, 1, 0.7), sel: TFAQ, dx: 120 },
      { at: s(L, 2, 0.7), sel: TUM, dx: 90 },
    ],
  }),

  // the FAQ tab on the Help Centre page - the department's own answers, nothing typed or submitted
  P8: (L) => ({
    url: HELP, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    actions: [
      { at: s(L, 0, 3.1), click: TFAQ, wait: 1400 },
      { at: s(L, 3, 0.3), click: FQ(Q2), wait: 900 },
      { at: s(L, 5, 0.3), click: FQ(Q3), wait: 900 },
      { at: s(L, 7, 0.3), click: FQ(Q4), wait: 900 },
      { at: s(L, 8, 0.3), click: FQ(Q5), wait: 900 },
      { at: s(L, 9, 0.6), click: MORE, wait: 1600 },
    ],
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 0.9), sel: FQ(Q1), frac: 0.30 },
      { a: s(L, 2, -0.2), z: s(L, 2, 0.9), sel: FA(Q1), frac: 0.34 },
      { a: s(L, 3, 0.9), z: s(L, 3, 1.8), sel: FQ(Q2), frac: 0.30 },
      { a: s(L, 5, 0.9), z: s(L, 5, 1.8), sel: FQ(Q3), frac: 0.28 },
      { a: s(L, 7, 0.9), z: s(L, 7, 1.8), sel: FQ(Q4), frac: 0.28 },
      { a: s(L, 8, 0.9), z: s(L, 8, 1.8), sel: FQ(Q5), frac: 0.30 },
      { a: s(L, 9, 1.8), z: s(L, 9, 2.7), sel: MORE, frac: 0.45 },
    ],
    hl: [
      { a: s(L, 0, 3.7), z: e(L, 0, 0.3), sel: TFAQ, color: GREEN },
      { a: s(L, 1, 1.0), z: e(L, 1, 0.3), sel: FQ(Q1) },
      { a: s(L, 2, 1.0), z: e(L, 2, 0.3), sel: FA(Q1), color: GREEN },
      { a: s(L, 3, 1.9), z: e(L, 3, 0.3), sel: FQ(Q2) },
      { a: s(L, 4, 0.3), z: e(L, 4, 0.3), sel: FA(Q2), color: GREEN },
      { a: s(L, 5, 1.9), z: e(L, 5, 0.3), sel: FQ(Q3) },
      { a: s(L, 6, 0.3), z: e(L, 6, 0.3), sel: FA(Q3), color: RED },
      { a: s(L, 7, 1.9), z: e(L, 7, 0.3), sel: FA(Q4), color: GREEN },
      { a: s(L, 8, 1.9), z: e(L, 8, 0.3), sel: FA(Q5), color: GREEN },
      { a: s(L, 9, 2.8), z: e(L, 9, 0.3), sel: MORE },
    ],
    zoom: [
      { a: s(L, 4, 0.3), z: e(L, 4, 0.2), sel: FA(Q2), k: 1.45 },
      { a: s(L, 6, 0.3), z: e(L, 6, 0.2), sel: FA(Q3), k: 1.2 },
    ],
    cursor: [
      { at: s(L, 3, 0.1), sel: FQ(Q2), dx: 60 },
      { at: s(L, 5, 0.1), sel: FQ(Q3), dx: 60 },
      { at: s(L, 9, 0.4), sel: MORE, dx: 0 },
    ],
  }),

  // the user manual: overview, consent, pre-requisites, and the start of the guide
  P3: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: OVP, frac: 0.30 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: DOCP, frac: 0.28 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: PRE, frac: 0.26 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: GUIDE, frac: 0.30 },
    ],
    hl: [
      { a: s(L, 0, 2.6), z: e(L, 0, 0.3), sel: [TITLE, OVER] },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: OVP, color: GREEN },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: USEP, color: GREEN },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: [PRE, PREP], color: GREEN },
      { a: s(L, 4, 1.2), z: e(L, 4, 0.3), sel: [GUIDE, GEN] },
    ],
    zoom: [
      { a: s(L, 1, 1.2), z: e(L, 1, 0.1), sel: OVP, k: 1.25 },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.1), sel: [PRE, PREP], k: 1.25 },
    ],
    cursor: [
      { at: s(L, 1, 1.1), sel: OVP, dx: 220 },
      { at: s(L, 3, 1.1), sel: PREP, dx: 180 },
    ],
  }),

  // steps 1 to 4, each with the department's own screenshot
  P4: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 0, -0.2), z: s(L, 0, 1.2), sel: ST(1), frac: 0.16 },
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: ST(2), frac: 0.18 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: IM(3), frac: 0.22 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: ST(3), frac: 0.18 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: IM('new1'), frac: 0.22 },
      { a: s(L, 6, -0.2), z: s(L, 6, 1.0), sel: ST(4), frac: 0.18 },
    ],
    hl: [
      { a: s(L, 0, 2.6), z: e(L, 0, 0.3), sel: [ST(1), QLINK], color: GREEN },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: ST(2), color: GREEN },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: ST(3), color: GREEN },
      { a: s(L, 6, 1.2), z: e(L, 6, 0.3), sel: ST(4), color: GREEN },
    ],
    zoom: [
      { a: s(L, 0, 1.6), z: e(L, 0, 0.1), sel: IM(2), fit: true },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.1), sel: IM(3), fit: true },
      { a: s(L, 2, 1.0), z: e(L, 2, 0.1), sel: IM(3), fit: true },
      { a: s(L, 4, 0.6), z: e(L, 5, 0.1), sel: IM('new1'), fit: true },
      { a: s(L, 6, 1.4), z: e(L, 6, 0.1), sel: IM('new2'), fit: true },
    ],
    cursor: [
      { at: s(L, 1, 1.1), sel: ST(2), dx: 200 },
      { at: s(L, 3, 1.1), sel: ST(3), dx: 200 },
    ],
  }),

  // steps 5 to 8 - the DigiLocker part
  P5: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 0, -0.2), z: s(L, 0, 1.4), sel: ST(5, 0), frac: 0.18 },
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: ST(6), frac: 0.18 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: ST(7), frac: 0.18 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: ST(8), frac: 0.18 },
      { a: s(L, 5, -0.2), z: s(L, 5, 1.0), sel: MULTI, frac: 0.26 },
    ],
    hl: [
      { a: s(L, 0, 2.6), z: e(L, 0, 0.3), sel: ST(5, 0), color: GREEN },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: ST(6), color: GREEN },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: ST(7), color: GREEN },
      { a: s(L, 3, 1.2), z: e(L, 4, 0.3), sel: ST(8), color: GREEN },
      { a: s(L, 5, 1.2), z: e(L, 7, 0.3), sel: MULTI, color: GREEN },
    ],
    zoom: [
      { a: s(L, 0, 1.8), z: e(L, 0, 0.1), sel: IM(7), fit: true },
      { a: s(L, 1, 1.4), z: e(L, 1, 0.1), sel: IM(8), fit: true },
      { a: s(L, 2, 1.4), z: e(L, 2, 0.1), sel: IM(9), fit: true },
      { a: s(L, 3, 1.4), z: e(L, 4, 0.1), sel: IM(10), fit: true },
      { a: s(L, 5, 1.4), z: e(L, 7, 0.1), sel: MULTI, k: 1.3 },
    ],
    cursor: [
      { at: s(L, 1, 1.1), sel: ST(6), dx: 200 },
      { at: s(L, 3, 1.1), sel: ST(8), dx: 220 },
    ],
  }),

  // steps 9 to 11 - Aadhaar validation, OTP, father's name and Submit
  P6: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 0, -0.2), z: s(L, 0, 1.2), sel: ST(9), frac: 0.18 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: ERR1, frac: 0.22 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: ERR2, frac: 0.22 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: ST(10), frac: 0.18 },
      { a: s(L, 5, -0.2), z: s(L, 5, 1.0), sel: ST(11), frac: 0.18 },
      { a: s(L, 7, -0.2), z: s(L, 7, 1.0), sel: MAILN, frac: 0.26 },
    ],
    hl: [
      { a: s(L, 0, 2.6), z: e(L, 1, 0.3), sel: ST(9), color: GREEN },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: ERR1, color: RED },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: ERR2, color: RED },
      { a: s(L, 4, 1.2), z: e(L, 4, 0.3), sel: ST(10), color: GREEN },
      { a: s(L, 5, 1.2), z: e(L, 6, 0.3), sel: ST(11), color: GREEN },
      { a: s(L, 7, 1.2), z: e(L, 7, 0.3), sel: MAILN, color: GREEN },
    ],
    zoom: [
      { a: s(L, 0, 1.6), z: e(L, 1, 0.1), sel: IM(13), fit: true },
      { a: s(L, 2, 1.4), z: e(L, 2, 0.1), sel: IM(14), fit: true },
      { a: s(L, 3, 1.4), z: e(L, 3, 0.1), sel: IM(15), fit: true },
      { a: s(L, 4, 1.4), z: e(L, 4, 0.1), sel: IM(16), fit: true },
      { a: s(L, 5, 1.4), z: e(L, 6, 0.1), sel: IM(17), fit: true },
    ],
    cursor: [
      { at: s(L, 1, 1.1), sel: ST(9), dx: 240 },
      { at: s(L, 5, 1.1), sel: ST(11), dx: 220 },
    ],
  }),

  // section 3.2 - check the status and download the e-PAN
  P7: (L) => ({
    url: UM, typeUrl: { a: s(L, 0, 0.1), z: s(L, 0, 1.8) }, cursorFrom: s(L, 0, 2.2), hover: false, prep: PRELOAD,
    scrolls: [
      { a: s(L, 0, -0.2), z: s(L, 0, 1.4), sel: SEC32, frac: 0.18 },
      { a: s(L, 1, -0.2), z: s(L, 1, 1.0), sel: ST(1, 1), frac: 0.18 },
      { a: s(L, 2, -0.2), z: s(L, 2, 1.0), sel: ST(2, 1), frac: 0.18 },
      { a: s(L, 3, -0.2), z: s(L, 3, 1.0), sel: ST(3, 1), frac: 0.18 },
      { a: s(L, 4, -0.2), z: s(L, 4, 1.0), sel: ST(4, 1), frac: 0.18 },
      { a: s(L, 5, -0.2), z: s(L, 5, 1.0), sel: ST(5, 1), frac: 0.18 },
    ],
    hl: [
      { a: s(L, 0, 2.6), z: e(L, 0, 0.3), sel: SEC32, color: GREEN },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: ST(1, 1), color: GREEN },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: ST(2, 1), color: GREEN },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: ST(3, 1), color: GREEN },
      { a: s(L, 4, 1.2), z: e(L, 4, 0.3), sel: ST(4, 1), color: GREEN },
      { a: s(L, 5, 1.2), z: e(L, 6, 0.3), sel: ST(5, 1), color: GREEN },
    ],
    zoom: [
      { a: s(L, 2, 1.4), z: e(L, 2, 0.1), sel: IM(22), fit: true },
      { a: s(L, 3, 1.4), z: e(L, 3, 0.1), sel: IM(23), fit: true },
      { a: s(L, 4, 1.4), z: e(L, 4, 0.1), sel: IM(24), fit: true },
      { a: s(L, 5, 1.4), z: e(L, 6, 0.1), sel: IM(25), fit: true },
    ],
    cursor: [
      { at: s(L, 2, 1.1), sel: ST(2, 1), dx: 240 },
      { at: s(L, 5, 1.1), sel: ST(5, 1), dx: 220 },
    ],
  }),
};
