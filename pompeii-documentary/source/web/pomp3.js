// POMPEII – shots, part 2: the eruption (chapters 5–10).
import * as THREE from 'three';
import { smoothstep, lerp, easeInOutSine, clamp, mulberry32 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { V3, VTOP, VES, FORUM, TOWN, MAIN_Z, terrainH, lit, glow, eruptionFX, columnPlumes, makeFill } from './lib/pompeii.js';
import { streetSet, makeGalley, makeWalkers, boathouseSet, castFigure } from './lib/pmprops.js';
import { Streaks } from './lib/fx.js';
import { world, look, move, ret } from './pomp2.js';

// ---------- helpers ----------
// falling pumice / ash around the camera (additive streaks, so keep the colour low in dark scenes)
export function ashFall(ctx, scene, n, { size = [60, 30, 60], speed = 6, color = [0.05, 0.048, 0.044], thick = 0.03, seed = 3, wind = [0.6, 0.2] } = {}) {
  const S = new Streaks(ctx, n, { layer: 2, minPx: 1.0 }); scene.add(S.mesh);
  const rnd = mulberry32(seed); const P = Array.from({ length: n }, () => ({ x: rnd(), y: rnd(), z: rnd(), v: 0.7 + rnd() * 0.6, s: 0.5 + rnd(), b: 0.5 + rnd() * 0.5 }));
  const a = V3(0, 0, 0), b = V3(0, 0, 0);
  return (t, camera, o = {}) => {
    const c = o.center || camera.position, k = o.amount ?? 1, col = o.color || color;
    P.forEach((p, i) => {
      if (i > n * k) { S.hide(i); return; }
      const fall = speed * p.v; const yy = ((p.y * size[1] - fall * t) % size[1] + size[1]) % size[1] - size[1] * 0.5;
      const xx = ((p.x * size[0] + wind[0] * t) % size[0] + size[0]) % size[0] - size[0] / 2, zz = ((p.z * size[2] + wind[1] * t) % size[2] + size[2]) % size[2] - size[2] / 2;
      a.set(c.x + xx, c.y + yy, c.z + zz); b.set(a.x + wind[0] * 0.03, a.y - fall * 0.03, a.z + wind[1] * 0.03);
      S.set(i, a, b, thick * p.s, col[0] * p.b, col[1] * p.b, col[2] * p.b, 1);
    });
    S.commit(camera);
  };
}
// jagged lightning in the column: a list of segments as streaks
function lightning(ctx, scene, n = 60) {
  const S = new Streaks(ctx, n, { layer: 2, minPx: 1.6 }); scene.add(S.mesh);
  return (t, camera, on, seed) => {
    const rnd = mulberry32(seed); let p = V3(VTOP.x + (rnd() - 0.5) * 3000, 6000 + rnd() * 5000, VTOP.z + (rnd() - 0.5) * 3000);
    const dir = V3((rnd() - 0.5) * 0.8, -1, (rnd() - 0.5) * 0.8).normalize();
    for (let i = 0; i < n; i++) {
      if (!on || i > n * 0.8) { S.hide(i); continue; }
      const q = p.clone().addScaledVector(dir, 180 + rnd() * 140).add(V3((rnd() - 0.5) * 220, 0, (rnd() - 0.5) * 220));
      S.set(i, p, q, 14, 3 * on, 3.2 * on, 4 * on, 1); p = q;
    }
    S.commit(camera);
  };
}
const flashAt = (t, list) => list.reduce((m, [t0, d]) => Math.max(m, t > t0 && t < t0 + d ? (1 - (t - t0) / d) * (0.6 + 0.4 * Math.sin((t - t0) * 60)) : 0), 0);
// a local set at the origin without the big terrain (close-ups with their own ground)
function bareWorld(ctx, mode, o = {}) { const W = world(ctx, mode, Object.assign({ town: false, trees: false, vines: false, extent: 60 }, o)); W.terrain.visible = false; W.scene.children.filter(c => c.isMesh && c.geometry?.parameters?.width === 60000).forEach(c => (c.visible = false)); return W; }
function waveSea(w = 400, d = 300, seg = [160, 120]) {
  const geo = new THREE.PlaneGeometry(w, d, seg[0], seg[1]); geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, lit([0.02, 0.025, 0.03], 0.15, 0, 'pmwaves')); m.receiveShadow = true;
  const P = geo.attributes.position, base = Float32Array.from(P.array);
  m.userData.update = (t, amp = 1) => {
    for (let i = 0; i < P.count; i++) { const x = base[i * 3] + m.position.x, z = base[i * 3 + 2] + m.position.z;
      const y = amp * (0.9 * Math.sin(x * 0.09 + t * 1.3) + 0.5 * Math.sin(x * 0.17 + z * 0.06 + t * 2.1) + 0.25 * Math.sin(z * 0.3 - t * 2.7) + 0.6 * Math.max(0, Math.sin(x * 0.045 + t * 0.9)) ** 3);
      P.setY(i, y); }
    P.needsUpdate = true; geo.computeVertexNormals();
  };
  return m;
}

// ---------------- chapter 5: the eruption ----------------
export async function PD1(ctx) {
  const W = world(ctx, 'haze', { town: false, extent: 1500, center: VTOP }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir });
  return {
    scene, camera, look: look('haze'), volScale: 0.5,
    update(t) {
      const amt = 0.02 + 0.4 * smoothstep(1.5, 15, t);
      v.setPlumes(columnPlumes(amt, t, { fire: 0.12 * (1 - smoothstep(4, 10, t)) }).map(p => Object.assign(p, { rise: p.rise * 2.2 }))); v.update(t, Math.round(t * 24), camera);
      const jolt = 1.5 * smoothstep(1.4, 1.6, t) * (1 - smoothstep(1.6, 4, t));
      move(camera, ctx, t, 16, V3(VTOP.x + 6500, 420, VTOP.z + 8000), V3(VTOP.x + 6200, 440, VTOP.z + 7600), V3(VTOP.x, 1900, VTOP.z), V3(VTOP.x, 3400, VTOP.z), { focal: 24, jolt });
      return ret(ctx, camera);
    },
  };
}
export async function PD2(ctx) {
  const W = world(ctx, 'haze', { extent: 300, center: V3(FORUM.x, 0, FORUM.z) }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir });
  const n = 70, P = makeWalkers(n, { seed: 211 }); scene.add(P.group);
  const rnd = mulberry32(5); const pos = Array.from({ length: n }, () => V3(FORUM.x + (rnd() - 0.5) * 30, 0.3, FORUM.z + 10 + rnd() * 60));
  const toV = Math.atan2(VES.x - FORUM.x, VES.z - FORUM.z);
  return {
    scene, camera, look: look('haze'), volScale: 0.5,
    update(t) {
      v.setPlumes(columnPlumes(0.5 + 0.15 * t / 16, t)); v.update(t, Math.round(t * 24), camera);
      pos.forEach((p, i) => { const turn = smoothstep(1 + (i % 7) * 0.5, 3 + (i % 7) * 0.5, t); P.set(i, p, lerp(i * 1.7, toV, turn), 0, 0, { armsUp: (i % 5 === 0 ? 0.35 : 0) * turn }); }); P.commit();
      move(camera, ctx, t, 16, V3(FORUM.x + 5, 1.7, FORUM.z + 62), V3(FORUM.x + 4, 1.8, FORUM.z + 54), V3(VES.x, 2600, VES.z), V3(VES.x, 3600, VES.z), { focal: 20 });
      return ret(ctx, camera);
    },
  };
}
// from Misenum across the bay: the "pine tree"
export async function PD3(ctx) {
  const W = world(ctx, 'haze', { town: false, trees: false, vines: false, extent: 400, center: V3(-23000, 0, -6000), far: 90000, sun: [215, 32] }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir });
  const ships = [[-23300, -6080, 0.3, 1], [-23450, -5950, 0.5, 2], [-23150, -5900, 0.1, 3]].map(([x, z, ry, s]) => { const g = makeGalley({ seed: s, sail: s !== 2 }); g.position.set(x, -1.2, z); g.rotation.y = ry; scene.add(g); return g; });
  return {
    scene, camera, look: look('haze'), volScale: 0.5,
    update(t) {
      v.setPlumes(columnPlumes(0.92 + 0.04 * t / 16, t)); v.update(t, Math.round(t * 24), camera);
      ships.forEach((g, i) => { g.position.y = -1.2 + Math.sin(t * 0.8 + i) * 0.12; g.rotation.z = Math.sin(t * 0.6 + i * 2) * 0.012; });
      move(camera, ctx, t, 16, V3(-23600, 9, -5600), V3(-23560, 10, -5640), V3(-3300, 8000, -8600), V3(-3300, 9000, -8600), { focal: 14 });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 6: stones from the sky ----------------
export async function PD4(ctx) {
  const W = world(ctx, 'ash', { extent: 1400, sunI: 0.8 }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir, amb: [0.05, 0.045, 0.04], ambBot: [0.03, 0.025, 0.02], sunCol: [0.6, 0.4, 0.25] });
  return {
    scene, camera, look: look('ash'), volScale: 0.5,
    update(t) {
      v.setPlumes(columnPlumes(1, t)); v.setGround({ center: [0, 0, 0], radius: 9000, height: 500, density: 0.12, noiseScale: 1 / 700, drift: [6, -14, 3] }); v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 16, V3(1300, 260, 900), V3(900, 200, 600), V3(-300, 0, -200), V3(-900, 300, -2000), { focal: 26 });
      return ret(ctx, camera);
    },
  };
}
function lampDoors(scene, st, n = 4, { col = [1, 0.55, 0.25], I = 3 } = {}) {
  const L = [], us = st.userData.units.filter(u => u.kind !== 'wall');
  for (let i = 0; i < n && i < us.length; i++) { const u = us[Math.floor(i * us.length / n)]; const l = new THREE.PointLight(new THREE.Color(...col), I, 9, 2); l.position.set(u.sx * 5.6, 1.9, u.zc); scene.add(l); L.push(l);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), glow([6, 3, 1])); fl.position.set(u.sx * 5.1, 1.7, u.zc + 0.4); scene.add(fl); }
  return L;
}
export async function PD5(ctx) {
  const W = world(ctx, 'ash', { town: false, trees: false, extent: 70 }); const { scene, camera } = W;
  const st = streetSet({ seed: 4 }); scene.add(st);
  const fill = makeFill({ rx: 120, rz: 120, color: [0.36, 0.34, 0.3] }); scene.add(fill);
  const n = 24, P = makeWalkers(n, { seed: 301 }); scene.add(P.group);
  const rnd = mulberry32(9); const R = Array.from({ length: n }, () => ({ x: (rnd() - 0.5) * 5, z: -10 + rnd() * 60, v: 2.4 + rnd() * 1.4, d: rnd() < 0.8 ? -1 : 1 }));
  const lamps = lampDoors(scene, st, 5);
  const fall = ashFall(ctx, scene, 4000, { size: [24, 14, 40], speed: 8, color: [0.06, 0.055, 0.05], thick: 0.035 });
  return {
    scene, camera, look: look('ash', { uExposure: 1.7 }),
    update(t) {
      const d = 0.25 + 0.35 * t / 16; fill.setDepth(d);
      R.forEach((r, i) => { const z = r.z + r.d * r.v * t; P.set(i, V3(r.x, d, ((z + 80) % 160 + 160) % 160 - 80), r.d > 0 ? 0 : Math.PI, 1, t * r.v * 2.6 + i, { armsUp: 0.9, lean: 0.25 }); }); P.commit();
      lamps.forEach((l, i) => (l.intensity = 3 * (0.85 + 0.15 * Math.sin(t * 9 + i * 3))));
      move(camera, ctx, t, 16, V3(0.6, 1.4 + d, -30), V3(0.3, 1.5 + d, -22), V3(0, 2.2, 10), V3(0, 2.4, 20), { focal: 24 });
      fall(t, camera);
      return ret(ctx, camera);
    },
  };
}
// a roof gives way under the weight of the pumice
export async function PD6(ctx) {
  const W = world(ctx, 'ash', { town: false, extent: 40 }); const { scene, camera } = W;
  const st = streetSet({ seed: 7, len: 90 }); scene.add(st);
  const fill = makeFill({ rx: 100, rz: 100, color: [0.36, 0.34, 0.3] }); fill.setDepth(0.9); scene.add(fill);
  // the house in front: its own walls, a pitched roof under a grey load
  const hx = -9.9, hz = -4, hw = 9;
  const house = new THREE.Group(); scene.add(house);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(10, 6, hw), lit([0.55, 0.4, 0.3], 0.95, 0, 'pmhw')); wall.position.set(hx, 3, hz); wall.castShadow = wall.receiveShadow = true; scene.add(wall);
  const roof = new THREE.Group(); roof.position.set(hx, 6, hz); scene.add(roof);
  for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.25, hw + 0.2), lit([0.45, 0.2, 0.12], 0.7, 0, 'pmtile2')); r.position.set(s * 2.5, 0.9, 0); r.rotation.z = -s * 0.36; r.castShadow = true; roof.add(r);
    const ld = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.6, hw + 0.2), lit([0.36, 0.34, 0.3], 1, 0, 'pmload')); ld.position.set(s * 2.45, 1.3, 0); ld.rotation.z = -s * 0.36; ld.castShadow = true; roof.add(ld); }
  const lamps = lampDoors(scene, st, 3);
  const fall = ashFall(ctx, scene, 4000, { size: [24, 16, 30], speed: 8, color: [0.06, 0.055, 0.05], thick: 0.035 });
  return {
    scene, camera, look: look('ash', { uExposure: 1.7 }),
    update(t) {
      const c = smoothstep(6.5, 7.4, t);
      roof.position.y = 6 - c * 4.4 - Math.sin(t * 40) * 0.03 * smoothstep(5, 6.5, t) * (1 - c);
      roof.children.forEach((r, i) => { const s = i < 2 ? -1 : 1; r.rotation.z = -s * lerp(0.36, -0.25, c) + (i % 2 ? 0 : 0); });
      roof.rotation.x = c * 0.12;
      move(camera, ctx, t, 12, V3(1.5, 2.2, 8), V3(1.2, 2.0, 6.5), V3(hx + 2, 5.2, hz), V3(hx + 2, 3.8, hz), { focal: 24, jolt: 2.2 * smoothstep(6.9, 7.1, t) * (1 - smoothstep(7.1, 8.5, t)) });
      fall(t, camera);
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 7: Pliny the Elder ----------------
export async function PD7(ctx) {
  const W = world(ctx, 'ash', { town: false, trees: false, vines: false, extent: 300, center: V3(-7000, 0, -3000), sunI: 0.9 }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir, amb: [0.06, 0.05, 0.045], ambBot: [0.03, 0.025, 0.02], sunCol: [0.7, 0.45, 0.25] });
  const ships = [[-7000, -3000, 1], [-6940, -3060, 2], [-7080, -2930, 3]].map(([x, z, s]) => { const g = makeGalley({ seed: s }); g.position.set(x, -1.2, z); g.rotation.y = -0.5; scene.add(g); return g; });
  const fall = ashFall(ctx, scene, 5000, { size: [80, 40, 80], speed: 9, color: [0.07, 0.065, 0.06], thick: 0.05 });
  return {
    scene, camera, look: look('ash', { uExposure: 1.6 }), volScale: 0.5,
    update(t) {
      v.setPlumes(columnPlumes(1, t)); v.update(t, Math.round(t * 24), camera);
      ships.forEach((g, i) => { const d = V3(Math.cos(g.rotation.y), 0, -Math.sin(g.rotation.y)); g.userData.p0 = g.userData.p0 || g.position.clone(); g.position.copy(g.userData.p0).addScaledVector(d, 3 * t); g.position.y = -1.2 + Math.sin(t * 1.1 + i) * 0.3; g.rotation.z = Math.sin(t * 0.9 + i) * 0.03; g.userData.row(t + i * 0.2, 0.6); });
      const s0 = ships[0].position;
      move(camera, ctx, t, 16, V3(-7060, 6, -2950), V3(-7030, 7, -2975), V3(-6900, 4, -3070), V3(-6850, 8, -3110), { focal: 26 });
      fall(t, camera);
      return ret(ctx, camera);
    },
  };
}
// the beach at Stabiae: high waves, a man lying on a sail-cloth
export async function PD8(ctx) {
  const W = bareWorld(ctx, 'ash', { extent: 50, sunI: 0.2 }); const { scene, camera } = W;
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(400, 200).rotateX(-Math.PI / 2), lit([0.17, 0.155, 0.13], 1, 0, 'pmsand2')); sand.position.set(0, 0, -60); sand.rotation.x = 0; sand.receiveShadow = true; scene.add(sand);
  const sea = waveSea(400, 260); sea.position.set(0, -0.6, 150); scene.add(sea);
  const sand2 = new THREE.Mesh(new THREE.PlaneGeometry(400, 60).rotateX(-Math.PI / 2 + 0.03), sand.material); sand2.position.set(0, -0.5, 30); scene.add(sand2);
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6).rotateX(-Math.PI / 2), lit([0.55, 0.5, 0.42], 1, 0, 'pmcloth')); cloth.position.set(0, 0.03, 0); scene.add(cloth);
  const man = castFigure(3, { seed: 7 }); man.material = lit([0.6, 0.55, 0.48], 0.95, 0, 'pmtoga'); man.position.set(-0.6, 0.02, 0); man.rotation.y = 0.3; scene.add(man);
  const P = makeWalkers(4, { seed: 401 }); scene.add(P.group);
  const torch = new THREE.PointLight(new THREE.Color(1, 0.5, 0.2), 14, 25, 2); torch.position.set(2.2, 2.1, -1.2); torch.castShadow = true; scene.add(torch);
  const tf = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), glow([8, 3.5, 1])); tf.position.copy(torch.position); scene.add(tf);
  const fall = ashFall(ctx, scene, 3000, { size: [30, 16, 30], speed: 7, color: [0.05, 0.045, 0.04], thick: 0.03 });
  return {
    scene, camera, look: look('ash', { uExposure: 1.6 }),
    update(t) {
      sea.userData.update(t, 1.3);
      P.set(0, V3(2.0, 0, -1.4), -2.2, 0, 0, { armsUp: 0.55 }); P.set(1, V3(2.9, 0, -0.4), -1.9, 0, 0, { lean: 0.15 }); P.set(2, V3(-3.2, 0, -2.4), 1.2, 0.4, t * 2); P.set(3, V3(-4, 0, 1.0), 2.4, 0, 0); P.commit();
      const fk = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 5); torch.intensity = 14 * fk;
      move(camera, ctx, t, 14, V3(-3.5, 2.6, -7), V3(-2.6, 2.2, -5.4), V3(0.5, 0.5, 2), V3(0.2, 0.4, 1.5), { focal: 28 });
      fall(t, camera);
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 8: the night ----------------
export async function PE1(ctx) {
  const W = world(ctx, 'night', { town: false, extent: 1500, far: 80000 }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir, sunCol: [0.02, 0.02, 0.025], amb: [0.004, 0.004, 0.005], ambBot: [0.01, 0.005, 0.002] });
  // fires on the slopes
  const rnd = mulberry32(17); const fires = [];
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = 600 + rnd() * 3500; const x = VES.x + Math.cos(a) * r, z = VES.z + Math.sin(a) * r; const f = new THREE.Mesh(new THREE.SphereGeometry(18 + rnd() * 30, 8, 6), glow([3, 1.0, 0.25])); f.position.set(x, terrainH(x, z) + 5, z); scene.add(f); fires.push(f); }
  const bolt = lightning(ctx, scene);
  const FL = [[2.1, 0.35], [2.6, 0.2], [6.8, 0.4], [10.5, 0.3], [11.0, 0.25], [14.2, 0.35]];
  return {
    scene, camera, look: look('night'), volScale: 0.5,
    update(t) {
      const fl = flashAt(t, FL), k = FL.findIndex(([t0, d]) => t > t0 && t < t0 + d);
      v.setPlumes(columnPlumes(1, t, { fire: 0.35 })); v.setLighting({ firePos: [VTOP.x, VTOP.y + 400, VTOP.z], fireCol: [8, 2.8, 0.7], fireR: 2500, fireShadowLen: 3000, moonDir: [0.3, 0.8, 0.2], moonCol: [0.02, 0.02, 0.025], ambTop: [0.004, 0.004, 0.005], ambBot: [0.01, 0.005, 0.002], ext: 0.003, minStep: 60, shScale: 120 });
      v.setLights(fl > 0 ? [{ pos: [VTOP.x + 500, 9000, VTOP.z], range: 9000, color: [3 * fl, 3.2 * fl, 4 * fl], cone: -2 }] : []);
      v.update(t, Math.round(t * 24), camera);
      bolt(t, camera, fl, 100 + k);
      move(camera, ctx, t, 16, V3(-9000, 25, 4000), V3(-8800, 25, 3700), V3(-3300, 6000, -8600), V3(-3300, 6600, -8600), { focal: 20 });
      return ret(ctx, camera, { look: { uExposure: 1.4 * (1 + fl * 0.4) } });
    },
  };
}
export async function PE2(ctx) {
  const W = world(ctx, 'night', { town: false, trees: false, extent: 60 }); const { scene, camera } = W;
  const st = streetSet({ seed: 4 }); scene.add(st);
  const fill = makeFill({ rx: 120, rz: 120, color: [0.36, 0.34, 0.3] }); fill.setDepth(1.4); scene.add(fill);
  const lamps = lampDoors(scene, st, 6, { I: 4 });
  const P = makeWalkers(2, { seed: 501 }); scene.add(P.group);
  const torch = new THREE.PointLight(new THREE.Color(1, 0.5, 0.2), 10, 18, 2); torch.castShadow = true; scene.add(torch);
  const tf = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), glow([8, 3.5, 1])); scene.add(tf);
  const fall = ashFall(ctx, scene, 3500, { size: [20, 14, 30], speed: 8, color: [0.03, 0.025, 0.02], thick: 0.03 });
  return {
    scene, camera, look: look('night', { uExposure: 1.5 }),
    update(t) {
      const z = 14 - t * 1.0; P.set(0, V3(-0.6, 1.4, z), Math.PI, 0.9, t * 2.6, { armsUp: 0.5 }); P.set(1, V3(0.5, 1.4, z + 1.2), Math.PI, 0.9, t * 2.6 + 1.5, { lean: 0.2 }); P.commit();
      torch.position.set(-0.4, 3.4, z - 0.2); tf.position.copy(torch.position); torch.intensity = 10 * (0.85 + 0.15 * Math.sin(t * 12));
      lamps.forEach((l, i) => (l.intensity = 4 * (0.8 + 0.2 * Math.sin(t * 7 + i * 3))));
      move(camera, ctx, t, 14, V3(0.8, 3.2, -6), V3(0.6, 3.0, -2), V3(0, 2.4, 14), V3(0, 2.2, 14), { focal: 26 });
      fall(t, camera, { color: [0.05, 0.035, 0.02] });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 9: Herculaneum ----------------
export async function PE3(ctx) {
  const W = bareWorld(ctx, 'night', { extent: 60 }); const { scene, camera } = W;
  const bh = boathouseSet(); scene.add(bh);
  const sea = waveSea(400, 200, [120, 60]); sea.position.set(0, -0.5, 130); scene.add(sea);
  const arches = bh.userData.arches; const n = arches.length * 6;
  const P = makeWalkers(n, { seed: 601 }); scene.add(P.group);
  const rnd = mulberry32(3); const pos = Array.from({ length: n }, (_, i) => V3(arches[Math.floor(i / 6)] + (rnd() - 0.5) * 3, 0, -1 - rnd() * 6));
  const lights = arches.filter((_, i) => i % 3 === 1).map(x => { const l = new THREE.PointLight(new THREE.Color(1, 0.5, 0.2), 6, 12, 2); l.position.set(x, 2.2, -2); scene.add(l); return l; });
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir, box: [[-120, -2, -80], [120, 80, 80]], amb: [0.01, 0.008, 0.006], ambBot: [0.02, 0.01, 0.004], ext: 0.05 });
  return {
    scene, camera, look: look('night', { uExposure: 1.4 }), volScale: 0.5,
    update(t) {
      sea.userData.update(t, 0.5);
      pos.forEach((p, i) => P.set(i, p, (i * 2.1) % 6.28 * 0.3 + (t > 9 ? -0.3 : 0), 0, 0, { armsUp: t > 10.5 && i % 3 === 0 ? 0.7 : 0 })); P.commit();
      const c = smoothstep(9.5, 14, t);
      v.setPlumes([]); v.setGround({ center: [0, 0, -30 + c * 10], radius: 10 + c * 140, height: 25 * c + 1, density: 1.6 * c, noiseScale: 1 / 12, drift: [0, -3, 18] });
      v.setLighting({ firePos: [0, 20, -60], fireCol: [40 * c, 14 * c, 3 * c], fireR: 60, fireShadowLen: 40, moonDir: [0.3, 0.8, 0.2], moonCol: [0.01, 0.01, 0.012], ambTop: [0.02 * c, 0.01 * c, 0.004], ambBot: [0.08 * c, 0.03 * c, 0.01 * c], ext: 0.05, minStep: 0.8, shScale: 2 });
      v.update(t, Math.round(t * 24), camera);
      lights.forEach((l, i) => (l.intensity = 6 * (0.85 + 0.15 * Math.sin(t * 9 + i * 2)) * (1 + c * 2)));
      move(camera, ctx, t, 16, V3(-14, 2.5, 34), V3(-8, 2.2, 26), V3(4, 3, -2), V3(2, 4.5, -4), { focal: 26 });
      return ret(ctx, camera, { look: { uExposure: 1.4 * (1 - 0.7 * smoothstep(14.2, 16, t)) } });
    },
  };
}
// the glowing cloud races down the slope (wide, night)
export async function PE4(ctx) {
  const W = world(ctx, 'night', { town: false, extent: 1500, far: 80000 }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir, sunCol: [0.02, 0.02, 0.025], amb: [0.004, 0.004, 0.005], ambBot: [0.01, 0.005, 0.002] });
  const dirH = V3(-0.75, 0, 0.66).normalize();
  return {
    scene, camera, look: look('night'), volScale: 0.5,
    update(t) {
      const c = t / 16, front = 400 + c * 5200;
      v.setPlumes(columnPlumes(0.85 * (1 - 0.4 * c), t, { fire: 0.3 }));
      const gc = V3(VTOP.x, 0, VTOP.z).addScaledVector(dirH, front * 0.5);
      v.setGround({ center: [gc.x, 0, gc.z], radius: front * 0.62, height: 320, density: 0.7, noiseScale: 1 / 260, drift: [-80, -10, 70] });
      v.setLighting({ firePos: [gc.x, 300, gc.z], fireCol: [9, 3, 0.7], fireR: 2200, fireShadowLen: 800, moonDir: [0.3, 0.8, 0.2], moonCol: [0.02, 0.02, 0.025], ambTop: [0.004, 0.004, 0.005], ambBot: [0.05, 0.02, 0.005], ext: 0.003, minStep: 40, shScale: 60 });
      v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 16, V3(-11000, 60, -2000), V3(-10700, 60, -2300), V3(-4500, 900, -7200), V3(-5200, 700, -6400), { focal: 26 });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 10: the last morning ----------------
export async function PF1(ctx) {
  const W = world(ctx, 'dawn', { town: false, trees: false, extent: 70 }); const { scene, camera } = W;
  const st = streetSet({ seed: 4 }); scene.add(st);
  const fill = makeFill({ rx: 120, rz: 120, color: [0.4, 0.38, 0.34] }); fill.setDepth(2.6); scene.add(fill);
  const n = 7, P = makeWalkers(n, { seed: 701 }); scene.add(P.group);
  const fall = ashFall(ctx, scene, 2500, { size: [30, 16, 40], speed: 4, color: [0.04, 0.04, 0.038], thick: 0.02 });
  return {
    scene, camera, look: look('dawn'),
    update(t) {
      for (let i = 0; i < n; i++) P.set(i, V3((i % 3 - 1) * 1.1, 2.6, 4 - t * 1.1 - Math.floor(i / 3) * 2.2 - (i % 2) * 0.6), Math.PI, 0.85, t * 2.7 + i, { armsUp: i % 2 ? 0.45 : 0.15, lean: 0.12 });
      P.commit();
      move(camera, ctx, t, 16, V3(0.5, 4.2, 14), V3(0.4, 4.0, 8), V3(0, 3.5, -10), V3(0, 3.6, -20), { focal: 28 });
      fall(t, camera);
      return ret(ctx, camera);
    },
  };
}
export async function PF2(ctx) {
  const W = world(ctx, 'dawn', { extent: 1400 }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir, amb: [0.12, 0.11, 0.1], ambBot: [0.08, 0.07, 0.06], sunCol: [0.4, 0.3, 0.2] });
  return {
    scene, camera, look: look('dawn'), volScale: 0.5,
    update(t) {
      const c = smoothstep(0, 15, t), cx = lerp(-1900, 200, c), cz = lerp(-2400, -100, c);
      v.setPlumes([]);
      v.setGround({ center: [cx * 0.6 - 600, 0, cz * 0.6 - 800], radius: 1400 + c * 1500, height: 160, density: 1.6, noiseScale: 1 / 160, drift: [40, -6, 50] });
      v.setLighting({ firePos: [0, -1e6, 0], fireCol: [0, 0, 0], moonDir: W.sunDir.toArray(), moonCol: [0.4, 0.3, 0.2], ambTop: [0.12, 0.11, 0.1], ambBot: [0.08, 0.07, 0.06], ext: 0.006, minStep: 20, shScale: 20 });
      v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 16, V3(900, 70, 700), V3(820, 80, 620), V3(-300, 30, -300), V3(-400, 60, -500), { focal: 26 });
      return ret(ctx, camera);
    },
  };
}
// the garden: people lying where they fell
export async function PF3(ctx) {
  const W = world(ctx, 'dawn', { town: false, trees: false, extent: 40 }); const { scene, camera } = W;
  const ground = makeFill({ rx: 200, rz: 200, color: [0.38, 0.36, 0.33] }); ground.setDepth(0.05); scene.add(ground);
  const wallM = lit([0.42, 0.37, 0.3], 0.95, 0, 'pmgw');
  for (const [w, d, x, z] of [[30, 0.6, 0, -9], [0.6, 18, -15, 0], [0.6, 18, 15, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 3, d), wallM); m.position.set(x, 1.5, z); m.castShadow = m.receiveShadow = true; scene.add(m); }
  const rnd = mulberry32(4); const tunic = [[0.5, 0.36, 0.22], [0.45, 0.15, 0.1], [0.6, 0.55, 0.45], [0.32, 0.3, 0.3]];
  for (let i = 0; i < 9; i++) { const f = castFigure(i, { seed: i + 1, scale: i === 4 || i === 7 ? 0.7 : 1 }); f.material = lit(tunic[i % 4], 0.95, 0, 'pmfall' + (i % 4)); f.position.set(-8 + i * 2.1 + rnd(), 0.05, -2 + (rnd() - 0.5) * 4); f.rotation.y = rnd() * 6.28; scene.add(f); }
  const fall = ashFall(ctx, scene, 2500, { size: [24, 14, 24], speed: 4, color: [0.04, 0.04, 0.038], thick: 0.02 });
  return {
    scene, camera, look: look('dawn', { uExposure: 1.15 }),
    update(t) {
      move(camera, ctx, t, 14, V3(-2, 3.4, 11), V3(-1, 2.8, 8), V3(0, 0.3, -1), V3(0.5, 0.2, -1.5), { focal: 28 });
      fall(t, camera);
      return ret(ctx, camera, { look: { uExposure: 1.15 * (1 - 0.35 * smoothstep(8, 14, t)) } });
    },
  };
}
