import { PZ, PZ2, PZ3 } from './pomp1.js';
import * as P2 from './pomp2.js';
import * as P3 from './pomp3.js';
import * as P4 from './pomp4.js';
const d = (duration, build, o = {}) => ({ duration, build, ss: 1, msaa: 4, ...o });
export const DUR = { PA5: 10, PA1: 16, PA2: 16, PA3: 16, PA4: 14, PB1: 16, PB2: 14, PB3: 14, PB4: 14, PB5: 16, PC1: 16, PC2: 14, PC3: 14, PC4: 12,
  PD1: 16, PD2: 16, PD3: 16, PD4: 16, PD5: 16, PD6: 12, PD7: 16, PD8: 14, PE1: 16, PE2: 14, PE3: 16, PE4: 16, PF1: 16, PF2: 16, PF3: 14,
  PG1: 16, PG2: 16, PH1: 14, PH2: 16, PH3: 12, PH4: 16, PI1: 14, PI2: 16, PI3: 12, PJ1: 16, PJ2: 16, PJ3: 16, PJ4: 16 };
const VOL = new Set(['PC2', 'PD1', 'PD2', 'PD3', 'PD4', 'PD7', 'PE1', 'PE3', 'PE4', 'PF2', 'PJ1']);
export const PSHOTS = { PZ: d(8, PZ), PZ2: d(8, PZ2), PZ3: d(8, PZ3, { volScale: 0.5 }) };
for (const [k, v] of Object.entries(DUR)) { const b = P2[k] || P3[k] || P4[k]; if (b) PSHOTS[k] = d(v, b, VOL.has(k) ? { volScale: 0.5 } : {}); }
