// TITANIC – more angles. Each variant reuses a set from the other files and only moves the camera, plus TA8:
// the boat deck at night as the ship goes down by the head, the band playing, people at the rail.
import * as THREE from 'three';
import { TI } from './lib/titanic.js';
import { nightSea, SEA_X } from './tita.js';
import { TA2, TA5, TA6, TA7 } from './tita2.js';
import { TB1, TB2, TB3, TB4 } from './tita3.js';
import { TC1, TC4 } from './tita4.js';
import { TD1, TD2, TD3, TD6 } from './tita5.js';
import { makeCivilian } from './lib/street.js';
import { loadRig, pose } from './lib/people.js';
import { easeInOutSine, smoothstep, mulberry32 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam } from './fuku1.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const O = V3(0, -3000, 0);
// run a set, then put the camera where camFn says (camFn(t, shot) -> [eye, target, focal, shakeOpts])
function recam(build, dur, camFn) {
  return async (ctx) => {
    const s = await build(ctx); const up = s.update.bind(s);
    s.update = (t, f, mb) => {
      const r = up(t, f, mb); if (s.ship) s.ship.group.updateMatrixWorld(true);
      const [eye, tgt, focal, extra = {}] = camFn(t, s, easeInOutSine(Math.min(1, t / dur)));
      placeCamera(s.camera, ctx, eye, tgt, Object.assign({ focal, shake: 0.1, shakeFreq: 0.3, t, seed: 9500 + Math.round(focal) }, extra));
      return dcam(ctx, s.camera) || (r && r.dof ? { dof: r.dof } : {});
    };
    return s;
  };
}
const W = (s, x, y, z) => V3(x, y, z).applyMatrix4(s.ship.group.matrixWorld);     // ship-local to world

export const TB1b = recam(TB1, 16, (t, s, k) => [V3(SEA_X - 28 + 2 * k, -6, -150 + 120 * k), V3(SEA_X, 8, -20 + 120 * k), 22]);          // walking along the keel blocks
export const TB2b = recam(TB2, 16, (t, s, k) => [W(s, 160 - 10 * k, 30, -60 - 20 * k), W(s, 40, 14, 0), 26]);                            // ahead of the bow, looking back along her
export const TB3b = recam(TB3, 16, (t, s, k) => [V3(SEA_X - 32, 7, 60 - 25 * k), V3(SEA_X - 2, 14, -20 - 25 * k), 30]);                 // from the quay, low, past the crowd
export const TB4b = recam(TB4, 16, (t, s, k) => [W(s, -30 + 50 * k, TI.BOAT + 8, -40), W(s, 10, TI.BOAT + 4, 0), 26]);                 // over the boat deck from outboard
export const TA2b = recam(TA2, 16, (t, s, k) => [W(s, -170 - 20 * k, 18, 50 - 70 * k), W(s, 0, 10, 0), 30]);                           // astern, the wake and the lit hull
export const TA5b = recam(TA5, 18, (t, s, k) => [V3(SEA_X - 22, 1.2, -40 + 6 * k), V3(SEA_X, 22, -60), 18, { shake: 0.2 }]);           // from the water, looking up the black hull at the boats
export const TA6b = recam(TA6, 18, (t, s, k) => [V3(SEA_X - 420, 1.6, 300), V3(SEA_X - 20, 16, -40), 45, { shake: 0.22 }]);             // from a lifeboat far off
export const TA7b = recam(TA7, 16, (t, s, k) => [V3(SEA_X - 130, 2.2, -150), V3(SEA_X, 30, -60), 26, { shake: 0.2 }]);                  // closer, low, the stern overhead
export const TC1b = recam(TC1, 16, (t, s, k) => [O.clone().add(V3(5 - 4 * k, 7.2, -6 + 10 * k)), O.clone().add(V3(0, 1.5, 4)), 24]);   // from the gallery, looking down the stairs
export const TC4b = recam(TC4, 16, (t, s, k) => [O.clone().add(V3(-0.6, 1.3, -0.4)), O.clone().add(V3(0.6, 1.1, -1.3)), 30, { shake: 0.05 }]); // close on the key and the slips
export const TD1b = recam(TD1, 18, (t, s, k) => [V3(95 - 25 * k, 2, 60), V3(95 - 25 * k, -3, -1), 26]);                               // close on the bulkheads as water spills over
export const TD2b = recam(TD2, 16, (t, s, k) => [V3(SEA_X - 15 + 4 * k, 0.6, 25 - 3 * k), V3(SEA_X - 30, 0.4, -20), 24, { shake: 0.25 }]); // at water level among the floating
export const TD3b = recam(TD3, 16, (t, s, k) => [V3(SEA_X + 40 - 10 * k, 1.8, 30 - 20 * k), V3(SEA_X + 120, 14, -120), 36, { shake: 0.15 }]); // from a lifeboat, the Carpathia ahead
export const TD6b = recam(TD6, 18, (t, s, k) => [V3(60 + 30 * k, 22, -30 + 10 * k), V3(80 + 20 * k, 10, 0), 22, { shake: 0.25 }]);      // over the forward deck and the open well

// ---------------- TA8: the boat deck at night, the band playing (18 s) ----------------
export async function TA8(ctx) {
  const { scene, ship } = nightSea(ctx);
  const rig = await loadRig(); const r = mulberry32(88); const ppl = [];
  const dark = [[0.05, 0.05, 0.07], [0.04, 0.04, 0.05]], coats = [[0.08, 0.08, 0.1], [0.15, 0.12, 0.1], [0.3, 0.28, 0.3], [0.45, 0.4, 0.5], [0.25, 0.1, 0.1]];
  // eight musicians in a row by the first-class entrance, facing outboard
  for (let i = 0; i < 8; i++) { const c = makeCivilian(rig, { seed: 600 + i, kind: 'man', bag: 'none', outfit: { top: dark[0], leg: dark[1] } }); c.root.position.set(-20 + i * 1.1, TI.BOAT, -6.5); c.root.rotation.y = 0; ship.group.add(c.root); ppl.push(c); }
  // passengers along the rail and walking aft
  for (let i = 0; i < 22; i++) { const kk = r() < 0.4 ? 'woman' : 'man'; const c = makeCivilian(rig, { seed: 700 + i, kind: kk, bag: 'none', outfit: { top: coats[i % 5], leg: coats[(i + 2) % 5] } }); c.root.position.set(-35 + r() * 40, TI.BOAT, -11.5 + r() * 2 - (i % 3 === 0 ? 4 : 0)); c.root.rotation.y = r() * 6; ship.group.add(c.root); ppl.push(c); }
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 20000);
  return { scene, camera, ship, look: { uExposure: 1.6, uLookPow: 1.15, uLookSat: 0.85, uBloom: 0.35, uHalation: 0.3, uVignette: 0.7, uGrain: 0.07, uShadowTint: [0.9, 0.97, 1.1], uHighTint: [1.08, 1.0, 0.9] },
    update(t) {
      const g = ship.group; g.position.set(SEA_X, -5, 0); g.rotation.set(0, Math.PI / 2, 0); g.rotateZ(-0.07 - 0.03 * smoothstep(0, 18, t)); g.updateMatrixWorld(true);
      ppl.forEach((c, i) => pose(c, i < 8 ? 'Idle' : (i % 4 === 0 ? 'Walk' : 'Idle'), t, { offset: i * 0.7 }));
      const k = easeInOutSine(t / 18);
      placeCamera(camera, ctx, W({ ship }, -2 - 6 * k, TI.BOAT + 1.7, -9.0), W({ ship }, -20, TI.BOAT + 1.3, -7.5), { focal: 24, shake: 0.12, shakeFreq: 0.3, t, seed: 9508 });
      return dcam(ctx, camera) || { dof: { focus: 9, focal: 24, fstop: 2.4 } };
    } };
}
