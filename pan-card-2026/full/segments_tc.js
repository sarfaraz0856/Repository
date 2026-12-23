// "CSC ID / TEC certificate" video: choreography on the REAL pages of the official TEC site (cscentrepreneur.in).
// Nothing is typed into any form, no captcha is solved, nothing is submitted. Only two page links are followed
// (Register -> the page with the official notice, Forget Password -> its page), and the notice is closed with its own X.
// Recorded with a 1440 px wide window (VW=1440 VH=810 ADDR=56): the site's notice image is cut off in a narrower one.
// Line indexes follow script_tc.json.
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const c = (L, i, k, off = 0) => L[i].start + ((L[i].cs || [])[k] || 0) + off; // start of comma-chunk k of line i
const f = (L, i, fr, off = 0) => L[i].start + (L[i].end - L[i].start) * fr + off; // a point inside line i
const SITE = 'https://cscentrepreneur.in';
const LOGIN = SITE + '/login', REG = SITE + '/register', UL = SITE + '/userlogin', FP = SITE + '/forgetpassword';
const BOX1 = '.login_container >> nth=0', BOX2 = '.login_container >> nth=1';
const B_CONNECT = 'a.btn:has-text("Login with CSC Connect")', B_LOGIN = 'a.btn:text-is("Login")', B_REG = 'a.btn:text-is("Register")';
const NOTICE = '#myModal img', CLOSE = '#myModal .close';
const STRIP = 'div.message >> nth=1 >> span'; // the label of the "Important Update" strip

// The site's strips are <marquee> text. The capture is not real-time (a frame takes longer than 1/30 s), so the
// scrolling text is let run only for the stretch of real time each video frame stands for,
// so that it moves at its real speed in the video. The text itself is never touched.
const marquee = (tGoto, tRead) => {
  let mq = null; // seconds the marquee has run
  const AT_READ = 13.6; // s of running after which the sentence has come well into the strip (default marquee speed)
  return async (p, t) => {
    if (t < tGoto) return;
    const has = await p.evaluate(() => document.querySelectorAll('marquee').length);
    if (!has) return;
    if (mq === null) { mq = await p.evaluate(() => { document.querySelectorAll('marquee').forEach((m) => m.stop()); return performance.now() / 1000 - 0.4; }); return; }
    // until tRead: bring it to AT_READ; after that: exactly real speed (one second of scrolling per second of video)
    const want = t < tRead ? AT_READ : AT_READ + (t - tRead);
    // run it in slices of at least 0.1 s: shorter ones are too short for the marquee to take a step
    if (want - mq < 0.1) return;
    const run = Math.min(0.15, want - mq);
    mq += await p.evaluate(async (ms) => {
      const m = [...document.querySelectorAll('marquee')]; const t0 = performance.now();
      m.forEach((x) => x.start()); await new Promise((r) => setTimeout(r, ms)); m.forEach((x) => x.stop());
      return (performance.now() - t0) / 1000;
    }, run * 1000);
  };
};

module.exports = {
  // Login to Portal page -> Register -> the official notice -> the same update on the page
  Y1: (L) => {
    const tClick = s(L, 5, 0.55), tGoto = tClick + 0.18, tClose = s(L, 8, 0.7);
    return {
      url: LOGIN, urlShown: 'cscentrepreneur.in/login', typeUrl: { a: 0.7, z: e(L, 0, -0.5) },
      cursorStart: { x: 1080, y: 640 }, cursorFrom: e(L, 0, 0.2),
      tick: marquee(tGoto, tClose + 0.9),
      hl: [
        { a: s(L, 1, 0.1), z: c(L, 1, 1, 0.1), sel: 'h1', pad: 6 },
        { a: c(L, 1, 1, 0.1), z: e(L, 1, 0.3), sel: [BOX1, BOX2], pad: 4 },
        { a: s(L, 2, 0.1), z: e(L, 2, 0.3), sel: BOX1, pad: 4 },
        { a: c(L, 2, 1, 0.1), z: e(L, 2, 0.3), sel: B_CONNECT, pad: 5, color: '#FF8A00' },
        { a: s(L, 3, 0.1), z: e(L, 3, 0.3), sel: BOX2, pad: 4 },
        { a: f(L, 3, 0.62), z: e(L, 3, 0.3), sel: [B_LOGIN, B_REG], pad: 5, color: '#FF8A00' },
        { a: s(L, 4, 0.1), z: tClick, sel: B_REG, pad: 6 },
        { a: tClose + 1.0, z: c(L, 9, 1, 0.2), sel: STRIP, pad: 0 },
      ],
      zoom: [
        { a: s(L, 1, 0.0), z: e(L, 1, 0.2), sel: BOX1, k: 1.18, fit: [BOX1, BOX2, 'h1'] },
        { a: s(L, 2, 0.0), z: e(L, 2, 0.2), sel: BOX1, k: 1.6, fit: [BOX1] },
        { a: s(L, 3, 0.0), z: tClick + 0.1, sel: BOX2, k: 1.6, fit: [BOX2] },
        { a: tGoto + 0.9, z: tClose - 0.2, sel: NOTICE, k: 1.42, fit: [NOTICE] },
        { a: tClose + 0.5, z: e(L, 9, 0.2), x: 480, y: 372, k: 1.5, fit: false },
      ],
      cursor: [
        { at: e(L, 0, 0.3), x: 760, y: 560 },
        { at: s(L, 2, 0.2), sel: B_CONNECT, dy: 34 },
        { at: s(L, 3, 0.2), sel: B_LOGIN, dy: 36 },
        { at: s(L, 4, 0.1), sel: B_REG },
        { at: tGoto + 0.6, x: 1180, y: 700 },
        { at: tClose - 1.0, sel: CLOSE },
        { at: tClose + 0.7, x: 640, y: 520 },
      ],
      actions: [
        { at: tClick, click: B_REG, fake: true, wait: 120 },
        { at: tGoto, goto: REG },
        { at: tClose, click: CLOSE, wait: 150 },
      ],
    };
  },

  // user login page (fields only shown) -> Forget Password page
  Y2: (L) => {
    const tClick = e(L, 1, 0.1), tGoto = tClick + 0.18;
    return {
      url: UL, urlShown: 'cscentrepreneur.in/userlogin',
      cursorStart: { x: 1150, y: 520 },
      scrolls: [{ a: 0.5, z: 1.5, y: 130 }],
      hl: [
        { a: f(L, 0, 0.36), z: f(L, 0, 0.6), sel: '#username', pad: 5 },
        { a: f(L, 0, 0.6), z: f(L, 0, 0.76), sel: '#Password', pad: 5 },
        { a: f(L, 0, 0.76), z: e(L, 0, 0.3), sel: ['#captcha_image', '#captcha'], pad: 5 },
        { a: f(L, 1, 0.45), z: tClick, sel: 'a:has-text("Forget Password")', pad: 6 },
        { a: s(L, 2, 0.3), z: e(L, 2, 0.2), sel: '#UserPhone', pad: 6 },
      ],
      zoom: [
        { a: 1.7, z: tClick + 0.1, sel: '#userlogin', k: 1.45, fit: ['#userlogin', 'a:has-text("Forget Password")'] },
        { a: tGoto + 0.7, z: e(L, 3, -0.6), x: 720, y: 400, k: 1.5, fit: false }, // the Forget Password form (page not loaded yet when zooms are resolved)
      ],
      cursor: [
        { at: 1.6, sel: '#username', dx: 300, dy: 60 },
        { at: s(L, 1, 0.2), sel: 'a:has-text("Forget Password")' },
        { at: s(L, 2, 0.2), sel: '#UserPhone', dx: 300, dy: 50 },
      ],
      actions: [
        { at: tClick, click: 'a:has-text("Forget Password")', fake: true, wait: 120 },
        { at: tGoto, goto: FP },
      ],
    };
  },
};
