// v3 additions on top of the real-site segments (segments.js): extra explanation lines, zoom windows,
// and no typed-URL intro (the fake address bar is gone in v3).
const base = require('./segments.js');
const { panz } = require('./zoomhelp.js');
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off;
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const KEYS = ['scrolls', 'hl', 'calls', 'cursor', 'actions', 'zoom', 'type'];
const ext = (name, add) => (L) => {
  const c = base[name](L); const a = add(L);
  for (const k of KEYS) c[k] = [...(c[k] || []), ...(a[k] || [])];
  for (const k of Object.keys(a)) if (!KEYS.includes(k)) c[k] = a[k];
  c.hover = false;
  return c;
};
const SUBMIT = 'button:has-text("Submit"), input[value="Submit"]';
const F93 = 'text=Application for allotment of New PAN (Form No. 93';

module.exports = {
  B: ext('B', (L) => ({
    hl: [{ a: s(L, 4, 0.1), z: e(L, 4, 0.3), sel: F93 }],
    calls: [
      { a: s(L, 4, 0.3), z: e(L, 4, 0.3), sel: F93, pos: 'below', cls: 'b', html: 'India ke bahar rehne wale Indian citizen bhi Form 93' },
      { a: s(L, 5, 0.2), z: e(L, 5, 0.5), sel: F93, pos: 'below', html: 'Ek aadmi = ek hi PAN<small>Do PAN rakhna illegal hai</small>' },
    ],
    zoom: [{ a: s(L, 1, 1.0), z: e(L, 1, 0.1), sel: 'p:has-text("With effect from April 01, 2026")', k: 1.3 }, { a: s(L, 2, 0.2), z: e(L, 3, 0.1), sel: F93, k: 1.25 }],
    cursor: [{ at: s(L, 4, 0.1), sel: F93, dx: 200 }],
  })),

  C: ext('C', (L) => ({
    scrolls: [
      { a: s(L, 4, 0), z: s(L, 4, 0.7), sel: 'tr:has-text("Indian Passport;") >> nth=0', frac: 0.7 },
      { a: s(L, 6, 0), z: s(L, 6, 0.9), sel: 'tr:has-text("Ration card having photograph")', frac: 0.45 },
      { a: s(L, 7, 0), z: s(L, 7, 0.9), sel: 'tr:has-text("Electricity bill")', frac: 0.3 },
      { a: s(L, 8, 0), z: s(L, 8, 0.9), sel: 'tr:has-text("born on and after 01.10.2023")', frac: 0.4 },
    ],
    hl: [
      { a: s(L, 6, 1.0), z: e(L, 6, 0.3), sel: 'tr:has-text("Ration card having photograph")' },
      { a: s(L, 7, 1.0), z: e(L, 7, 0.3), sel: ['tr:has-text("Electricity bill")', 'tr:has-text("Water bill")', 'tr:has-text("Bank account statement")'], color: '#0B7A3E' },
      { a: s(L, 8, 1.0), z: e(L, 8, 0.4), sel: 'tr:has-text("born on and after 01.10.2023")' },
    ],
    calls: [
      { a: s(L, 6, 1.2), z: e(L, 6, 0.3), sel: 'tr:has-text("Ration card having photograph")', pos: 'below', ox: 300, cls: 'b', html: 'Ration card (photo wala): only Identity proof' },
      { a: s(L, 7, 1.2), z: e(L, 7, 0.3), sel: 'tr:has-text("Bank account statement")', pos: 'below', ox: 300, cls: 'g', html: 'Address proof • 3 mahine se purane nahi' },
      { a: s(L, 8, 1.2), z: e(L, 8, 0.4), sel: 'tr:has-text("born on and after 01.10.2023")', pos: 'below', ox: 300, html: '1 Oct 2023 ya baad birth: Birth certificate compulsory' },
    ],
    zoom: [{ a: s(L, 2, 0.2), z: e(L, 3, 0.1), sel: 'tr:has-text("AADHAAR Card issued")', k: 1.35 }, { a: s(L, 7, 1.0), z: e(L, 7, 0.1), sel: 'tr:has-text("Water bill")', k: 1.25 }],
    cursor: [
      { at: s(L, 6, 1.0), sel: 'tr:has-text("Ration card having photograph") >> td >> nth=2' },
      { at: s(L, 7, 1.0), sel: 'tr:has-text("Electricity bill") >> td >> nth=3' },
      { at: s(L, 8, 1.0), sel: 'tr:has-text("born on and after 01.10.2023") >> td >> nth=4' },
    ],
  })),

  D: ext('D', (L) => ({
    scrolls: [{ a: s(L, 3, 0), z: s(L, 3, 0.9), sel: 'tr:has(td:text-is("1,017")) >> nth=0', frac: 0.45 }],
    hl: [{ a: s(L, 3, 1.0), z: e(L, 3, 0.3), sel: 'tr:has(td:text-is("1,017")) >> nth=0' }],
    calls: [
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: 'tr:has(td:text-is("1,017")) >> nth=0', pos: 'below', ox: 200, cls: 'b', html: 'India ke bahar ka address: ₹1,017<small>Paperless mode mein ₹1,011</small>' },
      { a: s(L, 4, 0.2), z: e(L, 4, 0.5), x: 380, y: 260, cls: 'g', html: 'Saari fees taxes ke saath<small>Final fees wahi, jo apply karte time site dikhaye</small>' },
    ],
    zoom: [{ a: s(L, 1, 0.3), z: e(L, 1, 0.1), sel: 'tr:has(td:text-is("107")) >> nth=1', k: 1.3 }, { a: s(L, 2, 1.1), z: e(L, 2, 0.1), sel: 'tr:has(td:text-is("66")) >> nth=0', k: 1.25 }],
    cursor: [{ at: s(L, 3, 1.0), sel: 'tr:has(td:text-is("1,017")) >> nth=0 >> td >> nth=3' }],
  })),

  E: ext('E', (L) => ({
    scrolls: [{ a: s(L, 14, 0), z: s(L, 14, 0.9), sel: '#f_name_end', frac: 0.45 }],
    hl: [{ a: s(L, 14, 1.0), z: e(L, 15, 0.4), sel: ['#f_name_end', '#m_name_end', '#l_name_end'], color: '#0B7A3E' }],
    calls: [
      { a: s(L, 14, 1.2), z: e(L, 14, 0.2), sel: '#m_name_end', pos: 'below', ox: -120, cls: 'b', html: 'Only English mein bharein<small>* wale saare box compulsory hain</small>' },
      { a: s(L, 15, 0.2), z: e(L, 15, 0.4), sel: '#m_name_end', pos: 'below', ox: -120, html: 'Naam ke aage Shri / Dr. / Kumari nahi' },
    ],
    zoom: [
      { a: s(L, 2, 0.1), z: e(L, 2, -0.3), sel: '.select2-results__option:has-text("Form No. 94")', k: 1.35 },
      // the zoom follows the box that is being filled: first name -> middle name -> last name
      ...panz(1.3, [[s(L, 4, 0.9), '#f_name_end'], [c(L, 4, 1, 1.0), '#m_name_end'], [c(L, 4, 2, 1.0), '#l_name_end']], e(L, 4, 0.2)),
      ...panz(1.25, [[s(L, 8, 0.85), '#date_of_birth_reg'], [s(L, 8, 2.0), '#email_id2'], [s(L, 8, 3.5), '#rvContactNo']], e(L, 9, 0.1)),
      { a: s(L, 11, 1.7), z: e(L, 12, 0.1), sel: SUBMIT, k: 1.3 },
    ],
    cursor: [{ at: s(L, 14, 1.0), sel: '#m_name_end', dx: 100 }],
  })),

  H: ext('H', (L) => ({
    calls: [
      { a: s(L, 3, 0.2), z: e(L, 3, 0.3), sel: 'text=Track your PAN/TAN Application Status', pos: 'below', cls: 'b', html: 'Status: application kahan tak pahunchi' },
      { a: s(L, 4, 0.2), z: e(L, 4, 0.6), sel: 'text=Track your PAN/TAN Application Status', pos: 'below', cls: 'g', html: 'Call centre: 020 – 2721 8080' },
    ],
    zoom: [{ a: s(L, 1, 0.2), z: e(L, 2, 0.2), sel: '[name=ST_ACK_NUM]', k: 1.3 }],
  })),
};
