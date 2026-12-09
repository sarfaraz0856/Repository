// Hindi YouTube thumbnails for the e-PAN download video (1280x720). Needs: npm i @fontsource/poppins (in this folder), then: node make.js
// The PAN card on them is an ILLUSTRATION marked "SAMPLE" (fictional name, sample number, no emblem, no real photo).
const { chromium } = require('playwright');
const path = require('path');
const D = __dirname, F = (f) => 'file://' + path.join(D, 'node_modules/@fontsource/poppins/files', f);
const face = (w) => [['devanagari', 'PD'], ['latin', 'PL']].map(([s, fam]) => `@font-face{font-family:${fam};font-weight:${w};src:url(${F(`poppins-${s}-${w}-normal.woff2`)}) format('woff2')}`).join('');
// crop = which part of the 1056x594 screen frame the small screenshot shows: [x, y, w]
const T = [
  { n: 1, tag: 'घर बैठे', a: 'e-PAN कार्ड', b: 'डाउनलोड करें', col: '#FFC21A', strip: 'Protean (NSDL) की ऑफिशियल साइट से', img: 'form.jpg', crop: [20, 150, 520], fa: 124, fb: 104 },
  { n: 2, tag: 'PDF पासवर्ड', a: 'PAN कार्ड PDF', b: 'पासवर्ड क्या है?', col: '#FF4B4B', strip: 'e-PAN डाउनलोड • स्टेप बाय स्टेप', img: 'dl.jpg', crop: [20, 230, 520], fa: 104, fb: 96 },
  { n: 3, tag: 'PAN कार्ड खो गया?', a: 'ऐसे करें', b: 'ऑनलाइन डाउनलोड', col: '#FFC21A', strip: 'फीस ₹8.26 • OTP से डाउनलोड', img: 'otp.jpg', crop: [20, 230, 560], fa: 124, fb: 78 },
];
const qr = () => { let s = 7, o = ''; for (let i = 0; i < 121; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; o += `<b style="background:${(s >> 8) % 5 < 2 ? '#1b2a4a' : 'transparent'}"></b>`; } return o; };
const CARD = `<div class=card>
  <div class=ch><div><b>आयकर विभाग</b><br>INCOME TAX DEPARTMENT</div><div style="text-align:right"><b>भारत सरकार</b><br>GOVT. OF INDIA</div></div>
  <div class=ct>स्थायी लेखा संख्या कार्ड<br><span>Permanent Account Number Card</span></div>
  <div class=pan>ABCDE1234F</div>
  <div class=ph><svg viewBox="0 0 60 72"><rect width="60" height="72" fill="#c9d3e3"/><circle cx="30" cy="26" r="13" fill="#8795ad"/><path d="M6 72c0-17 11-26 24-26s24 9 24 26z" fill="#8795ad"/></svg></div>
  <div class=f style="left:122px;top:152px"><i>नाम / Name</i>AMIT KUMAR VERMA</div>
  <div class=f style="left:122px;top:196px"><i>पिता का नाम / Father's Name</i>RAJESH KUMAR VERMA</div>
  <div class=f style="left:122px;top:240px"><i>जन्म की तारीख / Date of Birth</i>12/04/1996</div>
  <div class=qr>${qr()}</div>
  <div class=sig>Amit</div>
  <div class=smp>SAMPLE</div>
</div>`;
const html = (t) => { const [cx, cy, cw] = t.crop; const W = 360, k = W / cw, H = 250; return `<!doctype html><meta charset=utf8><style>
${face(500)}${face(700)}${face(800)}${face(900)}
*{box-sizing:border-box;margin:0}
body{width:1280px;height:720px;overflow:hidden;font-family:PL,PD;background:#07132B;position:relative}
.bg{position:absolute;inset:-30px;background:url(file://${D}/${t.img}) center/cover;filter:blur(9px) brightness(.38) saturate(.8)}
.sh{position:absolute;inset:0;background:linear-gradient(100deg,rgba(5,14,36,.97) 0%,rgba(5,14,36,.9) 46%,rgba(5,14,36,.3) 78%,rgba(5,14,36,.12) 100%)}
.shot{position:absolute;left:890px;top:64px;width:${W}px;height:${H}px;border-radius:14px;border:6px solid #fff;overflow:hidden;transform:rotate(5deg);box-shadow:0 24px 60px rgba(0,0,0,.6);background:#fff}
.shot i{position:absolute;left:0;top:0;width:${1056 * k}px;height:${594 * k}px;background:url(file://${D}/${t.img}) 0 0/100% 100%;transform:translate(${-cx * k}px,${-cy * k}px)}
.card{position:absolute;left:776px;top:268px;width:480px;height:303px;border-radius:20px;overflow:hidden;transform:rotate(-6deg);box-shadow:0 34px 80px rgba(0,0,0,.7),0 0 0 3px rgba(255,255,255,.85);
  background:linear-gradient(120deg,#cfe6ff 0%,#e9f4ff 30%,#d8f0e4 62%,#f6e3ee 100%);color:#12233f}
.card:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(40,90,170,.07) 0 2px,transparent 2px 9px)}
.ch{position:absolute;left:18px;right:18px;top:12px;display:flex;justify-content:space-between;font-weight:700;font-size:11.5px;line-height:1.35;letter-spacing:.3px}
.ch b{font-weight:800;font-size:14px}
.ct{position:absolute;left:0;right:0;top:58px;text-align:center;font-weight:700;font-size:12px;line-height:1.35}
.ct span{font-size:11px;font-weight:500}
.pan{position:absolute;left:0;right:0;top:98px;text-align:center;font-weight:900;font-size:36px;letter-spacing:4px;color:#0b1b3a}
.ph{position:absolute;left:20px;top:150px;width:88px;height:106px;border:2px solid #fff;border-radius:4px;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.ph svg{width:100%;height:100%;display:block}
.f{position:absolute;font-weight:800;font-size:15px;line-height:1.25;white-space:nowrap}
.f i{display:block;font-style:normal;font-weight:500;font-size:9.5px;opacity:.75}
.qr{position:absolute;right:20px;top:160px;width:84px;height:84px;background:#fff;padding:5px;display:grid;grid-template-columns:repeat(11,1fr);border-radius:4px}
.sig{position:absolute;left:24px;bottom:10px;font:italic 500 20px Georgia,serif;color:#1b2a4a;transform:rotate(-4deg)}
.smp{position:absolute;left:40px;right:0;top:168px;text-align:center;font-weight:900;font-size:66px;letter-spacing:8px;color:rgba(214,30,46,.13);transform:rotate(-14deg);-webkit-text-stroke:1.5px rgba(214,30,46,.38)}
.tag{position:absolute;left:54px;top:48px;background:#FF8A00;color:#1B1300;font-weight:800;font-size:44px;line-height:1.25;padding:8px 26px 6px;border-radius:14px;box-shadow:0 8px 20px rgba(0,0,0,.4)}
.big{position:absolute;left:54px;top:168px;font-weight:900;color:#fff;font-size:${t.fa}px;line-height:1.22;letter-spacing:-1px;white-space:nowrap;text-shadow:0 6px 0 rgba(0,0,0,.55),0 10px 34px rgba(0,0,0,.75);-webkit-text-stroke:2px rgba(0,0,0,.35);paint-order:stroke fill}
.big span{color:${t.col};font-size:${t.fb}px}
.strip{position:absolute;left:54px;bottom:46px;background:#fff;color:#07132B;font-weight:800;font-size:40px;line-height:1.3;padding:9px 24px 6px;border-radius:14px;box-shadow:0 10px 24px rgba(0,0,0,.45);white-space:nowrap}
</style><div class=bg></div><div class=sh></div><div class=shot><i></i></div>${CARD}
<div class=tag>${t.tag}</div><div class=big>${t.a}<br><span>${t.b}</span></div><div class=strip>${t.strip}</div>`; };
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })).newPage();
  for (const t of T) {
    require('fs').writeFileSync(`${D}/t${t.n}.html`, html(t)); await p.goto(`file://${D}/t${t.n}.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    await p.screenshot({ path: `${D}/t${t.n}.png` }); await p.screenshot({ path: `${D}/e-pan-card-download-thumbnail-${t.n}.jpg`, type: 'jpeg', quality: 93 });
  }
  await b.close(); console.log('done');
})();
