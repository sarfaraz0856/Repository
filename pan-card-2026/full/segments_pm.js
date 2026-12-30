// "PAN card apply on mobile" video: what happens on the REAL Protean pages, opened in a phone-size browser window.
// Recorded with capture_m.js. Nothing is submitted: the captcha is only highlighted, Submit is only highlighted.
// Times come from the voice timeline: L[i].start / L[i].end of the segment's narration lines.
const IDX = 'https://tinpan.proteantech.in/services/pan/pan-index.html';
const DOCS = 'https://tinpan.proteantech.in/services/pan/documents-form_93-form_94.html';
const APP = 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html';
const AO = 'https://tinpan.proteantech.in/services/pan/pan-aocode.html';

const NOTICE = 'p:has-text("With effect from April 01, 2026")';
const F93 = 'text=Application for allotment of New PAN (Form No. 93 >> nth=0';
const NEVER = 'p:has-text("This form should be used when the applicant has never applied") >> nth=0';
const LINK = (t) => `a:has-text("${t}") >> nth=0`;
const APPLY = 'a:text-is("Apply") >> nth=0';
const ROW = (t, cell) => `tr:has-text("${t}") >> nth=0 >> td >> nth=${cell}`;
const HEAD = (n) => `tr:has-text("Nature of Documents") >> nth=0 >> :nth-child(${n})`;
const TBL = '.table-responsive';
const SUBMIT = 'button:has-text("Submit"), input[value="Submit"]';

module.exports = {
  // the "Apply Online" page of the PAN section
  Z1: (L) => {
    const s = (i, o = 0) => L[i].start + o, e = (i, o = 0) => L[i].end + o;
    return {
      url: IDX, focusStart: 150,
      scrolls: [
        { a: s(2, -1.0), z: s(2, -0.1), sel: NOTICE, frac: 0.2 },
        { a: s(4, 0.3), z: s(4, 1.5), sel: F93, frac: 0.17 },
      ],
      focus: [{ a: 0, z: s(2, -1.0), y: 150 }],
      hl: [
        { a: s(2, 0.2), z: s(4, 0.2), sel: NOTICE },
        { a: s(4, 1.7), z: s(5, 0.1), sel: F93 },
        { a: s(5, 0.3), z: s(7, -0.2), sel: NEVER },
        { a: s(7, 0.3), z: s(7, 1.6), sel: LINK('Read Guidelines') },
        { a: s(7, 1.6), z: s(7, 2.9), sel: LINK('Documents to be Submitted') },
        { a: s(7, 2.9), z: e(7, 0.6), sel: APPLY },
      ],
    };
  },

  // tap "Documents to be Submitted" -> the official list of documents (a wide table: it has to be swiped sideways)
  Z2: (L) => {
    const s = (i, o = 0) => L[i].start + o, e = (i, o = 0) => L[i].end + o;
    const tap = s(0, 3.9);
    return {
      url: IDX, start: { sel: F93, frac: 0.17 }, focusStart: 400,
      actions: [
        { at: tap, tap: LINK('Documents to be Submitted'), fake: true },
        { at: tap + 0.25, goto: DOCS },
      ],
      scrolls: [
        { a: tap + 0.9, z: tap + 1.6, sel: 'text=FORM 93 – FOR INDIVIDUAL', frac: 0.2 },
        { a: s(5, -0.5), z: s(5, 0.6), sel: ROW('Matriculation certificate', 1), frac: 0.5 },
        { a: s(6, -0.5), z: s(6, 0.6), sel: ROW('Electricity bill', 1), frac: 0.34 },
      ],
      hscrolls: [
        { a: s(1, 1.3), z: s(1, 3.0), sel: TBL, x: 2111 },
        { a: s(3, 0.2), z: s(3, 1.4), sel: TBL, x: 2374 },
        { a: s(4, 0.2), z: s(4, 1.6), sel: TBL, x: 0 },
      ],
      hl: [
        { a: s(0, 0.8), z: tap + 0.2, sel: LINK('Documents to be Submitted') },
        { a: tap + 1.7, z: s(1, 1.2), sel: ROW('AADHAAR Card issued', 1) },
        { a: s(1, 3.1), z: s(2, 0), sel: [HEAD(3), HEAD(4)] },
        { a: s(2, 0.2), z: s(3, 0.1), sel: [ROW('AADHAAR Card issued', 2), ROW('AADHAAR Card issued', 3)] },
        { a: s(3, 1.5), z: s(4, 0.1), sel: ROW('AADHAAR Card issued', 4) },
        { a: s(4, 1.7), z: s(5, -0.6), sel: [ROW('Indian Passport;', 1), ROW('Driving licence;', 1), ROW('photo identity card issued by the El', 1)] },
        { a: s(5, 0.7), z: s(6, -0.6), sel: ROW('Matriculation certificate', 1) },
        { a: s(6, 0.7), z: e(6, 0.6), sel: [ROW('Electricity bill', 1), ROW('Bank account statement', 1)] },
      ],
    };
  },

  // tap "Apply" -> the Online PAN application page: application type, name, date of birth, email, mobile, consent.
  // The form is filled with a made-up name; email and mobile are blurred before anything is typed. It is NOT submitted.
  Z3: (L) => {
    const s = (i, o = 0) => L[i].start + o, e = (i, o = 0) => L[i].end + o;
    const tap = s(0, 1.9);
    const NOTE = 'text=If Name as per Aadhaar contains initials';
    const OPT = '.select2-results__option:has-text("Form No. 93")';
    return {
      url: IDX, start: { sel: F93, frac: 0.17 }, focusStart: 430,
      actions: [
        { at: tap, tap: APPLY, fake: true },
        { at: tap + 0.25, goto: APP },
        { at: s(2, 2.4), tap: '.select2-selection >> nth=0' },
        { at: s(3, 3.3), tap: OPT },
        { at: s(8, 2.6), blur: '#email_id2' },
        { at: s(8, 2.6), blur: '#rvContactNo' },
        { at: s(10, 2.2), tap: '#consent' },
      ],
      scrolls: [
        { a: s(1, -0.5), z: s(1, 0.4), sel: 'text=New Application >> nth=0', frac: 0.3 },
        { a: s(2, -0.3), z: s(2, 0.6), sel: '.select2-selection >> nth=0', frac: 0.3 },
        { a: s(4, -0.2), z: s(4, 0.8), sel: '#f_name_end', frac: 0.3 },
        { a: s(5, -0.3), z: s(5, 0.6), sel: NOTE, frac: 0.22 },
        { a: s(7, -0.3), z: s(7, 0.6), sel: '#f_name_end', frac: 0.3 },
        { a: s(8, -0.2), z: s(8, 0.7), sel: '#date_of_birth_reg', frac: 0.26 },
        { a: s(10, -0.3), z: s(10, 0.6), sel: '#consent', frac: 0.3 },
        { a: s(11, -0.3), z: s(11, 0.6), sel: 'text=Validate reCAPTCHA >> nth=0', frac: 0.3 },
      ],
      type: [
        { at: s(4, 1.5), sel: '#f_name_end', text: 'ROHAN', gap: 0.11 },
        { at: s(4, 3.2), sel: '#m_name_end', text: 'KUMAR', gap: 0.11 },
        { at: s(4, 4.9), sel: '#l_name_end', text: 'VERMA', gap: 0.11 },
        { at: s(8, 1.2), sel: '#date_of_birth_reg', text: '15/08/1995', gap: 0.09, esc: true },
        { at: s(8, 3.1), sel: '#email_id2', text: 'name@example.com', gap: 0.08 },
        { at: s(8, 5.2), sel: '#rvContactNo', text: '9000000000', gap: 0.09 },
      ],
      focus: [
        { a: s(3, 0.2), z: s(3, 3.6), sel: OPT },
      ],
      hl: [
        { a: s(0, 0.4), z: tap + 0.2, sel: APPLY },
        { a: tap + 1.0, z: s(1, -0.6), sel: ':is(h1,h2,h3,h4,h5):has-text("Online PAN application") >> nth=0' },
        { a: s(1, 0.5), z: s(2, -0.4), sel: 'text=New Application >> nth=0', pad: 0 },
        { a: s(2, 0.7), z: s(2, 2.6), sel: '.select2-selection >> nth=0' },
        { a: s(3, 0.4), z: s(3, 3.4), sel: OPT, pad: 0 },
        { a: s(3, 3.8), z: s(4, -0.3), sel: '.select2-selection >> nth=0' },
        { a: s(5, 0.7), z: s(7, -0.4), sel: NOTE },
        { a: s(7, 0.7), z: s(8, -0.3), sel: ['#f_name_end', '#m_name_end', '#l_name_end'] },
        { a: s(9, 0.3), z: s(10, -0.4), sel: '#email_id2' },
        { a: s(10, 0.7), z: s(11, -0.4), sel: '#consent', pad: 6 },
        { a: s(11, 0.7), z: s(11, 2.5), sel: 'iframe[src*="recaptcha"] >> nth=0' },
        { a: s(11, 2.6), z: e(12, 0.6), sel: SUBMIT },
      ],
    };
  },

  // the AO code page
  Z4: (L) => {
    const s = (i, o = 0) => L[i].start + o, e = (i, o = 0) => L[i].end + o;
    const LIST = 'ul:has(a:has-text("PAN AO Codes- International Taxation Charge")) >> nth=0';
    return {
      url: AO, focusStart: 150,
      scrolls: [
        { a: 1.0, z: 2.0, sel: 'text=Search Your AO Code >> nth=0', frac: 0.2 },
        { a: s(2, -0.4), z: s(2, 0.6), sel: LIST, frac: 0.3 },
      ],
      focus: [{ a: 0, z: 1.0, y: 150 }],
      hl: [
        { a: 2.1, z: s(1, -0.1), sel: 'text=Search Your AO Code >> nth=0' },
        { a: s(1, 0.2), z: s(2, -0.5), sel: 'p:has-text("It is mandatory for the applicants to mention the AO code")' },
        { a: s(2, 0.7), z: s(3, 0.1), sel: LIST },
        { a: s(3, 0.3), z: s(4, 0.2), sel: [LINK('Other than International Taxation Charge (Mumbai Region)'), LINK('Other than International Taxation Charge (other than Mumbai')] },
      ],
    };
  },
};
