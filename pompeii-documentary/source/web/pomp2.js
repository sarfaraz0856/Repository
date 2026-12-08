// POMPEII – shots, part 1: the living town (cold open, chapters 1–4).
import * as THREE from 'three';
import { smoothstep, lerp, easeInOutSine, clamp, mulberry32 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { pompeiiWorld, V3, VTOP, VES, FORUM, AMPHI, TOWN, MAIN_Z, MAIN_X, coastX, terrainH, lit, glow, makeRomans, SUMMER_SKY, inTown, STREETS_X, STREETS_Z, eruptionFX, columnPlumes } from './lib/pompeii.js';
import { streetSet, bakerySet, roomSet, makeGalley, makeWalkers, makeDog } from './lib/pmprops.js';
import { dcam } from './pomp1.js';

// ---------- moods ----------
export const SKIES = {
  day: SUMMER_SKY,
  morning: Object.assign({}, SUMMER_SKY, { uZenith: [0.1, 0.18, 0.38], uHorizon: [0.66, 0.6, 0.52], uDawn: [0.5, 0.28, 0.1], uDawnPow: 4, uSunCol: [1.4, 1.0, 0.65], uCloudCover: 0.3 }),
  haze: Object.assign({}, SUMMER_SKY, { uZenith: [0.12, 0.16, 0.26], uHorizon: [0.5, 0.47, 0.42], uCloudCover: 0.35, uSunCol: [1.2, 0.95, 0.7] }),
  ash: { uZenith: [0.03, 0.026, 0.022], uHorizon: [0.14, 0.11, 0.08], uDawn: [0.12, 0.06, 0.02], uDawnPow: 2, uCloudBright: [0.16, 0.13, 0.1], uCloudShade: [0.04, 0.035, 0.03], uCloudCover: 0.85, uCloudScale: 1.0, uSunCol: [0.4, 0.22, 0.1], uSunDisk: 0 },
  night: { uZenith: [0.004, 0.005, 0.008], uHorizon: [0.014, 0.013, 0.013], uDawn: [0, 0, 0], uCloudBright: [0.02, 0.018, 0.017], uCloudShade: [0.005, 0.005, 0.006], uCloudCover: 0.7, uSunCol: [0, 0, 0], uSunDisk: 0 },
  dawn: { uZenith: [0.1, 0.1, 0.11], uHorizon: [0.3, 0.27, 0.24], uDawn: [0.2, 0.12, 0.06], uDawnPow: 3, uCloudBright: [0.34, 0.31, 0.28], uCloudShade: [0.12, 0.11, 0.1], uCloudCover: 0.9, uSunCol: [0.5, 0.35, 0.2], uSunDisk: 0 },
  overcast: { uZenith: [0.22, 0.24, 0.27], uHorizon: [0.5, 0.5, 0.5], uDawn: [0, 0, 0], uCloudBright: [0.62, 0.62, 0.62], uCloudShade: [0.3, 0.31, 0.33], uCloudCover: 0.85, uSunCol: [0.4, 0.4, 0.4], uSunDisk: 0 },
};
export const MODES = {
  day: { w: { sun: [140, 35] }, look: { uExposure: 1.0, uLookPow: 1.15, uLookSat: 0.92, uBloom: 0.05, uHalation: 0.05, uVignette: 0.45, uGrain: 0.045, uHighTint: [1.04, 1.0, 0.94] } },
  morning: { w: { sun: [95, 12], sky: SKIES.morning, sunCol: [1.0, 0.72, 0.45], sunI: 3.6, skyCol: [0.42, 0.45, 0.55], fog: [0.62, 0.58, 0.55], density: 0.00005, glowCol: [0.6, 0.35, 0.15] },
    look: { uExposure: 1.05, uLookPow: 1.15, uLookSat: 0.95, uBloom: 0.07, uHalation: 0.08, uVignette: 0.5, uGrain: 0.045, uHighTint: [1.06, 1.0, 0.9] } },
  haze: { w: { sun: [200, 40], sky: SKIES.haze, sunCol: [1.0, 0.85, 0.65], sunI: 3.4, fog: [0.5, 0.47, 0.42], density: 0.00006, glowCol: [0.4, 0.3, 0.2] },
    look: { uExposure: 1.0, uLookPow: 1.18, uLookSat: 0.85, uBloom: 0.05, uHalation: 0.05, uVignette: 0.5, uGrain: 0.05, uHighTint: [1.05, 1.0, 0.92] } },
  ash: { w: { sun: [230, 25], sky: SKIES.ash, sunCol: [0.9, 0.55, 0.3], sunI: 0.45, skyCol: [0.16, 0.13, 0.1], hemiI: 0.7, fog: [0.07, 0.058, 0.046], density: 0.0005, fogH: 5000, glowCol: [0.05, 0.03, 0.01] },
    look: { uExposure: 1.5, uLookPow: 1.25, uLookSat: 0.7, uBloom: 0.08, uHalation: 0.1, uVignette: 0.6, uGrain: 0.06, uHighTint: [1.08, 1.0, 0.88] } },
  night: { w: { sun: [250, 30], sky: SKIES.night, sunCol: [0.5, 0.55, 0.7], sunI: 0.06, skyCol: [0.05, 0.05, 0.06], hemiI: 0.3, fog: [0.008, 0.007, 0.007], density: 0.00012, fogH: 3000, glowCol: [0, 0, 0] },
    look: { uExposure: 1.4, uLookPow: 1.3, uLookSat: 0.85, uBloom: 0.12, uHalation: 0.16, uVignette: 0.65, uGrain: 0.065, uHighTint: [1.05, 1.0, 0.95] } },
  dawn: { w: { sun: [100, 8], sky: SKIES.dawn, sunCol: [0.7, 0.5, 0.35], sunI: 0.5, skyCol: [0.3, 0.29, 0.28], hemiI: 0.9, fog: [0.22, 0.2, 0.18], density: 0.0003, fogH: 3000, glowCol: [0.1, 0.06, 0.03] },
    look: { uExposure: 1.25, uLookPow: 1.2, uLookSat: 0.6, uBloom: 0.06, uHalation: 0.08, uVignette: 0.55, uGrain: 0.055, uHighTint: [1.04, 1.0, 0.95] } },
  overcast: { w: { sun: [160, 40], sky: SKIES.overcast, sunCol: [0.8, 0.8, 0.8], sunI: 0.9, skyCol: [0.5, 0.52, 0.55], hemiI: 1.3, fog: [0.45, 0.46, 0.47], density: 0.00008, glowCol: [0, 0, 0] },
    look: { uExposure: 1.1, uLookPow: 1.15, uLookSat: 0.75, uBloom: 0.04, uHalation: 0.04, uVignette: 0.45, uGrain: 0.05, uHighTint: [1.0, 1.0, 1.0] } },
};
export function world(ctx, mode, o = {}) { return pompeiiWorld(ctx, Object.assign({}, MODES[mode].w, o)); }
export const look = (mode, o = {}) => Object.assign({}, MODES[mode].look, o);
// camera move between two pose pairs over D seconds
export function move(camera, ctx, t, D, p0, p1, a0, a1, o = {}) {
  const k = o.linear ? clamp(t / D, 0, 1) : easeInOutSine(t / D);
  placeCamera(camera, ctx, p0.clone().lerp(p1, k), a0.clone().lerp(a1, k), Object.assign({ focal: 28, t, shake: 0.25, shakeFreq: 0.35 }, o));
}
export const ret = (ctx, camera, o = {}) => dcam(ctx, camera) || o;

// people walking along the street set
function streetPeople(scene, n, { seed = 3, len = 140, spread = 2.6, run = 0, armsUp = 0, y = 0 } = {}) {
  const W = makeWalkers(n, { seed }); scene.add(W.group);
  const rnd = mulberry32(seed + 1);
  const P = Array.from({ length: n }, () => ({ x: (rnd() < 0.5 ? -1 : 1) * (rnd() < 0.7 ? 1.5 + rnd() * spread * 0.4 : 4 + rnd() * 0.4), z: (rnd() - 0.5) * len, dir: rnd() < 0.5 ? -1 : 1, v: 1.1 + rnd() * 0.4, stand: rnd() < 0.2 }));
  return (t, o = {}) => {
    const r = o.run ?? run;
    P.forEach((p, i) => {
      const v = p.stand && !r ? 0 : p.v * (1 + r * 1.6); let z = p.z + p.dir * v * t; z = ((z + len / 2) % len + len) % len - len / 2;
      const yy = (p.x > 3.2 || p.x < -3.2 ? 0.36 : 0) + (o.y ?? y);
      W.set(i, V3(p.x, yy, z), p.dir > 0 ? 0 : Math.PI, v > 0 ? 1 : 0, t * v * 3.4 + i, { armsUp: o.armsUp ?? armsUp, lean: r * 0.25 });
    });
    W.commit();
  };
}

// ---------------- the cold open: the sleeping dog on a doorstep at dawn ----------------
export async function PA5(ctx) {
  const W = world(ctx, 'morning', { town: false, extent: 60 }); const { scene, camera } = W;
  const st = streetSet({ seed: 6 }); scene.add(st);
  const u = st.userData.units.find(q => q.kind === 'door' && q.sx === 1 && q.zc > 0) || st.userData.units[3];
  const dog = makeDog(); dog.position.set(4.35, 0.36, u.zc); dog.rotation.y = 2.6; scene.add(dog);
  const ppl = streetPeople(scene, 3, { seed: 12, len: 160 });
  return {
    scene, camera, look: look('morning'),
    update(t) {
      ppl(t);
      dog.scale.y = 1 + Math.sin(t * 1.7) * 0.015;
      move(camera, ctx, t, 10, V3(2.2, 0.9, u.zc + 3.4), V3(2.7, 0.75, u.zc + 2.2), V3(4.3, 0.55, u.zc), V3(4.35, 0.45, u.zc), { focal: 32 });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 1: the town from the air ----------------
export async function PA1(ctx) {
  const W = world(ctx, 'morning', { extent: 1200 }); const { scene, camera } = W;
  return {
    scene, camera, look: look('morning'),
    update(t) {
      move(camera, ctx, t, 16, V3(1500, 330, 1250), V3(1050, 250, 820), V3(-700, 200, -1500), V3(-1500, 450, -3600), { focal: 30 });
      return ret(ctx, camera);
    },
  };
}
export async function PA2(ctx) {
  const W = world(ctx, 'day', { extent: 500, center: V3(FORUM.x, 0, FORUM.z) }); const { scene, camera } = W;
  const crowd = makeRomans(260, (i, r) => V3(FORUM.x + (r() - 0.5) * 34, 0.3, FORUM.z + (r() - 0.5) * 140)); scene.add(crowd.group);
  return {
    scene, camera, look: look('day'),
    update(t) {
      const a = 0.9 + t * 0.028, R = 210;
      placeCamera(camera, ctx, V3(FORUM.x + Math.cos(a) * R, 120 - t * 2, FORUM.z + Math.sin(a) * R), V3(FORUM.x, 0, FORUM.z - 20), { focal: 30, t, shake: 0.2, shakeFreq: 0.3 });
      return ret(ctx, camera);
    },
  };
}
// the bay: galleys on the water, the town on its plateau, Vesuvius behind
export async function PA3(ctx) {
  const W = world(ctx, 'day', { extent: 900, center: V3(-1400, 0, 300) }); const { scene, camera } = W;
  const ships = [];
  for (const [x, z, ry, s] of [[-1900, 380, 0.4, 1], [-2050, 260, 0.9, 2], [-2250, 520, -0.3, 3], [-2600, 150, 1.4, 4]]) {
    const g = makeGalley({ seed: s }); g.position.set(x, -1.2, z); g.rotation.y = ry; scene.add(g); ships.push(g);
  }
  return {
    scene, camera, look: look('day'),
    update(t) {
      ships.forEach((g, i) => { g.position.x += 0; g.userData.row(t + i * 0.3); g.rotation.z = Math.sin(t * 0.7 + i) * 0.015; g.position.y = -1.2 + Math.sin(t * 0.9 + i * 2) * 0.15; const d = V3(Math.cos(g.rotation.y), 0, -Math.sin(g.rotation.y)); g.position.addScaledVector(d, 0); });
      ships.forEach((g, i) => { const sp = 2.2; const d = V3(Math.cos(g.rotation.y), 0, -Math.sin(g.rotation.y)); g.userData.p0 = g.userData.p0 || g.position.clone(); g.position.copy(g.userData.p0).addScaledVector(d, sp * t); g.position.y = -1.2 + Math.sin(t * 0.9 + i * 2) * 0.15; });
      move(camera, ctx, t, 16, V3(-2010, 5, 470), V3(-1975, 7, 430), V3(-1880, 6, 380), V3(-1600, 60, -200), { focal: 30 });
      return ret(ctx, camera);
    },
  };
}
// a gate: carts and people coming in along the main street from the east
export async function PA4(ctx) {
  const gx = Math.sqrt(1 - (MAIN_Z / TOWN.rz) ** 2) * TOWN.rx;
  const W = world(ctx, 'day', { extent: 150, center: V3(gx, 0, MAIN_Z) }); const { scene, camera } = W;
  const n = 26, Wk = makeWalkers(n, { seed: 31 }); scene.add(Wk.group);
  const rnd = mulberry32(3); const P = Array.from({ length: n }, () => ({ z: MAIN_Z + (rnd() - 0.5) * 6, x: gx + 60 + rnd() * 60 - 30, v: 1.0 + rnd() * 0.4, out: rnd() < 0.3 }));
  const road = new THREE.Mesh(new THREE.PlaneGeometry(200, 7).rotateX(-Math.PI / 2), lit([0.3, 0.26, 0.2], 1, 0, 'pmroad')); road.position.set(gx + 100, 0.04, MAIN_Z); road.receiveShadow = true; scene.add(road);
  // a cart: a box on two wheels pulled by a mule
  const cart = new THREE.Group(); { const wd = lit([0.3, 0.2, 0.1], 0.85, 0, 'pmcart'); const b = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.7, 1.5), wd); b.position.y = 1.0; cart.add(b); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 14), wd); w.rotation.x = Math.PI / 2; w.position.set(0, 0.55, s * 0.82); cart.add(w); }
    const mule = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 1.0, 4, 8), lit([0.22, 0.17, 0.12], 0.9, 0, 'pmmule')); mule.rotation.z = Math.PI / 2; mule.position.set(-2.4, 1.1, 0); cart.add(mule);
    const mh = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.4, 4, 8), mule.material); mh.rotation.z = 0.8; mh.position.set(-3.2, 1.5, 0); cart.add(mh);
    for (const [x, z] of [[-2.0, -0.15], [-2.0, 0.15], [-2.8, -0.15], [-2.8, 0.15]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 5), mule.material); l.position.set(x, 0.45, z); cart.add(l); }
    cart.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(cart); }
  return {
    scene, camera, look: look('day'),
    update(t) {
      P.forEach((p, i) => { const x = p.x + (p.out ? 1 : -1) * p.v * t; Wk.set(i, V3(x, 0.05, p.z), p.out ? Math.PI / 2 : -Math.PI / 2, 1, t * p.v * 3.4 + i); }); Wk.commit();
      cart.position.set(gx + 34 - t * 1.1, 0.05, MAIN_Z + 1.2);
      move(camera, ctx, t, 14, V3(gx + 48, 2.2, MAIN_Z + 14), V3(gx + 38, 2.0, MAIN_Z + 10), V3(gx, 4, MAIN_Z - 3), V3(gx - 10, 4.5, MAIN_Z - 2), { focal: 30 });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 2: daily life ----------------
export async function PB1(ctx) {
  const W = world(ctx, 'day', { town: false, extent: 90, sun: [125, 48] }); const { scene, camera } = W;
  const st = streetSet({ seed: 4 }); scene.add(st);
  const ppl = streetPeople(scene, 40, { seed: 5 });
  return {
    scene, camera, look: look('day'),
    update(t) {
      ppl(t);
      move(camera, ctx, t, 16, V3(-1.2, 1.65, 52), V3(-0.6, 1.65, 34), V3(0.8, 2.4, 0), V3(1.2, 2.6, -20), { focal: 26 });
      return ret(ctx, camera);
    },
  };
}
export async function PB2(ctx) {
  const W = world(ctx, 'day', { town: false, extent: 60, sun: [125, 48] }); const { scene, camera } = W;
  const st = streetSet({ seed: 4 }); scene.add(st);
  const c = st.userData.counter || V3(-4.5, 1.3, 20);
  const ppl = streetPeople(scene, 18, { seed: 15 });
  // the counter keeper and two customers
  const K = makeWalkers(3, { seed: 44 }); scene.add(K.group);
  return {
    scene, camera, look: look('day'),
    update(t) {
      ppl(t);
      K.set(0, V3(c.x - 1.2, 0.36, c.z + 0.3), Math.PI / 2, 0, 0, { armsUp: 0.12 + Math.sin(t * 1.3) * 0.05 });
      K.set(1, V3(c.x + 1.25, 0.36, c.z - 0.6), -Math.PI / 2, 0, 0); K.set(2, V3(c.x + 1.4, 0.36, c.z + 0.9), -Math.PI / 2 - 0.3, 0, 0, { armsUp: 0.15 }); K.commit();
      move(camera, ctx, t, 14, V3(c.x + 6.5, 1.6, c.z + 6.5), V3(c.x + 5.0, 1.5, c.z + 4.2), V3(c.x, 1.2, c.z), V3(c.x - 0.5, 1.1, c.z - 0.3), { focal: 30 });
      return ret(ctx, camera);
    },
  };
}
export async function PB3(ctx) {
  const W = world(ctx, 'day', { town: false, extent: 60, sun: [125, 48] }); const { scene, camera } = W;
  const st = streetSet({ seed: 4 }); scene.add(st);
  const gp = st.userData.graffiti;
  const ppl = streetPeople(scene, 14, { seed: 25 });
  return {
    scene, camera, look: look('day'),
    update(t) {
      ppl(t);
      move(camera, ctx, t, 14, V3(-1.5, 1.7, gp.z + 9), V3(-0.5, 2.0, gp.z + 4.2), V3(gp.x, 2.8, gp.z), V3(gp.x, 3.0, gp.z), { focal: 32 });
      return ret(ctx, camera);
    },
  };
}
export async function PB4(ctx) {
  const W = world(ctx, 'day', { town: false, extent: 40, sun: [150, 55] }); const { scene, camera } = W;
  const bk = bakerySet(); scene.add(bk);
  const K = makeWalkers(3, { seed: 51 }); scene.add(K.group);
  const fl = new THREE.PointLight(new THREE.Color(1, 0.5, 0.2), 4, 8, 2); fl.position.copy(bk.userData.firePos); scene.add(fl);
  return {
    scene, camera, look: look('day'),
    update(t) {
      const mills = bk.userData.mills;
      mills.forEach((m, i) => { m.children[2].rotation.y = t * 0.6 + i; m.children[3].rotation.y = t * 0.6 + i; });
      const m0 = mills[0].position, a = t * 0.6 + 0.0;
      K.set(0, V3(m0.x + Math.cos(a) * 1.5, 0, m0.z - Math.sin(a) * 1.5), a + Math.PI, 0.6, t * 2.2, { lean: 0.35, armsUp: 0.35 });
      K.set(1, V3(-0.5, 0, 0.6), 0, 0, 0, { armsUp: 0.3 + Math.sin(t * 2) * 0.05 }); K.set(2, V3(-3.0, 0, -1.6), Math.PI, 0, 0, { lean: 0.3, armsUp: 0.5 }); K.commit();
      bk.userData.fire.material.color.setRGB(2.4 * (0.85 + 0.15 * Math.sin(t * 13)), 0.9, 0.25); fl.intensity = 4 * (0.85 + 0.15 * Math.sin(t * 11));
      move(camera, ctx, t, 14, V3(-1.0, 1.75, 5.4), V3(0.2, 1.7, 4.6), V3(-2.6, 1.3, -3.5), V3(-1.6, 1.2, -3.0), { focal: 22 });
      return ret(ctx, camera);
    },
  };
}
export async function PB5(ctx) {
  const W = world(ctx, 'day', { extent: 260, center: AMPHI }); const { scene, camera } = W;
  // spectators on the tiers
  const N = 9000;
  const crowd = makeRomans(N, (i, r) => { const f = r(), th = r() * Math.PI * 2; const A = lerp(35, 64, f), B = lerp(20, 49, f); return V3(AMPHI.x + Math.cos(th) * A, 1.5 + Math.floor(f * 18) * 0.6 + 0.6, AMPHI.z + Math.sin(th) * B); }, { seed: 4, scale: 0.9 });
  scene.add(crowd.group);
  const G = makeWalkers(2, { seed: 71 }); scene.add(G.group);
  return {
    scene, camera, look: look('day'),
    update(t) {
      G.set(0, V3(AMPHI.x - 4 + Math.sin(t * 0.8) * 3, 0.2, AMPHI.z), Math.cos(t) > 0 ? 1.2 : -1.6, 1, t * 5, { lean: 0.2, armsUp: 0.5 });
      G.set(1, V3(AMPHI.x + 4 - Math.sin(t * 0.8) * 3, 0.2, AMPHI.z + 1), -1.6, 1, t * 5 + 2, { lean: 0.2, armsUp: 0.5 }); G.commit();
      const a = 2.3 + t * 0.03, R = 150;
      placeCamera(camera, ctx, V3(AMPHI.x + Math.cos(a) * R, 70 - t * 1.5, AMPHI.z + Math.sin(a) * R), V3(AMPHI.x, 2, AMPHI.z), { focal: 32, t, shake: 0.2, shakeFreq: 0.3 });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 3: the mountain ----------------
export async function PC1(ctx) {
  const W = world(ctx, 'day', { town: false, extent: 400, center: V3(-1000, 0, -1700), sun: [150, 30] }); const { scene, camera } = W;
  const fp = V3(-1050, 0, -1500); fp.y = terrainH(fp.x, fp.z);
  const { buildVineyards } = await import('./lib/pompeii.js'); scene.add(buildVineyards({ seed: 8, n: 30, near: V3(fp.x - 100, 0, fp.z - 150), spread: 500 }));
  const F = makeWalkers(2, { seed: 81 }); scene.add(F.group);
  return {
    scene, camera, look: look('day'),
    update(t) {
      F.set(0, V3(fp.x + t * 0.5, fp.y, fp.z), Math.PI / 2, 0.8, t * 2.6, { lean: 0.15 });
      F.set(1, V3(fp.x + 6, fp.y, fp.z - 3), 0, 0, 0, { lean: 0.5, armsUp: 0.3 }); F.commit();
      move(camera, ctx, t, 16, V3(fp.x + 30, fp.y + 12, fp.z + 26), V3(fp.x + 14, fp.y + 18, fp.z + 14), V3(fp.x - 200, fp.y + 120, fp.z - 900), V3(-2600, 900, -7600), { focal: 28 });
      return ret(ctx, camera);
    },
  };
}
// the summit wrapped in cloud
export async function PC2(ctx) {
  const W = world(ctx, 'day', { town: false, trees: true, vines: false, extent: 1500, center: VTOP, sun: [150, 30] }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir, amb: [0.45, 0.5, 0.58], ambBot: [0.25, 0.25, 0.25], ext: 0.004, box: [[VES.x - 5000, 600, VES.z - 5000], [VES.x + 5000, 3200, VES.z + 5000]] });
  v.setLighting({ firePos: [0, -1e6, 0], fireCol: [0, 0, 0], moonDir: W.sunDir.toArray(), moonCol: [1.6, 1.5, 1.35], ambTop: [0.45, 0.5, 0.58], ambBot: [0.25, 0.25, 0.25], ext: 0.004, minStep: 30, shScale: 30 });
  return {
    scene, camera, look: look('day'), volScale: 0.5,
    update(t) {
      v.setPlumes([{ base: [VTOP.x - 300, VTOP.y - 300, VTOP.z + 200], r0: 900, spread: 0.6, height: 900, density: 0.55, rise: 6, wind: [0.4, 0.1], noiseScale: 1 / 500, seed: 0.3 },
        { base: [VTOP.x + 600, VTOP.y - 500, VTOP.z - 400], r0: 700, spread: 0.5, height: 700, density: 0.45, rise: 5, wind: [0.5, 0.2], noiseScale: 1 / 420, seed: 0.8 }]);
      v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 14, V3(VTOP.x + 3600, 900, VTOP.z + 4200), V3(VTOP.x + 3200, 1000, VTOP.z + 3600), V3(VTOP.x, 1400, VTOP.z), V3(VTOP.x, 1500, VTOP.z), { focal: 34 });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 4: the warnings ----------------
export async function PC3(ctx) {
  const W = world(ctx, 'day', { extent: 120, center: V3(FORUM.x, 0, FORUM.z - FORUM.l / 2 - 14), sun: [130, 40] }); const { scene, camera } = W;
  const tz = FORUM.z - FORUM.l / 2 - 14, tx = FORUM.x;
  const stone = lit([0.68, 0.64, 0.56], 0.7, 0, 'pmdrum'), wood = lit([0.32, 0.22, 0.12], 0.85, 0, 'pmscaf');
  // fallen column drums in front of the temple steps
  const rnd = mulberry32(62);
  for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.62, 1.3, 16), stone); d.rotation.set(Math.PI / 2, 0, rnd() * 1.2 + 0.4); d.position.set(tx - 4 + i * 1.4 + rnd(), 0.62, tz + 24 + rnd() * 3); d.castShadow = d.receiveShadow = true; scene.add(d); }
  // scaffolding against the temple front
  const sg = [];
  for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) sg.push(new THREE.CylinderGeometry(0.07, 0.07, 16, 5).translate(tx - 8 + i * 3.2, 8, tz + 20 + k * 1.6));
  for (let j = 1; j < 5; j++) for (const k of [0, 1.6]) sg.push(new THREE.BoxGeometry(17, 0.1, 0.1).translate(tx, j * 3.6, tz + 20 + k));
  for (let j = 1; j < 5; j++) sg.push(new THREE.BoxGeometry(17, 0.08, 1.8).translate(tx, j * 3.6 + 0.08, tz + 20.8));
  const { mergeGeos } = await import('./lib/city.js'); const sc = new THREE.Mesh(mergeGeos(sg), wood); sc.castShadow = true; scene.add(sc);
  const K = makeWalkers(5, { seed: 91 }); scene.add(K.group);
  return {
    scene, camera, look: look('day'),
    update(t) {
      K.set(0, V3(tx - 3, 7.3, tz + 20.8), Math.PI, 0, 0, { armsUp: 0.6 + 0.2 * Math.sin(t * 2) }); K.set(1, V3(tx + 4, 10.9, tz + 20.8), Math.PI, 0, 0, { armsUp: 0.8 });
      K.set(2, V3(tx - 1 + t * 0.4, 0.3, tz + 27), Math.PI / 2, 0.8, t * 2.5); K.set(3, V3(tx + 3, 0.3, tz + 26), -0.5, 0, 0, { lean: 0.5, armsUp: 0.3 }); K.set(4, V3(tx + 8 - t * 0.6, 0.3, tz + 29), -Math.PI / 2, 1, t * 3); K.commit();
      move(camera, ctx, t, 14, V3(tx + 16, 2.2, tz + 46), V3(tx + 10, 3, tz + 40), V3(tx, 6, tz + 18), V3(tx - 1, 8, tz + 14), { focal: 26 });
      return ret(ctx, camera);
    },
  };
}
// the lamp-lit room: a tremor (ch 4), lamps at midday (ch 6), the family at night (ch 8)
export async function PC4(ctx) {
  const W = world(ctx, 'night', { town: false, trees: false, vines: false, extent: 20 }); const { scene, camera } = W;
  const rm = roomSet(); scene.add(rm);
  const F = makeWalkers(4, { seed: 101 }); scene.add(F.group);
  const { lamp, flame, light } = rm.userData;
  return {
    scene, camera, look: look('night', { uExposure: 1.2 }),
    update(t) {
      const q = smoothstep(3, 4, t) * (1 - smoothstep(8, 10, t));
      const sh = q * Math.sin(t * 31) * 0.012 + q * Math.sin(t * 17) * 0.008;
      lamp.position.x = sh * 2; lamp.rotation.z = sh * 3;
      const fk = 0.85 + 0.15 * Math.sin(t * 19) * Math.sin(t * 7.3);
      light.intensity = 6 * fk; flame.scale.set(1, 2.4 * fk, 1);
      light.position.set(0.19 + sh * 2, 1.05, 0);
      F.set(0, V3(-1.0, 0, -1.55), 0, 0, 0, { lean: -0.05 }); F.set(1, V3(0.2, 0, -1.6), 0, 0, 0); F.set(2, V3(1.5, 0, -0.6), -1.2, 0, 0, { armsUp: q * 0.6 }); F.set(3, V3(-0.4, 0, -1.4), 0.2, 0, 0, { lean: -0.05 });
      F.commit();
      placeCamera(camera, ctx, V3(2.5, 1.75, 2.35), V3(-0.4, 1.0, -1.2), { focal: 26, t, shake: 0.3 + q * 2.5, shakeFreq: 0.4 + q * 3, jolt: q * 0.6 });
      return ret(ctx, camera);
    },
  };
}
