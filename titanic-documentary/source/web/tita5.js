// TITANIC – the cutaway, the water, the rescue and the wreck.
// TD1 cutaway: water fills five forward compartments and spills over the bulkheads; TD2 people in the freezing water,
// one lifeboat rows back; TD3 dawn: the Carpathia among the icebergs, lifeboats rowing to her; TD4 the Carpathia
// racing through the night; TD5 the Californian stopped in the ice, rockets on the horizon; TD6 the wreck on the
// seabed under a submersible's lights; TD7 the empty sea at dawn.
import * as THREE from 'three';
import { patchMaterial, ATM } from './lib/atmos.js';
import { makeTitanic, halfW, TI } from './lib/titanic.js';
import { nightSea, SEA_X } from './tita.js';
import { makeIceberg } from './tita2.js';
import { daySea } from './tita3.js';
import { sunDir } from './lib/daysky.js';
import { easeInOutSine, smoothstep, clamp, mulberry32 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam, MARCH_SKY } from './fuku1.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lit = (c, r = 0.8, m = 0, key = 'td', extra = {}) => patchMaterial(new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(...c), roughness: r, metalness: m }, extra)), { key });
const NIGHT = { uExposure: 1.7, uLookPow: 1.15, uLookSat: 0.85, uBloom: 0.35, uHalation: 0.3, uVignette: 0.7, uGrain: 0.07, uShadowTint: [0.9, 0.97, 1.1], uHighTint: [1.08, 1.0, 0.9] };

// a smaller liner made from the Titanic model: one Cunard funnel (red, black top), shorter and narrower
export function makeCarpathia(lights = 1) {
  const T = makeTitanic({ lights, seed: 1903 });
  T.funnels.forEach((f, i) => { if (i) f.visible = false; else { f.position.x = 0; f.scale.set(1.1, 1.25, 1.1); f.children.forEach(c => { if (c.material && c.material.color && c.material.color.r > 0.5) c.material = lit([0.72, 0.25, 0.08], 0.6, 0, 'tdcunard'); }); } });
  T.boats.forEach((b, i) => { if (i % 2) b.g.visible = false; });
  T.group.scale.set(165 / 269, 0.82, 19.5 / 28); return T;
}

// ---------------- TD1: the cutaway, the compartments flood (18 s) ----------------
export async function TD1(ctx) {
  const scene = new THREE.Scene();
  ATM.uFogColor.value.setRGB(0, 0, 0); ATM.uFogDensity.value = 0; ATM.uFogHeight.value = 1e6; ATM.uFogBase.value = -9000; ATM.uGlowCol.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  const back = new THREE.Mesh(new THREE.SphereGeometry(900, 24, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.01, 0.014, 0.022), side: THREE.BackSide })); scene.add(back);
  const g = new THREE.Group(); scene.add(g);
  // the hull in profile: an extruded silhouette of the side, cut open; bulkheads; decks
  const top = (x) => TI.DECK + (x > 90 ? (x - 90) * 0.05 : 0), keel = (x) => -TI.draft + (x > 126 ? (x - 126) * 0.9 : 0) + (x < -120 ? (-120 - x) * 0.55 : 0);
  const sh = new THREE.Shape(); const N = 90;
  for (let i = 0; i <= N; i++) { const x = TI.XS + TI.L * i / N; i ? sh.lineTo(x, keel(x)) : sh.moveTo(x, keel(x)); }
  for (let i = N; i >= 0; i--) { const x = TI.XS + TI.L * i / N; sh.lineTo(x, top(x) + 8.5); }
  const hullM = lit([0.32, 0.34, 0.36], 0.7, 0.2, 'tdhull', { side: THREE.DoubleSide });
  const back2 = new THREE.Mesh(new THREE.ShapeGeometry(sh), lit([0.16, 0.17, 0.18], 0.9, 0, 'tdinner')); back2.position.z = -10; g.add(back2);
  const outline = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false }), hullM); outline.position.z = -11; g.add(outline);
  const cutM = lit([0.85, 0.42, 0.18], 0.6, 0, 'tdcut');
  // 15 bulkheads -> 16 compartments; numbered from the bow
  const BH = [120, 108, 96, 84, 72, 58, 44, 30, 16, 2, -12, -26, -40, -56, -72];
  BH.forEach((x, i) => { const h = i < 2 ? 12 : i < 6 ? 9 : 11; const b = new THREE.Mesh(new THREE.BoxGeometry(0.6, h + TI.draft, 20), cutM); b.position.set(x, -TI.draft + (h + TI.draft) / 2, -1); g.add(b); });
  for (const y of [-2, 3, 7.5]) { const d = new THREE.Mesh(new THREE.BoxGeometry(260, 0.3, 20), lit([0.4, 0.4, 0.42], 0.8, 0, 'tddeck')); d.position.set(-3, y, -1); g.add(d); }
  // the waterline outside, and the water inside each flooding compartment
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(500, 60), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.02, 0.06, 0.12), transparent: true, opacity: 0.45, depthWrite: false })); sea.position.set(0, -30, 6); scene.add(sea);
  const waterM = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.1, 0.35, 0.65), roughness: 0.2, transparent: true, opacity: 0.75, emissive: new THREE.Color(0.02, 0.08, 0.18), depthWrite: false });
  const comps = [[126, 120], [120, 108], [108, 96], [96, 84], [84, 72], [72, 58]].map(([a, b], i) => { const w = new THREE.Mesh(new THREE.BoxGeometry(a - b - 0.7, 1, 19), waterM); w.position.set((a + b) / 2, 0, -1); g.add(w); return { w, i, a, b }; });
  // the gash: a dashed line of small openings along the starboard side, low on the hull
  const gash = new THREE.Mesh(new THREE.BoxGeometry(90, 0.25, 0.3), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.6, 2.2) })); gash.position.set(80, -6.5, 9.5); g.add(gash);
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.6, 0.65, 0.75), new THREE.Color(0.1, 0.1, 0.1), 0.9));
  const key = new THREE.DirectionalLight(new THREE.Color(1, 0.97, 0.9), 1.6); key.position.set(40, 80, 120); scene.add(key);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 3000);
  return { scene, camera, look: { uExposure: 1.0, uLookPow: 1.15, uLookSat: 0.9, uBloom: 0.15, uHalation: 0.12, uVignette: 0.6, uGrain: 0.04 },
    update(t) {
      const pitch = 0.07 * smoothstep(4, 18, t); g.rotation.z = -pitch; g.position.y = -3 * smoothstep(4, 18, t);
      comps.forEach(({ w, i }) => {
        // compartments 1-5 fill fast from the gash; the sixth fills as water spills over the top of bulkhead 5
        const tf = i < 5 ? smoothstep(1 + i * 0.6, 9 + i * 1.2, t) : smoothstep(12, 18, t);
        const lvl = (i < 2 ? 12 : i < 5 ? 9 : 11) + TI.draft; const h = Math.max(0.05, tf * lvl);
        w.scale.y = h; w.position.y = -TI.draft + h / 2;
      });
      gash.material.color.setRGB(3 * (0.5 + 0.5 * Math.sin(t * 6)), 2.6 * (0.5 + 0.5 * Math.sin(t * 6)), 2.2);
      const k = easeInOutSine(t / 18);
      placeCamera(camera, ctx, V3(120 - 60 * k, 6, 150 - 40 * k), V3(80 - 40 * k, -2, -1), { focal: 28, shake: 0.03, shakeFreq: 0.2, t, seed: 9401 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TD2: the freezing water; one boat rows back (16 s) ----------------
export async function TD2(ctx) {
  const { scene, ship } = nightSea(ctx, { lights: 0 }); ship.group.visible = false;
  const rnd = mulberry32(12);
  // people in white cork lifejackets and floating wreckage
  const jacket = new THREE.InstancedMesh(new THREE.SphereGeometry(0.32, 8, 6), lit([0.75, 0.74, 0.68], 0.9, 0, 'tdjacket'), 260);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 8, 6), lit([0.4, 0.3, 0.25], 0.8, 0, 'tdhead'), 260);
  const deb = new THREE.InstancedMesh(new THREE.BoxGeometry(1.6, 0.12, 0.5), lit([0.35, 0.26, 0.17], 0.9, 0, 'tddebris'), 160);
  const P = Array.from({ length: 260 }, () => ({ x: SEA_X + (rnd() - 0.5) * 160, z: (rnd() - 0.5) * 160, ph: rnd() * 6 })), D = Array.from({ length: 160 }, () => ({ x: SEA_X + (rnd() - 0.5) * 200, z: (rnd() - 0.5) * 200, r: rnd() * 6 }));
  scene.add(jacket, head, deb); [jacket, head, deb].forEach(m => { m.frustumCulled = false; });
  // the lifeboat with rowers and a lantern
  const boat = new THREE.Group(); scene.add(boat);
  const bh = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8), lit([0.85, 0.85, 0.8], 0.6, 0, 'tdboat')); bh.scale.set(4.5, 0.9, 1.1); boat.add(bh);
  for (let k = 0; k < 8; k++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.9, 6), lit([0.08, 0.08, 0.09], 0.9, 0, 'tdrower')); p.position.set(-3 + k * 0.85, 0.8, (k % 2 ? 0.4 : -0.4)); boat.add(p); }
  const lan = new THREE.PointLight(new THREE.Color(1, 0.75, 0.45), 40, 40, 1.6); lan.position.set(3.6, 1.8, 0); boat.add(lan);
  const lb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(8, 6, 3.5) })); lb.position.copy(lan.position); boat.add(lb);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = V3(1, 1, 1);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.2, 20000);
  return { scene, camera, look: Object.assign({}, NIGHT, { uExposure: 2.1 }),
    update(t) {
      P.forEach((p, i) => { const y = 0.05 + 0.08 * Math.sin(t * 0.8 + p.ph); M.makeTranslation(p.x, y, p.z); jacket.setMatrixAt(i, M); M.makeTranslation(p.x, y + 0.38, p.z); head.setMatrixAt(i, M); });
      D.forEach((d, i) => { E.set(0, d.r + t * 0.02, 0.05 * Math.sin(t + d.r)); Q.setFromEuler(E); M.compose(V3(d.x, 0.05, d.z), Q, S); deb.setMatrixAt(i, M); });
      jacket.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = deb.instanceMatrix.needsUpdate = true;
      boat.position.set(SEA_X - 40 + 2.2 * t, 0.2, 60 - 1.5 * t); boat.rotation.y = -0.6; boat.rotation.z = 0.03 * Math.sin(t * 0.9);
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(SEA_X - 90 + 20 * k, 2.2, 95 - 10 * k), V3(SEA_X - 10, 0, 20), { focal: 30, shake: 0.18, shakeFreq: 0.3, t, seed: 9402 });
      return dcam(ctx, camera) || {};
    } };
}
const DAWN_SKY = { uZenith: [0.12, 0.18, 0.32], uHorizon: [0.85, 0.6, 0.45], uCloudBright: [1.2, 0.95, 0.8], uCloudShade: [0.3, 0.28, 0.35], uCloudCover: 0.3, uCloudScale: 1.2, uSunCol: [1.4, 0.9, 0.6] };
function bergs(scene, n, seed, area) {
  const r = mulberry32(seed);
  for (let i = 0; i < n; i++) { const b = makeIceberg(seed + i, 0.25 + r() * 0.9); b.position.set(area[0] + r() * (area[1] - area[0]), 2, area[2] + r() * (area[3] - area[2])); b.rotation.y = r() * 6; scene.add(b); }
}
// ---------------- TD3: dawn, the Carpathia among the icebergs (16 s) ----------------
export async function TD3(ctx) {
  const W = daySea(ctx, { sun: sunDir(80, 4), sky: DAWN_SKY, fog: 0.00025, fogColor: [0.75, 0.62, 0.55], ship: false });
  const { scene } = W; const C = makeCarpathia(0); C.group.position.set(SEA_X + 120, 0, -120); C.group.rotation.y = 0.35; scene.add(C.group);
  bergs(scene, 16, 40, [SEA_X - 900, SEA_X + 1200, -1500, -300]);
  const bm = lit([0.86, 0.86, 0.8], 0.6, 0, 'tdboat2');
  const boats = [0, 1, 2].map(i => { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8), bm); b.scale.set(4.5, 0.9, 1.1); scene.add(b); return b; });
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  return { scene, camera, look: { uExposure: 1.05, uLookPow: 1.2, uLookSat: 0.95, uBloom: 0.1, uHalation: 0.12, uVignette: 0.55, uGrain: 0.05, uHighTint: [1.08, 1.0, 0.9] },
    update(t) {
      boats.forEach((b, i) => { b.position.set(SEA_X - 30 + i * 40 + 3 * t, 0.2, 40 - i * 30 - 4 * t); b.rotation.y = -0.9; });
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(SEA_X - 120 + 30 * k, 3.5, 140 - 20 * k), V3(SEA_X + 80, 12, -100), { focal: 30, shake: 0.12, shakeFreq: 0.3, t, seed: 9403 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TD4: the Carpathia racing through the night (14 s) ----------------
export async function TD4(ctx) {
  const { scene, ship } = nightSea(ctx); ship.group.visible = false;
  const C = makeCarpathia(1); scene.add(C.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  return { scene, camera, look: NIGHT,
    update(t) {
      const z = 120 - 8.7 * t; C.group.position.set(SEA_X, 0, z); C.group.rotation.set(0, Math.PI / 2, 0); C.group.rotateX(0.015 * Math.sin(t * 0.8));
      placeCamera(camera, ctx, V3(SEA_X - 70, 4, z - 160), V3(SEA_X, 10, z - 20), { focal: 26, shake: 0.2, shakeFreq: 0.35, t, seed: 9404 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TD5: the Californian stopped in the ice; rockets on the horizon (16 s) ----------------
export async function TD5(ctx) {
  const { scene, ship } = nightSea(ctx, { lights: 0.35 }); ship.group.visible = false;
  const C = makeCarpathia(0.5); C.group.position.set(SEA_X, 0, 0); C.group.rotation.y = 0.4; scene.add(C.group);
  // field ice: flat floes all around
  const r = mulberry32(9), floes = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.5, 7), lit([0.7, 0.75, 0.8], 0.6, 0, 'tdfloe'), 500), M = new THREE.Matrix4();
  for (let i = 0; i < 500; i++) { const s = 2 + r() * 9; M.compose(V3(SEA_X + (r() - 0.5) * 900, 0.1, (r() - 0.5) * 900), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, r() * 6, 0)), V3(s, 1, s * (0.5 + r()))); floes.setMatrixAt(i, M); }
  scene.add(floes);
  // a far white burst low over the horizon, twice
  const fl = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 9, 8.5) })); scene.add(fl);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  return { scene, camera, look: Object.assign({}, NIGHT, { uExposure: 2.0 }),
    update(t) {
      const a = [4, 11].map(t0 => t - t0).find(a => a > 0 && a < 2.2);
      fl.visible = a !== undefined; if (fl.visible) { fl.position.set(SEA_X - 1900, 40 + 30 * a, -2800); fl.scale.setScalar(5 * (1 - a / 2.2)); }
      placeCamera(camera, ctx, V3(SEA_X + 95, 11, 125), V3(SEA_X - 1500, 35, -2200), { focal: 32, shake: 0.06, shakeFreq: 0.2, t, seed: 9405 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TD6: the wreck on the seabed (18 s) ----------------
export async function TD6(ctx) {
  const scene = new THREE.Scene();
  ATM.uFogColor.value.setRGB(0.002, 0.01, 0.014); ATM.uFogDensity.value = 0.045; ATM.uFogHeight.value = 1e6; ATM.uFogBase.value = -9000; ATM.uGlowCol.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  const T = makeTitanic({ lights: 0 });
  // the bow section only, rusted, half buried in silt and tilted a little
  const rust = lit([0.2, 0.09, 0.045], 0.95, 0.1, "tdrust"), rustD = lit([0.13, 0.06, 0.035], 1, 0, "tdrust2");
  T.group.traverse(o => { if (o.isMesh || o.isInstancedMesh) { o.material = (o.position.y > TI.DECK + 0.5 ? rustD : rust); } });
  T.boats.forEach(b => { b.g.visible = false; }); T.funnels.forEach(f => { f.visible = false; }); T.masts[1].visible = false;
  const clip = new THREE.Plane(V3(1, 0, 0), 20); [rust, rustD].forEach(m => { m.clippingPlanes = [clip]; m.side = THREE.DoubleSide; });
  T.group.position.set(0, -6, 0); T.group.rotation.set(0.04, 0, -0.03); T.masts[0].rotation.z = 0.5; scene.add(T.group);
  // rusticles hanging from the rails and the hull
  const r = mulberry32(21), rc = new THREE.InstancedMesh(new THREE.ConeGeometry(0.12, 1, 5), lit([0.2, 0.08, 0.04], 1, 0, 'tdrusticle'), 600), M = new THREE.Matrix4();
  for (let i = 0; i < 600; i++) { const x = -15 + r() * 145, s = r() < 0.5 ? 1 : -1; M.compose(V3(x, TI.DECK - 2.5 - r() * 3, s * (halfW(x) + 0.05)), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, 0, 0)), V3(1, 0.4 + r() * 1.6, 1)); rc.setMatrixAt(i, M); }
  T.group.add(rc);
  const silt = new THREE.Mesh(new THREE.PlaneGeometry(800, 800, 80, 80), lit([0.22, 0.2, 0.16], 1, 0, 'tdsilt')); silt.rotation.x = -Math.PI / 2; silt.position.y = -8; scene.add(silt);
  // the submersible's lights and drifting marine snow
  const spot = new THREE.SpotLight(new THREE.Color(0.85, 0.95, 1.0), 4000, 120, 0.42, 0.6, 1.4); scene.add(spot, spot.target);
  const spot2 = new THREE.SpotLight(new THREE.Color(0.85, 0.95, 1.0), 2500, 100, 0.35, 0.6, 1.4); scene.add(spot2, spot2.target);
  const snow = new THREE.InstancedMesh(new THREE.SphereGeometry(0.015, 4, 3), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.18, 0.2, 0.18) }), 1500); snow.frustumCulled = false; scene.add(snow);
  const sn = Array.from({ length: 1500 }, () => V3(r() * 60 - 30, r() * 30 - 15, r() * 60 - 30));
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.02, 0.05, 0.06), new THREE.Color(0, 0, 0), 0.4));
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.2, 400);
  return { scene, camera, look: { uExposure: 1.3, uLookPow: 1.2, uLookSat: 0.8, uBloom: 0.25, uHalation: 0.2, uVignette: 0.8, uGrain: 0.09, uShadowTint: [0.85, 1.0, 1.05] },
    update(t) {
      const k = easeInOutSine(t / 18);
      const eye = V3(175 - 35 * k, 16 - 4 * k, 40 - 22 * k), tgt = V3(118 - 20 * k, 6, 0);
      placeCamera(camera, ctx, eye, tgt, { focal: 24, shake: 0.25, shakeFreq: 0.2, t, seed: 9406 });
      spot.position.copy(eye).add(V3(0, -1.5, 2)); spot.target.position.copy(tgt); spot2.position.copy(eye).add(V3(0, -1.5, -2)); spot2.target.position.copy(tgt).add(V3(-10, 2, 0));
      sn.forEach((p, i) => { M.makeTranslation(eye.x + p.x, eye.y + ((p.y - t * 0.3) % 15 + 15) % 15 - 7.5, eye.z + p.z); snow.setMatrixAt(i, M); }); snow.instanceMatrix.needsUpdate = true;
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TD7: the empty sea at dawn (16 s) ----------------
export async function TD7(ctx) {
  const { scene } = daySea(ctx, { sun: sunDir(80, 3), sky: DAWN_SKY, fog: 0.0002, fogColor: [0.75, 0.62, 0.55], ship: false });
  bergs(scene, 5, 70, [SEA_X - 1500, SEA_X + 1500, -2500, -1200]);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  return { scene, camera, look: { uExposure: 1.0, uLookPow: 1.2, uLookSat: 0.95, uBloom: 0.12, uHalation: 0.12, uVignette: 0.55, uGrain: 0.05, uHighTint: [1.08, 1.0, 0.9] },
    update(t) {
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(SEA_X, 3 + 25 * k, 200 - 40 * k), V3(SEA_X + 100, 8, -800), { focal: 30, shake: 0.06, shakeFreq: 0.2, t, seed: 9407 });
      return dcam(ctx, camera) || {};
    } };
}
