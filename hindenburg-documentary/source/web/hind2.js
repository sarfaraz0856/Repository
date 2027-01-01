// HINDENBURG – Lakehurst, 6 May 1937. The field, Hangar No. 1, the mooring mast, the ground crew, the storm, and the fire.
// HA1 the airship glides in at dusk (cold open) · HA2 the first flame near the upper fin · HA3 the fire, wide, from the crowd
// HA4 the fire from the side: the tail falls, the nose rises, flames burst from the nose · HA5 the burning wreck on the field
// HA6 people jump from the windows as it nears the ground · HA7 the next morning: the bare frame on the field
// HJ1 thunderclouds over Lakehurst, the airship circling · HJ2 the landing ropes drop, the ground crew run to them
import * as THREE from 'three';
import { ATM } from './lib/atmos.js';
import { sunDir } from './lib/daysky.js';
import { Flames } from './lib/fx.js';
import { VolumeFX } from './lib/volume.js';
import { makeAirship, makeCrowd, lit, radiusAt } from './lib/hindenburg.js';
import { easeInOutSine, smoothstep, clamp, mulberry32, fbm1, lerp } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam } from './fuku1.js';
import { V3, sky, ground } from './hind1.js';

export const DUSK_SKY = { uZenith: [0.07, 0.08, 0.12], uHorizon: [0.28, 0.25, 0.26], uDawn: [0.5, 0.22, 0.1], uDawnPow: 4, uCloudBright: [0.42, 0.36, 0.36], uCloudShade: [0.1, 0.1, 0.13], uCloudCover: 0.72, uCloudScale: 1.1, uSunCol: [0.9, 0.45, 0.2], uSunDisk: 0 };
const STORM_SKY = { uZenith: [0.05, 0.06, 0.08], uHorizon: [0.17, 0.18, 0.2], uDawn: [0.12, 0.07, 0.04], uCloudBright: [0.22, 0.23, 0.26], uCloudShade: [0.04, 0.045, 0.06], uCloudCover: 0.92, uCloudScale: 0.8, uCloudSharp: 0.7, uSunCol: [0.3, 0.2, 0.15], uSunDisk: 0 };
const MORNING_SKY = { uZenith: [0.2, 0.24, 0.3], uHorizon: [0.5, 0.52, 0.54], uCloudBright: [0.75, 0.75, 0.76], uCloudShade: [0.36, 0.37, 0.4], uCloudCover: 0.8, uCloudScale: 1.0, uSunCol: [0.6, 0.55, 0.5], uSunDisk: 0 };
export const LK_LOOK = { uExposure: 1.0, uLookPow: 1.18, uLookSat: 0.72, uBloom: 0.12, uHalation: 0.14, uVignette: 0.6, uGrain: 0.065, uShadowTint: [0.95, 0.98, 1.06], uHighTint: [1.06, 1.0, 0.92] };
export const MAST = V3(0, 0, 0);
const HANGAR = { x: -420, z: -260, L: 294, W: 107, H: 61 };

// ---------------- the field ----------------
export function lakehurst(ctx, { mode = 'dusk', crowd = true, extent = 400 } = {}) {
  const scene = new THREE.Scene();
  const cfg = {
    dusk: { sun: sunDir(292, 3), sky: DUSK_SKY, fog: 0.0007, fogColor: [0.16, 0.14, 0.14], sunI: 0.9, sunCol: [1, 0.6, 0.35], skyCol: [0.2, 0.22, 0.3], gndCol: [0.06, 0.06, 0.05], hemiI: 0.9 },
    storm: { sun: sunDir(285, 12), sky: STORM_SKY, fog: 0.0011, fogColor: [0.11, 0.12, 0.13], sunI: 0.35, sunCol: [0.7, 0.6, 0.5], skyCol: [0.16, 0.18, 0.22], gndCol: [0.04, 0.04, 0.04], hemiI: 0.9 },
    night: { sun: sunDir(295, 1), sky: Object.assign({}, DUSK_SKY, { uZenith: [0.02, 0.025, 0.04], uHorizon: [0.08, 0.07, 0.08], uDawn: [0.2, 0.08, 0.03], uCloudBright: [0.13, 0.11, 0.11], uCloudShade: [0.03, 0.03, 0.04] }), fog: 0.0008, fogColor: [0.05, 0.045, 0.045], sunI: 0.25, sunCol: [1, 0.55, 0.3], skyCol: [0.08, 0.09, 0.13], gndCol: [0.02, 0.02, 0.02], hemiI: 0.6 },
    morning: { sun: sunDir(100, 14), sky: MORNING_SKY, fog: 0.0012, fogColor: [0.5, 0.52, 0.54], sunI: 0.8, sunCol: [0.9, 0.88, 0.85], skyCol: [0.5, 0.53, 0.58], gndCol: [0.2, 0.2, 0.18], hemiI: 1.2 },
  }[mode];
  const L = sky(ctx, scene, Object.assign({ center: V3(0, 0, 0), extent }, cfg));
  // sandy, patchy grass
  ground(scene, { color: mode === 'morning' ? [0.26, 0.26, 0.2] : [0.2, 0.2, 0.15], key: 'lkground' });
  const rnd = mulberry32(37);
  const patchM = lit([0.17, 0.2, 0.12], 1, 0, 'lkpatch'), sandM = lit([0.34, 0.31, 0.24], 1, 0, 'lksand');
  for (let i = 0; i < 90; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(20 + rnd() * 70, 10), rnd() < 0.5 ? patchM : sandM); p.rotation.x = -Math.PI / 2; p.position.set((rnd() - 0.5) * 1600, 0.05 + i * 0.002, (rnd() - 0.5) * 1600); p.scale.y = 0.4 + rnd() * 0.6; p.receiveShadow = true; scene.add(p); }
  // the landing circle, a ring of sand around the mast
  const ring = new THREE.Mesh(new THREE.RingGeometry(70, 80, 64), sandM); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.3; scene.add(ring);
  // Hangar No. 1: a long arched shed, 294 x 107 x 61 m, with its doors open
  const hM = lit([0.26, 0.25, 0.24], 0.9, 0.2, 'lkhangar'), hRib = lit([0.18, 0.18, 0.18], 0.8, 0.3, 'lkrib');
  const arch = new THREE.Shape(); const n = 24;
  for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; arch.lineTo(Math.cos(a) * HANGAR.W / 2, Math.pow(Math.sin(a), 0.55) * HANGAR.H); }
  const inner = new THREE.Path(); for (let i = n; i >= 0; i--) { const a = Math.PI * i / n; inner.lineTo(Math.cos(a) * (HANGAR.W / 2 - 2), Math.pow(Math.sin(a), 0.55) * (HANGAR.H - 2)); }
  arch.holes.push(inner);
  const hg = new THREE.ExtrudeGeometry(arch, { depth: HANGAR.L, bevelEnabled: false, curveSegments: 4 }); hg.translate(0, 0, -HANGAR.L / 2);
  const hangar = new THREE.Group(); const hm = new THREE.Mesh(hg, hM); hm.castShadow = hm.receiveShadow = true; hangar.add(hm);
  for (let z = -HANGAR.L / 2; z <= HANGAR.L / 2; z += 14) { const rg = new THREE.ExtrudeGeometry(arch, { depth: 0.8, bevelEnabled: false }); rg.scale(1.012, 1.01, 1); const r = new THREE.Mesh(rg, hRib); r.position.z = z; hangar.add(r); }
  // open door leaves on both ends
  for (const s of [-1, 1]) for (const side of [-1, 1]) { const d = new THREE.Mesh(new THREE.BoxGeometry(28, HANGAR.H * 0.92, 3), hM); d.position.set(side * (HANGAR.W / 2 + 14), HANGAR.H * 0.46, s * (HANGAR.L / 2 + 2)); d.castShadow = true; hangar.add(d); }
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(HANGAR.W - 4, HANGAR.H - 4), lit([0.02, 0.02, 0.02], 1, 0, 'lkin')); inside.position.set(0, (HANGAR.H - 4) / 2, HANGAR.L / 2 - 3); hangar.add(inside);
  hangar.position.set(HANGAR.x, 0, HANGAR.z); hangar.rotation.y = 0.35; scene.add(hangar);
  // the mooring mast: a lattice tower with a cone at the top
  const mastM = lit([0.32, 0.3, 0.28], 0.7, 0.5, 'lkmast');
  const mast = new THREE.Group(); const MH = 23;
  const beam = (a, b, r = 0.18) => { const d = b.clone().sub(a); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 5), mastM); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); m.castShadow = true; mast.add(m); };
  const corner = (k, y) => { const w = lerp(3.2, 0.9, y / MH), a = k * Math.PI / 2 + Math.PI / 4; return V3(Math.cos(a) * w, y, Math.sin(a) * w); };
  for (let k = 0; k < 4; k++) { beam(corner(k, 0), corner(k, MH), 0.22); for (let y = 0; y < MH - 1; y += 3) { beam(corner(k, y), corner((k + 1) % 4, y + 3)); beam(corner(k, y + 3), corner((k + 1) % 4, y + 3), 0.12); } }
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2.5, 10), mastM); cone.position.y = MH + 1.2; mast.add(cone);
  const base = new THREE.Mesh(new THREE.BoxGeometry(9, 1.2, 9), mastM); base.position.y = 0.6; mast.add(base);
  mast.position.copy(MAST); scene.add(mast);
  // pine woods along the far edge of the field
  const treeG = new THREE.ConeGeometry(3, 14, 6); treeG.translate(0, 9, 0); const trunkG = new THREE.CylinderGeometry(0.3, 0.4, 3, 5); trunkG.translate(0, 1.5, 0);
  const NT = 3000, trees = new THREE.InstancedMesh(treeG, lit([0.05, 0.08, 0.05], 1, 0, 'lktree'), NT); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), S = V3(1, 1, 1);
  for (let i = 0; i < NT; i++) { const a = rnd() * Math.PI * 2, r = 900 + rnd() * 700; const s = 0.7 + rnd() * 0.8; S.set(s, s * (0.8 + rnd() * 0.5), s); M.compose(V3(Math.cos(a) * r, 0, Math.sin(a) * r), q, S); trees.setMatrixAt(i, M); }
  scene.add(trees);
  // ground crew (two lines near the mast) and spectators behind a rope line
  let crew = null, crowdMesh = null;
  if (crowd) {
    crew = makeCrowd(240, (i, r) => V3(-40 + (i % 2 ? 1 : -1) * (14 + r() * 6) + r() * 6, 0, -60 + (i >> 1) * 0.9 + r() * 0.6), { seed: 11, colors: [[0.1, 0.11, 0.16], [0.12, 0.13, 0.18], [0.7, 0.7, 0.68]] });
    scene.add(crew.group);
    crowdMesh = makeCrowd(1400, (i, r) => V3(150 + r() * 40, 0, -260 + r() * 520), { seed: 12 }); scene.add(crowdMesh.group);
    const postM = lit([0.3, 0.25, 0.2], 1, 0, 'lkpost'); for (let z = -260; z < 260; z += 8) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.1, 0.15), postM); p.position.set(147, 0.55, z); scene.add(p); }
  }
  return { scene, lights: L, mast, hangar, crew, crowd: crowdMesh, mode };
}

// ---------------- the fire (one sim, used by every fire shot) ----------------
// s: seconds since the first flame. The real fire took about 34 s; this is its shape over ~14 s.
export function fireState(s) {
  const burn = s < 1.6 ? null : s < 2.6 ? lerp(-123, -82, smoothstep(1.6, 2.6, s)) : s < 9.5 ? lerp(-82, 62, (s - 2.6) / 6.9) : lerp(62, 124, smoothstep(9.5, 11.5, s));
  const pitch = THREE.MathUtils.degToRad(s < 2.4 ? 0 : s < 8.5 ? 24 * smoothstep(2.4, 8.5, s) : lerp(24, 5, smoothstep(8.5, 12.5, s)));
  const y = s < 3 ? 58 : s < 8.5 ? lerp(58, 50, smoothstep(3, 8.5, s)) : lerp(50, 11, smoothstep(8.5, 12.8, s));
  const squash = lerp(1, 0.42, smoothstep(9.5, 13.5, s));
  const glow = smoothstep(2, 4, s) * (1.6 - 0.5 * smoothstep(12, 18, s));
  return { burn, pitch, y, squash, glow };
}
export function shipFire(ctx, scene, A, { seed = 5, n = 110, light = 1 } = {}) {
  const rnd = mulberry32(seed), L = A.L, R = A.R;
  const list = [], loc = [];
  // the first flame on top just ahead of the upper fin
  list.push({ pos: [0, 0, 0], w: 3, h: 6, seed: 0.3, gain: 1, born: -1e3 }); loc.push({ p: V3(-L * 0.38, R * 0.62, 0), at: -0.5, big: 0 });
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + 4 + rnd() * (L - 8), a = (rnd() - 0.5) * Math.PI * 1.3, r = radiusAt(x / L) * R;
    loc.push({ p: V3(x, Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85), at: rnd() * 0.5, big: 0.6 + rnd() * 0.8 });
    list.push({ pos: [0, 0, 0], w: 16, h: 30, seed: rnd() * 40, gain: 0, born: -1e3 });
  }
  const F = new Flames(ctx, list, { layer: 2 }); scene.add(F.mesh);
  const pls = [0, 1, 2].map(() => { const p = new THREE.PointLight(new THREE.Color(1, 0.55, 0.22), 0, 900, 1.6); scene.add(p); return p; });
  // closed-form ignition time of each flame: when the burn front reaches its x (binary search on the monotonic front)
  const passAt = x => { let lo = 1.6, hi = 13; if (fireState(hi).burn < x) return 1e9; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (fireState(m).burn >= x) hi = m; else lo = m; } return hi; };
  const born = loc.map((l, i) => i === 0 ? null : passAt(l.p.x) + l.at * 0.4);
  function update(s, fs) {
    // the first flame: grows from s = -0.5
    const w = V3();
    loc.forEach((l, i) => {
      w.copy(l.p); if (fs.squash < 1) w.y *= fs.squash; w.applyMatrix4(A.inner.matrixWorld);
      let gain = 0, ww = 16, hh = 30;
      if (i === 0) { const k = smoothstep(-0.5, 1.6, s); gain = s > -0.5 ? 0.6 + 1.2 * k : 0; ww = 2 + 10 * k; hh = 4 + 22 * k; if (s > 3) gain *= Math.max(0, 1 - (s - 3)); }
      else {
        if (s >= born[i]) { const age = s - born[i]; gain = (1.05 * Math.exp(-age / 2.2) + 0.32) * smoothstep(0, 0.35, age); ww = (20 + 14 * Math.exp(-age / 2.5)) * l.big; hh = (34 + 30 * Math.exp(-age / 2.5)) * l.big; if (fs.squash < 0.8) { hh *= 0.75; } }
      }
      F.aPos.setXYZ(i, w.x, w.y, w.z); F.aSize.setXYZ(i, ww, hh, gain); F.aSize.setW(i, -1e3);
    });
    F.aPos.needsUpdate = F.aSize.needsUpdate = true;
    // fire light: three lights along the burning part
    const bx = fs.burn === null ? -L * 0.38 : Math.min(fs.burn, L / 2);
    const amt = fs.burn === null ? smoothstep(-0.5, 1.6, s) * 0.06 : 1;
    [-L / 2 + 10, (bx - L / 2) / 2, bx - 6].forEach((x, k) => { const p = A.toWorld(V3(x, R * 0.3 * fs.squash, 0)); pls[k].position.copy(p); pls[k].intensity = light * amt * 7e3 * (k === 2 ? 1.4 : 0.8) * (0.85 + 0.3 * fbm1(s * 6, k * 7, 2)); });
    ATM.uFirePos.value.copy(pls[2].position); ATM.uFireFog.value.setRGB(1, 0.45, 0.15).multiplyScalar(light * amt * 0.12); ATM.uFireFogR.value = 120;
  }
  return { flames: F, lights: pls, update };
}
// smoke columns above the burning hull (VolumeFX, up to 3 plumes)
function fireSmoke(ctx, scene, A, box) {
  const v = new VolumeFX({ noiseTex: ctx.noiseTex, post: ctx.post, boxMin: box[0], boxMax: box[1], steps: 56, shadowSteps: 3, albedo: 0.6 });
  scene.add(v.mesh);
  v.setLighting({ firePos: [0, 20, 0], fireCol: [6, 2.6, 0.8], fireR: 120, moonDir: [-0.6, 0.2, 0.1], moonCol: [0.25, 0.2, 0.2], ambTop: [0.05, 0.05, 0.07], ambBot: [0.08, 0.04, 0.02], ext: 0.05, minStep: 2 });
  return (t, s, fs, camera) => {
    if (fs.burn === null) { v.setPlumes([]); v.update(t, Math.round(t * 24), camera); return; }
    const L = A.L, bx = Math.min(fs.burn, L / 2), xs = [-L / 2 + 20, (bx - L / 2) / 2, bx - 10];
    const pl = xs.map((x, k) => { const p = A.toWorld(V3(x, A.R * 0.5 * fs.squash, 0)); return { base: [p.x, p.y, p.z], r0: 14, spread: 0.45, height: 70 + 60 * clamp(s / 8, 0, 1), density: 0.3 * smoothstep(1.6, 3.5, s), rise: 9, wind: [0.4, 0.15], noiseScale: 1 / 22, fireH: 10, fireEmis: 0.8, seed: k * 0.7 + 0.2 }; });
    v.setPlumes(pl); v.setLighting({ firePos: A.toWorld(V3(bx - 20, 0, 0)).toArray() });
    v.update(t, Math.round(t * 24), camera);
  };
}
// place the ship for the fire sim: approach heading -x towards the mast (nose at -x world), 60 m up, ~150 m from the mast
function poseFire(A, fs, base = V3(160, 0, 20)) {
  A.group.position.set(base.x, fs.y, base.z); A.group.rotation.set(0, Math.PI, 0);
  A.inner.rotation.z = fs.pitch; A.inner.scale.set(1, fs.squash, 1);
  if (A.frameMesh) A.mats.frameM.emissiveIntensity = fs.glow * 0.22; A.mats.frameM.color.setRGB(0.2, 0.19, 0.18);
  A.group.updateMatrixWorld(true);
  A.setBurn(fs.burn);
}
function burningShip(ctx, W, { s0 = 0, light = 1, smoke = true } = {}) {
  const A = makeAirship({ lights: 1 }); W.scene.add(A.group);
  const fire = shipFire(ctx, W.scene, A, { light });
  const sm = smoke ? fireSmoke(ctx, W.scene, A, [[-150, 0, -200], [420, 420, 250]]) : null;
  return { A, fire, step(t, camera) { const s = t + s0; const fs = fireState(s); poseFire(A, fs); A.spin(t, fs.burn === null ? 300 : 0); fire.update(s, fs); if (sm) sm(t, s, fs, camera); return { s, fs }; } };
}

// ---------------- HA1: the airship glides in at dusk (16 s) ----------------
export async function HA1(ctx) {
  const W = lakehurst(ctx, { mode: 'dusk' }); const { scene } = W;
  const A = makeAirship({ lights: 0.7 }); scene.add(A.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  // foreground: a few spectators close to the camera, in silhouette
  const fg = makeCrowd(14, (i, r) => V3(300 + i * 3 + r() * 2, 0, 128 + r() * 4), { seed: 4 }); scene.add(fg.group);
  return { scene, camera, look: LK_LOOK,
    update(t) {
      const k = t / 16;
      A.group.position.set(lerp(700, 420, k), lerp(90, 70, k), lerp(-60, -20, k)); A.group.rotation.set(0, Math.PI - 0.12 + 0.08 * k, 0); A.inner.rotation.z = -0.02;
      A.spin(t, 500);
      placeCamera(camera, ctx, V3(330, 1.6, 150 - 4 * k), A.group.position.clone().add(V3(-20, -12, 0)), { focal: 28, shake: 0.12, shakeFreq: 0.3, t, seed: 3101 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HA2: the first flame on top, ahead of the upper fin (12 s) ----------------
export async function HA2(ctx) {
  const W = lakehurst(ctx, { mode: 'night', crowd: false });
  const B = burningShip(ctx, W, { s0: -3, smoke: false });
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uExposure: 1.3, uBloom: 0.25, uHalation: 0.3 }),
    update(t) {
      const { s } = B.step(t, camera);
      const tail = B.A.toWorld(V3(-B.A.L * 0.36, B.A.R * 0.7, 0));
      const k = easeInOutSine(t / 12);
      placeCamera(camera, ctx, tail.clone().add(V3(70 + 10 * k, -tail.y + 1.8, 230 - 20 * k)), tail.clone().add(V3(10, -6, 0)), { focal: 45 + 15 * k, shake: 0.15, shakeFreq: 0.5, t, seed: 3102 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HA3: the fire, wide, from the crowd (16 s) ----------------
export async function HA3(ctx) {
  const W = lakehurst(ctx, { mode: 'night' });
  const B = burningShip(ctx, W, { s0: 0 });
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  const fg = makeCrowd(60, (i, r) => V3(40 + i * 5 + r() * 3, 0, 352 + r() * 14), { seed: 8 }); W.scene.add(fg.group);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uExposure: 1.15, uBloom: 0.3, uHalation: 0.35 }),
    update(t) {
      const { s, fs } = B.step(t, camera);
      const jolt = fs.burn === null ? 0 : 0.5 * Math.exp(-Math.max(0, s - 1.8) / 1.5);
      placeCamera(camera, ctx, V3(215, 1.75, 420), V3(160, 30 - 10 * smoothstep(8, 13, s), 18), { focal: 24, shake: 0.2, shakeFreq: 0.6, t, seed: 3103, jolt, joltFreq: 7 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HA4: the fire from the side (16 s) ----------------
export async function HA4(ctx) {
  const W = lakehurst(ctx, { mode: 'night', crowd: false });
  const B = burningShip(ctx, W, { s0: 1.5 });
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uExposure: 1.1, uBloom: 0.3, uHalation: 0.35 }),
    update(t) {
      const { s } = B.step(t, camera); const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(150 - 40 * k, 6, 330 - 40 * k), V3(160, 36 - 18 * smoothstep(8, 14, s), 20), { focal: 26, shake: 0.18, shakeFreq: 0.5, t, seed: 3104 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HA5: the burning wreck on the field, people running (16 s) ----------------
export async function HA5(ctx) {
  const W = lakehurst(ctx, { mode: 'night', crowd: false });
  const B = burningShip(ctx, W, { s0: 13 });
  const run = makeCrowd(60, (i, r) => V3(60 + r() * 200, 0, 70 + r() * 30), { seed: 21, colors: [[0.1, 0.11, 0.16], [0.7, 0.7, 0.68], [0.15, 0.12, 0.1]] }); W.scene.add(run.group);
  const sp = run.pos.map((p, i) => ({ v: 3 + (i % 5) * 0.6, dir: i % 3 === 0 ? -1 : 1 }));
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uExposure: 1.1, uBloom: 0.28, uHalation: 0.3 }),
    update(t) {
      B.step(t, camera);
      run.set((i, p) => V3(p.x + Math.sin(i) * 0.5 * t, Math.abs(Math.sin(t * 9 + i)) * 0.08, p.z + sp[i].dir * sp[i].v * t * (i % 3 === 0 ? -0.6 : 1) * -1));
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(260 - 60 * k, 2.2, 230), V3(150 - 20 * k, 10, 20), { focal: 26, shake: 0.2, shakeFreq: 0.6, t, seed: 3105 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HA6: people jump from the windows as the burning ship nears the ground (14 s) ----------------
export async function HA6(ctx) {
  const W = lakehurst(ctx, { mode: 'night', crowd: false });
  const B = burningShip(ctx, W, { s0: 6.8, smoke: false });
  const jumpers = makeCrowd(12, (i, r) => V3(0, -100, 0), { seed: 31, colors: [[0.12, 0.1, 0.09], [0.5, 0.46, 0.4], [0.2, 0.2, 0.24]] }); W.scene.add(jumpers.group);
  const jt = [1.0, 1.6, 2.1, 2.9, 3.4, 4.0, 4.6, 5.5, 6.2, 7.0, 8.1, 9.0];
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uExposure: 1.15, uBloom: 0.3, uHalation: 0.35 }),
    update(t) {
      const { fs } = B.step(t, camera);
      const A = B.A;
      jumpers.set((i, p) => {
        const x = A.L * (0.13 + 0.008 * i), side = i % 2 ? 1 : -1;
        const win = A.toWorld(V3(x, -A.R * 0.75 * fs.squash, side * A.R * 0.5));
        const dt = t - jt[i]; if (dt < 0) return V3(0, -100, 0);
        const g = Math.max(0, win.y - 0.5 * 9.81 * dt * dt);
        const land = Math.sqrt(2 * Math.max(0, win.y) / 9.81);
        return g > 0 ? V3(win.x, g - 1.7, win.z + side * dt * 1.5) : V3(win.x + (dt - land) * 4, 0, win.z + side * (land * 1.5 + (dt - land) * 3));
      });
      const win = A.toWorld(V3(A.L * 0.17, -A.R * 0.75 * fs.squash, A.R * 0.5));
      placeCamera(camera, ctx, V3(70, 1.8, 95), win.clone().add(V3(0, -win.y * 0.45, 0)), { focal: 24, shake: 0.22, shakeFreq: 0.6, t, seed: 3106 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HA7: the next morning – the bare frame on the field (16 s) ----------------
export async function HA7(ctx) {
  const W = lakehurst(ctx, { mode: 'morning' });
  const A = makeAirship({ lights: 0, name: null }); W.scene.add(A.group);
  const fs = fireState(18); fs.glow = 0; poseFire(A, fs); A.setBurn(200); A.showCover(false);
  A.engines.forEach(e => e.visible = false); A.props.forEach(p => p.visible = false);
  A.mats.frameM.color.setRGB(0.12, 0.1, 0.09); A.mats.frameM.metalness = 0.3; A.mats.frameM.roughness = 0.9;
  A.inner.children.forEach(c => { if (c !== A.frameMesh) c.visible = false; });
  // guards and a few onlookers
  const ppl = makeCrowd(70, (i, r) => V3(40 + r() * 260, 0, 60 + r() * 40), { seed: 41 }); W.scene.add(ppl.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uLookSat: 0.45, uExposure: 1.0 }),
    update(t) {
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(330 - 80 * k, 9 + 10 * k, 170 - 30 * k), V3(150, 6, 15), { focal: 30, shake: 0.06, shakeFreq: 0.25, t, seed: 3107 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HJ1: thunderclouds; the airship circles (16 s) ----------------
export async function HJ1(ctx) {
  const W = lakehurst(ctx, { mode: 'storm', crowd: false, extent: 600 });
  const A = makeAirship({ lights: 1 }); W.scene.add(A.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  const flash = new THREE.DirectionalLight(new THREE.Color(0.7, 0.75, 1), 0); flash.position.set(-500, 900, -800); W.scene.add(flash);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uLookSat: 0.55 }),
    update(t) {
      const a = -0.7 + t * 0.035, Rr = 700;
      A.group.position.set(Math.cos(a) * Rr - 200, 220, Math.sin(a) * Rr); A.group.rotation.set(0, -a, -0.05);
      A.spin(t, 700);
      const f = Math.max(0, Math.exp(-Math.abs(t - 5.2) * 14) + 0.6 * Math.exp(-Math.abs(t - 5.45) * 18) + 0.8 * Math.exp(-Math.abs(t - 12.3) * 14));
      flash.intensity = f * 6; W.lights.hemi.intensity = 0.9 + f * 3;
      placeCamera(camera, ctx, V3(380, 3, 220), A.group.position.clone().add(V3(60, 40, 0)), { focal: 28, shake: 0.1, shakeFreq: 0.3, t, seed: 3108 });
      return Object.assign(dcam(ctx, camera) || {}, { look: { uExposure: 1.0 + f * 1.5 } });
    } };
}
// ---------------- HJ2: the landing ropes drop; the ground crew run to them (16 s) ----------------
export async function HJ2(ctx) {
  const W = lakehurst(ctx, { mode: 'dusk' });
  const A = makeAirship({ lights: 1 }); W.scene.add(A.group);
  A.group.position.set(150, 58, 20); A.group.rotation.set(0, Math.PI, 0); A.group.updateMatrixWorld(true);
  const ropeM = lit([0.35, 0.3, 0.22], 1, 0, 'hjrope');
  const ropes = [1, -1].map(s => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1, 5), ropeM); m.geometry.translate(0, -0.5, 0); W.scene.add(m); return { m, s }; });
  // water ballast pouring from the nose
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 0.5, 0.52) }), 400); W.scene.add(drops);
  const rnd = mulberry32(55), dp = [...Array(400)].map(() => ({ t0: 1 + rnd() * 3.5, dx: (rnd() - 0.5) * 3, dz: (rnd() - 0.5) * 3 }));
  // the crew runs from the two lines towards the ropes' ends
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  const M = new THREE.Matrix4();
  return { scene: W.scene, camera, look: LK_LOOK,
    update(t) {
      A.spin(t, 120);
      const nose = A.toWorld(V3(A.L / 2 - 6, -A.R * 0.6, 0));
      ropes.forEach(({ m, s }) => { const len = clamp((t - 5) * 18, 0.01, nose.y); m.position.copy(nose).add(V3(0, 0, s * 2)); m.scale.y = len; m.rotation.z = 0.04 * Math.sin(t * 2 + s); });
      dp.forEach((d, i) => { const dt = t - d.t0; const y = dt > 0 ? nose.y - 0.5 * 9.81 * dt * dt : -100; M.makeTranslation(nose.x + 20 + d.dx, y < 0 ? -100 : y, nose.z + d.dz); drops.setMatrixAt(i, M); }); drops.instanceMatrix.needsUpdate = true;
      W.crew.set((i, p) => { const k = smoothstep(6, 13, t + (i % 7) * 0.1); const tgt = V3(nose.x + (i % 2 ? 1 : -1) * (3 + (i % 23)), 0, nose.z + (i % 2 ? 2 : -2) + ((i >> 1) % 9) * 0.8); return p.clone().lerp(tgt, k * 0.85).add(V3(0, Math.abs(Math.sin(t * 9 + i)) * 0.1 * (k > 0 && k < 1 ? 1 : 0), 0)); });
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(-75 + 15 * k, 2, 60 - 10 * k), nose.clone().add(V3(0, -18 - 8 * k, 0)), { focal: 24, shake: 0.12, shakeFreq: 0.4, t, seed: 3109 });
      return dcam(ctx, camera) || {};
    } };
}
