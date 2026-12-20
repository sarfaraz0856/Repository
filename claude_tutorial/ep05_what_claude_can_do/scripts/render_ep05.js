// Renders graphics/scenes_ep05.html frames [f0, f1) at 30 fps into an H.264 segment, or writes PNG stills.
// Usage: node render_ep05.js <timings.json> <out.mp4> <f0> <f1>      |  node render_ep05.js <timings.json> --stills <dir> t1,t2,...
const { chromium } = require('playwright'); const { spawn } = require('child_process');
const path = require('path'); const fs = require('fs');
const [tim, out, a3, a4] = process.argv.slice(2); const FPS = 30;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto('file://' + path.resolve(__dirname, '../graphics/' + (process.env.SCENES_HTML || 'scenes_ep05.html')));
  await page.evaluate(T => { window.TIM = T; window.init(); }, JSON.parse(fs.readFileSync(tim)));
  await page.evaluate(() => document.fonts.ready);
  if (out === '--stills') {
    for (const t of a4.split(',').map(Number)) { await page.evaluate(t => window.render(t), t); await page.screenshot({ path: `${a3}/s_${t.toFixed(1).padStart(6, '0')}.png` }); }
    await browser.close(); return;
  }
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium',
    '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-g', '60', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const write = b => new Promise(r => ff.stdin.write(b) ? r() : ff.stdin.once('drain', r));
  for (let i = +a3; i < +a4; i++) {
    await page.evaluate(t => window.render(t), i / FPS); await write(await page.screenshot({ type: 'png' }));
    if ((i - a3) % 300 === 0) console.log(`${path.basename(out)} ${i - a3}/${a4 - a3}`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close();
})();
