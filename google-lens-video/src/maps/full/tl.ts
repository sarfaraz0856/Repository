import data from '../full_timeline.json';

export type Cue = {file: string; text: string; from: number; dur: number};
export type FScene = {id: string; title: string; from: number; dur: number; cues: Cue[]};
export const FT = data as {fps: number; durationInFrames: number; scenes: FScene[]};
export const sc = (id: string) => FT.scenes.find((s) => s.id === id)!;

/** scene-local helpers: c(i) cue start, e(i) cue end, w(i, word) when a word is spoken (i is 1-based line number) */
export const loc = (id: string) => {
  const s = sc(id);
  const q = (i: number) => s.cues[i - 1];
  const c = (i: number) => q(i).from - s.from;
  const e = (i: number) => q(i).from + q(i).dur - s.from;
  const w = (i: number, word: string, nth = 0) => {
    const t = q(i).text;
    let idx = -1;
    for (let k = 0; k <= nth; k++) idx = t.indexOf(word, idx + 1);
    if (idx < 0) throw new Error(`word "${word}" not in ${id}_${i}`);
    return Math.round(c(i) + (q(i).dur * idx) / t.length);
  };
  return {c, e, w, dur: s.dur};
};
