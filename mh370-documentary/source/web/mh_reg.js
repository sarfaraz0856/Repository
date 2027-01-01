import * as Z from './mh.js';
const d = (duration, build, o = {}) => ({ duration, build, ss: 1, msaa: 4, ...o });
export const MLIST = Object.keys(Z).filter(k => /^M[A-Z]\d$/.test(k));
export const MSHOTS = {};
for (const k of MLIST) MSHOTS[k] = d(16, Z[k]);
