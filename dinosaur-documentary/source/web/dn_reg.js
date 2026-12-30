import * as Z from './dn.js';
const d = (duration, build, o = {}) => ({ duration, build, ss: 1, msaa: 4, ...o });
export const DLIST = Object.keys(Z).filter(k => /^D[A-Z]\d$/.test(k));
export const DSHOTS = {};
const VOL = ['DC1', 'DE3', 'DH2'];
for (const k of DLIST) DSHOTS[k] = d(16, Z[k], VOL.includes(k) ? { volScale: 0.5 } : {});
