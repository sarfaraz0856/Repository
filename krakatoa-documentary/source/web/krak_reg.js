import * as K1 from './krak1.js';
import * as K2 from './krak2.js';
const d = (duration, build, o = {}) => ({ duration, build, ss: 1, msaa: 4, ...o });
export const KDUR = { KA1: 16, KA2: 16, KA3: 16, KB1: 16, KB2: 16, KB3: 16, KC1: 16, KD1: 16, KD2: 16, KD3: 18, KE1: 16, KE2: 16, KE3: 16,
  KF1: 16, KF2: 18, KF3: 14, KH1: 16, KH2: 16, KH3: 16, KH4: 16, KI1: 16, KJ1: 16, KK1: 16, KK2a: 12, KK2b: 12, KL1: 16, KL2: 16,
  KM1: 16, KM2: 16, KN1: 14, KO1: 16, KO2: 16, KO3: 18 };
const VOL = new Set(['KC1', 'KD1', 'KD2', 'KD3', 'KE2', 'KE3', 'KF1', 'KF2', 'KI1', 'KO1', 'KO2', 'KO3']);
export const KSHOTS = { KZ: d(8, K1.KZ), KZ2: d(8, K1.KZ2), KZ4: d(8, K1.KZ4, { volScale: 0.5 }) };
for (const [k, v] of Object.entries(KDUR)) KSHOTS[k] = d(v, K2[k], VOL.has(k) ? { volScale: 0.5 } : {});
