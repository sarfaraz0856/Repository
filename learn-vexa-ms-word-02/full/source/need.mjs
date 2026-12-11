globalThis.document = {createElement: () => ({getContext: () => ({font: '', measureText: (s) => ({width: s.length * 7.2})})})};
globalThis.__NEED_ONLY = true;
const {buildStory} = await import('./dist/story.cjs');
import fs from 'fs';
const TL = JSON.parse(fs.readFileSync('../full/timeline.json'));
const E = buildStory(TL);
const ids = Object.keys(TL.beats);
const pads = JSON.parse(fs.readFileSync('../full/pads.json'));
let ch = 0;
for (const [id, ov] of Object.entries(E.need)) { const prev = ids[ids.indexOf(id) - 1]; pads[prev] = +((pads[prev] || 0) + ov + 0.05).toFixed(2); ch++; console.log('pad', prev, pads[prev]); }
fs.writeFileSync('../full/pads.json', JSON.stringify(pads, null, 0));
console.log('changes', ch);
