import { islandH } from './web/lib/krakatoa.js';
import fs from 'fs';
const N = 400, X0 = -7000, X1 = 6000, Z0 = -6000, Z1 = 7000, out = {};
for (const st of ['pre', 'post']) { const a = []; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) a.push(Math.round(islandH(X0 + (X1 - X0) * i / (N - 1), Z0 + (Z1 - Z0) * j / (N - 1), st))); out[st] = a; }
fs.writeFileSync('out/kk_grid.json', JSON.stringify({ N, X0, X1, Z0, Z1, ...out }));
console.log('ok');
