// Hindenburg shot registry (merged into SHOTS by shots.js)
import { HZ } from './hind1.js';
import { HA1, HA2, HA3, HA4, HA5, HA6, HA7, HJ1, HJ2 } from './hind2.js';
import { HB1, HB2, HB3, HC1, HC2, HC3, HD1, HD2, HD3 } from './hind3.js';
import { HE1, HE2, HE3, HE4, HF1, HF2, HG1, HG2, HH1, HH2, HH3, HI1 } from './hind4.js';
import { HK1, HK2, HL1, HM1, HM2, HM3 } from './hind5.js';
import { TC6 } from './tita4.js';
const d = (duration, build) => ({ duration, build, ss: 1, msaa: 4 });
export const HSHOTS = {
  HZ: d(8, HZ),
  HA1: d(16, HA1), HA2: d(12, HA2), HA3: d(16, HA3), HA4: d(16, HA4), HA5: d(16, HA5), HA6: d(14, HA6), HA7: d(16, HA7), HJ1: d(16, HJ1), HJ2: d(16, HJ2),
  HB1: d(16, HB1), HB2: d(16, HB2), HB3: d(16, HB3), HC1: d(16, HC1), HC2: d(16, HC2), HC3: d(16, HC3), HD1: d(16, HD1), HD2: d(14, HD2), HD3: d(14, HD3),
  HE1: d(16, HE1), HE2: d(16, HE2), HE3: d(14, HE3), HE4: d(14, HE4), HF1: d(16, HF1), HF2: d(16, HF2), HG1: d(16, HG1), HG2: d(16, HG2), HH1: d(16, HH1), HH2: d(16, HH2), HH3: d(16, HH3), HI1: d(16, HI1),
  HK1: d(16, HK1), HK2: d(14, HK2), HK3: d(14, TC6), HL1: d(14, HL1), HM1: d(16, HM1), HM2: d(14, HM2), HM3: d(16, HM3),
};
