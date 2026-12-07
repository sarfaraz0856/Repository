import data from '../full_timeline.json';

export type Cue = {file: string; text: string; from: number; dur: number};
export type FScene = {id: string; title: string; from: number; dur: number; cues: Cue[]};
export const FT = data as {fps: number; durationInFrames: number; scenes: FScene[]};
export const sc = (id: string) => FT.scenes.find((s) => s.id === id)!;

/** scene-local helpers: c(i) cue start, e(i) cue end (i is the 1-based line number) */
export const loc = (id: string) => {
  const s = sc(id);
  const q = (i: number) => s.cues[Math.min(i, s.cues.length) - 1];
  const c = (i: number) => (i > s.cues.length ? s.dur + 30 : q(i).from - s.from);
  const e = (i: number) => q(i).from + q(i).dur - s.from;
  return {c, e, dur: s.dur, n: s.cues.length};
};
