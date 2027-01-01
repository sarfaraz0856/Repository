// TITANIC – interiors. TC1 the grand staircase under its glass dome; TC2 the first-class dining saloon;
// TC3 a third-class cabin deep in the hull; TC4 the Marconi radio room at night; TC5 the bridge, the wheel spinning;
// TC6 the inquiry: a hearing room in 1912.
import * as THREE from 'three';
import { patchMaterial, ATM } from './lib/atmos.js';
import { makeCivilian } from './lib/street.js';
import { loadRig, pose } from './lib/people.js';
import { easeInOutSine, smoothstep, mulberry32 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam } from './fuku1.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lit = (c, r = 0.8, m = 0, key = 'tc', extra = {}) => patchMaterial(new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(...c), roughness: r, metalness: m }, extra)), { key });
const O = V3(0, -3000, 0);   // interiors live far below the world origin

function room(w, d, h, { wall, floor, ceil }) {
  const scene = new THREE.Scene();
  ATM.uFogColor.value.setRGB(0, 0, 0); ATM.uFogDensity.value = 0; ATM.uFogHeight.value = 1e6; ATM.uFogBase.value = -9000;
  ATM.uGlowCol.value.setRGB(0, 0, 0); ATM.uMoonHalo.value.setRGB(0, 0, 0); ATM.uFireFog.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  const g = new THREE.Group(); g.position.copy(O); scene.add(g);
  const add = (geo, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const box = (sx, sy, sz, m, x, y, z, ry = 0) => add(new THREE.BoxGeometry(sx, sy, sz), m, x, y, z, ry);
  box(w, 0.2, d, floor, 0, -0.1, 0); box(w, 0.2, d, ceil, 0, h + 0.1, 0);
  box(0.2, h, d, wall, -w / 2, h / 2, 0); box(0.2, h, d, wall, w / 2, h / 2, 0); box(w, h, 0.2, wall, 0, h / 2, -d / 2); box(w, h, 0.2, wall, 0, h / 2, d / 2);
  return { scene, g, add, box };
}
function lamp(R, x, y, z, I = 30, col = [1, 0.8, 0.55], dist = 18) {
  const p = new THREE.PointLight(new THREE.Color(...col), I, dist, 1.8); p.position.set(x, y, z); R.g.add(p);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(...col).multiplyScalar(8) })); b.position.set(x, y, z); R.g.add(b); return p;
}
async function people(R, list) {
  const rig = await loadRig(); const out = [];
  for (const [seed, kind, x, z, ry, outfit] of list) {
    const c = makeCivilian(rig, { seed, kind, bag: 'none', outfit }); c.root.position.set(O.x + x, O.y, O.z + z); c.root.rotation.y = ry;
    if (c.ao) { c.ao.position.set(O.x + x, O.y + 0.02, O.z + z); R.scene.add(c.ao); } R.scene.add(c.root); out.push(c);
  }
  return out;
}
const EDW = [[[0.08, 0.08, 0.1], [0.07, 0.07, 0.08]], [[0.15, 0.12, 0.1], [0.1, 0.09, 0.08]], [[0.45, 0.4, 0.5], [0.4, 0.36, 0.45]], [[0.6, 0.55, 0.48], [0.5, 0.45, 0.4]], [[0.3, 0.1, 0.1], [0.25, 0.08, 0.08]]];
const outfit = (i) => ({ top: EDW[i % EDW.length][0], leg: EDW[i % EDW.length][1] });
const WARM = { uExposure: 1.15, uLookPow: 1.2, uLookSat: 0.85, uBloom: 0.18, uHalation: 0.2, uVignette: 0.65, uGrain: 0.06, uShadowTint: [0.96, 0.98, 1.04], uHighTint: [1.08, 1.0, 0.88] };

// ---------------- TC1: the grand staircase (16 s) ----------------
export async function TC1(ctx) {
  const oak = lit([0.36, 0.22, 0.12], 0.55, 0, 'tcoak'), cream = lit([0.86, 0.82, 0.72], 0.8, 0, 'tccream'), tile = lit([0.78, 0.76, 0.7], 0.3, 0, 'tctile');
  const R = room(22, 26, 14, { wall: oak, floor: tile, ceil: cream });
  // one wide flight rising to a landing at the back wall; a gallery runs around the room above
  for (let i = 0; i < 16; i++) R.box(8 - i * 0.05, 0.2, 0.45, oak, 0, 0.1 + i * 0.2, 4 - i * 0.45);
  R.box(10, 3.2, 3.4, oak, 0, 1.6, -5.3 - 0.2);
  const iron = lit([0.25, 0.22, 0.18], 0.4, 0.6, 'tciron');
  for (const s of [-1, 1]) {
    const rail = R.box(0.22, 0.12, 7.6, oak, s * 4.1, 2.45, 0.6); rail.rotation.x = Math.atan2(3.2, 7.2);
    const bal = R.box(0.08, 0.9, 7.4, iron, s * 4.1, 1.95, 0.6); bal.rotation.x = Math.atan2(3.2, 7.2);
    R.box(0.55, 1.5, 0.55, oak, s * 4.1, 0.75, 4.3); lamp(R, s * 4.1, 1.75, 4.3, 6, [1, 0.85, 0.6], 8);
    // gallery at 6.5 m along the side walls, with a balustrade
    R.box(4, 0.4, 24, oak, s * 9, 6.3, 0); R.box(0.12, 1.0, 24, iron, s * 7.0, 7.0, 0); R.box(0.2, 0.12, 24, oak, s * 7.0, 7.55, 0);
    for (let z = -11; z <= 11; z += 4) R.box(0.6, 6.3, 0.6, oak, s * 7.3, 3.15, z);
  }
  // panelling: pilasters on every wall
  for (let x = -10; x <= 10; x += 2.5) R.box(0.35, 14, 0.15, lit([0.3, 0.18, 0.1], 0.5, 0, 'tcpil'), x, 7, -12.88);
  for (let z = -12; z <= 12; z += 2.5) for (const s of [-1, 1]) R.box(0.15, 14, 0.35, lit([0.3, 0.18, 0.1], 0.5, 0, 'tcpil'), s * 10.88, 7, z);
  // the carved panel and clock at the landing
  R.box(4, 3, 0.25, oak, 0, 5.6, -12.75); const clk = new THREE.Mesh(new THREE.CircleGeometry(0.55, 24), lit([0.9, 0.86, 0.75], 0.4, 0, 'tcclock')); clk.position.set(0, 6.2, -12.66); R.g.add(clk);
  // the glass dome: a glowing grid of panes in the ceiling, and a chandelier
  const dome = new THREE.Mesh(new THREE.SphereGeometry(7, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.5, 1.25), side: THREE.BackSide, wireframe: false }));
  dome.scale.set(1, 0.35, 1.2); dome.position.set(0, 13.8, -2); R.g.add(dome);
  const ribs = new THREE.Mesh(new THREE.SphereGeometry(7.02, 24, 6, 0, Math.PI * 2, 0, Math.PI / 2.6), new THREE.MeshBasicMaterial({ color: 0x2a2015, wireframe: true })); ribs.scale.copy(dome.scale); ribs.position.copy(dome.position); R.g.add(ribs);
  lamp(R, 0, 11, -2, 120, [1, 0.88, 0.7], 30);
  for (const [x, z] of [[-9, 8], [9, 8], [-9, -8], [9, -8]]) lamp(R, x, 9, z, 40);
  R.g.add(new THREE.HemisphereLight(new THREE.Color(0.5, 0.45, 0.38), new THREE.Color(0.15, 0.12, 0.08), 0.5));
  const P = await people(R, [[31, 'woman', -1.8, 5.2, Math.PI, outfit(2)], [32, 'man', -1.2, 5.3, Math.PI, outfit(0)], [33, 'woman', 5.5, 2.5, -2.5, outfit(3)], [34, 'man', 6.0, 3.2, -2.2, outfit(1)], [35, 'man', -6, 8, 0.6, outfit(0)]]);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 300);
  return { scene: R.scene, camera, look: WARM,
    update(t) {
      P.forEach((c, i) => pose(c, 'Idle', t, { offset: i * 1.7 }));
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, O.clone().add(V3(-2.5 + 3 * k, 1.7 + 4 * k, 11.5 - 1.5 * k)), O.clone().add(V3(0, 3.5 + 3.5 * k, -12)), { focal: 22, shake: 0.06, shakeFreq: 0.3, t, seed: 9301 });
      return dcam(ctx, camera) || { dof: { focus: 9, focal: 22, fstop: 2.8 } };
    } };
}
// ---------------- TC2: the first-class dining saloon (16 s) ----------------
export async function TC2(ctx) {
  const cream = lit([0.9, 0.87, 0.78], 0.75, 0, 'tc2cream'), carpet = lit([0.45, 0.12, 0.1], 0.95, 0, 'tc2carpet'), cloth = lit([0.95, 0.94, 0.9], 0.8, 0, 'tc2cloth'), wood = lit([0.4, 0.25, 0.14], 0.5, 0, 'tc2wood');
  const R = room(34, 60, 4.4, { wall: cream, floor: carpet, ceil: cream });
  const rnd = mulberry32(5);
  for (let x = -12; x <= 12; x += 6) for (let z = -26; z <= 26; z += 5) {
    R.add(new THREE.CylinderGeometry(1.1, 1.1, 0.08, 20), cloth, x, 0.78, z); R.add(new THREE.CylinderGeometry(0.12, 0.3, 0.75, 8), wood, x, 0.38, z);
    for (let a = 0; a < 4; a++) { const ang = a * Math.PI / 2 + 0.4; const c = R.box(0.5, 1.0, 0.5, wood, x + Math.cos(ang) * 1.5, 0.5, z + Math.sin(ang) * 1.5, -ang); }
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.4, 1.0) })); glass.position.set(O.x + x + 0.3, O.y + 0.9, O.z + z); R.scene.add(glass);
  }
  // leaded windows glowing along both walls, columns, ceiling lamps
  const win = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.15, 0.85) });
  for (let z = -27; z <= 27; z += 4.5) for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.2), win); w.position.set(s * 16.88, 2.3, z); w.rotation.y = -s * Math.PI / 2; R.g.add(w); }
  for (let z = -24; z <= 24; z += 8) for (const x of [-9, 9]) R.box(0.6, 4.4, 0.6, cream, x, 2.2, z);
  for (let z = -24; z <= 24; z += 8) for (const x of [-12, 0, 12]) lamp(R, x, 4.0, z, 14, [1, 0.84, 0.6], 12);
  R.g.add(new THREE.HemisphereLight(new THREE.Color(0.55, 0.5, 0.42), new THREE.Color(0.2, 0.1, 0.08), 0.45));
  const P = await people(R, [[41, 'man', -10.6, -1.2, 0.5, outfit(0)], [42, 'woman', -12.8, 1.4, 2.6, outfit(2)], [43, 'man', -4.6, 3.6, -0.3, outfit(1)], [44, 'woman', -7.2, 6.4, 2.2, outfit(3)], [45, 'man', 1.4, -3.8, 1.2, outfit(0)], [46, 'woman', -1.2, -6.2, -2.0, outfit(4)]]);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 300);
  return { scene: R.scene, camera, look: WARM,
    update(t) {
      P.forEach((c, i) => pose(c, 'Idle', t, { offset: i * 1.3 }));
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, O.clone().add(V3(-15, 2.4, 22 - 12 * k)), O.clone().add(V3(-3, 1.2, -6 - 6 * k)), { focal: 24, shake: 0.05, shakeFreq: 0.3, t, seed: 9302 });
      return dcam(ctx, camera) || { dof: { focus: 12, focal: 24, fstop: 2.8 } };
    } };
}
// ---------------- TC3: a third-class cabin deep in the hull (14 s) ----------------
export async function TC3(ctx) {
  const paint = lit([0.82, 0.8, 0.74], 0.7, 0, 'tc3white'), floor = lit([0.3, 0.27, 0.22], 0.9, 0, 'tc3floor'), steel = lit([0.45, 0.45, 0.43], 0.5, 0.5, 'tc3steel'), blanket = lit([0.35, 0.28, 0.2], 0.95, 0, 'tc3blanket'), red = lit([0.45, 0.12, 0.1], 0.95, 0, 'tc3red');
  const R = room(3.4, 3.2, 2.5, { wall: paint, floor, ceil: paint });
  for (const s of [-1, 1]) for (const y of [0.45, 1.55]) { R.box(0.9, 0.08, 1.95, steel, s * 1.2, y, -0.4); R.box(0.85, 0.18, 1.9, y > 1 ? red : blanket, s * 1.2, y + 0.13, -0.4); }
  for (const s of [-1, 1]) R.box(0.05, 2.2, 0.05, steel, s * 0.72, 1.1, 0.55);
  const port = new THREE.Mesh(new THREE.CircleGeometry(0.17, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.02, 0.03, 0.06) })); port.position.set(0, 1.7, -1.58); R.g.add(port);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.03, 8, 24), steel); ring.position.copy(port.position); R.g.add(ring);
  // suitcases and a bundle
  R.box(0.6, 0.3, 0.4, lit([0.3, 0.2, 0.12], 0.8, 0, 'tc3case'), 0.2, 0.15, 1.0); R.box(0.45, 0.35, 0.35, blanket, -0.3, 0.18, 1.2);
  const bulb = lamp(R, 0, 2.35, 0.2, 3.5, [1, 0.78, 0.5], 6);
  R.g.add(new THREE.HemisphereLight(new THREE.Color(0.25, 0.22, 0.18), new THREE.Color(0.05, 0.05, 0.05), 0.25));
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.03, 50);
  return { scene: R.scene, camera, look: Object.assign({}, WARM, { uExposure: 1.2 }),
    update(t) {
      bulb.intensity = 3.5 * (1 + 0.04 * Math.sin(t * 7));
      const k = easeInOutSine(t / 14);
      placeCamera(camera, ctx, O.clone().add(V3(0.3 - 0.5 * k, 1.5, 1.5 - 0.2 * k)), O.clone().add(V3(-0.2, 1.1, -1.4)), { focal: 18, shake: 0.08, shakeFreq: 0.3, t, seed: 9303 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TC4: the Marconi radio room at night (16 s) ----------------
export async function TC4(ctx) {
  const wall = lit([0.62, 0.58, 0.5], 0.8, 0, 'tc4wall'), floor = lit([0.25, 0.2, 0.15], 0.9, 0, 'tc4floor'), wood = lit([0.32, 0.2, 0.11], 0.5, 0, 'tc4wood'), black = lit([0.05, 0.05, 0.05], 0.4, 0.3, 'tc4black'), brass = lit([0.7, 0.55, 0.25], 0.3, 0.9, 'tc4brass');
  const R = room(4.2, 3.6, 2.6, { wall, floor, ceil: wall });
  R.box(3.0, 0.08, 0.9, wood, 0, 0.82, -1.25); R.box(3.0, 0.8, 0.1, wood, 0, 0.4, -1.65);
  // the apparatus: cabinets, tuners, dials, the key, coils on the wall
  for (const [x, w, h] of [[-1.0, 0.6, 0.55], [-0.2, 0.7, 0.45], [0.7, 0.6, 0.6]]) { R.box(w, h, 0.5, black, x, 0.86 + h / 2, -1.4); for (let k = 0; k < 3; k++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16), brass); d.rotation.x = Math.PI / 2; d.position.set(x - 0.15 + k * 0.15, 0.86 + h * 0.6, -1.14); R.g.add(d); } }
  R.box(0.18, 0.05, 0.1, brass, 0.2, 0.89, -1.0);
  for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 8, 20), brass); c.position.set(-1.6 + k * 0.4, 1.95, -1.75); R.g.add(c); }
  // paper slips on a spike
  const paper = lit([0.92, 0.9, 0.82], 0.9, 0, 'tc4paper'); for (let k = 0; k < 8; k++) { const p = R.box(0.14, 0.004, 0.2, paper, 1.2 + (k % 2) * 0.01, 0.87 + k * 0.006, -1.0); p.rotation.y = k * 0.3; }
  const desk = lamp(R, 0.3, 1.7, -1.1, 6, [1, 0.8, 0.5], 5);
  const spark = new THREE.PointLight(new THREE.Color(0.6, 0.7, 1.0), 0, 4, 2); spark.position.set(O.x + 0.7, O.y + 1.3, O.z - 1.2); R.scene.add(spark);
  R.g.add(new THREE.HemisphereLight(new THREE.Color(0.3, 0.28, 0.25), new THREE.Color(0.05, 0.05, 0.05), 0.2));
  const P = await people(R, [[51, 'man', 0.2, -0.45, Math.PI, { top: [0.06, 0.06, 0.1], leg: [0.05, 0.05, 0.08] }]]);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.03, 50);
  const rnd = mulberry32(7);
  const taps = Array.from({ length: 80 }, (_, i) => [i * 0.2 + rnd() * 0.1, 0.05 + rnd() * 0.12]);
  return { scene: R.scene, camera, look: Object.assign({}, WARM, { uExposure: 1.25 }),
    update(t) {
      P.forEach(c => pose(c, 'Idle', t, { offset: 0.5 }));
      spark.intensity = taps.some(([a, d]) => t > a && t < a + d) ? 5 : 0;
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, O.clone().add(V3(1.6 - 0.8 * k, 1.6, 1.4 - 0.4 * k)), O.clone().add(V3(0.1, 1.15, -1.4)), { focal: 22, shake: 0.06, shakeFreq: 0.3, t, seed: 9304 });
      return dcam(ctx, camera) || { dof: { focus: 2.2, focal: 22, fstop: 2.0 } };
    } };
}
// ---------------- TC5: the bridge, the wheel spinning (12 s) ----------------
export async function TC5(ctx) {
  const wood = lit([0.4, 0.26, 0.14], 0.5, 0, 'tc5wood'), white = lit([0.8, 0.78, 0.72], 0.7, 0, 'tc5white'), brass = lit([0.75, 0.6, 0.3], 0.3, 0.9, 'tc5brass'), deck = lit([0.35, 0.28, 0.2], 0.9, 0, 'tc5deck');
  const R = room(12, 6, 3, { wall: white, floor: deck, ceil: white });
  // the forward windows look out on a black sea and stars
  const night = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.0006, 0.0009, 0.002) });
  for (let x = -5; x <= 5; x += 1.25) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.1), night); w.position.set(x, 1.9, -2.88); R.g.add(w); }
  // the wheel on its pedestal, telegraphs either side
  const wheel = new THREE.Group(); wheel.position.set(0, 1.25, -1.0); R.g.add(wheel);
  wheel.add(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 8, 32), wood)); for (let k = 0; k < 8; k++) { const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.3, 6), wood); sp.rotation.z = k * Math.PI / 8; wheel.add(sp); }
  wheel.add(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 16).rotateX(Math.PI / 2), brass));
  R.box(0.4, 1.2, 0.4, brass, 0, 0.6, -0.8);
  for (const s of [-1, 1]) { R.box(0.25, 1.1, 0.25, brass, s * 1.6, 0.55, -1.2); const head = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 24).rotateX(Math.PI / 2), brass); head.position.set(s * 1.6, 1.25, -1.2); R.g.add(head); }
  lamp(R, 0, 2.6, 0.5, 2.5, [1, 0.8, 0.55], 8);
  R.g.add(new THREE.HemisphereLight(new THREE.Color(0.2, 0.22, 0.3), new THREE.Color(0.04, 0.04, 0.04), 0.3));
  const P = await people(R, [[61, 'man', 0.0, -0.2, Math.PI, { top: [0.05, 0.05, 0.1], leg: [0.05, 0.05, 0.08] }], [62, 'man', -2.6, 0.4, Math.PI * 0.9, { top: [0.05, 0.05, 0.1], leg: [0.05, 0.05, 0.08] }]]);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.03, 80);
  return { scene: R.scene, camera, look: Object.assign({}, WARM, { uExposure: 1.4 }),
    update(t) {
      P.forEach((c, i) => pose(c, 'Idle', t, { offset: i }));
      wheel.rotation.z = -6 * smoothstep(2, 7, t);
      const k = easeInOutSine(t / 12);
      placeCamera(camera, ctx, O.clone().add(V3(1.8 - 1.2 * k, 1.65, 2.2 - 0.6 * k)), O.clone().add(V3(0, 1.3, -2.5)), { focal: 22, shake: 0.1, shakeFreq: 0.4, t, seed: 9305, jolt: smoothstep(9.5, 9.7, t) * 0.3, joltFreq: 5 });
      return dcam(ctx, camera) || { dof: { focus: 2.6, focal: 22, fstop: 2.2 } };
    } };
}
// ---------------- TC6: the inquiry, a hearing room (14 s) ----------------
export async function TC6(ctx) {
  const wall = lit([0.55, 0.45, 0.32], 0.7, 0, 'tc6wall'), floor = lit([0.3, 0.22, 0.14], 0.8, 0, 'tc6floor'), wood = lit([0.36, 0.22, 0.12], 0.5, 0, 'tc6wood'), cloth = lit([0.15, 0.25, 0.15], 0.9, 0, 'tc6cloth');
  const R = room(18, 22, 6, { wall, floor, ceil: lit([0.8, 0.77, 0.7], 0.8, 0, 'tc6ceil') });
  R.box(8, 0.9, 2, cloth, 0, 0.45, -8); R.box(2.4, 0.8, 1.2, wood, 0, 0.4, -4);
  for (let row = 0; row < 5; row++) R.box(12, 0.5, 0.5, wood, 0, 0.45, 1 + row * 1.8);
  const win = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.55, 1.45) });
  for (const z of [-8, -2, 4]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(2, 3.5), win); w.position.set(8.88, 3, z); w.rotation.y = -Math.PI / 2; R.g.add(w); const l = new THREE.PointLight(new THREE.Color(0.9, 0.9, 1.0), 60, 20, 1.6); l.position.set(7.5, 3, z); R.g.add(l); }
  R.g.add(new THREE.HemisphereLight(new THREE.Color(0.55, 0.53, 0.5), new THREE.Color(0.15, 0.12, 0.1), 0.6));
  const list = [[71, 'man', -2.5, -8.6, 0, outfit(0)], [72, 'man', 0, -8.6, 0, outfit(1)], [73, 'man', 2.5, -8.6, 0, outfit(0)], [74, 'man', 0, -3.2, Math.PI, outfit(1)]];
  for (let k = 0; k < 10; k++) list.push([80 + k, k % 3 ? 'man' : 'woman', -5 + (k % 5) * 2.5, 1.6 + Math.floor(k / 5) * 1.8, Math.PI, outfit(k)]);
  const P = await people(R, list);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 100);
  return { scene: R.scene, camera, look: Object.assign({}, WARM, { uLookSat: 0.6, uExposure: 1.05 }),
    update(t) {
      P.forEach((c, i) => pose(c, 'Idle', t, { offset: i * 0.9 }));
      const k = easeInOutSine(t / 14);
      placeCamera(camera, ctx, O.clone().add(V3(-6 + 2 * k, 2.6, 9 - 2 * k)), O.clone().add(V3(0, 1.4, -6)), { focal: 24, shake: 0.05, shakeFreq: 0.3, t, seed: 9306 });
      return dcam(ctx, camera) || { dof: { focus: 11, focal: 24, fstop: 4 } };
    } };
}
