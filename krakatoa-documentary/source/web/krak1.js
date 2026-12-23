// KRAKATOA – test / establishing shots
import * as THREE from 'three';
import { islandWorld, coastWorld, look, move, V3, RAKATA, DANAN, PERB, eruptionVol, column, puffs, makeBarque, makeSteamer } from './lib/krakatoa.js';
import { dcam } from './pomp1.js';
import { smoothstep } from './lib/util.js';
const ret = (ctx, camera, o = {}) => dcam(ctx, camera) || o;

export async function KZ(ctx) {
  const W = islandWorld(ctx, 'day', { center: V3(0, 0, 0), extent: 5000, near: [-3500, 3000, -4500, 4500] }); const { scene, camera } = W;
  return { scene, camera, look: look('day'),
    update(t) { move(camera, ctx, t, 8, V3(9000, 1400, 7000), V3(8500, 1400, 6000), V3(-200, 300, 0), V3(-200, 300, 0), { focal: 30 }); return ret(ctx, camera); } };
}
export async function KZ2(ctx) {
  const W = coastWorld(ctx, 'day', {}); const { scene, camera } = W;
  return { scene, camera, look: look('day'),
    update(t) { W.palms.sway(t); move(camera, ctx, t, 8, V3(600, 60, 500), V3(560, 60, 450), V3(-150, 5, 0), V3(-150, 5, 0), { focal: 28 }); return ret(ctx, camera); } };
}
export async function KZ3(ctx) {
  const W = islandWorld(ctx, 'day', { center: V3(0, 0, 0), extent: 5000, near: [-3500, 3000, -4500, 4500] }); const { scene, camera } = W;
  W.terrain.visible = false; W.jungle.visible = false;
  return { scene, camera, look: look('day'),
    update(t) { move(camera, ctx, t, 8, V3(9000, 1400, 7000), V3(8500, 1400, 6000), V3(-200, 300, 0), V3(-200, 300, 0), { focal: 30 }); return ret(ctx, camera); } };
}
export async function KZ4(ctx) {
  const W = islandWorld(ctx, 'haze', { center: V3(0, 0, 0), extent: 5000, near: [-3500, 3000, -4500, 4500] }); const { scene, camera } = W;
  const v = eruptionVol(ctx, scene, { box: [[-12000, 0, -14000], [20000, 30000, 12000]], sunDir: W.sunDir });
  const b = makeBarque({}); b.position.set(3500, 0, 3200); b.rotation.y = 2.4; scene.add(b);
  return { scene, camera, look: look('haze'), volScale: 0.5,
    update(t) { v.setPlumes(column(PERB, 0.35, { H: 11000, umbrella: 0.6 })); v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 8, V3(3600, 30, 3330), V3(3600, 30, 3330), V3(-250, 2500, -2650), V3(-250, 2500, -2650), { focal: 24 }); return ret(ctx, camera); } };
}
