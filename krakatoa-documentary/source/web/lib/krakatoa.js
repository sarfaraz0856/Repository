// KRAKATOA, 1883: the set.
// Two places:
//   1. the ISLAND group in the Sunda Strait, centred on the origin (+x east, +z south, metres).
//      Before 1883: one island, about 9 km long, with three peaks – Rakata (south), Danan, Perboewatan (north).
//      After: the north two-thirds gone, Rakata cut in half with a sheer cliff facing the caldera.
//      Later: Anak Krakatau rising in the caldera.
//   2. the COAST (Anjer, Java): shore along z at x = 0, the sea to +x (so the tsunami from fuku.js runs in towards -x).
import * as THREE from 'three';
import { patchMaterial, ATM } from './atmos.js';
import { mulberry32, smoothstep, clamp, lerp } from './util.js';
import { mergeGeos } from './city.js';
import { makeDaySky, sunDir, dayLights } from './daysky.js';
import { makeOcean } from './fuku.js';
import { VolumeFX } from './volume.js';

export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const C = (r, g, b) => new THREE.Color(r, g, b);
export function lit(c, r = 0.9, m = 0, key = 'kk', extra = {}) { return patchMaterial(new THREE.MeshStandardMaterial(Object.assign({ color: Array.isArray(c) ? C(...c) : c, roughness: r, metalness: m }, extra)), { key }); }
export function glow(c) { return new THREE.MeshBasicMaterial({ color: C(...c), fog: false }); }

// ---------------- island geometry ----------------
export const RAKATA = V3(150, 813, 2300), DANAN = V3(-450, 450, -200), PERB = V3(-250, 122, -2650), ANAK = V3(-700, 0, -1100);
export const SERTUNG = V3(-5600, 0, -1200), PANJANG = V3(4300, 0, -2600);
function hash2(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash2(xi, zi), b = hash2(xi + 1, zi), c = hash2(xi, zi + 1), d = hash2(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, z, o = 5) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, z * f); f *= 2.03; a *= 0.5; } return s; }
const smax = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1); return lerp(a, b, h) + k * h * (1 - h); };
function cone(x, z, c, R, p = 1.6, crater = 0) {
  const d = Math.hypot(x - c.x, z - c.z), ang = Math.atan2(z - c.z, x - c.x);
  const k = Math.max(0, 1 - d / R);
  let h = (c.y + 260) * (0.6 * Math.pow(k, p) + 0.4 * Math.pow(k, 0.9)) * (1 + 0.06 * Math.sin(ang * 17 + d * 0.004) * k) - 260;
  if (crater) h -= smoothstep(crater, crater * 0.55, d) * c.y * 0.12;
  return h;
}
// the island mask: an elongated body running from Rakata in the south to Perboewatan in the north
function body(x, z) {
  const zz = clamp(z, -3300, 3200), w = 1500 + 700 * smoothstep(-1500, 2200, zz) + 250 * Math.sin(zz * 0.0011 + 1);
  const ex = (x + 150 - 0.06 * z) / w, ez = z / 3700;
  return 1 - (ex * ex + ez * ez);
}
// stage: 'pre' (before 1883), 'post' (after), 'anak' (with Anak Krakatau, 2018)
export const KOPTS = { stage: 'pre', anakH: 300, anakCollapse: 0 };
export function islandH(x, z, stage = KOPTS.stage) {
  let h = -220 + 60 * fbm(x / 3000, z / 3000);                 // the floor of the strait
  const b = body(x, z);
  h = lerp(h, 6 + 30 * fbm(x / 600, z / 600), smoothstep(-0.18, 0.05, b));
  const peaks = Math.max(cone(x, z, RAKATA, 2900, 1.5, 0), cone(x, z, DANAN, 2100, 1.5, 300), cone(x, z, PERB, 1300, 1.2, 260));
  h = smax(h, peaks, 60);
  if (b > -0.1) h += (fbm(x / 260, z / 260, 4) - 0.5) * 30 * smoothstep(-0.1, 0.2, b);
  // the small islands to the west (Sertung) and north-east (Panjang)
  for (const [c, rx, rz, hh, rot] of [[SERTUNG, 2200, 700, 180, 0.5], [PANJANG, 1800, 500, 130, -0.7]]) {
    const dx = x - c.x, dz = z - c.z, ca = Math.cos(rot), sa = Math.sin(rot);
    const u = (dx * ca - dz * sa) / rx, v = (dx * sa + dz * ca) / rz, q = 1 - (u * u + v * v);
    h = smax(h, -220 + (hh + 220) * smoothstep(-0.6, 0.6, q) + 20 * fbm(x / 300, z / 300), 40);
  }
  if (stage !== 'pre') {
    // the caldera: everything north of a curved cut through Rakata is gone, down to ~250 m
    const cut = RAKATA.z - 250 + 0.00003 * (x - RAKATA.x) ** 2 + 40 * Math.sin(x * 0.004);
    const g = smoothstep(cut + 20, cut - 140, z) * smoothstep(3300, 2500, Math.abs(x + 150)) * smoothstep(-6000, -4800, z);   // north of the cliff, not Sertung / Panjang
    const inCal = Math.max(0, 1 - Math.hypot((x + 300) / 4200, (z + 300) / 4700));
    if (g > 0 || inCal > 0) {
      const floor = -250 + 40 * fbm(x / 900, z / 900);
      h = lerp(h, Math.min(h, floor), Math.max(g, smoothstep(0, 0.25, inCal) * (z < cut ? 1 : 0)));
    }
    if (stage === 'anak') {
      const d = Math.hypot(x - ANAK.x, z - ANAK.z);
      let a = -250 + (KOPTS.anakH + 250) * Math.pow(Math.max(0, 1 - d / 1700), 1.25);
      a -= smoothstep(220, 90, d) * 60;
      if (KOPTS.anakCollapse) { const s = (x - ANAK.x) * -0.9 + (z - ANAK.z) * 0.4; a = lerp(a, Math.min(a, -40), KOPTS.anakCollapse * smoothstep(-100, 200, s)); }
      h = Math.max(h, a);
    }
  }
  return h;
}

// terrain mesh with vertex colours: jungle, beach, rock, ash
export function makeIsland(ctx, { stage = 'pre', ash = 0, size = 16000, seg = 520, cx = -400, cz = 0, green = 1 } = {}) {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2); geo.translate(cx, 0, cz);
  const P = geo.attributes.position, n = P.count;
  for (let i = 0; i < n; i++) P.setY(i, islandH(P.getX(i), P.getZ(i), stage));
  geo.computeVertexNormals();
  const N = geo.attributes.normal, col = new Float32Array(n * 3), base = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const x = P.getX(i), z = P.getZ(i), h = P.getY(i), ny = N.getY(i);
    const v = 0.8 + 0.4 * fbm(x / 90, z / 90, 3);
    let c = [0.045, 0.08, 0.03].map(q => q * v * (0.85 + 0.3 * fbm(x / 400 + 5, z / 400, 2)));    // jungle
    c = c.map((q, j) => lerp([0.13, 0.12, 0.09][j] * v, q, green));
    if (h < 9) c = c.map((q, j) => lerp([0.42, 0.37, 0.27][j] * v, q, smoothstep(3, 9, h)));         // beach
    if (ny < 0.72) c = c.map((q, j) => lerp(q, ([0.2, 0.14, 0.1][j] + 0.06 * Math.sin(h * 0.09) + 0.03 * Math.sin(h * 0.31)) * v, smoothstep(0.72, 0.45, ny))); // rock / the cliff's layers
    if (h < -1) c = [0.1, 0.1, 0.09];
    base.set(c, i * 3);
    const a = clamp(ash * (h > 0 ? 1 : 0) * smoothstep(0.45, 0.75, ny), 0, 1);
    col.set(c.map((q, j) => lerp(q, [0.26, 0.25, 0.235][j] * v, a)), i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mesh = new THREE.Mesh(geo, lit([1, 1, 1], 0.97, 0, 'kkterr', { vertexColors: true })); mesh.receiveShadow = true; mesh.castShadow = true;
  mesh.setAsh = (a) => { for (let i = 0; i < n; i++) { const y = P.getY(i), q = clamp(a * (y > 0 ? 1 : 0), 0, 1); for (let j = 0; j < 3; j++) col[i * 3 + j] = lerp(base[i * 3 + j], [0.26, 0.25, 0.235][j], q); } geo.attributes.color.needsUpdate = true; };
  return mesh;
}

// jungle canopy on the island: instanced, slightly flattened blobs
export function islandJungle({ stage = 'pre', n = 26000, seed = 3, dead = 0, region = null } = {}) {
  const rnd = mulberry32(seed);
  const geo = new THREE.IcosahedronGeometry(1, 1); geo.scale(1, 0.7, 1); geo.translate(0, 0.6, 0);
  const trunk = new THREE.CylinderGeometry(0.08, 0.12, 1, 5); trunk.translate(0, 0.5, 0);
  const im = new THREE.InstancedMesh(geo, lit([1, 1, 1], 0.95, 0, 'kkjung'), n);
  const tr = new THREE.InstancedMesh(trunk, lit([0.18, 0.15, 0.12], 0.95, 0, 'kktrunk'), n);
  const m = new THREE.Matrix4(), mt = new THREE.Matrix4(), col = new THREE.Color(), q = new THREE.Quaternion(), e = new THREE.Euler();
  let k = 0;
  for (let i = 0; i < n * 6 && k < n; i++) {
    const x = region ? region[0] + rnd() * (region[1] - region[0]) : -2400 + rnd() * 5000, z = region ? region[2] + rnd() * (region[3] - region[2]) : -3600 + rnd() * 7200;
    const y = islandH(x, z, stage); if (y < 8 || y > 790) continue;
    const e1 = 3, gx = islandH(x + e1, z, stage) - islandH(x - e1, z, stage), gz = islandH(x, z + e1, stage) - islandH(x, z - e1, stage);
    if (Math.hypot(gx, gz) / (2 * e1) > 1.2) continue;
    const s = (3.5 + rnd() * 5) * (1 - 0.4 * smoothstep(400, 800, y)), hh = s * (1.6 + rnd() * 1.3);
    const dd = rnd() < dead;
    q.setFromEuler(e.set(0, rnd() * 6.28, 0));
    if (dd) { m.compose(V3(x, y - 0.5, z), q, V3(0.001, 0.001, 0.001)); } else m.compose(V3(x, y - 1.5 + hh * 0.55, z), q, V3(s, s * 0.85, s));
    mt.compose(V3(x, y - 0.5, z), q, V3(s * (dd ? 1.6 : 1), hh * (dd ? 0.9 : 0.6), s * (dd ? 1.6 : 1)));
    im.setMatrixAt(k, m); tr.setMatrixAt(k, mt);
    const g = 0.6 + rnd() * 0.7; col.setRGB((0.04 + rnd() * 0.03) * g, (0.08 + rnd() * 0.06) * g, (0.025 + rnd() * 0.02) * g); im.setColorAt(k, col);
    k++;
  }
  im.count = tr.count = k; im.castShadow = im.receiveShadow = tr.castShadow = true;
  const g = new THREE.Group(); g.add(im, tr);
  g.setGrey = (a) => { const c2 = new THREE.Color(); for (let i = 0; i < k; i++) { im.getColorAt(i, c2); c2.lerp(new THREE.Color(0.2, 0.19, 0.17), a); im.setColorAt(i, c2); } im.instanceColor.needsUpdate = true; };
  return g;
}

// ---------------- skies ----------------
export const SKY = {
  tropic: { uZenith: [0.03, 0.14, 0.42], uHorizon: [0.5, 0.64, 0.8], uCloudBright: [1.25, 1.2, 1.12], uCloudShade: [0.48, 0.52, 0.6], uCloudCover: 0.32, uCloudScale: 1.4, uSunCol: [1.25, 1.1, 0.92] },
  dawn: { uZenith: [0.08, 0.12, 0.26], uHorizon: [0.75, 0.55, 0.42], uDawn: [0.8, 0.38, 0.12], uDawnPow: 3.5, uCloudBright: [1.2, 0.85, 0.6], uCloudShade: [0.3, 0.25, 0.3], uCloudCover: 0.35, uSunCol: [1.5, 0.9, 0.5] },
  haze: { uZenith: [0.16, 0.2, 0.28], uHorizon: [0.55, 0.52, 0.46], uCloudBright: [0.9, 0.86, 0.8], uCloudShade: [0.38, 0.38, 0.4], uCloudCover: 0.55, uSunCol: [1.2, 0.95, 0.7] },
  ash: { uZenith: [0.03, 0.027, 0.024], uHorizon: [0.16, 0.13, 0.1], uDawn: [0.12, 0.06, 0.02], uDawnPow: 2, uCloudBright: [0.16, 0.13, 0.1], uCloudShade: [0.04, 0.035, 0.03], uCloudCover: 0.9, uCloudScale: 1.0, uSunCol: [0.4, 0.22, 0.1], uSunDisk: 0 },
  night: { uZenith: [0.003, 0.004, 0.007], uHorizon: [0.012, 0.011, 0.012], uDawn: [0, 0, 0], uCloudBright: [0.02, 0.018, 0.017], uCloudShade: [0.005, 0.005, 0.006], uCloudCover: 0.6, uSunCol: [0, 0, 0], uSunDisk: 0 },
  grey: { uZenith: [0.2, 0.21, 0.22], uHorizon: [0.45, 0.44, 0.42], uDawn: [0.1, 0.06, 0.03], uCloudBright: [0.55, 0.53, 0.5], uCloudShade: [0.26, 0.26, 0.27], uCloudCover: 0.85, uSunCol: [0.5, 0.45, 0.4], uSunDisk: 0 },
  red: { uZenith: [0.06, 0.04, 0.12], uHorizon: [1.1, 0.35, 0.12], uDawn: [1.4, 0.3, 0.05], uDawnPow: 2.2, uCloudBright: [1.4, 0.45, 0.2], uCloudShade: [0.25, 0.08, 0.1], uCloudCover: 0.45, uCloudScale: 1.2, uSunCol: [1.6, 0.4, 0.1] },
};
export const MODES = {
  day: { sun: [120, 50], sky: SKY.tropic, sunCol: [1, 0.94, 0.82], sunI: 4.0, skyCol: [0.5, 0.6, 0.75], hemiI: 1.0, fog: [0.55, 0.66, 0.8], density: 0.000018, fogH: 900, glowCol: [0.3, 0.26, 0.2],
    look: { uExposure: 1.0, uLookPow: 1.22, uLookSat: 1.1, uBloom: 0.05, uHalation: 0.05, uVignette: 0.45, uGrain: 0.045, uHighTint: [1.04, 1.0, 0.94] } },
  dawn: { sun: [85, 6], sky: SKY.dawn, sunCol: [1.0, 0.62, 0.35], sunI: 3.0, skyCol: [0.4, 0.42, 0.55], hemiI: 0.9, fog: [0.7, 0.55, 0.45], density: 0.000025, fogH: 700, glowCol: [0.7, 0.35, 0.12],
    look: { uExposure: 1.08, uLookPow: 1.15, uLookSat: 1.0, uBloom: 0.08, uHalation: 0.1, uVignette: 0.5, uGrain: 0.045, uHighTint: [1.08, 1.0, 0.88] } },
  haze: { sun: [200, 35], sky: SKY.haze, sunCol: [1.0, 0.85, 0.65], sunI: 3.0, skyCol: [0.45, 0.46, 0.5], hemiI: 1.0, fog: [0.52, 0.5, 0.45], density: 0.00003, fogH: 1200, glowCol: [0.4, 0.3, 0.2],
    look: { uExposure: 1.0, uLookPow: 1.18, uLookSat: 0.85, uBloom: 0.05, uHalation: 0.05, uVignette: 0.5, uGrain: 0.05, uHighTint: [1.05, 1.0, 0.92] } },
  ash: { sun: [230, 25], sky: SKY.ash, sunCol: [0.9, 0.55, 0.3], sunI: 0.4, skyCol: [0.16, 0.13, 0.1], hemiI: 0.7, fog: [0.07, 0.058, 0.046], density: 0.0004, fogH: 4000, glowCol: [0.05, 0.03, 0.01],
    look: { uExposure: 1.5, uLookPow: 1.25, uLookSat: 0.7, uBloom: 0.1, uHalation: 0.12, uVignette: 0.6, uGrain: 0.06, uHighTint: [1.08, 1.0, 0.88] } },
  night: { sun: [250, 30], sky: SKY.night, sunCol: [0.5, 0.55, 0.7], sunI: 0.05, skyCol: [0.05, 0.05, 0.06], hemiI: 0.25, fog: [0.008, 0.007, 0.007], density: 0.0001, fogH: 3000, glowCol: [0, 0, 0],
    look: { uExposure: 1.4, uLookPow: 1.3, uLookSat: 0.85, uBloom: 0.14, uHalation: 0.18, uVignette: 0.65, uGrain: 0.065, uHighTint: [1.05, 1.0, 0.95] } },
  grey: { sun: [100, 12], sky: SKY.grey, sunCol: [0.7, 0.6, 0.5], sunI: 0.9, skyCol: [0.4, 0.4, 0.4], hemiI: 1.1, fog: [0.42, 0.41, 0.39], density: 0.00012, fogH: 1500, glowCol: [0.1, 0.06, 0.03],
    look: { uExposure: 1.15, uLookPow: 1.18, uLookSat: 0.55, uBloom: 0.05, uHalation: 0.06, uVignette: 0.55, uGrain: 0.055, uHighTint: [1.03, 1.0, 0.96] } },
  red: { sun: [270, 2], sky: SKY.red, sunCol: [1.3, 0.35, 0.1], sunI: 1.6, skyCol: [0.45, 0.2, 0.18], hemiI: 0.8, fog: [0.55, 0.2, 0.1], density: 0.00012, fogH: 800, glowCol: [1.0, 0.3, 0.05],
    look: { uExposure: 1.1, uLookPow: 1.15, uLookSat: 1.05, uBloom: 0.12, uHalation: 0.14, uVignette: 0.55, uGrain: 0.05, uHighTint: [1.1, 0.98, 0.86] } },
};
export const look = (mode, o = {}) => Object.assign({}, MODES[mode].look, o);

// common sky, sun, fog and ocean
export function baseWorld(ctx, mode, { center = V3(0, 0, 0), extent = 600, far = 90000, sea = true, seaSize = 70000, seaX = -35000, near = null, chop = 0.5, sun = null, skyO = {} } = {}) {
  const M = MODES[mode];
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, ctx.aspect, 1, far);
  const sd = sunDir(...(sun || M.sun));
  const sk = makeDaySky({ noiseTex: ctx.noiseTex }); sk.uniforms.uSunDir.value.copy(sd);
  for (const [k, v] of Object.entries(Object.assign({}, M.sky, skyO))) { const u = sk.uniforms[k]; if (u && u.value?.setRGB && Array.isArray(v)) u.value.setRGB(...v); else if (u) u.value = v; }
  scene.add(sk);
  const L = dayLights(scene, { dir: sd, sunColor: C(...M.sunCol), sunI: M.sunI, skyColor: C(...M.skyCol), groundColor: C(0.18, 0.16, 0.12), hemiI: M.hemiI, center, extent, near: 100, far: 20000 });
  ATM.uMoonDir.value.copy(sd); ATM.uLampMapOn.value = 0; ATM.uLampGain.value = 0;
  ATM.uFogColor.value.setRGB(...M.fog); ATM.uFogDensity.value = M.density; ATM.uFogHeight.value = M.fogH; ATM.uFogBase.value = 0;
  ATM.uGlowDir.value.set(sd.x, 0, sd.z).normalize(); ATM.uGlowCol.value.setRGB(...M.glowCol); ATM.uGlowPow.value = 6;
  ATM.uMoonHalo?.value?.setRGB?.(0, 0, 0); ATM.uFirePos.value.set(0, -1e5, 0); ATM.uFireFog.value.setRGB(0, 0, 0);
  let ocean = null;
  if (sea) {
    const nr = near || [center.x - 900, center.x + 900, center.z - 900, center.z + 900];
    ocean = makeOcean(ctx, { size: seaSize, seg: 520, near: nr, nearSeg: [520, 520] });
    ocean.children[0].position.x = seaX + 300;   // the far grid spans seaX .. seaX + seaSize
    ocean.uniforms.uHole.value.set(nr[0] + 2, nr[1] - 2, nr[2] + 2, nr[3] - 2);
    const U = ocean.uniforms; U.uSunDir.value.copy(sd); U.uChop.value = chop;
    U.uSunCol.value.setRGB(...M.sunCol.map(q => q * Math.min(1, M.sunI / 3)));
    if (mode === 'day') { U.uDeep.value.setRGB(0.01, 0.05, 0.07); U.uShallow.value.setRGB(0.03, 0.12, 0.12); U.uSkyRef.value.setRGB(0.5, 0.62, 0.78); }
    else if (mode === 'dawn') { U.uDeep.value.setRGB(0.012, 0.03, 0.045); U.uShallow.value.setRGB(0.03, 0.07, 0.08); U.uSkyRef.value.setRGB(0.75, 0.55, 0.45); }
    else if (mode === 'haze' || mode === 'grey') { U.uDeep.value.setRGB(0.015, 0.03, 0.035); U.uShallow.value.setRGB(0.04, 0.07, 0.07); U.uSkyRef.value.setRGB(0.45, 0.45, 0.44); }
    else if (mode === 'red') { U.uDeep.value.setRGB(0.012, 0.012, 0.02); U.uShallow.value.setRGB(0.03, 0.025, 0.03); U.uSkyRef.value.setRGB(0.9, 0.35, 0.15); }
    else { U.uDeep.value.setRGB(0.004, 0.005, 0.006); U.uShallow.value.setRGB(0.01, 0.01, 0.011); U.uSkyRef.value.setRGB(0.05, 0.045, 0.04); }
    scene.add(ocean);
  }
  return { scene, camera, sky: sk, sun: L.sun, sunDir: sd, lights: L, ocean };
}

// the island world
export function islandWorld(ctx, mode, o = {}) {
  const W = baseWorld(ctx, mode, o);
  const terr = makeIsland(ctx, { stage: o.stage || 'pre', ash: o.ash || 0, green: o.green ?? 1, size: o.tsize || 16000, seg: o.tseg || 520 }); W.scene.add(terr); W.terrain = terr;
  if (o.jungle !== false && (o.stage || 'pre') === 'pre') { const J = islandJungle({ stage: 'pre', n: o.trees || 22000, dead: o.dead || 0, region: o.region || null }); if (o.grey) J.setGrey(o.grey); W.scene.add(J); W.jungle = J; }
  return W;
}

// ---------------- the eruption (ray-marched volumes) ----------------
export function eruptionVol(ctx, scene, { box, steps = 96, sunDir: sd, sunCol = [1.2, 1.05, 0.9], amb = [0.3, 0.31, 0.34], ambBot = [0.12, 0.11, 0.1], ext = 0.003, fire = [0, 0, 0], firePos = null, minStep = 40, shScale = 100 } = {}) {
  const v = new VolumeFX({ noiseTex: ctx.noiseTex, post: ctx.post, boxMin: box[0], boxMax: box[1], steps, shadowSteps: 4, albedo: 0.8 });
  scene.add(v.mesh);
  const fp = firePos || [PERB.x, 200, PERB.z];
  v.setLighting({ firePos: fp, fireCol: fire, fireR: 1500, fireShadowLen: 2000, moonDir: sd.toArray(), moonCol: sunCol, ambTop: amb, ambBot, ext, minStep, shScale });
  return v;
}
// a column from a vent: amount 0..1, H top height, with an optional umbrella
export function column(vent, amount, { H = 25000, r0 = 300, umbrella = 1, fire = 0, wind = [0.25, 0.1], seed = 0.2, dens = 1, rise = 260 } = {}) {
  const h = 1500 + (H - 1500) * amount;
  const out = [{ base: [vent.x, Math.max(vent.y, 0) - 100, vent.z], r0: r0 + 500 * amount, spread: 0.14, height: h, density: (0.9 + 0.6 * amount) * dens, rise, wind, noiseScale: 1 / 1300, fireH: fire * 500 * amount, fireEmis: 30 * fire, seed }];
  if (umbrella > 0 && amount > 0.3) out.push({ base: [vent.x + 3000 * amount, h * 0.6, vent.z - 1500 * amount], r0: 1500 + 6500 * amount * umbrella, spread: 0.6, height: h * 0.4, density: 0.7 * umbrella * dens * smoothstep(0.3, 0.6, amount), rise: 120, wind: [1.0, -0.5], noiseScale: 1 / 2400, seed: seed + 0.5 });
  return out;
}
// small puffing plume (May–August): bursts every few seconds
export function puffs(vent, t, { period = 6, h = 1800, r = 120, dens = 0.8, seed = 0.4, wind = [0.5, 0.15] } = {}) {
  const ph = (t % period) / period;
  return [{ base: [vent.x, vent.y - 20, vent.z], r0: r * (0.6 + 0.6 * ph), spread: 0.2, height: h * (0.5 + 0.5 * Math.min(1, t / period + 0.3)), density: dens * (0.8 + 0.4 * Math.exp(-ph * 4)), rise: 90, wind, noiseScale: 1 / 500, seed }];
}

// lightning: jagged emissive bolts inside the cloud, flashing on a schedule
export function lightning(scene, { center, spread = 3000, hmin = 3000, hmax = 12000, n = 8, seed = 5, times = [] } = {}) {
  const rnd = mulberry32(seed), g = new THREE.Group(); scene.add(g);
  const bolts = [];
  for (let i = 0; i < n; i++) {
    const pts = []; let p = V3(center.x + (rnd() - 0.5) * spread, hmax - rnd() * (hmax - hmin) * 0.4, center.z + (rnd() - 0.5) * spread);
    const yb = hmin + rnd() * 1500;
    while (p.y > yb) { pts.push(p.clone()); p = p.clone().add(V3((rnd() - 0.5) * 500, -200 - rnd() * 400, (rnd() - 0.5) * 500)); }
    pts.push(p);
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1), pts.length * 4, 18, 4, false);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: C(6, 6, 9), fog: false, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    g.add(m); bolts.push(m);
  }
  const light = new THREE.PointLight(C(0.8, 0.85, 1.0), 0, 40000, 0.9); light.position.set(center.x, (hmin + hmax) / 2, center.z); scene.add(light);
  const T = times.length ? times : Array.from({ length: 20 }, (_, i) => i * 1.3 + rnd() * 1.1);
  return (t) => {
    let fl = 0;
    bolts.forEach((b, i) => {
      let a = 0;
      for (let k = i; k < T.length; k += n) { const d = t - T[k]; if (d >= 0 && d < 0.35) a = Math.max(a, Math.exp(-d * 14) * (0.6 + 0.4 * Math.sin(d * 90) ** 2)); }
      b.material.opacity = a; fl = Math.max(fl, a);
    });
    light.intensity = fl * 1.5e7;
    return fl;
  };
}

// ---------------- ships ----------------
// a three-masted barque (Charles Bal type): local +x forward, waterline at y = 0
export function makeBarque({ seed = 1, sails = 1, len = 50 } = {}) {
  const g = new THREE.Group();
  const hull = new THREE.Shape(); const L = len, B = len * 0.18;
  hull.moveTo(-L / 2, 0); hull.quadraticCurveTo(-L / 2, B / 2, -L * 0.3, B / 2); hull.lineTo(L * 0.25, B / 2); hull.quadraticCurveTo(L * 0.45, B * 0.4, L / 2, 0);
  hull.quadraticCurveTo(L * 0.45, -B * 0.4, L * 0.25, -B / 2); hull.lineTo(-L * 0.3, -B / 2); hull.quadraticCurveTo(-L / 2, -B / 2, -L / 2, 0);
  const hg = new THREE.ExtrudeGeometry(hull, { depth: 6.5, bevelEnabled: false }); hg.rotateX(-Math.PI / 2); hg.translate(0, -2.5, 0);
  const hm = new THREE.Mesh(hg, lit([0.07, 0.065, 0.06], 0.7, 0, 'kkhull')); hm.castShadow = hm.receiveShadow = true; g.add(hm);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(L * 0.72, 0.5, B + 0.06), lit([0.75, 0.72, 0.64], 0.6, 0, 'kkstripe')); stripe.position.set(-L * 0.03, 3.0, 0); g.add(stripe);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(L * 0.82, 0.3, B * 0.92), lit([0.45, 0.36, 0.25], 0.85, 0, 'kkdeck')); deck.position.set(0, 3.9, 0); deck.receiveShadow = true; g.add(deck);
  const wood = lit([0.3, 0.22, 0.15], 0.8, 0, 'kkspar');
  const sail = lit([0.85, 0.82, 0.74], 0.95, 0, 'kksail', { side: THREE.DoubleSide });
  const masts = [];
  for (const [mx, mh] of [[L * 0.26, 36], [0, 40], [-L * 0.26, 30]]) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.42, mh, 8), wood); m.position.set(mx, 4 + mh / 2, 0); m.castShadow = true; g.add(m); masts.push(m);
    const yards = mx > -L * 0.2 ? [0.32, 0.52, 0.7, 0.86] : [];
    for (const [k, fy] of yards.entries()) {
      const w = (B * 1.6) * (1 - k * 0.17), y = 4 + mh * fy;
      const yd = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, w, 6), wood); yd.rotation.x = Math.PI / 2; yd.position.set(mx, y, 0); g.add(yd);
      if (sails > 0) {
        const sh = mh * (yards[k + 1] ? yards[k + 1] - fy : 0.1) * 0.92 + 0.5;
        const sg = new THREE.PlaneGeometry(w * 0.95, sh, 6, 4); const sp = sg.attributes.position;
        for (let i = 0; i < sp.count; i++) { const u = sp.getX(i) / (w / 2), v = sp.getY(i) / (sh / 2); sp.setZ(i, 1.4 * (1 - u * u) * (1 - 0.3 * v * v)); }
        sg.computeVertexNormals(); sg.rotateY(Math.PI / 2);
        const s = new THREE.Mesh(sg, sail); s.position.set(mx + 0.6, y + sh / 2, 0); s.castShadow = true; s.scale.set(1, sails, 1); s.position.y = y + sh / 2 * sails; g.add(s);
      }
    }
    if (mx < -L * 0.2 && sails > 0) { const sg = new THREE.PlaneGeometry(14, 18); const s = new THREE.Mesh(sg, sail); s.rotation.y = 0.0; s.position.set(mx - 7, 16, 0); s.rotation.y = Math.PI / 2 * 0; g.add(s); s.rotation.set(0, 0, 0); s.lookAt(mx - 7, 16, 10); }
  }
  // bowsprit and rigging lines
  const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 14, 6), wood); bs.rotation.z = -Math.PI / 2 + 0.25; bs.position.set(L / 2 + 5, 6.5, 0); g.add(bs);
  const lineM = new THREE.LineBasicMaterial({ color: C(0.05, 0.05, 0.05) });
  const lp = [];
  for (const m of masts) { const top = m.position.y + m.geometry.parameters.height / 2; for (const s of [-1, 1]) { lp.push(m.position.x, top, 0, m.position.x - 4, 4.2, s * B / 2); } }
  lp.push(L / 2 + 11, 8, 0, masts[0].position.x, 38, 0);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); g.add(new THREE.LineSegments(lg, lineM));
  g.userData.masts = masts;
  return g;
}
// a small steamer / gunboat: black hull, one funnel, two masts
export function makeSteamer({ len = 60, funnel = [0.12, 0.1, 0.09], white = true, smoke = false } = {}) {
  const g = new THREE.Group(), L = len, B = len * 0.15;
  const shape = new THREE.Shape(); shape.moveTo(-L / 2, -B / 2); shape.lineTo(L * 0.3, -B / 2); shape.quadraticCurveTo(L * 0.48, -B * 0.25, L / 2, 0); shape.quadraticCurveTo(L * 0.48, B * 0.25, L * 0.3, B / 2); shape.lineTo(-L / 2, B / 2); shape.quadraticCurveTo(-L * 0.54, 0, -L / 2, -B / 2);
  const hg = new THREE.ExtrudeGeometry(shape, { depth: 6, bevelEnabled: false }); hg.rotateX(-Math.PI / 2); hg.translate(0, -2.6, 0);
  const hm = new THREE.Mesh(hg, lit([0.05, 0.05, 0.05], 0.6, 0.1, 'kkshull')); hm.castShadow = hm.receiveShadow = true; g.add(hm);
  const deckM = lit(white ? [0.75, 0.73, 0.68] : [0.3, 0.3, 0.3], 0.7, 0, 'kkhouse');
  const house = new THREE.Mesh(new THREE.BoxGeometry(L * 0.34, 2.6, B * 0.7), deckM); house.position.set(-L * 0.02, 4.7, 0); house.castShadow = true; g.add(house);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(L * 0.08, 2.0, B * 0.9), deckM); bridge.position.set(L * 0.12, 7, 0); g.add(bridge);
  const f = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, 9, 14), lit(funnel, 0.6, 0.2, 'kkfun')); f.position.set(-L * 0.04, 10, 0); f.rotation.z = 0.08; f.castShadow = true; g.add(f);
  const wood = lit([0.3, 0.22, 0.15], 0.8, 0, 'kkspar');
  for (const mx of [L * 0.3, -L * 0.3]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 22, 8), wood); m.position.set(mx, 14, 0); m.rotation.z = 0.06; g.add(m); }
  const deck = new THREE.Mesh(new THREE.BoxGeometry(L * 0.96, 0.25, B * 0.94), lit([0.42, 0.35, 0.26], 0.85, 0, 'kkdeck')); deck.position.y = 3.4; deck.receiveShadow = true; g.add(deck);
  g.userData.funnelTop = V3(-L * 0.04 - 0.4, 14.6, 0);
  return g;
}
// an outrigger fishing boat (prahu)
export function makePrahu(seed = 1) {
  const rnd = mulberry32(seed), g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 7, 4, 8), lit([0.32 + rnd() * 0.1, 0.22, 0.14], 0.8, 0, 'kkprahu')); hull.rotation.z = Math.PI / 2; hull.scale.set(1, 1, 0.8); hull.position.y = 0.2; g.add(hull);
  const pole = lit([0.4, 0.33, 0.24], 0.9, 0, 'kkpole');
  for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 6, 5), pole); f.rotation.z = Math.PI / 2; f.position.set(0, 0.1, s * 2.6); g.add(f);
    for (const x of [-1.8, 1.8]) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 4), pole); a.rotation.x = Math.PI / 2; a.position.set(x, 0.55, s * 1.3); g.add(a); } }
  if (rnd() < 0.6) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 5, 5), pole); m.position.set(0.8, 2.8, 0); g.add(m);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.6), lit([0.62, 0.42, 0.25], 0.95, 0, 'kkpsail', { side: THREE.DoubleSide })); s.position.set(0.2, 3.2, 0); s.rotation.set(0, Math.PI / 2, 0.35); g.add(s); }
  g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  return g;
}

// ---------------- the coast (Anjer) ----------------
// shore: x = shoreX(z); land for x < shore, the sea for x > shore. The beach slopes into the water.
export const shoreX = (z) => 30 * Math.sin(z * 0.004) + 18 * Math.sin(z * 0.011 + 1);
export function coastH(x, z) {
  const s = shoreX(z), d = x - s;                         // > 0 out to sea
  let h = d > 0 ? -0.6 - d * 0.035 - Math.max(0, d - 120) * 0.08 : 0.4 - d * 0.02;     // beach and seabed
  h = Math.min(h, 4 + Math.max(0, -d - 60) * 0.003 * 0);
  if (d < -40) h = 2.2 + (fbm(x / 400, z / 400) - 0.5) * 3 + Math.max(0, -d - 600) * 0.02;   // the low town land, rising inland
  else if (d < 0) h = lerp(2.2, 0.4, (d + 40) / 40);
  // hills behind the town
  h += 260 * smoothstep(-1200, -3200, d) * (0.6 + 0.6 * fbm(x / 900, z / 900));
  return Math.max(h, -40);
}
export function makeCoast(ctx, { size = 9000, seg = 420, cx = -2500, cz = 0 } = {}) {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2); geo.translate(cx, 0, cz);
  const P = geo.attributes.position, n = P.count;
  for (let i = 0; i < n; i++) P.setY(i, coastH(P.getX(i), P.getZ(i)));
  geo.computeVertexNormals();
  const col = new Float32Array(n * 3), base = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const x = P.getX(i), z = P.getZ(i), h = P.getY(i), d = x - shoreX(z), v = 0.82 + 0.35 * fbm(x / 60, z / 60, 3);
    let c = [0.06, 0.1, 0.035].map(q => q * v);
    const town = smoothstep(-640, -560, d) * (1 - smoothstep(-60, -40, d)) * (1 - smoothstep(620, 720, Math.abs(z)));
    c = c.map((q, j) => lerp(q, [0.2, 0.17, 0.1][j] * (0.7 + 0.6 * fbm(x / 25, z / 25, 3)), town * smoothstep(0.35, 0.6, fbm(x / 70 + 3, z / 70, 3))));
    if (d > -45) c = c.map((q, j) => lerp(q, [0.52, 0.46, 0.34][j] * v, smoothstep(-45, -25, d)));
    if (d > 2) c = [0.3, 0.27, 0.2].map(q => q * v);
    if (h > 40) c = c.map((q, j) => lerp(q, [0.05, 0.085, 0.03][j] * v, smoothstep(40, 120, h)));
    base.set(c, i * 3); col.set(c, i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mesh = new THREE.Mesh(geo, lit([1, 1, 1], 0.97, 0, 'kkcoast', { vertexColors: true })); mesh.receiveShadow = true;
  mesh.setMud = (a) => { for (let i = 0; i < n; i++) { const x = P.getX(i), z = P.getZ(i), d = x - shoreX(z); const q = a * smoothstep(-900, -100, d) * (d < 0 ? 1 : 0); for (let j = 0; j < 3; j++) col[i * 3 + j] = lerp(base[i * 3 + j], [0.2, 0.18, 0.14][j], q); } geo.attributes.color.needsUpdate = true; };
  return mesh;
}
// a coconut palm (instanced in palms())
function palmParts() {
  const trunk = new THREE.CylinderGeometry(0.16, 0.24, 1, 6, 6, true); trunk.translate(0, 0.5, 0);
  const fronds = [];
  for (let k = 0; k < 9; k++) {
    const f = new THREE.PlaneGeometry(4.2, 0.9, 6, 1); const p = f.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + 2.1) / 4.2; p.setY(i, p.getY(i) * (1 - u * 0.8) - u * u * 1.6); p.setX(i, u * 4.2); }
    f.rotateX(-Math.PI / 2 + 0.25); f.rotateY((k / 9) * Math.PI * 2 + (k % 2) * 0.2); fronds.push(f);
  }
  const crown = mergeGeos(fronds);
  return { trunk, crown };
}
export function palms(list, { seed = 2, broken = 0 } = {}) {
  const rnd = mulberry32(seed), { trunk, crown } = palmParts(), n = list.length;
  const T = new THREE.InstancedMesh(trunk, lit([0.35, 0.3, 0.24], 0.95, 0, 'kkptrunk'), n);
  const Cr = new THREE.InstancedMesh(crown, lit([1, 1, 1], 0.9, 0, 'kkpcrown', { side: THREE.DoubleSide }), n);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
  const data = [];
  list.forEach((p, i) => {
    const h = 9 + rnd() * 9, lean = (rnd() - 0.3) * 0.35, yaw = rnd() * 6.28, br = rnd() < broken;
    const hh = br ? h * (0.2 + rnd() * 0.4) : h;
    q.setFromEuler(e.set(lean, yaw, 0, 'YXZ')); m.compose(p, q, V3(1, hh, 1)); T.setMatrixAt(i, m);
    const top = V3(0, hh, 0).applyQuaternion(q).add(p);
    q.setFromEuler(e.set(0, yaw, 0)); m.compose(top, q, br ? V3(0.001, 0.001, 0.001) : V3(1, 1, 1).multiplyScalar(0.9 + rnd() * 0.3)); Cr.setMatrixAt(i, m);
    col.setRGB(0.07 + rnd() * 0.04, 0.13 + rnd() * 0.05, 0.035); Cr.setColorAt(i, col);
    data.push({ p, top, yaw, ph: rnd() * 6 });
  });
  T.castShadow = Cr.castShadow = true; T.receiveShadow = Cr.receiveShadow = true;
  const g = new THREE.Group(); g.add(T, Cr);
  g.sway = (t, s = 1) => { data.forEach((d, i) => { q.setFromEuler(e.set(Math.sin(t * 1.3 + d.ph) * 0.05 * s, d.yaw + Math.sin(t * 0.9 + d.ph) * 0.06 * s, Math.sin(t * 1.1 + d.ph * 2) * 0.05 * s)); m.compose(d.top, q, V3(1, 1, 1)); Cr.setMatrixAt(i, m); }); Cr.instanceMatrix.needsUpdate = true; };
  return g;
}
// house types: a Dutch colonial house (white walls, hipped red-tiled roof, veranda), a kampung house on stilts (bamboo, thatch)
function hipRoof(w, d, h) {
  const g = new THREE.BufferGeometry();
  const r = Math.min(w, d) / 2, v = [-w / 2, 0, -d / 2, w / 2, 0, -d / 2, w / 2, 0, d / 2, -w / 2, 0, d / 2, -w / 2 + r, h, 0, w / 2 - r, h, 0];
  const idx = [0, 4, 1, 1, 4, 5, 1, 5, 2, 2, 5, 3, 3, 5, 4, 3, 4, 0];
  if (w < d) { v[12] = 0; v[13] = h; v[14] = -d / 2 + r; v[15] = 0; v[16] = h; v[17] = d / 2 - r; idx.splice(0, 18, 0, 4, 1, 1, 4, 2, 2, 4, 5, 2, 5, 3, 3, 5, 0, 0, 5, 4); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g.toNonIndexed();
}
export function buildTown({ seed = 18, n = 300, lamps = 0 } = {}) {
  const rnd = mulberry32(seed), grp = new THREE.Group();
  const wallsD = [], roofsD = [], wallsK = [], roofsK = [], stilts = [], verandas = [];
  const houses = [];
  const placed = [];
  const ok = (x, z, r) => placed.every(p => Math.hypot(p[0] - x, p[1] - z) > p[2] + r);
  // the main road along the coast, and the square by the fort
  for (let i = 0; i < n * 8 && houses.length < n; i++) {
    const z = -650 + rnd() * 1300, d = rnd() < 0.5 ? -120 + (rnd() < 0.5 ? -1 : 1) * (12 + rnd() * 30) : -50 - rnd() * 520, x = shoreX(z) + d;
    if (Math.abs(z + 40) < 70 && d > -275 && d < -135) continue;     // the fort
    if (Math.abs(d + 120) < 11) continue;                             // the road
    const dutch = d > -260 ? rnd() < 0.45 : rnd() < 0.12;
    const w = dutch ? 10 + rnd() * 8 : 5 + rnd() * 3, dd = dutch ? 9 + rnd() * 7 : 5 + rnd() * 3;
    if (!ok(x, z, Math.max(w, dd) * 0.7) || Math.abs(d + 120) < Math.max(w, dd) * 0.75 + 5) continue;
    placed.push([x, z, Math.max(w, dd) * 0.7]);
    const ry = (rnd() - 0.5) * 0.2, y = coastH(x, z);
    houses.push({ x, z, y, w, d: dd, ry, dutch });
    const m = new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), V3(1, 1, 1));
    if (dutch) {
      const H = 4.2 + rnd() * 1.2;
      const wg = new THREE.BoxGeometry(w, H, dd); wg.translate(0, H / 2, 0); wg.applyMatrix4(m); wallsD.push(wg);
      const rg = hipRoof(w + 3, dd + 3, 3.2 + rnd()); rg.translate(0, H, 0); rg.applyMatrix4(m); roofsD.push(rg);
      for (let k = -2; k <= 2; k++) { const c = new THREE.CylinderGeometry(0.15, 0.15, H, 6); c.translate(w / 2 + 1.2, H / 2, k * dd / 5); c.applyMatrix4(m); verandas.push(c); }
    } else {
      const S = 1.6, H = 2.6;
      const wg = new THREE.BoxGeometry(w, H, dd); wg.translate(0, S + H / 2, 0); wg.applyMatrix4(m); wallsK.push(wg);
      const rg = hipRoof(w + 1.6, dd + 1.6, 2.8); rg.translate(0, S + H, 0); rg.applyMatrix4(m); roofsK.push(rg);
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const c = new THREE.CylinderGeometry(0.1, 0.1, S, 4); c.translate(sx * w * 0.42, S / 2, sz * dd * 0.42); c.applyMatrix4(m); stilts.push(c); }
    }
  }
  const mk = (geos, mat) => { if (!geos.length) return null; const me = new THREE.Mesh(mergeGeos(geos), mat); me.castShadow = me.receiveShadow = true; grp.add(me); return me; };
  const M = {
    wallD: lit([0.82, 0.8, 0.74], 0.85, 0, 'kkwallD'), roofD: lit([0.42, 0.17, 0.1], 0.85, 0, 'kkroofD'),
    wallK: lit([0.45, 0.36, 0.24], 0.95, 0, 'kkwallK'), roofK: lit([0.3, 0.25, 0.16], 1, 0, 'kkroofK'), pole: lit([0.35, 0.28, 0.2], 0.9, 0, 'kkpole2'), col: lit([0.85, 0.84, 0.8], 0.7, 0, 'kkcol'),
  };
  const parts = { wD: mk(wallsD, M.wallD), rD: mk(roofsD, M.roofD), wK: mk(wallsK, M.wallK), rK: mk(roofsK, M.roofK), st: mk(stilts, M.pole), ve: mk(verandas, M.col) };
  const roadPts = []; for (let z = -700; z <= 700; z += 20) roadPts.push(z);
  const rg = []; for (const z of roadPts) { const x = shoreX(z) - 120, g = new THREE.BoxGeometry(8, 0.06, 21); g.translate(x, coastH(x, z) + 0.03, z); rg.push(g); }
  mk(rg, lit([0.4, 0.34, 0.26], 1, 0, 'kkroad'));
  // the fort: low walls around a square, with bastions
  const fz = -40, fx = shoreX(fz) - 205, stone = lit([0.55, 0.52, 0.46], 0.95, 0, 'kkstone');
  const fort = new THREE.Group(); fort.position.set(fx, coastH(fx, fz), fz); grp.add(fort);
  for (const [x, z, w, d] of [[0, -45, 90, 4], [0, 45, 90, 4], [-45, 0, 4, 90], [45, 0, 4, 90]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 5, d), stone); m.position.set(x, 2.5, z); m.castShadow = m.receiveShadow = true; fort.add(m); }
  for (const [x, z] of [[-45, -45], [45, -45], [-45, 45], [45, 45]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(12, 6, 12), stone); m.position.set(x, 3, z); m.rotation.y = Math.PI / 4; m.castShadow = true; fort.add(m); }
  const bar = new THREE.Mesh(new THREE.BoxGeometry(40, 6, 14), M.wallD); bar.position.set(-10, 3, 0); bar.castShadow = true; fort.add(bar);
  const barR = new THREE.Mesh(hipRoof(43, 17, 4), M.roofD); barR.position.set(-10, 6, 0); fort.add(barR);
  // the lighthouse: a white tapering iron tower on the point
  const lz = 330, lx = shoreX(lz) - 10;
  const lh = new THREE.Group(); lh.position.set(lx, coastH(lx, lz), lz); grp.add(lh);
  const white = lit([0.88, 0.87, 0.84], 0.6, 0.1, 'kklh');
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 4.2, 40, 16), white); tw.position.y = 20; tw.castShadow = true; lh.add(tw);
  const gal = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.6, 16), lit([0.15, 0.15, 0.15], 0.6, 0.5, 'kkiron')); gal.position.y = 40.3; lh.add(gal);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 3.2, 12), new THREE.MeshStandardMaterial({ color: C(0.2, 0.2, 0.2), emissive: C(1, 0.8, 0.5), emissiveIntensity: lamps * 20 })); lamp.position.y = 42.2; lh.add(lamp);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.4, 12), lit([0.2, 0.2, 0.2], 0.6, 0.4, 'kkiron2')); cap.position.y = 45; lh.add(cap);
  // a timber pier
  const pier = new THREE.Group(), pz = 120, px = shoreX(pz); pier.position.set(px, 0, pz); grp.add(pier);
  const plank = new THREE.Mesh(new THREE.BoxGeometry(150, 0.4, 5), lit([0.36, 0.28, 0.2], 0.9, 0, 'kkpier')); plank.position.set(70, 2.2, 0); plank.castShadow = plank.receiveShadow = true; pier.add(plank);
  for (let x = 0; x < 150; x += 8) for (const s of [-2, 2]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 7, 5), M.pole); p.position.set(x, -1, s); pier.add(p); }
  // market stalls on the square
  const awn = [[0.6, 0.45, 0.25], [0.5, 0.22, 0.12], [0.7, 0.62, 0.45]].map((c, i) => lit(c, 0.95, 0, 'kkawn' + i, { side: THREE.DoubleSide }));
  const stalls = [];
  for (let i = 0; i < 26; i++) { const z = fz + 70 + (i % 13) * 7, x = shoreX(z) - 60 - Math.floor(i / 13) * 9, y = coastH(x, z); const s = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 4), awn[i % 3]); s.rotation.x = -Math.PI / 2 + 0.25; s.position.set(x, y + 2.4, z); s.castShadow = true; grp.add(s); stalls.push(s);
    for (const [a, b] of [[-2, -1.8], [2, -1.8], [-2, 1.8], [2, 1.8]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 4), M.pole); p.position.set(x + a, y + 1.2, z + b); grp.add(p); } }
  return { group: grp, houses, fort, lighthouse: lh, lamp, pier, parts, mats: M };
}
// a coast world: sky, coast terrain, ocean (near patch around the shore), town, palms, boats
export function coastWorld(ctx, mode, o = {}) {
  const W = baseWorld(ctx, mode, Object.assign({ center: V3(0, 0, 0), extent: o.extent || 700, near: o.near || [-80, 1500, -900, 900], chop: o.chop ?? 0.35 }, o));
  const terr = makeCoast(ctx); W.scene.add(terr); W.terrain = terr;
  if (o.town !== false) { W.town = buildTown({ lamps: o.lamps || 0 }); W.scene.add(W.town.group); }
  const rnd = mulberry32(o.seed || 4);
  const pl = [];
  for (let i = 0; i < (o.palms ?? 700); i++) { const z = -1100 + rnd() * 2200, d = -8 - rnd() * (rnd() < 0.5 ? 60 : 900), x = shoreX(z) + d; if (W.town && W.town.houses.some(h => Math.hypot(h.x - x, h.z - z) < Math.max(h.w, h.d) * 0.8)) continue; pl.push(V3(x, coastH(x, z) - 0.2, z)); }
  W.palms = palms(pl, { broken: o.broken || 0 }); W.scene.add(W.palms);
  W.boats = [];
  for (let i = 0; i < (o.boats ?? 14); i++) { const z = -400 + rnd() * 800, d = rnd() < 0.6 ? -4 - rnd() * 8 : 20 + rnd() * 200, x = shoreX(z) + d; const b = makePrahu(i + 1); b.position.set(x, d < 0 ? coastH(x, z) + 0.2 : -0.1, z); b.rotation.y = rnd() * 6.28; W.scene.add(b); W.boats.push(b); }
  return W;
}

// a camera helper used by every Krakatoa shot
import { placeCamera } from '../shots_plant.js';
import { easeInOutSine } from './util.js';
export function move(camera, ctx, t, D, p0, p1, a0, a1, o = {}) {
  const k = o.linear ? clamp(t / D, 0, 1) : easeInOutSine(t / D);
  placeCamera(camera, ctx, p0.clone().lerp(p1, k), a0.clone().lerp(a1, k), Object.assign({ focal: 28, t, shake: 0.2, shakeFreq: 0.3 }, o));
}
