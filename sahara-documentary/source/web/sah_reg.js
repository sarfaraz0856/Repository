import * as Z from './sah.js';
const d = (duration, build, o = {}) => ({ duration, build, ss: 1, msaa: 4, ...o });
export const ZLIST = ['ZA1', 'ZA2', 'ZA3', 'ZB1', 'ZB3', 'ZC1', 'ZC2', 'ZC3', 'ZD1', 'ZD2', 'ZD3', 'ZE1', 'ZE2', 'ZF1', 'ZF2', 'ZG1', 'ZG2', 'ZH1', 'ZH2', 'ZI1', 'ZI2', 'ZK1', 'ZL1', 'ZL2', 'ZM1', 'ZM2', 'ZN1', 'ZN2', 'ZO1', 'ZO2', 'ZO3', 'ZP1', 'ZA4', 'ZB2', 'ZC4', 'ZF3', 'ZQ1', 'ZQ2', 'ZR1', 'ZK2', 'ZL3', 'ZP2', 'ZG3'];
export const ZSHOTS = {};
for (const k of ZLIST) ZSHOTS[k] = d(16, Z[k], k === 'ZN1' ? { volScale: 0.5 } : {});
