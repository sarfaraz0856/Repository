// Renders terminal frame / overlay PNGs from graphics/term_frame.html.
// Usage: node render_overlays.js <jobs.json> <out_dir>   where jobs.json = [{"name":"x.png","q":"mode=key&k=Esc"}...]
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const [jobsFile, outDir] = process.argv.slice(2);
(async () => {
  const jobs = JSON.parse(fs.readFileSync(jobsFile)); fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const j of jobs) {
    await page.goto('file://' + path.resolve(__dirname, '../graphics/term_frame.html') + '?' + j.q);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(outDir, j.name), omitBackground: !(j.q.startsWith('mode=frame') || j.q.startsWith('mode=bg')) });
  }
  await browser.close();
})();
