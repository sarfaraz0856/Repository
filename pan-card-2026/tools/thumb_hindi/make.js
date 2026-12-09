// Hindi YouTube thumbnails (1280x720). Needs: npm i @fontsource/poppins (in this folder), then: node make.js
const { chromium } = require('playwright');
const path = require('path');
const D = __dirname, F = (f) => 'file://' + path.join(D, 'node_modules/@fontsource/poppins/files', f);
const face = (w) => [['devanagari', 'PD'], ['latin', 'PL']].map(([s, fam]) => `@font-face{font-family:${fam};font-weight:${w};src:url(${F(`poppins-${s}-${w}-normal.woff2`)}) format('woff2')}`).join('');
// crop = which part of the 1056x594 screen frame the inset shows: [x, y, w]
const T = [
  { n: 1, tag: 'नया Form 93', a: 'PAN कार्ड', b: 'ऑनलाइन अप्लाई', col: '#FFC21A', strip: 'Protean (NSDL) की ऑफिशियल साइट से', img: 'form.jpg', crop: [38, 172, 520], fa: 128, fb: 92 },
  { n: 2, tag: 'ध्यान दें', a: 'आधार कार्ड', b: 'DOB प्रूफ नहीं!', col: '#FF4B4B', strip: 'PAN कार्ड के लिए कौन से डॉक्यूमेंट लगेंगे', img: 'docs.jpg', crop: [290, 195, 480], fa: 120, fb: 106 },
  { n: 3, tag: 'स्टेप बाय स्टेप', a: 'घर बैठे बनाएं', b: 'नया PAN कार्ड', col: '#FFC21A', strip: 'फीस ₹107 तक • नया Form 93', img: 'fees.jpg', crop: [530, 40, 470], fa: 112, fb: 112 },
];
const html = (t) => { const [cx, cy, cw] = t.crop; const W = 470, k = W / cw, H = 390; return `<!doctype html><meta charset=utf8><style>
${face(700)}${face(800)}${face(900)}
*{box-sizing:border-box;margin:0}
body{width:1280px;height:720px;overflow:hidden;font-family:PL,PD;background:#07132B;position:relative}
.bg{position:absolute;inset:-30px;background:url(file://${D}/${t.img}) center/cover;filter:blur(9px) brightness(.38) saturate(.8)}
.sh{position:absolute;inset:0;background:linear-gradient(100deg,rgba(5,14,36,.97) 0%,rgba(5,14,36,.9) 46%,rgba(5,14,36,.25) 78%,rgba(5,14,36,.05) 100%)}
.shot{position:absolute;left:800px;top:196px;width:${W}px;height:${H}px;border-radius:18px;border:7px solid #fff;overflow:hidden;transform:rotate(-4deg);box-shadow:0 30px 70px rgba(0,0,0,.65);background:#fff}
.shot i{position:absolute;left:0;top:0;width:${1056 * k}px;height:${594 * k}px;background:url(file://${D}/${t.img}) 0 0/100% 100%;transform:translate(${-cx * k}px,${-cy * k}px)}
.tag{position:absolute;left:54px;top:48px;background:#FF8A00;color:#1B1300;font-weight:800;font-size:44px;line-height:1.25;padding:8px 26px 6px;border-radius:14px;box-shadow:0 8px 20px rgba(0,0,0,.4)}
.big{position:absolute;left:54px;top:168px;font-weight:900;color:#fff;font-size:${t.fa}px;line-height:1.22;letter-spacing:-1px;white-space:nowrap;text-shadow:0 6px 0 rgba(0,0,0,.55),0 10px 34px rgba(0,0,0,.75);-webkit-text-stroke:2px rgba(0,0,0,.35);paint-order:stroke fill}
.big span{color:${t.col};font-size:${t.fb}px}
.strip{position:absolute;left:54px;bottom:46px;background:#fff;color:#07132B;font-weight:800;font-size:40px;line-height:1.3;padding:9px 24px 6px;border-radius:14px;box-shadow:0 10px 24px rgba(0,0,0,.45);white-space:nowrap}
</style><div class=bg></div><div class=sh></div><div class=shot><i></i></div>
<div class=tag>${t.tag}</div><div class=big>${t.a}<br><span>${t.b}</span></div><div class=strip>${t.strip}</div>`; };
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })).newPage();
  for (const t of T) {
    require('fs').writeFileSync(`${D}/t${t.n}.html`, html(t)); await p.goto(`file://${D}/t${t.n}.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    console.log(await p.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').length + ' fonts loaded'));
    const ov = await p.evaluate(() => { const g = (s) => document.querySelector(s).getBoundingClientRect(); return { big: Math.round(g('.big').right), strip: Math.round(g('.strip').right) }; });
    await p.screenshot({ path: `${D}/t${t.n}.png` }); await p.screenshot({ path: `${D}/pan-card-online-apply-thumbnail-${t.n}.jpg`, type: 'jpeg', quality: 93 });
    console.log(t.n, JSON.stringify(ov));
  }
  await b.close();
})();
