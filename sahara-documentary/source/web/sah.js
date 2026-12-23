// SAHARA – all shots (16 s each unless noted in sah_reg.js)
import * as THREE from 'three';
import * as S from './lib/sahara.js';
import { move, palms, eruptionVol, baseWorld, MODES } from './lib/krakatoa.js';
import { makeWalkers } from './lib/pmprops.js';
import { dcam } from './pomp1.js';
import { easeInOutSine } from './lib/util.js';
const { V3, world, look, smoothstep, lerp, clamp, mulberry32, fbm, lit } = S;
const ret = (ctx, camera, o = {}) => dcam(ctx, camera) || o;
const ring = (W, hfn, cfn, half, o = {}) => { const m = S.makeTerrain((x, z) => (Math.abs(x - (o.cx || 0)) < half - 900 && Math.abs(z - (o.cz || 0)) < half - 900) ? -300 : hfn(x, z) - 1.5, cfn, { size: o.size || 140000, seg: o.seg || 230, cx: o.cx || 0, cz: o.cz || 0, key: 'shring' }); m.castShadow = false; W.scene.add(m); return m; };
// the crest nearest to x along the wind direction
const crest = (x, z, hfn = S.ergH) => { let bx = x, bh = -1e9; for (let d = -320; d <= 320; d += 3) { const h = hfn(x + d, z); if (h > bh) { bh = h; bx = x + d; } } return V3(bx, bh, z); };
const WATER = [[0.015, 0.06, 0.055], [0.05, 0.13, 0.1], [0.5, 0.62, 0.76]];
function walkers(scene, n, seed) { const P = makeWalkers(n, { seed }); scene.add(P.group); return P; }
function scatter(n, seed, fn) { const rnd = mulberry32(seed), out = []; for (let i = 0; i < n * 12 && out.length < n; i++) { const p = fn(rnd); if (p) out.push(p); } return out; }
const erg = (ctx, mode, o) => { const W = world(ctx, mode, S.ergH, o.cfn || S.sandCol, Object.assign({ size: 26000, seg: 620, bump: S.rip(26000), bumpScale: 0.5 }, o)); if (o.ring !== false) ring(W, S.ergH, o.cfn || S.sandCol, 13000, { cx: o.center?.x || 0, cz: o.center?.z || 0 }); return W; };

// ---------- the dune sea ----------
export async function ZA1(ctx) {   // aerial glide over the erg at dawn
  const W = erg(ctx, 'sdawn', { center: V3(0, 0, 0), extent: 7000 }); const { scene, camera } = W;
  return { scene, camera, look: look('sdawn'),
    update(t) { move(camera, ctx, t, 16, V3(-5200, 620, 5400), V3(-3900, 520, 4100), V3(900, 40, -900), V3(1900, 40, -1900), { focal: 30, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function ZA2(ctx) {   // low along a crest at noon
  const c = crest(300, 200), W = erg(ctx, 'sday', { center: c, extent: 900, fine: { size: 1500, seg: 500, cx: c.x, cz: c.z, bump: S.rip(1500), bumpScale: 0.6 } }); const { scene, camera } = W;
  const dir = V3(-0.33, 0, 0.944), p0 = c.clone().addScaledVector(dir, -260), p1 = c.clone().addScaledVector(dir, -120);
  return { scene, camera, look: look('sday', { uExposure: 0.95 }),
    update(t) { const k = easeInOutSine(t / 16), p = p0.clone().lerp(p1, k); const cc = crest(p.x, p.z); const a = cc.clone().addScaledVector(dir, 420).add(V3(120, -30, 0));
      move(camera, ctx, 0, 1, V3(cc.x - 6, cc.y + 4.5, cc.z), V3(0, 0, 0), a, V3(0, 0, 0), { focal: 22, t, shake: 0.12 }); return ret(ctx, camera); } };
}
export async function ZA3(ctx) {   // a caravan on a ridge against the low sun
  const c = crest(-1200, 900), W = erg(ctx, 'sdusk', { center: c, extent: 500, fine: { size: 1200, seg: 480, cx: c.x, cz: c.z, bumpScale: 0.1 }, bumpScale: 0.12 }); const { scene, camera } = W;
  const dir = V3(-0.33, 0, 0.944), path = (u) => { const p = c.clone().addScaledVector(dir, u - 40); const cc = crest(p.x, p.z); return V3(cc.x + 0.5, 0, cc.z); };
  const P = walkers(scene, 4, 3), upd = S.caravan(scene, 14, path, S.ergH, { seed: 7, walkers: P, riders: 0.4 });
  const sh = V3(W.sunDir.x, 0, W.sunDir.z).normalize(), cam0 = c.clone().addScaledVector(sh, -70).add(V3(0, -9, -14)), cam1 = c.clone().addScaledVector(sh, -62).add(V3(0, -8, 10));
  return { scene, camera, look: look('sdusk'),
    update(t) { upd(t + 20); move(camera, ctx, t, 16, cam0, cam1, c.clone().add(V3(0, 2, -8)), c.clone().add(V3(0, 2, 6)), { focal: 45, shake: 0.08 }); return ret(ctx, camera); } };
}
// ---------- rock, mountains, snow ----------
export async function ZB1(ctx) {   // the hamada: a stony plain and mesas
  const W = world(ctx, 'sday', S.rockH, S.rockCol, { center: V3(-2000, 0, 2500), extent: 3000, size: 26000, seg: 640, cx: -2000, cz: 2500 }); ring(W, S.rockH, S.rockCol, 13000, { cx: -2000, cz: 2500 }); const { scene, camera } = W;
  const rocks = scatter(2500, 5, (r) => { const x = -3600 + r() * 2600, z = 2300 + r() * 2600, y = S.rockH(x, z); return [x, y - 0.3, z, 0.4 + r() * r() * 3]; });
  scene.add(S.blobs(rocks, { tint: [0.2, 0.14, 0.09], flat: 0.6, key: 'shrocks' }));
  return { scene, camera, look: look('sday'),
    update(t) { const p0 = V3(-3300, S.rockH(-3300, 4600) + 14, 4600), p1 = V3(-2900, S.rockH(-2900, 4000) + 22, 4000); move(camera, ctx, t, 16, p0, p1, V3(-1200, 110, 1000), V3(-900, 120, 600), { focal: 26, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function ZB3(ctx) {   // snow on the red dunes (Aïn Sefra)
  const snowCol = (x, z, h, ny, nx) => { const b = S.sandCol(x, z, h, ny).map((q, j) => q * [0.95, 0.62, 0.5][j]); const k = smoothstep(0.8, 0.93, ny + 0.5 * (nx || 0)) * smoothstep(0.25, 0.45, fbm(x / 60, z / 60, 3) + 0.3 * fbm(x / 500, z / 500, 2)); return b.map((q) => lerp(q, 0.92, k)); };
  const c = crest(2000, -1500), W = erg(ctx, 'sdawn', { center: c, extent: 900, cfn: snowCol, bump: null, sun: [120, 22], fine: { size: 1500, seg: 500, cx: c.x, cz: c.z } }); const { scene, camera } = W;
  const dir = V3(-0.33, 0, 0.944), p0 = c.clone().addScaledVector(dir, -200), p1 = c.clone().addScaledVector(dir, -90);
  return { scene, camera, look: look('sday', { uExposure: 1.0, uLookSat: 0.95, uHighTint: [1.0, 1.0, 1.03] }),
    update(t) { const k = easeInOutSine(t / 16), p = p0.clone().lerp(p1, k); const cc = crest(p.x, p.z); const a = cc.clone().addScaledVector(dir, 420).add(V3(-160, -40, 0));
      move(camera, ctx, 0, 1, V3(cc.x - 10, cc.y + 7, cc.z), V3(0, 0, 0), a, V3(0, 0, 0), { focal: 24, t, shake: 0.1 }); return ret(ctx, camera); } };
}
// ---------- the painted shelters ----------
function shelterWorld(ctx, mode, kind) {
  const hf = (x, z) => 0.15 * fbm(x / 6, z / 6, 3) + 0.5 * fbm(x / 40, z / 40, 2) + Math.max(0, z - 30) * 0.02;
  const W = world(ctx, mode, hf, (x, z, h, ny) => S.sandCol(x, z, h, ny).map(q => q * 0.9), { center: V3(0, 2, 5), extent: 40, size: 3000, seg: 300, bump: S.rip(3000), bumpScale: 0.4 });
  W.fine = S.makeTerrain(hf, (x, z, h, ny) => S.sandCol(x, z, h, ny).map(q => q * 0.9), { size: 60, seg: 200, cx: 0, cz: 10, bump: S.rip(60), key: 'shterrf' }); W.fine.position.y = 0.03; W.scene.add(W.fine);
  const sh = S.shelter(kind); W.scene.add(sh);
  const bounce = new THREE.PointLight(new THREE.Color(1, 0.78, 0.5), 60, 40, 1.4); bounce.position.set(1, 0.6, 7.5); W.scene.add(bounce);
  const fill = new THREE.PointLight(new THREE.Color(1, 0.86, 0.66), 20, 30, 1.4); fill.position.set(-5, 2.5, 5); W.scene.add(fill);
  return W;
}
export async function ZC1(ctx) {   // into the dry canyon (Gilf Kebir)
  const W = world(ctx, 'sday', S.rockH, S.rockCol, { center: V3(600, 30, S.canyonZ(600)), extent: 700, size: 9000, seg: 640, cx: 400, cz: 0, fine: { size: 1700, seg: 560, cx: -350, cz: S.canyonZ(-350) } }); ring(W, S.rockH, S.rockCol, 4500, { cx: 400, cz: 0 }); const { scene, camera } = W;
  const P = (x, dy = 0) => V3(x, S.rockH(x, S.canyonZ(x)) + 2.2 + dy, S.canyonZ(x));
  return { scene, camera, look: look('sday', { uExposure: 1.05 }),
    update(t) { const k = easeInOutSine(t / 16), x = lerp(-900, -250, k); move(camera, ctx, 0, 1, P(x, 1.2), V3(0, 0, 0), P(x + 260, 16), V3(0, 0, 0), { focal: 22, t, shake: 0.15 }); return ret(ctx, camera); } };
}
export async function ZC2(ctx) {   // the swimmers
  const W = shelterWorld(ctx, 'sday', 'swimmers'); const { scene, camera } = W;
  return { scene, camera, look: look('sday', { uExposure: 0.8, uVignette: 0.6 }),
    update(t) { move(camera, ctx, t, 16, V3(3.5, 1.7, 9.5), V3(0.5, 1.9, 6.0), V3(1.0, 2.4, 0), V3(-0.5, 2.5, 0), { focal: 28, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function ZC3(ctx) {   // giraffes, cattle and hunters on the wall (Tassili)
  const W = shelterWorld(ctx, 'sdawn', 'tassili'); const { scene, camera } = W;
  return { scene, camera, look: look('sday', { uExposure: 0.8, uVignette: 0.6 }),
    update(t) { move(camera, ctx, t, 16, V3(-3.5, 1.9, 9.5), V3(2.5, 2.0, 8.5), V3(-2.4, 2.6, 0), V3(1.6, 2.6, 0), { focal: 26, shake: 0.06 }); return ret(ctx, camera); } };
}
// ---------- the green Sahara ----------
function greenWorld(ctx, o = {}) {
  const c = o.center || V3(1000, 0, -300);
  const W = world(ctx, o.mode || 'sgreen', S.greenH, S.greenCol, Object.assign({ sea: true, seaSize: 90000, seaX: -45000, chop: 0.12, center: c, extent: 5000, size: 18000, seg: 660, cx: 1000, cz: -300, near: o.near || [S.LAKE.x - 1600, S.LAKE.x + 1600, S.LAKE.z - 1600, S.LAKE.z + 1600], water: WATER }, o));
  ring(W, S.greenH, S.greenCol, 9000, { cx: 1000, cz: -300 });
  const list = scatter(o.trees ?? 5000, 9, (r) => { const x = -7500 + r() * 17000, z = -8800 + r() * 17000, y = S.greenH(x, z); if (y < 1.5 || fbm(x / 900 + 3, z / 900, 3) < 0.42 + 0.1 * r()) return null; return [x, y, z, 0.8 + r() * 0.7]; });
  W.trees = S.acacias(list, {}); W.scene.add(W.trees);
  return W;
}
const shore = (ang) => { for (let d = 400; d < 4000; d += 4) { const x = S.LAKE.x + Math.cos(ang) * d, z = S.LAKE.z + Math.sin(ang) * d; if (S.greenH(x, z) > 0.3) return V3(x, 0.3, z); } return V3(0, 0, 0); };
export async function ZD1(ctx) {   // aerial: grassland, river, the lake
  const W = greenWorld(ctx, {}); const { scene, camera } = W;
  return { scene, camera, look: look('sgreen'),
    update(t) { move(camera, ctx, t, 16, V3(-900, 260, 1900), V3(-100, 190, 1300), V3(2200, 0, -900), V3(2600, 0, -1300), { focal: 26, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function ZD2(ctx) {   // the lake shore: hippos, giraffes
  const s = shore(2.5), out = V3(Math.cos(2.5), 0, Math.sin(2.5)), tan = V3(-out.z, 0, out.x);
  const W = greenWorld(ctx, { center: s, extent: 260, near: [s.x - 700, s.x + 700, s.z - 700, s.z + 700], fine: { size: 700, seg: 460, cx: s.x, cz: s.z }, trees: 3500 }); const { scene, camera } = W;
  scene.add(S.tufts(S.greenH, [s.x - 75, s.x + 75, s.z - 110, s.z + 75], 110000, {}));
  scene.add(S.acacias(scatter(26, 4, (r) => { const p = s.clone().addScaledVector(out, 25 + r() * 150).addScaledVector(tan, -140 + r() * 280); return [p.x, S.greenH(p.x, p.z), p.z, 0.9 + r() * 0.6]; }), { seed: 5 }));
  const hip = []; for (let i = 0; i < 7; i++) { const h = S.makeHippo(i); const p = s.clone().addScaledVector(out, -9 - (i % 3) * 6).addScaledVector(tan, -52 + i * 9); h.position.set(p.x, 0, p.z); h.rotation.y = i * 1.3; scene.add(h); hip.push(h); }
  const gir = []; for (let i = 0; i < 4; i++) { const g = S.makeBeast('giraffe', { seed: i + 2 }); scene.add(g); gir.push(g); }
  const gaz = []; for (let i = 0; i < 6; i++) { const g = S.makeBeast('gazelle', { seed: i + 9 }); scene.add(g); gaz.push(g); }
  const yaw = Math.atan2(-tan.z, tan.x);
  return { scene, camera, look: look('sgreen'),
    update(t) { hip.forEach((h, i) => { h.position.y = 0.05 + 0.1 * Math.sin(t * 0.7 + i * 2); });
      gir.forEach((g, i) => { const p = s.clone().addScaledVector(out, 9 + i * 5).addScaledVector(tan, -42 + i * 11 + t * 1.1); g.position.set(p.x, S.greenH(p.x, p.z), p.z); g.rotation.y = yaw; g.walk(t * 1.6 + i, 1); });
      gaz.forEach((g, i) => { const p = s.clone().addScaledVector(out, 3 + (i % 3) * 3).addScaledVector(tan, -30 + i * 6); g.position.set(p.x, S.greenH(p.x, p.z), p.z); g.rotation.y = yaw + 2 + i; g.walk(i, 0); });
      const c0 = s.clone().addScaledVector(out, -3).addScaledVector(tan, -75).add(V3(0, 2.6, 0)), c1 = s.clone().addScaledVector(out, 2).addScaledVector(tan, -55).add(V3(0, 3.2, 0));
      move(camera, ctx, t, 16, c0, c1, s.clone().addScaledVector(out, 12).add(V3(0, 3, 0)), s.clone().addScaledVector(out, 18).addScaledVector(tan, 15).add(V3(0, 3.5, 0)), { focal: 28, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function ZD3(ctx) {   // elephants on the savanna, herders with cattle
  const c = V3(-1800, S.greenH(-1800, -2200), -2200);
  const W = greenWorld(ctx, { center: c, extent: 300, fine: { size: 700, seg: 440, cx: c.x, cz: c.z }, trees: 3500 }); const { scene, camera } = W;
  scene.add(S.tufts(S.greenH, [c.x - 80, c.x + 80, c.z - 40, c.z + 75], 110000, {}));
  scene.add(S.acacias(scatter(30, 14, (r) => { const x = c.x - 160 + r() * 320, z = c.z - 170 + r() * 300; if (Math.abs(z - c.z) < 14) return null; return [x, S.greenH(x, z), z, 0.9 + r() * 0.7]; }), { seed: 7 }));
  const el = []; for (let i = 0; i < 5; i++) { const g = S.makeBeast('elephant', { seed: i + 1, scale: i === 3 ? 0.55 : 1 }); scene.add(g); el.push(g); }
  const cows = []; for (let i = 0; i < 16; i++) { const g = S.makeBeast('cow', { seed: i + 20 }); scene.add(g); cows.push(g); }
  const P = walkers(scene, 4, 12);
  return { scene, camera, look: look('sgreen'),
    update(t) { el.forEach((g, i) => { const x = c.x + 34 - i * 7.5 + t * 0.9, z = c.z - 26 + (i % 2) * 5; g.position.set(x, S.greenH(x, z), z); g.walk(t * 1.2 + i * 1.3, 1); });
      cows.forEach((g, i) => { const x = c.x - 40 + (i % 8) * 4.2 + t * 0.7, z = c.z + 10 + Math.floor(i / 8) * 4 + (i % 3); g.position.set(x, S.greenH(x, z), z); g.walk(t * 2.1 + i, 1); });
      for (let i = 0; i < 4; i++) { const x = c.x - 46 + i * 12 + t * 0.7, z = c.z + 20 + (i % 2) * 2; P.set(i, V3(x, S.greenH(x, z), z), Math.PI / 2, 1, t * 2.4 + i); } P.commit();
      move(camera, ctx, t, 16, c.clone().add(V3(-30, 3, 62)), c.clone().add(V3(-8, 3.4, 56)), c.clone().add(V3(10, 2.5, 0)), c.clone().add(V3(26, 2.5, 0)), { focal: 38, shake: 0.1 }); return ret(ctx, camera); } };
}
// ---------- Mega-Chad ----------
function megaWorld(ctx, mode, o = {}) {
  const W = world(ctx, mode, S.megaH, S.greenCol, Object.assign({ sea: true, seaSize: 160000, seaX: -40000, chop: 0.3, center: V3(0, 0, 0), extent: 400, size: 16000, seg: 600, cx: -5000, cz: 0, near: [-200, 1600, -900, 900], water: WATER }, o));
  ring(W, (x, z) => x > 0 ? -300 : S.megaH(x, z), S.greenCol, 8000, { cx: -5000, cz: 0 });
  W.scene.add(S.acacias(scatter(2500, 3, (r) => { const x = -6000 + r() * 5900, z = -6000 + r() * 12000, y = S.megaH(x, z); if (y < 1.2 || fbm(x / 700, z / 700, 3) < 0.45) return null; return [x, y, z, 0.8 + r() * 0.7]; }), {}));
  return W;
}
export async function ZE1(ctx) {   // the lake to the horizon
  const W = megaWorld(ctx, 'sgreen', { extent: 2500 }); const { scene, camera } = W;
  const boats = []; for (let i = 0; i < 7; i++) { const b = S.makeCanoe(i); b.position.set(222 + (i % 3) * 26, 0, 296 - i * 17); b.rotation.y = i * 0.9; b.scale.setScalar(1.3); scene.add(b); boats.push(b); }
  return { scene, camera, look: look('sgreen'),
    update(t) { boats.forEach((b, i) => { b.position.y = 0.06 * Math.sin(t * 1.2 + i); });
      move(camera, ctx, t, 16, V3(160, 3.4, 345), V3(184, 2.8, 318), V3(450, 2, 150), V3(480, 2, 120), { focal: 30, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function ZE2(ctx) {   // a fishing village on the shore
  const sx = (z) => 220 * Math.sin(z / 900) + 120 * Math.sin(z / 330 + 2);
  const W = megaWorld(ctx, 'sdawn', { fine: { size: 500, seg: 420, cx: sx(0) - 60, cz: 0 }, near: [sx(0) - 60, sx(0) + 1140, -600, 600] }); const { scene, camera } = W;
  const hl = scatter(16, 6, (r) => { const z = -90 + r() * 180, x = sx(z) - 30 - r() * 70; return [x, S.megaH(x, z), z]; }); scene.add(S.huts(hl));
  scene.add(S.tufts(S.megaH, [sx(0) - 200, sx(0) + 5, -160, 160], 16000, { minY: 0.5 }));
  const boats = []; for (let i = 0; i < 6; i++) { const z = -80 + i * 30, b = S.makeCanoe(i + 3); b.position.set(sx(z) + 10 + (i % 3) * 14, 0, z); b.rotation.y = 0.4 + i * 1.1; scene.add(b); boats.push(b); }
  const P = walkers(scene, 18, 5), R = scatter(18, 8, (r) => { const z = -80 + r() * 160; return { z, d: -6 - r() * 60, yaw: r() * 6.28, walk: r() < 0.5, v: 0.6 + r() * 0.6 }; });
  const fire = S.campfire(scene, V3(sx(10) - 28, S.megaH(sx(10) - 28, 10), 10));
  return { scene, camera, look: look('sdawn'),
    update(t) { fire(t, 0.4); boats.forEach((b, i) => { b.position.y = 0.05 * Math.sin(t * 1.4 + i); b.rotation.z = 0.03 * Math.sin(t + i); });
      R.forEach((r, i) => { const z = r.z + (r.walk ? r.v * t * (i % 2 ? 1 : -1) : 0), x = sx(z) + r.d; P.set(i, V3(x, S.megaH(x, z), z), r.walk ? (i % 2 ? 0 : Math.PI) : r.yaw, r.walk ? 1 : 0, t * 2.6 * r.v + i); }); P.commit();
      move(camera, ctx, t, 16, V3(sx(-85) - 75, S.megaH(sx(-85) - 75, -85) + 3.0, -85), V3(sx(-70) - 66, S.megaH(sx(-70) - 66, -70) + 2.6, -70), V3(sx(0) - 5, 2, 10), V3(sx(0) + 5, 2, 20), { focal: 32, shake: 0.1 }); return ret(ctx, camera); } };
}
// ---------- Gobero ----------
function goberoWorld(ctx) {
  const pit = (x, z) => smoothstep(0.2, -0.3, Math.max(Math.abs(x) - 3.2, Math.abs(z) - 2.4));
  const hf = (x, z) => 2 + S.ergH(x + 4000, z + 9000) * smoothstep(60, 500, Math.hypot(x, z)) * 0.6 + 0.3 * fbm(x / 9, z / 9, 3) - 0.75 * pit(x, z);
  const W = world(ctx, 'sday', hf, (x, z, h, ny) => S.sandCol(x, z, h, ny).map(q => q * (pit(x, z) > 0.5 ? 0.78 : 1)), { center: V3(0, 1, 0), extent: 40, size: 20000, seg: 500, bump: S.rip(20000), bumpScale: 0.3 });
  W.fine = S.makeTerrain((x, z) => hf(x, z) + 0.04, (x, z, h, ny) => S.sandCol(x, z, h, ny).map(q => q * (pit(x, z) > 0.5 ? 0.78 : 1)), { size: 90, seg: 440, cx: 0, cz: 0, bump: S.rip(90), bumpScale: 0.35, key: 'shterrf' }); W.scene.add(W.fine);
  const y = hf(0, 0) + 0.06, G = new THREE.Group(); G.position.y = y; W.scene.add(G);
  const a = S.makeSkeleton({ scale: 1, reach: 1 }); a.position.set(-0.2, 0, -0.5); G.add(a);
  const b = S.makeSkeleton({ scale: 0.62, reach: 0.9 }); b.position.set(0.2, 0, 0.25); b.rotation.y = 0.2; G.add(b);
  const c = S.makeSkeleton({ scale: 0.5, reach: 0.9 }); c.position.set(0.45, 0, 0.85); c.rotation.y = Math.PI + 0.3; c.scale.z *= -1; G.add(c);
  const str = []; for (let i = -3; i <= 3; i++) { str.push(i, 0.82, -2.4, i, 0.82, 2.4); } for (let k = -2; k <= 2; k++) str.push(-3.2, 0.82, k * 1.2, 3.2, 0.82, k * 1.2);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(str, 3)); G.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xddd6c0 })));
  W.hf = hf; return W;
}
export async function ZF1(ctx) {   // the excavation in the Ténéré
  const W = goberoWorld(ctx); const { scene, camera } = W;
  const P = walkers(scene, 5, 31), spots = [[-5, 1.5, 0.6], [5.2, -1, -2.2], [1.5, 4.2, 3.5], [-2, -4.5, 0.2], [7.5, 3.5, 4]];
  const t1 = S.tent({ col: [0.75, 0.72, 0.62] }); t1.position.set(-14, W.hf(-14, -9), -9); t1.rotation.y = 0.4; scene.add(t1);
  return { scene, camera, look: look('sday'),
    update(t) { spots.forEach((s, i) => P.set(i, V3(s[0], W.hf(s[0], s[1]), s[1]), s[2], 0, 0, { lean: i < 2 ? 0.5 : 0 })); P.commit();
      const a = 0.5 + 0.35 * easeInOutSine(t / 16); move(camera, ctx, 0, 1, V3(Math.cos(a) * 21, 6.5 - 1.5 * t / 16, Math.sin(a) * 21), V3(0, 0, 0), V3(0, 1.4, 0), V3(0, 0, 0), { focal: 30, t, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function ZF2(ctx) {   // the triple burial
  const W = goberoWorld(ctx); const { scene, camera } = W; const y = W.hf(0, 0);
  return { scene, camera, look: look('sday', { uExposure: 1.05, uVignette: 0.6 }),
    update(t) { move(camera, ctx, t, 16, V3(2.6, y + 2.6, 2.6), V3(1.2, y + 2.3, 1.5), V3(0.1, y, 0.1), V3(0.15, y, 0.15), { focal: 40, shake: 0.06 }); return ret(ctx, camera); } };
}
// ---------- green <-> desert ----------
function morphShot(ctx, dir, cam = null) {
  const c = V3(1000, 0, -300);
  const W = baseWorld(ctx, 'sgreen', { sea: true, seaSize: 90000, seaX: -45000, chop: 0.12, center: c, extent: 5000, far: 120000, near: [S.LAKE.x - 1600, S.LAKE.x + 1600, S.LAKE.z - 1600, S.LAKE.z + 1600] });
  const U = W.ocean.uniforms; U.uDeep.value.setRGB(...WATER[0]); U.uShallow.value.setRGB(...WATER[1]);
  const eH = (x, z) => S.ergH(x, z) - 22;
  const mk = (size, seg, hole) => { const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2); geo.translate(c.x, 0, c.z); const P = geo.attributes.position, n = P.count;
    const hg = new Float32Array(n), he = new Float32Array(n), cg = new Float32Array(n * 3), ce = new Float32Array(n * 3), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const x = P.getX(i), z = P.getZ(i), inH = hole && Math.abs(x - c.x) < hole && Math.abs(z - c.z) < hole; hg[i] = inH ? -300 : S.greenH(x, z) - (hole ? 1.5 : 0); he[i] = inH ? -300 : eH(x, z) - (hole ? 1.5 : 0);
      const a = S.greenCol(x, z, hg[i], 1), b = S.sandCol(x, z, he[i], 0.95); cg.set(a, i * 3); ce.set(b, i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mesh = new THREE.Mesh(geo, lit([1, 1, 1], 0.97, 0, hole ? 'shmring' : 'shmorph', { vertexColors: true })); mesh.receiveShadow = true; mesh.castShadow = !hole; mesh.frustumCulled = false; W.scene.add(mesh);
    return (a) => { const k = a * a * (3 - 2 * a); for (let i = 0; i < n; i++) { P.setY(i, lerp(hg[i], he[i], k)); const j = i * 3, q = clamp(a * 1.5, 0, 1); col[j] = lerp(cg[j], ce[j], q); col[j + 1] = lerp(cg[j + 1], ce[j + 1], q); col[j + 2] = lerp(cg[j + 2], ce[j + 2], q); }
      P.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.computeVertexNormals(); };
  };
  const main = mk(18000, 520, 0), far = mk(140000, 230, 8100);
  const list = scatter(4500, 9, (r) => { const x = -7500 + r() * 17000, z = -8800 + r() * 17000, y = S.greenH(x, z); if (y < 1.5 || fbm(x / 900 + 3, z / 900, 3) < 0.42 + 0.1 * r()) return null; return [x, y, z, 0.8 + r() * 0.7]; });
  const trees = S.acacias(list, {}); W.scene.add(trees);
  const { scene, camera } = W, M0 = MODES.sgreen, M1 = MODES.sday, last = { a: -1 };
  return { scene, camera, look: look('sgreen'),
    update(t) { const k = smoothstep(2.5, 14, t), a = dir > 0 ? k : 1 - k;
      if (Math.abs(a - last.a) > 1e-4) { main(a); far(a); const kk = a * a * (3 - 2 * a); trees.setLife(1 - a, (x, z) => lerp(S.greenH(x, z), eH(x, z), kk)); last.a = a; }
      W.sky.uniforms.uCloudCover.value = lerp(0.42, 0.05, a); S.ATM.uFogColor.value.setRGB(...M0.fog.map((q, i) => lerp(q, M1.fog[i], a)));
      W.sky.uniforms.uHorizon.value.setRGB(...[0.56, 0.68, 0.82].map((q, i) => lerp(q, [0.72, 0.7, 0.62][i], a)));
      move(camera, ctx, t, 16, ...(cam || [V3(-4200, 720, 3600), V3(-3700, 680, 3300), V3(1500, 0, -300), V3(1800, 0, -600)]), { focal: 28, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function ZG1(ctx) { return morphShot(ctx, 1); }    // the green Sahara dries out
export async function ZG2(ctx) { return morphShot(ctx, -1); }   // and turns green again
// ---------- drying ----------
export async function ZH1(ctx) {   // the last pool of a dying lake
  const hf = (x, z) => { const d = Math.hypot(x, z * 1.3) + 12 * Math.sin(Math.atan2(z, x) * 4); return 1.1 + 0.6 * fbm(x / 60, z / 60, 3) + 8 * smoothstep(400, 2500, d) * fbm(x / 900, z / 900, 3) - 3.6 * smoothstep(95, 25, d); };
  const cf = (x, z, h) => { const d = Math.hypot(x, z * 1.3), v = 0.85 + 0.3 * fbm(x / 50, z / 50, 3); return [0.52, 0.45, 0.34].map((q, j) => lerp([0.3, 0.25, 0.18][j], q, smoothstep(55, 130, d)) * v); };
  const W = world(ctx, 'shaze', hf, cf, { sea: true, chop: 0.05, near: [-120, 120, -120, 120], center: V3(0, 0, 0), extent: 200, size: 16000, seg: 420, bump: S.crackTex(2600), bumpScale: 0.8, water: [[0.16, 0.17, 0.13], [0.26, 0.25, 0.18], [0.7, 0.68, 0.62]] }); const { scene, camera } = W;
  W.fine = S.makeTerrain((x, z) => hf(x, z) + 0.03, cf, { size: 500, seg: 420, cx: 0, cz: 40, bump: S.crackTex(80), bumpScale: 1.2, key: 'shterrf' }); scene.add(W.fine);
  scene.add(S.acacias(scatter(40, 3, (r) => { const a = r() * 6.28, d = 60 + r() * 300; return [Math.cos(a) * d, hf(Math.cos(a) * d, Math.sin(a) * d), Math.sin(a) * d, 0.8 + r() * 0.6]; }), { dead: 0.85, tint: [0.2, 0.17, 0.07] }));
  const sk = S.makeSkeleton({ scale: 1.7 }); sk.position.set(34, hf(34, 52) + 0.05, 52); sk.rotation.y = 1; scene.add(sk);
  return { scene, camera, look: look('shaze'),
    update(t) { move(camera, ctx, t, 16, V3(60, 12, 105), V3(40, 8, 70), V3(0, 0.5, 0), V3(0, 0.5, 0), { focal: 26, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function ZH2(ctx) {   // people and cattle leaving, through the dust
  const W = world(ctx, 'shaze', S.sahelH, S.sahelCol, { center: V3(0, 5, 0), extent: 160, size: 20000, seg: 420, bump: S.rip(20000), bumpScale: 0.3, fine: { size: 500, seg: 400, cx: 0, cz: 0 } }); const { scene, camera } = W;
  S.ATM.uFogDensity.value = 0.0022; S.ATM.uFogHeight.value = 60;
  scene.add(S.acacias(scatter(30, 3, (r) => { const x = -200 + r() * 400, z = -160 + r() * 130; return [x, S.sahelH(x, z), z, 0.8 + r() * 0.6]; }), { dead: 0.7, tint: [0.22, 0.2, 0.08] }));
  const P = walkers(scene, 46, 17), R = scatter(46, 4, (r) => ({ x: -70 + r() * 110, z: -9 + r() * 18, v: 0.9 + r() * 0.25 }));
  const cows = []; for (let i = 0; i < 22; i++) { const g = S.makeBeast('cow', { seed: i + 40 }); scene.add(g); cows.push({ g, x: -60 + (i % 11) * 9 + (i * 7 % 5), z: 13 + Math.floor(i / 11) * 5 + (i % 3) }); }
  return { scene, camera, look: look('shaze', { uLookSat: 0.85 }),
    update(t) { R.forEach((r, i) => { const x = r.x + t * 1.1 * r.v; P.set(i, V3(x, S.sahelH(x, r.z), r.z), Math.PI / 2, 1, t * 2.9 * r.v + i, { lean: 0.08 }); }); P.commit();
      cows.forEach(({ g, x, z }, i) => { const xx = x + t * 1.0; g.position.set(xx, S.sahelH(xx, z), z); g.walk(t * 2.2 + i, 1); });
      move(camera, ctx, t, 16, V3(-6, 4.2, 62), V3(12, 4.2, 60), V3(8, 3.6, 0), V3(24, 3.6, 0), { focal: 48, shake: 0.1 }); return ret(ctx, camera); } };
}
// ---------- the Nile ----------
function nileWorld(ctx, mode, o = {}) {
  const W = world(ctx, mode, S.nileH, S.nileCol, Object.assign({ sea: true, seaSize: 90000, seaX: -45000, chop: 0.15, center: V3(0, 0, 0), extent: 2500, size: 20000, seg: 660, near: [-700, 700, -1500, 1500], water: [[0.02, 0.05, 0.05], [0.06, 0.1, 0.08], [0.5, 0.6, 0.72]] }, o));
  ring(W, S.nileH, S.nileCol, 10000, {});
  const pl = scatter(o.palms ?? 1400, 5, (r) => { const z = -5000 + r() * 10000, s = r() < 0.5 ? -1 : 1, x = S.nileX(z) + s * (340 + r() * r() * 900); return V3(x, S.nileH(x, z) - 0.2, z); });
  W.palms = palms(pl, { seed: 4 }); W.scene.add(W.palms);
  const hs = scatter(160, 12, (r) => { const z = -3000 + r() * 6000, s = r() < 0.5 ? -1 : 1, x = S.nileX(z) + s * (420 + r() * 700); if (fbm(x / 300, z / 300, 2) < 0.52) return null; return [x, S.nileH(x, z), z, 5 + r() * 5, 4 + r() * 4, 2.6 + r() * 1.4, r() * 0.4]; });
  W.scene.add(S.mudHouses(hs, {}));
  return W;
}
export async function ZI1(ctx) {   // the river that never dries
  const W = nileWorld(ctx, 'sdawn', {}); const { scene, camera } = W;
  return { scene, camera, look: look('sdawn'),
    update(t) { W.palms.sway(t); move(camera, ctx, t, 16, V3(900, 130, 2600), V3(650, 95, 1800), V3(-150, 0, -600), V3(-200, 0, -1400), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function ZI2(ctx) {   // the pyramids at dawn
  const W = nileWorld(ctx, 'sdawn', { center: V3(-1500, 0, 0), extent: 1800, palms: 900 }); const { scene, camera } = W;
  for (const [x, z, h] of [[-2050, -330, 146], [-2300, 60, 143], [-2500, 380, 65]]) { const p = S.pyramid(h); p.position.set(x, S.nileH(x, z) - 2, z); scene.add(p); }
  const P = walkers(scene, 12, 9);
  return { scene, camera, look: look('sdawn'),
    update(t) { W.palms.sway(t); for (let i = 0; i < 12; i++) { const x = 395 - i * 2.2 - t * 0.9, z = 430 + (i % 3) * 2 - i * 3; P.set(i, V3(x, S.nileH(x, z), z), -Math.PI / 2, 1, t * 2.6 + i); } P.commit();
      move(camera, ctx, t, 16, V3(470, 7, 560), V3(440, 9, 500), V3(-2280, 75, 20), V3(-2280, 80, 20), { focal: 55, shake: 0.08 }); return ret(ctx, camera); } };
}
// ---------- under the sand ----------
export async function ZK1(ctx) {   // the radar sweep: buried rivers appear
  const c = V3(0, 0, 0), W = world(ctx, 'sday', S.ergH, S.sandCol, { center: c, extent: 6000, size: 16000, seg: 460 }); ring(W, S.ergH, S.sandCol, 8000, {}); const { scene, camera } = W;
  const chan = (x, z) => { const v = Math.abs(fbm(x / 2600 + 1.7, z / 2600 + 4.1, 4) - 0.5), w = Math.abs(fbm(x / 900 + 7, z / 900, 3) - 0.5); const trunk = Math.abs(z - 600 * Math.sin(x / 1900) - 0.15 * x); return Math.max(smoothstep(0.02, 0.006, v), 0.7 * smoothstep(0.012, 0.004, w) * smoothstep(0.08, 0.02, v), smoothstep(170, 90, trunk)); };
  const line = new THREE.Mesh(new THREE.BoxGeometry(26, 6, 16000), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 2.6, 3.2), fog: false, transparent: true, opacity: 0.85 })); scene.add(line);
  let lastX = -1e9;
  return { scene, camera, look: look('sday'),
    update(t) { const sx = lerp(-7000, 6500, smoothstep(2, 13, t)); line.position.set(sx, 260, 0); line.visible = t > 1.9 && t < 13.2;
      if (sx !== lastX) { lastX = sx; W.terrain.recolor((x, z, h, ny) => { const s = S.sandCol(x, z, h, ny); if (x > sx) return s; const k = chan(x, z), g = 0.2 + 0.12 * fbm(x / 500, z / 500, 3) + 0.1 * (ny - 0.9); const r = [g * 0.75, g * 0.95, g * 1.05].map(q => q * (1 - 0.85 * k)); const e = smoothstep(sx - 500, sx, x); return r.map((q, j) => lerp(q, s[j], e * 0.5)); }); }
      move(camera, ctx, t, 16, V3(-800, 5200, 5600), V3(-200, 5600, 5000), V3(0, 0, -200), V3(300, 0, -400), { focal: 30, shake: 0.04 }); return ret(ctx, camera); } };
}
// ---------- whales ----------
function whaleWorld(ctx, mode) {
  const hf = (x, z) => 2 + 1.2 * fbm(x / 30, z / 30, 3) + 0.4 * fbm(x / 5, z / 5, 2) + 40 * smoothstep(300, 1500, Math.hypot(x, z)) * fbm(x / 800, z / 800, 3);
  const W = world(ctx, mode, hf, S.sandCol, { center: V3(0, 1, 0), extent: 60, size: 20000, seg: 460, bump: S.rip(20000), bumpScale: 0.3 }); const { scene, camera } = W;
  W.fine = S.makeTerrain((x, z) => hf(x, z) + 0.03, S.sandCol, { size: 160, seg: 460, cx: 0, cz: 0, bump: S.rip(160), bumpScale: 0.5, key: 'shterrf' }); scene.add(W.fine);
  const wh = S.makeWhale({}); wh.position.set(0, hf(0, 0) + 0.02, 0); wh.rotation.y = 0.35; scene.add(wh);
  const rock = lit([0.5, 0.38, 0.24], 0.97, 0, 'shyard');
  for (const [x, z, s] of [[-26, -30, 1.3], [30, -44, 1.7], [-48, 14, 1.1], [60, 20, 2.0], [10, -70, 1.5], [-80, -60, 2.4]]) { const y = hf(x, z); const st = new THREE.Mesh(new THREE.CylinderGeometry(1.2 * s, 1.9 * s, 3.4 * s, 9), rock); st.position.set(x, y + 1.6 * s, z); st.castShadow = true; scene.add(st); const cp = new THREE.Mesh(new THREE.SphereGeometry(2.5 * s, 10, 8), rock); cp.scale.y = 0.45; cp.position.set(x, y + 3.7 * s, z); cp.castShadow = true; scene.add(cp); }
  W.hf = hf; return W;
}
export async function ZL1(ctx) {   // the whale in the sand (Wadi Al-Hitan)
  const W = whaleWorld(ctx, 'sdawn'), { scene, camera } = W, hf = W.hf;
  return { scene, camera, look: look('sdawn'),
    update(t) { const a = 1.1 + 0.5 * easeInOutSine(t / 16); move(camera, ctx, 0, 1, V3(Math.cos(a) * 17, hf(0, 0) + 2.6, Math.sin(a) * 17), V3(0, 0, 0), V3(1.5, hf(0, 0) + 0.5, 0), V3(0, 0, 0), { focal: 28, t, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function ZL2(ctx) {   // the same place 40 million years ago: an open sea
  const W = baseWorld(ctx, 'day', { center: V3(0, 0, 0), extent: 300, near: [-500, 500, -500, 500], chop: 0.5 }); const { scene, camera } = W;
  const m = lit([0.09, 0.1, 0.11], 0.35, 0, 'shwh2'), wh = [];
  for (let i = 0; i < 3; i++) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), m); b.scale.set(8.5, 1.1, 1.3); g.add(b); const f = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.2, 6), m); f.position.set(-2, 1.2, 0); f.rotation.z = 0.5; g.add(f); scene.add(g); wh.push(g); }
  return { scene, camera, look: look('sgreen'),
    update(t) { wh.forEach((g, i) => { const ph = t * 0.55 + i * 2.1, x = -40 + i * 22 + t * 3.2, z = -30 + i * 26; g.position.set(x, -1.5 + 1.9 * Math.sin(ph), z); g.rotation.z = 0.2 * Math.cos(ph); g.rotation.y = 0.2; });
      move(camera, ctx, t, 16, V3(-30, 7, 95), V3(-10, 5, 80), V3(0, 0, 0), V3(22, 0, -5), { focal: 30, shake: 0.12 }); return ret(ctx, camera); } };
}
// ---------- caravans and cities ----------
export async function ZM1(ctx) {   // a long salt caravan crossing the dunes at noon
  const c = crest(2600, 2400), base = c.clone().add(V3(-150, 0, 0));
  const W = erg(ctx, 'sday', { center: base, extent: 500, fine: { size: 1400, seg: 480, cx: base.x, cz: base.z, bump: S.rip(1400) } }); const { scene, camera } = W;
  const dir = V3(-0.33, 0, 0.944), path = (u) => { const p = base.clone().addScaledVector(dir, u - 60); return V3(p.x + 14 * Math.sin(u / 40), 0, p.z); };
  const P = walkers(scene, 10, 3), upd = S.caravan(scene, 40, path, S.ergH, { seed: 11, walkers: P, salt: 0.8, riders: 0.15 });
  return { scene, camera, look: look('sday'),
    update(t) { upd(t + 80); const f = base.clone(); f.y = S.ergH(f.x, f.z); const G = (dx, dy, dz) => { const p = f.clone().add(V3(dx, 0, dz)); p.y = S.ergH(p.x, p.z) + dy; return p; }; move(camera, ctx, t, 16, G(-36, 3.2, -46), G(-30, 2.6, -24), G(0, 1.8, -12), G(0, 1.8, 8), { focal: 42, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function ZM2(ctx) {   // Timbuktu: the mud mosque and the market
  const W = world(ctx, 'sdawn', S.sahelH, (x, z, h, ny) => S.sandCol(x, z, h, ny).map(q => q * 0.95), { center: V3(0, 5, 0), extent: 220, size: 20000, seg: 420, fine: { size: 600, seg: 300, cx: 0, cz: 0, bump: S.rip(600), bumpScale: 0.2 } }); const { scene, camera } = W;
  const mq = S.mudMosque(); mq.position.set(-10, S.sahelH(0, 0) - 0.3, -40); scene.add(mq);
  const hs = scatter(150, 6, (r) => { const x = -260 + r() * 520, z = -300 + r() * 520; if (Math.abs(x - 6) < 44 && Math.abs(z + 40) < 34) return null; if (Math.abs(x) < 60 && z > -4 && z < 60) return null; return [Math.round(x / 16) * 16 + r() * 3, S.sahelH(x, z), Math.round(z / 16) * 16 + r() * 3, 8 + r() * 5, 7 + r() * 5, 3 + r() * 2.5, 0]; });
  scene.add(S.mudHouses(hs, {}));
  const P = walkers(scene, 44, 21), R = scatter(44, 3, (r) => ({ x: -50 + r() * 100, z: 4 + r() * 50, yaw: r() * 6.28, walk: r() < 0.55, v: 0.6 + r() * 0.6 }));
  const cam = []; for (let i = 0; i < 9; i++) { const g = S.makeBeast('camel', { seed: i + 3 }); const x = -40 + i * 9, z = 34 + (i % 3) * 5; g.position.set(x, S.sahelH(x, z), z); g.rotation.y = 0.5 + i; S.camelLoad(g, { salt: i % 2 === 0, seed: i }); scene.add(g); cam.push(g); }
  return { scene, camera, look: look('sdawn'),
    update(t) { R.forEach((r, i) => { const x = r.x + (r.walk ? r.v * t * (i % 2 ? 1 : -1) : 0); P.set(i, V3(x, S.sahelH(x, r.z), r.z), r.walk ? (i % 2 ? Math.PI / 2 : -Math.PI / 2) : r.yaw, r.walk ? 1 : 0, t * 2.6 * r.v + i); }); P.commit();
      move(camera, ctx, t, 16, V3(64, 6, 92), V3(46, 9, 78), V3(-6, 10, -30), V3(-8, 11, -34), { focal: 30, shake: 0.1 }); return ret(ctx, camera); } };
}
// ---------- dust ----------
export async function ZN1(ctx) {   // the Bodélé: dust lifting off the old lake bed
  const W = world(ctx, 'shaze', S.bedH, S.bedCol, { center: V3(0, 0, 0), extent: 5000, size: 30000, seg: 520 }); ring(W, S.bedH, S.bedCol, 15000, {}); const { scene, camera } = W;
  const v = eruptionVol(ctx, scene, { box: [[-9000, 0, -8000], [12000, 3200, 8000]], sunDir: W.sunDir, sunCol: [1.3, 1.1, 0.8], amb: [0.62, 0.52, 0.36], ambBot: [0.4, 0.32, 0.2], ext: 0.004, minStep: 30, shScale: 60 });
  return { scene, camera, look: look('shaze'), volScale: 0.5,
    update(t) { const a = 0.55 + 0.45 * smoothstep(0, 12, t);
      v.setPlumes([-5200, -2800, -400, 2000, 4400, 6800].map((z, i) => ({ base: [-5500 + (i % 2) * 900, -200, z], r0: 1300, spread: 0.55, height: 2600 * a, density: 0.42 * a, rise: 55, wind: [2.6, 0.25], noiseScale: 1 / 900, seed: 0.2 + i * 0.13 })));
      v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 16, V3(9000, 1500, 7000), V3(8000, 1300, 6000), V3(0, 600, 0), V3(-600, 600, -400), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function ZN2(ctx) {   // the Amazon under a dusty haze
  const rz = (x) => 900 * Math.sin(x / 2300) + 300 * Math.sin(x / 700 + 1);
  const hf = (x, z) => { const d = Math.abs(z - rz(x)); return lerp(-4, 6 + 10 * fbm(x / 1500, z / 1500, 3), smoothstep(150, 260, d)); };
  const cf = (x, z, h) => h < 1 ? [0.2, 0.15, 0.08] : [0.035, 0.085, 0.025].map(q => q * (0.8 + 0.4 * fbm(x / 200, z / 200, 3)));
  const W = world(ctx, 'shaze', hf, cf, { sea: true, chop: 0.08, seaSize: 90000, seaX: -45000, near: [-900, 900, -900, 900], center: V3(0, 0, 0), extent: 5000, size: 26000, seg: 560, water: [[0.12, 0.09, 0.05], [0.2, 0.15, 0.08], [0.6, 0.6, 0.55]] }); ring(W, hf, cf, 13000, {}); const { scene, camera } = W;
  S.ATM.uFogColor.value.setRGB(0.7, 0.7, 0.62); W.sky.uniforms.uCloudCover.value = 0.5;
  const list = scatter(90000, 7, (r) => { const x = -6500 + r() * 13000, z = -6500 + r() * 13000, y = hf(x, z); if (y < 2) return null; return [x, y + 14 + r() * 9, z, 16 + r() * 16]; });
  scene.add(S.blobs(list, { tint: [0.035, 0.1, 0.028], flat: 0.7, key: 'shamz' }));
  return { scene, camera, look: look('sgreen', { uLookSat: 1.0 }),
    update(t) { move(camera, ctx, t, 16, V3(-3800, 520, 2600), V3(-2600, 430, 1900), V3(600, 0, -300), V3(1500, 0, -700), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}
// ---------- life in the desert ----------
export async function ZO1(ctx) {   // the oasis
  const cf = (x, z, h, ny) => { const d = Math.hypot(x, z), s = S.sandCol(x, z, h, ny), g = [0.12, 0.2, 0.06].map(q => q * (0.8 + 0.4 * fbm(x / 30, z / 30, 3))); return s.map((q, j) => lerp(g[j], q, smoothstep(190, 330, d + 80 * (fbm(x / 120, z / 120, 3) - 0.5)))); };
  const W = world(ctx, 'sday', S.oasisH, cf, { sea: true, chop: 0.04, near: [-150, 150, -150, 150], center: V3(0, 0, 0), extent: 500, size: 22000, seg: 560, water: [[0.02, 0.07, 0.07], [0.06, 0.15, 0.12], [0.5, 0.6, 0.72]] }); const { scene, camera } = W;
  W.fine = S.makeTerrain((x, z) => S.oasisH(x, z) + 0.03, cf, { size: 900, seg: 460, cx: 0, cz: 0, key: 'shterrf' }); scene.add(W.fine);
  const pl = scatter(300, 5, (r) => { const a = r() * 6.28, d = 60 + r() * r() * 170; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (S.oasisH(x, z) < 0.4) return null; return V3(x, S.oasisH(x, z) - 0.2, z); }); const pm = palms(pl, { seed: 6 }); scene.add(pm);
  scene.add(S.mudHouses(scatter(34, 3, (r) => { const a = 2.2 + r() * 2.2, d = 120 + r() * 140, x = Math.cos(a) * d, z = Math.sin(a) * d; return [x, S.oasisH(x, z), z, 7 + r() * 5, 6 + r() * 4, 3 + r() * 2, r() * 3]; }), {}));
  const P = walkers(scene, 12, 9), R = scatter(12, 4, (r) => { const a = 0.3 + r() * 1.4, d = 75 + r() * 20; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (S.oasisH(x, z) < 0.3) return null; return { x, z, yaw: r() * 6.28 }; });
  return { scene, camera, look: look('sday'),
    update(t) { pm.sway(t); R.forEach((r, i) => P.set(i, V3(r.x, S.oasisH(r.x, r.z), r.z), r.yaw, 0, 0)); for (let i = R.length; i < 12; i++) P.set(i, V3(0, -50, 0), 0, 0, 0); P.commit();
      move(camera, ctx, t, 16, V3(150, S.oasisH(150, 200) + 14, 200), V3(105, S.oasisH(105, 140) + 8, 140), V3(0, 5, 0), V3(-10, 5, -10), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function ZO2(ctx) {   // a fennec fox on a dune crest at dusk
  const c = crest(-600, -2000), W = erg(ctx, 'sdusk', { center: c, extent: 30, fine: { size: 300, seg: 480, cx: c.x, cz: c.z } }); const { scene, camera } = W;
  const f2 = S.makeTerrain((x, z) => S.ergH(x, z) + 0.3, S.sandCol, { size: 30, seg: 320, cx: c.x, cz: c.z, bump: S.rip(30), bumpScale: 0.4, key: 'shterrg' }); scene.add(f2);
  const fox = S.makeBeast('fennec', { seed: 2, scale: 1.3 }); scene.add(fox);
  const at = (d) => { const p = crest(c.x, c.z + d); p.x += 0.45; p.y = S.ergH(p.x, p.z) + 0.3; return p; };
  return { scene, camera, look: look('sdusk', { uExposure: 1.15 }),
    update(t) { const g = 1 - smoothstep(8, 9.5, t), d = -3.2 + Math.min(t, 9) * 0.36 + Math.max(0, t - 9) * 0.02; const p = at(d), q = at(d + 0.3);
      fox.position.copy(p); fox.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x); fox.walk(t * 9, g); fox.userData.head.rotation.y = (1 - g) * 0.7 * Math.sin(t * 0.9);
      const tg = at(0).add(V3(0, 0.3, 0)); move(camera, ctx, t, 16, tg.clone().add(V3(6.4, -2.9, -0.8)), tg.clone().add(V3(5.4, -2.4, 0.6)), tg, tg.clone().add(V3(0, 0, 0.2)), { focal: 60, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function ZO3(ctx) {   // a Tuareg camp under the stars
  const c = crest(900, -900), o = V3(c.x - 190, 0, c.z); o.y = S.ergH(o.x, o.z);
  const W = erg(ctx, 'snight', { center: o, extent: 120, fine: { size: 800, seg: 460, cx: o.x, cz: o.z, bump: S.rip(800) } }); const { scene, camera } = W;
  S.stars(scene, {});
  const at = (dx, dz, dy = 0) => { const p = V3(o.x + dx, 0, o.z + dz); p.y = S.ergH(p.x, p.z) + 0.25 + dy; return p; };
  const fire = S.campfire(scene, at(0, 0));
  const tn = S.tent({}); tn.position.copy(at(-7, -5)); tn.rotation.y = 0.5; scene.add(tn);
  const P = walkers(scene, 5, 14), sp = [[2, 0.6, -1.9], [-1.6, 1.5, 2.4], [0.4, -2.2, 0.2], [-2.2, -0.6, 1.2], [1.8, 2.0, -2.6]];
  for (let i = 0; i < 6; i++) { const g = S.makeBeast('camel', { seed: i + 30 }); g.position.copy(at(9 + (i % 3) * 3.5, -3 + Math.floor(i / 3) * 5, -0.2)); g.rotation.y = 2 + i * 0.7; scene.add(g); }
  return { scene, camera, look: look('snight'),
    update(t) { fire(t, 1); sp.forEach((s, i) => P.set(i, at(s[0], s[1], -0.05), s[2], 0, 0)); P.commit();
      const k = easeInOutSine(t / 16); move(camera, ctx, t, 16, at(16, 22, 2.2), at(11, 17, 1.8), at(0, 0, 1.2 + 0 * k), at(-2, -3, 7), { focal: 24, shake: 0.06 }); return ret(ctx, camera); } };
}
// ---------- the growing desert ----------
export async function ZP1(ctx) {   // the Great Green Wall: a band of young trees across the Sahel
  const band = (x, z) => smoothstep(520, 380, Math.abs(z + 0.08 * x + 200 * (fbm(x / 1500, 3, 2) - 0.5)));
  const cf = (x, z, h, ny) => { const s = S.sahelCol(x, z, h, ny), b = band(x, z) * (0.5 + 0.5 * smoothstep(0.35, 0.6, fbm(x / 200, z / 200, 3))); return s.map((q, j) => lerp(q, [0.22, 0.27, 0.09][j], 0.55 * b)); };
  const W = world(ctx, 'sday', S.sahelH, cf, { center: V3(0, 5, 0), extent: 1200, size: 30000, seg: 560, fine: { size: 800, seg: 420, cx: 0, cz: 60 } }); ring(W, S.sahelH, cf, 15000, {}); const { scene, camera } = W;
  const list = scatter(20000, 3, (r) => { const x = -9000 + r() * 18000, z = -700 + r() * 1400 - 0.08 * x; if (r() > band(x, z)) return null; const xx = Math.round(x / 9) * 9 + r() * 1.5, zz = Math.round(z / 9) * 9 + r() * 1.5; return [xx, S.sahelH(xx, zz), zz, 0.35 + r() * 0.5]; });
  scene.add(S.acacias(list, { seed: 3, tint: [0.13, 0.22, 0.06] }));
  const P = walkers(scene, 26, 5), R = scatter(26, 9, (r) => ({ x: -40 + r() * 80, z: 30 + r() * 70, yaw: r() * 6.28, lean: r() < 0.5 ? 0.6 : 0 }));
  return { scene, camera, look: look('sday'),
    update(t) { R.forEach((r, i) => P.set(i, V3(r.x, S.sahelH(r.x, r.z), r.z), r.yaw, 0, 0, { lean: r.lean * (0.6 + 0.4 * Math.sin(t * 1.2 + i)) })); P.commit();
      move(camera, ctx, t, 16, V3(60, 7, 150), V3(170, 150, 420), V3(0, 2, 40), V3(-900, 0, 0), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}

// ---------- more views ----------
export async function ZA4(ctx) {   // high over the dune sea at noon
  const W = erg(ctx, 'sday', { center: V3(0, 0, -500), extent: 5000 }); const { scene, camera } = W;
  return { scene, camera, look: look('sday'),
    update(t) { move(camera, ctx, t, 16, V3(-2600, 1700, 2300), V3(-1700, 1700, 1500), V3(0, 0, -500), V3(900, 0, -1300), { focal: 35, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function ZB2(ctx) {   // mesas and mountains at first light
  const W = world(ctx, 'sdawn', S.rockH, S.rockCol, { center: V3(-2000, 0, 2500), extent: 5000, size: 26000, seg: 640, cx: -2000, cz: 2500 }); ring(W, S.rockH, S.rockCol, 13000, { cx: -2000, cz: 2500 }); const { scene, camera } = W;
  return { scene, camera, look: look('sdawn'),
    update(t) { move(camera, ctx, t, 16, V3(-7000, 620, 6800), V3(-5800, 520, 5800), V3(-1500, 120, 2000), V3(-1000, 120, 1500), { focal: 30, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function ZC4(ctx) {   // hands and swimmers, close
  const W = shelterWorld(ctx, 'sday', 'swimmers'); const { scene, camera } = W;
  return { scene, camera, look: look('sday', { uExposure: 0.8, uVignette: 0.65 }),
    update(t) { move(camera, ctx, t, 16, V3(-6.2, 1.7, 4.6), V3(-2.2, 1.9, 4.0), V3(-5.6, 2.3, 0), V3(-1.4, 2.3, 0), { focal: 35, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function ZF3(ctx) {   // Gobero when it was a lake shore: fishers at midday
  const sx = (z) => 220 * Math.sin(z / 900) + 120 * Math.sin(z / 330 + 2);
  const W = megaWorld(ctx, 'sgreen', { fine: { size: 500, seg: 420, cx: sx(0) - 60, cz: 0 }, near: [sx(0) - 60, sx(0) + 1140, -600, 600] }); const { scene, camera } = W;
  scene.add(S.huts(scatter(14, 6, (r) => { const z = -90 + r() * 180, x = sx(z) - 30 - r() * 70; return [x, S.megaH(x, z), z]; })));
  scene.add(S.tufts(S.megaH, [sx(0) - 160, sx(0) + 5, -140, 140], 70000, { minY: 0.5 }));
  const boats = []; for (let i = 0; i < 6; i++) { const z = -60 + i * 22, b = S.makeCanoe(i + 3); b.position.set(sx(z) + 14 + (i % 3) * 12, 0, z); b.rotation.y = 0.4 + i * 1.1; scene.add(b); boats.push(b); }
  const P = walkers(scene, 16, 5), R = scatter(16, 8, (r) => { const z = -70 + r() * 140; return { z, d: -4 - r() * 40, yaw: r() * 6.28, walk: r() < 0.5, v: 0.6 + r() * 0.6 }; });
  return { scene, camera, look: look('sgreen'),
    update(t) { boats.forEach((b, i) => { b.position.y = 0.05 * Math.sin(t * 1.4 + i); b.rotation.z = 0.03 * Math.sin(t + i); b.position.x += 0.004 * (i % 2 ? 1 : -1); });
      R.forEach((r, i) => { const z = r.z + (r.walk ? r.v * t * (i % 2 ? 1 : -1) : 0), x = sx(z) + r.d; P.set(i, V3(x, S.megaH(x, z), z), r.walk ? (i % 2 ? 0 : Math.PI) : r.yaw, r.walk ? 1 : 0, t * 2.6 * r.v + i); }); P.commit();
      move(camera, ctx, t, 16, V3(sx(70) + 62, 3.6, 70), V3(sx(40) + 46, 3.0, 40), V3(sx(0) - 30, 2.5, -5), V3(sx(0) - 34, 2.5, -15), { focal: 30, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function ZQ1(ctx) {   // the turning sky over the dunes
  const c = crest(1500, 1200), W = erg(ctx, 'snight', { center: c, extent: 600 }); const { scene, camera } = W;
  const st = S.stars(scene, { n: 9000, seed: 8 }), axis = V3(0, 0.45, -0.89).normalize();
  return { scene, camera, look: look('snight', { uExposure: 1.7 }),
    update(t) { st.quaternion.setFromAxisAngle(axis, -0.15 + t * 0.016);
      move(camera, ctx, t, 16, c.clone().add(V3(-40, 4, 30)), c.clone().add(V3(-34, 5, 22)), c.clone().add(V3(300, 50, -500)), c.clone().add(V3(320, 90, -500)), { focal: 22, shake: 0.03 }); return ret(ctx, camera); } };
}
export async function ZQ2(ctx) {   // first light across the ripples
  const c = crest(-2400, -600), W = erg(ctx, 'sdawn', { center: c, extent: 500, sun: [96, 5], fine: { size: 1200, seg: 480, cx: c.x, cz: c.z, bump: S.rip(1200), bumpScale: 0.5 } }); const { scene, camera } = W;
  const G = (dx, dy, dz) => { const p = c.clone().add(V3(dx, 0, dz)); p.y = S.ergH(p.x, p.z) + dy; return p; };
  return { scene, camera, look: look('sdawn', { uExposure: 1.15 }),
    update(t) { move(camera, ctx, t, 16, G(-14, 1.4, 30), G(-5, 3.2, 10), c.clone().add(V3(500, -30, -40)), c.clone().add(V3(500, -45, -60)), { focal: 26, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function ZR1(ctx) {   // the monsoon reaches the savanna
  const c = V3(-1800, S.greenH(-1800, -2200), -2200);
  const W = greenWorld(ctx, { center: c, extent: 300, fine: { size: 700, seg: 440, cx: c.x, cz: c.z }, trees: 3500, skyO: { uCloudCover: 0.97, uCloudBright: [0.5, 0.52, 0.56], uCloudShade: [0.16, 0.18, 0.22], uZenith: [0.2, 0.24, 0.3], uHorizon: [0.45, 0.5, 0.56], uSunDisk: 0 } }); const { scene, camera } = W;
  S.ATM.uFogColor.value.setRGB(0.42, 0.47, 0.52); S.ATM.uFogDensity.value = 0.0006; S.ATM.uFogHeight.value = 400;
  scene.add(S.tufts(S.greenH, [c.x - 80, c.x + 80, c.z - 40, c.z + 75], 110000, {}));
  scene.add(S.acacias(scatter(30, 14, (r) => { const x = c.x - 160 + r() * 320, z = c.z - 170 + r() * 300; if (Math.abs(z - c.z) < 14) return null; return [x, S.greenH(x, z), z, 0.9 + r() * 0.7]; }), { seed: 7 }));
  const gaz = []; for (let i = 0; i < 9; i++) { const g = S.makeBeast('gazelle', { seed: i + 3 }); scene.add(g); gaz.push(g); }
  const N = 9000, rnd = mulberry32(4), base = new Float32Array(N * 3), pos = new Float32Array(N * 6);
  for (let i = 0; i < N; i++) { base[i * 3] = (rnd() - 0.5) * 90; base[i * 3 + 1] = rnd() * 40; base[i * 3 + 2] = (rnd() - 0.5) * 90; }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: new THREE.Color(0.75, 0.8, 0.86), transparent: true, opacity: 0.32, fog: false, depthWrite: false })); rain.frustumCulled = false; scene.add(rain);
  return { scene, camera, look: look('sgreen', { uExposure: 0.9, uLookSat: 0.9 }),
    update(t) { gaz.forEach((g, i) => { const x = c.x - 30 + i * 5 + t * 2.2, z = c.z - 8 + (i % 3) * 4; g.position.set(x, S.greenH(x, z), z); g.walk(t * 6 + i, 1); });
      move(camera, ctx, t, 16, c.clone().add(V3(-34, 2.6, 58)), c.clone().add(V3(-14, 3.0, 52)), c.clone().add(V3(6, 3.5, 0)), c.clone().add(V3(20, 3.5, 0)), { focal: 32, shake: 0.1 });
      const cp = camera.position; for (let i = 0; i < N; i++) { const x = cp.x + base[i * 3] , y = cp.y - 6 + ((base[i * 3 + 1] - t * 26) % 40 + 40) % 40, z = cp.z + base[i * 3 + 2] - 20; pos.set([x, y, z, x - 0.25, y - 1.3, z], i * 6); } rg.attributes.position.needsUpdate = true;
      return ret(ctx, camera); } };
}
export async function ZK2(ctx) {   // fields watered from the fossil aquifer
  const cen = (x, z) => { const gx = Math.round(x / 900), gz = Math.round(z / 900); return [gx * 900, gz * 900, gx, gz]; };
  const on = (gx, gz) => Math.abs(gx) <= 3 && Math.abs(gz) <= 2 && ((gx * 7 + gz * 13) % 5 !== 0);
  const cf = (x, z, h, ny) => { const s = S.sandCol(x, z, h, ny), [cx, cz, gx, gz] = cen(x, z), d = Math.hypot(x - cx, z - cz); if (!on(gx, gz) || d > 400) return s;
    const a = Math.atan2(z - cz, x - cx), g = [0.1, 0.26, 0.06].map(q => q * (0.8 + 0.25 * Math.sin(a * 2 + gx) + 0.15 * Math.sin(d / 14))); const k = smoothstep(400, 380, d); return s.map((q, j) => lerp(q, g[j], k)); };
  const hf = (x, z) => S.sahelH(x, z) * 0.5;
  const W = world(ctx, 'sday', hf, cf, { center: V3(0, 0, 0), extent: 3000, size: 9000, seg: 660 }); ring(W, (x, z) => S.sahelH(x, z) * 0.5 + 6 * fbm(x / 3000, z / 3000, 2), S.sandCol, 4500, {}); const { scene, camera } = W;
  const arms = []; const am = lit([0.8, 0.8, 0.82], 0.5, 0.3, 'sharm');
  for (let gx = -3; gx <= 3; gx++) for (let gz = -2; gz <= 2; gz++) if (on(gx, gz)) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(390, 3, 4), am); b.position.set(195, 6, 0); g.add(b); g.position.set(gx * 900, hf(gx * 900, gz * 900), gz * 900); g.rotation.y = gx * 1.3 + gz; scene.add(g); arms.push(g); }
  return { scene, camera, look: look('sday'),
    update(t) { arms.forEach((g, i) => { g.rotation.y += 0.0004; });
      move(camera, ctx, t, 16, V3(-2600, 1500, 3000), V3(-1700, 1250, 2300), V3(0, 0, -200), V3(500, 0, -500), { focal: 30, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function ZL3(ctx) {   // along the spine of the whale
  const W = whaleWorld(ctx, 'sdusk'), { scene, camera } = W, y = W.hf(0, 0);
  return { scene, camera, look: look('sdusk', { uExposure: 1.2 }),
    update(t) { const R = (x, h, z) => V3(x, y + h, z).applyAxisAngle(V3(0, 1, 0), 0.35); move(camera, ctx, t, 16, R(11.5, 1.0, 2.2), R(7.5, 1.5, 3.4), R(2, 0.4, 0), R(-3, 0.3, 0), { focal: 26, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function ZP2(ctx) {   // a village swallowed by the sand
  const dune = (x, z) => 13 * smoothstep(-25, 70, x + 40 * (fbm(x / 80, z / 80, 3) - 0.5) + 0.2 * z) + 5 * smoothstep(60, 300, x);
  const hf = (x, z) => S.sahelH(x, z) + dune(x, z);
  const W = world(ctx, 'shaze', hf, (x, z, h, ny) => dune(x, z) > 0.4 ? S.sandCol(x, z, h, ny) : S.sahelCol(x, z, h, ny), { center: V3(0, 5, 0), extent: 160, size: 20000, seg: 420 }); const { scene, camera } = W;
  W.fine = S.makeTerrain((x, z) => hf(x, z) + 0.04, (x, z, h, ny) => { const k = smoothstep(0.1, 1.2, dune(x, z)), a = S.sandCol(x, z, h, ny), b = S.sahelCol(x, z, h, ny); return a.map((q, j) => lerp(b[j], q, k)); }, { size: 500, seg: 460, cx: 0, cz: 0, bump: S.rip(500), bumpScale: 0.3, key: 'shterrf' }); scene.add(W.fine);
  S.ATM.uFogDensity.value = 0.0012; S.ATM.uFogHeight.value = 80;
  const hs = scatter(60, 6, (r) => { const x = -70 + r() * 150, z = -90 + r() * 170; return [Math.round(x / 15) * 15 + r() * 3, S.sahelH(x, z), Math.round(z / 15) * 15 + r() * 3, 8 + r() * 5, 7 + r() * 5, 3.2 + r() * 2.5, r() * 0.3]; });
  scene.add(S.mudHouses(hs, {}));
  scene.add(S.acacias(scatter(26, 3, (r) => { const x = -160 + r() * 260, z = -150 + r() * 300; return [x, hf(x, z), z, 0.8 + r() * 0.6]; }), { dead: 0.9, tint: [0.22, 0.2, 0.08] }));
  return { scene, camera, look: look('shaze', { uLookSat: 0.9, uExposure: 1.2 }),
    update(t) { move(camera, ctx, t, 16, V3(-92, hf(-92, 70) + 4.5, 70), V3(-74, hf(-74, 48) + 3.4, 48), V3(10, 6, -5), V3(20, 6, -15), { focal: 28, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function ZG3(ctx) { return morphShot(ctx, -1, [V3(-600, 330, 2700), V3(-200, 280, 2200), V3(2000, 0, -700), V3(2300, 0, -1000)]); }   // green again, from low over the plain
