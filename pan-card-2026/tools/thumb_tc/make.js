// Hindi YouTube thumbnails for the "CSC ID / TEC certificate" video (1280x720), light yellow theme.
// Usage: node make.js <fonts dir = node_modules/@fontsource/poppins/files> <out dir>
// The certificate and the ID card on them are plain ILLUSTRATIONS (placeholder name, no real number, no emblem,
// no logo, no real photo) - they are not copies of the real TEC certificate or of any real card.
const { chromium } = require('playwright');
const path = require('path');
const FD = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3] || '.');
const F = (f) => 'file://' + path.join(FD, f);
const face = (w) => [['devanagari', 'PD'], ['latin', 'PL']].map(([s, fam]) => `@font-face{font-family:${fam};font-weight:${w};src:url(${F(`poppins-${s}-${w}-normal.woff2`)}) format('woff2')}`).join('');
const T = [
  { n: 1, tag: 'पूरा प्रोसेस', a: 'CSC ID', b: 'कैसे मिलेगी?', col: '#E4570B', strip: 'TEC सर्टिफिकेट • फीस • एग्जाम', fa: 150, fb: 96, badge: 'TEC' },
  { n: 2, tag: 'ऑफिशियल नोटिस', a: 'TEC रजिस्ट्रेशन', b: 'टेम्परेरी बंद', col: '#D81E2C', strip: 'CSC ID का पूरा प्रोसेस', fa: 92, fb: 122, badge: 'NOTICE' },
  { n: 3, tag: 'CSC ID चाहिए?', a: 'TEC', b: 'CERTIFICATE', col: '#0B7A3E', strip: 'फीस ₹1300 + GST • 10 मॉड्यूल', fa: 150, fb: 84, badge: 'EXAM' },
];
const CERT = () => `<div class=cert><div class=cin>
  <div class=cseal></div>
  <div class=ct>CERTIFICATE</div>
  <div class=cs>TEC COURSE</div>
  <div class=cn>YOUR NAME</div>
  <u></u><u style="width:120px"></u>
</div></div>`;
const AAD = (badge) => `<div class=acard>
  <div class=aband></div>
  <div class=ahead><b>CSC ID</b><br>COMMON SERVICE CENTRE</div>
  <div class=aph><svg viewBox="0 0 76 92"><rect width="76" height="92" fill="#e4e9f1"/><circle cx="38" cy="33" r="16" fill="#a8b6c9"/><path d="M6 92c0-19 14-29 32-29s32 10 32 29z" fill="#a8b6c9"/></svg></div>
  <div class=af style="left:112px;top:100px"><i>Name</i>YOUR NAME</div>
  <div class=af style="left:112px;top:146px"><i>Centre</i><u></u><u style="width:150px"></u></div>
  <div class=anum>ID: XXXX XXXX 0000</div>
  <div class=afoot></div>
  <div class=rs>${badge}</div>
</div>`;
const html = (t) => `<!doctype html><meta charset=utf8><style>
${face(500)}${face(700)}${face(800)}${face(900)}
*{box-sizing:border-box;margin:0}
body{width:1280px;height:720px;overflow:hidden;font-family:PL,PD;position:relative;background:linear-gradient(135deg,#FFF9DC 0%,#FFF0B8 55%,#FFE28A 100%)}
.top{position:absolute;left:0;right:0;top:0;height:18px;background:#F28C1E}
.glow{position:absolute;right:-140px;top:60px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0%,rgba(255,255,255,0) 68%)}
.cert{position:absolute;left:968px;top:34px;width:280px;height:336px;border-radius:14px;background:#fffdf7;padding:12px;transform:rotate(5deg);box-shadow:0 20px 46px rgba(120,80,0,.36),0 0 0 3px #fff}
.cin{width:100%;height:100%;border:4px double #C9962B;border-radius:8px;text-align:center;padding-top:20px;color:#12284C}
.cseal{width:64px;height:64px;border-radius:50%;margin:0 auto;background:radial-gradient(circle,#F6C445 0%,#E8A317 62%,#C9871A 100%);box-shadow:0 0 0 5px #fff,0 0 0 8px #E8A317}
.ct{font-weight:900;font-size:27px;letter-spacing:2px;margin-top:22px}
.cs{font-weight:800;font-size:17px;letter-spacing:3px;color:#E8590C;margin-top:2px}
.cn{font-weight:900;font-size:22px;margin-top:20px;border-bottom:2px solid #12284C;display:inline-block;padding:0 14px 2px}
.cin u{display:block;width:170px;height:9px;border-radius:5px;background:#D5DBE5;margin:14px auto 0;text-decoration:none}
.acard{position:absolute;left:776px;top:352px;width:480px;height:303px;border-radius:20px;transform:rotate(-5deg) scale(.9);box-shadow:0 26px 60px rgba(90,60,0,.42),0 0 0 3px #fff;background:#fffdf7;color:#1b2335}
.aband{position:absolute;left:0;right:0;top:0;height:16px;border-radius:20px 20px 0 0;background:#E8590C}
.ahead{position:absolute;left:22px;top:26px;font-weight:800;font-size:12px;line-height:1.3;letter-spacing:2px}
.ahead b{font-weight:900;font-size:30px;letter-spacing:1px}
.aph{position:absolute;left:22px;top:96px;width:76px;height:92px;border:2px solid #fff;border-radius:4px;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,.22)}
.aph svg{width:100%;height:100%;display:block}
.af{position:absolute;font-weight:800;font-size:17px;line-height:1.25;white-space:nowrap}
.af i{display:block;font-style:normal;font-weight:500;font-size:10.5px;opacity:.75}
.af u{display:block;width:190px;height:9px;border-radius:5px;background:#D5DBE5;margin-top:7px;text-decoration:none}
.anum{position:absolute;left:0;right:0;bottom:30px;text-align:center;font-weight:900;font-size:30px;letter-spacing:4px;color:#111c33}
.afoot{position:absolute;left:0;right:0;bottom:0;height:14px;border-radius:0 0 20px 20px;background:#12284C}
.rs{position:absolute;right:-18px;bottom:-52px;background:${t.col};color:#fff;font-weight:900;font-size:46px;line-height:1;padding:14px 22px 12px;border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.35);border:4px solid #fff;white-space:nowrap;transform:rotate(5deg)}
.tag{position:absolute;left:54px;top:58px;background:#F28C1E;color:#fff;font-weight:800;font-size:44px;line-height:1.25;padding:8px 26px 6px;border-radius:14px;box-shadow:0 6px 16px rgba(160,90,0,.3)}
.big{position:absolute;left:54px;top:176px;font-weight:900;color:#0B1B3A;font-size:${t.fa}px;line-height:1.22;letter-spacing:-1px;white-space:nowrap;text-shadow:0 4px 0 rgba(255,255,255,.9)}
.big span{color:${t.col};font-size:${t.fb}px}
.strip{position:absolute;left:54px;bottom:46px;background:#0B1B3A;color:#FFE48A;font-weight:800;font-size:40px;line-height:1.3;padding:9px 24px 6px;border-radius:14px;box-shadow:0 8px 20px rgba(60,40,0,.3);white-space:nowrap}
</style><div class=top></div><div class=glow></div>${CERT()}${AAD(t.badge)}
<div class=tag>${t.tag}</div><div class=big>${t.a}<br><span>${t.b}</span></div><div class=strip>${t.strip}</div>`;
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })).newPage();
  for (const t of T) {
    require('fs').writeFileSync(`${OUT}/t.html`, html(t)); await p.goto(`file://${OUT}/t.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    await p.screenshot({ path: `${OUT}/csc-id-tec-certificate-thumbnail-${t.n}.jpg`, type: 'jpeg', quality: 93 });
  }
  require('fs').unlinkSync(`${OUT}/t.html`); await b.close(); console.log('done');
})();
