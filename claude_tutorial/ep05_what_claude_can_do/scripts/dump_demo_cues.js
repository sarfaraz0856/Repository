// Merge the demo screen's own sound cues (cursor clicks, sent messages, panels/captions) into a cues file.
// Usage: node dump_demo_cues.js <timings.json> <cues_in.json> <cues_out.json>
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const [tim, cin, cout] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.resolve(__dirname, '../graphics/scenes_ep05_demo.html'));
  const d = await p.evaluate(T => { window.TIM = T; window.init(); return window.DEMO_CUES; }, JSON.parse(fs.readFileSync(tim)));
  const c = JSON.parse(fs.readFileSync(cin)); const r = a => [...new Set(a.map(x => +x.toFixed(3)))].sort((x, y) => x - y);
  c.clicks = r([...(c.clicks || []), ...d.clicks]); c.pops = r([...c.pops, ...d.pops]); c.chips = r([...c.chips, ...d.chips]);
  fs.writeFileSync(cout, JSON.stringify(c, null, 1)); console.log({ clicks: c.clicks.length, pops: c.pops.length, chips: c.chips.length });
  await b.close();
})();
