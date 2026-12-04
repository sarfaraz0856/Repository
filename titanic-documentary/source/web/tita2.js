// TITANIC – the night of 14–15 April 1912 on the open sea.
// TA2 aerial pass at speed (the warnings), TA3 from the crow's nest: the iceberg comes out of the dark,
// TA4 the iceberg scrapes along the starboard side, TA5 down by the head: boats lowered, rockets,
// TA6 the bow goes under and the stern rises, the lights go out, TA7 the break-up and the stern goes down.
import * as THREE from 'three';
import { patchMaterial } from './lib/atmos.js';
import { TI } from './lib/titanic.js';
import { nightSea, SEA_X } from './tita.js';
import { easeInOutSine, smoothstep, clamp, mulberry32, fbm1 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam } from './fuku1.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const LOOK = { uExposure: 1.6, uLookPow: 1.15, uLookSat: 0.9, uBloom: 0.35, uHalation: 0.3, uVignette: 0.65, uGrain: 0.06, uShadowTint: [0.9, 0.97, 1.1], uHighTint: [1.08, 1.0, 0.9] };
const v = 11;   // ship speed, m/s

// the ship sails towards -z; local +x (bow) -> world -z
function shipAt(ship, z, { pitch = 0, sink = 0, roll = 0 } = {}) {
  const g = ship.group; g.position.set(SEA_X, -sink, z); g.rotation.set(0, Math.PI / 2, 0); g.rotateZ(-pitch); g.rotateX(roll);
}
export function makeIceberg(seed = 3, scale = 1) {
  const geo = new THREE.IcosahedronGeometry(1, 6); const p = geo.attributes.position; const r = mulberry32(seed); const o = [r() * 9, r() * 9, r() * 9];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    let n = 0, a = 1, f = 1.3; for (let k = 0; k < 5; k++) { n += a * Math.sin(x * f * 2.1 + o[0] + k) * Math.sin(y * f * 1.7 + o[1] * k) * Math.sin(z * f * 2.3 + o[2]); a *= 0.5; f *= 2.1; }
    const s = 1 + 0.35 * n; let yy = y * s * 0.95; if (yy > 0.5) yy = 0.5 + (yy - 0.5) * 1.25;   // a peaked top
    p.setXYZ(i, x * s * 1.25, yy, z * s);
  }
  geo.computeVertexNormals(); geo.scale(30 * scale, 26 * scale, 22 * scale);
  const m = patchMaterial(new THREE.MeshStandardMaterial({ color: new THREE.Color(0.78, 0.85, 0.92), roughness: 0.35, emissive: new THREE.Color(0.012, 0.02, 0.03) }), { key: 'iceberg' });
  const mesh = new THREE.Mesh(geo, m); mesh.castShadow = mesh.receiveShadow = true; return mesh;
}
// white distress rockets: a rising trail, then a burst of stars falling slowly
function rockets(scene, times, origin) {
  const N = 90, geo = new THREE.SphereGeometry(0.35, 6, 4), mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 9, 8.5) });
  const im = new THREE.InstancedMesh(geo, mat, N * times.length); im.frustumCulled = false; scene.add(im);
  const flash = new THREE.PointLight(new THREE.Color(1, 1, 0.95), 0, 600, 1.4); scene.add(flash);
  const r = mulberry32(17), dirs = Array.from({ length: N }, () => V3(r() - 0.5, r() * 0.6 - 0.1, r() - 0.5).normalize().multiplyScalar(14 + r() * 8));
  const M = new THREE.Matrix4(), S = V3(), P = V3(), Q = new THREE.Quaternion();
  return (t, base) => {
    let fl = 0;
    times.forEach((t0, k) => {
      const a = t - t0, top = base.clone().add(V3(0, 90, 0));
      for (let i = 0; i < N; i++) {
        let vis = false;
        if (a > 0 && a < 1.6) { if (i < 6) { P.copy(base).lerp(top, a / 1.6 - i * 0.02); vis = true; } }
        else if (a >= 1.6 && a < 6) { const b = a - 1.6; P.copy(top).addScaledVector(dirs[i], 1 - Math.exp(-b * 1.6)); P.y -= 3 * b * b; vis = r() > 0 || true; }
        S.setScalar(vis ? (a < 1.6 ? 0.8 : Math.max(0, 1 - (a - 1.6) / 4.4)) : 0); M.compose(P, Q, S); im.setMatrixAt(k * N + i, M);
      }
      if (a >= 1.6 && a < 3.5) { fl = Math.max(fl, (1 - (a - 1.6) / 1.9) * 9000); flash.position.copy(top); }
    });
    flash.intensity = fl; im.instanceMatrix.needsUpdate = true;
  };
}

// ---------------- TA2: aerial pass at speed (16 s) ----------------
export async function TA2(ctx) {
  const { scene, ship } = nightSea(ctx);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, ship, look: LOOK,
    update(t) {
      const z = 100 - v * t; shipAt(ship, z);
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(SEA_X + 230 - 50 * k, 115 - 40 * k, z + 180 - 210 * k), V3(SEA_X, 10, z - 30), { focal: 30, shake: 0.08, shakeFreq: 0.2, t, seed: 9102 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TA3: from the crow's nest, the iceberg comes out of the dark (14 s) ----------------
export async function TA3(ctx) {
  const { scene, ship } = nightSea(ctx);
  const berg = makeIceberg(3, 1); scene.add(berg);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  return { scene, camera, ship, look: Object.assign({}, LOOK, { uExposure: 1.9 }),
    update(t) {
      const z = 0 - v * t; shipAt(ship, z, { roll: 0 });
      // the iceberg sits slightly to starboard ahead; at t = 14 it is about 40 m off the bow
      berg.position.set(SEA_X - 16, 3, -345); berg.rotation.y = 0.6;
      const eye = V3(SEA_X - 1.2, TI.DECK + 28.8, z - 106.8);
      const look = V3(SEA_X - 4, 8, z - 400);
      placeCamera(camera, ctx, eye, look, { focal: 30, shake: 0.18, shakeFreq: 0.5, t, seed: 9103, jolt: smoothstep(11, 11.3, t) * 0.4, joltFreq: 4 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TA4: the scrape along the starboard side (14 s) ----------------
export async function TA4(ctx) {
  const { scene, ship } = nightSea(ctx);
  const berg = makeIceberg(3, 1); scene.add(berg);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  // falling ice chunks on the forward deck
  const chunks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.5, 0), patchMaterial(new THREE.MeshStandardMaterial({ color: new THREE.Color(0.8, 0.85, 0.9), roughness: 0.4, flatShading: true }), { key: 'icechunk' }), 60);
  chunks.frustumCulled = false; scene.add(chunks); const r = mulberry32(5);
  const ch = Array.from({ length: 60 }, () => ({ t0: 3 + r() * 6, x: r() * 6, z: 80 + r() * 25, s: 0.4 + r() * 1.4 }));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  return { scene, camera, ship, look: Object.assign({}, LOOK, { uExposure: 1.8 }),
    update(t) {
      // the ship swings to port (its bow turns towards +x in world) while it slides past the berg
      const turn = 0.06 * smoothstep(0, 10, t);
      const z = 180 - v * 0.92 * t; shipAt(ship, z); ship.group.rotation.y = Math.PI / 2 + turn;
      berg.position.set(SEA_X - 40, 3, 60); berg.rotation.y = 0.6; berg.scale.setScalar(0.85);
      ch.forEach((c, i) => {
        const a = t - c.t0, vis = a > 0;
        const lp = V3(c.z, TI.DECK + 6 - (vis ? Math.min(6, 4.9 * a * a) : 0), -9 + c.x).applyMatrix4(ship.group.matrixWorld);
        E.set(a * 2, a * 3, 0); Q.setFromEuler(E); M.compose(vis ? lp : V3(0, -999, 0), Q, V3(c.s, c.s, c.s)); chunks.setMatrixAt(i, M);
      });
      chunks.instanceMatrix.needsUpdate = true; ship.group.updateMatrixWorld(true);
      placeCamera(camera, ctx, V3(SEA_X - 150, 3, -40 - 2 * t), V3(SEA_X - 25, 12, 40 - 2 * t), { focal: 24, shake: 0.12, shakeFreq: 0.3, t, seed: 9104 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TA5: down by the head; lifeboats lowered, rockets (18 s) ----------------
export async function TA5(ctx) {
  const { scene, ship } = nightSea(ctx);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  const fire = rockets(scene, [3, 11], V3(0, 0, 0));
  const lower = ship.boats.filter(b => b.side < 0).slice(0, 4);   // starboard forward boats
  return { scene, camera, ship, look: Object.assign({}, LOOK, { uExposure: 1.7 }),
    update(t) {
      shipAt(ship, 0, { pitch: 0.04, sink: 2.5 }); ship.group.updateMatrixWorld(true);
      lower.forEach((b, i) => { const d = clamp((t - 1 - i * 3.5) / 9, 0, 1); b.g.position.copy(b.home).add(V3(0, -d * (TI.BOAT + 0.5 - (b.x > 0 ? 0.04 * b.x : 0)), -1.6)); });
      fire(t, V3(SEA_X, TI.BOAT + 4, -60));
      placeCamera(camera, ctx, V3(SEA_X - 85, 5, -10 + 2 * t), V3(SEA_X - 10, 14, -45), { focal: 26, shake: 0.15, shakeFreq: 0.3, t, seed: 9105 });
      return dcam(ctx, camera) || {};
    } };
}
// sinking: pitch and depth through the last hour, the lights failing near the end, then the break
function sinking(ship, s) {        // s: 0 (bow just awash) .. 1 (stern vertical)
  const pitch = 0.05 + 0.85 * Math.pow(s, 1.8), sink = 6 + 22 * s;
  shipAt(ship, 0, { pitch, sink }); ship.group.position.x = SEA_X; ship.group.position.z = -60 * s;
}
// ---------------- TA6: the bow goes under, the stern rises, the lights go out (18 s) ----------------
export async function TA6(ctx) {
  const { scene, ship } = nightSea(ctx);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  const pts = []; ship.group.traverse(o => { if (o.isPointLight) pts.push([o, o.intensity]); });
  const em0 = [ship.hullM.emissiveIntensity, ship.whiteM.emissiveIntensity], lamp0 = ship.lampM.color.clone();
  const fun = ship.funnels[0];
  return { scene, camera, ship, look: Object.assign({}, LOOK, { uExposure: 1.8 }),
    update(t) {
      sinking(ship, 0.15 + 0.4 * smoothstep(0, 18, t));
      // the forward funnel collapses at t = 8
      const ff = smoothstep(8, 10.5, t); fun.rotation.z = 0.035 - 1.4 * ff; fun.position.y = TI.BOAT - 6 * ff;
      // lights flicker at 13 s and fail at 14.5 s
      const on = t < 13 ? 1 : t < 14.5 ? (Math.sin(t * 40) > 0.2 ? 0.8 : 0.15) : 0;
      ship.hullM.emissiveIntensity = em0[0] * on; ship.whiteM.emissiveIntensity = em0[1] * on; ship.lampM.color.copy(lamp0).multiplyScalar(on);
      pts.forEach(([p, i]) => { p.intensity = i * on; });
      placeCamera(camera, ctx, V3(SEA_X - 260, 6, 60), V3(SEA_X, 18, -40), { focal: 32, shake: 0.15, shakeFreq: 0.25, t, seed: 9106 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- TA7: the break-up and the stern slides under (16 s) ----------------
export async function TA7(ctx) {
  const { scene, ship } = nightSea(ctx, { lights: 0 });
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  // split: everything aft of x = -26 (between the third and fourth funnels) goes into a second group
  const g = ship.group, stern = new THREE.Group(); const kids = [...g.children];
  for (const c of kids) { const b = new THREE.Box3().setFromObject(c); if (b.max.x < -20 && c.position.x < -20) stern.add(c); }
  // the hull itself is one mesh: clip it with a plane on each part
  const hull = g.children.find(c => c.material === ship.hullM);
  const hullS = hull.clone(); stern.add(hullS);
  const pF = new THREE.Plane(V3(1, 0, 0), 26), pS = new THREE.Plane(V3(-1, 0, 0), -26);
  hull.material = ship.hullM.clone(); hull.material.clippingPlanes = [pF]; hullS.material = ship.hullM.clone(); hullS.material.clippingPlanes = [pS];
  g.add(stern);
  return { scene, camera, ship, look: Object.assign({}, LOOK, { uExposure: 2.0 }),
    update(t) {
      // 0-5 s: the stern high, the hull bends and parts; 5-16 s: the stern rights, rises vertical, then slides under
      const brk = smoothstep(1, 5, t);
      shipAt(ship, -30, { pitch: 0.55 + 0.25 * brk, sink: 26 + 20 * brk });
      g.updateMatrixWorld(true);
      stern.position.set(-26, 0, 0); stern.rotation.z = -0.55 * brk + 0.9 * smoothstep(5, 9, t);
      stern.position.y = -40 * Math.pow(smoothstep(9, 16, t), 1.6) / Math.max(0.3, Math.cos(stern.rotation.z));
      stern.children.forEach(c => { if (c !== hullS) c.position.x += 0; });
      // the stern hull is offset so its break point is at the group origin
      if (!stern.userData.shifted) { stern.children.forEach(c => { c.position.x += 26; }); stern.userData.shifted = true; }
      placeCamera(camera, ctx, V3(SEA_X - 230, 4, 40), V3(SEA_X, 25, -70), { focal: 30, shake: 0.12, shakeFreq: 0.25, t, seed: 9107 });
      return dcam(ctx, camera) || {};
    } };
}
