// "SBI Net Banking registration" video: choreography on State Bank of India's own pages only.
// Nothing is submitted: the captcha is never entered, no OTP is requested, Proceed / Login are only
// highlighted (Proceed stays disabled on the site because the captcha box is empty). The account and
// mobile numbers typed into the real form are samples and stay blurred from the first keystroke.
//   W1 - onlinesbi.sbi.bank.in home page: the bank's notice, Personal Banking tile, 'New User Registration / Activation'.
//   W2 - YONO SBI Net-Banking registration page: the three options.
//   W3 - Debit Card -> Account Identification: account number, mobile number, captcha, Proceed, 'up next'.
//   W4 - YONO Mobile App -> the same form, 'up next: Scan QR Code'.
//   W5 - Branch Activation -> the same form, 'up next: Set Username & Password'.
//   W6 - login page: login box, forgot links, new-user buttons, Lock/Unlock User, security notes, Do's & Don'ts.
// Line indexes follow script_nb.json.
const { panz } = require('./zoomhelp.js');
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off; // start of comma-chunk k of line i

const HOME = 'https://onlinesbi.sbi.bank.in/';
const REG = 'https://yonoretail.sbi.bank.in/registration/new-user-registration';
const WELCOME = 'https://yonoretail.sbi.bank.in/registration/welcome?srcChn=RINB';
const GREEN = '#0B7A3E';

// new-tab look while the address is typed (plain grey shortcut tiles, no search box)
const NEWTAB = (p) => p.evaluate(() => {
  const c = document.getElementById('ov-cover'); if (!c) return;
  c.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;padding-top:150px"><div style="display:grid;grid-template-columns:repeat(4,96px);gap:26px 30px">${[0, 1, 2, 3, 4, 5, 6, 7].map(() => '<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:52px;height:52px;border-radius:50%;background:#F1F3F4"></div><div style="width:64px;height:9px;border-radius:5px;background:#F1F3F4"></div></div>').join('')}</div></div>`;
});

// ---- W1: portal home page
const NOTICE = '#nb-notice';     // "SBI never asks for confidential information such as PIN and OTP ..."
const TILE = '#nb-tile';         // the Personal Banking tile
const LOGIN1 = 'a.login--new >> nth=0';
const NEWUSER = 'a.register >> nth=0';
const PREP_HOME = async (p) => {
  await NEWTAB(p);
  await p.waitForTimeout(2500);
  await p.evaluate(() => {
    const pause = document.getElementById('scrollMsg_pauseButton'); if (pause) pause.click();   // stop the scrolling message (the site's own pause button)
    const n = [...document.querySelectorAll('div')].find((d) => !d.children.length && d.textContent.includes('SBI never asks for confidential information'));
    if (n) { n.id = 'nb-notice'; }
    const reg = document.querySelector('a.register');
    let t = reg; while (t && (t.getBoundingClientRect().width < 420 || t.getBoundingClientRect().height < 280)) t = t.parentElement;
    if (t) t.id = 'nb-tile';
    window.scrollTo(0, 0);
  });
};

// The YONO pages have two stacked fixed bars. capture.js moves the first one (top 0) below the fake address bar
// (42 px); the second one (the logo row) has to move down by the same amount or it hides under the first.
const FIXHDR = (p) => p.evaluate(() => {
  for (const el of document.querySelectorAll('body *')) {
    if (el.dataset.nbTop || el.style.top === '42px' || el.closest('#ov,#ov-addr,#ov-cover')) continue;
    const cs = getComputedStyle(el); const t = parseFloat(cs.top);
    if ((cs.position === 'fixed' || cs.position === 'sticky') && t >= 5 && t < 160) { el.dataset.nbTop = 1; el.style.top = (t + 42) + 'px'; }
  }
  // ... and the page content starts 30 px lower, so nothing sits under the moved logo row
  const m = document.querySelector('main#mainContent') || document.querySelector('main');
  if (m && !m.dataset.nbPad) { m.dataset.nbPad = 1; m.dataset.nbPad0 = getComputedStyle(m).paddingTop; }
  if (m) m.style.paddingTop = (parseFloat(m.dataset.nbPad0) + 30) + 'px';
});

// ---- W2..W5: registration page (an Angular app: wait until the three cards are there)
const CARD = (k) => `#nb-c${k}`;
const SUBH = 'div.sub-header';
const ACC = '#mat-input-0';
const ACCF = 'mat-form-field:has(#mat-input-0)';
const NOTE = 'div.note-container';
const MOB = '#inputboxs';
const MOBROW = '#nb-mob';
const CAP = '#mat-input-1';
const CAPF = 'mat-form-field:has(#mat-input-1)';   // the whole captcha box (the bare input sits under its own label)
const CAPIMG = 'img[alt="captcha"]';
const REFRESH = 'button.iconbtn:has(img[alt="refresh"])';
const AUDIO = 'button.iconbtn:has(img[alt="Audio captcha"])';
const PROCEED = 'button.footer-button';
const UPNEXT = '#nb-up';         // 'up next' label + the name of the next step
const FORMURL = 'https://yonoretail.sbi.bank.in/registration/account-identification';
const PREP_REG = async (p) => {
  await p.waitForSelector('.card-title', { timeout: 60000 });
  await p.waitForTimeout(5000);
  await FIXHDR(p);
  await p.evaluate(() => {
    const pz = document.querySelector('img.play-pause-icon'); if (pz && pz.alt === 'pause') pz.click();     // pause the banner carousel (the site's own button)
    [...document.querySelectorAll('.card-title')].forEach((t, k) => { let b = t; while (b && b.getBoundingClientRect().width < 280) b = b.parentElement; if (b) b.id = 'nb-c' + (k + 1); });
    window.scrollTo(0, 40);   // so that all three option cards fit in the frame
  });
  await p.waitForTimeout(800);
};
// after an option is clicked the form page loads: wait for it, then tag the mobile-number row
const UNFOCUS = (p) => p.evaluate(() => { if (document.activeElement) document.activeElement.blur(); });
const FORM_READY = async (p) => {
  await p.waitForSelector('#mat-input-0', { timeout: 60000 });
  await p.waitForSelector('img[alt="captcha"]', { timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(6000);
  await FIXHDR(p);
  await p.evaluate(() => {
    // the form page has a fixed bottom bar and little room to scroll: no extra top padding here, and start from the top
    const mn = document.querySelector('main#mainContent') || document.querySelector('main'); if (mn && mn.dataset.nbPad) mn.style.paddingTop = mn.dataset.nbPad0;
    window.scrollTo(0, 0);
    const m = document.getElementById('inputboxs'); let r = m; while (r && r.getBoundingClientRect().width < 340) r = r.parentElement; if (r) r.id = 'nb-mob';
    const u = document.querySelector('div.upnext'); if (u) u.parentElement.id = 'nb-up';   // 'up next' + the step name, as one box
  });
};

// ---- W6: login page
const TAB = '#defaultOpen';     // the 'Username / Password' tab of the login box
const USER = '#nb-user';
const PASS = '#nb-pass';
const LCAP = '#nb-cap';
const FUSER = 'a:has-text("Forgot Username?")';
const FPASS = 'a:has-text("Forgot Password?")';
const LOGINB = 'button:has-text("Login") >> nth=-1';
const REGNOW = 'button.solid-button:has-text("Register Now")';
const ACTIVATE = 'button:has-text("Activate Username")';
const LOCK = 'a:has-text("Lock/Unlock User")';
const SECH = 'p.headSecurityTxt';
const CONF = '#nb-conf';
const DOS = 'h1:has-text("Do\'s & Don\'ts")';
const DO2 = '#nb-do2';
const DONT2 = '#nb-dont2';
const PREP_WELCOME = async (p) => {
  await p.waitForSelector('button.solid-button', { timeout: 60000 });
  await p.waitForSelector('img[alt="captcha"]', { timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(6000);
  await FIXHDR(p);
  await p.evaluate(() => {
    const up = (el, w) => { let b = el; while (b && b.getBoundingClientRect().width < w) b = b.parentElement; return b; };
    const lab = (txt, id) => { const m = [...document.querySelectorAll('mat-label')].find((x) => x.textContent.trim() === txt); const f = m && m.closest('mat-form-field'); if (f) f.id = id; };
    lab('Username', 'nb-user'); lab('Password', 'nb-pass'); lab('Enter Captcha', 'nb-cap');
    const cf = [...document.querySelectorAll('p.headingText')].find((x) => x.textContent.trim() === 'Confidentiality'); if (cf) cf.parentElement.id = 'nb-conf';
    const card = (sel, txt, id) => { const x = [...document.querySelectorAll(sel)].find((q) => q.textContent.includes(txt)); const b = x && up(x, 180); if (b) b.id = id; };
    card('span.dos-card-content', 'change your passwords', 'nb-do2');
    card('span.donts-card-content', 'reveal your passwords', 'nb-dont2');
    window.scrollTo(0, 0);
  });
};

module.exports = {
  // Portal home page: type the address, the bank's notice, Personal Banking tile, 'New User Registration / Activation'
  W1: (L) => ({
    url: HOME, urlShown: HOME, typeUrl: { a: s(L, 1, 0.5), z: e(L, 1, -0.5) }, cursorFrom: e(L, 1, 0.0), hover: false,
    prep: PREP_HOME,
    scrolls: [{ a: s(L, 5, 0.1), z: s(L, 5, 0.9), sel: NEWUSER, frac: 0.6 }],
    actions: [{ at: e(L, 7, 0.2), click: NEWUSER, fake: true }],
    hl: [
      { a: s(L, 3, 0.4), z: e(L, 4, 0.3), sel: NOTICE },
      { a: s(L, 5, 1.1), z: e(L, 5, 0.3), sel: TILE },
      { a: s(L, 6, 0.2), z: c(L, 6, 1, 0.0), sel: LOGIN1 },
      { a: c(L, 6, 1, 0.1), z: e(L, 7, 0.3), sel: NEWUSER, color: GREEN },
    ],
    zoom: [
      { a: s(L, 3, 0.4), z: e(L, 4, 0.3), sel: NOTICE, k: 1.25, fit: [NOTICE] },
      { a: s(L, 6, 0.2), z: e(L, 7, 0.4), sel: NEWUSER, k: 1.6, fit: [LOGIN1, NEWUSER] },
    ],
    cursorStart: { x: 640, y: 380 },
    cursor: [
      { at: e(L, 1, 0.1), x: 620, y: 330 }, { at: s(L, 3, 0.3), sel: NOTICE, dx: 300, dy: 26 },
      { at: s(L, 5, 0.1), x: 600, y: 420 }, { at: s(L, 5, 1.0), sel: TILE, dx: 380, dy: -60 },
      { at: s(L, 6, 0.1), sel: LOGIN1, dy: 26 }, { at: c(L, 6, 1, 0.0), sel: NEWUSER, dx: 60 },
    ],
  }),

  // Registration page: Debit Card / YONO Mobile App / Branch Activation
  W2: (L) => ({
    url: REG, hover: false, prep: PREP_REG,
    actions: [{ at: e(L, 5, 0.2), click: CARD(1), fake: true }],
    hl: [
      { a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: [CARD(1), CARD(2), CARD(3)] },
      { a: s(L, 2, 0.2), z: e(L, 2, 0.3), sel: CARD(1) },
      { a: s(L, 3, 0.2), z: e(L, 3, 0.3), sel: CARD(2) },
      { a: s(L, 4, 0.2), z: e(L, 4, 0.3), sel: CARD(3) },
      { a: s(L, 5, 0.2), z: e(L, 5, 0.3), sel: CARD(1), color: GREEN },
    ],
    zoom: panz(1.45, [[s(L, 2, 0.1), CARD(1)], [s(L, 3, 0.1), CARD(2)], [s(L, 4, 0.1), CARD(3)], [s(L, 5, 0.1), CARD(1)]], e(L, 5, 0.4)),
    cursorStart: { x: 520, y: 420 },
    cursor: [
      { at: 0.4, x: 480, y: 330 }, { at: s(L, 1, 0.2), sel: CARD(2), dx: -30 },
      { at: s(L, 2, 0.1), sel: CARD(1), dx: 150, dy: 20 }, { at: s(L, 3, 0.1), sel: CARD(2), dx: 150, dy: 20 },
      { at: s(L, 4, 0.1), sel: CARD(3), dx: 150, dy: 20 }, { at: s(L, 5, 0.1), sel: CARD(1), dx: 150 },
    ],
  }),

  // Debit Card -> Account Identification. Sample numbers stay blurred. Proceed is NOT pressed (it stays disabled).
  W3: (L) => ({
    url: REG, hover: false, prep: PREP_REG,
    scrolls: [{ a: s(L, 5, 0.1), z: s(L, 5, 0.9), sel: CAP, frac: 0.55 }],
    actions: [
      { at: s(L, 0, 0.9), click: CARD(1), wait: 400 },
      { at: s(L, 0, 0.95), run: FORM_READY, url: FORMURL },
      { at: s(L, 1, 0.2), blur: ACC },
      { at: s(L, 1, 2.7), run: UNFOCUS },     // typing ends 2.2 s into the line; leave the box (never Tab: that would move into the next box)
      { at: s(L, 3, 0.2), blur: MOB },
      { at: s(L, 3, 2.6), run: UNFOCUS },
    ],
    type: [
      { at: s(L, 1, 0.5), sel: ACC, text: '12345678901', gap: 0.13 },
      { at: s(L, 3, 0.5), sel: MOB, text: '9876500000', gap: 0.13 },
    ],
    hl: [
      { a: s(L, 0, 0.3), z: s(L, 0, 0.9), sel: CARD(1), color: GREEN },
      { a: s(L, 0, 1.5), z: e(L, 0, 0.3), sel: SUBH },
      { a: s(L, 1, 0.2), z: e(L, 1, 0.3), sel: ACCF },
      { a: s(L, 2, 0.2), z: e(L, 2, 0.3), sel: NOTE },
      { a: s(L, 3, 0.2), z: e(L, 3, 0.3), sel: MOBROW },
      { a: s(L, 4, 0.2), z: e(L, 4, 0.3), sel: [ACCF, MOBROW] },
      { a: s(L, 5, 1.1), z: e(L, 5, 0.3), sel: [CAPF, CAPIMG] },
      { a: s(L, 6, 0.2), z: e(L, 6, 0.3), sel: REFRESH, pad: 5 },
      { a: s(L, 7, 0.2), z: e(L, 7, 0.3), sel: AUDIO, pad: 5 },
      { a: s(L, 8, 0.3), z: e(L, 8, 0.3), sel: PROCEED },
      { a: s(L, 9, 0.3), z: e(L, 9, 0.3), sel: UPNEXT, color: GREEN },
    ],
    zoom: [
      ...panz(1.4, [[s(L, 1, 0.2), ACCF], [s(L, 3, 0.1), MOBROW]], e(L, 4, 0.3)),
      { a: s(L, 5, 1.2), z: e(L, 7, 0.3), sel: CAPIMG, k: 1.5, fit: [CAP, CAPIMG, REFRESH, AUDIO] },
      { a: s(L, 8, 0.3), z: e(L, 9, 0.3), sel: PROCEED, k: 1.45, fit: [UPNEXT, PROCEED] },
    ],
    cursorStart: { x: 560, y: 380 },
    cursor: [
      { at: 0.2, sel: CARD(1), dx: 150 },
      { at: s(L, 0, 1.5), sel: SUBH, dx: 120, dy: 30 },
      { at: s(L, 2, 0.2), sel: NOTE, dx: 200, dy: 34 },
      { at: s(L, 4, 0.2), sel: MOBROW, dx: 250, dy: 40 },
      { at: s(L, 5, 0.1), x: 520, y: 400 },
      { at: s(L, 5, 1.1), sel: CAP, dx: 60, dy: 28 },
      { at: s(L, 6, 0.1), sel: REFRESH, dy: 4 },
      { at: s(L, 7, 0.1), sel: AUDIO, dy: 4 },
      { at: s(L, 8, 0.3), sel: PROCEED, dy: 30 },
      { at: s(L, 9, 0.3), sel: UPNEXT, dy: 20 },
      { at: s(L, 10, 0.3), x: 420, y: 330 },
    ],
  }),

  // YONO Mobile App -> the same form; 'up next: Scan QR Code'
  W4: (L) => ({
    url: REG, hover: false, prep: PREP_REG,
    actions: [
      { at: c(L, 1, 1, -0.5), click: CARD(2), wait: 400 },
      { at: c(L, 1, 1, -0.45), run: FORM_READY, url: FORMURL },
    ],
    hl: [
      { a: s(L, 0, 0.3), z: e(L, 0, 0.3), sel: [CARD(2), CARD(3)] },
      { a: s(L, 1, 0.2), z: c(L, 1, 1, -0.5), sel: CARD(2), color: GREEN },
      { a: c(L, 1, 1, 0.2), z: e(L, 1, 0.3), sel: SUBH },
      { a: s(L, 2, 0.3), z: e(L, 3, 0.3), sel: UPNEXT, color: GREEN },
    ],
    zoom: [{ a: s(L, 2, 0.3), z: e(L, 3, 0.3), sel: UPNEXT, k: 1.5, fit: [UPNEXT, PROCEED] }],
    cursorStart: { x: 520, y: 420 },
    cursor: [
      { at: 0.3, sel: CARD(3), dx: -30, dy: -40 }, { at: s(L, 1, 0.1), sel: CARD(2), dx: 150 },
      { at: c(L, 1, 1, 0.2), sel: SUBH, dx: 120, dy: 30 }, { at: s(L, 2, 0.2), sel: UPNEXT, dy: 22 },
    ],
  }),

  // Branch Activation -> the same form; 'up next: Set Username & Password'
  W5: (L) => ({
    url: REG, hover: false, prep: PREP_REG,
    actions: [
      { at: e(L, 0, 0.15), click: CARD(3), wait: 400 },
      { at: e(L, 0, 0.2), run: FORM_READY, url: FORMURL },
    ],
    hl: [
      { a: s(L, 0, 0.3), z: e(L, 0, 0.15), sel: CARD(3), color: GREEN },
      { a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: UPNEXT, color: GREEN },
    ],
    zoom: [{ a: s(L, 1, 0.3), z: e(L, 1, 0.3), sel: UPNEXT, k: 1.5, fit: [UPNEXT, PROCEED] }],
    cursorStart: { x: 520, y: 420 },
    cursor: [
      { at: 0.2, sel: CARD(3), dx: 150 }, { at: s(L, 1, 0.2), sel: UPNEXT, dy: 22 }, { at: s(L, 2, 0.4), x: 470, y: 300 },
    ],
  }),

  // Login page: login box, forgot links, new-user buttons, Lock/Unlock User, security notes, Do's & Don'ts. Login is NOT pressed.
  W6: (L) => ({
    url: WELCOME, urlShown: 'https://yonoretail.sbi.bank.in/registration/welcome', hover: false, prep: PREP_WELCOME,
    holdScroll: true,   // the rotating 'Important Notices' list scrolls the window by itself; keep the page where the recording put it
    scrolls: [
      { a: s(L, 1, -0.3), z: s(L, 1, 0.4), sel: USER, frac: 0.27 },
      { a: s(L, 4, -0.3), z: s(L, 4, 0.4), sel: LOCK, frac: 0.82 },
      { a: s(L, 6, 0.1), z: s(L, 6, 1.4), sel: SECH, frac: 0.3 },
      { a: s(L, 8, -0.2), z: s(L, 8, 0.7), sel: DOS, frac: 0.32 },
    ],
    hl: [
      { a: s(L, 0, 0.4), z: e(L, 0, 0.3), sel: TAB },
      { a: s(L, 1, 0.6), z: e(L, 1, 0.3), sel: [USER, PASS, LCAP, LOGINB] },
      { a: s(L, 2, 0.2), z: e(L, 2, 0.3), sel: [FUSER, FPASS] },
      { a: s(L, 3, 0.3), z: e(L, 3, 0.3), sel: [REGNOW, ACTIVATE] },
      { a: s(L, 4, 0.6), z: e(L, 5, 0.3), sel: LOCK, color: GREEN, pad: 5 },
      { a: s(L, 6, 1.6), z: e(L, 6, 0.3), sel: SECH },
      { a: s(L, 7, 0.2), z: e(L, 7, 0.3), sel: CONF, color: GREEN },
      { a: s(L, 8, 0.9), z: e(L, 8, 0.3), sel: DOS },
      { a: s(L, 9, 0.2), z: e(L, 9, 0.3), sel: DO2, color: GREEN },
      { a: s(L, 10, 0.2), z: e(L, 10, 0.4), sel: DONT2 },
    ],
    zoom: [
      { a: s(L, 2, 0.2), z: e(L, 2, 0.3), sel: FUSER, k: 1.4, fit: [FUSER, FPASS] },
      { a: s(L, 3, 0.3), z: e(L, 3, 0.3), sel: REGNOW, k: 1.4, fit: [REGNOW, ACTIVATE] },
      { a: s(L, 4, 0.6), z: e(L, 5, 0.3), sel: LOCK, k: 1.5, fit: [LOCK, LOGINB] },
      { a: s(L, 7, 0.2), z: e(L, 7, 0.3), sel: CONF, k: 1.4, fit: [CONF] },
      ...panz(1.4, [[s(L, 9, 0.2), DO2], [s(L, 10, 0.1), DONT2]], e(L, 10, 0.4)),
    ],
    cursorStart: { x: 480, y: 400 },
    cursor: [
      { at: 0.4, sel: TAB, dx: 80, dy: 40 }, { at: s(L, 1, 0.2), sel: USER, dx: 200, dy: 30 }, { at: s(L, 2, 0.2), sel: FUSER, dx: 60, dy: 16 },
      { at: c(L, 2, 1, 0.3), sel: FPASS, dx: 60, dy: 16 }, { at: s(L, 3, 0.3), sel: REGNOW, dy: 34 }, { at: e(L, 3, -1.4), sel: ACTIVATE, dy: 34 },
      { at: s(L, 4, 0.5), sel: LOCK, dy: 18 }, { at: s(L, 6, 0.1), x: 500, y: 380 }, { at: s(L, 6, 1.6), sel: SECH, dx: 100, dy: 26 },
      { at: s(L, 7, 0.2), sel: CONF, dx: 90, dy: 60 }, { at: s(L, 8, 0.9), sel: DOS, dx: 160, dy: 30 },
      { at: s(L, 9, 0.2), sel: DO2, dx: 100, dy: 40 }, { at: s(L, 10, 0.1), sel: DONT2, dx: 100, dy: 40 },
    ],
  }),
};
