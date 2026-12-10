// "PAN application status" video: choreography on the real Protean pages (S1: online PAN page, S2: status page)
// and on the recreated result screen (S3), which only opens after a real Submit with a solved captcha.
// Nothing is submitted: the captcha is never solved and the SUBMIT button is only highlighted.
// The acknowledgement number is a sample. Line indexes follow script_st.json.
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off; // start of comma-chunk k of line i
const HOME = 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html';
const STATUS = 'https://tin.tin.proteantech.in/pantan/StatusTrack.html';
const RESULT = 'https://tin.tin.proteantech.in/tan2/servlet/PanStatusTrack'; // the form's own action for PAN (from the page's script)
const BTN = 'input[value="Know Status Of PAN Application"]';
const TITLE = '.content-area center font b';
const TYPE = 'select[name="ST_SEARCH_TYPE"]';
const ACK = 'input[name="ST_ACK_NUM"]';
const LBL_TYPE = 'b:text-is("Application Type")';
const LBL_ACK = 'b:text-is("ACKNOWLEDGEMENT NUMBER")';
const CAPTCHA = '#capLbl';
const SUBMIT = 'input[type="submit"]';
const ACKNO = '881030219876543';
const ev = (fn, arg) => (p) => p.evaluate(fn, arg);

// A screenshot cannot show the browser's own drop-down list of a <select>, so the same options (read from the
// page) are drawn as a plain list under it while it is "open". The choice itself is made on the real <select>.
const DD = () => {
  const sel = document.querySelector('select[name="ST_SEARCH_TYPE"]'); if (!sel || window.__dd) return;
  // 'Verify Status of Application' label gets its own box so it can be highlighted (the text is untouched)
  for (const b of document.querySelectorAll('.content-area b')) if (/Verify Status of Application/.test(b.textContent)) b.id = 'capLbl';
  window.__dd = {
    open() {
      const r = sel.getBoundingClientRect(); const d = document.createElement('div'); d.id = 'dd_list';
      d.style.cssText = `position:absolute;left:${r.left + scrollX}px;top:${r.bottom + scrollY + 1}px;min-width:${r.width}px;background:#fff;border:1px solid #767676;box-shadow:0 3px 10px rgba(0,0,0,.25);font:13.33px Arial,sans-serif;color:#000;z-index:9999`;
      d.innerHTML = [...sel.options].map((o, i) => `<div id="dd_opt${i}" style="padding:2px 6px 3px;white-space:nowrap;${i === sel.selectedIndex ? 'background:#1967d2;color:#fff' : ''}">${o.textContent.trim()}</div>`).join('');
      document.body.appendChild(d);
    },
    hover(i) { [...document.querySelectorAll('#dd_list div')].forEach((x, k) => { x.style.background = k === i ? '#1967d2' : ''; x.style.color = k === i ? '#fff' : ''; }); },
    close() { const d = document.getElementById('dd_list'); if (d) d.remove(); },
  };
};

// RECREATED result screen (shown only in S3), written into the status page's own content area in its own table style.
const RESULT_SCREEN = (ack) => {
  const a = document.querySelector('.content-area'); if (!a) return;
  a.innerHTML = `<p></p><center><font size="4"><b>Track your PAN/TAN Application Status</b></font></center><p></p>
  <table border="1" cellpadding="10" cellspacing="1" width="100%"><tbody><tr><td>
   <table id="st_tbl" border="0" cellpadding="12" cellspacing="1" style="font-size:13px"><tbody>
    <tr><td style="padding-right:46px"><b>Acknowledgement Number</b></td><td><span id="st_ack">N-${ack}</span></td></tr>
    <tr><td><b>Application Type</b></td><td><span id="st_type">PAN - New / Change Request</span></td></tr>
    <tr><td valign="top"><b>Status of Application</b></td><td><span id="st_msg" style="display:inline-block;line-height:1.5"><b>Your application is under process at Income Tax Department.</b></span></td></tr>
   </tbody></table></td></tr></tbody></table><p>&nbsp;</p>`;
};

module.exports = {
  // Online PAN page -> "Know Status Of PAN Application" button (it opens the status page in a new tab; shown in S2)
  S1: (L) => ({
    url: HOME, typeUrl: { a: s(L, 0, 0.5), z: s(L, 0, 3.3) }, cursorFrom: s(L, 0, 3.7), hover: false,
    // new-tab look while the address is typed (plain grey shortcut tiles, no search box)
    prep: (p) => p.evaluate(() => {
      const c = document.getElementById('ov-cover'); if (!c) return;
      c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px"><div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#f1f3f4"></div><div style="width:60px;height:8px;border-radius:4px;background:#f1f3f4"></div></div>').join('')}</div></div>`;
    }),
    hl: [{ a: s(L, 1, 0.5), z: e(L, 1, 0.5), sel: BTN }],
    zoom: [{ a: s(L, 1, 0.3), z: e(L, 1, 0.55), sel: BTN, k: 1.5 }],
    actions: [{ at: e(L, 1, 0.15), click: BTN, fake: true }],
    cursorStart: { x: 640, y: 380 }, cursor: [{ at: s(L, 0, 3.8), x: 600, y: 330 }, { at: s(L, 1, 0.3), sel: BTN }],
  }),

  // The real "Track your PAN/TAN Application Status" page. SUBMIT is NOT clicked.
  S2: (L) => {
    const tOpen = s(L, 1, 1.3), tPick = Math.max(c(L, 1, 1, 1.5), s(L, 1, 3.6));
    return {
      url: STATUS, hover: false, prep: ev(DD),
      actions: [
        { at: tOpen, click: TYPE, fake: true, run: ev(() => window.__dd.open()) },
        { at: tPick - 0.9, run: ev(() => window.__dd.hover(1)) },
        { at: tPick, click: '#dd_opt1', fake: true, run: async (p) => { await p.selectOption(TYPE, 'P'); await p.evaluate(() => window.__dd.close()); } },
      ],
      type: [{ at: Math.max(c(L, 2, 1, 0.2), s(L, 2, 1.4)), sel: ACK, text: ACKNO, gap: 0.12 }],
      hl: [
        { a: s(L, 0, 1.2), z: e(L, 0, 0.3), sel: TITLE },
        { a: s(L, 1, 0.3), z: tOpen + 0.1, sel: TYPE },
        { a: tPick - 0.9, z: tPick + 0.1, sel: '#dd_opt1', pad: 2 },
        { a: tPick + 0.4, z: e(L, 1, 0.3), sel: TYPE, color: '#0B7A3E' },
        { a: s(L, 2, 0.3), z: e(L, 2, 0.4), sel: ACK },
        { a: s(L, 3, 0.3), z: Math.max(c(L, 3, 1, 0.0), s(L, 3, 1.15)), sel: CAPTCHA },
        { a: Math.max(c(L, 3, 1, 0.0), s(L, 3, 1.15)), z: e(L, 3, 0.6), sel: SUBMIT },
      ],
      zoom: [
        { a: s(L, 0, 1.0), z: e(L, 0, 0.2), sel: TITLE, k: 1.35 },
        // two windows that blend into each other: the hint next to the number box only appears once PAN is chosen,
        // so the second window is fitted again with the hint inside the frame
        { a: s(L, 1, 0.2), z: tPick + 0.6 + 0.225, sel: TYPE, k: 1.45, fit: [LBL_TYPE, TYPE, LBL_ACK, ACK] },
        { a: tPick + 0.6 - 0.225, z: e(L, 2, 0.4), sel: ACK, k: 1.45, fit: [LBL_TYPE, TYPE, LBL_ACK, ACK, '#CHARN_MSG'] },
        { a: s(L, 3, 0.3), z: e(L, 3, 0.6), sel: SUBMIT, k: 1.5, fit: [CAPTCHA, SUBMIT] },
      ],
      cursorStart: { x: 620, y: 420 },
      cursor: [
        { at: 0.6, sel: TITLE, dy: 30 },
        { at: s(L, 1, 0.3), sel: TYPE },
        { at: tOpen + 0.5, sel: '#dd_opt1', dx: 90 },
        { at: s(L, 2, 0.2), sel: ACK, dx: 90, dy: 22 },
        { at: Math.max(c(L, 2, 1, 0.2), s(L, 2, 1.4)), sel: ACK, dx: 150, dy: 24 },
        { at: s(L, 3, 0.3), sel: CAPTCHA, dx: 60, dy: 20 },
        { at: Math.max(c(L, 3, 1, 0.0), s(L, 3, 1.15)), sel: SUBMIT, dy: 22 },
      ],
    };
  },

  // RECREATED: the status result
  S3: (L) => ({
    url: STATUS, urlShown: RESULT, hover: false, prep: ev(RESULT_SCREEN, ACKNO),
    hl: [
      { a: s(L, 0, 1.4), z: e(L, 0, 0.3), sel: '#st_tbl' },
      { a: s(L, 1, 0.4), z: e(L, 1, 0.5), sel: '#st_msg', color: '#0B7A3E' },
    ],
    zoom: [{ a: s(L, 0, 1.2), z: e(L, 1, 0.5), sel: '#st_msg', k: 1.6, fit: ['#st_tbl'] }],
    cursorStart: { x: 640, y: 430 },
    cursor: [{ at: 0.5, sel: '#st_ack', dx: 200, dy: 16 }, { at: s(L, 1, 0.3), sel: '#st_msg', dx: 240, dy: 26 }],
  }),
};
