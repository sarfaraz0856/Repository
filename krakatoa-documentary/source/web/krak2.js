// KRAKATOA 1883 – all shots.
// Island world: Rakata (south, +z), Danan (centre), Perboewatan (north, -z); +x east. Coast world (Anjer): shore along z near x = 0, sea to +x.
import * as THREE from 'three';
import { ATM } from './lib/atmos.js';
import { islandWorld, coastWorld, baseWorld, look, move, V3, RAKATA, DANAN, PERB, ANAK, KOPTS, eruptionVol, column, puffs, lightning,
  makeBarque, makeSteamer, makePrahu, shoreX, coastH, palms, lit, glow } from './lib/krakatoa.js';
import { makeWalkers } from './lib/pmprops.js';
import { ashFall } from './pomp3.js';
import { dcam } from './pomp1.js';
import { smoothstep, lerp, clamp, mulberry32, easeInOutSine } from './lib/util.js';
const ret = (ctx, camera, o = {}) => dcam(ctx, camera) || o;
const BOX_ISL = [[-16000, 0, -22000], [26000, 42000, 16000]];
const NEAR_ISL = [-3000, 3000, -4200, 4200];
// where the volcano sits seen from Anjer (about 50 km out to sea, a little north)
const KFAR = V3(42000, 0, -9000);
const BOX_FAR = [[20000, 0, -40000], [80000, 45000, 25000]];
const wave = (o, t, { x0, x1, t0, t1, H = 20, W = 70, draw = 4 }) => {
  const U = o.uniforms, k = smoothstep(t0, t1, t);
  U.uTsuX.value = lerp(x0, x1, k); U.uTsuH.value = H; U.uTsuW.value = W; U.uDraw.value = draw; U.uFoam.value = 1; U.uChop.value = 1.4;
};
// sea level at x for the wave state (JS copy of the shader's plateau, for floating objects)
const waveH = (o, x) => { const U = o.uniforms, d = x - U.uTsuX.value; const front = smoothstep(-U.uTsuW.value * 0.5, U.uTsuW.value * 0.08, d); return U.uTsuH.value * front * Math.exp(-Math.max(d - U.uTsuW.value, 0) / 1400) - U.uDraw.value * (1 - front) * smoothstep(-1400, -200, d); };
function people(scene, n, seed, spots) {
  const P = makeWalkers(n, { seed }); scene.add(P.group);
  const rnd = mulberry32(seed); const R = Array.from({ length: n }, (_, i) => { const s = spots(rnd, i); return { p: s, yaw: rnd() * 6.28, v: 0.8 + rnd() * 0.8, walk: rnd() < 0.6 }; });
  return { P, R };
}
// St Elmo's fire: blue-white glows at the mast tips
function elmo(scene, ship) {
  const G = []; for (const m of ship.userData.masts) { const top = m.position.y + m.geometry.parameters.height / 2;
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 1.0, 2.4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    s.position.set(m.position.x, top + 0.3, 0); ship.add(s); const l = new THREE.PointLight(new THREE.Color(0.5, 0.7, 1.0), 0, 30, 1.6); l.position.copy(s.position); ship.add(l); G.push([s, l]); }
  return (t, a) => G.forEach(([s, l], i) => { const f = a * (0.6 + 0.4 * Math.sin(t * 13 + i * 2.1) * Math.sin(t * 7.3 + i)); s.scale.setScalar(0.6 + f); s.material.opacity = f; l.intensity = 120 * f; });
}
// an expanding, faintly visible pressure front (condensation shell) around a point
function shockShell(scene, c) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uA: { value: 0 } },
    vertexShader: `varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vN, vV; uniform float uA; void main(){ float r = pow(1.0 - abs(dot(vN, vV)), 4.0); gl_FragColor = vec4(vec3(0.9, 0.92, 0.95) * r * uA, 1.0); }` }));
  m.position.copy(c); scene.add(m);
  return (t, t0, a = 1) => { const dt = t - t0; m.visible = dt > 0; if (dt <= 0) return; m.scale.setScalar(340 * dt + 200); m.material.uniforms.uA.value = a * Math.exp(-dt / 25) * smoothstep(0, 0.4, dt); };
}
const night = (W) => { const U = W.ocean?.uniforms; if (U) { U.uSunCol.value.setRGB(0, 0, 0); } };

// ===================== CHAPTER 1–2: the island before =====================
export async function KA1(ctx) {   // aerial orbit of the green island
  const W = islandWorld(ctx, 'day', { center: V3(0, 0, 0), extent: 5000, near: NEAR_ISL }); const { scene, camera } = W;
  return { scene, camera, look: look('day'),
    update(t) { const a = 0.9 + 0.22 * easeInOutSine(t / 16), r = 9500; move(camera, ctx, 0, 1, V3(Math.cos(a) * r, 1500 - 200 * t / 16, Math.sin(a) * r), V3(0, 0, 0), V3(-200, 250, 0), V3(0, 0, 0), { focal: 30, t, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function KA2(ctx) {   // low over the sea, fishing boats, the island ahead
  const W = islandWorld(ctx, 'day', { center: V3(5200, 0, 3000), extent: 900, near: [4200, 6600, 1800, 4400] }); const { scene, camera } = W;
  const rnd = mulberry32(4), boats = []; for (let i = 0; i < 9; i++) { const b = makePrahu(i + 3); b.position.set(4800 + rnd() * 900, 0, 2400 + rnd() * 1300); b.rotation.y = rnd() * 6.3; scene.add(b); boats.push(b); }
  return { scene, camera, look: look('day'),
    update(t) { boats.forEach((b, i) => { b.position.y = 0.25 * Math.sin(t * 1.3 + i); b.rotation.z = 0.05 * Math.sin(t * 1.1 + i * 2); });
      move(camera, ctx, t, 16, V3(6100, 6, 3700), V3(5500, 9, 3250), V3(0, 300, 200), V3(0, 380, 200), { focal: 26 }); return ret(ctx, camera); } };
}
export async function KA3(ctx) {   // up the jungle slope of Rakata to the summit
  const W = islandWorld(ctx, 'day', { center: RAKATA, extent: 1500, near: NEAR_ISL, trees: 40000, region: [-1200, 1500, 800, 3600] }); const { scene, camera } = W;
  return { scene, camera, look: look('day'),
    update(t) { move(camera, ctx, t, 16, V3(1900, 260, 3600), V3(1300, 640, 3000), V3(150, 700, 2300), V3(-450, 420, -200), { focal: 30 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 1, 2, 16: Anjer =====================
export async function KB1(ctx) {   // Anjer from the air along the coast, the lighthouse
  const W = coastWorld(ctx, 'day', {}); const { scene, camera } = W;
  return { scene, camera, look: look('day'),
    update(t) { W.palms.sway(t); move(camera, ctx, t, 16, V3(380, 140, 760), V3(300, 110, 300), V3(-60, 10, 330), V3(-120, 5, -60), { focal: 30 }); return ret(ctx, camera); } };
}
export async function KB2(ctx) {   // the main street: people, stalls
  const W = coastWorld(ctx, 'day', { extent: 160 }); const { scene, camera } = W;
  const rx = (z) => shoreX(z) - 120;
  const { P, R } = people(scene, 90, 61, (rnd) => { const z = 30 + rnd() * 240; return V3(rx(z) + (rnd() < 0.5 ? -1 : 1) * (0.8 + rnd() * 3), 0, z); });
  return { scene, camera, look: look('day'),
    update(t) { W.palms.sway(t, 0.6);
      R.forEach((r, i) => { const z = r.p.z + (r.walk ? (i % 2 ? 1 : -1) * r.v * t : 0); const x = r.p.x; P.set(i, V3(x, coastH(x, z) + 0.05, z), r.walk ? (i % 2 ? 0 : Math.PI) : r.yaw, r.walk ? 1 : 0, t * r.v * 2.7 + i); }); P.commit();
      const z0 = 10; move(camera, ctx, t, 16, V3(rx(z0) + 2, 2.2 + coastH(rx(z0), z0), z0), V3(rx(z0 + 30) + 1.5, 2.4 + coastH(rx(z0), z0), z0 + 30), V3(rx(200), 3, 200), V3(rx(240), 3, 240), { focal: 24 }); return ret(ctx, camera); } };
}
export async function KB3(ctx) {   // the beach: fishing boats drawn up, the strait and a faint island on the horizon
  const W = coastWorld(ctx, 'day', { extent: 150, boats: 0 }); const { scene, camera } = W;
  const rnd = mulberry32(8), bs = []; for (let i = 0; i < 12; i++) { const z = -120 + i * 18 + rnd() * 6, x = shoreX(z) - 6 - rnd() * 6; const b = makePrahu(i + 20); b.position.set(x, coastH(x, z) + 0.15, z); b.rotation.y = 0.2 * (rnd() - 0.5); scene.add(b); bs.push(b); }
  for (let i = 0; i < 6; i++) { const b = makePrahu(i + 40); b.position.set(60 + rnd() * 300, 0, -200 + rnd() * 400); b.rotation.y = rnd() * 6; scene.add(b); bs.push(b); }
  const isl = new THREE.Mesh(new THREE.ConeGeometry(2600, 800, 40), lit([0.18, 0.22, 0.24], 1, 0, 'kkdist')); isl.position.set(KFAR.x, 300, KFAR.z); scene.add(isl);
  const { P, R } = people(scene, 14, 71, (rnd2) => { const z = -110 + rnd2() * 200; return V3(shoreX(z) - 4 - rnd2() * 10, 0, z); });
  return { scene, camera, look: look('day'),
    update(t) { W.palms.sway(t); bs.slice(12).forEach((b, i) => { b.position.y = 0.2 * Math.sin(t * 1.2 + i); });
      R.forEach((r, i) => { const x = r.p.x + 0.3 * Math.sin(t * 0.3 + i); P.set(i, V3(x, coastH(x, r.p.z), r.p.z), r.yaw, i % 3 ? 0 : 0.6, t * 2 + i); }); P.commit();
      move(camera, ctx, t, 16, V3(shoreX(-170) - 10, 2.2, -170), V3(shoreX(-150) - 9, 2.4, -150), V3(shoreX(40) + 120, 0, 60), V3(shoreX(60) + 200, 0, 40), { focal: 26 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 3: May – the first knock =====================
export async function KC1(ctx) {   // the steamer Loudon with sightseers, Perboewatan puffing
  const W = islandWorld(ctx, 'haze', { center: V3(1200, 0, -4200), extent: 900, near: [-200, 2600, -5600, -2800] }); const { scene, camera } = W;
  const v = eruptionVol(ctx, scene, { box: BOX_ISL, sunDir: W.sunDir });
  const s = makeSteamer({ len: 70 }); scene.add(s);
  const smoke = [];
  return { scene, camera, look: look('haze'), volScale: 0.5,
    update(t) { v.setPlumes(puffs(PERB, t, { period: 5, h: 3500, r: 220, dens: 1.1 })); v.update(t, Math.round(t * 24), camera);
      s.position.set(1440 - 3 * t, 0.2 * Math.sin(t), -3840 + 1 * t); s.rotation.set(0.01 * Math.sin(t * 0.8), Math.PI * 0.82, 0);
      move(camera, ctx, t, 16, V3(1620, 10, -3960), V3(1610, 12, -3975), V3(PERB.x, 500, PERB.z), V3(PERB.x, 800, PERB.z), { focal: 24 }); return ret(ctx, camera); } };
}
export async function KD1(ctx) {   // close on Perboewatan's vent: ash puffs, pumice falling
  const W = islandWorld(ctx, 'haze', { center: PERB, extent: 900, near: NEAR_ISL, green: 0.5, dead: 0.3 }); const { scene, camera } = W;
  const v = eruptionVol(ctx, scene, { box: BOX_ISL, sunDir: W.sunDir, fire: [2, 0.8, 0.2], firePos: [PERB.x, PERB.y + 40, PERB.z] });
  return { scene, camera, look: look('haze'), volScale: 0.5,
    update(t) { v.setPlumes(puffs(PERB, t, { period: 4, h: 2600, r: 160, dens: 1.2 }).map(p => Object.assign(p, { fireH: 80, fireEmis: 6 }))); v.update(t, Math.round(t * 24), camera);
      const k = t / 16; move(camera, ctx, 0, 1, V3(PERB.x + 1300 * Math.cos(1.2 + 0.4 * k), 380, PERB.z + 1300 * Math.sin(1.2 + 0.4 * k)), V3(), V3(PERB.x, 450, PERB.z), V3(), { focal: 28, t, shake: 0.15 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 4: summer warnings – many vents =====================
export async function KD2(ctx) {
  const W = islandWorld(ctx, 'grey', { center: V3(0, 0, -1000), extent: 4000, near: NEAR_ISL, green: 0.15, ash: 0.6, dead: 0.5, grey: 0.7 }); const { scene, camera } = W;
  const v = eruptionVol(ctx, scene, { box: BOX_ISL, sunDir: W.sunDir, amb: [0.3, 0.3, 0.3] });
  const rnd = mulberry32(14), vents = Array.from({ length: 6 }, (_, i) => { const z = -3000 + rnd() * 4200, x = -900 + rnd() * 1300; return V3(x, 0, z); });
  return { scene, camera, look: look('grey'), volScale: 0.5,
    update(t) { v.setPlumes(vents.flatMap((p, i) => puffs(V3(p.x, 100, p.z), t + i * 1.7, { period: 4 + (i % 4), h: 1200 + 1800 * ((i * 7) % 5) / 5, r: 120 + 60 * (i % 3), dens: 0.9, seed: 0.1 * i }))); v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 16, V3(7000, 2200, 2500), V3(6300, 1900, 600), V3(-200, 300, -1000), V3(-300, 400, -1600), { focal: 30 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 5: Sunday 26 August – the column =====================
export async function KD3(ctx) {
  const W = islandWorld(ctx, 'haze', { center: V3(8000, 0, 6000), extent: 900, near: [7000, 9500, 5000, 7500], green: 0.3, ash: 0.5 }); const { scene, camera } = W;
  const v = eruptionVol(ctx, scene, { box: BOX_ISL, sunDir: W.sunDir, fire: [3, 1.1, 0.25], firePos: [PERB.x, 300, PERB.z] });
  const b = makeBarque({ len: 52 }); b.position.set(7700, 0, 5900); b.rotation.y = 2.9; scene.add(b);
  return { scene, camera, look: look('haze', { uExposure: 0.95 }), volScale: 0.5,
    update(t) { const a = 0.25 + 0.5 * smoothstep(0, 18, t); v.setPlumes(column(PERB, a, { H: 25000, fire: 0.25 })); v.update(t, Math.round(t * 24), camera);
      b.position.y = 0.3 * Math.sin(t * 0.9); b.rotation.z = 0.03 * Math.sin(t * 0.7);
      move(camera, ctx, t, 18, V3(8400, 10, 6500), V3(8370, 12, 6460), V3(PERB.x, 3000, PERB.z), V3(PERB.x, 7000, PERB.z), { focal: 24 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 6: the terrible night =====================
export async function KE1(ctx) {   // Charles Bal's barque in the ash darkness, St Elmo's fire, lightning
  const W = baseWorld(ctx, 'night', { center: V3(0, 0, 0), extent: 120, near: [-700, 700, -700, 700], chop: 1.0 }); const { scene, camera } = W; night(W);
  const b = makeBarque({ len: 52 }); scene.add(b); const e = elmo(scene, b);
  const L = lightning(scene, { center: V3(-7000, 0, -6000), spread: 9000, hmin: 1500, hmax: 9000, n: 10, seed: 3 });
  const fall = ashFall(ctx, scene, 4000, { size: [60, 30, 60], speed: 6, color: [0.03, 0.03, 0.032], thick: 0.03 });
  return { scene, camera, look: look('night', { uExposure: 1.6 }),
    update(t) { b.position.set(0, 0.5 * Math.sin(t * 0.8), 0); b.rotation.set(0.04 * Math.sin(t * 0.7), 0.4, 0.06 * Math.sin(t * 0.9));
      e(t, 0.9); const fl = L(t); W.lights.hemi.intensity = 0.25 + 3.5 * fl;
      move(camera, ctx, t, 16, V3(80, 6, 70), V3(66, 7, 74), V3(-4, 20, 0), V3(-4, 22, 0), { focal: 26, shake: 0.2 }); fall(t, camera); return ret(ctx, camera); } };
}
export async function KE2(ctx) {   // Anjer at night: the glow out at sea, people on the beach
  const W = coastWorld(ctx, 'night', { extent: 160, lamps: 1 }); const { scene, camera } = W; night(W);
  const v = eruptionVol(ctx, scene, { box: BOX_FAR, sunDir: W.sunDir, sunCol: [0.02, 0.02, 0.02], amb: [0.01, 0.01, 0.012], ambBot: [0.01, 0.006, 0.004], fire: [40, 12, 2], firePos: [KFAR.x, 600, KFAR.z] });
  const L = lightning(scene, { center: V3(KFAR.x, 0, KFAR.z), spread: 10000, hmin: 3000, hmax: 16000, n: 10, seed: 6 });
  const { P, R } = people(scene, 30, 81, (rnd) => { const z = -60 + rnd() * 160; return V3(shoreX(z) - 3 - rnd() * 14, 0, z); });
  return { scene, camera, look: look('night', { uExposure: 1.9 }), volScale: 0.5,
    update(t) { v.setPlumes(column(KFAR, 0.65, { H: 26000, fire: 0.6 })); v.update(t, Math.round(t * 24), camera); const fl = L(t); W.lights.hemi.intensity = 0.25 + 2 * fl;
      R.forEach((r, i) => P.set(i, V3(r.p.x, coastH(r.p.x, r.p.z), r.p.z), Math.PI / 2 + 0.3 * (r.v - 1), 0, 0, { armsUp: i % 6 === 0 ? 0.4 : 0 })); P.commit();
      move(camera, ctx, t, 16, V3(shoreX(-90) - 9, 2.0, -90), V3(shoreX(-75) - 8, 2.2, -75), V3(KFAR.x, 3000, KFAR.z), V3(KFAR.x, 5000, KFAR.z), { focal: 24 }); return ret(ctx, camera); } };
}
export async function KE3(ctx) {   // the island at night: the column lit from below, lightning
  const W = islandWorld(ctx, 'night', { center: V3(0, 0, 0), extent: 4000, near: NEAR_ISL, green: 0.2, ash: 0.7, dead: 0.6, grey: 0.8 }); const { scene, camera } = W; night(W);
  const v = eruptionVol(ctx, scene, { box: BOX_ISL, sunDir: W.sunDir, sunCol: [0.02, 0.02, 0.02], amb: [0.01, 0.01, 0.012], ambBot: [0.01, 0.006, 0.004], fire: [14, 4.5, 0.8], firePos: [PERB.x, 400, PERB.z] });
  const L = lightning(scene, { center: PERB, spread: 6000, hmin: 2500, hmax: 14000, n: 12, seed: 9 });
  return { scene, camera, look: look('night', { uExposure: 1.35 }), volScale: 0.5,
    update(t) { v.setPlumes(column(PERB, 0.6, { H: 24000, fire: 0.5 })); v.update(t, Math.round(t * 24), camera); const fl = L(t); W.lights.hemi.intensity = 0.25 + 0.8 * fl;
      move(camera, ctx, t, 16, V3(11000, 600, 6000), V3(10000, 700, 4000), V3(PERB.x, 3000, PERB.z), V3(PERB.x, 4500, PERB.z), { focal: 26 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 7–8: the morning explosions; 10:02 =====================
export async function KF1(ctx) {   // dawn, from the sea: an explosion, the pressure front racing out
  const W = baseWorld(ctx, 'dawn', { center: V3(0, 0, 0), extent: 300, near: [-800, 800, -800, 800], skyO: { uCloudCover: 0.6 } }); const { scene, camera } = W;
  const T = 3.0, C0 = V3(-24000, 0, -12000);
  const v = eruptionVol(ctx, scene, { box: [[-50000, 0, -40000], [-2000, 40000, 10000]], sunDir: W.sunDir, sunCol: [1.4, 0.8, 0.45], amb: [0.2, 0.17, 0.17], fire: [0, 0, 0] });
  const sh = shockShell(scene, C0);
  const fl = new THREE.PointLight(new THREE.Color(1, 0.6, 0.3), 0, 80000, 0.4); fl.position.set(C0.x, 3000, C0.z); scene.add(fl);
  return { scene, camera, look: look('dawn'), volScale: 0.5,
    update(t) { const a = 0.35 + 0.45 * smoothstep(T, T + 6, t); v.setPlumes(column(C0, a, { H: 30000, umbrella: 0.8 }).map(p => Object.assign(p, { rise: p.rise * (t > T ? 2.0 : 1) }))); v.update(t, Math.round(t * 24), camera);
      sh(t, T, 1.2); fl.intensity = 5e7 * Math.exp(-Math.max(0, t - T) * 3) * (t > T ? 1 : 0);
      const jolt = 1.4 * smoothstep(T + 70, T + 71, t);   // (the sound would take 70 s to arrive: none in the shot)
      move(camera, ctx, t, 16, V3(300, 14, 200), V3(260, 16, 170), V3(C0.x, 3500, C0.z), V3(C0.x, 5000, C0.z), { focal: 30, jolt }); return ret(ctx, camera); } };
}
export async function KF2(ctx) {   // 10:02: the great explosion, the column to the stratosphere, the shock shell
  const W = islandWorld(ctx, 'haze', { center: V3(0, 0, 0), extent: 5000, near: NEAR_ISL, green: 0.15, ash: 0.8, dead: 0.6, grey: 0.8 }); const { scene, camera } = W;
  const v = eruptionVol(ctx, scene, { box: [[-30000, 0, -32000], [34000, 48000, 26000]], sunDir: W.sunDir, fire: [8, 3, 0.6], firePos: [DANAN.x, 500, DANAN.z] });
  const T = 2.5, sh = shockShell(scene, V3(DANAN.x, 0, DANAN.z));
  const fl = new THREE.PointLight(new THREE.Color(1, 0.7, 0.4), 0, 90000, 0.4); fl.position.set(DANAN.x, 2000, DANAN.z); scene.add(fl);
  return { scene, camera, look: look('haze'), volScale: 0.5,
    update(t) { const k = smoothstep(T, T + 14, t), a = 0.4 + 0.6 * k;
      const pl = column(V3(DANAN.x, 200, DANAN.z), a, { H: 38000, r0: 900, umbrella: 1.2, fire: 0.5 * smoothstep(T, T + 1, t), dens: 1.2 }).map(p => Object.assign(p, { rise: p.rise * (t > T ? 3.0 : 1) }));
      if (t > T) pl.push({ base: [DANAN.x, -50, DANAN.z], r0: 2500 + 900 * (t - T), spread: 0.9, height: 1500, density: 1.0 * smoothstep(T, T + 2, t), rise: 60, wind: [0.2, 0.1], noiseScale: 1 / 900, seed: 0.9 });
      v.setPlumes(pl); v.update(t, Math.round(t * 24), camera);
      sh(t, T, 1.5); fl.intensity = 6e7 * Math.exp(-Math.max(0, t - T) * 3) * (t > T ? 1 : 0);
      move(camera, ctx, t, 18, V3(13000, 700, 11000), V3(12000, 800, 10000), V3(DANAN.x, 5000, DANAN.z), V3(DANAN.x, 14000, DANAN.z), { focal: 22, jolt: 0.0 }); return ret(ctx, camera); } };
}
export async function KF3(ctx) {   // the Norham Castle: the bang reaches the ship, the crew cover their ears
  const W = baseWorld(ctx, 'ash', { center: V3(0, 0, 0), extent: 120, near: [-700, 700, -700, 700], chop: 0.9 }); const { scene, camera } = W;
  const s = makeSteamer({ len: 80, white: false }); scene.add(s);
  const { P, R } = people(scene, 12, 91, (rnd) => V3(-25 + rnd() * 50, 3.5, (rnd() < 0.5 ? -1 : 1) * (4.6 + rnd() * 0.8)));
  const T = 5;
  const fall = ashFall(ctx, scene, 3000, { size: [50, 30, 50], speed: 5, color: [0.05, 0.045, 0.04], thick: 0.03 });
  return { scene, camera, look: look('ash', { uExposure: 1.8 }),
    update(t) { const hit = smoothstep(T, T + 0.15, t) * Math.exp(-Math.max(0, t - T) / 1.5);
      s.position.set(0, 0.4 * Math.sin(t * 0.8), 0); s.rotation.set(0.02 * Math.sin(t * 0.7) + 0.02 * hit, 0, 0.02 * Math.sin(t));
      R.forEach((r, i) => { const p = r.p.clone().applyEuler(s.rotation).add(s.position); P.set(i, p, r.yaw, 0, 0, { armsUp: 0.75 * smoothstep(T, T + 0.6, t), lean: 0.3 * smoothstep(T, T + 0.5, t) }); }); P.commit();
      move(camera, ctx, t, 14, V3(30, 16, 34), V3(24, 16, 30), V3(-2, 4, 0), V3(-6, 4, 0), { focal: 26, jolt: 2.2 * hit, joltFreq: 14 }); fall(t, camera); return ret(ctx, camera); } };
}
// ===================== CHAPTER 10: the waves =====================
export async function KH1(ctx) {   // Anjer: the sea draws back, then the wall of water
  const W = coastWorld(ctx, 'grey', { extent: 300, near: [-700, 1500, -900, 900] }); const { scene, camera, ocean } = W;
  const { P, R } = people(scene, 40, 101, (rnd) => { const z = -80 + rnd() * 200; return V3(shoreX(z) - 2 - rnd() * 20, 0, z); });
  return { scene, camera, look: look('grey'),
    update(t) { wave(ocean, t, { x0: 1600, x1: -200, t0: 0, t1: 16, H: 30, W: 90, draw: 6 }); W.palms.sway(t, 1.5);
      R.forEach((r, i) => { const run = smoothstep(7 + (i % 5) * 0.4, 8.5, t); const x = r.p.x - run * 4.5 * (t - 7); P.set(i, V3(x, coastH(x, r.p.z), r.p.z), lerp(Math.PI / 2, -Math.PI / 2, run), run, t * 9 + i, { lean: 0.2 * run }); }); P.commit();
      move(camera, ctx, t, 16, V3(shoreX(60) - 70, 14, 60), V3(shoreX(60) - 80, 15, 50), V3(600, 0, 0), V3(300, 20, 0), { focal: 22, shake: 0.15 + 0.6 * smoothstep(12, 15, t) }); return ret(ctx, camera); } };
}
export async function KH2(ctx) {   // the wave over the town and the lighthouse
  const W = coastWorld(ctx, 'grey', { extent: 500, near: [-900, 1300, -900, 900] }); const { scene, camera, ocean } = W;
  return { scene, camera, look: look('grey'),
    update(t) { wave(ocean, t, { x0: 700, x1: -800, t0: 0, t1: 16, H: 32, W: 90, draw: 5 }); W.palms.sway(t, 2);
      const lx = W.town.lighthouse.position.x, wl = waveH(ocean, lx); W.town.lighthouse.rotation.z = -0.5 * smoothstep(8, 14, t) * smoothstep(5, 15, wl);
      move(camera, ctx, t, 16, V3(260, 160, 900), V3(200, 140, 760), V3(-100, 0, 300), V3(-300, 0, 150), { focal: 26, shake: 0.12 }); return ret(ctx, camera); } };
}
export async function KH3(ctx) {   // from high above: the wave front crossing the strait toward the coast
  const W = coastWorld(ctx, 'grey', { extent: 800, near: [-600, 3800, -2400, 2400], town: true }); const { scene, camera, ocean } = W;
  return { scene, camera, look: look('grey'),
    update(t) { wave(ocean, t, { x0: 3600, x1: 300, t0: 0, t1: 16, H: 30, W: 120, draw: 4 });
      move(camera, ctx, t, 16, V3(5600, 1100, -2600), V3(4600, 950, -2100), V3(2800, 0, 0), V3(700, 0, 0), { focal: 26 }); return ret(ctx, camera); } };
}
export async function KH4(ctx) {   // the gunboat Berouw carried inland on the wave over the palms
  const W = coastWorld(ctx, 'grey', { extent: 500, near: [-1500, 1300, -900, 900], town: false, palms: 1400 }); const { scene, camera, ocean } = W;
  const s = makeSteamer({ len: 46, white: true }); scene.add(s);
  return { scene, camera, look: look('grey'),
    update(t) { wave(ocean, t, { x0: 300, x1: -1400, t0: 0, t1: 16, H: 26, W: 90, draw: 0 }); W.palms.sway(t, 2.5);
      const fx = ocean.uniforms.uTsuX.value, x = fx + 60; s.position.set(x, Math.max(waveH(ocean, x), coastH(x, 200)) - 1, 200); s.rotation.set(0.1 * Math.sin(t * 1.3), Math.PI * 0.95 + 0.3 * t / 16, 0.12 * Math.sin(t * 0.9));
      move(camera, ctx, t, 16, V3(fx - 120, 70, 360), V3(fx - 120, 60, 330), s.position.clone(), s.position.clone(), { focal: 24, shake: 0.2 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 11: fire running over the sea =====================
export async function KI1(ctx) {
  const W = baseWorld(ctx, 'ash', { center: V3(0, 0, 0), extent: 300, near: [-1500, 1500, -1500, 1500], chop: 0.8 }); const { scene, camera } = W;
  const v = eruptionVol(ctx, scene, { box: [[-26000, 0, -12000], [4000, 14000, 12000]], sunDir: W.sunDir, sunCol: [0.15, 0.1, 0.07], amb: [0.03, 0.025, 0.02], ambBot: [0.06, 0.03, 0.01], fire: [30, 9, 1.5], firePos: [-6000, 200, 0] });
  return { scene, camera, look: look('ash', { uExposure: 1.6 }), volScale: 0.5,
    update(t) { const front = -18000 + 900 * t;
      const pl = []; const HS = [900, 2600, 1500, 4200, 2000, 5200], ZS = [0, -2200, 2000, -900, 1100, 300], XS = [0, -1400, -900, -3200, -2600, -4800];
      for (let i = 0; i < 6; i++) pl.push({ base: [front + XS[i], -60, ZS[i]], r0: i ? 700 + 120 * i : 1500, spread: i ? 0.32 : 0.7, height: HS[i], density: 1.4, rise: 140, wind: [0.5, 0.1], noiseScale: 1 / 520, fireH: 140, fireEmis: 16, seed: 0.17 * i });
      v.setPlumes(pl); v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 16, V3(1500, 25, 1800), V3(1300, 28, 1700), V3(front, 1200, 0), V3(front, 1200, 0), { focal: 24, shake: 0.2 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 12: darkness at noon =====================
export async function KJ1(ctx) {
  const W = coastWorld(ctx, 'ash', { extent: 120, lamps: 0 }); const { scene, camera } = W;
  W.terrain.setMud?.(0.6); ATM.uFogDensity.value = 0.00015; W.lights.hemi.intensity = 1.3;
  const rx = (z) => shoreX(z) - 120;
  const { P, R } = people(scene, 30, 121, (rnd) => { const z = -40 + rnd() * 160; return V3(rx(z) + (rnd() - 0.5) * 6, 0, z); });
  const lamps = []; for (let i = 0; i < 6; i++) { const l = new THREE.PointLight(new THREE.Color(1, 0.62, 0.3), 3, 18, 1.6); scene.add(l); lamps.push(l); }
  const fall = ashFall(ctx, scene, 5000, { size: [40, 20, 50], speed: 4, color: [0.06, 0.056, 0.05], thick: 0.035 });
  return { scene, camera, look: look('ash', { uExposure: 2.6 }),
    update(t) { R.forEach((r, i) => { const z = r.p.z + (i % 2 ? 1 : -1) * 1.1 * t; P.set(i, V3(r.p.x, coastH(r.p.x, z), z), i % 2 ? 0 : Math.PI, 1, t * 3 + i, { armsUp: i % 3 === 0 ? 0.9 : 0, lean: 0.25 }); }); P.commit();
      lamps.forEach((l, i) => { const r = R[i * 4], z = r.p.z + (i * 4 % 2 ? 1 : -1) * 1.1 * t; l.position.set(r.p.x + 0.4, coastH(r.p.x, z) + 1.3, z); l.intensity = 70 * (0.85 + 0.15 * Math.sin(t * 9 + i)); });
      const z0 = 30; move(camera, ctx, t, 16, V3(rx(z0) + 2, coastH(rx(z0), z0) + 1.8, z0), V3(rx(z0) + 1.5, coastH(rx(z0), z0) + 1.9, z0 + 10), V3(rx(80), 2, 80), V3(rx(100), 2.2, 100), { focal: 24 }); fall(t, camera); return ret(ctx, camera); } };
}
// ===================== CHAPTER 13: the island that vanished =====================
function islandView(stage) {
  return async (ctx) => {
    const post = stage !== 'pre';
    const W = islandWorld(ctx, 'day', { stage, center: V3(0, 0, 0), extent: 5000, near: NEAR_ISL, green: post ? 0.1 : 1, ash: post ? 0.9 : 0 }); const { scene, camera } = W;
    return { scene, camera, look: look('day'),
      update(t) { move(camera, ctx, t, 12, V3(-9000, 2600, -9000), V3(-8400, 2500, -8200), V3(0, 0, 400), V3(0, 0, 500), { focal: 28 }); return ret(ctx, camera); } };
  };
}
export const KK2a = islandView('pre');
export const KK2b = islandView('post');
export async function KK1(ctx) {   // the cliff of Rakata over the empty sea, pumice rafts
  const W = islandWorld(ctx, 'grey', { stage: 'post', center: RAKATA, extent: 2500, near: [-2500, 2500, -2500, 2600], green: 0.1, ash: 0.95 }); const { scene, camera } = W;
  const pum = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), lit([0.62, 0.6, 0.55], 1, 0, 'kkpum'), 9000); const m = new THREE.Matrix4(), rnd = mulberry32(5);
  for (let i = 0; i < 9000; i++) { const x = -2400 + rnd() * 4800, z = -2400 + rnd() * 4000, s = 1 + rnd() * 3; m.compose(V3(x, 0.1, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(), rnd() * 6, rnd())), V3(s, s * 0.4, s)); pum.setMatrixAt(i, m); }
  scene.add(pum);
  return { scene, camera, look: look('grey'),
    update(t) { pum.position.y = 0.3 * Math.sin(t * 0.8); move(camera, ctx, t, 16, V3(-1100, 60, -300), V3(-700, 90, 300), V3(RAKATA.x, 420, RAKATA.z), V3(RAKATA.x + 200, 420, RAKATA.z), { focal: 26 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 14: the reckoning – Anjer after =====================
export async function KL1(ctx) {
  const W = coastWorld(ctx, 'grey', { extent: 300, town: false, broken: 0.8, boats: 0 }); const { scene, camera } = W;
  W.terrain.setMud(1);
  // the stumps of houses and scattered timber
  const rnd = mulberry32(31), deb = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lit([0.3, 0.25, 0.2], 1, 0, 'kkdeb'), 4000); const m = new THREE.Matrix4();
  for (let i = 0; i < 4000; i++) { const z = -650 + rnd() * 1300, x = shoreX(z) - 20 - rnd() * 600; m.compose(V3(x, coastH(x, z) + 0.2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(), rnd() * 6, rnd())), V3(0.3 + rnd() * 5, 0.2 + rnd() * 0.4, 0.3 + rnd() * 0.6)); deb.setMatrixAt(i, m); }
  deb.castShadow = deb.receiveShadow = true; scene.add(deb);
  const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), lit([0.7, 0.68, 0.62], 1, 0, 'kkstump'), 120);
  for (let i = 0; i < 120; i++) { const z = -500 + rnd() * 1000, x = shoreX(z) - 60 - rnd() * 300; const h = 0.5 + rnd() * 2.5; m.compose(V3(x, coastH(x, z) + h / 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd() * 3, 0)), V3(4 + rnd() * 8, h, 0.4)); walls.setMatrixAt(i, m); }
  walls.castShadow = true; scene.add(walls);
  const s = makeSteamer({ len: 46 }); s.position.set(shoreX(200) - 900, coastH(shoreX(200) - 900, 200) + 1, 200); s.rotation.set(0.15, 2.2, 0.25); scene.add(s);
  return { scene, camera, look: look('grey', { uLookSat: 0.45 }),
    update(t) { move(camera, ctx, t, 16, V3(300, 120, -300), V3(150, 100, -100), V3(-300, 0, 100), V3(-600, 0, 220), { focal: 26 }); return ret(ctx, camera); } };
}
export async function KL2(ctx) {   // a steamer pushing through pumice rafts
  const W = baseWorld(ctx, 'grey', { center: V3(0, 0, 0), extent: 160, near: [-700, 700, -700, 700], chop: 0.3 }); const { scene, camera } = W;
  const s = makeSteamer({ len: 70 }); scene.add(s);
  const pum = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), lit([0.6, 0.58, 0.53], 1, 0, 'kkpum2'), 20000); const m = new THREE.Matrix4(), rnd = mulberry32(6);
  for (let i = 0; i < 20000; i++) { const x = -700 + rnd() * 1400, z = -700 + rnd() * 1400; if (Math.abs(z) < 9 && x > -40) continue; const s2 = 0.3 + rnd() * 1.6; m.compose(V3(x, 0.05, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(), rnd() * 6, rnd())), V3(s2, s2 * 0.5, s2)); pum.setMatrixAt(i, m); }
  scene.add(pum);
  return { scene, camera, look: look('grey'),
    update(t) { s.position.set(-30 + 4 * t, 0.2 * Math.sin(t), 0); s.rotation.set(0, 0, 0.01 * Math.sin(t)); pum.position.y = 0.1 * Math.sin(t * 0.7);
      move(camera, ctx, t, 16, V3(70, 26, 60), V3(80, 30, 40), s.position.clone().add(V3(0, 5, 0)), s.position.clone().add(V3(20, 5, 0)), { focal: 28 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 15: red skies =====================
export async function KM1(ctx) {   // a blood-red sunset over a calm sea
  const W = baseWorld(ctx, 'red', { center: V3(0, 0, 0), extent: 160, near: [-900, 900, -900, 900], chop: 0.3 }); const { scene, camera } = W;
  const b = makeBarque({ len: 50 }); b.position.set(-500, 0, 100); b.rotation.y = 0.3; scene.add(b);
  return { scene, camera, look: look('red'),
    update(t) { b.position.y = 0.2 * Math.sin(t * 0.8); move(camera, ctx, t, 16, V3(300, 8, 60), V3(260, 9, 40), V3(-3000, 120, 300), V3(-3000, 160, 200), { focal: 30 }); return ret(ctx, camera); } };
}
export async function KM2(ctx) {   // people on a shore watching the red sky
  const W = coastWorld(ctx, 'red', { extent: 160, sun: [100, 3] }); const { scene, camera } = W;
  const { P, R } = people(scene, 26, 141, (rnd) => { const z = -40 + rnd() * 100; return V3(shoreX(z) - 2 - rnd() * 12, 0, z); });
  return { scene, camera, look: look('red'),
    update(t) { W.palms.sway(t, 0.4); R.forEach((r, i) => P.set(i, V3(r.p.x, coastH(r.p.x, r.p.z), r.p.z), Math.PI / 2 + 0.25 * Math.sin(i), 0, 0, { armsUp: i % 7 === 0 ? 0.35 : 0 })); P.commit();
      move(camera, ctx, t, 16, V3(shoreX(-70) - 30, 2, -70), V3(shoreX(-60) - 26, 2.2, -60), V3(800, 60, 60), V3(800, 80, 80), { focal: 26 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 16: the telegraph =====================
export async function KN1(ctx) {
  const W = baseWorld(ctx, 'night', { sea: false, extent: 10 }); const { scene, camera } = W; camera.near = 0.02; camera.far = 200;
  const wood = lit([0.3, 0.2, 0.12], 0.7, 0, 'kkwood'), brass = lit([0.75, 0.55, 0.25], 0.35, 0.9, 'kkbrass'), wall = lit([0.55, 0.5, 0.42], 0.95, 0, 'kkwall');
  const room = new THREE.Mesh(new THREE.BoxGeometry(8, 4, 8), wall); room.material.side = THREE.BackSide; room.position.y = 2; scene.add(room);
  const desk = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 1.1), wood); desk.position.set(0, 0.9, 0); desk.castShadow = desk.receiveShadow = true; scene.add(desk);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.12), wood); base.position.set(0, 0.955, 0.15); scene.add(base);
  const lever = new THREE.Group(); lever.position.set(0.0, 0.99, 0.15); scene.add(lever);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.012, 0.02), brass); arm.position.x = 0.03; lever.add(arm);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 16), lit([0.08, 0.07, 0.06], 0.4, 0, 'kkknob')); knob.position.set(0.11, 0.015, 0); lever.add(knob);
  const tape = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.03), lit([0.9, 0.86, 0.75], 0.9, 0, 'kktape')); tape.rotation.x = -Math.PI / 2; tape.position.set(-0.5, 0.942, 0.1); scene.add(tape);
  const reg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.2), brass); reg.position.set(-0.6, 1.02, -0.15); scene.add(reg);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), lit([0.9, 0.88, 0.8], 0.9, 0, 'kkpaper')); paper.rotation.set(-Math.PI / 2, 0, 0.2); paper.position.set(0.45, 0.942, 0.1); scene.add(paper);
  const lampG = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.6, 1.2) })); lampG.position.set(0.8, 1.25, -0.3); scene.add(lampG);
  const L = new THREE.PointLight(new THREE.Color(1, 0.68, 0.35), 6, 8, 1.6); L.position.copy(lampG.position); L.castShadow = true; scene.add(L);
  // the dots and dashes of "KRAKATOA"
  const morse = '-.- .-. .- -.- .- - --- .-'; const seq = []; let tt = 0.6; for (const c of morse) { if (c === ' ') { tt += 0.35; continue; } const d = c === '.' ? 0.12 : 0.36; seq.push([tt, tt + d]); tt += d + 0.12; }
  return { scene, camera, look: look('night', { uExposure: 1.2, uBloom: 0.2 }),
    update(t) { const tl = t % 8; const down = seq.some(([a, b]) => tl > a && tl < b); lever.rotation.z = down ? -0.06 : 0; L.intensity = 6 * (0.92 + 0.08 * Math.sin(t * 7));
      move(camera, ctx, t, 14, V3(0.75, 1.4, 1.0), V3(0.5, 1.3, 0.75), V3(0.0, 0.98, 0.1), V3(0.0, 0.97, 0.12), { focal: 35, shake: 0.06 }); return ret(ctx, camera); } };
}
// ===================== CHAPTER 17: the child of Krakatoa =====================
function anakWorld(ctx, mode, o = {}) { KOPTS.anakH = o.anakH ?? 330; KOPTS.anakCollapse = o.collapse ?? 0; return islandWorld(ctx, mode, Object.assign({ stage: 'anak', center: ANAK, extent: 3000, near: NEAR_ISL, green: 0.6, jungle: false }, o)); }
export async function KO1(ctx) {   // dusk: Anak Krakatau throwing up glowing bombs and ash
  const W = anakWorld(ctx, 'dawn', { sun: [280, 4] }); const { scene, camera } = W;
  const top = V3(ANAK.x, 330, ANAK.z);
  const v = eruptionVol(ctx, scene, { box: BOX_ISL, sunDir: W.sunDir, sunCol: [1.2, 0.6, 0.3], fire: [10, 3.5, 0.6], firePos: [top.x, 400, top.z] });
  const bombs = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 1.6, 0.3) }), 160); scene.add(bombs);
  const rnd = mulberry32(17), B = Array.from({ length: 160 }, () => ({ t0: rnd() * 6, vx: (rnd() - 0.5) * 140, vz: (rnd() - 0.5) * 140, vy: 120 + rnd() * 120, s: 3 + rnd() * 5 })); const m = new THREE.Matrix4();
  return { scene, camera, look: look('dawn', { uBloom: 0.15 }), volScale: 0.5,
    update(t) { v.setPlumes(puffs(top, t, { period: 3, h: 3200, r: 160, dens: 1.2 }).map(p => Object.assign(p, { fireH: 120, fireEmis: 10 }))); v.update(t, Math.round(t * 24), camera);
      B.forEach((b, i) => { const dt = (t + b.t0) % 6; const p = V3(top.x + b.vx * dt, top.y + b.vy * dt - 4.9 * dt * dt * 3, top.z + b.vz * dt); m.compose(p, new THREE.Quaternion(), V3(b.s, b.s, b.s).multiplyScalar(p.y > 0 ? 1 : 0)); bombs.setMatrixAt(i, m); }); bombs.instanceMatrix.needsUpdate = true;
      move(camera, ctx, t, 16, V3(ANAK.x + 4200, 120, ANAK.z + 3000), V3(ANAK.x + 3800, 140, ANAK.z + 2600), V3(top.x, 600, top.z), V3(top.x, 800, top.z), { focal: 28 }); return ret(ctx, camera); } };
}
export async function KO2(ctx) {   // 22 December 2018, night: the flank collapses into the sea, the wave goes out
  const W = anakWorld(ctx, 'night', { collapse: 1 }); const { scene, camera, ocean } = W; night(W);
  const top = V3(ANAK.x, 200, ANAK.z);
  const v = eruptionVol(ctx, scene, { box: BOX_ISL, sunDir: W.sunDir, sunCol: [0.02, 0.02, 0.02], amb: [0.01, 0.01, 0.012], ambBot: [0.01, 0.006, 0.004], fire: [30, 9, 1.5], firePos: [top.x, 300, top.z] });
  const L = lightning(scene, { center: top, spread: 3000, hmin: 1500, hmax: 8000, n: 8, seed: 21 });
  return { scene, camera, look: look('night', { uExposure: 1.8 }), volScale: 0.5,
    update(t) { v.setPlumes(column(top, 0.45, { H: 14000, umbrella: 0.4, fire: 0.8 })); v.update(t, Math.round(t * 24), camera); const fl = L(t); W.lights.hemi.intensity = 0.25 + 2.5 * fl;
      wave(ocean, t, { x0: ANAK.x - 400, x1: ANAK.x - 5200, t0: 1, t1: 16, H: 8, W: 100, draw: 1 }); ocean.uniforms.uSunCol.value.setRGB(0.4 * fl, 0.4 * fl, 0.5 * fl);
      move(camera, ctx, t, 16, V3(ANAK.x - 6000, 140, ANAK.z + 1200), V3(ANAK.x - 6000, 150, ANAK.z + 1000), V3(top.x, 1500, top.z), V3(top.x, 1800, top.z), { focal: 26 }); return ret(ctx, camera); } };
}
export async function KO3(ctx) {   // today: the caldera from high above, Anak Krakatau quietly steaming; pull back
  const W = anakWorld(ctx, 'day', { collapse: 1, anakH: 160, green: 0.7 }); const { scene, camera } = W;
  const top = V3(ANAK.x, 160, ANAK.z);
  const v = eruptionVol(ctx, scene, { box: BOX_ISL, sunDir: W.sunDir });
  return { scene, camera, look: look('day'), volScale: 0.5,
    update(t) { v.setPlumes(puffs(top, t, { period: 9, h: 1500, r: 140, dens: 0.5 })); v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 18, V3(ANAK.x + 1500, 1500, ANAK.z + 2500), V3(ANAK.x + 9000, 5000, ANAK.z + 9000), V3(top.x, 100, top.z), V3(-300, 0, 0), { focal: 26 }); return ret(ctx, camera); } };
}
