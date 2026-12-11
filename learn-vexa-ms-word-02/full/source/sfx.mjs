globalThis.document = {createElement: () => ({getContext: () => ({font: '', measureText: (s) => ({width: s.length * 7.2})})})};
const {buildStory} = await import('./dist/story.cjs');
import fs from 'fs';
const TL = JSON.parse(fs.readFileSync('src2/timeline.json'));
const E = buildStory(TL);
fs.writeFileSync('../full/sfx.json', JSON.stringify({sfx: E.sfx.map(s => [+s.t.toFixed(3), s.k]), chips: E.chips, cards: E.evs.length, keycaps: E.keycaps.map(k => k.t)}));
console.log('sfx', E.sfx.length, 'chips', E.chips.length);
