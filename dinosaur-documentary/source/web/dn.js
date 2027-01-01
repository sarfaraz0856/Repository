// THE LAST DAY OF THE DINOSAURS – all shots (16 s each)
import * as THREE from 'three';
import { ATM } from './lib/atmos.js';
import * as S from './lib/sahara.js';
import * as D from './lib/dino.js';
import { move, eruptionVol, baseWorld, MODES, glow } from './lib/krakatoa.js';
import { Streaks } from './lib/fx.js';
import { ashFall } from './pomp3.js';
import { dcam } from './pomp1.js';
import { easeInOutSine } from './lib/util.js';
const { V3, world, look, smoothstep, lerp, clamp, mulberry32, fbm, lit } = S;
const ret = (ctx, camera, o = {}) => dcam(ctx, camera) || o;
const WATER = [[0.012, 0.07, 0.08], [0.05, 0.16, 0.14], [0.5, 0.62, 0.76]];
const H = (x, z) => D.cretH(x, z) + 0.25, G = (x, y, z) => V3(x, H(x, z) + y, z);
function scatter(n, seed, fn) { const rnd = mulberry32(seed), out = []; for (let i = 0; i < n * 12 && out.length < n; i++) { const p = fn(rnd); if (p) out.push(p); } return out; }
const face = (o, dir) => { o.rotation.y = -Math.atan2(dir.z, dir.x); };
// walk an animal over the ground: k = phase per metre
function stroll(o, p0, dir, v, k, gait = 1, hfn = H) { const ph = (p0.x * 0.37 + p0.z * 0.91) % 6.28; return (t) => { const x = p0.x + dir.x * v * t, z = p0.z + dir.z * v * t; o.position.set(x, hfn(x, z), z); face(o, dir); o.walk(t * v * k + ph, gait); return o.position; }; }
// the Cretaceous coast: terrain, sea, conifers, ferns near the camera
function land(ctx, mode, c, o = {}) {
  const cf = o.cfn || D.cretCol;
  const W = world(ctx, mode, D.cretH, cf, Object.assign({ center: c, extent: 500, size: 24000, seg: 560, cx: c.x, cz: c.z, sea: true, near: [c.x - 2600, c.x + 2600, c.z - 2600, c.z + 2600], water: WATER, chop: 0.4, key: 'dnterr',
    fine: { size: 420, seg: 500, cx: c.x, cz: c.z } }, o));
  const R = o.treeR || 1600, n = o.trees ?? 5000;
  if (n) { const list = scatter(n, o.tseed || 5, (r) => { const a = r() * 6.283, d = Math.sqrt(r()) * R, x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d, h = H(x, z); if (h < 2.2) return null; if (fbm(x / 260, z / 260, 3) < (o.gap ?? 0.47)) return null; if (o.clear && o.clear(x, z)) return null; return [x, h, z, 0.7 + r() * 0.6]; });
    W.trees = D.conifers(list, { seed: 3, tint: o.treeTint || [0.06, 0.13, 0.05] }); W.scene.add(W.trees); }
  if (o.ferns !== 0) { const f = o.fernR || 60, fc = o.fernC || c, ft = o.fernTint || [0.2, 0.42, 0.1];
    W.ferns = S.tufts(H, [fc.x - f, fc.x + f, fc.z - f, fc.z + f], o.ferns || 14000, { tint: ft, h: 1.2, minY: 0.8, seed: 9 }); W.scene.add(W.ferns);
    const bl = []; scatter(o.bushes ?? 300, 31, (r) => { const x = fc.x + (r() - 0.5) * f * 5, z = fc.z + (r() - 0.5) * f * 5, h = H(x, z); if (h < 1.5 || fbm(x / 30, z / 30, 2) < 0.5) return null; if (o.clear && o.clear(x, z) && r() < 0.85) return null;
      for (let i = 0; i < 6; i++) { const bx = x + (r() - 0.5) * 2.4, bz = z + (r() - 0.5) * 2.4; bl.push([bx, H(bx, bz) + r() * 0.5, bz, 0.5 + r() * 0.7]); } return 1; });
    W.scene.add(S.blobs(bl, { tint: [0.06, 0.14, 0.035], flat: 1.0, key: 'dnbush' })); }
  return W;
}
const meadow = (c, r) => (x, z) => Math.hypot(x - c.x, z - c.z) < r;

// ===================== the living world =====================
export async function DA1(ctx) {   // dawn: gliding over the coastal forest and the river
  const c = V3(-700, 0, 300), W = land(ctx, 'sdawn', c, { extent: 3000, trees: 11000, treeR: 3600, ferns: 0, fine: null }); const { scene, camera } = W;
  return { scene, camera, look: look('sdawn'),
    update(t) { move(camera, ctx, t, 16, V3(1700, 430, 2500), V3(1000, 330, 1700), V3(-900, 10, 100), V3(-1300, 10, -200), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function DA2(ctx) {   // a herd of duck-billed dinosaurs crossing a meadow
  const c = V3(-760, 0, 20), W = land(ctx, 'sdawn', c, { clear: meadow(c, 75), fernR: 70, ferns: 12000 }); const { scene, camera } = W;
  const dir = V3(1, 0, 0.18).normalize(), rnd = mulberry32(4);
  const herd = Array.from({ length: 9 }, (_, i) => { const a = D.makeBiped('hadro', { seed: i + 1, scale: i % 4 === 3 ? 0.55 : 1 }); scene.add(a); return stroll(a, V3(c.x - 46 + i * 8.5 + rnd() * 4, 0, c.z - 16 + rnd() * 26), dir, 1.5, 1.25 / (i % 4 === 3 ? 0.55 : 1), 0.9); });
  return { scene, camera, look: look('sdawn'),
    update(t) { herd.forEach(f => f(t)); move(camera, ctx, t, 16, G(c.x + 30, 2.0, c.z + 30), G(c.x + 26, 2.6, c.z + 24), G(c.x - 4, 3.2, c.z), G(c.x + 6, 3.2, c.z), { focal: 30, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function DA3(ctx) {   // Tyrannosaurus rex walking past, low camera
  const c = V3(-900, 0, -320), W = land(ctx, 'sgreen', c, { clear: meadow(c, 60), fernR: 60 }); const { scene, camera } = W;
  const rex = D.makeBiped('trex', { seed: 2 }); scene.add(rex); const go = stroll(rex, V3(c.x - 24, 0, c.z - 6), V3(1, 0, 0.22).normalize(), 2.1, 1.05);
  return { scene, camera, look: look('sgreen', { uExposure: 0.95 }),
    update(t) { const p = go(t); move(camera, ctx, t, 16, G(c.x + 20, 1.5, c.z + 20), G(c.x + 16, 1.9, c.z + 16), p.clone().add(V3(2, 3.6, 0)), p.clone().add(V3(2, 3.9, 0)), { focal: 26, shake: 0.12, jolt: 0.25 * Math.abs(Math.sin(t * 2.1 * 1.05)) * smoothstep(40, 14, p.distanceTo(camera.position)) }); return ret(ctx, camera); } };
}
export async function DA4(ctx) {   // two Triceratops grazing
  const c = V3(-1050, 0, -40), W = land(ctx, 'sgreen', c, { clear: meadow(c, 55), fernR: 50, ferns: 12000, bushes: 0 }); const { scene, camera } = W;
  const a = D.makeTrike({ seed: 1 }), b = D.makeTrike({ seed: 2, scale: 0.86 }); scene.add(a, b);
  const ga = stroll(a, V3(c.x - 6, 0, c.z), V3(1, 0, 0.1).normalize(), 0.35, 3.0, 0.7), gb = stroll(b, V3(c.x + 3, 0, c.z - 9), V3(0.9, 0, 0.44).normalize(), 0.3, 3.4, 0.7);
  return { scene, camera, look: look('sgreen'),
    update(t) { ga(t); gb(t); a.userData.head.rotation.z = -0.5 - 0.12 * Math.sin(t * 0.9); b.userData.head.rotation.z = -0.35 + 0.1 * Math.sin(t * 0.7 + 1);
      move(camera, ctx, t, 16, G(c.x + 15, 1.6, c.z + 13), G(c.x + 12, 1.9, c.z + 15), G(c.x, 1.9, c.z - 2), G(c.x + 2, 1.9, c.z - 2), { focal: 34, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function DA5(ctx) {   // T. rex roaring against the low sun
  const c = V3(-1500, 0, -800), W = land(ctx, 'sdusk', c, { clear: meadow(c, 90), trees: 3500, fernR: 50 }); const { scene, camera } = W;
  const rex = D.makeBiped('trex', { seed: 3 }); scene.add(rex); const sd = V3(W.sunDir.x, 0, W.sunDir.z).normalize(), side = V3(-sd.z, 0, sd.x);
  rex.position.copy(G(c.x, 0, c.z)); face(rex, side);
  return { scene, camera, look: look('sdusk'),
    update(t) { const r = smoothstep(5, 6.5, t) * (1 - smoothstep(10, 11.5, t)); rex.walk(t * 0.5, 0.08); rex.userData.jaw.rotation.z = -0.5 * r; rex.userData.head.rotation.z = 0.35 * r + 0.03 * Math.sin(t * 22) * r;
      const p0 = rex.position.clone().addScaledVector(sd, -34).add(V3(0, 1.2, 0)).addScaledVector(side, -6), p1 = rex.position.clone().addScaledVector(sd, -28).add(V3(0, 1.4, 0)).addScaledVector(side, 3);
      move(camera, ctx, t, 16, p0, p1, rex.position.clone().add(V3(0, 4.4, 0)), rex.position.clone().add(V3(0, 4.8, 0)), { focal: 40, shake: 0.08, jolt: 0.6 * r }); return ret(ctx, camera); } };
}
export async function DA6(ctx) {   // a small feathered dinosaur among the ferns
  const c = V3(-820, 0, -150), W = land(ctx, 'sgreen', c, { clear: meadow(c, 30), fernR: 14, ferns: 9000, fine: { size: 80, seg: 300, cx: c.x, cz: c.z } }); const { scene, camera } = W;
  camera.near = 0.1; camera.updateProjectionMatrix(); const r = D.makeBiped('raptor', { seed: 5 }); scene.add(r); const go = stroll(r, V3(c.x - 1.6, 0, c.z), V3(1, 0, 0.3).normalize(), 0.28, 6.5, 0.8);
  return { scene, camera, look: look('sgreen', { uExposure: 0.95 }),
    update(t) { const st = smoothstep(6, 7, t) * (1 - smoothstep(11, 12, t)); const p = go(t - 5 * smoothstep(6, 12, t) * 0 - 0); r.userData.head.rotation.y = 0.7 * Math.sin(t * 0.9) * (0.3 + st); r.userData.head.rotation.z = 0.1 + 0.15 * st;
      move(camera, ctx, t, 16, G(c.x + 3.6, 1.0, c.z + 4.6), G(c.x + 4.4, 1.05, c.z + 3.8), p.clone().add(V3(0.2, 0.7, 0)), p.clone().add(V3(0.2, 0.75, 0)), { focal: 50, shake: 0.06 }); return ret(ctx, camera); } };
}
// ===================== sky and sea =====================
export async function DB1(ctx) {   // giant pterosaurs gliding along the coast
  const c = V3(150, 0, -400), W = land(ctx, 'sdawn', c, { extent: 1500, trees: 6000, treeR: 2600, ferns: 0, fine: null }); const { scene, camera } = W;
  const dir = V3(0.12, 0, 1).normalize(), P = [[0, 0, 0], [-14, 5, -22], [16, -4, -40]].map(([x, y, z], i) => { const p = D.makePtero({ span: 10 - i, seed: i + 1 }); scene.add(p); face(p, dir); return [p, V3(x, y, z)]; });
  return { scene, camera, look: look('sdawn'),
    update(t) { const b = V3(c.x + 120, 75, c.z - 200).addScaledVector(dir, 14 * t); P.forEach(([p, o], i) => { p.position.copy(b).add(o); p.position.y += 1.2 * Math.sin(t * 0.6 + i); p.rotation.z = 0; p.rotation.x = 0.12 * Math.sin(t * 0.4 + i * 2); p.flap(t * 2.2 + i, 0.1 + 0.25 * smoothstep(9, 10, t) * (1 - smoothstep(12, 13, t))); });
      move(camera, ctx, 0, 1, b.clone().add(V3(26, 7, -20 + t * 1.2)), V3(0, 0, 0), b.clone().add(V3(0, 0, -6)), V3(0, 0, 0), { focal: 30, t, shake: 0.1 }); return ret(ctx, camera); } };
}
function under(ctx) {   // an underwater world
  const bg = [0.012, 0.085, 0.115], W = baseWorld(ctx, 'day', { sea: false, far: 3000, center: V3(0, -20, 0), extent: 70, skyO: { uZenith: bg, uHorizon: bg, uDawn: [0, 0, 0], uCloudBright: bg, uCloudShade: bg, uSunCol: [0, 0, 0], uSunDisk: 0 } });
  ATM.uFogColor.value.setRGB(...bg); ATM.uFogDensity.value = 0.02; ATM.uFogHeight.value = 1e6; ATM.uGlowCol.value.setRGB(0, 0, 0);
  W.sun.color.setRGB(0.5, 0.95, 1.0); W.sun.intensity = 2.2; W.lights.hemi.intensity = 1.3;
  const bed = S.makeTerrain((x, z) => -34 + 3 * fbm(x / 40, z / 40, 3) + 0.4 * fbm(x / 5, z / 5, 2), (x, z) => { const v = 0.7 + 0.5 * fbm(x / 12, z / 12, 3); return [0.3 * v, 0.33 * v, 0.27 * v]; }, { size: 500, seg: 240, key: 'dnbed' }); W.scene.add(bed);
  const rnd = mulberry32(7); W.am = Array.from({ length: 16 }, (_, i) => { const a = D.makeAmmonite({ r: 0.35 + rnd() * 0.4, seed: i }); a.userData.p = V3(-30 + rnd() * 60, -26 + rnd() * 14, -22 + rnd() * 40); a.rotation.y = rnd() * 6.28; W.scene.add(a); return a; });
  W.drift = (t) => W.am.forEach((a, i) => { a.position.copy(a.userData.p).add(V3(0.25 * t * Math.cos(i), 0.4 * Math.sin(t * 0.8 + i), 0.2 * t * Math.sin(i))); a.rotation.z = 0.15 * Math.sin(t * 0.6 + i); a.wave(t * 2 + i); });
  return W;
}
export async function DB2(ctx) {   // a mosasaur gliding through the sea
  const W = under(ctx), { scene, camera } = W; const m = D.makeMosasaur({}); scene.add(m);
  return { scene, camera, look: look('sgreen', { uExposure: 1.0, uLookSat: 1.0, uVignette: 0.6 }),
    update(t) { W.drift(t); m.position.set(-34 + 3.6 * t, -17 + 1.5 * Math.sin(t * 0.3), -3 + 4 * Math.sin(t * 0.2)); m.rotation.y = -0.2 * Math.cos(t * 0.2) * 0.3; m.swim(t * 2.4); m.userData.jaw.rotation.z = -0.25 * smoothstep(8, 9, t) * (1 - smoothstep(10, 11, t));
      move(camera, ctx, t, 16, V3(6, -20, 22), V3(12, -19, 18), m.position.clone().add(V3(3, 0, 0)), m.position.clone().add(V3(2, 0, 0)), { focal: 24, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function DB3(ctx) {   // ammonites drifting
  const W = under(ctx), { scene, camera } = W; const a0 = W.am[0]; a0.userData.p.set(0, -22, 0); W.am[1].userData.p.set(2.2, -21.2, -2.5); W.am[2].userData.p.set(-2.6, -22.8, -1.6);
  return { scene, camera, look: look('sgreen', { uExposure: 1.0, uVignette: 0.6 }),
    update(t) { W.drift(t); move(camera, ctx, t, 16, V3(3.6, -21.6, 4.6), V3(2.6, -21.4, 3.6), a0.position.clone(), a0.position.clone(), { focal: 32, shake: 0.08 }); return ret(ctx, camera); } };
}
// ===================== India =====================
const decH = (x, z) => 20 + 30 * fbm(x / 1800, z / 1800, 4) + 1.5 * fbm(x / 60, z / 60, 2) - 5 * Math.exp(-(((z - fisZ(x)) / 30) ** 2));
const fisZ = (x) => 120 * Math.sin(x / 700) + 40 * Math.sin(x / 190 + 1);
const decCol = (x, z, h, ny) => { const v = 0.7 + 0.6 * fbm(x / 80, z / 80, 3); const hot = Math.exp(-(((z - fisZ(x)) / 60) ** 2)); return [0.07 * v + 0.05 * hot, 0.06 * v, 0.055 * v]; };
export async function DC1(ctx) {   // the Deccan: a fissure pouring lava at night
  const W = world(ctx, 'night', decH, decCol, { center: V3(0, 20, 0), extent: 1200, size: 20000, seg: 600, key: 'dndec' }); const { scene, camera } = W; S.stars(scene, { n: 2500 });
  const pts = []; for (let x = -3000; x <= 3000; x += 30) pts.push(V3(x, decH(x, fisZ(x)) + 1.2, fisZ(x)));
  const lava = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 9, 5, false), glow([7, 1.6, 0.18])); lava.scale.y = 0.25; lava.position.y = 28 * 0.75; scene.add(lava);
  const L = [-900, -300, 300, 900].map(x => { const l = new THREE.PointLight(new THREE.Color(1, 0.35, 0.08), 6e5, 1400, 1.4); l.position.set(x, decH(x, fisZ(x)) + 40, fisZ(x)); scene.add(l); return l; });
  const N = 1400, St = new Streaks(ctx, N, { layer: 2, minPx: 1.4 }); scene.add(St.mesh); const rnd = mulberry32(3), Pp = Array.from({ length: N }, () => ({ x: -1400 + rnd() * 2800, ph: rnd() * 3, vx: (rnd() - 0.5) * 22, vz: (rnd() - 0.5) * 22, vy: 30 + rnd() * 45, T: 2 + rnd() * 2 }));
  const v = eruptionVol(ctx, scene, { box: [[-4000, 0, -2500], [4000, 5000, 2500]], sunDir: W.sunDir, sunCol: [0.03, 0.03, 0.04], amb: [0.02, 0.018, 0.018], ambBot: [0.12, 0.04, 0.01], fire: [7, 2, 0.35], firePos: [0, 60, 0] });
  const a = V3(0, 0, 0), b = V3(0, 0, 0);
  return { scene, camera, look: look('night', { uExposure: 0.9, uBloom: 0.18 }), volScale: 0.5,
    update(t) { Pp.forEach((p, i) => { const u = ((t + p.ph) % p.T), z0 = fisZ(p.x), y0 = decH(p.x, z0); const f = (q) => a.set(p.x + p.vx * q, y0 + p.vy * q - 12 * q * q, z0 + p.vz * q); f(u); b.copy(a); f(u + 0.05); const k = 1 - u / p.T; St.set(i, b, a, 0.7, 7 * k, 1.8 * k * k, 0.2 * k, 1); }); St.commit(camera);
      L.forEach((l, i) => { l.intensity = 6e5 * (0.8 + 0.2 * Math.sin(t * 7 + i * 2)); });
      v.setPlumes([-1500, -500, 500, 1500].map((x, i) => ({ base: [x, 0, fisZ(x)], r0: 420, spread: 0.3, height: 3600, density: 0.7, rise: 120, wind: [0.5, 0.3], noiseScale: 1 / 600, fireH: 120, fireEmis: 3, seed: 0.2 * i + 0.1 }))); v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 16, V3(1500, 190, 1100), V3(1100, 150, 800), V3(-300, 60, 0), V3(-700, 80, 0), { focal: 26, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function DC2(ctx) {   // India: a nest of eggs, Rajasaurus passing behind
  const c = V3(-1300, 0, 900), dry = D.tone(D.cretCol, [1.35, 1.0, 0.8], 0.25), W = land(ctx, 'sgreen', c, { cfn: dry, clear: meadow(c, 60), trees: 2500, ferns: 3000, fernR: 40, fernTint: [0.25, 0.27, 0.08], fine: { size: 120, seg: 320, cx: c.x, cz: c.z } }); const { scene, camera } = W;
  const egg = lit([0.8, 0.76, 0.66], 0.6, 0, 'dnegg'), nest = lit([0.36, 0.28, 0.18], 1, 0, 'dnnest'), rnd = mulberry32(8);
  for (const [nx, nz] of [[0, 0], [5.5, -3], [-4, -6.5], [8, 5]]) { const y = H(c.x + nx, c.z + nz); const rim = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.24, 8, 22), nest); rim.rotation.x = Math.PI / 2; rim.position.set(c.x + nx, y + 0.08, c.z + nz); rim.receiveShadow = true; scene.add(rim);
    for (let i = 0; i < 9; i++) { const a = i * 0.7 + rnd(), d = i ? 0.3 + 0.36 * (i % 2) + rnd() * 0.1 : 0; const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), egg); e.scale.set(1, 1.25, 1); e.position.set(c.x + nx + Math.cos(a) * d, y + 0.12, c.z + nz + Math.sin(a) * d); e.rotation.z = rnd() - 0.5; e.castShadow = true; scene.add(e); } }
  camera.near = 0.1; camera.updateProjectionMatrix(); const r = D.makeBiped('raja', { seed: 2 }); scene.add(r); const go = stroll(r, V3(c.x - 22, 0, c.z - 16), V3(1, 0, 0.1).normalize(), 1.5, 1.6);
  return { scene, camera, look: look('sgreen', { uHighTint: [1.08, 1.0, 0.9] }),
    update(t) { go(t); move(camera, ctx, t, 16, G(c.x + 3.4, 0.7, c.z + 4.6), G(c.x + 2.2, 0.9, c.z + 4.2), G(c.x, 0.3, c.z - 1), G(c.x, 0.9, c.z - 3), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}
const ghatH = (x, z) => { const b = 900 * fbm(x / 5000, z / 5000, 4) + 500 * smoothstep(-2000, 3000, x) - 200, st = 130; const q = b / st, f = Math.floor(q), fr = q - f; return (f + smoothstep(0.78, 1, fr)) * st + 4 * fbm(x / 120, z / 120, 3); };
const ghatCol = (x, z, h, ny) => { const v = 0.75 + 0.5 * fbm(x / 150, z / 150, 3); const top = [0.16 * v, 0.24 * v, 0.07 * v], cliff = [0.2 * v, 0.15 * v, 0.12 * v]; const k = smoothstep(0.75, 0.93, ny); return cliff.map((q, j) => lerp(q, top[j], k)); };
export async function DC3(ctx) {   // today: the stepped lava plateaus of the Deccan (Western Ghats)
  const W = world(ctx, 'sday', ghatH, ghatCol, { center: V3(0, 400, 0), extent: 5000, size: 30000, seg: 760, key: 'dnghat' }); const { scene, camera } = W;
  return { scene, camera, look: look('sday'),
    update(t) { move(camera, ctx, t, 16, V3(-5200, 1500, 4200), V3(-4200, 1350, 3200), V3(600, 500, -400), V3(1200, 500, -900), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}
// ===================== space =====================
export async function DD1(ctx) {   // the asteroid belt
  const W = D.space(ctx, { sun: [100, 4], far: 400000, extent: 4000 }); const { scene, camera } = W; const rnd = mulberry32(5);
  const A = Array.from({ length: 70 }, (_, i) => { const a = D.asteroid(20 + rnd() * rnd() * 260, i + 1, 3); a.userData = { p: V3((rnd() - 0.5) * 14000, (rnd() - 0.5) * 2600, -1000 - rnd() * 16000), ax: V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(), w: 0.05 + rnd() * 0.15, v: 8 + rnd() * 20 }; scene.add(a); return a; });
  const sun = D.glowBall(2500, [9, 7.5, 5]); sun.position.copy(W.sunDir).multiplyScalar(170000); scene.add(sun);
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.2, uVignette: 0.5 }),
    update(t) { A.forEach(a => { a.position.copy(a.userData.p).add(V3(a.userData.v * t, 0, 0)); a.setRotationFromAxisAngle(a.userData.ax, a.userData.w * t + a.userData.v); });
      move(camera, ctx, t, 16, V3(-600, 200, 2600), V3(300, 120, 1700), V3(600, 0, -5000), V3(1400, -100, -5000), { focal: 26, shake: 0.03 }); return ret(ctx, camera); } };
}
export async function DD2(ctx) {   // the asteroid, close: a city-sized rock tumbling toward a small blue Earth
  const W = D.space(ctx, { sun: [70, 14], extent: 2500 }); const { scene, camera } = W;
  const a = D.asteroid(1000, 4, 6); scene.add(a); const e = D.globe(1300, {}); e.position.copy(W.side(0.2, 0.05).multiplyScalar(-100000)).add(W.side(1.7).multiplyScalar(22000)); e.setSun(W.sunDir); scene.add(e);
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.1, uVignette: 0.5 }),
    update(t) { a.rotation.set(0.05 * t, 0.07 * t + 1, 0.02 * t); e.rotation.y = 0.01 * t;
      move(camera, ctx, 0, 1, W.side(0.75 - 0.03 * t, 0.12 + 0.006 * t).multiplyScalar(4300), V3(0, 0, 0), W.side(1.7).multiplyScalar(700), V3(0, 0, 0), { focal: 30, t, shake: 0.02 }); return ret(ctx, camera); } };
}
export async function DD3(ctx) {   // the asteroid falling toward the Earth
  const W = D.space(ctx, { sun: [60, 8], extent: 9000 }); const { scene, camera } = W;
  const e = D.globe(6000, {}); e.setSun(W.sunDir); scene.add(e); const a = D.asteroid(170, 4, 5); scene.add(a);
  const tgt = W.side(0.55, 0.15).multiplyScalar(6000), p0 = tgt.clone().multiplyScalar(3.4).add(W.side(1.4, 0.2).multiplyScalar(9000));
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.1, uVignette: 0.5 }),
    update(t) { const k = t / 19; a.position.copy(p0).lerp(tgt, k); a.rotation.set(0.2 * t, 0.3 * t, 0); e.rotation.y = 0.004 * t; e.clouds.rotation.y = 0.006 * t;
      move(camera, ctx, t, 16, p0.clone().add(W.side(0.9, 0.2).multiplyScalar(1500)), p0.clone().lerp(tgt, 0.5).add(W.side(0.9, 0.25).multiplyScalar(4200)), a.position, a.position, { focal: 34, shake: 0.03 }); return ret(ctx, camera); } };
}
export async function DD4(ctx) {   // a new star in the morning sky
  const c = V3(-1000, 0, 250), W = land(ctx, 'sdawn', c, { clear: meadow(c, 70), trees: 3500, fernR: 50 }); const { scene, camera } = W;
  const dirS = V3(0.72, 0.34, -0.3).normalize(), star = D.glowBall(1500, [14, 12, 9]); star.position.copy(c).addScaledVector(dirS, 80000); scene.add(star);
  const to = V3(dirS.x, 0, dirS.z).normalize(), rex = D.makeBiped('trex', { seed: 2 }); scene.add(rex); rex.position.copy(G(c.x + 6, 0, c.z - 4)); face(rex, to);
  const hs = [0, 1, 2].map(i => { const h = D.makeBiped('hadro', { seed: i + 3 }); scene.add(h); h.position.copy(G(c.x + 26 + i * 9, 0, c.z + 14 - i * 12)); face(h, to); return h; });
  return { scene, camera, look: look('sdawn'),
    update(t) { const up = smoothstep(3, 6, t); rex.walk(0.4 * t, 0.06); rex.userData.head.rotation.z = 0.5 * up; hs.forEach((h, i) => { h.walk(0.3 * t + i, 0.05); h.userData.head.rotation.z = 0.17 + 0.45 * smoothstep(4 + i, 7 + i, t); });
      star.set(0.75 + 0.25 * Math.sin(t * 3), 1500 + 90 * t);
      move(camera, ctx, t, 16, G(c.x - 18, 2.0, c.z + 22), G(c.x - 22, 2.4, c.z + 16), G(c.x + 43, 12, c.z - 18), G(c.x + 43, 17, c.z - 18), { focal: 24, shake: 0.08 }); return ret(ctx, camera); } };
}
// ===================== the impact =====================
import { column } from './lib/krakatoa.js';
import { makeWalkers } from './lib/pmprops.js';
const setWave = (ocean, x, Hh, Wd, draw = 0) => { const U = ocean.uniforms; U.uTsuX.value = x; U.uTsuH.value = Hh; U.uTsuW.value = Wd; U.uDraw.value = draw; U.uFoam.value = 1; U.uChop.value = 1.4; };
function shockShell(scene, c, speed = 340) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uA: { value: 0 } },
    vertexShader: `varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vN, vV; uniform float uA; void main(){ float r = pow(1.0 - abs(dot(vN, vV)), 4.0); gl_FragColor = vec4(vec3(0.9, 0.92, 0.95) * r * uA, 1.0); }` }));
  m.position.copy(c); scene.add(m);
  return (t, t0, a = 1) => { const dt = t - t0; m.visible = dt > 0; if (dt <= 0) return; m.scale.setScalar(speed * dt + 200); m.material.uniforms.uA.value = a * Math.exp(-dt / 25) * smoothstep(0, 0.4, dt); };
}
// a bright trail behind a moving point
function trail(ctx, scene, n = 70, col = [9, 5, 2]) { const St = new Streaks(ctx, n, { layer: 2, minPx: 2 }); scene.add(St.mesh); const a = V3(0, 0, 0), b = V3(0, 0, 0);
  return (camera, pos, t, thick, len = 3) => { for (let i = 0; i < n; i++) { const u0 = t - (i / n) * len, u1 = t - ((i + 1) / n) * len; if (u1 < 0) { St.hide(i); continue; } a.copy(pos(u0)); b.copy(pos(u1)); const k = 1 - i / n; St.set(i, b, a, thick * (0.3 + 0.7 * k), col[0] * k * k, col[1] * k * k * k, col[2] * k * k * k * k, 1); } St.commit(camera); }; }
// meteors raining across the sky
function meteors(ctx, scene, n, { seed = 5, R = 30000, col = [6, 2.4, 0.7] } = {}) { const St = new Streaks(ctx, n, { layer: 2, minPx: 1.3 }); scene.add(St.mesh); const rnd = mulberry32(seed), a = V3(0, 0, 0), b = V3(0, 0, 0);
  const M = Array.from({ length: n }, () => ({ az: rnd() * 6.283, el: 0.12 + rnd() * 1.2, d: rnd() * 6.283, ph: rnd() * 5, T: 1.5 + rnd() * 3, L: 0.03 + rnd() * 0.08, b: 0.4 + rnd() * 0.6 }));
  return (t, camera, amount = 1) => { M.forEach((m, i) => { if (i > n * amount) { St.hide(i); return; } const u = ((t + m.ph) % m.T) / m.T; const el = m.el - u * m.L * 2 * Math.sin(m.d + 1), az = m.az + u * m.L * 2 * Math.cos(m.d);
      const P = (e, z) => V3(Math.cos(e) * Math.cos(z), Math.sin(e), Math.cos(e) * Math.sin(z)).multiplyScalar(R).add(camera.position); a.copy(P(el, az)); b.copy(P(el + m.L * 0.5 * Math.sin(m.d + 1), az - m.L * 0.5 * Math.cos(m.d))); const k = Math.sin(u * Math.PI) * m.b; St.set(i, b, a, R * 0.0016, col[0] * k, col[1] * k, col[2] * k, 1); }); St.commit(camera); }; }
// embers rising from a fire
function embers(ctx, scene, n, c, R = 60, seed = 4) { const St = new Streaks(ctx, n, { layer: 2, minPx: 1.3 }); scene.add(St.mesh); const rnd = mulberry32(seed), a = V3(0, 0, 0), b = V3(0, 0, 0);
  const P = Array.from({ length: n }, () => ({ x: (rnd() - 0.5) * 2 * R, z: (rnd() - 0.5) * 2 * R, ph: rnd() * 6, T: 3 + rnd() * 4, v: 3 + rnd() * 6, w: rnd() * 6.28 }));
  return (t, camera, amount = 1, wind = [2, 0.5]) => { P.forEach((p, i) => { if (i > n * amount) { St.hide(i); return; } const u = (t + p.ph) % p.T, x = c.x + p.x + wind[0] * u + Math.sin(u * 2 + p.w) * 0.6, z = c.z + p.z + wind[1] * u + Math.cos(u * 1.7 + p.w) * 0.6, y = H(c.x + p.x, c.z + p.z) + 0.5 + p.v * u; a.set(x, y, z); b.set(x - wind[0] * 0.05, y - p.v * 0.05, z); const k = 1 - u / p.T; St.set(i, b, a, 0.05, 8 * k, 2.6 * k * k, 0.3 * k, 1); }); St.commit(camera); }; }
const flashK = (t, t0, rise = 0.15, fall = 3) => t < t0 ? 0 : Math.min(1, (t - t0) / rise) * Math.exp(-Math.max(0, t - t0 - rise) / fall);

export async function DE1(ctx) {   // the fireball crosses the morning sky
  const c = V3(-950, 0, 420), W = land(ctx, 'sgreen', c, { clear: meadow(c, 70), trees: 3500, fernR: 50 }); const { scene, camera } = W;
  const P0 = c.clone().add(V3(22000, 30000, -52000)), P1 = c.clone().add(V3(70000, -2000, 30000)), pos = (u) => P0.clone().lerp(P1, clamp(u / 12, 0, 1));
  const head = D.glowBall(900, [30, 22, 12]); scene.add(head); const tr = trail(ctx, scene, 80);
  const dirL = V3(1, 0, -0.2).normalize(), hs = [0, 1, 2, 3].map(i => { const h = i === 3 ? D.makeTrike({ seed: 2 }) : D.makeBiped('hadro', { seed: i + 2 }); scene.add(h); h.position.copy(G(c.x + 14 + i * 8, 0, c.z - 14 + i * 9)); face(h, dirL); return h; });
  return { scene, camera, look: look('sgreen'),
    update(t) { const p = pos(t); head.position.copy(p); head.set(t < 12 ? 1 : 0, 900 + 150 * t); tr(camera, pos, Math.min(t, 12), 500, 2.2);
      hs.forEach((h, i) => { h.walk(0.3 * t + i, 0.05); if (h.userData.kind !== 'trike') h.userData.head.rotation.z = 0.17 + 0.4 * smoothstep(1 + i, 4 + i, t); });
      const f = flashK(t, 12.2, 0.2, 2.2); W.sun.intensity = 3 + 6 * smoothstep(0, 12, t);
      const look0 = c.clone().add(V3(60, 22, -40)), look1 = c.clone().add(V3(70, 10, 20));
      move(camera, ctx, t, 16, G(c.x - 16, 2.2, c.z + 10), G(c.x - 20, 2.6, c.z + 4), look0, look1, { focal: 22, shake: 0.1, jolt: 0.3 * smoothstep(8, 12, t) }); return ret(ctx, camera, { look: { uExposure: 1 + 0.5 * smoothstep(4, 12, t) + 14 * f } }); } };
}
export async function DE2(ctx) {   // the strike, seen from space
  const W = D.space(ctx, { sun: [60, 8], extent: 9000 }); const { scene, camera } = W;
  const e = D.globe(6000, {}); e.setSun(W.sunDir); scene.add(e); const n = W.side(0.55, 0.15), tgt = n.clone().multiplyScalar(6010);
  const fl = D.glowBall(10, [12, 8, 4]); fl.position.copy(tgt); scene.add(fl); const p0 = tgt.clone().add(W.side(1.3, 0.5).multiplyScalar(3200)), pos = (u) => p0.clone().lerp(tgt, clamp(u / 5, 0, 1)), tr = trail(ctx, scene, 50, [10, 6, 3]);
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.25, uVignette: 0.5 }),
    update(t) { tr(camera, pos, Math.min(t, 5), 18, 0.5); const dt = t - 5, f = flashK(t, 5, 0.1, 1.6);
      fl.set(dt > 0 ? 1.2 * Math.exp(-dt / 2.5) + 0.2 : 0, dt > 0 ? 100 + 260 * (1 - Math.exp(-dt / 2.5)) : 10);
      e.setFire(n, dt > 0 ? 0.02 + 0.075 * dt : 0, dt > 0 ? 1 : 0, 0.5 * Math.exp(-dt / 6));
      move(camera, ctx, t, 16, W.side(0.3, 0.3).multiplyScalar(11500), W.side(0.2, 0.34).multiplyScalar(14500), tgt, tgt, { focal: 30, shake: 0.03 + 0.25 * f }); return ret(ctx, camera, { look: { uExposure: 1 + 8 * f } }); } };
}
export async function DE3(ctx) {   // the impact on the horizon: flash, fire column, shock wave
  const c = V3(-420, 0, 250), W = land(ctx, 'sgreen', c, { extent: 1200, trees: 2500, treeR: 1200, fernR: 40, far: 90000, clear: meadow(c, 160) }); const { scene, camera } = W;
  const I = V3(21000, 0, 600), fl = D.glowBall(100, [30, 24, 16]); fl.position.copy(I); scene.add(fl); const sh = shockShell(scene, I, 900);
  const v = eruptionVol(ctx, scene, { box: [[9000, 0, -13000], [33000, 26000, 13000]], sunDir: W.sunDir, sunCol: [1.2, 0.9, 0.7], amb: [0.3, 0.2, 0.16], ambBot: [0.9, 0.3, 0.08], ext: 0.0016, fire: [26, 9, 2], firePos: [I.x, 2000, I.z], minStep: 140, shScale: 2 });
  const rex = D.makeBiped('trex', { seed: 3 }); scene.add(rex); rex.position.copy(G(c.x + 30, 0, c.z - 12)); face(rex, V3(1, 0, 0.1));
  return { scene, camera, look: look('sgreen'), volScale: 0.5,
    update(t) { const dt = t - 2, f = flashK(t, 2, 0.12, 2.5), a = smoothstep(0, 13, dt); rex.walk(0.4 * t, 0.05); rex.userData.head.rotation.z = 0.2 * smoothstep(2, 3, t);
      fl.set(dt > 0 ? Math.exp(-dt / 4) : 0, 500 + 2600 * (1 - Math.exp(-Math.max(dt, 0) / 3))); sh(t, 2.3, 1.4);
      v.setPlumes(dt > 0 ? column(I, a, { H: 25000, r0: 2200, fire: 1, dens: 1.1, rise: 2200, umbrella: 1 }) : []); v.update(t, Math.round(t * 24), camera);
      W.sun.intensity = 3 * (1 - 0.6 * smoothstep(6, 16, t));
      move(camera, ctx, t, 16, G(c.x - 10, 2.4, c.z + 8), G(c.x - 4, 2.8, c.z + 6), V3(I.x, 1200, I.z), V3(I.x, 4200, I.z), { focal: 30, shake: 0.08, jolt: 0.5 * smoothstep(10, 16, t) }); return ret(ctx, camera, { look: { uExposure: 1 + 16 * f } }); } };
}
const hotCol = (k) => (x, z, h, ny) => { const c = D.craterCol(x, z, h, ny), r = Math.hypot(x, z), heat = (1 - smoothstep(0.35, 1, k)) * (1 - smoothstep(4000, 11000, r)) * (0.5 + 0.8 * fbm(x / 500, z / 500, 3)); return [c[0] + 1.7 * heat, c[1] + 0.4 * heat * heat, c[2] + 0.04 * heat]; };
export async function DE4(ctx) {   // how the crater forms: the bowl opens, the centre rebounds, then collapses into a ring
  const W = world(ctx, 'ash', (x, z) => D.craterH(x, z, 0), hotCol(0), { center: V3(0, 0, 0), extent: 14000, size: 44000, seg: 330, key: 'dncr', far: 200000 }); const { scene, camera } = W;
  ATM.uFogDensity.value = 0.000012; const glowL = new THREE.PointLight(new THREE.Color(1, 0.4, 0.1), 0, 60000, 1); glowL.position.set(0, 3000, 0); scene.add(glowL);
  return { scene, camera, look: look('ash', { uExposure: 1.5, uBloom: 0.2 }),
    update(t) { const k = clamp(t / 14.5, 0, 1); W.terrain.rebuild((x, z) => D.craterH(x, z, k), hotCol(k)); glowL.intensity = 0;
      const an = 0.6 + 0.02 * t; move(camera, ctx, 0, 1, V3(Math.sin(an) * 19000, 7600, Math.cos(an) * 19000), V3(0, 0, 0), V3(0, -600, 0), V3(0, 0, 0), { focal: 30, t, shake: 0.15 * (1 - k) }); return ret(ctx, camera); } };
}
export async function DE5(ctx) {   // the finished crater: a ring of peaks in a flooded basin
  const W = world(ctx, 'day', (x, z) => D.craterH(x, z, 1), D.craterCol, { center: V3(0, 0, 0), extent: 14000, size: 120000, seg: 620, key: 'dncr5', sea: true, water: WATER, far: 200000, near: [-16000, 16000, -16000, 16000] }); const { scene, camera } = W;
  return { scene, camera, look: look('day'),
    update(t) { const an = 2.2 + 0.016 * t; move(camera, ctx, 0, 1, V3(Math.sin(an) * 17000, 5200 - 60 * t, Math.cos(an) * 17000), V3(0, 0, 0), V3(0, 0, 0), V3(0, 0, 0), { focal: 28, t, shake: 0.06 }); return ret(ctx, camera); } };
}
// ===================== the first hour =====================
export async function DF1(ctx) {   // heat: the sky turns to fire and the forest ignites
  const c = V3(-900, 0, -260), W = land(ctx, 'red', c, { clear: meadow(c, 45), trees: 4500, fernR: 50, fernTint: [0.25, 0.3, 0.08] }); const { scene, camera } = W; const em = embers(ctx, scene, 1500, c, 90);
  const L = new THREE.PointLight(new THREE.Color(1, 0.4, 0.1), 0, 400, 1.2); L.position.copy(G(c.x - 30, 14, c.z - 40)); scene.add(L);
  const h = D.makeBiped('hadro', { seed: 4 }); scene.add(h); const go = stroll(h, V3(c.x - 30, 0, c.z + 4), V3(1, 0, 0.1).normalize(), 5.5, 0.75, 1.3);
  return { scene, camera, look: look('red', { uExposure: 1.2 }),
    update(t) { go(t); W.trees.set((i, x, z, r) => ({ burn: clamp((t - 2 - r * 8) / 7, 0, 0.72) })); em(t, camera, smoothstep(2, 10, t)); L.intensity = 4e4 * smoothstep(3, 10, t) * (0.8 + 0.2 * Math.sin(t * 9));
      move(camera, ctx, t, 16, G(c.x + 22, 2.2, c.z + 26), G(c.x + 14, 3.0, c.z + 20), G(c.x - 20, 9, c.z - 30), G(c.x - 30, 11, c.z - 30), { focal: 26, shake: 0.12 }); return ret(ctx, camera, { look: { uExposure: 0.75 + 0.3 * smoothstep(0, 8, t) } }); } };
}
export async function DF2(ctx) {   // the ground shakes
  const c = V3(-1050, 0, -40), W = land(ctx, 'sgreen', c, { clear: meadow(c, 55), fernR: 50, bushes: 0 }); const { scene, camera } = W;
  const a = D.makeTrike({ seed: 1 }), b = D.makeTrike({ seed: 2, scale: 0.86 }); scene.add(a, b); a.position.copy(G(c.x - 4, 0, c.z)); b.position.copy(G(c.x + 5, 0, c.z - 9)); face(b, V3(0.9, 0, 0.44));
  return { scene, camera, look: look('sgreen', { uExposure: 0.9 }),
    update(t) { const q = smoothstep(2, 4, t) * (1 - 0.4 * smoothstep(12, 16, t)); a.walk(t * 9, 0.25 * q); b.walk(t * 8 + 1, 0.3 * q); a.position.y = H(a.position.x, a.position.z) + 0.12 * q * Math.sin(t * 31); b.position.y = H(b.position.x, b.position.z) + 0.12 * q * Math.sin(t * 29 + 1);
      W.trees.set((i, x, z, r) => ({ fall: 0.09 * q * Math.sin(t * 6 + r * 20), dir: r * 6.28 }));
      move(camera, ctx, t, 16, G(c.x + 16, 1.7, c.z + 14), G(c.x + 13, 2.0, c.z + 16), G(c.x, 2.0, c.z - 2), G(c.x + 2, 2.0, c.z - 2), { focal: 30, shake: 0.1 + 1.6 * q, shakeFreq: 5, jolt: 1.2 * q }); return ret(ctx, camera); } };
}
export async function DF3(ctx) {   // the air blast flattens the forest
  const c = V3(-1300, 0, -500), W = land(ctx, 'ash', c, { extent: 900, trees: 9000, treeR: 1300, gap: 0.42, ferns: 0, fine: null }); const { scene, camera } = W;
  const dust = ashFall(ctx, scene, 2600, { size: [240, 90, 240], speed: 3, color: [0.2, 0.18, 0.15], thick: 0.07, wind: [-140, 10] });
  return { scene, camera, look: look('ash', { uExposure: 3.2 }),
    update(t) { const fx = c.x + 1500 - 190 * t; W.trees.set((i, x, z, r) => ({ fall: 1.45 * smoothstep(0, 1, (x - fx) / 60 - r * 0.5) * (0.85 + 0.15 * r), dir: Math.PI + (r - 0.5) * 0.5 }));
      const cp = V3(c.x - 100, 190, c.z + 520), hit = smoothstep(-200, 0, cp.x - fx + 100) ; dust(t, camera, smoothstep(c.x + 300, c.x - 100, fx), { center: camera.position });
      move(camera, ctx, t, 16, cp, V3(c.x - 240, 150, c.z + 420), V3(c.x + 100, 20, c.z - 100), V3(c.x - 200, 10, c.z - 100), { focal: 26, shake: 0.1 + 1.2 * smoothstep(c.x + 200, c.x - 100, fx), shakeFreq: 4 }); return ret(ctx, camera); } };
}
// ===================== the waves =====================
export async function DG1(ctx) {   // a wall of water crossing the sea
  const W = baseWorld(ctx, 'grey', { center: V3(0, 0, 0), extent: 3000, far: 90000, seaSize: 80000, chop: 1.2 }); const { scene, camera } = W;
  const P = [0, 1].map(i => { const p = D.makePtero({ span: 10, seed: i + 1 }); scene.add(p); face(p, V3(-1, 0, 0.05)); return p; });
  return { scene, camera, look: look('grey', { uExposure: 1.25 }),
    update(t) { const x = 5200 - 210 * t; setWave(W.ocean, x, 260, 2400, 12);
      P.forEach((p, i) => { p.position.set(x - 500 - i * 60 - 20 * t * 0, 150 + i * 30 + 3 * Math.sin(t), -200 + i * 140); p.flap(t * 5 + i, 0.4); });
      move(camera, ctx, t, 16, V3(-1500, 120, 900), V3(-2600, 90, 500), V3(x + 300, 110, -300), V3(x + 300, 120, -300), { focal: 30, shake: 0.15 }); return ret(ctx, camera); } };
}
export async function DG2(ctx) {   // the wave reaches the coast
  const c = V3(-700, 0, -300), W = land(ctx, 'grey', c, { extent: 1600, trees: 8000, treeR: 1900, gap: 0.44, ferns: 0, fine: null, chop: 1.0 }); const { scene, camera } = W;
  return { scene, camera, look: look('grey', { uExposure: 1.25 }),
    update(t) { const x = 2300 - 230 * t; setWave(W.ocean, x, 110, 2600, 6);
      W.trees.set((i, tx, tz, r) => { const k = smoothstep(0, 1, (tx - x - 40) / 50); return { fall: 1.4 * k, dir: Math.PI + (r - 0.5), y: k > 0.9 ? -40 : undefined }; });
      move(camera, ctx, t, 16, V3(c.x - 900, 150, c.z + 500), V3(c.x - 1150, 190, c.z + 420), V3(c.x + 400, 30, c.z - 100), V3(c.x, 30, c.z - 100), { focal: 28, shake: 0.12 + 0.6 * smoothstep(8, 14, t) }); return ret(ctx, camera); } };
}
export async function DG3(ctx) {   // Tanis: a river surges backwards while glass beads rain down
  const c = V3(-1500, 0, 560), W = land(ctx, 'ash', c, { clear: (x, z) => Math.abs(z - c.z) < 60, trees: 3000, fernR: 40, ferns: 6000, water: [[0.1, 0.08, 0.05], [0.22, 0.17, 0.1], [0.16, 0.15, 0.14]], chop: 0.9 }); const { scene, camera } = W;
  const beads = ashFall(ctx, scene, 1800, { size: [70, 50, 70], speed: 34, color: [7, 3.2, 0.9], thick: 0.035, wind: [3, 1] });
  const fishM = lit([0.5, 0.52, 0.5], 0.5, 0.3, 'dnfish'), fish = Array.from({ length: 14 }, (_, i) => { const f = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), fishM); f.scale.set(0.9, 0.22, 0.1); scene.add(f); return f; });
  return { scene, camera, look: look('ash', { uExposure: 1.6 }),
    update(t) { const lvl = H(c.x, c.z + 6) - 1.5 + 5.5 * smoothstep(1, 13, t); W.ocean.position.y = lvl; setWave(W.ocean, c.x + 700 - 95 * t, 2.2, 160, 0); beads(t, camera, smoothstep(0, 4, t), { center: camera.position });
      fish.forEach((f, i) => { const u = ((t * 0.5 + i * 0.37) % 1); f.position.set(c.x + 30 - i * 4 - 12 * t * 0.3, lvl - 0.2 + 1.6 * Math.sin(u * Math.PI) * (i % 3 === 0 ? 1 : 0.2), c.z + 10 - (i % 5) * 4); f.rotation.z = Math.cos(u * Math.PI) * 0.9; });
      move(camera, ctx, t, 16, G(c.x - 22, 9, c.z + 62), G(c.x - 30, 11, c.z + 66), V3(c.x + 30, lvl, c.z), V3(c.x + 10, lvl, c.z), { focal: 26, shake: 0.2 }); return ret(ctx, camera); } };
}
// ===================== fire from the sky =====================
export async function DH1(ctx) {   // the debris comes back: a sky full of shooting stars
  const c = V3(-1500, 0, -800), W = land(ctx, 'red', c, { clear: meadow(c, 90), trees: 3500, fernR: 50 }); const { scene, camera } = W; const met = meteors(ctx, scene, 900);
  const hs = [0, 1, 2].map(i => { const h = i === 1 ? D.makeBiped('trex', { seed: 3 }) : D.makeBiped('hadro', { seed: i + 3 }); scene.add(h); h.position.copy(G(c.x + 24 + i * 12, 0, c.z - 22 - i * 5)); face(h, V3(-0.3, 0, 1)); return h; });
  return { scene, camera, look: look('red', { uExposure: 0.9 }),
    update(t) { met(t, camera, smoothstep(0, 9, t)); hs.forEach((h, i) => { h.walk(0.3 * t + i, 0.06); h.userData.head.rotation.z = 0.3 + 0.25 * smoothstep(2, 6, t); });
      move(camera, ctx, t, 16, G(c.x + 20, 1.6, c.z + 18), G(c.x + 26, 1.8, c.z + 14), G(c.x + 34, 22, c.z - 30), G(c.x + 36, 30, c.z - 30), { focal: 20, shake: 0.1 }); return ret(ctx, camera, { look: { uExposure: 0.8 + 0.5 * smoothstep(3, 14, t) } }); } };
}
export async function DH2(ctx) {   // firestorm
  const c = V3(-1200, 0, -300), W = land(ctx, 'cfire', c, { extent: 700, trees: 7000, treeR: 1200, gap: 0.43, fernR: 40, fernTint: [0.14, 0.1, 0.04], cfn: D.tone(D.cretCol, [0.8, 0.55, 0.4], 0.5) }); const { scene, camera } = W; const em = embers(ctx, scene, 2600, c, 110), met = meteors(ctx, scene, 300);
  W.trees.set((i, x, z, r) => ({ burn: 0.5 + 0.5 * r }));
  const v = eruptionVol(ctx, scene, { box: [[c.x - 900, 0, c.z - 900], [c.x + 900, 900, c.z + 900]], sunDir: W.sunDir, sunCol: [0.6, 0.25, 0.1], amb: [0.2, 0.08, 0.04], ambBot: [1.2, 0.4, 0.08], fire: [30, 9, 1.5], firePos: [c.x, 30, c.z - 200] });
  const rnd = mulberry32(6), F = Array.from({ length: 9 }, (_, i) => ({ x: c.x - 600 + rnd() * 1200, z: c.z - 180 - rnd() * 520, s: rnd() }));
  const L = F.slice(0, 4).map(f => { const l = new THREE.PointLight(new THREE.Color(1, 0.38, 0.08), 3e5, 700, 1.3); l.position.set(f.x, H(f.x, f.z) + 30, f.z); scene.add(l); return l; });
  return { scene, camera, look: look('cfire', { uExposure: 0.62, uBloom: 0.2 }), volScale: 0.5,
    update(t) { em(t, camera, 1, [4, 1]); met(t, camera, 1); L.forEach((l, i) => { l.intensity = 3e5 * (0.7 + 0.3 * Math.sin(t * 8 + i * 2)); });
      v.setPlumes(F.map((f, i) => ({ base: [f.x, H(f.x, f.z) - 5, f.z], r0: 60 + 50 * f.s, spread: 0.35, height: 700, density: 1.0, rise: 60, wind: [0.5, 0.15], noiseScale: 1 / 110, fireH: 90 + 60 * f.s, fireEmis: 16, seed: 0.1 + 0.11 * i }))); v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 16, G(c.x + 60, 14, c.z + 150), G(c.x + 20, 10, c.z + 110), G(c.x - 40, 30, c.z - 300), G(c.x - 80, 34, c.z - 300), { focal: 26, shake: 0.15 }); return ret(ctx, camera); } };
}
export async function DH3(ctx) {   // the whole atmosphere glows
  const W = D.space(ctx, { sun: [60, 8], extent: 9000 }); const { scene, camera } = W; const e = D.globe(6000, {}); e.setSun(W.sunDir); scene.add(e); const n = W.side(0.55, 0.15);
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.25, uVignette: 0.5 }),
    update(t) { e.rotation.y = 0.004 * t; e.setFire(n, 0.5 + 0.2 * t, 1, 0.55); const cd = W.side(0.5 + 0.012 * t, 0.25);
      move(camera, ctx, 0, 1, cd.multiplyScalar(22000), V3(0, 0, 0), V3(0, 0, 0), V3(0, 0, 0), { focal: 34, t, shake: 0.02 }); return ret(ctx, camera); } };
}
export async function DH4(ctx) {   // underground: a small mammal waits in its burrow
  const c = V3(-830, 0, -160), W = land(ctx, 'cfire', c, { clear: meadow(c, 30), trees: 2500, ferns: 0, fine: { size: 30, seg: 300, cx: c.x, cz: c.z }, cfn: D.tone(D.cretCol, [0.8, 0.6, 0.45], 0.5) }); const { scene, camera } = W;
  const dirt = lit([0.2, 0.15, 0.1], 1, 0, 'dndirt'), y = H(c.x, c.z);
  const mound = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), dirt); mound.scale.set(1.2, 0.5, 1); mound.position.set(c.x, y, c.z); mound.receiveShadow = true; scene.add(mound);
  const hole = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), new THREE.MeshBasicMaterial({ color: 0x000000, fog: false })); hole.scale.set(1, 1, 0.5); hole.position.set(c.x, y + 0.13, c.z + 0.5); scene.add(hole);
  camera.near = 0.03; camera.updateProjectionMatrix(); const mm = D.makeMammal({ len: 0.22 }); scene.add(mm); mm.rotation.y = -Math.PI / 2; const ash = ashFall(ctx, scene, 700, { size: [6, 4, 6], speed: 0.5, color: [0.3, 0.26, 0.22], thick: 0.006 }), met = meteors(ctx, scene, 250);
  return { scene, camera, look: look('cfire', { uExposure: 1.0 }),
    update(t) { const out = 0.1 * smoothstep(3, 6, t) - 0.09 * smoothstep(10, 11, t); mm.position.set(c.x, y + 0.075, c.z + 0.47 + out); mm.sniff(t); ash(t, camera, 1, { center: V3(c.x, y + 1.5, c.z + 1) }); met(t, camera, 1);
      move(camera, ctx, t, 16, V3(c.x + 0.55, y + 0.24, c.z + 1.9), V3(c.x + 0.32, y + 0.19, c.z + 1.5), V3(c.x, y + 0.12, c.z + 0.5), V3(c.x, y + 0.12, c.z + 0.5), { focal: 40, shake: 0.02 }); return ret(ctx, camera); } };
}
// ===================== the long night =====================
const GREY = D.tone(D.cretCol, [0.5, 0.48, 0.46], 0.92);
function dead(ctx, c, o = {}) { const W = land(ctx, 'cdim', c, Object.assign({ cfn: GREY, treeTint: [0.03, 0.03, 0.03], fernTint: [0.12, 0.11, 0.09], ferns: 5000, bushes: 0, trees: 3500, water: [[0.02, 0.02, 0.02], [0.05, 0.05, 0.05], [0.14, 0.14, 0.14]] }, o)); if (W.trees) W.trees.set((i, x, z, r) => ({ burn: 1, fall: r < 0.3 ? 1.4 : 0, dir: r * 30 })); return W; }
export async function DI1(ctx) {   // darkness at noon: a lone Triceratops in a dead forest
  const c = V3(-1000, 0, -200), W = dead(ctx, c, { clear: meadow(c, 40) }); const { scene, camera } = W; const ash = ashFall(ctx, scene, 2400, { size: [70, 34, 70], speed: 1.6, color: [0.24, 0.235, 0.23], thick: 0.035 });
  const a = D.makeTrike({ seed: 1 }); scene.add(a); const go = stroll(a, V3(c.x - 14, 0, c.z - 2), V3(1, 0, 0.12).normalize(), 0.55, 2.4, 0.9);
  return { scene, camera, look: look('cdim'),
    update(t) { go(t); a.userData.head.rotation.z = -0.5; ash(t, camera, 1, { center: camera.position });
      move(camera, ctx, t, 16, G(c.x + 14, 1.8, c.z + 16), G(c.x + 10, 2.0, c.z + 13), G(c.x - 4, 2.2, c.z - 2), G(c.x, 2.2, c.z - 2), { focal: 30, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function DI2(ctx) {   // the planet wrapped in soot
  const W = D.space(ctx, { sun: [60, 8], extent: 9000 }); const { scene, camera } = W; const e = D.globe(6000, {}); e.setSun(W.sunDir); scene.add(e);
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.1, uVignette: 0.5 }),
    update(t) { e.rotation.y = 0.004 * t; e.setShroud(0.2 + 0.74 * smoothstep(0, 11, t)); e.atm.material.uniforms.uCol.value.setRGB(lerp(0.25, 0.3, t / 16), lerp(0.5, 0.3, t / 16), lerp(1, 0.32, t / 16));
      move(camera, ctx, t, 16, W.side(0.75, 0.2).multiplyScalar(21000), W.side(0.6, 0.25).multiplyScalar(27000), V3(0, 0, 0), V3(0, 0, 0), { focal: 34, shake: 0.02 }); return ret(ctx, camera); } };
}
export async function DI3(ctx) {   // cold: a frozen, silent shore
  const c = V3(-330, 0, 200), W = dead(ctx, c, { cfn: D.tone(D.cretCol, [1.5, 1.55, 1.7], 1), extent: 800, fernTint: [0.5, 0.52, 0.56], clear: null }); const { scene, camera } = W; const snow = ashFall(ctx, scene, 2400, { size: [70, 34, 70], speed: 1.1, color: [0.6, 0.62, 0.66], thick: 0.03 });
  return { scene, camera, look: look('cdim', { uHighTint: [0.92, 0.97, 1.1] }),
    update(t) { snow(t, camera, 1, { center: camera.position }); move(camera, ctx, t, 16, G(c.x - 30, 4, c.z + 40), G(c.x - 10, 3.4, c.z + 26), G(c.x + 60, 2, c.z - 40), G(c.x + 80, 2, c.z - 30), { focal: 26, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function DI4(ctx) {   // the giants fall
  const c = V3(-1100, 0, 60), W = dead(ctx, c, { clear: meadow(c, 40) }); const { scene, camera } = W; const ash = ashFall(ctx, scene, 2000, { size: [60, 30, 60], speed: 1.4, color: [0.24, 0.235, 0.23], thick: 0.035 });
  const rex = D.makeBiped('trex', { seed: 2 }); rex.walk(1.2, 0.3); const holder = new THREE.Group(), hy = new THREE.Group(); holder.add(rex); rex.position.y = -1.1; holder.rotation.x = 1.42; hy.add(holder); hy.position.copy(G(c.x, 1.05, c.z)); hy.rotation.y = 0.5; scene.add(hy);
  const h = D.makeBiped('hadro', { seed: 5 }); const h2 = new THREE.Group(), h3 = new THREE.Group(); h2.add(h); h.position.y = -1.0; h2.rotation.x = -1.42; h3.add(h2); h3.position.copy(G(c.x - 16, 1.0, c.z - 12)); h3.rotation.y = 2; scene.add(h3);
  return { scene, camera, look: look('cdim'),
    update(t) { ash(t, camera, 1, { center: camera.position }); move(camera, ctx, t, 16, G(c.x + 13, 1.5, c.z + 10), G(c.x + 9, 2.4, c.z + 12), G(c.x, 1.0, c.z), G(c.x - 2, 1.0, c.z), { focal: 28, shake: 0.06 }); return ret(ctx, camera); } };
}

// ===================== survivors =====================
export async function DJ1(ctx) {   // the survivors: a crocodile and a turtle at the water's edge
  const z0 = -200, c = V3(D.shore(z0) - 30, 0, z0), W = land(ctx, 'sdawn', c, { cfn: D.tone(D.cretCol, [0.9, 0.8, 0.66], 0.6), trees: 1500, ferns: 2500, fernR: 30, fernTint: [0.22, 0.22, 0.12], bushes: 0, fine: { size: 160, seg: 400, cx: c.x, cz: c.z } }); const { scene, camera } = W; if (W.trees) W.trees.set((i, x, z, r) => ({ burn: 1, fall: r < 0.4 ? 1.4 : 0, dir: r * 30 }));
  const cr = D.makeCroc({ len: 4.5 }); scene.add(cr); const tu = D.makeTurtle({ r: 0.45 }); scene.add(tu); const dir = V3(1, 0, 0.2).normalize();
  return { scene, camera, look: look('sdawn'),
    update(t) { const x = c.x + 10 + 0.4 * t, z = c.z + 0.08 * t; cr.position.set(x, Math.max(H(x, z), -0.12), z); face(cr, dir); cr.sway(t * 2.2);
      const tx = c.x + 21 + 0.05 * t, tz = c.z + 4; tu.position.set(tx, Math.max(H(tx, tz), -0.05), tz); face(tu, V3(0.4, 0, 1));
      move(camera, ctx, t, 16, G(c.x + 6, 1.3, c.z + 7), G(c.x + 10, 1.1, c.z + 6), V3(x + 2.5, 0.5, z), V3(x + 3.5, 0.5, z), { focal: 30, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function DJ2(ctx) {   // life returns: a small mammal among the first ferns
  const c = V3(-840, 0, -170), W = land(ctx, 'sdawn', c, { cfn: D.tone(D.cretCol, [1.0, 0.82, 0.62], 0.75), clear: meadow(c, 12), trees: 2500, ferns: 0, fine: { size: 30, seg: 300, cx: c.x, cz: c.z } }); const { scene, camera } = W; scene.add(S.tufts(H, [c.x - 4, c.x + 4, c.z - 5, c.z + 1], 700, { tint: [0.2, 0.5, 0.1], h: 0.22, minY: 0.8, seed: 3 })); W.trees.set((i, x, z, r) => ({ burn: 1, fall: r < 0.4 ? 1.4 : 0, dir: r * 30 }));
  camera.near = 0.03; camera.updateProjectionMatrix(); const mm = D.makeMammal({ len: 0.2 }); scene.add(mm); const dir = V3(1, 0, 0.2).normalize();
  return { scene, camera, look: look('sdawn'),
    update(t) { const u = 0.035 * t + 0.1 * smoothstep(8, 10, t), x = c.x - 0.3 + u, z = c.z + 0.2 * u; mm.position.set(x, H(x, z) + 0.01, z); face(mm, dir); mm.sniff(t);
      move(camera, ctx, t, 16, G(c.x + 0.5, 0.2, c.z + 0.95), G(c.x + 0.7, 0.22, c.z + 0.8), V3(x, H(x, z) + 0.08, z), V3(x, H(x, z) + 0.08, z), { focal: 45, shake: 0.02 }); return ret(ctx, camera); } };
}
export async function DJ3(ctx) {   // green again: ferns cover the burnt land
  const c = V3(-1100, 0, 60), W = land(ctx, 'sdawn', c, { cfn: D.tone(D.cretCol, [1.0, 0.95, 0.7], 0.45), clear: meadow(c, 30), trees: 3500, ferns: 16000, fernR: 45, fernTint: [0.2, 0.5, 0.1] }); const { scene, camera } = W; W.trees.set((i, x, z, r) => r < 0.2 ? {} : ({ burn: 1, fall: r < 0.5 ? 1.4 : 0, dir: r * 30 }));
  const sk = S.makeSkeleton({ scale: 3.2 }); sk.position.copy(G(c.x, 0, c.z)); sk.rotation.y = 0.6; scene.add(sk); const fly = D.birds(scene, 9, { center: V3(c.x - 90, H(c.x, c.z) + 22, c.z - 60), spread: [50, 8, 30], dir: V3(1, 0, 0.3).normalize(), speed: 9, size: 0.45 });
  return { scene, camera, look: look('sdawn'),
    update(t) { fly(t); move(camera, ctx, t, 16, G(c.x + 6, 0.9, c.z + 6.5), G(c.x + 4, 1.5, c.z + 7), G(c.x, 1.2, c.z), G(c.x - 1, 1.8, c.z), { focal: 26, shake: 0.06 }); return ret(ctx, camera); } };
}
// ===================== the detectives =====================
function strataTex() { const w = 64, h = 1024, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), rnd = mulberry32(11); let y = 0;
  while (y < h) { const th = 6 + rnd() * 26, v = 0.78 + rnd() * 0.2, pink = y < h * 0.47; g.fillStyle = `rgb(${255 * v * (pink ? 0.98 : 0.95) | 0},${255 * v * (pink ? 0.8 : 0.92) | 0},${255 * v * (pink ? 0.74 : 0.86) | 0})`; g.fillRect(0, y, w, th); g.fillStyle = 'rgba(60,45,35,0.5)'; g.fillRect(0, y + th - 1.5, w, 1.5); y += th; }
  g.fillStyle = 'rgb(46,36,30)'; g.fillRect(0, h * 0.47, w, 9); g.fillStyle = 'rgb(120,60,40)'; g.fillRect(0, h * 0.47 + 9, w, 2);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function gubbio(ctx) {   // a road cut in Italy: white limestone below, pink above, one thin dark clay line between them
  const hf = (x, z) => 2 * fbm(x / 60, z / 60, 2) - 1 + smoothstep(8, 60, -z) * 30, W = world(ctx, 'sday', hf, (x, z, h, ny) => { const v = 0.8 + 0.4 * fbm(x / 9, z / 9, 3); return z < -6 ? [0.2 * v, 0.27 * v, 0.1 * v] : [0.42 * v, 0.38 * v, 0.33 * v]; }, { center: V3(0, 0, 0), extent: 60, size: 3000, seg: 300, key: 'dngub', fine: { size: 120, seg: 240, cx: 0, cz: 0 } });
  const geo = new THREE.PlaneGeometry(90, 6, 180, 24), P = geo.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, 0.5 * fbm(P.getX(i) / 3 + 40, P.getY(i) / 2 + 9, 3) + 0.12 * fbm(P.getX(i) * 2, P.getY(i) * 5, 2)); geo.computeVertexNormals();
  const wall = new THREE.Mesh(geo, lit([1, 1, 1], 0.95, 0, 'dnwall', { map: strataTex() })); wall.position.set(0, 2.5, -4); wall.rotation.x = -0.08; wall.rotation.z = 0.06; wall.castShadow = wall.receiveShadow = true; W.scene.add(wall);
  const top = S.blobs(scatter(60, 3, (r) => [(r() - 0.5) * 90, 5.2 + r() * 1.2, -5.5 - r() * 6, 1.2 + r() * 1.6]), { tint: [0.07, 0.15, 0.04] }); W.scene.add(top);
  const P2 = makeWalkers(2, { seed: 4, cloak: 0 }); W.scene.add(P2.group); W.people = P2; return W; }
export async function DK1(ctx) {   // Gubbio, Italy: the thin dark line in the rock
  const W = gubbio(ctx), { scene, camera } = W;
  return { scene, camera, look: look('sday'),
    update(t) { W.people.set(0, V3(-1.2, hfy(-1.2, -2.4), -2.4), Math.PI, 0, 0, { armsUp: 0.5 * smoothstep(3, 5, t) }); W.people.set(1, V3(1.4, hfy(1.4, -1.6), -1.6), Math.PI * 0.85, 0, 0, {}); W.people.commit();
      move(camera, ctx, t, 16, V3(7, 1.7, 9), V3(3, 1.6, 4.5), V3(0, 1.5, -4), V3(0, 1.7, -4), { focal: 26, shake: 0.06 }); return ret(ctx, camera); } };
}
const hfy = (x, z) => 2 * fbm(x / 60, z / 60, 2) - 1;
export async function DK2(ctx) {   // the clay layer, close
  const W = gubbio(ctx), { scene, camera } = W; W.people.group.visible = false; const y = 2.5 + 6 * (0.5 - 0.474); camera.near = 0.1; camera.updateProjectionMatrix();
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(90, 0.09), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.5, 0.1), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); mark.position.set(0, y, -3.4); mark.rotation.z = 0.06; scene.add(mark);
  return { scene, camera, look: look('sday'),
    update(t) { mark.material.opacity = 0.5 * smoothstep(6, 8, t) * (0.7 + 0.3 * Math.sin(t * 3));
      move(camera, ctx, t, 16, V3(-4, y - 0.1, -1.4), V3(2, y + 0.1, -1.9), V3(-3, y, -4), V3(4, y + 0.3, -4), { focal: 32, shake: 0.03 }); return ret(ctx, camera); } };
}
const yucH = (x, z) => { const d = (z + 2000 - 900 * fbm(x / 5000, 3.1, 2) + 450); return clamp(d * 0.02, -30, 40) + 8 * fbm(x / 700, z / 700, 3) * smoothstep(0, 2500, d); };
export async function DK3(ctx) {   // Yucatan today: the crater is buried, only a faint ring remains
  const W = world(ctx, 'sday', yucH, (x, z, h) => { const v = 0.75 + 0.5 * fbm(x / 300, z / 300, 3); return h < 6 ? [0.75 * v, 0.7 * v, 0.55 * v] : [0.1 * v, 0.2 * v, 0.06 * v]; }, { center: V3(0, 0, 0), extent: 9000, size: 70000, seg: 620, key: 'dnyuc', sea: true, seaX: -35000, water: [[0.01, 0.09, 0.14], [0.05, 0.4, 0.42], [0.5, 0.65, 0.8]], near: [-9000, 9000, -11000, 3000], far: 200000 }); const { scene, camera } = W;
  const mk = (r0, r1, col) => { const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 160), new THREE.MeshBasicMaterial({ color: new THREE.Color(...col), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(0, 60, -1500); scene.add(m); return m; };
  const r1 = mk(8800, 9000, [1.8, 0.7, 0.15]), r2 = mk(4100, 4220, [1.4, 0.55, 0.12]);
  return { scene, camera, look: look('sday'),
    update(t) { const a = smoothstep(4, 7, t) * (0.75 + 0.25 * Math.sin(t * 2.5)); r1.material.opacity = 0.8 * a; r2.material.opacity = 0.6 * smoothstep(6, 9, t);
      move(camera, ctx, t, 16, V3(6000, 9000, 19000), V3(2000, 15000, 15000), V3(0, 0, -1500), V3(0, 0, -1500), { focal: 28, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function DK4(ctx) {   // 2016: drilling into the peak ring
  const W = baseWorld(ctx, 'day', { center: V3(0, 20, 0), extent: 160, far: 60000, chop: 0.7 }); const { scene, camera } = W; W.ocean.uniforms.uDeep.value.setRGB(0.01, 0.1, 0.15); W.ocean.uniforms.uShallow.value.setRGB(0.04, 0.3, 0.33);
  const st = lit([0.75, 0.73, 0.7], 0.6, 0.4, 'dnsteel'), yel = lit([0.8, 0.55, 0.08], 0.6, 0.2, 'dnyel'), red = lit([0.6, 0.1, 0.06], 0.6, 0.2, 'dnred'), g = new THREE.Group(); scene.add(g);
  const box = (m, w, h, d, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const bar = (a, b, r = 0.18, m = st) => { const d = b.clone().sub(a), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), m); o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); o.castShadow = true; g.add(o); };
  box(st, 36, 3, 28, 0, 15, 0); box(red, 36, 0.6, 28, 0, 13.3, 0); for (const [x, z] of [[-15, -11], [15, -11], [-15, 11], [15, 11]]) { bar(V3(x, -30, z), V3(x, 34, z), 1.3); }
  box(yel, 9, 6, 7, -10, 19.5, -6); box(st, 12, 4, 8, 9, 18.5, 7); box(red, 6, 3, 6, 11, 22, 7);
  const B = 4.5, T = 1.2, y0 = 16.5, y1 = 52; const c0 = [[-B, -B], [B, -B], [B, B], [-B, B]], c1 = [[-T, -T], [T, -T], [T, T], [-T, T]];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; bar(V3(c0[i][0], y0, c0[i][1]), V3(c1[i][0], y1, c1[i][1]), 0.22, yel); for (let k = 0; k < 6; k++) { const a = k / 6, b = (k + 1) / 6, L = (p, q, u) => V3(lerp(p[0], q[0], u), lerp(y0, y1, u), lerp(p[1], q[1], u)); bar(L(c0[i], c1[i], a), L(c0[j], c1[j], b), 0.1, yel); bar(L(c0[i], c1[i], b), L(c0[j], c1[j], b), 0.1, yel); } }
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 90, 10), st); pipe.position.set(0, 8, 0); g.add(pipe);
  const crane = new THREE.Group(); crane.position.set(-12, 22.5, 8); g.add(crane); const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 22, 6), yel); boom.rotation.z = -0.9; boom.position.set(8, 7, 0); crane.add(boom);
  return { scene, camera, look: look('day'),
    update(t) { pipe.rotation.y = t * 3; pipe.position.y = 8 - 0.25 * t; crane.rotation.y = 0.3 * Math.sin(t * 0.2); const an = 0.7 + 0.03 * t;
      move(camera, ctx, 0, 1, V3(Math.sin(an) * 120, 26 + 0.6 * t, Math.cos(an) * 120), V3(0, 0, 0), V3(0, 24, 0), V3(0, 0, 0), { focal: 30, t, shake: 0.08 }); return ret(ctx, camera); } };
}
// ===================== the heirs =====================
export async function DM1(ctx) {   // the dinosaurs that lived: birds at sunrise
  const c = V3(-700, 0, 300), W = land(ctx, 'sdawn', c, { extent: 2000, trees: 9000, treeR: 3000, ferns: 0, fine: null }); const { scene, camera } = W;
  const sd = V3(W.sunDir.x, 0, W.sunDir.z).normalize(), side = V3(-sd.z, 0, sd.x), b0 = c.clone().add(V3(0, 150, 0));
  const fly = D.birds(scene, 46, { center: b0.clone().addScaledVector(side, -90), spread: [90, 24, 50], dir: side, speed: 11, size: 0.9 });
  return { scene, camera, look: look('sdawn'),
    update(t) { fly(t); const p = b0.clone().addScaledVector(side, -90 + 11 * t); move(camera, ctx, 0, 1, p.clone().addScaledVector(sd, -75 + 1.5 * t).add(V3(0, -8, 0)), V3(0, 0, 0), p.clone().add(V3(0, 2, 0)), V3(0, 0, 0), { focal: 30, t, shake: 0.08 }); return ret(ctx, camera); } };
}
const savH = (x, z) => 4 * fbm(x / 500, z / 500, 3) + 0.3 * fbm(x / 20, z / 20, 2), savC = (x, z) => { const v = 0.7 + 0.6 * fbm(x / 40, z / 40, 3); return [0.42 * v, 0.36 * v, 0.14 * v]; };
export async function DM2(ctx) {   // the age of mammals
  const c = V3(0, 0, 0), W = world(ctx, 'sdusk', savH, savC, { center: c, extent: 300, size: 16000, seg: 420, key: 'dnsav', fine: { size: 300, seg: 300, cx: 0, cz: 0 } }); const { scene, camera } = W;
  scene.add(S.acacias(scatter(70, 7, (r) => { const x = (r() - 0.5) * 900, z = -40 - r() * 600; return [x, savH(x, z), z, 0.8 + r() * 0.6]; }))); scene.add(S.tufts(savH, [-70, 70, -70, 70], 14000, { tint: [0.5, 0.42, 0.16], h: 1.0, minY: -9 }));
  const dir = V3(1, 0, 0.1).normalize(), A = [['elephant', -30, -34, 1.2, 0.8], ['elephant', -40, -40, 1.2, 0.8], ['elephant', -35, -30, 1.2, 1.3], ['giraffe', 6, -52, 1.3, 0.75], ['giraffe', 14, -58, 1.3, 0.75], ['gazelle', -6, -18, 1.6, 2.2], ['gazelle', -10, -14, 1.6, 2.2], ['gazelle', -14, -20, 1.6, 2.2]].map(([k, x, z, v, kk], i) => { const a = S.makeBeast(k, { seed: i + 1, scale: i === 2 ? 0.6 : 1 }); scene.add(a); return (t) => { const px = x + dir.x * v * t, pz = z + dir.z * v * t; a.position.set(px, savH(px, pz), pz); face(a, dir); a.walk(t * v * kk + i, 1); }; });
  return { scene, camera, look: look('sdusk'),
    update(t) { A.forEach(f => f(t)); move(camera, ctx, t, 16, V3(8, savH(8, -2) + 1.6, -2), V3(4, savH(4, -6) + 2.0, -6), V3(-18, 3.2, -34), V3(-4, 3.2, -36), { focal: 30, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function DM3(ctx) {   // and finally, us
  const hf = (x, z) => savH(x, z) + 22 * Math.exp(-((x / 120) ** 2 + ((z + 60) / 40) ** 2)), W = world(ctx, 'sdusk', hf, savC, { center: V3(0, 20, -60), extent: 200, size: 16000, seg: 420, key: 'dnsav2', fine: { size: 300, seg: 300, cx: 0, cz: -40 } }); const { scene, camera } = W;
  const sd = V3(W.sunDir.x, 0, W.sunDir.z).normalize(), P = makeWalkers(5, { seed: 6, cloak: 0 }); scene.add(P.group); const yaw = Math.atan2(sd.x, sd.z);
  scene.add(S.tufts(hf, [-60, 60, -110, 0], 12000, { tint: [0.5, 0.42, 0.16], h: 0.9, minY: -9 }));
  const base = V3(0, 0, -60), side = V3(-sd.z, 0, sd.x);
  return { scene, camera, look: look('sdusk'),
    update(t) { for (let i = 0; i < 5; i++) { const p = base.clone().addScaledVector(side, (i - 2) * 1.5 + (i % 2) * 0.3); p.y = hf(p.x, p.z); P.set(i, p, yaw, 0, i, { armsUp: i === 2 ? 0.6 * smoothstep(6, 8, t) : 0 }); } P.commit();
      const cp = base.clone().addScaledVector(sd, -30); move(camera, ctx, t, 16, cp.clone().addScaledVector(side, -4).setY(hf(cp.x, cp.z) + 1.3), cp.clone().addScaledVector(side, 3).setY(hf(cp.x, cp.z) + 1.6), base.clone().setY(hf(0, -60) + 1.6), base.clone().setY(hf(0, -60) + 2.2), { focal: 60, shake: 0.05 }); return ret(ctx, camera); } };
}
// ===================== watching the sky =====================
export async function DN1(ctx) {   // an observatory watching the sky
  const hf = (x, z) => 60 * Math.exp(-((x / 300) ** 2 + (z / 300) ** 2)) + 20 * fbm(x / 800, z / 800, 3), W = world(ctx, 'snight', hf, (x, z) => { const v = 0.7 + 0.5 * fbm(x / 60, z / 60, 3); return [0.2 * v, 0.2 * v, 0.17 * v]; }, { center: V3(0, 60, 0), extent: 200, size: 20000, seg: 420, key: 'dnobs' }); const { scene, camera } = W; S.stars(scene, { n: 6000 });
  const wh = lit([0.82, 0.83, 0.86], 0.5, 0.1, 'dndome'), y = hf(0, 0), g = new THREE.Group(); g.position.set(0, y, 0); scene.add(g);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 8, 40), wh); base.position.y = 4; base.castShadow = true; g.add(base);
  const dome = new THREE.Group(); dome.position.y = 8; g.add(dome); const sh = new THREE.Mesh(new THREE.SphereGeometry(9, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), wh); sh.castShadow = true; dome.add(sh);
  W.sun.intensity = 0.5; W.lights.hemi.intensity = 0.6;
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 9, 16), lit([0.3, 0.3, 0.33], 0.4, 0.5, 'dntube')); tube.position.set(0, 4.6, 4.2); tube.rotation.x = 0.75; dome.add(tube);
  const win = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2, 0.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.8, 0.7), fog: false })); win.position.set(4, 3, 8.1); win.rotation.y = 0.46; g.add(win);
  const tr = trail(ctx, scene, 40, [5, 5, 6]), m0 = V3(-30000, 34000, -60000), m1 = V3(14000, 22000, -60000);
  return { scene, camera, look: look('snight', { uExposure: 1.5 }),
    update(t) { dome.rotation.y = 0.4 + 0.03 * t; tr(camera, (u) => m0.clone().lerp(m1, clamp((u - 6) / 1.6, 0, 1)), clamp(t, 6, 7.6 + 0.6) , 110, 0.5);
      move(camera, ctx, t, 16, V3(62, y + 2, 74), V3(46, y + 3, 60), V3(0, y + 20, 0), V3(0, y + 24, 0), { focal: 24, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function DN2(ctx) {   // 2022: a spacecraft deliberately hits a small asteroid
  const W = D.space(ctx, { sun: [70, 14], extent: 400 }); const { scene, camera } = W;
  const a = D.asteroid(80, 9, 5); scene.add(a); const big = D.asteroid(380, 3, 5); big.position.copy(W.side(2.2, -0.1).multiplyScalar(1500)); scene.add(big);
  const sc = new THREE.Group(), gold = lit([0.7, 0.55, 0.2], 0.4, 0.6, 'dngold'), pan = lit([0.05, 0.08, 0.25], 0.3, 0.6, 'dnpan'); const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.8), gold); sc.add(body);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(8, 0.08, 1.6), pan); p.position.x = s * 4.8; sc.add(p); } sc.scale.setScalar(2.2); scene.add(sc);
  const inDir = W.side(0.9, 0.15), hit = inDir.clone().multiplyScalar(78), fl = D.glowBall(5, [9, 7, 4]); fl.position.copy(hit); scene.add(fl);
  const N = 500, St = new Streaks(ctx, N, { layer: 2, minPx: 1.2 }); scene.add(St.mesh); const rnd = mulberry32(8), Dd = Array.from({ length: N }, () => ({ d: inDir.clone().add(V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(1.5)).normalize(), v: 8 + rnd() * rnd() * 70 })), p0 = V3(0, 0, 0), p1 = V3(0, 0, 0);
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.2, uVignette: 0.5 }),
    update(t) { const T0 = 9, dt = t - T0; a.rotation.y = 0.05 * t; big.rotation.y = 0.02 * t; sc.visible = dt < 0; sc.position.copy(hit).addScaledVector(inDir, Math.max(0, -dt) * 95); sc.lookAt(0, 0, 0);
      const f = flashK(t, T0, 0.08, 1.2); fl.set(dt > 0 ? Math.exp(-dt / 1.5) : 0, 8 + 26 * (1 - Math.exp(-Math.max(dt, 0) / 0.8)));
      Dd.forEach((q, i) => { if (dt <= 0) { St.hide(i); return; } p0.copy(hit).addScaledVector(q.d, q.v * dt); p1.copy(hit).addScaledVector(q.d, q.v * (dt + 0.06)); const k = Math.exp(-dt / 6); St.set(i, p0, p1, 0.35, 2.4 * k, 2.1 * k, 1.8 * k, 1); }); St.commit(camera);
      move(camera, ctx, t, 16, W.side(0.35, 0.2).multiplyScalar(420), W.side(0.2, 0.25).multiplyScalar(520), hit.clone().multiplyScalar(0.6), hit, { focal: 30, shake: 0.02 + 0.2 * f }); return ret(ctx, camera, { look: { uExposure: 1 + 5 * f } }); } };
}
export async function DN3(ctx) {   // the only home we have
  const W = D.space(ctx, { sun: [60, 8], extent: 9000 }); const { scene, camera } = W; const e = D.globe(6000, {}); e.setSun(W.sunDir); scene.add(e);
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.12, uVignette: 0.5 }),
    update(t) { e.rotation.y = 0.006 * t; e.clouds.rotation.y = 0.009 * t; move(camera, ctx, t, 16, W.side(0.95, 0.12).multiplyScalar(17000), W.side(0.7, 0.2).multiplyScalar(30000), W.side(2.2).multiplyScalar(3500), V3(0, 0, 0), { focal: 34, shake: 0.02 }); return ret(ctx, camera); } };
}
