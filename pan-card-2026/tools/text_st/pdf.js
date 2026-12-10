// A4 PDF of the upload kit:  node pdf.js <kit.html> <out.pdf> <poppins files dir>   (thumbnails must sit next to kit.html)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const [src, out, fonts] = process.argv.slice(2);
  const tmp = path.join(path.dirname(path.resolve(src)), '_kit_print.html');
  fs.writeFileSync(tmp, fs.readFileSync(src, 'utf8').replace(/FONTS\//g, 'file://' + path.resolve(fonts) + '/'));
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close(); fs.unlinkSync(tmp); console.log('pdf', out);
})();
