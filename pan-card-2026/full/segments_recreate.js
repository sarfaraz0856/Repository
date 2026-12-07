// Choreography for the RECREATED after-token screens (see recreate.js). Fictional applicant; nothing is submitted.
const RC = require('./recreate.js');
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const URL = 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html';
const show = (name, extra) => async (p) => { await p.evaluate((n) => window.__rc.show(n), name); if (extra) await p.evaluate(extra); };
const prepFor = (name, extra) => async (p) => { await p.evaluate(RC); await show(name, extra)(p); };
const sel = (id, label) => ({ click: id, fake: true, run: (p) => p.selectOption(id, { label }) });
const ev = (fn) => (p) => p.evaluate(fn);
const NEXT = '#b_next';

module.exports = {
  T1: (L) => ({
    url: URL, prep: prepFor('token'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 7', 'Token Number'] }],
    hl: [{ a: 0.6, z: e(L, 0, 0.2), sel: 'div:has-text("Congratulations!") >> nth=-1' }, { a: s(L, 1, 1.4), z: e(L, 1, 0.5), sel: '#tok_continue' }],
    calls: [{ a: s(L, 1, 0.2), z: e(L, 1, 0.5), sel: '#tok_continue', pos: 'right', cls: 'g', html: 'Token number note kar lein' }],
    actions: [{ at: e(L, 1, 0.1), click: '#tok_continue' }],
    cursor: [{ at: 0.4, sel: 'div:has-text("Congratulations!") >> nth=-1', dx: 300 }, { at: s(L, 1, 1.2), sel: '#tok_continue' }],
  }),

  T2: (L) => ({
    url: URL, prep: prepFor('mode'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 8', 'Submission Mode'] }],
    scrolls: [{ a: s(L, 5, 0), z: s(L, 5, 0.9), sel: '#c1', frac: 0.35 }],
    hl: [
      { a: 0.6, z: e(L, 0, 0.2), sel: '.light-bg >> nth=0' },
      { a: s(L, 1, 0.1), z: e(L, 1, 0.2), sel: 'label:has(#m1)' },
      { a: s(L, 2, 0.1), z: e(L, 2, 0.2), sel: 'label:has(#m2)' },
      { a: s(L, 3, 0.1), z: e(L, 3, 0.2), sel: 'label:has(#m3)' },
      { a: s(L, 4, 0.1), z: e(L, 4, 0.3), sel: 'label:has(#m2)', color: '#0B7A3E' },
      { a: s(L, 5, 1.0), z: e(L, 5, 0.5), sel: ['label:has(#c1)', 'label:has(#c2)'] },
    ],
    calls: [{ a: s(L, 5, 3.0), z: e(L, 5, 0.6), sel: '#feebox', pos: 'below', ox: 300, cls: 'g', html: 'Physical PAN ₹101 • sirf e-PAN ₹66' }],
    actions: [
      { at: s(L, 4, 0.9), click: '#m2' },
      { at: s(L, 5, 2.4), click: '#c1', run: ev(() => window.__rc.showEl('feebox')) },
    ],
    cursor: [
      { at: 0.4, sel: 'label:has(#m1)', dx: 300 }, { at: s(L, 1, 0), sel: 'label:has(#m1)', dx: 120 }, { at: s(L, 2, 0), sel: 'label:has(#m2)', dx: 120 },
      { at: s(L, 3, 0), sel: 'label:has(#m3)', dx: 120 }, { at: s(L, 4, 0.2), sel: '#m2' }, { at: s(L, 5, 1.2), sel: '#c1' },
    ],
  }),

  T3: (L) => ({
    url: URL, hover: false,
    prep: prepFor('mode', () => { document.getElementById('m2').checked = true; document.getElementById('c1').checked = true; window.__rc.showEl('feebox'); }),
    steps: [{ at: 0.2, v: ['STEP 9', 'Personal Details'] }],
    scrolls: [
      { a: 0.15, z: 0.25, sel: '#aad4', frac: 0.4 },
      { a: s(L, 2, 0), z: s(L, 2, 0.8), sel: '#f_l', frac: 0.4 },
      { a: s(L, 3, 0), z: s(L, 3, 0.8), sel: '#pp1', frac: 0.5 },
    ],
    type: [
      { at: s(L, 0, 0.7), sel: '#aad4', text: '4521', gap: 0.12, blur: true },
      { at: s(L, 0, 2.0), sel: '#aadname', text: 'AMIT KUMAR VERMA', gap: 0.07 },
      { at: s(L, 2, 1.0), sel: '#f_l', text: 'VERMA', gap: 0.09 },
      { at: s(L, 2, 2.1), sel: '#f_f', text: 'RAJESH', gap: 0.09 },
      { at: s(L, 2, 3.2), sel: '#f_m', text: 'KUMAR', gap: 0.09 },
    ],
    actions: [
      { at: s(L, 1, 0.8), ...sel('#title', 'Shri') },
      { at: s(L, 1, 2.3), click: '#g1' },
      { at: s(L, 3, 1.4), click: '#pp1' },
      { at: e(L, 3, 0.1), click: NEXT },
    ],
    hl: [{ a: s(L, 3, 0.9), z: s(L, 3, 2.6), sel: ['label:has(#pp1)', 'label:has(#pp2)'] }, { a: s(L, 3, 2.8), z: e(L, 3, 0.5), sel: NEXT }],
    calls: [{ a: s(L, 0, 2.2), z: e(L, 0, 0.3), sel: '#aadname', pos: 'below', cls: 'g', html: 'Bilkul Aadhaar jaisa naam' }],
    cursor: [{ at: 0.3, sel: '#aad4' }, { at: s(L, 1, 0.2), sel: '#title' }, { at: s(L, 1, 1.7), sel: '#g1' }, { at: s(L, 3, 0.8), sel: '#pp1' }, { at: s(L, 3, 2.6), sel: NEXT }],
  }),

  T4: (L) => ({
    url: URL, prep: prepFor('contact'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 10', 'Contact & Address'] }],
    scrolls: [
      { a: s(L, 1, 0), z: s(L, 1, 0.8), sel: '#a1', frac: 0.4 },
      { a: s(L, 3, 0), z: s(L, 3, 0.8), sel: '#mob', frac: 0.45 },
    ],
    actions: [
      { at: s(L, 0, 1.3), click: '#si1' },
      { at: s(L, 2, 0.7), ...sel('#st', 'BIHAR') },
      { at: e(L, 3, 0.1), click: NEXT },
    ],
    type: [
      { at: s(L, 1, 1.0), sel: '#a1', text: '24', gap: 0.1 },
      { at: s(L, 1, 1.7), sel: '#a2', text: 'SHANTI NIWAS', gap: 0.05 },
      { at: s(L, 1, 2.9), sel: '#a3', text: 'MAIN ROAD', gap: 0.05 },
      { at: s(L, 1, 3.9), sel: '#a4', text: 'RAJENDRA NAGAR', gap: 0.05 },
      { at: s(L, 1, 5.2), sel: '#a5', text: 'PATNA', gap: 0.07 },
      { at: s(L, 2, 2.0), sel: '#pin', text: '800016', gap: 0.09 },
    ],
    hl: [
      { a: s(L, 0, 2.6), z: e(L, 0, 0.3), sel: 'label:has(#si6)' },
      { a: s(L, 3, 0.9), z: s(L, 3, 2.8), sel: ['#mob', '#em'] },
      { a: s(L, 3, 3.0), z: e(L, 3, 0.5), sel: NEXT },
    ],
    cursor: [{ at: 0.4, sel: '#si1' }, { at: s(L, 0, 2.5), sel: '#si6' }, { at: s(L, 2, 0.1), sel: '#st' }, { at: s(L, 3, 0.9), sel: '#mob', dx: 120 }, { at: s(L, 3, 2.8), sel: NEXT }],
  }),

  T5: (L) => ({
    url: URL, prep: prepFor('ao'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 11', 'AO Code'] }],
    actions: [
      { at: s(L, 0, 2.6), click: '#aoc1', run: ev(() => window.__rc.showEl('aosel')) },
      { at: s(L, 1, 0.6), ...sel('#aost', 'BIHAR') },
      { at: s(L, 1, 2.0), click: '#aocity', fake: true, run: async (p) => { await p.selectOption('#aocity', { label: 'PATNA' }); await p.evaluate(() => window.__rc.showEl('aotbl')); } },
      { at: s(L, 2, 2.2), click: '#aor2', run: ev(() => { [['ao1', 'BRP'], ['ao2', 'W'], ['ao3', '52'], ['ao4', '2']].forEach(([i, v]) => { const x = document.getElementById(i); x.value = v; x.style.filter = 'blur(4px)'; }); }) },
      { at: e(L, 2, 0.1), click: NEXT },
    ],
    scrolls: [{ a: s(L, 2, 0), z: s(L, 2, 0.8), sel: '#aor2', frac: 0.6 }, { a: s(L, 2, 2.6), z: s(L, 2, 3.2), y: 0 }],
    hl: [
      { a: 0.6, z: s(L, 0, 2.2), sel: ['#ao1', '#ao2', '#ao3', '#ao4'] },
      { a: s(L, 2, 0.9), z: s(L, 2, 3.0), sel: '#aotbl' },
      { a: s(L, 2, 3.2), z: e(L, 2, 0.4), sel: ['#ao1', '#ao2', '#ao3', '#ao4'], color: '#0B7A3E' },
    ],
    calls: [{ a: s(L, 2, 3.4), z: e(L, 2, 0.4), sel: '#ao4', pos: 'below', ox: -260, cls: 'g', html: 'AO Code apne aap bhar gaya' }],
    cursor: [{ at: 0.4, sel: '#ao1' }, { at: s(L, 0, 2.0), sel: '#aoc1' }, { at: s(L, 1, 0.1), sel: '#aost' }, { at: s(L, 1, 1.5), sel: '#aocity' }, { at: s(L, 2, 1.2), sel: '#aor2' }, { at: e(L, 2, -0.6), sel: NEXT }],
  }),

  T6: (L) => ({
    url: URL, prep: prepFor('docs'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 12', 'Documents'] }],
    actions: [
      { at: s(L, 0, 1.8), ...sel('#poi', 'AADHAAR Card issued by the Unique Identification Authority of India') },
      { at: s(L, 0, 3.4), ...sel('#poa', 'AADHAAR Card issued by the Unique Identification Authority of India') },
      { at: s(L, 1, 2.2), ...sel('#pdob', 'Matriculation certificate or mark sheet of recognised board') },
      { at: s(L, 2, 1.0), ...sel('#decl', 'HIMSELF / HERSELF') },
      { at: s(L, 3, 1.2), click: '#upP', run: ev(() => window.__rc.file('upP', 'photo.jpg')) },
      { at: s(L, 3, 2.8), click: '#upS', run: ev(() => window.__rc.file('upS', 'signature.jpg')) },
      { at: s(L, 4, 0.8), click: '#upD', run: ev(() => window.__rc.file('upD', 'documents.pdf')) },
      { at: e(L, 4, 0.1), click: NEXT },
    ],
    type: [{ at: s(L, 2, 2.6), sel: '#place', text: 'PATNA', gap: 0.09 }],
    scrolls: [{ a: s(L, 3, 0), z: s(L, 3, 0.8), sel: '#upP', frac: 0.45 }],
    hl: [{ a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: '#pdob' }, { a: s(L, 4, 2.2), z: e(L, 4, 0.5), sel: NEXT }],
    calls: [{ a: s(L, 1, 0.5), z: e(L, 1, 0.3), sel: '#pdob', pos: 'below', ox: -200, html: 'Yahan Aadhaar nahi chalta<small>10th marksheet / Passport / DL / Voter ID</small>' }],
    cursor: [{ at: 0.4, sel: '#poi' }, { at: s(L, 0, 2.6), sel: '#poa' }, { at: s(L, 1, 0.3), sel: '#pdob' }, { at: s(L, 2, 0.2), sel: '#decl' }, { at: s(L, 3, 0.7), sel: '#upP' }, { at: s(L, 3, 2.2), sel: '#upS' }, { at: s(L, 4, 0.2), sel: '#upD' }, { at: s(L, 4, 2.0), sel: NEXT }],
  }),

  T7: (L) => ({
    url: URL, prep: prepFor('preview'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 13', 'Preview & Payment'] }],
    scrolls: [
      { a: s(L, 0, 0.6), z: s(L, 0, 2.6), sel: NEXT, frac: 0.75 },
      { a: s(L, 1, 1.6), z: s(L, 1, 2.3), sel: '#terms', frac: 0.6 },
    ],
    actions: [
      { at: e(L, 0, 0.05), click: NEXT },
      { at: s(L, 1, -0.2), run: show('pay') },
      { at: s(L, 1, 0.9), click: '#pm2' },
      { at: s(L, 1, 2.8), click: '#terms' },
      { at: e(L, 2, 0.05), click: NEXT },
      { at: s(L, 3, -0.2), run: show('gateway') },
      { at: s(L, 4, -0.2), run: show('receipt') },
      { at: e(L, 4, 0.1), click: NEXT },
    ],
    hl: [
      { a: s(L, 0, 2.8), z: e(L, 0, 0.0), sel: NEXT },
      { a: s(L, 2, 0.2), z: s(L, 2, 2.2), sel: 'tr:has-text("Total amount payable")', color: '#0B7A3E' },
      { a: s(L, 2, 2.4), z: e(L, 2, 0.0), sel: NEXT },
      { a: s(L, 3, 0.3), z: s(L, 3, 1.4), sel: '#gw1' }, { a: s(L, 3, 1.4), z: s(L, 3, 2.3), sel: '#gw2' }, { a: s(L, 3, 2.3), z: e(L, 3, 0.2), sel: '#gw3' },
      { a: s(L, 4, 0.3), z: s(L, 4, 2.0), sel: 'tr:has-text("Transaction Status")', color: '#0B7A3E' },
      { a: s(L, 4, 2.2), z: e(L, 4, 0.4), sel: NEXT },
    ],
    calls: [{ a: s(L, 2, 0.5), z: s(L, 2, 2.2), sel: 'tr:has-text("Total amount payable")', pos: 'below', ox: 200, cls: 'g', html: '₹101 + ₹5.90 e-Sign = ₹106.90' }],
    cursor: [
      { at: 0.4, x: 700, y: 420 }, { at: s(L, 0, 2.6), sel: NEXT },
      { at: s(L, 1, -0.2), sel: '#pm2' }, { at: s(L, 1, 2.2), sel: '#terms' }, { at: s(L, 2, 0.3), sel: 'tr:has-text("Total amount payable")', dx: 300 }, { at: s(L, 2, 2.2), sel: NEXT },
      { at: s(L, 3, -0.2), sel: '#gw1', dx: 80 }, { at: s(L, 3, 1.4), sel: '#gw2', dx: 80 }, { at: s(L, 3, 2.3), sel: '#gw3', dx: 80 },
      { at: s(L, 4, -0.2), sel: 'tr:has-text("Transaction Status")', dx: 300 }, { at: s(L, 4, 2.0), sel: NEXT },
    ],
  }),

  T8: (L) => ({
    url: URL, prep: prepFor('auth'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 14', 'Aadhaar OTP, e-Sign & Acknowledgement'] }],
    actions: [
      { at: s(L, 0, 2.6), click: '#ac_ok' },
      { at: e(L, 0, 0.05), click: NEXT },
      { at: s(L, 1, -0.2), run: show('otp') },
      { at: e(L, 1, 0.05), click: NEXT },
      { at: s(L, 2, -0.2), run: show('esign') },
      { at: s(L, 2, 0.6), click: '#b_esign', run: ev(() => window.__rc.showEl('esdlg')) },
      { at: s(L, 2, 1.7), click: '#es_ok' },
      { at: s(L, 2, 2.6), click: '#es_send', run: ev(() => { window.__rc.showEl('es_otp'); window.__rc.showEl('es_ver', 'inline-block'); document.getElementById('es_send').style.display = 'none'; }) },
      { at: s(L, 2, 4.6), click: '#es_ver' },
      { at: s(L, 3, -0.2), run: show('ack') },
    ],
    scrolls: [{ a: s(L, 2, 0.8), z: s(L, 2, 1.4), sel: '#esdlg', frac: 0.3 }],
    type: [
      { at: s(L, 1, 2.2), sel: '#otp', text: '482913', gap: 0.12 },
      { at: s(L, 2, 3.2), sel: '#es_o', text: '739105', gap: 0.1 },
    ],
    hl: [
      { a: s(L, 0, 3.0), z: e(L, 0, 0.0), sel: NEXT },
      { a: s(L, 1, 0.4), z: s(L, 1, 3.2), sel: '#otp' },
      { a: s(L, 3, 1.0), z: e(L, 3, 0.3), sel: 'tr:has-text("Acknowledgement Number")', color: '#0B7A3E' },
      { a: s(L, 4, 0.2), z: e(L, 4, 0.3), sel: 'div:has-text("password protected") >> nth=-1' },
    ],
    calls: [
      { a: s(L, 1, 0.6), z: e(L, 1, 0.0), sel: '#otp', pos: 'right', html: 'OTP kisi ko na batayein' },
      { a: s(L, 4, 0.5), z: e(L, 4, 0.3), sel: '#b_dl', pos: 'right', cls: 'b', html: 'Password = DOB (DDMMYYYY)' },
      { a: s(L, 5, 0.4), z: e(L, 5, 0.6), sel: '#b_dl', pos: 'right', cls: 'g', html: 'PAN card: aam taur par ~2 hafte mein dispatch' },
    ],
    cursor: [
      { at: 0.4, sel: '#ac_ok' }, { at: s(L, 0, 3.0), sel: NEXT },
      { at: s(L, 1, -0.2), sel: '#otp' }, { at: s(L, 1, 3.4), sel: NEXT },
      { at: s(L, 2, -0.2), sel: '#b_esign' }, { at: s(L, 2, 1.1), sel: '#es_ok' }, { at: s(L, 2, 2.1), sel: '#es_send' }, { at: s(L, 2, 4.1), sel: '#es_ver' },
      { at: s(L, 3, -0.2), sel: 'tr:has-text("Acknowledgement Number")', dx: 400 }, { at: s(L, 4, 0.3), sel: '#b_dl' },
    ],
  }),
};
