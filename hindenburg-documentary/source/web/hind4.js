// HINDENBURG – on board and on the way.
// HE1 the lounge: the aluminium piano, the slanted windows, the ocean far below · HE2 the promenade: passengers at the windows
// HE3 the dining room: a glass of wine that does not tremble · HE4 the smoking room behind its airlock door
// HF1 1 August 1936: over the Olympic stadium in Berlin · HF2 leaflets fall over a German town
// HG1 over the Atlantic: the shadow on the sea, a liner far below · HG2 New York: past the Empire State Building
// HH1 Frankfurt, 3 May 1937: boarding at the mast at dusk · HH2 rising into the night over the lights of Frankfurt
// HH3 the control car: the officers at the wheels, the sea ahead · HI1 headwinds over a grey Atlantic
import * as THREE from 'three';
import { ATM, patchMaterial } from './lib/atmos.js';
import { sunDir } from './lib/daysky.js';
import { makeOcean } from './lib/fuku.js';
import { makeTitanic } from './lib/titanic.js';
import { makeCivilian } from './lib/street.js';
import { loadRig, pose } from './lib/people.js';
import { mergeGeos } from './lib/city.js';
import { makeAirship, makeCrowd, lit } from './lib/hindenburg.js';
import { easeInOutSine, smoothstep, clamp, mulberry32, lerp, fbm1 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam, MARCH_SKY } from './fuku1.js';
import { V3, LOOK, sky, ground } from './hind1.js';
import { cloudDeck } from './hind3.js';
import { DUSK_SKY, LK_LOOK } from './hind2.js';

const WARM = { uExposure: 1.1, uLookPow: 1.2, uLookSat: 0.75, uBloom: 0.2, uHalation: 0.22, uVignette: 0.65, uGrain: 0.06, uShadowTint: [0.96, 0.98, 1.04], uHighTint: [1.08, 1.0, 0.88] };
const EDW = [[[0.08, 0.08, 0.1], [0.07, 0.07, 0.08]], [[0.15, 0.12, 0.1], [0.1, 0.09, 0.08]], [[0.45, 0.4, 0.5], [0.4, 0.36, 0.45]], [[0.6, 0.55, 0.48], [0.5, 0.45, 0.4]], [[0.3, 0.1, 0.1], [0.25, 0.08, 0.08]], [[0.7, 0.68, 0.62], [0.2, 0.2, 0.22]]];
const outfit = (i) => ({ top: EDW[i % EDW.length][0], leg: EDW[i % EDW.length][1] });

// a room aboard: x along the ship, the window wall on +z slanting outward-down, the sea 200 m below
async function cabinRoom(ctx, { w = 16, d = 6, h = 2.6, wall = [0.82, 0.78, 0.68], floor = [0.35, 0.22, 0.14], ceil = [0.85, 0.82, 0.74], sea = true, sun = sunDir(200, 30), windows = true } = {}) {
  const scene = new THREE.Scene();
  sky(ctx, scene, { sun, fog: 0.00008, extent: 30, sunI: 2.4, hemiI: 0.6 });
  if (sea) { const o = makeOcean(ctx, { near: [-700, 700, -900, 900], nearSeg: [200, 260] }); o.uniforms.uSunDir.value.copy(sun); o.uniforms.uChop.value = 0.6; o.position.y = -220; scene.add(o); }
  const g = new THREE.Group(); scene.add(g);
  const W = lit(wall, 0.8, 0, 'hewall'), F = lit(floor, 0.7, 0, 'hefloor'), C = lit(ceil, 0.8, 0, 'heceil'), frame = lit([0.55, 0.55, 0.56], 0.4, 0.7, 'heframe');
  const box = (sx, sy, sz, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  box(w, 0.1, d + 1.6, F, 0, -0.05, 0.8); box(w, 0.1, d, C, 0, h + 0.05, 0); box(w, h, 0.1, W, 0, h / 2, -d / 2);
  for (const s of [-1, 1]) box(0.1, h, d + 1.6, W, s * w / 2, h / 2, 0.8);
  // the slanted window wall: from the ceiling edge (z = d/2) down and out to z = d/2 + 1.6 at the floor
  if (windows) {
    const sl = new THREE.Group(); sl.position.set(0, 0, d / 2 + 1.6); sl.rotation.x = Math.atan2(1.6, h); g.add(sl);
    for (let x = -w / 2; x <= w / 2 + 0.01; x += 1.6) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, Math.hypot(h, 1.6), 0.12), frame); m.position.set(x, Math.hypot(h, 1.6) / 2, 0); sl.add(m); }
    for (const y of [0.05, Math.hypot(h, 1.6) - 0.05]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.15, 0.15), frame); m.position.set(0, y, 0); sl.add(m); }
    // a sill / rail along the windows
    box(w, 0.06, 0.25, frame, 0, 0.95, d / 2 + 1.0);
  }
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.75, 0.78, 0.85), new THREE.Color(0.3, 0.25, 0.2), 0.7));
  const fill = new THREE.PointLight(new THREE.Color(1, 0.85, 0.65), 25, 14, 1.8); fill.position.set(0, h - 0.3, -1); g.add(fill);
  return { scene, g, box, W, F, frame };
}
async function seat(R, list) {
  const rig = await loadRig(); const out = [];
  for (const [seed, kind, x, z, ry, o] of list) { const c = makeCivilian(rig, { seed, kind, bag: 'none', outfit: o }); c.root.position.set(x, 0, z); c.root.rotation.y = ry; if (c.ao) { c.ao.position.set(x, 0.02, z); R.scene.add(c.ao); } R.scene.add(c.root); out.push(c); }
  return out;
}

// ---------------- HE1: the lounge and its piano (16 s) ----------------
export async function HE1(ctx) {
  const R = await cabinRoom(ctx, { w: 15, d: 6.5, wall: [0.7, 0.62, 0.5] });
  const al = lit([0.78, 0.76, 0.72], 0.3, 0.85, 'he1al'), dark = lit([0.08, 0.07, 0.06], 0.5, 0, 'he1dark'), blue = lit([0.2, 0.25, 0.4], 0.9, 0, 'he1blue');
  // the piano: a small baby grand in aluminium
  const piano = new THREE.Group(); const body = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.35, 32, 1, false, 0, Math.PI), al); body.rotation.y = Math.PI / 2; body.scale.set(1, 1, 1.6); body.position.y = 0.85; piano.add(body);
  const kb = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.35), lit([0.92, 0.9, 0.85], 0.3, 0, 'he1keys')); kb.position.set(0, 0.85, -0.05); piano.add(kb);
  for (const [x, z] of [[-0.6, 0.1], [0.6, 0.1], [0, 1.2]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 8), al); l.position.set(x, 0.4, z); piano.add(l); }
  piano.position.set(-4.5, 0, -1.5); R.g.add(piano);
  // tables and tubular chairs
  for (const [x, z] of [[1, 0], [4.2, 0.4], [1.8, 2.4], [5, 2.6]]) {
    R.box(0.9, 0.04, 0.9, dark, x, 0.72, z); R.box(0.06, 0.7, 0.06, al, x, 0.36, z);
    for (const s of [-1, 1]) { R.box(0.5, 0.1, 0.5, blue, x + s * 0.8, 0.45, z); R.box(0.08, 0.45, 0.5, blue, x + s * 1.05, 0.7, z); }
  }
  // a mural strip (the world map) on the back wall
  R.box(12, 1.1, 0.04, lit([0.55, 0.5, 0.38], 0.9, 0, 'he1mural'), 0, 1.8, -3.2);
  const P = await seat(R, [[131, 'man', -4.5, -2.25, 0, outfit(0)], [132, 'woman', 1, -0.8, 0, outfit(2)], [133, 'man', 4.2, -0.4, 0.3, outfit(1)], [134, 'woman', 3.0, 4.0, Math.PI, outfit(3)], [135, 'man', 5.6, 4.1, Math.PI * 0.9, outfit(5)]]);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 30000);
  return { scene: R.scene, camera, look: Object.assign({}, WARM, { uExposure: 0.85 }),
    update(t) {
      P.forEach((c, i) => pose(c, 'Idle', t, { offset: i * 0.9 }));
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(-7 + 5 * k, 1.55, 1.5 + 1.5 * k), V3(2 + 2 * k, 1.0, 4.2), { focal: 20, shake: 0.03, shakeFreq: 0.2, t, seed: 3301 });
      return dcam(ctx, camera) || { dof: { focus: 5, focal: 20, fstop: 4 } };
    } };
}
// ---------------- HE2: the promenade (16 s) ----------------
export async function HE2(ctx) {
  const R = await cabinRoom(ctx, { w: 28, d: 2.2, wall: [0.8, 0.77, 0.7] });
  const bench = lit([0.3, 0.2, 0.14], 0.6, 0, 'he2bench');
  for (let x = -12; x <= 12; x += 6) R.box(2, 0.45, 0.5, bench, x, 0.22, -0.7);
  const P = await seat(R, [[141, 'man', -8, 2.35, 0, outfit(1)], [142, 'woman', -6.8, 2.4, 0.2, outfit(2)], [143, 'man', -1, 2.4, -0.1, outfit(0)], [144, 'child', 0, 2.5, 0, outfit(3)], [145, 'woman', 6, 2.3, 0.1, outfit(4)], [146, 'man', 9, 2.3, 0, outfit(5)]]);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 30000);
  return { scene: R.scene, camera, look: WARM,
    update(t) {
      P.forEach((c, i) => pose(c, 'Idle', t, { offset: i * 1.3 }));
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(-13 + 9 * k, 1.6, -0.4), V3(-4 + 9 * k, 0.6, 3.2), { focal: 22, shake: 0.03, shakeFreq: 0.2, t, seed: 3302 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HE3: the dining room, a glass that does not tremble (14 s) ----------------
export async function HE3(ctx) {
  const R = await cabinRoom(ctx, { w: 15, d: 6, wall: [0.84, 0.8, 0.7] });
  const cloth = lit([0.95, 0.94, 0.9], 0.9, 0, 'he3cloth'), chair = lit([0.45, 0.12, 0.1], 0.8, 0, 'he3chair'), glass = lit([0.9, 0.95, 1], 0.05, 0.1, 'he3glass', { transparent: true, opacity: 0.35 }), wine = lit([0.35, 0.02, 0.04], 0.2, 0, 'he3wine', { transparent: true, opacity: 0.85 });
  const silver = lit([0.8, 0.8, 0.82], 0.25, 0.9, 'he3silver'), china = lit([0.95, 0.95, 0.93], 0.3, 0, 'he3china');
  for (let x = -5; x <= 5; x += 2.5) for (const z of [-1.4, 1.6]) {
    R.box(1.6, 0.05, 0.9, cloth, x, 0.74, z); R.box(1.62, 0.3, 0.92, cloth, x, 0.6, z);
    for (const s of [-1, 1]) { R.box(0.45, 0.5, 0.45, chair, x - 0.4, 0.25, z + s * 0.7); R.box(0.45, 0.5, 0.45, chair, x + 0.4, 0.25, z + s * 0.7); }
    for (const dx of [-0.4, 0.4]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.02, 20), china); p.position.set(x + dx, 0.78, z + 0.2); R.g.add(p); }
  }
  // the hero glass on the nearest table
  const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.12, 20, 1, true), glass); gl.position.set(0.3, 0.85, 1.45); R.g.add(gl);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.08, 8), glass); st.position.set(0.3, 0.77, 1.45); R.g.add(st);
  const wn = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.06, 20), wine); wn.position.set(0.3, 0.83, 1.45); R.g.add(wn);
  const fk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.005, 0.18), silver); fk.position.set(0.05, 0.78, 1.55); R.g.add(fk);
  const P = await seat(R, [[151, 'man', -2.9, -2.1, 0, outfit(0)], [152, 'woman', -2.1, -2.1, 0, outfit(2)], [153, 'man', 2.1, -0.7, Math.PI, outfit(1)], [154, 'woman', 5.4, 2.3, Math.PI, outfit(4)]]);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.02, 30000);
  return { scene: R.scene, camera, look: WARM,
    update(t) {
      P.forEach((c, i) => pose(c, 'Idle', t, { offset: i }));
      const k = easeInOutSine(t / 14);
      placeCamera(camera, ctx, V3(0.3 - 0.5 + 0.9 * k, 0.92, 1.45 - 0.75 + 0.1 * k), V3(0.3, 0.84, 1.45 + 0.4), { focal: 40, shake: 0.01, shakeFreq: 0.2, t, seed: 3303 });
      return dcam(ctx, camera) || { dof: { focus: 0.7, focal: 40, fstop: 2.8 } };
    } };
}
// ---------------- HE4: the smoking room and its airlock door (14 s) ----------------
export async function HE4(ctx) {
  const R = await cabinRoom(ctx, { w: 6, d: 4.5, wall: [0.5, 0.36, 0.24], floor: [0.22, 0.14, 0.1], windows: false, sea: false });
  const leather = lit([0.25, 0.1, 0.06], 0.6, 0, 'he4lea'), al = lit([0.75, 0.74, 0.7], 0.3, 0.85, 'he4al');
  for (const [x, z] of [[-1.5, -1], [1.5, -1], [0, 0.8]]) { R.box(0.6, 0.04, 0.6, al, x, 0.6, z); for (const s of [-1, 1]) R.box(0.7, 0.45, 0.6, leather, x + s * 0.75, 0.22, z); }
  // the door with its heavy frame and a small round window, at the end wall
  R.box(1.1, 2.1, 0.12, al, 2.95, 1.05, 2.4); const port = new THREE.Mesh(new THREE.CircleGeometry(0.15, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 1.1, 0.9) })); port.position.set(2.88, 1.6, 2.4); port.rotation.y = -Math.PI / 2; R.g.add(port);
  // the single electric lighter on the wall
  R.box(0.15, 0.25, 0.08, al, -2.9, 1.2, 1.5); const glow = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(8, 3, 0.8) })); glow.position.set(-2.84, 1.22, 1.5); R.g.add(glow);
  const lamp = new THREE.PointLight(new THREE.Color(1, 0.7, 0.4), 18, 8, 1.8); lamp.position.set(0, 2.2, 0); R.g.add(lamp);
  const P = [];
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 1000);
  return { scene: R.scene, camera, look: Object.assign({}, WARM, { uExposure: 1.0 }),
    update(t) {
      P.forEach((c, i) => pose(c, 'Idle', t, { offset: i }));
      glow.visible = t > 6 && t < 9.5;
      const k = easeInOutSine(t / 14);
      placeCamera(camera, ctx, V3(-1.6 + 0.9 * k, 1.5, 3.4), V3(-2.9 + 2 * (1 - k), 1.1, 1.2 - 1.6 * (1 - k)), { focal: 24, shake: 0.03, shakeFreq: 0.2, t, seed: 3304 });
      return dcam(ctx, camera) || {};
    } };
}
// a town: rows of steep-roofed houses around a square, with a church
function town(scene, { cx = 0, cz = 0, n = 900, seed = 9, spread = 900 } = {}) {
  const rnd = mulberry32(seed), wall = [], roof = [];
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, r = 60 + Math.sqrt(rnd()) * spread, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, w = 8 + rnd() * 6, d = 9 + rnd() * 5, h = 7 + rnd() * 7, ry = Math.round(a / (Math.PI / 2)) * Math.PI / 2 + (rnd() - 0.5) * 0.1;
    const b = new THREE.BoxGeometry(w, h, d); b.translate(0, h / 2, 0); b.rotateY(ry); b.translate(x, 0, z); wall.push(b);
    const rf = new THREE.CylinderGeometry(0.01, w * 0.72, 5, 4, 1); rf.rotateY(Math.PI / 4); rf.scale(1, 1, d / w); rf.translate(0, h + 2.5, 0); rf.rotateY(ry); rf.translate(x, 0, z); roof.push(rf);
  }
  const ch = new THREE.BoxGeometry(14, 22, 34); ch.translate(cx, 11, cz); wall.push(ch); const tw = new THREE.BoxGeometry(8, 48, 8); tw.translate(cx, 24, cz - 20); wall.push(tw);
  const sp = new THREE.ConeGeometry(5.5, 20, 4); sp.rotateY(Math.PI / 4); sp.translate(cx, 58, cz - 20); roof.push(sp);
  const W = new THREE.Mesh(mergeGeos(wall), lit([0.72, 0.66, 0.56], 0.9, 0, 'hftown')), Rf = new THREE.Mesh(mergeGeos(roof), lit([0.42, 0.16, 0.1], 0.8, 0, 'hfroof'));
  W.castShadow = Rf.castShadow = true; W.receiveShadow = true; scene.add(W, Rf);
}
// ---------------- HF1: over the Olympic stadium, 1 August 1936 (16 s) ----------------
export async function HF1(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(210, 45);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.3 }), fog: 0.00022, extent: 500, center: V3(0, 0, 0) });
  ground(scene, { color: [0.24, 0.27, 0.18] });
  // the stadium: an oval bowl of stands, a green field, a red running track, filled with spectators
  const stand = lit([0.62, 0.6, 0.56], 0.9, 0, 'hfstand'), crowdM = lit([1, 1, 1], 1, 0, 'hfcrowd');
  const prof = []; for (let i = 0; i <= 8; i++) prof.push(new THREE.Vector2(1 + i * 0.075, i * 0.05));
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(prof.concat([new THREE.Vector2(1.62, 0.4), new THREE.Vector2(1.62, 0)]), 96), stand); bowl.scale.set(120, 100, 85); bowl.castShadow = bowl.receiveShadow = true; scene.add(bowl);
  // spectators as a speckled texture on the stands
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'); const rnd = mulberry32(3);
  for (let i = 0; i < 60000; i++) { const v = 40 + rnd() * 200; g.fillStyle = `rgb(${v},${v * 0.95},${v * 0.9})`; g.fillRect(rnd() * 1024, rnd() * 256, 2, 2); }
  const ct = new THREE.CanvasTexture(c); ct.wrapS = ct.wrapT = THREE.RepeatWrapping; ct.repeat.set(8, 1); ct.colorSpace = THREE.SRGBColorSpace;
  const prof2 = []; for (let i = 0; i <= 8; i++) prof2.push(new THREE.Vector2(1.005 + i * 0.075, i * 0.05 + 0.003));
  const ppl = new THREE.Mesh(new THREE.LatheGeometry(prof2, 96), lit([1, 1, 1], 1, 0, 'hfppl', { map: ct })); ppl.scale.set(120, 100, 85); scene.add(ppl);
  const field = new THREE.Mesh(new THREE.CircleGeometry(1, 64), lit([0.5, 0.14, 0.1], 1, 0, 'hftrack')); field.rotation.x = -Math.PI / 2; field.scale.set(118, 83, 1); field.position.y = 0.1; scene.add(field);
  const grass = new THREE.Mesh(new THREE.CircleGeometry(1, 64), lit([0.18, 0.32, 0.12], 1, 0, 'hfgrass')); grass.rotation.x = -Math.PI / 2; grass.scale.set(100, 66, 1); grass.position.y = 0.15; scene.add(grass);
  town(scene, { cx: 900, cz: -700, n: 1200, spread: 1200, seed: 4 });
  const A = makeAirship({}); scene.add(A.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 30000);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.55 }),
    update(t) {
      A.group.position.set(-260 + 22 * t, 250, 250); A.group.rotation.set(0, 0, 0); A.spin(t);
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(-80 + 120 * k, 330, 560), V3(40 * k, 90, -40), { focal: 20, shake: 0.04, shakeFreq: 0.2, t, seed: 3305 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HF2: leaflets fall over a town (16 s) ----------------
export async function HF2(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(160, 35);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.45 }), fog: 0.00025, extent: 400 });
  ground(scene, { color: [0.25, 0.28, 0.18] }); town(scene, { n: 1400, spread: 900 });
  const A = makeAirship({}); scene.add(A.group);
  const N = 2500, leaf = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.9, 1.3), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 1.08, 1.0), side: THREE.DoubleSide }), N); scene.add(leaf);
  const rnd = mulberry32(8), L = [...Array(N)].map(() => ({ t0: rnd() * 14, dx: (rnd() - 0.5) * 6, dz: (rnd() - 0.5) * 6, v: 3 + rnd() * 3, sw: rnd() * 6, sp: 1 + rnd() * 2 }));
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 30000);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.55 }),
    update(t) {
      const sx = (tt) => -200 + 12 * tt;
      A.group.position.set(sx(t), 260, 0); A.spin(t);
      L.forEach((l, i) => { const dt = t - l.t0; if (dt < 0) { M.makeTranslation(0, -1e4, 0); } else { e.set(dt * l.sp, dt * l.sp * 0.7, 0); q.setFromEuler(e); M.compose(V3(sx(l.t0) + 40 + l.dx + Math.sin(dt * 0.8 + l.sw) * 4, 245 - l.v * dt, l.dz + Math.cos(dt * 0.6 + l.sw) * 4 + dt * 1.5), q, V3(1, 1, 1)); } leaf.setMatrixAt(i, M); });
      leaf.instanceMatrix.needsUpdate = true;
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(-40 + 60 * k, 150 - 40 * k, 140), V3(sx(t) + 20, 200 - 40 * k, 0), { focal: 22, shake: 0.06, shakeFreq: 0.3, t, seed: 3306 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HG1: over the Atlantic – the shadow on the sea, a liner far below (16 s) ----------------
export async function HG1(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(185, 55);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.3 }), fog: 0.00008, extent: 400, center: V3(0, 0, 0) });
  const o = makeOcean(ctx, { near: [-700, 700, -900, 900], nearSeg: [400, 500] }); o.uniforms.uSunDir.value.copy(sun); o.uniforms.uChop.value = 0.6; scene.add(o);
  const T = makeTitanic({ lights: 0 }); T.group.scale.setScalar(0.85); scene.add(T.group);
  const A = makeAirship({}); scene.add(A.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 30000);
  return { scene, camera, look: LOOK,
    update(t) {
      A.group.position.set(-150 + 30 * t, 220, -60); A.spin(t);
      T.group.position.set(200 + 4 * t, 0, 160); T.group.rotation.set(0, 0, 0);
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, A.group.position.clone().add(V3(-200 + 60 * k, 30, 260)), A.group.position.clone().add(V3(40, -60 - 30 * k, 20)), { focal: 22, shake: 0.04, shakeFreq: 0.2, t, seed: 3307 });
      return dcam(ctx, camera) || {};
    } };
}
// Manhattan, 1937: blocks of towers on a grid, the Empire State Building, the rivers
function manhattan(scene, ctx) {
  const rnd = mulberry32(1937), g = [], gw = [];
  for (let ix = -30; ix <= 30; ix++) for (let iz = -10; iz <= 10; iz++) {
    const x = ix * 80 + (rnd() - 0.5) * 6, z = iz * 60, mid = Math.exp(-((ix - 2) ** 2) / 90 - (iz ** 2) / 40) + 0.7 * Math.exp(-((ix + 22) ** 2) / 20);
    const n = 2 + Math.floor(rnd() * 3);
    for (let k = 0; k < n; k++) { const w = 18 + rnd() * 18, d = 14 + rnd() * 16, h = 15 + rnd() * 30 + mid * rnd() * 180; const b = new THREE.BoxGeometry(w, h, d); b.translate(x + (k - n / 2) * 24, h / 2, z + (rnd() - 0.5) * 20); (rnd() < 0.5 ? g : gw).push(b);
      if (h > 120) { const t2 = new THREE.BoxGeometry(w * 0.6, h * 0.25, d * 0.6); t2.translate(x + (k - n / 2) * 24, h + h * 0.125, z); g.push(t2); } }
  }
  const esb = [[60, 260, 60], [45, 60, 45], [30, 40, 30], [16, 30, 16], [5, 60, 5]]; let y = 0;
  for (const [w, h, d] of esb) { const b = new THREE.BoxGeometry(w, h, d); b.translate(160, y + h / 2, 0); g.push(b); y += h; }
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const cg = c.getContext('2d'); cg.fillStyle = '#8a8478'; cg.fillRect(0, 0, 256, 256);
  for (let yy = 0; yy < 256; yy += 8) for (let xx = 0; xx < 256; xx += 6) { cg.fillStyle = Math.random() < 0.5 ? '#3a3a40' : '#55555c'; cg.fillRect(xx + 1, yy + 2, 3, 4); }
  const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace;
  // world-space UVs so windows keep their size on every tower
  const wuv = (geo) => { const P = geo.attributes.position, N = geo.attributes.normal, U = geo.attributes.uv; for (let i = 0; i < P.count; i++) { const nx = Math.abs(N.getX(i)); U.setXY(i, (nx > 0.5 ? P.getZ(i) : P.getX(i)) / 12, P.getY(i) / 16); } return geo; };
  const m1 = new THREE.Mesh(wuv(mergeGeos(g)), lit([0.95, 0.92, 0.86], 0.85, 0, 'nyc1', { map: tex })), m2 = new THREE.Mesh(wuv(mergeGeos(gw)), lit([0.78, 0.68, 0.58], 0.85, 0, 'nyc2', { map: tex }));
  m1.castShadow = m2.castShadow = true; m1.receiveShadow = m2.receiveShadow = true; scene.add(m1, m2);
  const river = new THREE.Mesh(new THREE.PlaneGeometry(9000, 700), lit([0.06, 0.09, 0.11], 0.2, 0, 'nycriver')); river.rotation.x = -Math.PI / 2; river.position.set(0, 0.2, 1000); scene.add(river);
  const river2 = river.clone(); river2.position.z = -1000; scene.add(river2);
}
// ---------------- HG2: New York, past the Empire State Building (16 s) ----------------
export async function HG2(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(240, 30);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.4 }), fog: 0.00035, fogColor: [0.6, 0.62, 0.66], extent: 900, center: V3(100, 0, 0) });
  ground(scene, { color: [0.3, 0.3, 0.3] }); manhattan(scene, ctx);
  const A = makeAirship({}); scene.add(A.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 30000);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.6 }),
    update(t) {
      A.group.position.set(-300 + 28 * t, 520, 160); A.spin(t);
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(420 - 80 * k, 330 + 20 * k, -180), V3(A.group.position.x * 0.5 + 60, 380, 60), { focal: 22, shake: 0.05, shakeFreq: 0.2, t, seed: 3308 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HH1: Frankfurt, 3 May 1937 – boarding at dusk (16 s) ----------------
export async function HH1(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(290, 2);
  sky(ctx, scene, { sun, sky: Object.assign({}, DUSK_SKY, { uCloudCover: 0.45 }), fog: 0.0005, fogColor: [0.22, 0.18, 0.18], sunI: 1.0, sunCol: [1, 0.55, 0.3], skyCol: [0.22, 0.24, 0.34], hemiI: 0.8, extent: 300 });
  ground(scene, { color: [0.2, 0.22, 0.15] });
  const A = makeAirship({ lights: 1 }); A.group.position.set(0, 26, 0); scene.add(A.group);
  // the gangway stairs folded down from the belly
  const stairM = lit([0.6, 0.6, 0.62], 0.4, 0.7, 'hh1stair');
  const stairs = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.15, 10), stairM); stairs.position.set(55, 26 - 20.5 + 1 - 4.6, 4); stairs.rotation.x = -0.95; scene.add(stairs);
  const lampM = lit([0.2, 0.2, 0.2], 0.6, 0.4, 'hh1lamp'); for (const x of [30, 80]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 6, 6), lampM); p.position.set(x, 3, 14); scene.add(p); const l = new THREE.PointLight(new THREE.Color(1, 0.8, 0.5), 400, 40, 1.8); l.position.set(x, 6, 14); scene.add(l); }
  const pax = makeCrowd(36, (i, r) => V3(40 + (i % 12) * 1.2 + r(), 0, 14 + Math.floor(i / 12) * 1.2 + r() * 0.5), { seed: 71 }); scene.add(pax.group);
  const crew = makeCrowd(60, (i, r) => V3(-100 + i * 3.5, 0, 22 + r() * 3), { seed: 72, colors: [[0.1, 0.11, 0.16], [0.68, 0.67, 0.64]] }); scene.add(crew.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, look: LK_LOOK,
    update(t) {
      A.spin(t, 0);
      pax.set((i, p) => { const k = clamp((t - i * 0.35) / 6, 0, 1); return p.clone().lerp(V3(55, 0, 9.5), k * k); });
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(70 + 20 * k, 1.7, 50 - 10 * k), V3(40 - 20 * k, 14, 0), { focal: 22, shake: 0.06, shakeFreq: 0.3, t, seed: 3309 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HH2: rising into the night over Frankfurt (16 s) ----------------
export async function HH2(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(300, -4);
  sky(ctx, scene, { sun, sky: Object.assign({}, DUSK_SKY, { uZenith: [0.015, 0.02, 0.04], uHorizon: [0.08, 0.06, 0.07], uDawn: [0.22, 0.08, 0.03], uCloudBright: [0.1, 0.08, 0.08], uCloudShade: [0.02, 0.02, 0.03] }), fog: 0.0003, fogColor: [0.04, 0.035, 0.04], sunI: 0.15, hemiI: 0.4, extent: 400 });
  ground(scene, { color: [0.04, 0.04, 0.035] });
  // city lights: warm points scattered over the ground
  const rnd = mulberry32(19), N = 6000, pts = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const a = rnd() * Math.PI * 2, r = 600 + Math.sqrt(rnd()) * 3500; pts.set([Math.cos(a) * r + 1200, 0.5, Math.sin(a) * r - 1500], i * 3); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: new THREE.Color(3, 2, 1.1), size: 2, sizeAttenuation: false })));
  const A = makeAirship({ lights: 1 }); scene.add(A.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 30000);
  return { scene, camera, look: Object.assign({}, LK_LOOK, { uExposure: 1.4, uBloom: 0.3 }),
    update(t) {
      const k = smoothstep(0, 16, t);
      A.group.position.set(0, 30 + 220 * k, 0); A.group.rotation.set(0, -0.4 * k, 0.05 * k); A.spin(t, 300 + 600 * k);
      placeCamera(camera, ctx, V3(140, 3, 220), A.group.position.clone().add(V3(0, 10, 0)), { focal: 24, shake: 0.08, shakeFreq: 0.3, t, seed: 3310 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HH3: the control car (16 s) ----------------
export async function HH3(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(260, 12);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.85, uZenith: [0.2, 0.23, 0.28], uHorizon: [0.45, 0.47, 0.5] }), fog: 0.0002, fogColor: [0.4, 0.42, 0.45], sunI: 1.2, hemiI: 0.8, extent: 20 });
  const o = makeOcean(ctx, { near: [-700, 700, -900, 900], nearSeg: [200, 260] }); o.uniforms.uSunDir.value.copy(sun); o.uniforms.uChop.value = 1.2; o.position.y = -250; scene.add(o);
  // the car: 9 m long, windows all round; the elevator wheel on the side, the rudder wheel at the front
  const al = lit([0.6, 0.6, 0.6], 0.4, 0.7, 'hh3al'), floor = lit([0.2, 0.18, 0.16], 0.8, 0, 'hh3floor'), brass = lit([0.7, 0.55, 0.3], 0.3, 0.9, 'hh3brass'), wood = lit([0.3, 0.18, 0.1], 0.5, 0, 'hh3wood');
  const g = new THREE.Group(); scene.add(g);
  const box = (sx, sy, sz, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
  box(9, 0.1, 3.4, floor, 0, 0, 0); box(9, 0.1, 3.4, al, 0, 2.3, 0);
  for (let x = -4.5; x <= 4.5; x += 1.1) for (const s of [-1, 1]) box(0.08, 1.4, 0.08, al, x, 1.5, s * 1.7);
  for (const s of [-1, 1]) { box(9, 0.8, 0.06, al, 0, 0.4, s * 1.7); box(9, 0.1, 0.1, al, 0, 0.8, s * 1.7); }
  box(0.06, 0.8, 3.4, al, 4.5, 0.4, 0);
  const wheel = (x, z, ry) => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 8, 32), wood); w.position.set(x, 1.15, z); w.rotation.y = ry; g.add(w); for (let k = 0; k < 6; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.9, 0.03), brass); s.position.copy(w.position); s.rotation.set(0, ry, k * Math.PI / 6); g.add(s); } return w; };
  const rud = wheel(3.6, 0, Math.PI / 2), elev = wheel(0.5, 1.4, 0);
  box(0.4, 1.0, 0.4, al, 3.6, 0.5, 0); box(0.3, 1.2, 0.3, brass, 1.6, 0.6, -1.2);
  const rig = await loadRig(); const P = [];
  for (const [seed, x, z, ry, o] of [[171, 3.0, 0, Math.PI / 2, [[0.1, 0.1, 0.14], [0.08, 0.08, 0.1]]], [172, 0.5, 0.95, 0, [[0.1, 0.1, 0.14], [0.08, 0.08, 0.1]]]]) {
    const c = makeCivilian(rig, { seed, kind: 'man', bag: 'none', outfit: { top: o[0], leg: o[1] } }); c.root.position.set(x, 0.05, z); c.root.rotation.y = ry; g.add(c.root); P.push(c);
  }
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.6, 0.62, 0.66), new THREE.Color(0.2, 0.2, 0.2), 0.6));
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 30000);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.55, uVignette: 0.7 }),
    update(t) {
      P.forEach((c, i) => pose(c, 'Idle', t, { offset: i }));
      rud.rotation.x = Math.sin(t * 0.5) * 0.4; elev.rotation.z = Math.sin(t * 0.4 + 1) * 0.5;
      g.rotation.z = Math.sin(t * 0.35) * 0.01; g.rotation.x = Math.sin(t * 0.27) * 0.008;
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(-3.8 + 1.2 * k, 1.65, -0.9 + 0.5 * k), V3(4.5, 1.0, 0.3 - 0.6 * k), { focal: 20, shake: 0.06, shakeFreq: 0.4, t, seed: 3311 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HI1: headwinds over a grey Atlantic (16 s) ----------------
export async function HI1(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(250, 15);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.9, uZenith: [0.16, 0.18, 0.21], uHorizon: [0.36, 0.38, 0.4], uCloudBright: [0.5, 0.52, 0.55], uCloudShade: [0.18, 0.19, 0.22], uCloudScale: 1.6 }), fog: 0.00045, fogColor: [0.32, 0.34, 0.37], sunI: 0.8, hemiI: 1.0, extent: 300 });
  const o = makeOcean(ctx, { near: [-700, 700, -900, 900], nearSeg: [400, 500] }); o.uniforms.uSunDir.value.copy(sun); o.uniforms.uChop.value = 1.8; o.uniforms.uFoam && (o.uniforms.uFoam.value = 0.6); scene.add(o);
  const A = makeAirship({}); scene.add(A.group);
  // rain streaks
  const N = 1500, rnd = mulberry32(4), rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 2.2, 0.03), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.57, 0.6), transparent: true, opacity: 0.35 }), N);
  const R0 = [...Array(N)].map(() => V3((rnd() - 0.5) * 120, rnd() * 80, (rnd() - 0.5) * 120)); scene.add(rain);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.5));
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 30000);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.4 }),
    update(t) {
      const x = -60 + 8 * t; A.group.position.set(x, 150 + Math.sin(t * 0.6) * 2, 0); A.group.rotation.set(Math.sin(t * 0.5) * 0.02, 0, Math.sin(t * 0.4) * 0.03); A.spin(t);
      const cam = V3(x + 160 - 20 * t * 0.3, 175, 190);
      R0.forEach((p, i) => { M.compose(V3(cam.x - 60 + ((p.x - t * 25) % 120 + 120) % 120, cam.y - 40 + ((p.y - t * 30) % 80 + 80) % 80, cam.z - 60 + p.z), q, V3(1, 1, 1)); rain.setMatrixAt(i, M); }); rain.instanceMatrix.needsUpdate = true;
      placeCamera(camera, ctx, cam, A.group.position.clone().add(V3(10, -5, 0)), { focal: 26, shake: 0.2, shakeFreq: 0.5, t, seed: 3312 });
      return dcam(ctx, camera) || {};
    } };
}
