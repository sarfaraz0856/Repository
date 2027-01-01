// TITANIC – daylight. TB1 Belfast: the hull under the Arrol gantry; TB2 the ship at sea in April sunshine, from the air;
// TB3 Southampton, 10 April 1912: crowds on the quay as the tugs pull her out; TB4 the boat deck and its few lifeboats.
import * as THREE from 'three';
import { patchMaterial, ATM } from './lib/atmos.js';
import { makeDaySky, sunDir, dayLights } from './lib/daysky.js';
import { makeOcean } from './lib/fuku.js';
import { makeTitanic, TI } from './lib/titanic.js';
import { easeInOutSine, smoothstep, mulberry32 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam, MARCH_SKY } from './fuku1.js';
import { SEA_X } from './tita.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lit = (c, r = 0.85, m = 0, key = 'tb') => patchMaterial(new THREE.MeshStandardMaterial({ color: new THREE.Color(...c), roughness: r, metalness: m }), { key });
const LOOK = { uExposure: 1.0, uLookPow: 1.2, uLookSat: 0.85, uBloom: 0.05, uHalation: 0.06, uVignette: 0.5, uGrain: 0.05, uHighTint: [1.04, 1.0, 0.94] };

export function daySea(ctx, { sun = sunDir(150, 40), sky = MARCH_SKY, fog = 0.00012, fogColor = [0.55, 0.6, 0.68], sea = true, ship = true } = {}) {
  const scene = new THREE.Scene();
  const s = makeDaySky({ noiseTex: ctx.noiseTex });
  for (const [k, v] of Object.entries(sky)) { const u = s.uniforms[k]; if (u.value?.setRGB && Array.isArray(v)) u.value.setRGB(...v); else u.value = v; }
  s.uniforms.uSunDir.value.copy(sun); scene.add(s);
  ATM.uFogColor.value.setRGB(...fogColor); ATM.uFogDensity.value = fog; ATM.uFogHeight.value = 300; ATM.uFogBase.value = 0;
  ATM.uGlowDir.value.copy(sun); ATM.uGlowCol.value.setRGB(0.25, 0.22, 0.18); ATM.uGlowPow.value = 5; ATM.uFireFog.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  dayLights(scene, { dir: sun, sunColor: new THREE.Color(1, 0.95, 0.85), sunI: 3.0, skyColor: new THREE.Color(0.5, 0.56, 0.66), groundColor: new THREE.Color(0.2, 0.2, 0.22), hemiI: 1.1, center: V3(SEA_X, 0, 0), extent: 200, near: 100, far: 7000 });
  let ocean = null;
  if (sea) { ocean = makeOcean(ctx, { near: [SEA_X - 700, SEA_X + 700, -900, 900], nearSeg: [560, 720] }); ocean.uniforms.uSunDir.value.copy(sun); ocean.uniforms.uChop.value = 0.5; scene.add(ocean); }
  const T = ship ? makeTitanic({ lights: 0 }) : null; if (T) scene.add(T.group);
  return { scene, ocean, ship: T, sun };
}
function sailing(T, z) { T.group.position.set(SEA_X, 0, z); T.group.rotation.set(0, Math.PI / 2, 0); }

// ---------------- TB1: Belfast, the hull under the gantry (16 s) ----------------
export async function TB1(ctx) {
  const W = daySea(ctx, { sun: sunDir(200, 30), sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.8, uZenith: [0.25, 0.28, 0.34], uHorizon: [0.58, 0.6, 0.62] }), fog: 0.0009, fogColor: [0.6, 0.62, 0.64], sea: false });
  const { scene, ship } = W;
  // only the bare hull: no superstructure, funnels, masts or boats yet
  ship.group.children.forEach(c => { if (c.material !== ship.hullM && c.material !== ship.deckM) c.visible = false; });
  ship.group.children.forEach(c => { if (c.material === ship.deckM && c.position.y > TI.DECK + 1) c.visible = false; });
  ship.hullM.emissiveIntensity = 0;
  ship.group.position.set(SEA_X, 2.5, 0); ship.group.rotation.set(0, Math.PI / 2, 0.012);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1500, 1500), lit([0.32, 0.31, 0.29], 1, 0, 'tbground')); ground.rotation.x = -Math.PI / 2; ground.position.set(SEA_X, -8.5, 0); ground.receiveShadow = true; scene.add(ground);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(1500, 700), lit([0.16, 0.2, 0.22], 0.2, 0, 'tbwater')); water.rotation.x = -Math.PI / 2; water.position.set(SEA_X, -8.3, -520); scene.add(water);
  // keel blocks and shores
  const wood = lit([0.35, 0.25, 0.16], 0.9, 0, 'tbwood');
  for (let x = -125; x <= 125; x += 6) { const b = new THREE.Mesh(new THREE.BoxGeometry(2, 3.5, 1.5), wood); b.position.set(SEA_X, -7, -x); scene.add(b); for (const s of [-1, 1]) { const sh = new THREE.Mesh(new THREE.BoxGeometry(0.4, 14, 0.4), wood); sh.position.set(SEA_X + s * 17, -2, -x); sh.rotation.z = s * 0.5; scene.add(sh); } }
  // the Arrol gantry: lattice towers on both sides, joined by girders at the top
  const steel = lit([0.22, 0.22, 0.23], 0.7, 0.5, 'tbsteel');
  const beam = (a, b, r = 0.35) => { const d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.BoxGeometry(r, d.length(), r), steel); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); m.castShadow = true; scene.add(m); };
  const H = 69, xs = [-30, 30];
  for (let z = -128; z <= 128; z += 16) for (const x of xs) {
    const b = V3(SEA_X + x, -8.5, z); beam(b, b.clone().add(V3(0, H, 0)), 0.9);
    for (let y = 0; y < H; y += 11.5) { beam(V3(SEA_X + x, y - 8.5, z), V3(SEA_X + x, y + 3, z + 16 < 129 ? z + 16 : z), 0.25); }
    beam(V3(SEA_X + x, H - 8.5, z), V3(SEA_X - x, H - 8.5, z), 0.8);
  }
  for (const x of xs) for (const y of [20, 40, H - 8.5]) beam(V3(SEA_X + x, y, -128), V3(SEA_X + x, y, 128), 0.6);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, ship, look: Object.assign({}, LOOK, { uLookSat: 0.6 }),
    update(t) {
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(SEA_X + 190, 6 + 40 * k, 210 - 40 * k), V3(SEA_X, 12 + 10 * k, 20), { focal: 26, shake: 0.06, shakeFreq: 0.2, t, seed: 9201 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TB2: at sea in sunshine, from the air (16 s) ----------------
export async function TB2(ctx) {
  const { scene, ship } = daySea(ctx);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, ship, look: LOOK,
    update(t) {
      const z = 120 - 11 * t; sailing(ship, z);
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(SEA_X - 260 + 60 * k, 120 - 30 * k, z - 260 + 60 * k), V3(SEA_X, 10, z), { focal: 30, shake: 0.06, shakeFreq: 0.2, t, seed: 9202 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TB3: Southampton, the crowds on the quay (16 s) ----------------
export async function TB3(ctx) {
  const W = daySea(ctx, { sun: sunDir(170, 42), fog: 0.0004 });
  const { scene, ship } = W; const rnd = mulberry32(410);
  // the quay along the starboard side (world -x), with sheds and a crowd
  const quayX = SEA_X - 30;
  const quay = new THREE.Mesh(new THREE.BoxGeometry(80, 6, 700), lit([0.45, 0.43, 0.4], 0.95, 0, 'tbquay')); quay.position.set(quayX - 40, 2, 0); quay.receiveShadow = true; scene.add(quay);
  const shedM = lit([0.5, 0.36, 0.28], 0.9, 0, 'tbshed'), roofM = lit([0.3, 0.32, 0.34], 0.8, 0.2, 'tbroof');
  for (let z = -300; z < 300; z += 70) { const s = new THREE.Mesh(new THREE.BoxGeometry(30, 12, 60), shedM); s.position.set(quayX - 55, 11, z); s.castShadow = s.receiveShadow = true; scene.add(s); const r = new THREE.Mesh(new THREE.BoxGeometry(32, 1, 62), roofM); r.position.set(quayX - 55, 17.5, z); scene.add(r); }
  const N = 2600, person = new THREE.CylinderGeometry(0.2, 0.26, 1.45, 6); person.translate(0, 0.72, 0); const headG = new THREE.SphereGeometry(0.15, 8, 6); headG.translate(0, 1.62, 0); const hatG = new THREE.CylinderGeometry(0.2, 0.2, 0.12, 8); hatG.translate(0, 1.76, 0);
  const crowd = new THREE.InstancedMesh(person, lit([1, 1, 1], 0.9, 0, 'tbcrowd'), N); const M = new THREE.Matrix4(), col = new THREE.Color();
  const cols = [[0.08, 0.08, 0.1], [0.15, 0.12, 0.1], [0.3, 0.28, 0.25], [0.55, 0.5, 0.42], [0.2, 0.22, 0.3], [0.7, 0.68, 0.62]];
  for (let i = 0; i < N; i++) { M.makeTranslation(quayX - 2 - rnd() * 22, 5, -200 + rnd() * 400); crowd.setMatrixAt(i, M); col.setRGB(...cols[Math.floor(rnd() * cols.length)]); crowd.setColorAt(i, col); }
  crowd.castShadow = true; scene.add(crowd);
  const heads = new THREE.InstancedMesh(headG, lit([0.62, 0.48, 0.38], 0.8, 0, 'tbhead'), N), hats = new THREE.InstancedMesh(hatG, lit([0.06, 0.06, 0.06], 0.8, 0, 'tbhat'), N);
  for (let i = 0; i < N; i++) { crowd.getMatrixAt(i, M); heads.setMatrixAt(i, M); hats.setMatrixAt(i, M); } scene.add(heads, hats);
  // two tugs ahead of the bow with tow lines
  const tugM = lit([0.08, 0.08, 0.08], 0.6, 0, 'tbtug'), tugF = lit([0.65, 0.35, 0.12], 0.6, 0, 'tbtugf');
  const tugs = [0, 1].map(i => { const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 26), tugM); h.position.y = 1; g.add(h); const f = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 6, 12), tugF); f.position.set(0, 5, 2); g.add(f); scene.add(g); return g; });
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, ship, look: LOOK,
    update(t) {
      const z = 40 - 2.2 * t, off = 4 * smoothstep(2, 16, t); ship.group.position.set(SEA_X + off, 0, z); ship.group.rotation.set(0, Math.PI / 2, 0);
      tugs.forEach((g, i) => g.position.set(SEA_X + 10 + i * 30 + off * 2, 0, z - 190 - i * 20));
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(quayX - 42, 26, 170 - 30 * k), V3(SEA_X - 4, 16, -10 - 30 * k), { focal: 26, shake: 0.1, shakeFreq: 0.3, t, seed: 9203 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TB4: along the boat deck, past the lifeboats (16 s) ----------------
export async function TB4(ctx) {
  const { scene, ship } = daySea(ctx, { sun: sunDir(200, 35) });
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.2, 20000);
  return { scene, camera, ship, look: LOOK,
    update(t) {
      sailing(ship, 0); ship.group.updateMatrixWorld(true);
      const k = easeInOutSine(t / 16);
      // walk aft along the starboard boat deck (local z = -10), from the bridge towards the first funnel and beyond
      const eye = V3(80 - 70 * k, TI.BOAT + 1.7, -7.2).applyMatrix4(ship.group.matrixWorld);
      const tgt = V3(40 - 70 * k, TI.BOAT + 2.5, -14).applyMatrix4(ship.group.matrixWorld);
      placeCamera(camera, ctx, eye, tgt, { focal: 22, shake: 0.12, shakeFreq: 0.4, t, seed: 9204 });
      return dcam(ctx, camera) || {};
    } };
}
