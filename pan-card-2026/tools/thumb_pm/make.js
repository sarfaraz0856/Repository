// Hindi YouTube thumbnails for the "PAN card apply on mobile" video (1280x720), light yellow theme.
// Usage: node make.js <fonts dir = node_modules/@fontsource/poppins/files> <out dir>
// The phone and the card on them are plain ILLUSTRATIONS (placeholder name, masked number, no emblem, no logo,
// no real photo) - they are not copies of a real PAN card or of any real screen.
const { chromium } = require('playwright');
const path = require('path');
const FD = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3] || '.');
const F = (f) => 'file://' + path.join(FD, f);
const face = (w) => [['devanagari', 'PD'], ['latin', 'PL']].map(([s, fam]) => `@font-face{font-family:${fam};font-weight:${w};src:url(${F(`poppins-${s}-${w}-normal.woff2`)}) format('woff2')}`).join('');
const T = [
  { n: 1, tag: 'मोबाइल से', a: 'नया PAN कार्ड', b: 'अप्लाई कैसे करें?', col: '#E4570B', strip: 'फॉर्म 93 • फीस • डॉक्यूमेंट', fa: 112, fb: 88, badge: 'APPLY' },
  { n: 2, tag: 'पूरा प्रोसेस', a: 'मोबाइल से', b: 'PAN कार्ड अप्लाई', col: '#0B7A3E', strip: 'कार्ड ₹101 • ई-पैन ₹66', fa: 132, fb: 88, badge: '₹101' },
  { n: 3, tag: 'नया फॉर्म 93', a: 'PAN कार्ड', b: 'मोबाइल से अप्लाई', col: '#D81E2C', strip: 'डॉक्यूमेंट • फीस • फॉर्म भरना', fa: 138, fb: 84, badge: 'FORM 93' },
];
const PHONE = () => `<div class=ph><div class=pcam></div><div class=pscr>
  <div class=pbar></div>
  <div class=pt>PAN APPLICATION</div>
  <i></i><u></u><i style="width:92px"></i><u></u><i style="width:70px"></i><u></u>
  <div class=pbtn>SUBMIT</div>
</div></div>`;
const CARD = (badge) => `<div class=acard>
  <div class=aband></div>
  <div class=ahead><b>PAN CARD</b><br>PERMANENT ACCOUNT NUMBER</div>
  <div class=aph><svg viewBox="0 0 76 92"><rect width="76" height="92" fill="#e4e9f1"/><circle cx="38" cy="33" r="16" fill="#a8b6c9"/><path d="M6 92c0-19 14-29 32-29s32 10 32 29z" fill="#a8b6c9"/></svg></div>
  <div class=af style="left:112px;top:100px"><i>Name</i>YOUR NAME</div>
  <div class=af style="left:112px;top:146px"><i>Date of Birth</i>DD/MM/YYYY</div>
  <div class=anum>XXXXX0000X</div>
  <div class=afoot></div>
  <div class=rs>${badge}</div>
</div>`;
const html = (t) => `<!doctype html><meta charset=utf8><style>
${face(500)}${face(700)}${face(800)}${face(900)}
*{box-sizing:border-box;margin:0}
body{width:1280px;height:720px;overflow:hidden;font-family:PL,PD;position:relative;background:linear-gradient(135deg,#FFF9DC 0%,#FFF0B8 55%,#FFE28A 100%)}
.top{position:absolute;left:0;right:0;top:0;height:18px;background:#F28C1E}
.glow{position:absolute;right:-140px;top:60px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0%,rgba(255,255,255,0) 68%)}
.ph{position:absolute;left:1010px;top:40px;width:214px;height:408px;border-radius:34px;background:#15181D;padding:12px;transform:rotate(6deg);box-shadow:0 22px 50px rgba(90,60,0,.42),0 0 0 3px #fff}
.pcam{position:absolute;left:50%;top:5px;width:9px;height:9px;margin-left:-4px;border-radius:50%;background:#3a4049}
.pscr{width:100%;height:100%;border-radius:24px;background:#fff;overflow:hidden;padding:0 16px}
.pbar{height:40px;margin:0 -16px 14px;background:#F28C1E}
.pt{font-weight:900;font-size:15px;letter-spacing:1px;color:#12284C;margin-bottom:12px}
.pscr i{display:block;width:60px;height:8px;border-radius:4px;background:#B9C2D0;margin-top:13px}
.pscr u{display:block;height:28px;border-radius:6px;border:2px solid #C9D1DD;margin-top:6px;text-decoration:none}
.pbtn{margin-top:20px;background:#12284C;color:#fff;font-weight:900;font-size:16px;letter-spacing:2px;text-align:center;border-radius:8px;padding:8px 0 6px}
.acard{position:absolute;left:760px;top:372px;width:480px;height:303px;border-radius:20px;transform:rotate(-5deg) scale(.9);box-shadow:0 26px 60px rgba(90,60,0,.42),0 0 0 3px #fff;background:#fffdf7;color:#1b2335}
.aband{position:absolute;left:0;right:0;top:0;height:16px;border-radius:20px 20px 0 0;background:#E8590C}
.ahead{position:absolute;left:22px;top:26px;font-weight:800;font-size:12px;line-height:1.3;letter-spacing:2px}
.ahead b{font-weight:900;font-size:30px;letter-spacing:1px}
.aph{position:absolute;left:22px;top:96px;width:76px;height:92px;border:2px solid #fff;border-radius:4px;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,.22)}
.aph svg{width:100%;height:100%;display:block}
.af{position:absolute;font-weight:800;font-size:17px;line-height:1.25;white-space:nowrap}
.af i{display:block;font-style:normal;font-weight:500;font-size:10.5px;opacity:.75}
.anum{position:absolute;left:0;right:0;bottom:30px;text-align:center;font-weight:900;font-size:34px;letter-spacing:6px;color:#111c33}
.afoot{position:absolute;left:0;right:0;bottom:0;height:14px;border-radius:0 0 20px 20px;background:#12284C}
.rs{position:absolute;right:-18px;bottom:-52px;background:${t.col};color:#fff;font-weight:900;font-size:46px;line-height:1;padding:14px 22px 12px;border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.35);border:4px solid #fff;white-space:nowrap;transform:rotate(5deg)}
.tag{position:absolute;left:54px;top:58px;background:#F28C1E;color:#fff;font-weight:800;font-size:44px;line-height:1.25;padding:8px 26px 6px;border-radius:14px;box-shadow:0 6px 16px rgba(160,90,0,.3)}
.big{position:absolute;left:54px;top:176px;font-weight:900;color:#0B1B3A;font-size:${t.fa}px;line-height:1.22;letter-spacing:-1px;white-space:nowrap;text-shadow:0 4px 0 rgba(255,255,255,.9)}
.big span{color:${t.col};font-size:${t.fb}px}
.strip{position:absolute;left:54px;bottom:46px;background:#0B1B3A;color:#FFE48A;font-weight:800;font-size:40px;line-height:1.3;padding:9px 24px 6px;border-radius:14px;box-shadow:0 8px 20px rgba(60,40,0,.3);white-space:nowrap}
</style><div class=top></div><div class=glow></div>${PHONE()}${CARD(t.badge)}
<div class=tag>${t.tag}</div><div class=big>${t.a}<br><span>${t.b}</span></div><div class=strip>${t.strip}</div>`;
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })).newPage();
  for (const t of T) {
    require('fs').writeFileSync(`${OUT}/t.html`, html(t)); await p.goto(`file://${OUT}/t.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    await p.screenshot({ path: `${OUT}/pan-apply-mobile-thumbnail-${t.n}.jpg`, type: 'jpeg', quality: 93 });
  }
  require('fs').unlinkSync(`${OUT}/t.html`); await b.close(); console.log('done');
})();
