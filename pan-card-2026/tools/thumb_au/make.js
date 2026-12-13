// Hindi YouTube thumbnails for the PAN address change (Aadhaar e-KYC) video (1280x720), light yellow theme. Needs node_modules/@fontsource/poppins in this folder and home.jpg / ins.jpg / form.jpg (1056x594 frames of the video's screens), then: node make.js
// The PAN and Aadhaar cards on them are ILLUSTRATIONS marked "SAMPLE" (fictional name, masked / sample number, no emblem, no logo, no real photo).
const { chromium } = require('playwright');
const path = require('path');
const D = __dirname, F = (f) => 'file://' + path.join(D, 'node_modules/@fontsource/poppins/files', f);
const face = (w) => [['devanagari', 'PD'], ['latin', 'PL']].map(([s, fam]) => `@font-face{font-family:${fam};font-weight:${w};src:url(${F(`poppins-${s}-${w}-normal.woff2`)}) format('woff2')}`).join('');
// crop = which part of the 1056x594 screen frame the small screenshot shows: [x, y, w]
const T = [
  { n: 1, tag: 'बिल्कुल फ्री', a: 'PAN ADDRESS', b: 'CHANGE', col: '#E4570B', strip: 'आधार से • ऑनलाइन', img: 'ins.jpg', crop: [525, 120, 470], fa: 92, fb: 118, badge: 'FREE' },
  { n: 2, tag: 'पुराना एड्रेस?', a: 'PAN में', b: 'नया एड्रेस', col: '#D81E2C', strip: 'आधार e-KYC से अपडेट', img: 'home.jpg', crop: [90, 110, 520], fa: 112, fb: 104, badge: 'UPDATE' },
  { n: 3, tag: 'बस 3 डिटेल', a: 'PAN ADDRESS', b: 'UPDATE', col: '#0B7A3E', strip: 'PAN • आधार • जन्म माह-साल', img: 'form.jpg', crop: [20, 140, 455], fa: 92, fb: 118, badge: 'e-KYC' },
];
const qr = () => { let s = 7, o = ''; for (let i = 0; i < 121; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; o += `<b style="background:${(s >> 8) % 5 < 2 ? '#1b2a4a' : 'transparent'}"></b>`; } return o; };
const AAD = () => `<div class=acard>
  <div class=aband></div>
  <div class=ahead><b>भारत सरकार</b><br>GOVERNMENT OF INDIA</div>
  <div class=asub>भारतीय विशिष्ट पहचान प्राधिकरण<br>Unique Identification Authority of India</div>
  <div class=aph><svg viewBox="0 0 76 92"><rect width="76" height="92" fill="#e4e9f1"/><circle cx="38" cy="33" r="16" fill="#a8b6c9"/><path d="M6 92c0-19 14-29 32-29s32 10 32 29z" fill="#a8b6c9"/></svg></div>
  <div class=af style="left:112px;top:118px"><i>नाम / Name</i>RAHUL VERMA</div>
  <div class=af style="left:112px;top:160px"><i>जन्म तिथि / DOB</i>14/08/1998</div>
  <div class=af style="left:112px;top:202px"><i>पुरुष / MALE</i></div>
  <div class=aqr>${qr()}</div>
  <div class=anum>XXXX XXXX 1234</div>
  <div class=asmp>SAMPLE</div>
  <div class=afoot></div>
</div>`;
const CARD = (fix) => `<div class=card>
  <div class=ch><div><b>आयकर विभाग</b><br>INCOME TAX DEPARTMENT</div><div style="text-align:right"><b>भारत सरकार</b><br>GOVT. OF INDIA</div></div>
  <div class=ct>स्थायी लेखा संख्या कार्ड<br><span>Permanent Account Number Card</span></div>
  <div class=pan>ABCDE1234F</div>
  <div class=ph><svg viewBox="0 0 88 106"><rect width="88" height="106" fill="#dbe4f0"/><circle cx="44" cy="38" r="19" fill="#9fb0c6"/><path d="M8 106c0-22 16-34 36-34s36 12 36 34z" fill="#9fb0c6"/></svg></div>
  <div class=f style="left:122px;top:152px"><i>नाम / Name</i>RAHUL VERMA</div>
  <div class=f style="left:122px;top:196px"><i>पिता का नाम / Father's Name</i>SURESH VERMA</div>
  <div class=f style="left:122px;top:240px"><i>जन्म की तारीख / Date of Birth</i>14/08/1998</div>
  <div class=qr>${qr()}</div>
  <div class=smp>SAMPLE</div>
  <div class=rs>${fix}</div>
</div>`;
const html = (t) => { const [cx, cy, cw] = t.crop; const W = 338, k = W / cw, H = 208; return `<!doctype html><meta charset=utf8><style>
${face(500)}${face(700)}${face(800)}${face(900)}
*{box-sizing:border-box;margin:0}
/* light theme in the website's own colours: cream-yellow page, orange header */
body{width:1280px;height:720px;overflow:hidden;font-family:PL,PD;position:relative;background:linear-gradient(135deg,#FFF9DC 0%,#FFF0B8 55%,#FFE28A 100%)}
.top{position:absolute;left:0;right:0;top:0;height:18px;background:#F28C1E}
.glow{position:absolute;right:-140px;top:60px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0%,rgba(255,255,255,0) 68%)}
.shot{position:absolute;left:908px;top:30px;width:${W}px;height:${H}px;border-radius:14px;border:5px solid #fff;overflow:hidden;transform:rotate(4deg);box-shadow:0 18px 44px rgba(120,80,0,.32);background:#fff}
.shot i{position:absolute;left:0;top:0;width:${1056 * k}px;height:${594 * k}px;background:url(file://${D}/${t.img}) 0 0/100% 100%;transform:translate(${-cx * k}px,${-cy * k}px)}
.card{position:absolute;left:842px;top:402px;width:480px;height:303px;border-radius:20px;overflow:hidden;transform:rotate(5deg) scale(.80);box-shadow:0 26px 60px rgba(90,60,0,.42),0 0 0 3px #fff;
  background:linear-gradient(120deg,#cfe6ff 0%,#e9f4ff 30%,#d8f0e4 62%,#f6e3ee 100%);color:#12233f}
.card:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(40,90,170,.07) 0 2px,transparent 2px 9px)}
.ch{position:absolute;left:18px;right:18px;top:12px;display:flex;justify-content:space-between;font-weight:700;font-size:11.5px;line-height:1.35;letter-spacing:.3px}
.ch b{font-weight:800;font-size:14px}
.ct{position:absolute;left:0;right:0;top:58px;text-align:center;font-weight:700;font-size:12px;line-height:1.35}
.ct span{font-size:11px;font-weight:500}
.pan{position:absolute;left:0;right:0;top:98px;text-align:center;font-weight:900;font-size:36px;letter-spacing:4px;color:#0b1b3a}
.ph{position:absolute;left:20px;top:150px;width:88px;height:106px;border:2px solid #fff;border-radius:4px;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.ph svg{width:100%;height:100%;display:block}
.ph.minor{display:flex;align-items:center;justify-content:center;background:#e7edf6;color:#44566f;font-weight:900;font-size:17px;letter-spacing:1px}
.f{position:absolute;font-weight:800;font-size:15px;line-height:1.25;white-space:nowrap}
.f i{display:block;font-style:normal;font-weight:500;font-size:9.5px;opacity:.75}
.qr{position:absolute;right:20px;top:160px;width:84px;height:84px;background:#fff;padding:5px;display:grid;grid-template-columns:repeat(11,1fr);border-radius:4px}
.sig{position:absolute;left:24px;bottom:10px;font:italic 500 20px Georgia,serif;color:#1b2a4a;transform:rotate(-4deg)}
.smp{position:absolute;left:40px;right:0;top:168px;text-align:center;font-weight:900;font-size:66px;letter-spacing:8px;color:rgba(214,30,46,.13);transform:rotate(-14deg);-webkit-text-stroke:1.5px rgba(214,30,46,.38)}
.acard{position:absolute;left:566px;top:348px;width:480px;height:303px;border-radius:20px;overflow:hidden;transform:rotate(-7deg) scale(.74);box-shadow:0 22px 52px rgba(90,60,0,.38),0 0 0 3px #fff;background:#fffdf7;color:#1b2335}
.aband{position:absolute;left:0;right:0;top:0;height:14px;background:linear-gradient(90deg,#FF9933,#ffd9a8 60%,#fff)}
.ahead{position:absolute;left:0;right:0;top:22px;text-align:center;font-weight:700;font-size:12px;line-height:1.3}
.ahead b{font-weight:800;font-size:15px}
.asub{position:absolute;left:0;right:0;top:62px;text-align:center;font-weight:600;font-size:10.5px;line-height:1.35;opacity:.85}
.aph{position:absolute;left:22px;top:118px;width:76px;height:92px;border:2px solid #fff;border-radius:4px;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,.22)}
.aph svg{width:100%;height:100%;display:block}
.af{position:absolute;font-weight:800;font-size:15px;line-height:1.25;white-space:nowrap}
.af i{display:block;font-style:normal;font-weight:500;font-size:9.5px;opacity:.75}
.aqr{position:absolute;right:22px;top:124px;width:78px;height:78px;background:#fff;padding:5px;display:grid;grid-template-columns:repeat(11,1fr);border-radius:4px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}
.anum{position:absolute;left:0;right:0;bottom:34px;text-align:center;font-weight:900;font-size:33px;letter-spacing:5px;color:#111c33}
.asmp{position:absolute;left:0;right:0;top:150px;text-align:center;font-weight:900;font-size:62px;letter-spacing:8px;color:rgba(214,30,46,.12);transform:rotate(-12deg);-webkit-text-stroke:1.5px rgba(214,30,46,.34)}
.afoot{position:absolute;left:0;right:0;bottom:0;height:14px;background:linear-gradient(90deg,#fff,#cdebd8 40%,#138808)}
.rs{position:absolute;right:-16px;bottom:-14px;background:#0B7A3E;color:#fff;font-weight:900;font-size:40px;line-height:1;padding:14px 22px 12px;border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.35);border:4px solid #fff;white-space:nowrap}
.tag{position:absolute;left:54px;top:58px;background:#F28C1E;color:#fff;font-weight:800;font-size:44px;line-height:1.25;padding:8px 26px 6px;border-radius:14px;box-shadow:0 6px 16px rgba(160,90,0,.3)}
.big{position:absolute;left:54px;top:176px;font-weight:900;color:#0B1B3A;font-size:${t.fa}px;line-height:1.22;letter-spacing:-1px;white-space:nowrap;text-shadow:0 4px 0 rgba(255,255,255,.9)}
.big span{color:${t.col};font-size:${t.fb}px}
.strip{position:absolute;left:54px;bottom:46px;background:#0B1B3A;color:#FFE48A;font-weight:800;font-size:40px;line-height:1.3;padding:9px 24px 6px;border-radius:14px;box-shadow:0 8px 20px rgba(60,40,0,.3);white-space:nowrap}
${t.bcol ? `.rs{background:${t.bcol}}` : ''}</style><div class=top></div><div class=glow></div><div class=shot><i></i></div>${AAD()}${CARD(t.badge)}
<div class=tag>${t.tag}</div><div class=big>${t.a}<br><span>${t.b}</span></div><div class=strip>${t.strip}</div>`; };
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })).newPage();
  for (const t of T) {
    require('fs').writeFileSync(`${D}/t${t.n}.html`, html(t)); await p.goto(`file://${D}/t${t.n}.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    await p.screenshot({ path: `${D}/t${t.n}.png` }); await p.screenshot({ path: `${D}/pan-address-change-thumbnail-${t.n}.jpg`, type: 'jpeg', quality: 93 });
  }
  await b.close(); console.log('done');
})();
