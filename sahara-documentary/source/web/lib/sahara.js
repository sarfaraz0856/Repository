// SAHARA: the set. Metres, +x east, +z south. Sea level (lakes, the Nile) is y = 0.
// Terrains: the erg (dune sea), the green Sahara (savanna with a lake and a river), the hamada (rock plateau with a canyon),
// a dry lake bed, the Nile valley. Props: camels, savanna animals, acacias, huts, canoes, skeletons, a whale skeleton,
// rock-art walls (our own drawings), pyramids, a mud mosque, tents, stars.
import * as THREE from 'three';
import { ATM } from './atmos.js';
import { mulberry32, smoothstep, clamp, lerp } from './util.js';
import { mergeGeos } from './city.js';
import { baseWorld, MODES, SKY, lit, V3, fbm } from './krakatoa.js';
export { V3, lit, fbm };
const C = (r, g, b) => new THREE.Color(r, g, b);

// ---------------- skies and looks ----------------
SKY.sday = { uZenith: [0.03, 0.14, 0.46], uHorizon: [0.5, 0.64, 0.82], uCloudBright: [1.2, 1.15, 1.05], uCloudShade: [0.55, 0.55, 0.58], uCloudCover: 0.06, uCloudScale: 1.6, uSunCol: [1.3, 1.15, 0.95] };
SKY.sdawn = { uZenith: [0.06, 0.15, 0.42], uHorizon: [0.98, 0.6, 0.32], uDawn: [1.1, 0.5, 0.14], uDawnPow: 3.0, uCloudBright: [1.3, 0.85, 0.55], uCloudShade: [0.35, 0.27, 0.3], uCloudCover: 0.12, uSunCol: [1.6, 0.95, 0.5] };
SKY.sdusk = { uZenith: [0.08, 0.07, 0.2], uHorizon: [1.0, 0.42, 0.16], uDawn: [1.4, 0.36, 0.06], uDawnPow: 2.4, uCloudBright: [1.4, 0.55, 0.25], uCloudShade: [0.25, 0.12, 0.14], uCloudCover: 0.18, uSunCol: [1.7, 0.6, 0.2] };
SKY.snight = { uZenith: [0.004, 0.007, 0.02], uHorizon: [0.02, 0.028, 0.05], uDawn: [0, 0, 0], uCloudBright: [0.03, 0.035, 0.05], uCloudShade: [0.008, 0.009, 0.012], uCloudCover: 0.03, uSunCol: [0.5, 0.55, 0.7], uSunDisk: 400 };
SKY.sstorm = { uZenith: [0.42, 0.33, 0.2], uHorizon: [0.62, 0.48, 0.3], uDawn: [0.2, 0.1, 0.03], uCloudBright: [0.7, 0.55, 0.36], uCloudShade: [0.4, 0.3, 0.2], uCloudCover: 0.9, uSunCol: [0.9, 0.6, 0.3], uSunDisk: 0 };
SKY.sgreen = { uZenith: [0.04, 0.17, 0.5], uHorizon: [0.5, 0.66, 0.86], uCloudBright: [1.25, 1.22, 1.16], uCloudShade: [0.5, 0.54, 0.62], uCloudCover: 0.2, uCloudScale: 1.3, uSunCol: [1.25, 1.12, 0.95] };
const LK = (o) => Object.assign({ uExposure: 1.0, uLookPow: 1.2, uLookSat: 1.08, uBloom: 0.05, uHalation: 0.05, uVignette: 0.45, uGrain: 0.045, uHighTint: [1.05, 1.0, 0.92] }, o);
MODES.sday = { sun: [120, 38], sky: SKY.sday, sunCol: [1, 0.9, 0.74], sunI: 3.0, skyCol: [0.5, 0.6, 0.8], hemiI: 0.8, fog: [0.72, 0.7, 0.66], density: 0.00002, fogH: 700, glowCol: [0.35, 0.28, 0.18], look: LK({}) };
MODES.sdawn = { sun: [100, 9], sky: SKY.sdawn, sunCol: [1.0, 0.62, 0.32], sunI: 3.4, skyCol: [0.42, 0.44, 0.62], hemiI: 0.9, fog: [0.85, 0.6, 0.42], density: 0.00003, fogH: 500, glowCol: [0.8, 0.4, 0.14], look: LK({ uExposure: 1.08, uLookPow: 1.16, uBloom: 0.08, uHalation: 0.1, uHighTint: [1.1, 1.0, 0.86] }) };
MODES.sdusk = { sun: [262, 6], sky: SKY.sdusk, sunCol: [1.2, 0.5, 0.2], sunI: 3.0, skyCol: [0.5, 0.36, 0.5], hemiI: 1.3, fog: [0.8, 0.4, 0.22], density: 0.00004, fogH: 500, glowCol: [1.0, 0.36, 0.08], look: LK({ uExposure: 1.12, uLookPow: 1.16, uBloom: 0.1, uHalation: 0.12, uHighTint: [1.1, 0.98, 0.86] }) };
MODES.snight = { sun: [215, 42], sky: SKY.snight, sunCol: [0.55, 0.65, 0.95], sunI: 0.22, skyCol: [0.1, 0.13, 0.22], hemiI: 0.3, fog: [0.012, 0.016, 0.03], density: 0.00004, fogH: 800, glowCol: [0, 0, 0], look: LK({ uExposure: 1.5, uLookPow: 1.26, uLookSat: 0.9, uBloom: 0.14, uHalation: 0.16, uVignette: 0.6, uGrain: 0.06, uHighTint: [1.0, 1.0, 1.02] }) };
MODES.sstorm = { sun: [200, 40], sky: SKY.sstorm, sunCol: [1.0, 0.7, 0.4], sunI: 1.2, skyCol: [0.6, 0.48, 0.3], hemiI: 1.1, fog: [0.6, 0.46, 0.28], density: 0.0009, fogH: 2500, glowCol: [0.3, 0.2, 0.08], look: LK({ uExposure: 1.05, uLookSat: 0.9, uVignette: 0.55, uGrain: 0.055 }) };
MODES.sgreen = { sun: [125, 42], sky: SKY.sgreen, sunCol: [1, 0.93, 0.8], sunI: 3.0, skyCol: [0.5, 0.6, 0.76], hemiI: 1.05, fog: [0.58, 0.68, 0.8], density: 0.000014, fogH: 800, glowCol: [0.3, 0.26, 0.2], look: LK({ uLookSat: 1.12, uHighTint: [1.03, 1.0, 0.95] }) };
MODES.shaze = { sun: [170, 48], sky: Object.assign({}, SKY.sday, { uZenith: [0.3, 0.36, 0.46], uHorizon: [0.78, 0.72, 0.6], uCloudCover: 0.3 }), sunCol: [1, 0.88, 0.7], sunI: 3.2, skyCol: [0.6, 0.58, 0.55], hemiI: 1.1, fog: [0.76, 0.68, 0.54], density: 0.00011, fogH: 1800, glowCol: [0.4, 0.3, 0.16], look: LK({ uLookSat: 0.95 }) };
export const look = (mode, o = {}) => Object.assign({}, MODES[mode].look, o);

// ---------------- heights ----------------
const SAND = [0.74, 0.4, 0.15], SAND2 = [0.86, 0.55, 0.24], RED = [0.55, 0.26, 0.12], GRASS = [0.2, 0.25, 0.07], GRASS2 = [0.32, 0.3, 0.1], MUD = [0.42, 0.36, 0.28], ROCK = [0.22, 0.15, 0.1], PALE = [0.78, 0.76, 0.7];
// the erg: transverse dunes, gentle windward slope and a steep slip face, crests about 520 m apart
export function ergH(x, z) {
  const A = 75 * (0.35 + 1.3 * fbm(x / 3000 + 9, z / 3000, 2));
  const u = (x + 0.35 * z + 1500 * fbm(x / 2400 + 3, z / 2400, 3) + 260 * fbm(x / 600, z / 600 + 8, 2)) / 560, s = u - Math.floor(u);
  const prof = s < 0.72 ? Math.pow(s / 0.72, 1.35) : Math.pow(1 - (s - 0.72) / 0.28, 0.85);
  const u2 = (z - 0.5 * x + 300 * fbm(x / 900, z / 900 + 5, 2)) / 170, s2 = u2 - Math.floor(u2);
  const p2 = s2 < 0.7 ? s2 / 0.7 : 1 - (s2 - 0.7) / 0.3;
  return 30 + 150 * fbm(x / 3400, z / 3400, 3) + 40 * Math.pow(fbm(x / 1100 + 5, z / 1100, 3), 2) + A * prof + 7 * p2 * (0.3 + prof) + 2.5 * fbm(x / 40, z / 40, 2);
}
export const LAKE = V3(2600, 0, -1400);
export function riverZ(x) { return 900 + 700 * Math.sin(x / 1500) + 260 * Math.sin(x / 520 + 1.3); }
// the green Sahara: rolling savanna, a lake in a basin, a river running into it from the west
export function greenH(x, z) {
  let h = 9 + 26 * fbm(x / 2000, z / 2000, 4) + 3 * fbm(x / 160, z / 160, 3);
  const d = Math.hypot(x - LAKE.x, (z - LAKE.z) * 1.25) + 500 * (fbm(x / 1300 + 7, z / 1300, 3) - 0.5);
  h -= 62 * smoothstep(2900, 1400, d);
  if (x < LAKE.x) { const dr = Math.abs(z - riverZ(x)); h = Math.min(h, lerp(-3.5, h, smoothstep(22, 85, dr))); }
  return h;
}
// a shore on a very large lake (Mega-Chad): land for x < shore, water to the horizon
export function megaH(x, z) {
  const s = 220 * Math.sin(z / 900) + 120 * Math.sin(z / 330 + 2), d = x - s;
  return d > 0 ? -0.5 - d * 0.012 - Math.max(0, d - 300) * 0.03 : 0.5 - d * 0.012 + 22 * smoothstep(-300, -2500, d) * fbm(x / 1500, z / 1500, 3) + 2 * fbm(x / 120, z / 120, 2);
}
// the hamada: a stony plateau with mesas, and one canyon running east-west near z = 0
export function rockH(x, z) {
  let h = 40 + 30 * fbm(x / 2500, z / 2500, 3) + 3 * fbm(x / 90, z / 90, 3);
  const m = fbm(x / 1500 + 4, z / 1500 + 2, 4);
  const mesa = smoothstep(0.52, 0.565, m);
  h += mesa * (150 + 50 * fbm(x / 700, z / 700, 2)) + smoothstep(0.44, 0.52, m) * 26;
  const cz = 260 * Math.sin(x / 1100) + 90 * Math.sin(x / 370 + 1), dc = Math.abs(z - cz);
  const wall = smoothstep(55, 150, dc + 30 * fbm(x / 60, z / 60, 2));
  h = lerp(Math.min(h, 12 + 4 * fbm(x / 200, z / 200, 2)), Math.max(h, 105 + 20 * fbm(x / 600, z / 600, 2)) * smoothstep(1500, 300, dc) + h * (1 - smoothstep(1500, 300, dc)), wall);
  return h;
}
export const canyonZ = (x) => 260 * Math.sin(x / 1100) + 90 * Math.sin(x / 370 + 1);
// a dry, flat lake bed (the Bodélé) with low yardangs
export function bedH(x, z) { return 6 + 5 * fbm(x / 1800, z / 1800, 3) + 2.2 * Math.pow(Math.abs(Math.sin((x + 0.3 * z) / 60 + 3 * fbm(x / 500, z / 500, 2))), 6); }
// the Sahel: nearly flat, dry
const _s0 = 10 * fbm(0, 0, 3) + 1.2 * fbm(0, 0, 2);
export function sahelH(x, z) { return 2 + 10 * fbm(x / 2500, z / 2500, 3) + 1.2 * fbm(x / 90, z / 90, 2) - _s0; }
// the Nile valley: the river runs north-south near x = 0, a green floodplain, desert plateaus on both sides
export const nileX = (z) => 380 * Math.sin(z / 2600) + 120 * Math.sin(z / 900 + 1);
export function nileH(x, z) {
  const d = x - nileX(z), a = Math.abs(d);
  let h = a < 260 ? -4 : lerp(-4, 3.5, smoothstep(260, 330, a));
  h += 1.2 * fbm(x / 200, z / 200, 2) * smoothstep(300, 500, a);
  h += smoothstep(1700, 2500, a) * (55 + 40 * fbm(x / 1400, z / 1400, 3)) + smoothstep(2500, 6000, a) * 30;
  return h;
}
// a pool in a hollow among the dunes (the oasis), centred on the origin
export function oasisH(x, z) { const d = Math.hypot(x, z * 1.4) + 14 * Math.sin(Math.atan2(z, x) * 3), e = ergH(x + 9000, z + 4000) - 60; return lerp(Math.min(-2.2 + d * 0.036, 1.2 + d * 0.004), Math.max(e, 3), smoothstep(200, 700, d)); }

// ---------------- colours ----------------
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export function sandCol(x, z, h, ny, base = SAND) {
  if (!Array.isArray(base)) base = SAND;
  const v = 0.86 + 0.28 * fbm(x / 300, z / 300, 3), c = mix3(base, SAND2, fbm(x / 1200 + 2, z / 1200, 2));
  const sh = 0.82 + 0.18 * smoothstep(0.75, 0.97, ny);
  return c.map(q => q * v * sh);
}
export function greenCol(x, z, h, ny) {
  const v = 0.8 + 0.4 * fbm(x / 110, z / 110, 3);
  let c = mix3(GRASS, GRASS2, smoothstep(0.35, 0.7, fbm(x / 700 + 4, z / 700, 3) + 0.25 * (fbm(x / 9, z / 9, 2) - 0.5))).map(q => q * v);
  if (h < 2.5) c = mix3([0.3, 0.27, 0.17], c, smoothstep(0.3, 2.5, h));
  if (h < 0.2) c = [0.1, 0.11, 0.08];
  return c;
}
export function rockCol(x, z, h, ny) {
  const v = 0.8 + 0.4 * fbm(x / 80, z / 80, 3);
  let c = mix3([0.46, 0.24, 0.1], [0.28, 0.14, 0.07], fbm(x / 500, z / 500, 3)).map(q => q * v);
  if (ny < 0.8) c = mix3(c, [0.5, 0.24, 0.1].map(q => q * (0.75 + 0.2 * Math.sin(h * 0.25) + 0.12 * Math.sin(h * 0.8 + 1)) * v), smoothstep(0.8, 0.5, ny));
  if (h < 16) c = mix3(SAND.map(q => q * v), c, smoothstep(10, 16, h));
  return c;
}
export function bedCol(x, z, h, ny) { const v = 0.85 + 0.25 * fbm(x / 200, z / 200, 3); return mix3(PALE, [0.62, 0.55, 0.42], smoothstep(0.4, 0.75, fbm(x / 900, z / 900, 3))).map(q => q * v); }
export function sahelCol(x, z, h, ny) { const v = 0.85 + 0.3 * fbm(x / 120, z / 120, 3); return mix3([0.56, 0.4, 0.23], [0.4, 0.34, 0.16], smoothstep(0.45, 0.7, fbm(x / 500 + 1, z / 500, 3))).map(q => q * v); }
export function nileCol(x, z, h, ny) {
  const a = Math.abs(x - nileX(z)), v = 0.85 + 0.3 * fbm(x / 100, z / 100, 3);
  let c = mix3([0.13, 0.22, 0.06], [0.22, 0.26, 0.08], fbm(x / 160, z / 160, 2)).map(q => q * v);
  c = mix3(c, SAND2.map(q => q * v), smoothstep(1250, 1650, a + 300 * (fbm(x / 600, z / 600, 2) - 0.5)));
  if (h < 0.5) c = [0.16, 0.14, 0.09];
  return c;
}

// ripple bump for sand, crack bump for mud
function canvasTex(w, h, draw, rep) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep, rep); t.anisotropy = 8; return t; }
export const rip = (size) => rippleTex(size / 6);
export function rippleTex(rep) {
  return canvasTex(512, 512, (g, w, h) => { const im = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ph = (y / h) * Math.PI * 2 * 22 + 2.2 * Math.sin((x / w) * Math.PI * 2 * 2) + 1.2 * Math.sin((x / w) * Math.PI * 2 * 5 + (y / h) * Math.PI * 2);
      const v = 128 + 100 * Math.sin(ph) * (0.7 + 0.3 * Math.sin((x / w) * Math.PI * 2 * 3)); const i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    g.putImageData(im, 0, 0); }, rep);
}
export function crackTex(rep) {
  return canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, w, h); const rnd = mulberry32(5), pts = [];
    for (let i = 0; i < 60; i++) pts.push([rnd() * w, rnd() * h]);
    const im = g.getImageData(0, 0, w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let d1 = 1e9, d2 = 1e9;
      for (const p of pts) { let dx = Math.abs(x - p[0]), dy = Math.abs(y - p[1]); dx = Math.min(dx, w - dx); dy = Math.min(dy, h - dy); const d = dx * dx + dy * dy; if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
      const e = Math.sqrt(d2) - Math.sqrt(d1), v = 60 + 180 * smoothstep(0, 5, e); const i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; }
    g.putImageData(im, 0, 0); }, rep);
}

// a terrain mesh: heights from hfn(x, z), colours from cfn(x, z, h, ny)
export function makeTerrain(hfn, cfn, { size = 12000, seg = 480, cx = 0, cz = 0, bump = null, bumpScale = 0.6, key = 'shterr', rough = 0.97 } = {}) {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2); geo.translate(cx, 0, cz);
  const P = geo.attributes.position, n = P.count, col = new Float32Array(n * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const extra = { vertexColors: true }; if (bump) { extra.bumpMap = bump; extra.bumpScale = bumpScale; }
  const mesh = new THREE.Mesh(geo, lit([1, 1, 1], rough, 0, key, extra)); mesh.receiveShadow = true; mesh.castShadow = true;
  mesh.rebuild = (hf = hfn, cf = cfn) => {
    for (let i = 0; i < n; i++) P.setY(i, hf(P.getX(i), P.getZ(i)));
    P.needsUpdate = true; geo.computeVertexNormals(); const N = geo.attributes.normal;
    for (let i = 0; i < n; i++) { const c = cf(P.getX(i), P.getZ(i), P.getY(i), N.getY(i), N.getX(i), N.getZ(i)); col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2]; }
    geo.attributes.color.needsUpdate = true; geo.computeBoundingSphere();
  };
  mesh.recolor = (cf) => { const N = geo.attributes.normal; for (let i = 0; i < n; i++) { const c = cf(P.getX(i), P.getZ(i), P.getY(i), N.getY(i), N.getX(i), N.getZ(i)); col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2]; } geo.attributes.color.needsUpdate = true; };
  mesh.rebuild();
  return mesh;
}
// a world: sky, sun, fog, optional water at y = 0, and a far terrain plus an optional fine patch near the camera
export function world(ctx, mode, hfn, cfn, o = {}) {
  const W = baseWorld(ctx, mode, Object.assign({ sea: false, far: 120000 }, o));
  W.terrain = makeTerrain(hfn, cfn, { size: o.size || 30000, seg: o.seg || 500, cx: o.cx ?? (o.center?.x || 0), cz: o.cz ?? (o.center?.z || 0), bump: o.bump || null, bumpScale: o.bumpScale ?? 0.6, key: o.key || 'shterr' });
  W.scene.add(W.terrain);
  if (o.fine) { const f = o.fine; W.fine = makeTerrain((x, z) => hfn(x, z) + 0.25, cfn, { size: f.size, seg: f.seg || 420, cx: f.cx, cz: f.cz, bump: f.bump || null, bumpScale: f.bumpScale ?? 0.3, key: (o.key || 'shterr') + 'f' }); W.scene.add(W.fine); }
  if (W.ocean && o.water) { const U = W.ocean.uniforms; U.uDeep.value.setRGB(...o.water[0]); U.uShallow.value.setRGB(...o.water[1]); if (o.water[2]) U.uSkyRef.value.setRGB(...o.water[2]); }
  W.hfn = hfn;
  return W;
}
export function stars(scene, { n = 5000, seed = 3, r = 90000 } = {}) {
  const rnd = mulberry32(seed), pos = [], col = [];
  for (let i = 0; i < n; i++) { const u = rnd() * 2 - 1, a = rnd() * 6.283, s = Math.sqrt(1 - u * u); if (u < -0.02) continue; pos.push(r * s * Math.cos(a), r * Math.abs(u), r * s * Math.sin(a)); const b = Math.pow(rnd(), 3) * 2.2 + 0.25, w = rnd(); col.push(b * (0.8 + 0.2 * w), b * 0.9, b * (1.0 - 0.2 * w)); }
  // the Milky Way: a denser band
  for (let i = 0; i < n; i++) { const a = rnd() * 6.283, w = (rnd() + rnd() + rnd() - 1.5) * 0.16; const p = V3(Math.cos(a), w, Math.sin(a)).applyAxisAngle(V3(1, 0, 0), 1.0).normalize(); if (p.y < 0) continue; pos.push(p.x * r, p.y * r, p.z * r); const b = 0.15 + Math.pow(rnd(), 4) * 0.9; col.push(b, b, b * 1.1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, fog: false, depthWrite: false, transparent: true })); p.frustumCulled = false; p.renderOrder = -50; scene.add(p); return p;
}

// ---------------- vegetation ----------------
// flat-topped acacias; list of [x, y, z, scale]
export function acacias(list, { seed = 2, dead = 0, tint = [0.11, 0.17, 0.05] } = {}) {
  const rnd = mulberry32(seed), n = list.length;
  const tg = new THREE.CylinderGeometry(0.1, 0.2, 1, 6); tg.translate(0, 0.5, 0);
  const b1 = new THREE.CylinderGeometry(0.05, 0.09, 1, 5); b1.translate(0, 0.5, 0); b1.rotateZ(0.7); b1.translate(0, 0.62, 0);
  const b2 = b1.clone(); b2.rotateY(2.3); const b3 = b1.clone(); b3.rotateY(4.3);
  const trunk = mergeGeos([tg, b1, b2, b3]);
  const cg = new THREE.IcosahedronGeometry(1, 2); { const P = cg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + 0.22 * Math.sin(x * 5.1 + z * 3.3) * Math.cos(z * 4.7 - x * 2.1); P.setXYZ(i, x * k, (y > 0 ? y * 0.34 : y * 0.1) * k, z * k); } cg.computeVertexNormals(); }
  const T = new THREE.InstancedMesh(trunk, lit([0.2, 0.16, 0.12], 0.95, 0, 'shatrunk'), n), Cr = new THREE.InstancedMesh(cg, lit([1, 1, 1], 0.95, 0, 'shacrown'), n);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color(), data = [];
  list.forEach((p, i) => { const s = p[3] || 1, h = (4.5 + rnd() * 3) * s, w = (3.5 + rnd() * 3) * s, yaw = rnd() * 6.28, dd = rnd() < dead;
    q.setFromEuler(e.set((rnd() - 0.5) * 0.15, yaw, (rnd() - 0.5) * 0.15)); m.compose(V3(p[0], p[1] - 0.2, p[2]), q, V3(h * 0.35, h, h * 0.35)); T.setMatrixAt(i, m);
    m.compose(V3(p[0], p[1] + h * 1.02, p[2]), q, dd ? V3(0.001, 0.001, 0.001) : V3(w, w, w)); Cr.setMatrixAt(i, m);
    const g = 0.7 + rnd() * 0.6; col.setRGB(tint[0] * g, tint[1] * g, tint[2] * g); Cr.setColorAt(i, col); data.push({ p, h, w, q: q.clone() }); });
  T.castShadow = Cr.castShadow = true; Cr.receiveShadow = true; T.frustumCulled = Cr.frustumCulled = false;
  const grp = new THREE.Group(); grp.add(T, Cr);
  // life 1 = green, 0 = bare trunks
  grp.setLife = (a, yfn) => { data.forEach((d, i) => { const k = clamp(a * 1.4 - (i % 7) * 0.06, 0, 1), y = yfn ? yfn(d.p[0], d.p[2]) : d.p[1];
    m.compose(V3(d.p[0], y - 0.2, d.p[2]), d.q, V3(d.h * 0.35, d.h, d.h * 0.35)); T.setMatrixAt(i, m);
    m.compose(V3(d.p[0], y + d.h * 1.02, d.p[2]), d.q, V3(d.w * k + 0.001, d.w * k + 0.001, d.w * k + 0.001)); Cr.setMatrixAt(i, m); }); T.instanceMatrix.needsUpdate = Cr.instanceMatrix.needsUpdate = true; };
  return grp;
}
// round canopy blobs (rainforest from above, bushes, young trees); list of [x, y, z, scale]
export function blobs(list, { seed = 4, tint = [0.05, 0.11, 0.03], flat = 0.75, key = 'shblob' } = {}) {
  const rnd = mulberry32(seed), n = list.length, geo = new THREE.IcosahedronGeometry(1, 1); geo.scale(1, flat, 1);
  const im = new THREE.InstancedMesh(geo, lit([1, 1, 1], 0.95, 0, key), n), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
  list.forEach((p, i) => { const s = p[3] || 1; q.setFromEuler(e.set(0, rnd() * 6.28, 0)); m.compose(V3(p[0], p[1] + s * 0.4, p[2]), q, V3(s, s * (0.8 + rnd() * 0.5), s)); im.setMatrixAt(i, m); const g = 0.6 + rnd() * 0.8; col.setRGB(tint[0] * g, tint[1] * g * (0.9 + rnd() * 0.2), tint[2] * g); im.setColorAt(i, col); });
  im.castShadow = im.receiveShadow = true; im.frustumCulled = false; return im;
}
// grass tufts near the camera
export function tufts(hfn, [x0, x1, z0, z1], n, { seed = 6, tint = [0.27, 0.32, 0.1], h = 0.7, minY = 0.6 } = {}) {
  const rnd = mulberry32(seed), pos = [], nor = [];
  for (let b = 0; b < 7; b++) { const a = b * 0.9 + 0.3, r = 0.04 + 0.04 * (b % 3), lean = 0.08 + 0.08 * (b % 4), hh = 0.5 + 0.4 * ((b * 7) % 5) / 4, w = 0.012;
    const cx = Math.cos(a) * r, cz = Math.sin(a) * r, tx = Math.cos(a) * (r + lean), tz = Math.sin(a) * (r + lean), px = -Math.sin(a) * w, pz = Math.cos(a) * w;
    pos.push(cx - px, 0, cz - pz, cx + px, 0, cz + pz, tx, hh, tz); for (let k = 0; k < 3; k++) nor.push(0, 1, 0); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  const im = new THREE.InstancedMesh(geo, lit([1, 1, 1], 1, 0, 'shtuft', { side: THREE.DoubleSide }), n), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color(); let k = 0;
  for (let i = 0; i < n * 3 && k < n; i++) { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0), y = hfn(x, z); if (y < minY) continue; const s = 0.5 + rnd() * 0.7;
    q.setFromEuler(e.set(0, rnd() * 6.28, 0)); m.compose(V3(x, y - 0.03, z), q, V3(s, s * h, s)); im.setMatrixAt(k, m); const g = 0.6 + rnd() * 0.7; col.setRGB(tint[0] * g, tint[1] * g, tint[2] * g * 0.8); im.setColorAt(k, col); k++; }
  im.count = k; im.receiveShadow = true; im.frustumCulled = false; return im;
}

// ---------------- animals ----------------
const sph = (m, sx, sy, sz, x, y, z) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), m); o.scale.set(sx, sy, sz); o.position.set(x, y, z); o.castShadow = true; return o; };
const cyl = (m, r0, r1, len) => { const g = new THREE.CylinderGeometry(r0, r1, len, 7); g.translate(0, -len / 2, 0); const o = new THREE.Mesh(g, m); o.castShadow = true; return o; };
function legs(g, m, { hipY, x, z, len, r, knee = 0.5 }) {
  const L = [];
  for (const [sx, sz, fore] of [[1, 1, 1], [1, -1, 1], [-1, 1, 0], [-1, -1, 0]]) {
    const hip = new THREE.Group(); hip.position.set(sx * x, hipY, sz * z); const up = cyl(m, r, r * 0.8, len * knee); hip.add(up);
    const kn = new THREE.Group(); kn.position.y = -len * knee; const lo = cyl(m, r * 0.75, r * 0.6, len * (1 - knee)); kn.add(lo); hip.add(kn); g.add(hip); L.push({ hip, kn, side: sz, fore });
  }
  return L;
}
const KIND = {
  camel: { L: 1.5, hipY: 1.55, girth: 0.5, legR: 0.075, legL: 1.5, neck: [1.25, 0.6], head: 0.34, col: [0.56, 0.42, 0.27], amble: true },
  giraffe: { L: 1.5, hipY: 2.3, girth: 0.52, legR: 0.08, legL: 2.2, neck: [2.4, 1.15], head: 0.3, col: [0.42, 0.25, 0.09], amble: true },
  elephant: { L: 2.4, hipY: 2.0, girth: 1.0, legR: 0.26, legL: 1.9, neck: [0.5, 0.2], head: 0.7, col: [0.3, 0.28, 0.26] },
  cow: { L: 1.5, hipY: 1.05, girth: 0.42, legR: 0.07, legL: 1.0, neck: [0.55, 0.3], head: 0.26, col: [0.5, 0.3, 0.18] },
  fennec: { L: 0.36, hipY: 0.2, girth: 0.062, legR: 0.013, legL: 0.19, neck: [0.09, 0.75], head: 0.07, col: [0.7, 0.52, 0.32] },
  gazelle: { L: 0.9, hipY: 0.75, girth: 0.2, legR: 0.03, legL: 0.72, neck: [0.42, 0.9], head: 0.13, col: [0.62, 0.45, 0.26] },
};
// a simple four-legged animal facing +x; walk(phase, gait) animates it
export function makeBeast(kind, { seed = 1, scale = 1, tint = null } = {}) {
  const K = KIND[kind], rnd = mulberry32(seed), v = 0.85 + rnd() * 0.3, c = (tint || K.col).map(q => q * v);
  const m = lit(c, 0.92, 0, 'shb' + kind + (seed % 5)), dark = lit(c.map(q => q * 0.5), 0.95, 0, 'shbd' + kind + (seed % 5));
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); g.scale.setScalar(scale * (0.92 + rnd() * 0.16));
  const by = K.hipY + K.girth * 0.25;
  body.add(sph(m, K.L * 0.56, K.girth, K.girth * 0.82, 0, by, 0));
  body.add(sph(m, K.girth * 1.0, K.girth * 1.02, K.girth * 0.84, K.L * 0.36, by + K.girth * 0.06, 0), sph(m, K.girth * 0.95, K.girth * 0.96, K.girth * 0.82, -K.L * 0.38, by, 0));
  const ang = K.neck[1], nl = K.neck[0], nb = V3(K.L * 0.48, by + K.girth * 0.35, 0), nt = nb.clone().add(V3(Math.cos(ang) * nl, Math.sin(ang) * nl, 0));
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(K.girth * (kind === 'giraffe' ? 0.22 : 0.34), K.girth * (kind === 'giraffe' ? 0.5 : 0.6), nl * 1.08, 8), m); neck.position.copy(nb).lerp(nt, 0.5); neck.rotation.z = ang - Math.PI / 2; neck.castShadow = true; body.add(neck);
  const head = new THREE.Group(); head.position.copy(nt); body.add(head);
  head.add(sph(m, K.head * 0.95, K.head * 0.5, K.head * 0.42, K.head * 0.5, 0, 0));
  if (kind === 'camel') { body.add(sph(m, 0.42, 0.42, 0.3, -0.08, by + 0.52, 0)); head.add(sph(dark, 0.03, 0.03, 0.03, 0.7 * K.head, 0.06, 0.1)); }
  if (kind === 'giraffe') { for (const s of [-1, 1]) { const o = cyl(dark, 0.02, 0.025, 0.16); o.position.set(0.02, 0.26, s * 0.06); head.add(o); }
    for (let i = 0; i < 60; i++) { const a = rnd() * 6.28, u = rnd() * 2 - 1; const p = sph(dark, 0.14, 0.025, 0.13, u * K.L * 0.45, by + Math.sin(a) * K.girth * 0.95, Math.cos(a) * K.girth * 0.8); p.lookAt(u * K.L * 0.45, by, 0); body.add(p); } }
  if (kind === 'elephant') { for (const s of [-1, 1]) { const ear = sph(m, 0.12, 0.6, 0.5, -0.05, 0.05, s * 0.52); ear.rotation.y = s * 0.5; head.add(ear); const tk = cyl(lit([0.85, 0.82, 0.74], 0.6, 0, 'shtusk'), 0.05, 0.02, 0.8); tk.position.set(0.5, -0.2, s * 0.22); tk.rotation.z = -1.1; head.add(tk); }
    let p = head; for (let i = 0; i < 5; i++) { const s = cyl(m, 0.17 - i * 0.022, 0.15 - i * 0.022, 0.42); s.position.set(i === 0 ? 0.66 : 0, i === 0 ? -0.1 : -0.4, 0); s.rotation.z = i === 0 ? 0.15 : -0.1; p.add(s); p = s; } g.userData.trunk = head; }
  if (kind === 'cow') { for (const s of [-1, 1]) { const hn = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.022, 5, 10, 1.9), lit([0.8, 0.76, 0.66], 0.7, 0, 'shhorn')); hn.position.set(0.02, 0.2, s * 0.14); hn.rotation.set(0, s * 1.3, 0.2); head.add(hn); }
    }
  if (kind === 'fennec') { head.add(sph(m, 0.062, 0.056, 0.056, 0.01, 0.005, 0)); const sn = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.1, 8), m); sn.rotation.z = -Math.PI / 2; sn.position.set(0.085, -0.008, 0); sn.castShadow = true; head.add(sn);
    for (const s of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 8), m); ear.scale.set(1, 1, 0.4); ear.position.set(-0.02 + s * 0.022, 0.11, s * 0.05); ear.rotation.x = s * 0.5; ear.rotation.z = 0.3 - s * 0.25; ear.castShadow = true; head.add(ear); }
    const tail = sph(m, 0.15, 0.042, 0.042, -K.L * 0.82, by - 0.05, 0); tail.rotation.z = 0.45; body.add(tail); head.add(sph(dark, 0.012, 0.012, 0.012, 0.135, -0.008, 0)); }
  if (kind === 'gazelle') { for (const s of [-1, 1]) { const o = cyl(dark, 0.006, 0.014, 0.28); o.position.set(0.0, 0.3, s * 0.04); o.rotation.z = 0.25; head.add(o); } body.add(sph(lit([0.9, 0.88, 0.8], 0.9, 0, 'shgw'), K.L * 0.4, K.girth * 0.5, K.girth * 0.78, 0, by - K.girth * 0.5, 0)); }
  const tail = cyl(dark, 0.02 * K.girth / 0.4, 0.012, K.legL * 0.5); tail.position.set(-K.L * 0.56, by + K.girth * 0.3, 0); tail.rotation.z = -0.25; if (kind !== 'fennec') body.add(tail);
  const LG = legs(g, m, { hipY: K.hipY, x: K.L * 0.4, z: K.girth * 0.45, len: K.legL, r: K.legR });
  g.userData = Object.assign(g.userData, { K, LG, body, head, by, kind });
  g.walk = (ph, gait = 1) => {
    for (const l of LG) { const p = ph + (K.amble ? (l.side > 0 ? 0 : Math.PI) + (l.fore ? 0.5 : 0) : (l.fore === (l.side > 0 ? 1 : 0) ? 0 : Math.PI));
      const s = Math.sin(p); l.hip.rotation.z = 0.36 * s * gait; l.kn.rotation.z = -Math.max(0, Math.cos(p)) * 0.7 * gait * (l.fore ? -0.6 : 1); }
    body.position.y = Math.abs(Math.sin(ph * 2)) * 0.02 * K.hipY * gait; head.rotation.z = 0.05 * Math.sin(ph * 2 + 1) * gait;
  };
  g.walk(seed * 1.7, 0);
  return g;
}
// a rider or a load on a camel
export function camelRider(camel, { robe = [0.07, 0.12, 0.42], seed = 1 } = {}) {
  const g = new THREE.Group(), m = lit(robe, 0.95, 0, 'shrobe' + (seed % 4));
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.36, 0.95, 9), m); t.position.y = 0.45; t.castShadow = true; g.add(t);
  g.add(sph(m, 0.15, 0.17, 0.15, 0, 1.05, 0)); g.add(sph(lit([0.3, 0.2, 0.14], 0.8, 0, 'shskin'), 0.07, 0.05, 0.09, 0.09, 1.03, 0));
  g.position.set(-0.05, camel.userData.by + 0.75, 0); camel.userData.body.add(g); return g;
}
export function camelLoad(camel, { salt = false, seed = 1 } = {}) {
  const rnd = mulberry32(seed), m = salt ? lit([0.82, 0.8, 0.76], 0.8, 0, 'shsalt') : lit([0.4 + rnd() * 0.2, 0.28, 0.16], 0.95, 0, 'shload' + (seed % 3));
  for (const s of [-1, 1]) { const b = new THREE.Mesh(salt ? new THREE.BoxGeometry(1.0, 0.6, 0.12) : new THREE.BoxGeometry(0.8, 0.55, 0.3), m); b.position.set(-0.05, camel.userData.by + 0.3, s * 0.52); b.rotation.x = s * 0.25; b.castShadow = true; camel.userData.body.add(b); }
}
// a hippo in the water: back, head, ears; local +x forward
export function makeHippo(seed = 1) {
  const m = lit([0.2, 0.16, 0.15], 0.5, 0, 'shhippo'), g = new THREE.Group();
  g.add(sph(m, 1.5, 0.55, 0.8, 0, -0.15, 0), sph(m, 0.6, 0.36, 0.42, 1.75, -0.02, 0), sph(m, 0.42, 0.26, 0.4, 2.3, -0.1, 0));
  for (const s of [-1, 1]) g.add(sph(m, 0.08, 0.1, 0.06, 1.45, 0.34, s * 0.3), sph(m, 0.07, 0.06, 0.07, 2.45, 0.12, s * 0.16));
  return g;
}
// a dugout canoe with a standing fisher holding a spear
export function makeCanoe(seed = 1) {
  const g = new THREE.Group(), w = lit([0.25, 0.17, 0.1], 0.85, 0, 'shcanoe');
  const h = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 4.6, 4, 8), w); h.rotation.z = Math.PI / 2; h.scale.set(1, 1, 0.6); h.position.y = 0.05; h.castShadow = true; g.add(h);
  const skin = lit([0.2, 0.13, 0.09], 0.8, 0, 'shskin2');
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 1.3, 8), skin); b.position.set(-0.4, 1.0, 0); b.castShadow = true; g.add(b); g.add(sph(skin, 0.12, 0.13, 0.12, -0.4, 1.8, 0));
  const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 3.2, 5), lit([0.5, 0.42, 0.3], 0.9, 0, 'shspear')); sp.position.set(0.1, 1.5, 0.25); sp.rotation.z = -0.9; g.add(sp);
  return g;
}
// round huts: mud wall, thatch cone; list of [x, y, z]
export function huts(list, { seed = 8 } = {}) {
  const rnd = mulberry32(seed), W = [], R = [];
  for (const p of list) { const r = 1.8 + rnd() * 1.0, h = 1.7 + rnd() * 0.4;
    const w = new THREE.CylinderGeometry(r, r * 1.03, h, 14); w.translate(p[0], p[1] + h / 2 - 0.1, p[2]); W.push(w);
    const c = new THREE.ConeGeometry(r * 1.3, r * 1.2, 14); c.translate(p[0], p[1] + h + r * 0.55, p[2]); R.push(c); }
  const g = new THREE.Group(), a = new THREE.Mesh(mergeGeos(W), lit([0.5, 0.36, 0.22], 0.97, 0, 'shhutw')), b = new THREE.Mesh(mergeGeos(R), lit([0.46, 0.38, 0.2], 1, 0, 'shhutr'));
  a.castShadow = b.castShadow = a.receiveShadow = true; g.add(a, b); return g;
}
// flat-roofed mud-brick houses; list of [x, y, z, w, d, h, ry]
export function mudHouses(list, { color = [0.52, 0.38, 0.24], key = 'shmud' } = {}) {
  const G = [];
  for (const [x, y, z, w, d, h, ry] of list) { const g = new THREE.BoxGeometry(w, h, d); g.rotateY(ry || 0); g.translate(x, y + h / 2 - 0.2, z); G.push(g);
    const p = new THREE.BoxGeometry(w * 1.02, 0.35, d * 1.02); p.rotateY(ry || 0); p.translate(x, y + h, z); G.push(p); }
  const m = new THREE.Mesh(mergeGeos(G), lit(color, 0.97, 0, key)); m.castShadow = m.receiveShadow = true; return m;
}
// a skeleton lying on its side, head towards +x, one arm reaching out (+z)
export function makeSkeleton({ scale = 1, reach = 1 } = {}) {
  const g = new THREE.Group(), m = lit([0.72, 0.66, 0.54], 0.85, 0, 'shbone');
  const bone = (a, b, r = 0.022) => { const d = b.clone().sub(a), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 5), m); o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); o.castShadow = true; g.add(o); };
  g.add(sph(m, 0.1, 0.085, 0.08, 0.78, 0.07, 0));
  bone(V3(0.66, 0.05, 0), V3(0.05, 0.05, 0), 0.025);
  for (let i = 0; i < 7; i++) { const x = 0.6 - i * 0.055; const r = new THREE.Mesh(new THREE.TorusGeometry(0.11 - Math.abs(i - 3) * 0.008, 0.01, 4, 10, Math.PI), m); r.position.set(x, 0.04, 0); r.rotation.y = Math.PI / 2; g.add(r); }
  g.add(sph(m, 0.09, 0.05, 0.12, 0.03, 0.05, 0));
  bone(V3(0.0, 0.05, 0.08), V3(-0.3, 0.04, 0.25)); bone(V3(-0.3, 0.04, 0.25), V3(-0.62, 0.03, 0.08)); bone(V3(0.0, 0.05, -0.08), V3(-0.33, 0.04, -0.2)); bone(V3(-0.33, 0.04, -0.2), V3(-0.64, 0.03, -0.3));
  bone(V3(0.6, 0.06, 0.1), V3(0.42, 0.04, 0.1 + 0.26 * reach), 0.018); bone(V3(0.42, 0.04, 0.1 + 0.26 * reach), V3(0.56, 0.03, 0.12 + 0.5 * reach), 0.016);
  bone(V3(0.6, 0.06, -0.1), V3(0.36, 0.04, -0.16), 0.018); bone(V3(0.36, 0.04, -0.16), V3(0.2, 0.03, -0.02), 0.016);
  g.scale.setScalar(scale); return g;
}
// the whale skeleton (Basilosaurus, about 17 m): skull at +x, half-buried
export function makeWhale({ len = 17 } = {}) {
  const g = new THREE.Group(), m = lit([0.62, 0.56, 0.46], 0.9, 0, 'shwhale'), n = 56;
  const sk = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.9, 8), m); sk.rotation.z = -Math.PI / 2; sk.scale.set(1, 1, 0.7); sk.position.set(len / 2 - 0.9, 0.3, 0); sk.castShadow = true; g.add(sk);
  const jw = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.7, 6), m); jw.rotation.z = -Math.PI / 2 - 0.12; jw.scale.set(1, 1, 0.5); jw.position.set(len / 2 - 1.0, 0.02, 0); g.add(jw);
  for (let i = 0; i < n; i++) { const u = i / (n - 1), x = len / 2 - 2 - u * (len - 2.4), r = 0.24 * (1 - 0.75 * u * u) * (0.9 + 0.2 * Math.sin(i)), z = 0.5 * Math.sin(u * 4.2) * u;
    const v = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.2, 8), m); v.rotation.z = Math.PI / 2; v.position.set(x, 0.18 - u * 0.1, z); v.castShadow = true; g.add(v);
    if (i > 2 && i < 20) for (const s of [-1, 1]) { const rb = new THREE.Mesh(new THREE.TorusGeometry(0.75 - Math.abs(i - 9) * 0.035, 0.03, 4, 10, 1.7), m); rb.position.set(x, 0.2, z); rb.rotation.set(0, Math.PI / 2, 0); rb.rotateZ(s > 0 ? 1.45 : 0); rb.castShadow = true; g.add(rb); } }
  return g;
}

// ---------------- rock art (our own drawings) ----------------
function sandstone(g, w, h, seed) {
  const rnd = mulberry32(seed); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8a5f3c'); gr.addColorStop(0.5, '#9c6f46'); gr.addColorStop(1, '#7a5232'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,40,20' : '230,200,160'},${0.02 + rnd() * 0.05})`; const r = 8 + rnd() * 90; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, r, r * (0.2 + rnd() * 0.5), rnd() * 0.5 - 0.25, 0, 6.3); g.fill(); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(50,28,14,${0.1 + rnd() * 0.2})`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (rnd() - 0.3) * 120; y += (rnd() - 0.5) * 50; g.lineTo(x, y); } g.stroke(); }
}
function swimmer(g, x, y, s, a, col) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.strokeStyle = g.fillStyle = col; g.lineCap = g.lineJoin = 'round';
  g.lineWidth = 9; g.beginPath(); g.moveTo(-34, 2); g.quadraticCurveTo(0, -7, 30, 0); g.stroke();
  g.beginPath(); g.arc(41, -1, 8, 0, 6.3); g.fill();
  g.lineWidth = 5; g.beginPath(); g.moveTo(26, -2); g.quadraticCurveTo(46, -22, 64, -14); g.moveTo(26, 2); g.quadraticCurveTo(48, 16, 66, 6); g.stroke();
  g.beginPath(); g.moveTo(-32, 0); g.quadraticCurveTo(-52, -16, -66, -4); g.moveTo(-32, 4); g.quadraticCurveTo(-54, 20, -70, 12); g.stroke(); g.restore();
}
function giraffeArt(g, x, y, s, col, flip) {
  g.save(); g.translate(x, y); g.scale(flip ? -s : s, s); g.fillStyle = g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.ellipse(0, 0, 52, 26, -0.15, 0, 6.3); g.fill();
  g.lineWidth = 15; g.beginPath(); g.moveTo(40, -14); g.lineTo(92, -128); g.stroke();
  g.beginPath(); g.ellipse(104, -136, 20, 9, 0.3, 0, 6.3); g.fill(); g.lineWidth = 3; g.beginPath(); g.moveTo(94, -142); g.lineTo(92, -158); g.moveTo(100, -143); g.lineTo(100, -160); g.stroke();
  g.lineWidth = 8; for (const [lx, dx] of [[-38, -8], [-24, 4], [26, -4], [40, 8]]) { g.beginPath(); g.moveTo(lx, 14); g.lineTo(lx + dx, 110); g.stroke(); }
  g.lineWidth = 4; g.beginPath(); g.moveTo(-50, -6); g.lineTo(-70, 40); g.stroke();
  g.fillStyle = 'rgba(190,150,110,0.55)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(-36 + i * 9, -6 + (i % 3) * 8, 5, 4, 0, 0, 6.3); g.fill(); }
  g.restore();
}
function cowArt(g, x, y, s, col, col2, flip) {
  g.save(); g.translate(x, y); g.scale(flip ? -s : s, s); g.fillStyle = g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.ellipse(0, 0, 58, 24, 0, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(64, -14, 17, 11, 0.4, 0, 6.3); g.fill();
  g.lineWidth = 4; g.beginPath(); g.moveTo(62, -22); g.quadraticCurveTo(50, -58, 76, -66); g.moveTo(70, -22); g.quadraticCurveTo(96, -44, 90, -70); g.stroke();
  g.lineWidth = 8; for (const lx of [-44, -30, 30, 44]) { g.beginPath(); g.moveTo(lx, 14); g.lineTo(lx + (lx < 0 ? -4 : 4), 66); g.stroke(); }
  g.lineWidth = 3; g.beginPath(); g.moveTo(-56, -8); g.quadraticCurveTo(-74, 10, -66, 44); g.stroke();
  if (col2) { g.fillStyle = col2; g.beginPath(); g.ellipse(-8, -2, 22, 14, 0.2, 0, 6.3); g.fill(); }
  g.restore();
}
function hunterArt(g, x, y, s, col, bow) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = g.fillStyle = col; g.lineCap = 'round'; g.lineWidth = 7;
  g.beginPath(); g.moveTo(0, -30); g.lineTo(0, 12); g.moveTo(0, 12); g.lineTo(-14, 48); g.moveTo(0, 12); g.lineTo(16, 46); g.stroke(); g.beginPath(); g.arc(0, -40, 9, 0, 6.3); g.fill();
  g.lineWidth = 5; g.beginPath(); g.moveTo(0, -22); g.lineTo(26, -26); g.moveTo(0, -22); g.lineTo(-18, -8); g.stroke();
  if (bow) { g.lineWidth = 3; g.beginPath(); g.arc(22, -26, 24, -1.2, 1.2); g.stroke(); g.beginPath(); g.moveTo(8, -26); g.lineTo(56, -26); g.stroke(); }
  g.restore();
}
function handArt(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(120,45,25,0.75)'; g.beginPath(); g.ellipse(0, 0, 16, 18, 0, 0, 6.3); g.fill(); for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(i * 8, -30 + Math.abs(i) * 5, 3.6, 14, i * 0.14, 0, 6.3); g.fill(); } g.restore(); }
export function artTex(kind = 'swimmers') {
  const t = canvasTex(4096, 1536, (g, w, h) => { sandstone(g, w, h, kind === 'swimmers' ? 3 : 8); const rnd = mulberry32(kind === 'swimmers' ? 11 : 23);
    const OCH = 'rgba(88,24,10,0.92)', OCH2 = 'rgba(112,38,16,0.88)', WH = 'rgba(232,218,190,0.8)', BLK = 'rgba(40,24,16,0.8)';
    if (kind === 'swimmers') {
      for (let i = 0; i < 34; i++) { const u = i / 33; swimmer(g, 800 + u * 2500 + (rnd() - 0.5) * 240, 900 + 200 * Math.sin(u * 5.2) + (rnd() - 0.5) * 300, 1.3 + rnd() * 0.8, -0.5 + rnd() * 1.0, rnd() < 0.8 ? OCH : OCH2); }
      for (let i = 0; i < 7; i++) handArt(g, 380 + rnd() * 400, 600 + rnd() * 600, 1.6 + rnd());
      hunterArt(g, 3560, 1040, 2.2, OCH, false); hunterArt(g, 3700, 1060, 2.0, OCH2, false);
    } else {
      giraffeArt(g, 700, 900, 2.6, OCH, false); giraffeArt(g, 1250, 980, 2.1, OCH2, false); giraffeArt(g, 3500, 940, 2.4, OCH, true);
      for (let i = 0; i < 9; i++) cowArt(g, 1750 + (i % 5) * 300 + rnd() * 60, 620 + Math.floor(i / 5) * 330 + rnd() * 60, 1.5 + rnd() * 0.5, [OCH, WH, BLK, OCH2][i % 4], i % 3 === 0 ? WH : null, rnd() < 0.3);
      for (let i = 0; i < 6; i++) hunterArt(g, 1650 + i * 290 + rnd() * 80, 1240 + rnd() * 60, 1.5 + rnd() * 0.4, i % 2 ? OCH : BLK, true);
      for (let i = 0; i < 5; i++) hunterArt(g, 300 + i * 120, 420 + rnd() * 50, 1.3, OCH2, false);
    }
    g.fillStyle = 'rgba(150,108,70,0.22)'; for (let i = 0; i < 900; i++) { g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 30, 3 + rnd() * 12, 0, 0, 6.3); g.fill(); }
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
// a rock shelter: a curved painted back wall (width 16 m, height 6 m), a sand floor, an overhanging roof; open towards +z
export function shelter(kind = 'swimmers') {
  const g = new THREE.Group();
  const wg = new THREE.PlaneGeometry(16, 6, 80, 30), P = wg.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); P.setZ(i, -0.9 + 0.9 * Math.cos(x / 8 * 1.2) + 0.25 * fbm(x * 0.5 + 3, y * 0.5, 3) + (y > 2 ? (y - 2) * 0.5 : 0)); }
  wg.computeVertexNormals(); const wall = new THREE.Mesh(wg, lit([1, 1, 1], 0.95, 0, 'shart' + kind, { map: artTex(kind) })); wall.position.set(0, 3, 0); wall.receiveShadow = true; g.add(wall);
  const rock = lit([0.5, 0.36, 0.24], 0.97, 0, 'shshel');
  const roof = new THREE.Mesh(new THREE.BoxGeometry(40, 5, 12), rock); roof.position.set(0, 8.4, 3.2); roof.rotation.x = -0.12; roof.castShadow = true; g.add(roof);
  for (const s of [-1, 1]) { const side = new THREE.Mesh(new THREE.BoxGeometry(14, 14, 10), rock); side.position.set(s * 14.5, 3, 2.5); side.rotation.y = s * 0.35; side.castShadow = true; side.receiveShadow = true; g.add(side); }
  const back = new THREE.Mesh(new THREE.BoxGeometry(44, 16, 6), rock); back.position.set(0, 4, -3.6); g.add(back);
  return g;
}

// ---------------- buildings ----------------
export function pyramid(h, col = [0.72, 0.62, 0.46]) { const b = h * 1.57 / 2 * Math.SQRT2; const m = new THREE.Mesh(new THREE.ConeGeometry(b, h, 4, 1), lit(col, 0.95, 0, 'shpyr')); m.rotation.y = Math.PI / 4; m.position.y = h / 2; m.castShadow = m.receiveShadow = true; const g = new THREE.Group(); g.add(m); return g; }
// the mud mosque (Sudano-Sahelian style): tapering tower with wooden beams, buttressed wall
export function mudMosque() {
  const g = new THREE.Group(), mud = lit([0.55, 0.4, 0.25], 0.98, 0, 'shmosq'), wood = lit([0.22, 0.15, 0.1], 0.9, 0, 'shtoron');
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 5.2, 17, 4, 1), mud); tw.rotation.y = Math.PI / 4; tw.position.set(0, 8.5, 0); tw.castShadow = true; g.add(tw);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.4, 4), mud); cap.rotation.y = Math.PI / 4; cap.position.y = 18.2; g.add(cap);
  const st = []; for (let k = 0; k < 6; k++) for (let i = 0; i < 4; i++) for (const o of [-0.9, 0.9]) { const y = 3 + k * 2.3, r = 3.7 - (y / 17) * 2.15, c = new THREE.CylinderGeometry(0.07, 0.07, 1.6, 4); c.rotateZ(Math.PI / 2); c.translate(r + 0.5, y, o * (1 - y / 22)); c.rotateY(i * Math.PI / 2); st.push(c); }
  const sm = new THREE.Mesh(mergeGeos(st), wood); sm.castShadow = true; g.add(sm);
  const wl = []; for (const [x, z, w, d] of [[14, 14, 44, 1.6], [14, -14, 44, 1.6], [36, 0, 1.6, 28], [-8, 0, 1.6, 28]]) { const b = new THREE.BoxGeometry(w, 6, d); b.translate(x, 3, z); wl.push(b); }
  for (let i = 0; i < 12; i++) for (const z of [14, -14]) { const p = new THREE.CylinderGeometry(0.5, 1.0, 7.6, 4); p.translate(-6 + i * 3.8, 3.8, z + (z > 0 ? 0.9 : -0.9)); wl.push(p); const c = new THREE.ConeGeometry(0.55, 1.2, 4); c.translate(-6 + i * 3.8, 8.2, z + (z > 0 ? 0.9 : -0.9)); wl.push(c); }
  const hall = new THREE.BoxGeometry(40, 5, 26); hall.translate(14, 2.5, 0); wl.push(hall);
  const wm = new THREE.Mesh(mergeGeos(wl), mud); wm.castShadow = wm.receiveShadow = true; g.add(wm);
  return g;
}
export function tent({ col = [0.2, 0.14, 0.11] } = {}) {
  const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-3.2, 0); s.lineTo(0, 2.2); s.lineTo(3.2, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 5, bevelEnabled: false }); geo.translate(0, 0, -2.5);
  const m = new THREE.Mesh(geo, lit(col, 1, 0, 'shtent', { side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; g.add(m); return g;
}
// a camp fire: a flickering light and a glowing core; returns update(t)
export function campfire(scene, p) {
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: C(9, 3.4, 0.7), fog: false })); core.position.copy(p).add(V3(0, 0.25, 0)); scene.add(core);
  const fl = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.8, 7), new THREE.MeshBasicMaterial({ color: C(6, 2.2, 0.4), transparent: true, opacity: 0.8, fog: false, depthWrite: false })); fl.position.copy(p).add(V3(0, 0.65, 0)); scene.add(fl);
  const l = new THREE.PointLight(C(1, 0.5, 0.18), 0, 60, 1.7); l.position.copy(p).add(V3(0, 0.9, 0)); l.castShadow = false; scene.add(l);
  return (t, gain = 1) => { const f = 0.75 + 0.25 * Math.sin(t * 11) * Math.sin(t * 7.3 + 1) + 0.1 * Math.sin(t * 23); l.intensity = 900 * f * gain; fl.scale.set(1, 0.8 + 0.5 * f, 1); core.scale.setScalar(0.8 + 0.3 * f); };
}
// a camel caravan: n camels in a line along a path p(u) -> V3 (u in metres along the path); returns update(t)
export function caravan(scene, n, pathFn, hfn, { seed = 5, gap = 5.5, speed = 1.25, riders = 0.25, salt = 0.5, walkers = null } = {}) {
  const rnd = mulberry32(seed), cam = [];
  for (let i = 0; i < n; i++) { const c = makeBeast('camel', { seed: seed + i }); scene.add(c); const r = rnd(); if (r < riders) camelRider(c, { seed: i, robe: [[0.07, 0.12, 0.42], [0.85, 0.84, 0.8], [0.1, 0.1, 0.12], [0.3, 0.12, 0.4]][i % 4] }); else camelLoad(c, { salt: rnd() < salt, seed: i }); cam.push({ c, off: -i * gap - (rnd() - 0.5) * 1.2, ph: rnd() * 6 }); }
  return (t) => { cam.forEach(({ c, off, ph }) => { const u = off + t * speed, p = pathFn(u), q = pathFn(u + 0.6); p.y = hfn(p.x, p.z); c.position.copy(p); c.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x); c.walk(u * 1.9 + ph, 1); });
    if (walkers) { for (let i = 0; i < walkers.n; i++) { const u = -i * gap * (n / walkers.n) + 2.5 + t * speed, p = pathFn(u), q = pathFn(u + 0.6); p.x += 1.6 * (i % 2 ? 1 : -1); p.y = hfn(p.x, p.z); walkers.set(i, p, Math.atan2(q.x - p.x, q.z - p.z), 1, u * 3.2 + i); } walkers.commit(); } };
}
export { smoothstep, lerp, clamp, mulberry32, mergeGeos, MODES, ATM };
