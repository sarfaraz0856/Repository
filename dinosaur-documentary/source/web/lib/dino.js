// THE LAST DAY OF THE DINOSAURS: the set. Metres, +x east, +z south, sea level y = 0.
// Terrain: a Cretaceous coast (land to the west, a shallow sea to the east) and the crater.
// Props: conifers that can burn and fall, dinosaurs (biped and four-legged), a pterosaur, a mosasaur, ammonites,
// a crocodile, a turtle, a small mammal, birds, an asteroid, a globe, a space backdrop.
import * as THREE from 'three';
import { ATM } from './atmos.js';
import { mulberry32, smoothstep, clamp, lerp } from './util.js';
import { mergeGeos } from './city.js';
import * as S from './sahara.js';
import { baseWorld, MODES, SKY, lit, V3, fbm } from './krakatoa.js';
const C = (r, g, b) => new THREE.Color(r, g, b);
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

// ---------------- skies ----------------
SKY.cfire = { uZenith: [0.5, 0.1, 0.02], uHorizon: [1.2, 0.4, 0.1], uDawn: [1.0, 0.3, 0.05], uDawnPow: 2, uCloudBright: [1.2, 0.4, 0.12], uCloudShade: [0.25, 0.07, 0.03], uCloudCover: 0.6, uSunCol: [0, 0, 0], uSunDisk: 0 };
MODES.cfire = { sun: [200, 60], sky: SKY.cfire, sunCol: [1.3, 0.45, 0.15], sunI: 1.5, skyCol: [0.9, 0.35, 0.15], hemiI: 1.4, fog: [0.5, 0.16, 0.05], density: 0.00016, fogH: 1500, glowCol: [0.6, 0.2, 0.05],
  look: { uExposure: 1.05, uLookPow: 1.2, uLookSat: 1.05, uBloom: 0.14, uHalation: 0.16, uVignette: 0.55, uGrain: 0.055, uHighTint: [1.1, 0.98, 0.86] } };
SKY.cdim = { uZenith: [0.05, 0.05, 0.055], uHorizon: [0.2, 0.19, 0.18], uDawn: [0.1, 0.07, 0.05], uDawnPow: 2, uCloudBright: [0.22, 0.21, 0.2], uCloudShade: [0.06, 0.06, 0.06], uCloudCover: 0.92, uCloudScale: 1.0, uSunCol: [0.3, 0.25, 0.2], uSunDisk: 0 };
MODES.cdim = { sun: [150, 30], sky: SKY.cdim, sunCol: [0.7, 0.68, 0.66], sunI: 0.5, skyCol: [0.3, 0.31, 0.33], hemiI: 0.9, fog: [0.1, 0.1, 0.1], density: 0.0005, fogH: 3000, glowCol: [0.04, 0.03, 0.02],
  look: { uExposure: 1.5, uLookPow: 1.22, uLookSat: 0.6, uBloom: 0.06, uHalation: 0.08, uVignette: 0.6, uGrain: 0.06, uHighTint: [1.0, 1.0, 1.02] } };

// ---------------- the coast ----------------
export const shore = (z) => 500 * fbm(z / 3000, 7.3, 2) - 250;
export function cretH(x, z) {
  const d = shore(z) - x;   // metres inland
  const river = Math.abs(z - (600 + 420 * Math.sin(x / 900) + 150 * Math.sin(x / 310 + 1)));
  let h = clamp(d * 0.02, -40, 5) + smoothstep(100, 3500, d) * 70 * fbm(x / 2600, z / 2600, 4) + 1.4 * fbm(x / 70, z / 70, 2) * smoothstep(-40, 200, d);
  h -= 6 * (1 - smoothstep(20, 120, river)) * smoothstep(0, 300, d);
  return h;
}
const nz = (x, z, o) => clamp((fbm(x, z, o) - 0.5) * 2.8 + 0.5, 0, 1);
const GREEN = [0.1, 0.19, 0.05], GREEN2 = [0.17, 0.22, 0.07], SANDC = [0.6, 0.5, 0.33], MUDC = [0.26, 0.2, 0.13];
export function cretCol(x, z, h, ny) {
  const v = 0.6 + 0.8 * nz(x / 90, z / 90, 3), p = nz(x / 600, z / 600, 3), f = nz(x / 6, z / 6, 3), dirt = smoothstep(0.62, 0.8, nz(x / 23 + 9, z / 23 + 4, 3));
  let c = mix3(GREEN, GREEN2, p).map(q => q * v * (0.55 + 0.9 * f));
  c = mix3(c, [0.24, 0.19, 0.11].map(q => q * (0.7 + 0.6 * f)), dirt * 0.8);
  c = mix3(SANDC.map(q => q * v), c, smoothstep(0.8, 3.2, h));
  if (h < 0.6) c = mix3(MUDC, c, smoothstep(-3, 0.6, h));
  return mix3(MUDC.map(q => q * 1.3), c, smoothstep(0.6, 0.85, ny));
}
// tone a colour function: mul = tint, grey = 0..1 desaturate
export const tone = (cfn, mul, grey = 0) => (x, z, h, ny, nx, nz) => { const c = cfn(x, z, h, ny, nx, nz), l = 0.3 * c[0] + 0.5 * c[1] + 0.2 * c[2]; return c.map((q, j) => lerp(q, l, grey) * mul[j]); };
// the crater: k 0 = just hit, 1 = the finished crater. R = final radius
export function craterH(x, z, k, R = 9000) {
  const r = Math.hypot(x, z), n = fbm(x / 1500, z / 1500, 4), a = Math.atan2(z, x);
  const Rt = R * lerp(0.42, 1, smoothstep(0.05, 1, k)), D = 3200 * smoothstep(0, 0.22, k) * lerp(1, 0.14, smoothstep(0.3, 1, k));
  let h = -40 + 30 * n;
  if (r < Rt) h -= D * (1 - (r / Rt) ** 2);
  h += (500 * smoothstep(0, 0.2, k) * lerp(1, 0.5, k)) * Math.exp(-(((r - Rt) / (R * 0.07)) ** 2)) * (0.7 + 0.6 * n);
  h += 3600 * smoothstep(0.24, 0.55, k) * (1 - smoothstep(0.6, 0.86, k)) * Math.exp(-((r / (R * 0.2)) ** 2));
  h += 760 * smoothstep(0.66, 1, k) * Math.exp(-(((r - R * 0.46) / (R * 0.07)) ** 2)) * (0.55 + 0.9 * fbm(Math.cos(a) * 3 + 5, Math.sin(a) * 3 + 5, 3));
  return h;
}
export function craterCol(x, z, h, ny) { const v = 0.75 + 0.5 * fbm(x / 400, z / 400, 3); const rock = [0.3, 0.25, 0.2].map(q => q * v); return mix3(rock.map(q => q * 0.5), rock, smoothstep(0.5, 0.9, ny)); }

// ---------------- conifers ----------------
// list of [x, y, z, scale]. set(fn): fn(i, x, z) -> { fall: radians, dir: yaw of the fall, burn: 0..1 }
export function conifers(list, { seed = 2, tint = [0.06, 0.13, 0.05] } = {}) {
  const rnd = mulberry32(seed), n = list.length;
  const tg = new THREE.CylinderGeometry(0.035, 0.07, 1, 6); tg.translate(0, 0.5, 0);
  const cones = [0, 1, 2, 3].map(i => { const g = new THREE.ConeGeometry(0.26 - i * 0.05, 0.36, 7); g.translate(0, 0.38 + i * 0.19, 0); return g; });
  const T = new THREE.InstancedMesh(tg, lit([0.17, 0.12, 0.08], 0.95, 0, 'dntrunk'), n), F = new THREE.InstancedMesh(mergeGeos(cones), lit([1, 1, 1], 0.95, 0, 'dnfol'), n);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color(), ax = V3(0, 0, 1), data = [];
  list.forEach((p, i) => { const h = (14 + rnd() * 14) * (p[3] || 1); data.push({ p, h, yaw: rnd() * 6.28, g: 0.65 + rnd() * 0.7, r: rnd() }); });
  const apply = (fn) => { data.forEach((d, i) => { const o = fn ? fn(i, d.p[0], d.p[2], d.r) : {}; const fall = o.fall || 0, burn = o.burn || 0;
    q.setFromEuler(e.set(0, d.yaw, 0)); if (fall) { q2.setFromAxisAngle(ax.set(Math.sin(o.dir || 0), 0, -Math.cos(o.dir || 0)), -fall); q.premultiply(q2); }
    const y = o.y ?? d.p[1]; m.compose(V3(d.p[0], y - 0.3, d.p[2]), q, V3(d.h, d.h, d.h)); T.setMatrixAt(i, m);
    const fs = burn > 0.75 ? lerp(1, 0.02, smoothstep(0.75, 1, burn)) : 1; m.compose(V3(d.p[0], y - 0.3, d.p[2]), q, V3(d.h * fs, d.h, d.h * fs)); F.setMatrixAt(i, m);
    const b = 1 - smoothstep(0, 0.7, burn); col.setRGB(lerp(0.03, tint[0] * d.g, b), lerp(0.025, tint[1] * d.g, b), lerp(0.02, tint[2] * d.g, b)); F.setColorAt(i, col); });
    T.instanceMatrix.needsUpdate = F.instanceMatrix.needsUpdate = true; if (F.instanceColor) F.instanceColor.needsUpdate = true; };
  apply(null); T.castShadow = F.castShadow = true; F.receiveShadow = true; T.frustumCulled = F.frustumCulled = false;
  const grp = new THREE.Group(); grp.add(T, F); grp.set = apply; grp.data = data; return grp;
}

// ---------------- animals ----------------
let _skin = null, _skinB = null;
function skin() { if (_skin) return { map: _skin, bumpMap: _skinB, bumpScale: 1.6 };
  const mk = (bump) => { const w = 256, cv = document.createElement('canvas'); cv.width = cv.height = w; const g = cv.getContext('2d'), im = g.createImageData(w, w), D = im.data;
    for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) { const u = i / w * 6.283, v = j / w; const X = Math.cos(u) * 3, Y = Math.sin(u) * 3;
      const sc = fbm(X * 9 + 3, Y * 9 + v * 60, 2), big = fbm(X * 1.2 + 7, Y * 1.2 + v * 5, 3), stripe = 0.5 + 0.5 * Math.sin(u * 7 + big * 5);
      let c = bump ? 0.5 + 0.5 * (sc - 0.5) * 2 : (0.62 + 0.38 * big) * (0.8 + 0.2 * sc) * lerp(1, 0.62, smoothstep(0.55, 0.9, stripe) * smoothstep(0.1, 0.45, 0.5 - Math.abs(v - 0.5)) );
      if (!bump) c *= lerp(1.15, 0.8, smoothstep(0.3, 0.75, 1 - v));
      const k = (j * w + i) * 4; D[k] = D[k + 1] = D[k + 2] = 255 * clamp(c, 0, 1); D[k + 3] = 255; }
    g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (!bump) t.colorSpace = THREE.SRGBColorSpace; return t; };
  _skin = mk(false); _skinB = mk(true); return { map: _skin, bumpMap: _skinB, bumpScale: 1.6 }; }
const sph = (m, sx, sy, sz, x, y, z) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), m); o.scale.set(sx, sy, sz); o.position.set(x, y, z); o.castShadow = true; return o; };
const cyl = (m, r0, r1, len) => { const g = new THREE.CylinderGeometry(r0, r1, len, 9); g.translate(0, -len / 2, 0); const o = new THREE.Mesh(g, m); o.castShadow = true; return o; };
const cone = (m, r, len) => { const g = new THREE.ConeGeometry(r, len, 9); g.rotateZ(-Math.PI / 2); g.translate(len / 2, 0, 0); const o = new THREE.Mesh(g, m); o.castShadow = true; return o; };   // points along +x from the origin
// a tapering tail of n segments pointing along -x; returns the segment groups (rotate .y to wag, .z to lift)
function tail(parent, m, at, len, r0, n = 6) {
  const segs = []; let p = parent, L = len / n;
  for (let i = 0; i < n; i++) { const g = new THREE.Group(); g.position.copy(i ? V3(-L, 0, 0) : at); const ra = lerp(r0, r0 * 0.08, i / n), rb = lerp(r0, r0 * 0.08, (i + 1) / n);
    const geo = new THREE.CylinderGeometry(rb, ra, L * 1.06, 9); geo.rotateZ(Math.PI / 2); geo.translate(-L / 2, 0, 0); const o = new THREE.Mesh(geo, m); o.castShadow = true; g.add(o); if (i) g.add(sph(m, ra, ra, ra, 0, 0, 0)); p.add(g); segs.push(g); p = g; }
  return segs;
}
const BI = {
  trex: { L: 4.6, G: 1.05, hip: 3.5, head: 1.5, neck: 1.5, tail: 6.2, arm: 0.5, col: [0.27, 0.23, 0.15], belly: [0.42, 0.36, 0.24] },
  raja: { L: 3.0, G: 0.7, hip: 2.3, head: 0.95, neck: 1.0, tail: 4.0, arm: 0.3, col: [0.36, 0.2, 0.1], belly: [0.5, 0.38, 0.22], horn: 1 },
  hadro: { L: 4.4, G: 1.0, hip: 2.9, head: 1.1, neck: 1.9, tail: 5.2, arm: 1.9, col: [0.25, 0.27, 0.14], belly: [0.42, 0.4, 0.25], duck: 1 },
  raptor: { L: 0.8, G: 0.16, hip: 0.62, head: 0.26, neck: 0.36, tail: 1.1, arm: 0.3, col: [0.42, 0.22, 0.1], belly: [0.6, 0.5, 0.36], feather: 1 },
};
// a two-legged dinosaur facing +x, feet on y = 0; walk(phase, gait); userData.jaw opens the mouth
export function makeBiped(kind, { seed = 1, scale = 1 } = {}) {
  const K = BI[kind], rnd = mulberry32(seed), v = 0.85 + rnd() * 0.3, c = K.col.map(q => q * v);
  const m = lit(c.map(q => q * 1.5), 0.86, 0, 'dnb' + kind + (seed % 4), skin()), mb = lit(K.belly.map(q => q * v), 0.92, 0, 'dnbb' + kind + (seed % 4), { bumpMap: skin().bumpMap, bumpScale: 1.2 }), dark = lit([0.04, 0.035, 0.03], 0.6, 0, 'dndark'), bone = lit([0.86, 0.82, 0.7], 0.6, 0, 'dnbone');
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.position.y = K.hip; g.scale.setScalar(scale * (0.94 + rnd() * 0.12));
  const duck = K.duck ? 0.35 : 0;   // duckbills lean forward on their arms
  body.rotation.z = -duck * 0.5;
  body.add(sph(m, K.L * 0.5, K.G, K.G * 0.8, K.L * 0.18, K.G * 0.1, 0), sph(mb, K.L * 0.44, K.G * 0.86, K.G * 0.7, K.L * 0.2, -K.G * 0.14, 0), sph(m, K.G * 0.95, K.G * 0.9, K.G * 0.74, -K.L * 0.18, K.G * 0.05, 0));
  const T = tail(body, m, V3(-K.L * 0.3, K.G * 0.12, 0), K.tail, K.G * 0.62, 7);
  const na = K.duck ? 0.75 : 0.62, nb = V3(K.L * 0.56, K.G * 0.3, 0), nt = nb.clone().add(V3(Math.cos(na) * K.neck, Math.sin(na) * K.neck, 0));
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(K.G * 0.42, K.G * 0.66, K.neck * 1.25, 9), m); neck.position.copy(nb).lerp(nt, 0.45); neck.rotation.z = na - Math.PI / 2; neck.castShadow = true; body.add(neck);
  const head = new THREE.Group(); head.position.copy(nt); head.rotation.z = duck * 0.5; body.add(head);
  const H = K.head;
  head.add(sph(m, H * 0.5, H * 0.3, H * 0.27, H * 0.05, H * 0.05, 0));
  if (K.duck) { head.add(sph(m, H * 0.5, H * 0.12, H * 0.2, H * 0.6, -H * 0.06, 0), sph(mb, H * 0.26, H * 0.07, H * 0.24, H * 1.0, -H * 0.1, 0)); }
  else { head.add(sph(m, H * 0.5, H * 0.19, H * 0.2, H * 0.52, H * 0.04, 0)); }
  const jaw = new THREE.Group(); jaw.position.set(-H * 0.05, -H * 0.1, 0); head.add(jaw); jaw.add(sph(mb, H * 0.5, H * 0.09, H * (K.duck ? 0.2 : 0.17), H * 0.52, -H * 0.06, 0));
  if (!K.duck && !K.feather) for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const t = cone(bone, H * 0.022, H * 0.1); t.rotation.z = -Math.PI / 2; t.position.set(H * (0.22 + i * 0.09), -H * 0.07, s * H * 0.13 * (1 - i * 0.03)); head.add(t); }
  for (const s of [-1, 1]) { head.add(sph(dark, H * 0.04, H * 0.04, H * 0.03, H * 0.2, H * 0.14, s * H * 0.23)); if (!K.duck) head.add(sph(m, H * 0.1, H * 0.05, H * 0.05, H * 0.2, H * 0.24, s * H * 0.16)); }
  if (K.horn) { const hn = cone(m, H * 0.1, H * 0.3); hn.rotation.z = Math.PI / 2; hn.position.set(H * 0.1, H * 0.28, 0); head.add(hn); }
  // arms
  const arms = []; for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(K.L * 0.5, -K.G * 0.35, s * K.G * 0.55); const u = cyl(m, K.G * (K.duck ? 0.2 : 0.11), K.G * (K.duck ? 0.14 : 0.08), K.arm); a.add(u); a.rotation.z = K.duck ? 0.5 * duck : 0.7; body.add(a); arms.push(a);
    if (K.feather) { const w = sph(lit([0.2, 0.1, 0.05], 0.9, 0, 'dnfeath'), K.arm * 1.0, K.arm * 0.35, 0.012, 0, -K.arm * 0.5, s * 0.02); w.rotation.z = 0.5; a.add(w); } }
  if (K.feather) { const f = sph(lit([0.2, 0.1, 0.05], 0.9, 0, 'dnfeath'), K.tail * 0.22, 0.015, K.tail * 0.1, -K.tail * 0.16, 0, 0); T[5].add(f); body.add(sph(lit([0.5, 0.3, 0.12], 0.95, 0, 'dnfeath2'), K.L * 0.5, K.G * 1.04, K.G * 0.84, K.L * 0.12, K.G * 0.14, 0)); head.add(sph(lit([0.2, 0.1, 0.05], 0.9, 0, 'dnfeath'), H * 0.4, H * 0.1, H * 0.06, -H * 0.2, H * 0.3, 0)); }
  // legs: thigh, shin, foot
  const l1 = K.hip * 0.42, l2 = K.hip * 0.42, l3 = K.hip * 0.26, LG = [];
  const lk = K.duck ? 1.15 : 1;
  for (const s of [-1, 1]) { const hip = new THREE.Group(); hip.position.set(-K.L * 0.06, K.hip - K.G * 0.1, s * K.G * 0.5); hip.add(cyl(m, K.G * 0.55 * lk, K.G * 0.34 * lk, l1), sph(m, K.G * 0.6, K.G * 0.72, K.G * 0.42, 0, -l1 * 0.22, 0));
    const kn = new THREE.Group(); kn.position.y = -l1; kn.add(cyl(m, K.G * 0.33 * lk, K.G * 0.2 * lk, l2), sph(m, K.G * 0.33 * lk, K.G * 0.33 * lk, K.G * 0.3 * lk, 0, 0, 0)); hip.add(kn);
    const an = new THREE.Group(); an.position.y = -l2; an.add(cyl(m, K.G * 0.2 * lk, K.G * 0.17 * lk, l3), sph(m, K.G * 0.2 * lk, K.G * 0.2 * lk, K.G * 0.2 * lk, 0, 0, 0)); kn.add(an);
    const ft = new THREE.Group(); ft.position.y = -l3; ft.add(sph(m, K.G * 0.24, K.G * 0.13, K.G * 0.24, K.G * 0.04, K.G * 0.1, 0));
    for (const a of [-0.45, 0, 0.45]) { const toe = cone(m, K.G * 0.11, K.G * 0.62); toe.scale.y = 0.75; toe.rotation.y = a; toe.position.set(K.G * 0.08, K.G * 0.09, 0); ft.add(toe); const cl = cone(dark, K.G * 0.05, K.G * 0.2); cl.position.set(K.G * 0.08 + Math.cos(a) * K.G * 0.58, K.G * 0.07, -Math.sin(a) * K.G * 0.58); cl.rotation.y = a; ft.add(cl); }
    an.add(ft);
    g.add(hip); LG.push({ hip, kn, an, ft, s }); }
  const pose = (l, p, gait) => { const sw = Math.sin(p), lift = Math.max(0, Math.cos(p)); const a = 0.55 + 0.42 * sw * gait, b = -1.05 - 0.55 * lift * gait, c2 = 0.75 + 0.3 * lift * gait;
    l.hip.rotation.z = a; l.kn.rotation.z = b; l.an.rotation.z = c2; l.ft.rotation.z = -(a + b + c2);
    return l1 * Math.cos(a) + l2 * Math.cos(a + b) + l3 * Math.cos(a + b + c2); };
  g.userData = { K, body, head, jaw, T, arms, kind };
  g.walk = (ph, gait = 1) => { let top = 0; LG.forEach((l, i) => { top = Math.max(top, pose(l, ph + i * Math.PI, gait)); });
    const y = top + K.G * 0.1; LG.forEach(l => { l.hip.position.y = y; }); body.position.y = y + K.G * 0.1;
    T.forEach((s, i) => { s.rotation.y = 0.07 * Math.sin(ph - i * 0.5) * gait + 0.03 * Math.sin(ph * 0.31 + i); s.rotation.z = i === 0 ? 0.1 : -0.02; });
    head.rotation.z = duck * 0.5 + 0.04 * Math.sin(ph * 2) * gait; body.rotation.x = 0.03 * Math.sin(ph) * gait; };
  g.walk(seed * 1.3, 0);
  return g;
}
// a four-legged dinosaur (Triceratops) facing +x
export function makeTrike({ seed = 1, scale = 1 } = {}) {
  const rnd = mulberry32(seed), v = 0.85 + rnd() * 0.3, c = [0.33, 0.27, 0.18].map(q => q * v), m = lit(c.map(q => q * 1.5), 0.9, 0, 'dntk' + (seed % 3), skin()), mb = lit(c.map(q => q * 1.35), 0.92, 0, 'dntkb' + (seed % 3), { bumpMap: skin().bumpMap, bumpScale: 1.2 }), bone = lit([0.82, 0.78, 0.66], 0.6, 0, 'dnbone'), dark = lit([0.04, 0.035, 0.03], 0.6, 0, 'dndark');
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); g.scale.setScalar(scale * (0.94 + rnd() * 0.12));
  const by = 1.95; body.add(sph(m, 2.3, 1.15, 1.05, 0, by, 0), sph(mb, 2.0, 0.9, 0.95, 0.1, by - 0.3, 0), sph(m, 1.2, 1.1, 1.0, -1.3, by + 0.05, 0), sph(m, 1.1, 1.0, 0.95, 1.5, by - 0.05, 0));
  const T = tail(body, m, V3(-2.2, by + 0.1, 0), 2.6, 0.55, 5); T[0].rotation.z = 0.25;
  const head = new THREE.Group(); head.position.set(2.5, by + 0.05, 0); head.rotation.z = -0.25; body.add(head);
  head.add(sph(m, 0.85, 0.55, 0.5, 0.5, -0.05, 0), sph(m, 0.6, 0.32, 0.3, 1.25, -0.25, 0));
  const bk = cone(bone, 0.24, 0.5); bk.position.set(1.6, -0.36, 0); bk.rotation.z = -0.5; head.add(bk);
  const fr = sph(m, 0.16, 1.2, 1.3, -0.3, 0.6, 0); fr.rotation.z = 0.55; head.add(fr); const fr2 = sph(mb, 0.1, 1.0, 1.1, -0.2, 0.62, 0); fr2.rotation.z = 0.55; head.add(fr2);
  for (const s of [-1, 1]) { const h = cone(bone, 0.11, 1.15); h.position.set(0.55, 0.3, s * 0.3); h.rotation.z = 0.5; h.rotation.y = -s * 0.1; head.add(h); head.add(sph(dark, 0.05, 0.05, 0.04, 0.85, 0.12, s * 0.42)); }
  const nh = cone(bone, 0.09, 0.4); nh.position.set(1.35, -0.02, 0); nh.rotation.z = 1.0; head.add(nh);
  const LG = [];
  for (const [sx, sz, fore] of [[1, 1, 1], [1, -1, 1], [-1, 1, 0], [-1, -1, 0]]) { const hip = new THREE.Group(); hip.position.set(sx * 1.35, by - 0.25, sz * 0.72); hip.add(cyl(m, 0.42, 0.3, 0.95)); const kn = new THREE.Group(); kn.position.y = -0.95; kn.add(cyl(m, 0.3, 0.27, 0.8), sph(m, 0.32, 0.12, 0.3, 0.05, -0.74, 0)); hip.add(kn); g.add(hip); LG.push({ hip, kn, side: sz, fore }); }
  g.userData = { body, head, T, kind: 'trike' };
  g.walk = (ph, gait = 1) => { for (const l of LG) { const p = ph + (l.fore === (l.side > 0 ? 1 : 0) ? 0 : Math.PI); l.hip.rotation.z = 0.3 * Math.sin(p) * gait; l.kn.rotation.z = -Math.max(0, Math.cos(p)) * 0.5 * gait * (l.fore ? -0.5 : 1); }
    body.position.y = Math.abs(Math.sin(ph)) * 0.04 * gait; head.rotation.z = -0.25 + 0.05 * Math.sin(ph + 1) * gait; T.forEach((s, i) => { s.rotation.y = 0.1 * Math.sin(ph - i * 0.6) * gait; }); };
  g.walk(seed * 1.7, 0);
  return g;
}
// a giant pterosaur gliding along +x; flap(phase, amount)
export function makePtero({ span = 10, seed = 1 } = {}) {
  const m = lit([0.36, 0.3, 0.24], 0.9, 0, 'dnpt'), mw = lit([0.42, 0.33, 0.26], 0.95, 0, 'dnptw', { side: THREE.DoubleSide }), bone = lit([0.75, 0.66, 0.45], 0.7, 0, 'dnptb');
  const g = new THREE.Group(), k = span / 10;
  g.add(sph(m, 0.9 * k, 0.32 * k, 0.34 * k, 0, 0, 0));
  const neck = cyl(m, 0.1 * k, 0.16 * k, 1.9 * k); neck.rotation.z = -1.95; neck.position.set(0.7 * k, 0.05 * k, 0); g.add(neck);
  const head = new THREE.Group(); head.position.set(2.45 * k, 0.75 * k, 0); g.add(head); const bk = cone(bone, 0.13 * k, 2.3 * k); bk.rotation.z = -0.2; head.add(bk, sph(m, 0.3 * k, 0.16 * k, 0.13 * k, 0, 0.02 * k, 0)); const cr = sph(bone, 0.4 * k, 0.2 * k, 0.03 * k, -0.2 * k, 0.2 * k, 0); head.add(cr);
  const wings = []; for (const s of [-1, 1]) { const geo = new THREE.BufferGeometry(); const P = [0.5, 0, 0, 0.15, 0, 2.2, -0.2, 0, 5, -0.9, 0, 2.3, -1.6, 0, 0.25].map(q => q * k);
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setIndex([0, 1, 4, 1, 3, 4, 1, 2, 3]); geo.computeVertexNormals(); const w = new THREE.Mesh(geo, mw); w.castShadow = true; w.scale.z = s; const piv = new THREE.Group(); piv.add(w);
    const arm = cyl(m, 0.05 * k, 0.03 * k, 5 * k); arm.rotation.x = s * Math.PI / 2; arm.rotation.z = 0; arm.position.set(0.3 * k, 0, 0); arm.lookAt(V3(-0.2 * k, 0, s * 5 * k)); arm.rotateX(-Math.PI / 2); piv.add(arm); g.add(piv); wings.push([piv, s]); }
  for (const s of [-1, 1]) { const l = cyl(m, 0.04 * k, 0.03 * k, 1.2 * k); l.rotation.z = Math.PI / 2 + 0.1; l.position.set(-0.8 * k, -0.05 * k, s * 0.15 * k); g.add(l); }
  g.flap = (ph, a = 0.12) => wings.forEach(([p, s]) => { p.rotation.x = -s * (0.1 + a * Math.sin(ph)); });
  g.flap(seed, 0.1); return g;
}
// a mosasaur swimming along +x; swim(phase)
export function makeMosasaur({ len = 13 } = {}) {
  const k = len / 13, m = lit([0.1, 0.14, 0.17], 0.6, 0, 'dnmo'), mb = lit([0.5, 0.52, 0.5], 0.7, 0, 'dnmob'), g = new THREE.Group();
  g.add(sph(m, 3.2 * k, 0.95 * k, 0.85 * k, 0, 0, 0), sph(mb, 2.9 * k, 0.75 * k, 0.76 * k, 0.1 * k, -0.25 * k, 0));
  const head = new THREE.Group(); head.position.set(2.8 * k, 0, 0); g.add(head); const sn = cone(m, 0.62 * k, 2.6 * k); sn.scale.y = 0.7; head.add(sn); const jaw = new THREE.Group(); head.add(jaw); const lj = cone(mb, 0.5 * k, 2.3 * k); lj.scale.y = 0.4; lj.position.y = -0.22 * k; jaw.add(lj);
  for (const s of [-1, 1]) head.add(sph(lit([0.02, 0.02, 0.02], 0.4, 0, 'dndark2'), 0.07 * k, 0.07 * k, 0.05 * k, 0.5 * k, 0.18 * k, s * 0.42 * k));
  const T = tail(g, m, V3(-2.6 * k, 0, 0), 6.5 * k, 0.72 * k, 8); const fl = sph(m, 1.0 * k, 0.9 * k, 0.06 * k, -0.5 * k, -0.25 * k, 0); fl.rotation.z = 0.5; T[7].add(fl);
  const F = []; for (const [x, s] of [[1.6, 1], [1.6, -1], [-1.5, 1], [-1.5, -1]]) { const f = new THREE.Group(); f.position.set(x * k, -0.45 * k, s * 0.6 * k); const p = sph(m, 0.5 * k, 0.07 * k, 1.0 * k, -0.2 * k, 0, s * 0.8 * k); f.add(p); f.rotation.x = s * 0.5; g.add(f); F.push([f, s, x]); }
  g.userData.jaw = jaw;
  g.swim = (ph) => { T.forEach((s, i) => { s.rotation.y = 0.16 * Math.sin(ph - i * 0.55); }); g.children[0].rotation.y = 0; F.forEach(([f, s, x]) => { f.rotation.x = s * (0.5 + 0.2 * Math.sin(ph * 0.7 + x)); }); head.rotation.y = -0.06 * Math.sin(ph + 0.6); };
  g.swim(0); return g;
}
export function makeAmmonite({ r = 0.5, seed = 1 } = {}) {
  const rnd = mulberry32(seed), m = lit([0.62, 0.46, 0.3].map(q => q * (0.8 + rnd() * 0.4)), 0.5, 0, 'dnam' + (seed % 3)), ms = lit([0.75, 0.55, 0.45], 0.7, 0, 'dnams'), g = new THREE.Group();
  let R = r, a = 0, cx = 0, cy = 0;
  for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(R * 0.62, R * 0.36, 10, 26), m); t.position.set(cx, cy, 0); t.castShadow = true; g.add(t); cx += Math.cos(a) * R * 0.1; cy += Math.sin(a) * R * 0.1; R *= 0.55; a += 2; }
  g.add(sph(m, r * 0.2, r * 0.2, r * 0.3, 0, 0, 0));
  const hd = new THREE.Group(); hd.position.set(r * 0.62, -r * 0.5, 0); g.add(hd); hd.add(sph(ms, r * 0.3, r * 0.28, r * 0.28, 0, 0, 0));
  const arms = []; for (let i = 0; i < 8; i++) { const t = cone(ms, r * 0.05, r * 0.9); t.rotation.z = -0.5 - 0.15 * (i % 3); t.rotation.y = (i - 3.5) * 0.14; t.position.set(r * 0.15, -r * 0.1, 0); hd.add(t); arms.push(t); }
  g.wave = (ph) => arms.forEach((t, i) => { t.rotation.z = -0.5 - 0.15 * (i % 3) + 0.12 * Math.sin(ph + i); });
  return g;
}
export function makeCroc({ len = 4, seed = 1 } = {}) {
  const k = len / 4, m = lit([0.3, 0.32, 0.19], 0.85, 0, 'dncr', skin()), g = new THREE.Group(), by = 0.32 * k;
  g.add(sph(m, 1.0 * k, 0.26 * k, 0.4 * k, 0, by, 0)); const hd = new THREE.Group(); hd.position.set(0.9 * k, by, 0); g.add(hd); hd.add(sph(m, 0.42 * k, 0.16 * k, 0.26 * k, 0.2 * k, 0.02 * k, 0), sph(m, 0.5 * k, 0.08 * k, 0.15 * k, 0.8 * k, 0, 0));
  for (const s of [-1, 1]) hd.add(sph(m, 0.07 * k, 0.07 * k, 0.06 * k, 0.3 * k, 0.16 * k, s * 0.14 * k));
  const T = tail(g, m, V3(-0.85 * k, by, 0), 2.1 * k, 0.24 * k, 6);
  for (const [x, s] of [[0.55, 1], [0.55, -1], [-0.6, 1], [-0.6, -1]]) { const l = cyl(m, 0.08 * k, 0.06 * k, 0.42 * k); l.position.set(x * k, by, s * 0.3 * k); l.rotation.x = -s * 0.9; g.add(l); }
  g.userData = { T, hd }; g.sway = (ph) => T.forEach((s, i) => { s.rotation.y = 0.12 * Math.sin(ph - i * 0.6); });
  return g;
}
export function makeTurtle({ r = 0.5 } = {}) {
  const m = lit([0.2, 0.22, 0.12], 0.8, 0, 'dntu'), ms = lit([0.3, 0.3, 0.18], 0.9, 0, 'dntus'), g = new THREE.Group();
  const sh = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), m); sh.scale.set(1.25, 0.6, 1); sh.position.y = r * 0.1; sh.castShadow = true; g.add(sh);
  g.add(sph(ms, r * 0.26, r * 0.18, r * 0.18, r * 1.35, r * 0.25, 0)); for (const [x, s] of [[0.8, 1], [0.8, -1], [-0.8, 1], [-0.8, -1]]) g.add(sph(ms, r * 0.3, r * 0.06, r * 0.18, x * r, r * 0.08, s * r * 0.95));
  return g;
}
// a small shrew-like mammal facing +x
export function makeMammal({ len = 0.16, seed = 1 } = {}) {
  const k = len / 0.16, m = lit([0.2, 0.15, 0.11], 0.95, 0, 'dnmm'), dark = lit([0.02, 0.02, 0.02], 0.4, 0, 'dndark2'), g = new THREE.Group();
  g.add(sph(m, 0.075 * k, 0.04 * k, 0.04 * k, 0, 0.045 * k, 0)); const hd = new THREE.Group(); hd.position.set(0.075 * k, 0.055 * k, 0); g.add(hd);
  hd.add(sph(m, 0.036 * k, 0.03 * k, 0.03 * k, 0, 0, 0)); const sn = cone(m, 0.022 * k, 0.05 * k); sn.position.x = 0.02 * k; hd.add(sn); hd.add(sph(lit([0.5, 0.3, 0.3], 0.8, 0, 'dnnose'), 0.007 * k, 0.007 * k, 0.007 * k, 0.07 * k, 0, 0));
  for (const s of [-1, 1]) { hd.add(sph(m, 0.012 * k, 0.016 * k, 0.006 * k, -0.012 * k, 0.03 * k, s * 0.022 * k), sph(dark, 0.006 * k, 0.006 * k, 0.006 * k, 0.018 * k, 0.012 * k, s * 0.022 * k)); for (const x of [0.04, -0.04]) g.add(sph(m, 0.014 * k, 0.02 * k, 0.012 * k, x * k, 0.012 * k, s * 0.03 * k)); }
  const T = tail(g, lit([0.3, 0.2, 0.18], 0.9, 0, 'dnmmt'), V3(-0.07 * k, 0.045 * k, 0), 0.15 * k, 0.012 * k, 5);
  g.userData = { hd, T }; g.sniff = (t) => { hd.rotation.z = 0.25 + 0.12 * Math.sin(t * 5); hd.rotation.y = 0.3 * Math.sin(t * 1.3); T.forEach((s, i) => { s.rotation.y = 0.2 * Math.sin(t * 2 - i); }); };
  return g;
}
// a flock of simple birds; update(t) moves them along dir and flaps
export function birds(scene, n, { seed = 3, center = V3(0, 60, 0), spread = [120, 30, 60], dir = V3(1, 0, 0), speed = 12, size = 0.5, col = [0.05, 0.05, 0.06] } = {}) {
  const rnd = mulberry32(seed), m = lit(col, 0.9, 0, 'dnbird', { side: THREE.DoubleSide }), L = [];
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute([0.25, 0, 0, -0.25, 0, 0, -0.05, 0, 1.3], 3)); wg.computeVertexNormals();
  for (let i = 0; i < n; i++) { const b = new THREE.Group(); b.add(sph(m, 0.5, 0.14, 0.14, 0, 0, 0)); const W = [1, -1].map(s => { const w = new THREE.Mesh(wg, m); w.scale.z = s; const p = new THREE.Group(); p.add(w); b.add(p); return [p, s]; });
    b.scale.setScalar(size * (0.8 + rnd() * 0.4)); const o = V3((rnd() - 0.5) * spread[0], (rnd() - 0.5) * spread[1], (rnd() - 0.5) * spread[2]); scene.add(b); L.push({ b, W, o, ph: rnd() * 6.28, f: 7 + rnd() * 3 }); }
  const yaw = -Math.atan2(dir.z, dir.x);
  return (t) => L.forEach(({ b, W, o, ph, f }) => { b.position.copy(center).add(o).addScaledVector(dir, speed * t); b.position.y += 1.5 * Math.sin(t * 0.8 + ph); b.rotation.y = yaw; const a = 0.75 * Math.sin(t * f + ph); W.forEach(([p, s]) => { p.rotation.x = -s * a; }); });
}

// ---------------- space ----------------
const f3 = (x, y, z, o = 4) => clamp(((fbm(x, y, o) + fbm(y + 5.3, z + 3.1, o) + fbm(z + 7.7, x + 1.9, o)) / 3 - 0.5) * 3.4 + 0.5, 0, 1);
export function asteroid(r = 1, seed = 1, detail = 5) {
  const geo = new THREE.IcosahedronGeometry(1, detail), P = geo.attributes.position, N = geo.attributes.normal, o = seed * 7.13;
  const f = (d) => { const x = d.x, y = d.y, z = d.z; let k = 0.62 + 0.62 * f3(x * 0.9 + o, y * 0.9, z * 0.9, 3) + 0.1 * f3(x * 4 + o, y * 4, z * 4, 3) + 0.03 * f3(x * 14, y * 14 + o, z * 14, 2);
    k -= 0.09 * smoothstep(0.66, 0.8, f3(x * 2.6 - o, y * 2.6, z * 2.6 + o, 2)); return V3(x * k * r * 1.15, y * k * r * 0.9, z * k * r); };
  const d = V3(0, 0, 0), t1 = V3(0, 0, 0), t2 = V3(0, 0, 0), up = V3(0.31, 0.9, 0.3).normalize();
  for (let i = 0; i < P.count; i++) { d.set(P.getX(i), P.getY(i), P.getZ(i)).normalize(); const p = f(d); t1.crossVectors(d, up).normalize(); t2.crossVectors(d, t1).normalize();
    const pa = f(d.clone().addScaledVector(t1, 0.012).normalize()).sub(p), pb = f(d.clone().addScaledVector(t2, 0.012).normalize()).sub(p), n = pa.cross(pb).normalize(); if (n.dot(d) < 0) n.negate();
    P.setXYZ(i, p.x, p.y, p.z); N.setXYZ(i, n.x, n.y, n.z); }
  const m = new THREE.Mesh(geo, lit([0.2, 0.18, 0.16], 0.97, 0, 'dnast')); m.castShadow = true; return m;
}
function globeTex(state = 'green') {
  const w = 1024, h = 512, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), im = g.createImageData(w, h), D = im.data;
  for (let j = 0; j < h; j++) { const lat = (0.5 - j / h) * Math.PI, cl = Math.cos(lat), y = Math.sin(lat);
    for (let i = 0; i < w; i++) { const lon = i / w * Math.PI * 2, x = cl * Math.cos(lon), z = cl * Math.sin(lon);
      const n = 0.7 * f3(x * 1.3 + 3, y * 1.3, z * 1.3 + 5, 5) + 0.3 * f3(x * 3.5 + 9, y * 3.5, z * 3.5, 4) - 0.02;
      const land = smoothstep(0.55, 0.565, n), dry = f3(x * 3 + 2, y * 3, z * 3, 3);
      let c = mix3([0.02, 0.07, 0.2], [0.05, 0.2, 0.3], smoothstep(0.4, 0.5, n));
      const lc = mix3(mix3([0.07, 0.2, 0.05], [0.3, 0.27, 0.13], smoothstep(0.45, 0.65, dry) * (1 - Math.abs(y) * 0.6)), [0.2, 0.18, 0.14], smoothstep(0.78, 0.9, n));
      c = mix3(c, lc, land);
      if (state === 'grey') c = c.map(q => q * 0.25 + 0.05);
      const k = (j * w + i) * 4; D[k] = 255 * Math.pow(c[0], 0.4545); D[k + 1] = 255 * Math.pow(c[1], 0.4545); D[k + 2] = 255 * Math.pow(c[2], 0.4545); D[k + 3] = 255; } }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function cloudTex(cover = 0.5) {
  const w = 1024, h = 512, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), im = g.createImageData(w, h), D = im.data;
  for (let j = 0; j < h; j++) { const lat = (0.5 - j / h) * Math.PI, cl = Math.cos(lat), y = Math.sin(lat);
    for (let i = 0; i < w; i++) { const lon = i / w * Math.PI * 2, x = cl * Math.cos(lon), z = cl * Math.sin(lon);
      const n = 0.6 * f3(x * 2.4 + 11, y * 3.4, z * 2.4 + 4, 5) + 0.4 * f3(x * 6 + 1, y * 8, z * 6, 4); const a = smoothstep(1 - cover, 1 - cover + 0.2, n) * 0.92;
      const k = (j * w + i) * 4; D[k] = D[k + 1] = D[k + 2] = 255; D[k + 3] = 255 * a; } }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// the Earth: .clouds, .setFire(dir, angle, a) glowing shell spreading from dir, .setShroud(a) grey veil, .flash
export function globe(R = 6000, { state = 'green', cover = 0.45 } = {}) {
  const g = new THREE.Group(), e = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 80), lit([1, 1, 1], 0.8, 0, 'dnglobe' + state, { map: globeTex(state) })); g.add(e);
  const cl = new THREE.Mesh(new THREE.SphereGeometry(R * 1.006, 96, 64), new THREE.MeshLambertMaterial({ map: cloudTex(cover), transparent: true, depthWrite: false, fog: false })); g.add(cl); g.clouds = cl;
  const atm = new THREE.Mesh(new THREE.SphereGeometry(R * 1.03, 96, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide, uniforms: { uSun: { value: V3(1, 0, 0) }, uCol: { value: C(0.25, 0.5, 1.0) } },
    vertexShader: `varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vN, vV; uniform vec3 uSun, uCol; void main(){ float r = pow(clamp(1.0 + dot(vN, vV), 0.0, 1.0), 2.2); float d = smoothstep(-0.25, 0.5, dot(-vN, uSun)); gl_FragColor = vec4(uCol * r * d * 1.6, 1.0); }` })); g.add(atm); g.atm = atm;
  const fire = new THREE.Mesh(new THREE.SphereGeometry(R * 1.012, 96, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uC: { value: V3(1, 0, 0) }, uAng: { value: 0 }, uA: { value: 0 }, uFill: { value: 0.35 } },
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vP; uniform vec3 uC; uniform float uAng, uA, uFill; float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
      void main(){ float a = acos(clamp(dot(vP, normalize(uC)), -1.0, 1.0)); float front = smoothstep(uAng, uAng - 0.12, a); float edge = exp(-pow((a - uAng) / 0.07, 2.0));
      float n = 0.6 + 0.4 * h(floor(vP * 60.0)); vec3 c = vec3(1.6, 0.42, 0.06) * (front * uFill * n + edge * 1.4); gl_FragColor = vec4(c * uA, 1.0); }` })); g.add(fire);
  g.setFire = (dir, ang, a, fill = 0.35) => { const U = fire.material.uniforms; U.uC.value.copy(dir); U.uAng.value = ang; U.uA.value = a; U.uFill.value = fill; };
  const sh = new THREE.Mesh(new THREE.SphereGeometry(R * 1.016, 64, 48), new THREE.MeshLambertMaterial({ color: C(0.3, 0.29, 0.28), transparent: true, opacity: 0, depthWrite: false, fog: false })); g.add(sh); g.setShroud = (a) => { sh.material.opacity = a; };
  g.setSun = (d) => atm.material.uniforms.uSun.value.copy(d);
  return g;
}
// a glowing additive ball (flash, fireball head)
export function glowBall(r, col = [2, 1.2, 0.6]) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { uCol: { value: C(...col) }, uA: { value: 1 } },
    vertexShader: `varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vN, vV; uniform vec3 uCol; uniform float uA; void main(){ float r = pow(clamp(dot(vN, vV), 0.0, 1.0), 2.0); gl_FragColor = vec4(uCol * r * uA, 1.0); }` }));
  m.scale.setScalar(r); m.set = (a, s) => { m.material.uniforms.uA.value = a; if (s) m.scale.setScalar(s); }; return m;
}
// black space with stars and a hard sun
export function space(ctx, { sun = [70, 12], far = 600000, extent = 9000, center = V3(0, 0, 0) } = {}) {
  const W = baseWorld(ctx, 'night', { sea: false, far, sun, center, extent, skyO: { uZenith: [0, 0, 0], uHorizon: [0, 0, 0], uDawn: [0, 0, 0], uCloudBright: [0, 0, 0], uCloudShade: [0, 0, 0] } });
  ATM.uFogDensity.value = 0; ATM.uFogHeight.value = 1e9; ATM.uGlowCol.value.setRGB(0, 0, 0); W.sun.intensity = 3.4; W.sun.color.setRGB(1, 0.97, 0.9); W.lights.hemi.intensity = 0.015;
  const a = S.stars(W.scene, { n: 4000, seed: 3, r: far * 0.45 }), b = S.stars(W.scene, { n: 4000, seed: 11, r: far * 0.45 }); b.rotation.x = Math.PI; W.stars = [a, b];
  W.side = (yaw, pitch = 0) => { const d = W.sunDir.clone().applyAxisAngle(V3(0, 1, 0), yaw); d.y += pitch; return d.normalize(); };
  return W;
}
export { V3, lit, fbm };
