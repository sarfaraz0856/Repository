// Hindi YouTube thumbnails for the "Aadhaar address update online" video (1280x720), light yellow theme.
// Usage: node make.js <fonts dir = node_modules/@fontsource/poppins/files> <out dir>
// The Aadhaar card on them is an ILLUSTRATION marked "SAMPLE" (fictional name, masked / sample number, no emblem, no logo,
// no real photo). The phone is a drawn demo screen with a "DEMO" tag, not a screenshot of the real app.
const { chromium } = require('playwright');
const path = require('path');
const FD = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3] || '.');
const F = (f) => 'file://' + path.join(FD, f);
const face = (w) => [['devanagari', 'PD'], ['latin', 'PL']].map(([s, fam]) => `@font-face{font-family:${fam};font-weight:${w};src:url(${F(`poppins-${s}-${w}-normal.woff2`)}) format('woff2')}`).join('');
const T = [
  { n: 1, tag: 'ऑनलाइन', a: 'AADHAAR', b: 'ADDRESS UPDATE', col: '#E4570B', strip: 'आधार ऐप से • स्टेप बाय स्टेप', fa: 120, fb: 70, badge: '₹75', hi: 1 },
  { n: 2, tag: 'नया एड्रेस?', a: 'आधार में', b: 'एड्रेस चेंज', col: '#D81E2C', strip: 'फीस ₹75 • टाइम 30 दिन तक', fa: 108, fb: 108, badge: 'ONLINE', hi: 1 },
  { n: 3, tag: 'डॉक्यूमेंट नहीं?', a: 'AADHAAR', b: 'ADDRESS UPDATE', col: '#0B7A3E', strip: 'फैमिली मेंबर के आधार से', fa: 120, fb: 70, badge: 'HoF', hi: 2 },
];
const qr = () => { let s = 7, o = ''; for (let i = 0; i < 121; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; o += `<b style="background:${(s >> 8) % 5 < 2 ? '#1b2a4a' : 'transparent'}"></b>`; } return o; };
const AAD = (badge) => `<div class=acard>
  <div class=aband></div>
  <div class=ahead><b>आधार</b><br>AADHAAR</div>
  <div class=aph><svg viewBox="0 0 76 92"><rect width="76" height="92" fill="#e4e9f1"/><circle cx="38" cy="33" r="16" fill="#a8b6c9"/><path d="M6 92c0-19 14-29 32-29s32 10 32 29z" fill="#a8b6c9"/></svg></div>
  <div class=af style="left:112px;top:92px"><i>नाम / Name</i>SAMPLE NAME</div>
  <div class=af style="left:112px;top:134px"><i>पता / Address</i><u></u><u style="width:150px"></u><u style="width:110px"></u></div>
  <div class=aqr>${qr()}</div>
  <div class=anum>XXXX XXXX 0000</div>
  <div class=asmp>SAMPLE</div>
  <div class=afoot></div>
  <div class=rs>${badge}</div>
</div>`;
const PHONE = (hi) => `<div class=phone><div class=scr>
  <div class=ph><em>DEMO</em>Address Update</div>
  <div class="row ${hi === 1 ? 'on' : ''}">Use your documents<s>›</s></div>
  <div class="row ${hi === 2 ? 'on' : ''}">Use family member's Aadhaar<s>›</s></div>
</div></div>`;
const html = (t) => `<!doctype html><meta charset=utf8><style>
${face(500)}${face(700)}${face(800)}${face(900)}
*{box-sizing:border-box;margin:0}
body{width:1280px;height:720px;overflow:hidden;font-family:PL,PD;position:relative;background:linear-gradient(135deg,#FFF9DC 0%,#FFF0B8 55%,#FFE28A 100%)}
.top{position:absolute;left:0;right:0;top:0;height:18px;background:#F28C1E}
.glow{position:absolute;right:-140px;top:60px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0%,rgba(255,255,255,0) 68%)}
.phone{position:absolute;left:984px;top:30px;width:262px;height:360px;border-radius:34px;background:#11161F;padding:9px;transform:rotate(5deg);box-shadow:0 20px 46px rgba(120,80,0,.36)}
.scr{width:100%;height:100%;border-radius:26px;background:#F4F6FA;overflow:hidden}
.ph{height:74px;background:#12284C;color:#fff;font-weight:800;font-size:16px;white-space:nowrap;display:flex;align-items:flex-end;gap:8px;padding:0 14px 12px}
.ph em{font-style:normal;font-size:11px;font-weight:800;letter-spacing:1.5px;border:1.5px solid rgba(255,255,255,.85);border-radius:5px;padding:1px 6px;margin-bottom:3px}
.row{margin:14px 12px 0;background:#fff;border:2.5px solid #D9DEE7;border-radius:13px;padding:13px 12px;font-weight:800;font-size:15px;line-height:1.25;display:flex;justify-content:space-between;align-items:center;color:#16202E}
.row s{text-decoration:none;font-size:22px;color:#A9B2C0}
.row.on{border-color:#E8590C;background:#FFF3EA;box-shadow:0 6px 16px rgba(232,89,12,.28)}.row.on s{color:#E8590C}
.acard{position:absolute;left:776px;top:352px;width:480px;height:303px;border-radius:20px;transform:rotate(-5deg) scale(.9);box-shadow:0 26px 60px rgba(90,60,0,.42),0 0 0 3px #fff;background:#fffdf7;color:#1b2335}
.aband{position:absolute;left:0;right:0;top:0;height:16px;border-radius:20px 20px 0 0;background:#E8590C}
.ahead{position:absolute;left:22px;top:26px;font-weight:800;font-size:13px;line-height:1.25;letter-spacing:2px}
.ahead b{font-weight:900;font-size:24px;letter-spacing:0}
.aph{position:absolute;left:22px;top:96px;width:76px;height:92px;border:2px solid #fff;border-radius:4px;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,.22)}
.aph svg{width:100%;height:100%;display:block}
.af{position:absolute;font-weight:800;font-size:17px;line-height:1.25;white-space:nowrap}
.af i{display:block;font-style:normal;font-weight:500;font-size:10.5px;opacity:.75}
.af u{display:block;width:190px;height:9px;border-radius:5px;background:#D5DBE5;margin-top:7px;text-decoration:none}
.aqr{position:absolute;right:22px;top:30px;width:78px;height:78px;background:#fff;padding:5px;display:grid;grid-template-columns:repeat(11,1fr);border-radius:4px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}
.anum{position:absolute;left:0;right:0;bottom:30px;text-align:center;font-weight:900;font-size:34px;letter-spacing:5px;color:#111c33}
.asmp{position:absolute;left:0;right:0;top:118px;text-align:center;font-weight:900;font-size:62px;letter-spacing:8px;color:rgba(214,30,46,.12);transform:rotate(-12deg);-webkit-text-stroke:1.5px rgba(214,30,46,.34)}
.afoot{position:absolute;left:0;right:0;bottom:0;height:14px;border-radius:0 0 20px 20px;background:#12284C}
.rs{position:absolute;right:-18px;bottom:-52px;background:${t.col};color:#fff;font-weight:900;font-size:46px;line-height:1;padding:14px 22px 12px;border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.35);border:4px solid #fff;white-space:nowrap;transform:rotate(5deg)}
.tag{position:absolute;left:54px;top:58px;background:#F28C1E;color:#fff;font-weight:800;font-size:44px;line-height:1.25;padding:8px 26px 6px;border-radius:14px;box-shadow:0 6px 16px rgba(160,90,0,.3)}
.big{position:absolute;left:54px;top:176px;font-weight:900;color:#0B1B3A;font-size:${t.fa}px;line-height:1.22;letter-spacing:-1px;white-space:nowrap;text-shadow:0 4px 0 rgba(255,255,255,.9)}
.big span{color:${t.col};font-size:${t.fb}px}
.strip{position:absolute;left:54px;bottom:46px;background:#0B1B3A;color:#FFE48A;font-weight:800;font-size:40px;line-height:1.3;padding:9px 24px 6px;border-radius:14px;box-shadow:0 8px 20px rgba(60,40,0,.3);white-space:nowrap}
</style><div class=top></div><div class=glow></div>${PHONE(t.hi)}${AAD(t.badge)}
<div class=tag>${t.tag}</div><div class=big>${t.a}<br><span>${t.b}</span></div><div class=strip>${t.strip}</div>`;
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })).newPage();
  for (const t of T) {
    require('fs').writeFileSync(`${OUT}/t.html`, html(t)); await p.goto(`file://${OUT}/t.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    await p.screenshot({ path: `${OUT}/aadhaar-address-update-thumbnail-${t.n}.jpg`, type: 'jpeg', quality: 93 });
  }
  require('fs').unlinkSync(`${OUT}/t.html`); await b.close(); console.log('done');
})();
