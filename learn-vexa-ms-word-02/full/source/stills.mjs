import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const frames = process.argv.slice(2);
const CH = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = process.env.SERVE || await bundle({entryPoint: path.resolve('src2/index.jsx')});
console.log('bundle', serveUrl);
const comp = await selectComposition({serveUrl, id: 'Full', browserExecutable: CH});
for (const f of frames) {
  const [name, fr] = f.split(':');
  await renderStill({composition: comp, serveUrl, frame: +fr, output: `st2/${name}.jpg`, imageFormat: 'jpeg', jpegQuality: 70, browserExecutable: CH, scale: 0.5});
  console.log('done', name);
}
