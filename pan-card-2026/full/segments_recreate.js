// v3 choreography for the RECREATED after-token screens (see recreate.js) + the opening search illustration.
// Fictional applicant; nothing is submitted. Line indexes follow script_v3.json.
const RC = require('./recreate.js');
const { panz } = require('./zoomhelp.js');
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off; // start of comma-chunk k of line i
const URL = 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html';
const show = (name, extra) => async (p) => { await p.evaluate((n) => window.__rc.show(n), name); if (extra) await p.evaluate(extra); };
const prepFor = (name, extra) => async (p) => { await p.evaluate(RC); await show(name, extra)(p); };
const ev = (fn, arg) => (p) => p.evaluate(fn, arg);
// visible dropdown: open at t0, pick option idx at t1
const dd = (id, idx, t0, t1) => [
  { at: t0, click: '#' + id, fake: true, run: ev((i) => window.__rc.open(i), id) },
  { at: t1, click: `#${id}_o${idx}`, dx: 70, fake: true, run: ev(([i, k]) => window.__rc.pick(i, k), [id, idx]) },
];
const NEXT = '#b_next';

module.exports = {
  // Neutral search illustration (not any real search engine): where to apply from.
  S: (L) => ({
    url: 'about:blank', urlShown: 'NSDL PAN card apply online', typeUrl: { a: s(L, 0, 1.0), z: s(L, 0, 3.2) }, hover: false,
    prep: (p) => p.evaluate(() => {
      document.body.style.cssText = 'margin:0;background:#fff;font-family:Inter,Arial,sans-serif';
      document.body.insertAdjacentHTML('afterbegin', `
        <div style="padding:26px 0 0 150px;width:760px">
          <div style="display:flex;gap:26px;font-size:14px;color:#5f6368;border-bottom:1px solid #ebebeb;padding:0 14px"><span style="color:#1a73e8;border-bottom:3px solid #1a73e8;padding-bottom:9px;font-weight:600">All</span><span>Images</span><span>Videos</span><span>News</span></div>
          <div style="font-size:13px;color:#70757a;padding:12px 14px 0">About 1,20,000 results</div>
          <div id="res" style="margin-top:8px">
            <div id="r1" style="padding:12px 14px;border-radius:10px"><div style="font-size:13px;color:#202124">tinpan.proteantech.in › services › pan</div><div style="font-size:20px;color:#1a0dab;margin:3px 0">Apply for PAN Card Online – Protean (formerly NSDL e-Gov)</div><div style="font-size:14px;color:#4d5156">Apply for a new PAN, track status, changes or correction and reprint of PAN card – Tax Information Network of Income Tax Department.</div></div>
            <div id="r2" style="padding:12px 14px;border-radius:10px;margin-top:8px"><div style="font-size:13px;color:#202124"><b>Sponsored</b> · pan-card-agent-service.example</div><div style="font-size:20px;color:#1a0dab;margin:3px 0">PAN Card in 2 Days – Apply Through Our Agents</div><div style="font-size:14px;color:#4d5156">Extra service charges apply. Not a government website.</div></div>
            <div id="r3" style="padding:12px 14px;border-radius:10px;margin-top:8px"><div style="font-size:13px;color:#202124">incometax.gov.in</div><div style="font-size:20px;color:#1a0dab;margin:3px 0">Income Tax Department – e-Filing Portal</div><div style="font-size:14px;color:#4d5156">Official portal of the Income Tax Department, Government of India.</div></div>
            <div style="padding:12px 14px;border-radius:10px;margin-top:8px"><div style="font-size:13px;color:#202124">tin.tin.proteantech.in › pantan</div><div style="font-size:20px;color:#1a0dab;margin:3px 0">Track PAN Application Status – Protean</div><div style="font-size:14px;color:#4d5156">Check the status of your PAN application with the 15 digit acknowledgement number.</div></div>
          </div>
        </div>`);
      // new-tab look while the query is typed in the address bar (like Chrome's omnibox)
      const nt = () => {
        const c = document.getElementById('ov-cover'), lk = document.querySelector('#ov-addr .bar > span');
        if (!c || !lk) return setTimeout(nt, 40);
        lk.textContent = '🔍';
        c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px;font-family:Inter,Arial,sans-serif">
          <div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#f1f3f4"></div><div style="width:60px;height:8px;border-radius:4px;background:#f1f3f4"></div></div>').join('')}</div></div>`;
      };
      nt();
    }),
    steps: [{ at: 0.2, v: ['START', 'Kahan se apply karein'] }],
    actions: [{ at: e(L, 2, 0.15), click: '#r1', fake: true, dx: 200 }],
    hl: [
      { a: s(L, 1, 0.2), z: e(L, 1, 0.2), sel: '#r1', color: '#0B7A3E' },
      { a: s(L, 2, 0.2), z: s(L, 2, 3.4), sel: '#r1', color: '#0B7A3E' },
      { a: s(L, 2, 3.4), z: e(L, 2, 0.1), sel: '#r2' },
    ],
    calls: [
      { a: s(L, 1, 0.4), z: e(L, 1, 0.2), sel: '#r1', pos: 'right', cls: 'g', html: 'NSDL = Protean<small>Naam badla hai, site wahi hai</small>' },
      { a: s(L, 2, 0.6), z: s(L, 2, 3.4), sel: '#r1', pos: 'right', cls: 'g', html: 'Official: proteantech.in' },
      { a: s(L, 2, 3.6), z: e(L, 2, 0.1), sel: '#r2', pos: 'right', html: 'Agent / fake site se bachein' },
    ],
    zoom: [{ a: s(L, 2, 0.3), z: e(L, 2, 0.0), sel: '#r2', k: 1.25 }],
    cursorStart: { x: 620, y: 330 }, cursor: [{ at: 0.3, x: 330, y: 24 }, { at: s(L, 1, 0.2), sel: '#r1', dx: 200 }, { at: s(L, 2, 3.4), sel: '#r2', dx: 200 }, { at: e(L, 2, -0.6), sel: '#r1', dx: 200 }],
  }),

  T1: (L) => ({
    url: URL, prep: prepFor('token'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 7', 'Token Number'] }],
    hl: [{ a: 0.6, z: e(L, 1, 0.2), sel: 'div:has-text("Congratulations!") >> nth=-1' }, { a: s(L, 2, 1.4), z: e(L, 2, 0.5), sel: '#tok_continue' }],
    calls: [{ a: s(L, 1, 0.3), z: e(L, 1, 0.2), sel: '#tok_continue', pos: 'right', cls: 'b', html: 'Token email par bhi aata hai' }, { a: s(L, 2, 0.2), z: e(L, 2, 0.5), sel: '#tok_continue', pos: 'right', cls: 'g', html: 'Token number note kar lein' }],
    zoom: [{ a: 0.8, z: e(L, 0, 0.2), sel: 'div:has-text("Congratulations!") >> nth=-1', k: 1.3 }],
    actions: [{ at: e(L, 2, 0.1), click: '#tok_continue' }],
    cursor: [{ at: 0.4, sel: 'div:has-text("Congratulations!") >> nth=-1', dx: 300 }, { at: s(L, 2, 1.2), sel: '#tok_continue' }],
  }),

  T2: (L) => ({
    url: URL, prep: prepFor('mode'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 8', 'Submission Mode'] }],
    scrolls: [{ a: s(L, 6, 0), z: s(L, 6, 0.9), sel: '#c1', frac: 0.35 }],
    hl: [
      { a: 0.6, z: e(L, 0, 0.2), sel: '.light-bg >> nth=0' },
      { a: s(L, 1, 0.1), z: e(L, 1, 0.2), sel: 'label:has(#m1)' },
      { a: s(L, 2, 0.1), z: e(L, 2, 0.2), sel: 'label:has(#m2)' },
      { a: s(L, 3, 0.1), z: e(L, 3, 0.2), sel: 'label:has(#m3)' },
      { a: s(L, 4, 0.1), z: e(L, 4, 0.2), sel: ['label:has(#m1)', 'label:has(#m2)'] },
      { a: s(L, 5, 0.1), z: e(L, 5, 0.3), sel: 'label:has(#m2)', color: '#0B7A3E' },
      { a: s(L, 6, 1.0), z: e(L, 6, 0.3), sel: ['label:has(#c1)', 'label:has(#c2)'] },
      { a: s(L, 7, 0.1), z: e(L, 7, 0.4), sel: 'label:has(#c2)' },
    ],
    calls: [
      { a: s(L, 4, 0.4), z: e(L, 4, 0.2), sel: 'label:has(#m3)', pos: 'below', ox: 120, html: 'Aadhaar se mobile link hona chahiye<small>OTP usi number par aata hai</small>' },
      { a: s(L, 6, 3.0), z: e(L, 6, 0.3), sel: '#feebox', pos: 'below', ox: 300, cls: 'g', html: 'Physical PAN ₹101 • only e-PAN ₹66' },
      { a: s(L, 7, 0.4), z: e(L, 7, 0.4), sel: '#feebox', pos: 'below', ox: 300, cls: 'b', html: 'e-PAN email par hi aata hai' },
    ],
    zoom: [{ a: s(L, 1, 0.1), z: e(L, 3, 0.1), sel: 'label:has(#m2)', k: 1.3 }, { a: s(L, 6, 2.6), z: e(L, 7, 0.2), sel: '#feebox', k: 1.25 }],
    actions: [
      { at: s(L, 5, 0.9), click: '#m2' },
      { at: s(L, 6, 2.4), click: '#c1', run: ev(() => window.__rc.showEl('feebox')) },
    ],
    cursor: [
      { at: 0.4, sel: 'label:has(#m1)', dx: 300 }, { at: s(L, 1, 0), sel: 'label:has(#m1)', dx: 120 }, { at: s(L, 2, 0), sel: 'label:has(#m2)', dx: 120 },
      { at: s(L, 3, 0), sel: 'label:has(#m3)', dx: 120 }, { at: s(L, 4, 0), sel: 'label:has(#m1)', dx: 200 }, { at: s(L, 5, 0.2), sel: '#m2' }, { at: s(L, 6, 1.2), sel: '#c1' }, { at: s(L, 7, 0.2), sel: 'label:has(#c2)', dx: 150 },
    ],
  }),

  T3: (L) => ({
    url: URL, hover: false,
    prep: prepFor('mode', () => { document.getElementById('m2').checked = true; document.getElementById('c1').checked = true; window.__rc.showEl('feebox'); }),
    steps: [{ at: 0.2, v: ['STEP 9', 'Personal Details'] }],
    scrolls: [
      { a: 0.15, z: 0.25, sel: '#aad4', frac: 0.4 },
      { a: s(L, 3, 0), z: s(L, 3, 0.8), sel: '#f_l', frac: 0.4 },
      { a: s(L, 6, 0), z: s(L, 6, 0.8), sel: '#pp1', frac: 0.5 },
    ],
    type: [
      { at: s(L, 0, 0.7), sel: '#aad4', text: '4521', gap: 0.12 },
      { at: s(L, 0, 2.0), sel: '#aadname', text: 'AMIT KUMAR VERMA', gap: 0.07 },
      { at: c(L, 3, 1, 0.1), sel: '#f_l', text: 'VERMA', gap: 0.09 },
      { at: (c(L, 3, 1) + c(L, 3, 2)) / 2, sel: '#f_f', text: 'RAJESH', gap: 0.09 },
      { at: c(L, 3, 2, 0.4), sel: '#f_m', text: 'KUMAR', gap: 0.09 },
    ],
    actions: [
      ...dd('title', 1, s(L, 2, 0.5), s(L, 2, 1.5)),
      { at: s(L, 2, 2.6), click: '#g1' },
      { at: s(L, 6, 3.2), click: '#pp1' },
      { at: e(L, 6, 0.1), click: NEXT },
    ],
    hl: [
      { a: s(L, 1, 0.1), z: e(L, 1, 0.3), sel: '#aadname', color: '#0B7A3E' },
      { a: c(L, 3, 1, 0.0), z: (c(L, 3, 1) + c(L, 3, 2)) / 2, sel: '#f_l', color: '#0B7A3E' },
      { a: (c(L, 3, 1) + c(L, 3, 2)) / 2, z: c(L, 3, 2, 0.3), sel: '#f_f', color: '#0B7A3E' },
      { a: c(L, 3, 2, 0.3), z: e(L, 3, 0.3), sel: '#f_m', color: '#0B7A3E' },
      { a: s(L, 4, 0.1), z: e(L, 4, 0.3), sel: ['#f_l', '#f_f', '#f_m'] },
      { a: s(L, 5, 0.1), z: e(L, 5, 0.3), sel: ['#mo_l', '#mo_f', '#mo_m'] },
      { a: s(L, 6, 0.9), z: e(L, 6, -1.9), sel: ['label:has(#pp1)', 'label:has(#pp2)'] }, { a: e(L, 6, -1.7), z: e(L, 6, 0.5), sel: NEXT },
    ],
    calls: [
      { a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: '#aadname', pos: 'below', cls: 'g', html: 'Ekdum Aadhaar jaisa naam<small>Spelling mein ek bhi mistake nahi</small>' },
      { a: s(L, 4, 0.3), z: e(L, 4, 0.3), sel: '#f_m', pos: 'below', ox: -260, html: 'Married ladies bhi father ka naam likhein' },
      { a: s(L, 5, 0.3), z: e(L, 5, 0.3), sel: '#mo_m', pos: 'below', ox: -200, cls: 'b', html: "Mother's name optional hai" },
      { a: s(L, 6, 1.1), z: e(L, 6, -1.9), sel: 'label:has(#pp2)', pos: 'right', cls: 'b', html: 'Yahi naam PAN card par print hoga' },
    ],
    zoom: [
      ...panz(1.3, [[s(L, 0, 0.5), '#aad4'], [s(L, 0, 1.8), '#aadname']], e(L, 1, 0.1)),
      ...panz(1.25, [[s(L, 3, 0.9), '#f_l'], [(c(L, 3, 1) + c(L, 3, 2)) / 2 - 0.1, '#f_f'], [c(L, 3, 2, 0.3), '#f_m']], e(L, 3, 0.2)),
    ],
    cursor: [{ at: 0.3, sel: '#aad4' }, { at: s(L, 1, 0.1), sel: '#aadname', dx: 260 }, { at: s(L, 2, 0.1), sel: '#title' }, { at: s(L, 2, 2.0), sel: '#g1' }, { at: s(L, 4, 0.1), sel: '#f_f', dx: 150 }, { at: s(L, 5, 0.1), sel: '#mo_f', dx: 100 }, { at: s(L, 6, 0.8), sel: '#pp1' }, { at: e(L, 6, -1.9), sel: NEXT }],
  }),

  T4: (L) => ({
    url: URL, prep: prepFor('contact'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 10', 'Contact & Address'] }],
    scrolls: [
      { a: s(L, 2, 0), z: s(L, 2, 0.8), sel: '#a1', frac: 0.4 },
      { a: s(L, 5, 0), z: s(L, 5, 0.8), sel: '#mob', frac: 0.45 },
    ],
    actions: [
      { at: s(L, 0, 1.3), click: '#si1' },
      { at: s(L, 1, 1.4), click: '#ac1' },
      ...dd('st', 1, s(L, 4, 0.4), s(L, 4, 1.3)),
      { at: e(L, 5, 0.1), click: NEXT },
    ],
    type: [
      { at: s(L, 2, 1.0), sel: '#a1', text: '24', gap: 0.1 },
      { at: s(L, 2, 1.7), sel: '#a2', text: 'SHANTI NIWAS', gap: 0.05 },
      { at: s(L, 2, 2.9), sel: '#a3', text: 'MAIN ROAD', gap: 0.05 },
      { at: s(L, 2, 3.9), sel: '#a4', text: 'RAJENDRA NAGAR', gap: 0.05 },
      { at: s(L, 2, 5.2), sel: '#a5', text: 'PATNA', gap: 0.07 },
      { at: s(L, 4, 2.3), sel: '#pin', text: '800016', gap: 0.09 },
    ],
    hl: [
      { a: s(L, 0, 2.6), z: e(L, 0, 0.3), sel: 'label:has(#si6)' },
      { a: s(L, 1, 0.2), z: e(L, 1, 0.3), sel: ['label:has(#ac1)', 'label:has(#ac2)'] },
      { a: s(L, 3, 0.1), z: e(L, 3, 0.3), sel: ['#a1', '#a2', '#a3', '#a4', '#a5'], color: '#0B7A3E' },
      { a: s(L, 5, 0.9), z: s(L, 5, 2.8), sel: ['#mob', '#em'] },
      { a: s(L, 5, 3.0), z: e(L, 5, 0.5), sel: NEXT },
    ],
    calls: [{ a: s(L, 3, 0.3), z: e(L, 3, 0.3), sel: '#a4', pos: 'below', cls: 'g', html: 'Address proof jaisa hi address likhein' }],
    zoom: [{ a: s(L, 0, 0.4), z: e(L, 1, 0.1), sel: '#si3', k: 1.25 }, ...panz(1.25, [[s(L, 2, 0.9), '#a1'], [s(L, 2, 2.7), '#a3'], [s(L, 2, 3.85), '#a4'], [s(L, 2, 5.0), '#a5']], e(L, 2, 0.3))],
    cursor: [{ at: 0.4, sel: '#si1' }, { at: s(L, 0, 2.5), sel: '#si6' }, { at: s(L, 1, 0.6), sel: '#ac1' }, { at: s(L, 3, 0.1), sel: '#a4', dx: 150 }, { at: s(L, 4, 0.0), sel: '#st' }, { at: s(L, 5, 0.9), sel: '#mob', dx: 120 }, { at: s(L, 5, 2.8), sel: NEXT }],
  }),

  // lines: 0 AO=assessing officer, 1 four parts, 2 Indian citizens, 3 state/city, 4 list appears, 5 area code PTN, 6 W/C,
  //        7 each office: area/income/alphabet, 8 example ward 4(1), 9 pick by your initial, 10 choose -> boxes fill, 11 ask IT office
  T5: (L) => ({
    url: URL, prep: prepFor('ao'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 11', 'AO Code'] }],
    actions: [
      { at: s(L, 2, 1.8), click: '#aoc1', run: ev(() => window.__rc.showEl('aosel')) },
      ...dd('aost', 1, s(L, 3, 0.3), s(L, 3, 1.0)),
      { at: s(L, 3, 1.7), click: '#aocity', fake: true, run: ev(() => window.__rc.open('aocity')) },
      { at: s(L, 3, 2.5), click: '#aocity_o1', dx: 40, fake: true, run: ev(() => { window.__rc.pick('aocity', 1); window.__rc.showEl('aotbl'); }) },
      { at: s(L, 10, 1.6), click: '#aor4', run: ev(() => { [['ao1', 'PTN'], ['ao2', 'W'], ['ao3', '24'], ['ao4', '1']].forEach(([i, v]) => { document.getElementById(i).value = v; }); }) },
      { at: e(L, 11, 0.1), click: NEXT },
    ],
    scrolls: [{ a: s(L, 2, 2.1), z: s(L, 2, 2.9), sel: '#aost', frac: 0.42 }, { a: s(L, 4, 0), z: s(L, 4, 0.8), sel: '#aotbl', frac: 0.3 }, { a: s(L, 10, 2.4), z: s(L, 10, 3.0), y: 0 }, { a: s(L, 11, 0), z: s(L, 11, 0.6), sel: NEXT, frac: 0.75 }],
    hl: [
      { a: s(L, 1, 0.1), z: e(L, 1, 0.3), sel: ['#ao1', '#ao2', '#ao3', '#ao4'] },
      { a: s(L, 2, 3.0), z: s(L, 3, 0.25), sel: ['#aost', '#aocity'] },
      { a: s(L, 4, 0.9), z: e(L, 4, 0.2), sel: '#aotbl' },
      { a: s(L, 5, 0.1), z: e(L, 5, 0.2), sel: ['#aor1_c0', '#aor2_c0', '#aor3_c0', '#aor4_c0'], pad: 6 },
      { a: s(L, 6, 0.1), z: e(L, 6, 0.2), sel: ['#aor1_c1', '#aor2_c1', '#aor3_c1', '#aor4_c1'], pad: 6 },
      { a: s(L, 7, 0.1), z: e(L, 8, 0.2), sel: [1, 2, 3, 4].map((n) => `tr:has(#aor${n}) >> td >> nth=1`), pad: 3 },
      { a: s(L, 9, 0.1), z: e(L, 9, 0.3), sel: 'tr:has(#aor4)', color: '#0B7A3E' },
      { a: s(L, 10, 3.1), z: e(L, 10, 0.4), sel: ['#ao1', '#ao2', '#ao3', '#ao4'], color: '#0B7A3E' },
      { a: s(L, 11, 0.2), z: e(L, 11, 0.5), sel: NEXT },
    ],
    calls: [
      { a: s(L, 0, 0.6), z: e(L, 0, 0.3), sel: '#ao2', pos: 'below', cls: 'b', html: 'AO = Assessing Officer<small>Aapke area ka Income Tax office</small>' },
      { a: s(L, 5, 0.3), z: e(L, 5, 0.2), sel: '#aotbl', pos: 'above', ox: 380, cls: 'b', html: 'Area Code: PTN = Patna' },
      { a: s(L, 6, 0.3), z: e(L, 6, 0.2), sel: '#aotbl', pos: 'above', ox: 380, cls: 'b', html: 'AO Type: W = Ward • C = Circle' },
      { a: s(L, 8, 0.3), z: e(L, 8, 0.2), sel: '#aotbl', pos: 'above', ox: 300, cls: 'b', html: 'Apni city / area ka naam dhoondhiye' },
      { a: s(L, 9, 0.3), z: e(L, 9, 0.3), sel: '#aotbl', pos: 'above', ox: 300, cls: 'g', html: 'District Patna → Ward 4(1)<small>AO Code: PTN / W / 24 / 1</small>' },
      { a: s(L, 10, 3.3), z: e(L, 10, 0.4), sel: '#ao4', pos: 'below', ox: -260, cls: 'g', html: 'AO Code apne aap bhar gaya' },
    ],
    zoom: [{ a: s(L, 1, 0.1), z: e(L, 1, 0.1), sel: '.row:has(#ao1)', k: 1.18 }, { a: s(L, 5, 0.0), z: e(L, 9, 0.1), sel: 'tr:has(#aor1)', k: 1.22 }],
    cursor: [
      { at: 0.4, sel: '#ao1' }, { at: s(L, 1, 0.1), sel: '#ao3' }, { at: s(L, 2, 1.0), sel: '#aoc1' }, { at: s(L, 3, 0.0), sel: '#aost' }, { at: s(L, 3, 1.3), sel: '#aocity' },
      { at: s(L, 4, 0.9), sel: '#aotbl', dx: 300 }, { at: s(L, 5, 0.1), sel: '#aor2_c0' }, { at: s(L, 6, 0.1), sel: '#aor2_c1' }, { at: s(L, 7, 0.1), sel: 'tr:has(#aor1) >> td >> nth=1', dx: 160 },
      { at: s(L, 8, 0.3), sel: 'tr:has(#aor3) >> td >> nth=1', dx: 160 }, { at: s(L, 9, 0.1), sel: 'tr:has(#aor4) >> td >> nth=1', dx: 160 }, { at: s(L, 10, 0.8), sel: '#aor4' }, { at: e(L, 10, 0.1), sel: NEXT },
    ],
  }),

  // lines: 0 three dropdowns, 1 open POI + options, 2 choose aadhaar, 3 open POA + options, 4 choose aadhaar, 5 open DOB (no aadhaar),
  //        6 choose marksheet/passport, 7 same copy to upload, 8 declaration + place
  T6: (L) => ({
    url: URL, prep: prepFor('docs'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 12', 'Documents'] }],
    actions: [
      { at: s(L, 1, 0.7), click: '#poi', fake: true, run: ev(() => window.__rc.open('poi')) },
      { at: s(L, 1, 2.2), run: ev(() => window.__rc.hover('poi', 1)) }, { at: s(L, 1, 3.2), run: ev(() => window.__rc.hover('poi', 2)) },
      { at: s(L, 1, 4.0), run: ev(() => window.__rc.hover('poi', 3)) }, { at: s(L, 1, 5.0), run: ev(() => window.__rc.hover('poi', 4)) }, { at: s(L, 1, 5.9), run: ev(() => window.__rc.hover('poi', 5)) },
      { at: s(L, 2, 2.2), run: ev(() => window.__rc.hover('poi', 1)) },
      { at: e(L, 2, -0.2), click: '#poi_o1', dx: 70, fake: true, run: ev(() => window.__rc.pick('poi', 1)) },
      { at: s(L, 3, 0.9), click: '#poa', fake: true, run: ev(() => window.__rc.open('poa')) },
      { at: s(L, 3, 3.2), run: ev(() => window.__rc.hover('poa', 7)) }, { at: s(L, 3, 4.4), run: ev(() => window.__rc.hover('poa', 11)) }, { at: s(L, 3, 5.5), run: ev(() => window.__rc.hover('poa', 5)) },
      { at: s(L, 4, 0.6), run: ev(() => window.__rc.hover('poa', 1)) },
      { at: e(L, 4, -0.2), click: '#poa_o1', dx: 70, fake: true, run: ev(() => window.__rc.pick('poa', 1)) },
      { at: s(L, 5, 0.9), click: '#pdob', fake: true, run: ev(() => window.__rc.open('pdob')) },
      { at: s(L, 6, 1.5), run: ev(() => window.__rc.hover('pdob', 5)) }, { at: s(L, 6, 3.2), run: ev(() => window.__rc.hover('pdob', 4)) },
      { at: e(L, 6, -0.3), click: '#pdob_o4', dx: 70, fake: true, run: ev(() => window.__rc.pick('pdob', 4)) },
      ...dd('decl', 1, s(L, 8, 0.6), s(L, 8, 1.5)),
    ],
    scrolls: [{ a: 0.15, z: 0.25, sel: '#poi', frac: 0.35 }],
    type: [{ at: s(L, 8, 2.8), sel: '#place', text: 'PATNA', gap: 0.09 }],
    hl: [
      { a: s(L, 0, 0.6), z: e(L, 0, 0.2), sel: ['#poi', '#poa', '#pdob'] },
      { a: s(L, 5, 1.2), z: e(L, 5, 0.2), sel: '#rc-list' },
      { a: s(L, 7, 0.1), z: e(L, 7, 0.3), sel: ['#poi', '#poa', '#pdob'], color: '#0B7A3E' },
    ],
    calls: [
      { a: s(L, 5, 1.6), z: e(L, 5, 0.2), sel: '#pdob', pos: 'left', html: 'Is list mein Aadhaar nahi hai<small>Aadhaar DOB proof nahi maana jaata</small>' },
      { a: s(L, 7, 0.3), z: e(L, 7, 0.3), sel: '#poa', pos: 'below', cls: 'g', html: 'Jo chuna, usi ki copy upload hogi' },
    ],
    zoom: [{ a: s(L, 1, 1.0), z: e(L, 2, -0.3), sel: '#poi_o4', k: 1.35 }, { a: s(L, 3, 1.2), z: e(L, 4, -0.3), sel: '#poa_o7', k: 1.3 }, { a: s(L, 5, 1.2), z: e(L, 6, -0.4), sel: '#pdob_o5', k: 1.3 }],
    cursor: [
      { at: 0.4, sel: '#poi' }, { at: s(L, 1, 2.0), sel: '#poi_o1', dx: 70 }, { at: s(L, 1, 3.0), sel: '#poi_o2', dx: 70 }, { at: s(L, 1, 3.8), sel: '#poi_o3', dx: 70 }, { at: s(L, 1, 4.8), sel: '#poi_o4', dx: 70 }, { at: s(L, 1, 5.7), sel: '#poi_o5', dx: 70 },
      { at: s(L, 2, 2.0), sel: '#poi_o1', dx: 70 }, { at: s(L, 3, 0.2), sel: '#poa' }, { at: s(L, 3, 3.0), sel: '#poa_o7', dx: 70 }, { at: s(L, 3, 4.2), sel: '#poa_o11', dx: 70 }, { at: s(L, 3, 5.3), sel: '#poa_o5', dx: 70 },
      { at: s(L, 4, 0.4), sel: '#poa_o1', dx: 70 }, { at: s(L, 5, 0.2), sel: '#pdob' }, { at: s(L, 6, 1.3), sel: '#pdob_o5', dx: 70 }, { at: s(L, 6, 3.0), sel: '#pdob_o4', dx: 70 }, { at: s(L, 7, 0.2), sel: '#poa' }, { at: s(L, 8, 0.1), sel: '#decl' },
    ],
  }),

  // uploads: 0 upload photo+signature, 1 name + green tick, 2 too big -> error, 3 pdf + submit
  T6U: (L) => ({
    url: URL, hover: false,
    prep: prepFor('docs', () => { window.__rc.pick('poi', 1); window.__rc.pick('poa', 1); window.__rc.pick('pdob', 4); window.__rc.pick('decl', 1); document.getElementById('place').value = 'PATNA'; }),
    steps: [{ at: 0.2, v: ['STEP 12', 'Photo, Signature & Documents Upload'] }],
    scrolls: [{ a: 0.15, z: 0.25, sel: '#upP', frac: 0.4 }],
    actions: [
      { at: s(L, 0, 1.0), click: '#upP', run: ev(() => window.__rc.file('upP', 'photo.jpg')) },
      { at: s(L, 0, 2.8), click: '#upS', run: ev(() => window.__rc.file('upS', 'signature.jpg')) },
      { at: s(L, 3, 0.8), click: '#upD', run: ev(() => window.__rc.file('upD', 'documents.pdf')) },
      { at: e(L, 3, 0.1), click: NEXT },
    ],
    hl: [{ a: s(L, 1, 0.1), z: e(L, 1, 0.3), sel: ['#upP_n', '#upS_n'], color: '#0B7A3E' }, { a: s(L, 3, 2.2), z: e(L, 3, 0.5), sel: NEXT }],
    calls: [{ a: s(L, 2, 0.3), z: e(L, 2, 0.3), sel: '#upS_n', pos: 'below', html: 'File badi ho to error aata hai<small>Chhota karke phir se upload karein</small>' }],
    zoom: [{ a: 0.6, z: e(L, 2, 0.1), sel: '#upS_n', k: 1.3 }],
    cursor: [{ at: 0.3, sel: '#upP' }, { at: s(L, 0, 2.2), sel: '#upS' }, { at: s(L, 1, 0.1), sel: '#upS_n', dx: 80 }, { at: s(L, 3, 0.2), sel: '#upD' }, { at: s(L, 3, 2.0), sel: NEXT }],
  }),

  // lines: 0 re-check name/dob/address, 1 check form -> proceed, 2 payment mode + terms, 3 fee parts, 4 total -> proceed to payment,
  //        5 UPI/card/netbanking, 6 don't close/refresh, 7 success -> continue, 8 money cut -> transaction status
  T7: (L) => ({
    url: URL, prep: prepFor('preview'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 13', 'Preview & Payment'] }],
    scrolls: [
      { a: 0.15, z: 0.25, sel: 'tr:has-text("Name as per Aadhaar")', frac: 0.36 },
      { a: s(L, 1, 0.2), z: s(L, 1, 2.2), sel: NEXT, frac: 0.75 },
      { a: s(L, 2, 1.6), z: s(L, 2, 2.3), sel: '#terms', frac: 0.6 },
    ],
    actions: [
      { at: e(L, 1, 0.05), click: NEXT },
      { at: s(L, 2, -0.2), run: show('pay') },
      { at: s(L, 2, 0.9), click: '#pm2' },
      { at: s(L, 2, 2.8), click: '#terms' },
      { at: e(L, 4, 0.05), click: NEXT },
      { at: s(L, 5, -0.2), run: show('gateway') },
      { at: s(L, 7, -0.2), run: show('receipt') },
      { at: e(L, 7, 0.1), click: NEXT },
    ],
    hl: [
      { a: 0.6, z: e(L, 0, 0.2), sel: ['tr:has-text("Name as per Aadhaar")', 'tr:has-text("Date of Birth") >> nth=0', 'tr:has-text("Address") >> nth=0'], color: '#0B7A3E' },
      { a: s(L, 1, 2.4), z: e(L, 1, 0.0), sel: NEXT },
      { a: s(L, 3, 0.2), z: e(L, 3, 0.2), sel: ['tr:has-text("Application fee")', 'tr:has-text("GST")', 'tr:has-text("e-Sign charges")'] },
      { a: s(L, 4, 0.2), z: s(L, 4, 2.2), sel: 'tr:has-text("Total amount payable")', color: '#0B7A3E' },
      { a: s(L, 4, 2.4), z: e(L, 4, 0.0), sel: NEXT },
      { a: s(L, 5, 0.3), z: s(L, 5, 1.4), sel: '#gw1' }, { a: s(L, 5, 1.4), z: s(L, 5, 2.3), sel: '#gw2' }, { a: s(L, 5, 2.3), z: e(L, 5, 0.2), sel: '#gw3' },
      { a: s(L, 7, 0.3), z: s(L, 7, 2.0), sel: 'tr:has-text("Transaction Status")', color: '#0B7A3E' },
      { a: s(L, 7, 2.2), z: e(L, 7, 0.3), sel: NEXT },
    ],
    calls: [
      { a: s(L, 4, 0.5), z: s(L, 4, 2.2), sel: 'tr:has-text("Total amount payable")', pos: 'below', ox: 200, cls: 'g', html: '₹101 + ₹5.90 e-Sign = ₹106.90' },
      { a: s(L, 6, 0.2), z: e(L, 6, 0.3), sel: '#gw3', pos: 'below', html: 'Page band ya refresh na karein' },
      { a: s(L, 8, 0.2), z: e(L, 8, 0.5), sel: NEXT, pos: 'right', cls: 'b', html: 'Paise kat gaye, page ruk gaya?<small>Site par "Know status of your transaction" dekhein</small>' },
    ],
    zoom: [{ a: s(L, 3, 0.1), z: s(L, 4, 2.2), sel: 'tr:has-text("e-Sign charges")', k: 1.3 }, { a: s(L, 5, 0.2), z: e(L, 6, 0.1), sel: '#gw2', k: 1.2 }],
    cursor: [
      { at: 0.4, sel: 'tr:has-text("Name as per Aadhaar")', dx: 300 }, { at: s(L, 1, 2.2), sel: NEXT },
      { at: s(L, 2, -0.2), sel: '#pm2' }, { at: s(L, 2, 2.2), sel: '#terms' }, { at: s(L, 3, 0.2), sel: 'tr:has-text("GST")', dx: 300 }, { at: s(L, 4, 0.3), sel: 'tr:has-text("Total amount payable")', dx: 300 }, { at: s(L, 4, 2.2), sel: NEXT },
      { at: s(L, 5, -0.2), sel: '#gw1', dx: 80 }, { at: s(L, 5, 1.4), sel: '#gw2', dx: 80 }, { at: s(L, 5, 2.3), sel: '#gw3', dx: 80 },
      { at: s(L, 7, -0.2), sel: 'tr:has-text("Transaction Status")', dx: 300 }, { at: s(L, 7, 2.0), sel: NEXT },
    ],
  }),

  // lines: 0 aadhaar auth tick+authenticate, 1 mobile link needed, 2 otp enter submit, 3 don't share otp, 4 e-sign otp again,
  //        5 submitted + ack, 6 keep 15 digit no., 7 pdf password = dob, 8 example 02012002, 9 dispatch ~2 weeks, 10 e-PAN by email
  T8: (L) => ({
    url: URL, prep: prepFor('auth'), hover: false,
    steps: [{ at: 0.2, v: ['STEP 14', 'Aadhaar OTP, e-Sign & Acknowledgement'] }],
    scrolls: [{ a: s(L, 4, 0.8), z: s(L, 4, 1.4), sel: '#esdlg', frac: 0.3 }, { a: s(L, 5, 0.1), z: s(L, 5, 0.7), sel: '#b_dl', frac: 0.74 }],
    actions: [
      { at: s(L, 0, 2.6), click: '#ac_ok' },
      { at: e(L, 1, 0.05), click: NEXT },
      { at: s(L, 2, -0.2), run: show('otp') },
      { at: e(L, 3, 0.05), click: NEXT },
      { at: s(L, 4, -0.2), run: show('esign') },
      { at: s(L, 4, 0.6), click: '#b_esign', run: ev(() => window.__rc.showEl('esdlg')) },
      { at: s(L, 4, 1.7), click: '#es_ok' },
      { at: s(L, 4, 2.6), click: '#es_send', run: ev(() => { window.__rc.showEl('es_otp'); window.__rc.showEl('es_ver', 'inline-block'); document.getElementById('es_send').style.display = 'none'; }) },
      { at: s(L, 4, 4.6), click: '#es_ver' },
      { at: s(L, 5, -0.2), run: show('ack') },
      { at: s(L, 7, 1.9), click: '#b_dl', fake: true },
    ],
    type: [
      { at: s(L, 2, 2.2), sel: '#otp', text: '482913', gap: 0.12 },
      { at: s(L, 4, 3.2), sel: '#es_o', text: '739105', gap: 0.1 },
    ],
    hl: [
      { a: s(L, 0, 3.0), z: e(L, 1, 0.0), sel: NEXT },
      { a: s(L, 2, 0.4), z: e(L, 3, 0.0), sel: '#otp' },
      { a: s(L, 5, 1.0), z: e(L, 6, 0.3), sel: 'tr:has-text("Acknowledgement Number")', color: '#0B7A3E' },
      { a: s(L, 7, 0.2), z: e(L, 7, 0.3), sel: '#b_dl', color: '#0B7A3E' },
      { a: s(L, 8, 0.2), z: e(L, 9, 0.3), sel: 'div:has-text("password protected") >> nth=-1' },
    ],
    calls: [
      { a: s(L, 1, 0.2), z: e(L, 1, 0.0), sel: NEXT, pos: 'right', cls: 'b', html: 'Aadhaar se mobile link hona chahiye' },
      { a: s(L, 3, 0.1), z: e(L, 3, 0.0), sel: '#otp', pos: 'right', html: 'OTP kisi ko na batayein' },
      { a: s(L, 6, 0.3), z: e(L, 6, 0.3), sel: '#b_dl', pos: 'right', cls: 'g', html: '15 digit number save karke rakhein' },
      { a: s(L, 7, 0.4), z: e(L, 7, 0.3), sel: '#b_dl', pos: 'right', cls: 'g', html: 'PDF download kijiye<small>Save + print karke rakhiye</small>' },
      { a: s(L, 9, 0.3), z: e(L, 9, 0.3), sel: '#b_dl', pos: 'right', cls: 'b', html: 'DOB 02/01/2002 → Password 02012002' },
      { a: s(L, 10, 0.4), z: e(L, 10, 0.3), sel: '#b_dl', pos: 'right', cls: 'g', html: 'PAN card: normally ~2 week mein dispatch' },
      { a: s(L, 11, 0.3), z: e(L, 11, 0.6), sel: '#b_dl', pos: 'right', cls: 'b', html: 'e-PAN (PDF) email par aata hai' },
    ],
    zoom: [{ a: s(L, 2, 0.5), z: e(L, 3, -0.2), sel: '#otp', k: 1.3 }, { a: s(L, 5, 1.0), z: e(L, 6, 0.1), sel: 'tr:has-text("Applicant Name")', k: 1.25 }, { a: s(L, 7, 0.3), z: e(L, 9, 0.1), sel: '#b_dl', k: 1.18 }],
    cursor: [
      { at: 0.4, sel: '#ac_ok' }, { at: s(L, 0, 3.0), sel: NEXT },
      { at: s(L, 2, -0.2), sel: '#otp' }, { at: s(L, 3, 1.0), sel: NEXT },
      { at: s(L, 4, -0.2), sel: '#b_esign' }, { at: s(L, 4, 1.1), sel: '#es_ok' }, { at: s(L, 4, 2.1), sel: '#es_send' }, { at: s(L, 4, 4.1), sel: '#es_ver' },
      { at: s(L, 5, -0.2), sel: 'tr:has-text("Acknowledgement Number")', dx: 400 }, { at: s(L, 7, 0.3), sel: '#b_dl' },
    ],
  }),
};
