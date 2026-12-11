globalThis.document = {createElement: () => ({getContext: () => ({font: '', measureText: (s) => ({width: s.length * 7.2})})})};
const {buildStory} = await import('./dist/story.cjs');
import fs from 'fs';
const TL = JSON.parse(fs.readFileSync('../full/timeline.json'));
const E = buildStory(TL);
// overflow check: for each beat, latest scheduled thing inside it vs next beat start
const ids = Object.keys(TL.beats);
const all = [...E.evs.map(e => e.t), ...E.mouse.map(m => m.t)];
for (let i = 0; i < ids.length - 1; i++) {
  const b = TL.beats[ids[i]], nx = TL.beats[ids[i + 1]].s;
  const inside = all.filter(t => t >= b.s && t < nx + 6);
}
// check per-mouse ordering issues
const acts = E.acts; let bad = 0;
for (let i = 1; i < acts.length; i++) if (acts[i].t - acts[i-1].t < 0.18 && !acts[i].drag) { bad++; if (bad < 40) console.log('tight', acts[i-1].t.toFixed(2), acts[i].t.toFixed(2), JSON.stringify(acts[i].target).slice(0,40)); }
console.log('acts', acts.length, 'evs', E.evs.length, 'tight', bad);
// sample state at many times to catch crashes
for (let t = 0; t < TL.total; t += 0.5) E.stateAt(t);
console.log('ok', TL.total);
