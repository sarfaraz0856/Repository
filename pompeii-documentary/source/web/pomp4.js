// POMPEII – shots, part 3: after (chapters 11–14).
import * as THREE from 'three';
import { smoothstep, lerp, easeInOutSine, clamp, mulberry32 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { V3, VTOP, VES, TOWN, terrainH, lit, glow, eruptionFX, columnPlumes, makeFill, buildVineyards, buildTrees, scatterTrees, TOPTS } from './lib/pompeii.js';
import { streetSet, makeWalkers, castFigure, makeDog, frescoTex, inscriptionTex, modernLights, makeCrater } from './lib/pmprops.js';
import { mergeGeos } from './lib/city.js';
import { world, look, move, ret } from './pomp2.js';
import { ashFall } from './pomp3.js';

function bare(ctx, mode, o = {}) { const W = world(ctx, mode, Object.assign({ town: false, trees: false, vines: false, extent: 40 }, o)); W.terrain.visible = false; W.scene.children.filter(c => c.isMesh && c.geometry?.parameters?.width === 60000).forEach(c => (c.visible = false)); return W; }
const M = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const bx = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);

// ---------------- chapter 11: the buried city ----------------
export async function PG1(ctx) {
  const W = world(ctx, 'overcast', { extent: 1400, trees: false, vines: false, ash: 1 }); const { scene, camera } = W;
  const fill = makeFill({ color: [0.33, 0.32, 0.3] }); fill.setDepth(7.0); scene.add(fill);
  const fall = ashFall(ctx, scene, 3000, { size: [120, 60, 120], speed: 14, color: [0.05, 0.05, 0.055], thick: 0.04, wind: [1.5, 0.5] });
  return {
    scene, camera, look: look('overcast'),
    update(t) {
      move(camera, ctx, t, 16, V3(700, 90, 500), V3(400, 70, 300), V3(-200, 0, -100), V3(-500, 20, -400), { focal: 28 });
      fall(t, camera, { amount: 0.6 });
      return ret(ctx, camera);
    },
  };
}
export async function PG2(ctx) {
  const W = world(ctx, 'day', { extent: 900, trees: false, vines: false, town: false, ash: 1 }); const { scene, camera } = W;
  const fill = makeFill({ color: [0.33, 0.32, 0.3] }); fill.setDepth(0.4); scene.add(fill);
  const vines = buildVineyards({ seed: 11, n: 160, near: V3(0, 0, 0), spread: 3000 }); scene.add(vines);
  const trees = buildTrees(scatterTrees({ n: 3000, townTrees: 0 })); scene.add(trees);
  const F = makeWalkers(1, { seed: 901 }); scene.add(F.group);
  const grey = new THREE.Color(0.33, 0.32, 0.3), green = new THREE.Color(0.1, 0.13, 0.05);
  let last = -1;
  return {
    scene, camera, look: look('day'),
    update(t) {
      const k = smoothstep(1, 12, t), a = Math.round((1 - k) * 40) / 40;
      if (a !== last) { W.terrain.setAsh(a); last = a; }
      fill.material.color.copy(grey).lerp(green, k);
      vines.scale.y = smoothstep(6, 12, t) + 1e-3; trees.scale.y = smoothstep(4, 11, t) + 1e-3; vines.visible = trees.visible = t > 4;
      F.set(0, V3(-40 + t * 0.9, 0.4, 60), Math.PI / 2, 0.8, t * 2.5, { lean: 0.3, armsUp: 0.3 }); F.commit();
      move(camera, ctx, t, 16, V3(60, 30, 160), V3(30, 24, 120), V3(-200, 10, -200), V3(-300, 60, -800), { focal: 26 });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 12: the discovery ----------------
export async function PH1(ctx) {   // a tunnel through the hill, painted walls in the lamplight
  const W = bare(ctx, 'night'); const { scene, camera } = W;
  const rock = M(mergeGeos([bx(0.4, 3, 60, -1.4, 1.5, -20), bx(0.4, 3, 60, 1.4, 1.5, -20), bx(3.2, 0.4, 60, 0, 3.1, -20), bx(3.2, 0.2, 60, 0, -0.1, -20)]), lit([0.2, 0.18, 0.15], 1, 0, 'pmtun'));
  scene.add(rock);
  const fr = M(new THREE.PlaneGeometry(6, 2.4).rotateY(Math.PI / 2), lit([1, 1, 1], 0.9, 0, 'pmfr', { map: frescoTex(7) }), false); fr.position.set(-1.19, 1.4, -14); scene.add(fr);
  const P = makeWalkers(3, { seed: 1001 }); scene.add(P.group);
  const lamp = new THREE.PointLight(new THREE.Color(1, 0.55, 0.25), 5, 10, 2); lamp.castShadow = true; scene.add(lamp);
  const lf = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), glow([8, 4, 1.4])); scene.add(lf);
  return {
    scene, camera, look: look('night', { uExposure: 1.3 }),
    update(t) {
      const z = -4 - t * 0.9;
      P.set(0, V3(0.1, 0, z), Math.PI, 0.9, t * 2.6, { armsUp: 0.35, lean: 0.25 }); P.set(1, V3(-0.3, 0, z + 1.6), Math.PI, 0.9, t * 2.6 + 1.3, { lean: 0.3 }); P.set(2, V3(0.3, 0, z + 3.0), Math.PI, 0.9, t * 2.6 + 2.2, { lean: 0.3, armsUp: 0.2 }); P.commit();
      lamp.position.set(0.35, 1.7, z - 0.3); lf.position.copy(lamp.position); lamp.intensity = 5 * (0.85 + 0.15 * Math.sin(t * 11));
      move(camera, ctx, t, 14, V3(0.5, 1.6, 2), V3(0.4, 1.6, -6), V3(-0.3, 1.4, -10), V3(-0.8, 1.4, -18), { focal: 24 });
      return ret(ctx, camera);
    },
  };
}
function pitSet({ w = 14, d = 10, h = 5 } = {}) {   // an excavation pit in the ash with a painted wall on its north face
  const g = new THREE.Group(); const ash = lit([0.34, 0.31, 0.27], 1, 0, 'pmpit');
  g.add(M(mergeGeos([bx(200, h, 100 - d / 2, 0, h / 2, -d / 2 - (100 - d / 2) / 2), bx(200, h, 100 - d / 2, 0, h / 2, d / 2 + (100 - d / 2) / 2), bx(100 - w / 2, h, d, -w / 2 - (100 - w / 2) / 2, h / 2, 0), bx(100 - w / 2, h, d, w / 2 + (100 - w / 2) / 2, h / 2, 0)]), ash));
  g.add(M(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), ash, false));
  const wall = M(new THREE.BoxGeometry(9, 3.6, 0.5), lit([0.5, 0.42, 0.34], 0.95, 0, 'pmpw')); wall.position.set(-1, 1.8, -d / 2 + 0.3); g.add(wall);
  const fr = M(new THREE.PlaneGeometry(7, 3.0), lit([1, 1, 1], 0.9, 0, 'pmfr2', { map: frescoTex(11) }), false); fr.position.set(-1, 1.7, -d / 2 + 0.56); g.add(fr);
  return g;
}
export async function PH2(ctx) {
  const W = bare(ctx, 'day', { sun: [150, 50] }); const { scene, camera } = W;
  const pit = pitSet(); pit.position.y = -5; scene.add(pit);
  const P = makeWalkers(6, { seed: 1101 }); scene.add(P.group);
  const spots = [[-4, -2], [-1.5, -3], [1.5, -2.5], [4, -1], [2.5, 2], [-3, 2]];
  return {
    scene, camera, look: look('day'),
    update(t) {
      spots.forEach(([x, z], i) => { const dig = Math.max(0, Math.sin(t * 2.2 + i * 1.3)); P.set(i, V3(x, -5, z), i < 3 ? Math.PI : (i * 1.1), 0, 0, { lean: 0.35 * dig + 0.1, armsUp: 0.15 + 0.35 * dig }); }); P.commit();
      move(camera, ctx, t, 16, V3(5, 4.5, 9), V3(3, 1.0, 7), V3(-1, -3.5, -3), V3(-1.2, -3.3, -4), { focal: 24 });
      return ret(ctx, camera);
    },
  };
}
export async function PH3(ctx) {
  const W = bare(ctx, 'day', { sun: [200, 18], sunI: 3.6 }); const { scene, camera } = W;
  const ground = M(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), lit([0.32, 0.29, 0.25], 1, 0, 'pmpit2'), false); scene.add(ground);
  const slab = M(new THREE.BoxGeometry(2.4, 1.2, 0.22), lit([1, 1, 1], 0.6, 0, 'pmins', { map: inscriptionTex() })); slab.position.set(0, 0.62, 0); slab.rotation.x = -0.15; scene.add(slab);
  const back = M(new THREE.BoxGeometry(12, 4, 1), lit([0.34, 0.31, 0.27], 1, 0, 'pmpitw')); back.position.set(0, 2, -1.2); scene.add(back);
  return {
    scene, camera, look: look('day', { uVignette: 0.6 }),
    update(t) {
      move(camera, ctx, t, 12, V3(-1.4, 1.1, 2.6), V3(0.3, 0.95, 1.9), V3(-0.2, 0.62, 0), V3(0.2, 0.6, 0), { focal: 40 });
      return ret(ctx, camera);
    },
  };
}
export async function PH4(ctx) {   // excavated streets in the light (and tourists in chapter 14)
  const W = world(ctx, 'day', { town: false, trees: false, extent: 90, sun: [140, 40] }); const { scene, camera } = W;
  const st = streetSet({ seed: 4, ruined: true }); scene.add(st);
  return {
    scene, camera, look: look('day'),
    update(t) {
      move(camera, ctx, t, 16, V3(0, 3, 40), V3(2, 26, 30), V3(0, 2, 0), V3(0, 0, -30), { focal: 24 });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 13: the plaster casts ----------------
export async function PI1(ctx) {
  const W = bare(ctx, 'day', { sun: [160, 45] }); const { scene, camera } = W;
  const ground = M(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), lit([0.33, 0.3, 0.26], 1, 0, 'pmpit3'), false); scene.add(ground);
  const block = M(new THREE.BoxGeometry(4, 1.2, 3), lit([0.25, 0.23, 0.2], 1, 0, 'pmblock')); block.position.set(0, 0.6, 0); scene.add(block);
  const hole = M(new THREE.CircleGeometry(0.28, 20).rotateX(-Math.PI / 2), lit([0.02, 0.018, 0.015], 1, 0, 'pmhole'), false); hole.position.set(0.2, 1.205, 0.1); scene.add(hole);
  const plaster = M(new THREE.CircleGeometry(0.27, 20).rotateX(-Math.PI / 2), lit([0.85, 0.83, 0.78], 0.9, 0, 'pmplaster'), false); plaster.position.set(0.2, 1.207, 0.1); scene.add(plaster);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 1, 8), lit([0.9, 0.88, 0.82], 0.6, 0, 'pmstream')); scene.add(stream);
  const bucket = M(new THREE.CylinderGeometry(0.2, 0.15, 0.32, 14), lit([0.3, 0.22, 0.12], 0.8, 0, 'pmbucket')); scene.add(bucket);
  const P = makeWalkers(2, { seed: 1201 }); scene.add(P.group);
  return {
    scene, camera, look: look('day'),
    update(t) {
      const pour = smoothstep(2, 3, t) * (1 - smoothstep(11, 12, t));
      bucket.position.set(0.55, 1.65, -0.2); bucket.rotation.z = 0.2 + pour * 1.1;
      stream.visible = pour > 0.3; stream.scale.y = 0.5; stream.position.set(0.25, 1.46, 0.1);
      plaster.material.opacity = 1; plaster.scale.setScalar(smoothstep(3, 10, t) + 1e-3);
      P.set(0, V3(0.9, 0, -1.9), 0.2, 0, 0, { lean: 0.45, armsUp: 0.55 }); P.set(1, V3(-1.6, 0, 1.4), 2.2, 0, 0, { lean: 0.15, armsUp: 0.2 }); P.commit();
      move(camera, ctx, t, 14, V3(-1.6, 2.4, 3.2), V3(-0.9, 2.0, 2.4), V3(0.2, 1.2, 0.1), V3(0.25, 1.2, 0.1), { focal: 32 });
      return ret(ctx, camera);
    },
  };
}
export async function PI2(ctx) {   // the Garden of the Fugitives today
  const W = bare(ctx, 'day', { sun: [150, 40] }); const { scene, camera } = W;
  const ground = M(new THREE.PlaneGeometry(80, 80).rotateX(-Math.PI / 2), lit([0.3, 0.27, 0.22], 1, 0, 'pmgar'), false); scene.add(ground);
  const bed = M(new THREE.BoxGeometry(22, 0.5, 4), lit([0.36, 0.33, 0.28], 1, 0, 'pmbed')); bed.position.set(0, 0.25, 0); scene.add(bed);
  const wallM = lit([0.45, 0.38, 0.3], 0.95, 0, 'pmgw2');
  scene.add(M(mergeGeos([bx(30, 2.4, 0.5, 0, 1.2, -5), bx(0.5, 2.4, 14, -15, 1.2, 1), bx(0.5, 1.4, 14, 15, 0.7, 1)]), wallM));
  const glass = new THREE.Mesh(new THREE.BoxGeometry(22.4, 1.4, 4.4), new THREE.MeshStandardMaterial({ color: 0x99aabb, roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.08 })); glass.position.set(0, 1.2, 0); scene.add(glass);
  for (let i = 0; i < 10; i++) { const f = castFigure(i, { seed: i + 3, scale: i === 3 || i === 8 ? 0.7 : 1 }); f.position.set(-9.5 + i * 2.1, 0.5, (i % 2 - 0.5) * 0.8); f.rotation.y = (i * 2.4) % 6.28; scene.add(f); }
  const vines = new THREE.Group(); for (let i = 0; i < 6; i++) { const v = M(new THREE.BoxGeometry(18, 1.3, 0.5), lit([0.08, 0.12, 0.04], 1, 0, 'pmvine2')); v.position.set(0, 0.65, -9 - i * 2.4); vines.add(v); } scene.add(vines);
  return {
    scene, camera, look: look('day'),
    update(t) {
      move(camera, ctx, t, 16, V3(-9, 3.2, 10), V3(5, 3.0, 9.5), V3(-5, 0.6, 0), V3(7, 0.5, 0), { focal: 30 });
      return ret(ctx, camera);
    },
  };
}
export async function PI3(ctx) {   // the cast of the dog
  const W = bare(ctx, 'night'); const { scene, camera } = W;
  const ped = M(new THREE.BoxGeometry(1.4, 0.9, 1.0), lit([0.05, 0.05, 0.05], 0.6, 0, 'pmped')); ped.position.y = 0.45; scene.add(ped);
  const dog = makeDog({ cast: true, curled: true }); dog.position.set(0, 0.9, 0); dog.rotation.y = 0.4; scene.add(dog);
  const sp = new THREE.SpotLight(new THREE.Color(1, 0.95, 0.85), 40, 12, 0.35, 0.6, 2); sp.position.set(1.5, 4, 2); sp.target = dog; sp.castShadow = true; scene.add(sp, sp.target);
  const fill = new THREE.PointLight(new THREE.Color(0.6, 0.7, 0.9), 0.6, 8, 2); fill.position.set(-2, 1.5, 1); scene.add(fill);
  return {
    scene, camera, look: look('night', { uExposure: 1.1, uVignette: 0.8 }),
    update(t) {
      const a = 0.6 - t * 0.05;
      placeCamera(camera, ctx, V3(Math.sin(a) * 4.6, 2.0, Math.cos(a) * 4.6), V3(0, 1.1, 0), { focal: 45, t, shake: 0.15, shakeFreq: 0.3 });
      return ret(ctx, camera);
    },
  };
}

// ---------------- chapter 14: Vesuvius today ----------------
function modernWorld(ctx, mode, o = {}) { TOPTS.crater = true; const W = world(ctx, mode, Object.assign({ town: false, vines: false, extent: 1500 }, o)); TOPTS.crater = false; W.scene.add(makeCrater()); return W; }
function planes(scene, n, at) {
  const mat = lit([0.22, 0.24, 0.2], 0.7, 0.2, 'pmplane'), g = new THREE.Group();
  for (let i = 0; i < n; i++) { const p = new THREE.Group();
    p.add(M(new THREE.CylinderGeometry(0.7, 0.5, 16, 10).rotateX(Math.PI / 2), mat), M(new THREE.BoxGeometry(20, 0.25, 2.6).translate(0, 0.5, 1), mat), M(new THREE.BoxGeometry(6, 0.2, 1.4).translate(0, 0.6, -7.2), mat), M(new THREE.BoxGeometry(0.2, 2.2, 1.2).translate(-3, 1.5, -7.2), mat), M(new THREE.BoxGeometry(0.2, 2.2, 1.2).translate(3, 1.5, -7.2), mat));
    for (const s of [-1, 1]) p.add(M(new THREE.CylinderGeometry(0.6, 0.6, 3, 10).rotateX(Math.PI / 2).translate(s * 3.2, 0.2, 1.5), mat));
    p.position.set(at.x + (i % 3) * 26, 2.2, at.z + Math.floor(i / 3) * 30); p.rotation.y = 0.5; g.add(p); }
  scene.add(g); return g;
}
export async function PJ1(ctx) {   // 1944
  const W = modernWorld(ctx, 'ash', { sun: [250, 6], sunI: 0.5, extent: 800, center: V3(2000, 0, 1500) }); const { scene, camera } = W;
  const v = eruptionFX(ctx, scene, { sunDir: W.sunDir, amb: [0.05, 0.04, 0.035], ambBot: [0.03, 0.02, 0.015], sunCol: [0.8, 0.45, 0.25] });
  const ap = V3(2400, 0, 1800); ap.y = terrainH(ap.x, ap.z);
  const field = M(new THREE.PlaneGeometry(600, 300).rotateX(-Math.PI / 2), lit([0.2, 0.19, 0.17], 1, 0, 'pmfield'), false); field.position.set(ap.x, ap.y + 0.1, ap.z); scene.add(field);
  const pl = planes(scene, 9, ap); pl.position.y = ap.y;
  const fall = ashFall(ctx, scene, 4000, { size: [60, 30, 60], speed: 8, color: [0.06, 0.05, 0.045], thick: 0.04 });
  return {
    scene, camera, look: look('ash', { uExposure: 1.4 }), volScale: 0.5,
    update(t) {
      v.setPlumes(columnPlumes(0.42, t, { fire: 0.07 })); v.update(t, Math.round(t * 24), camera);
      move(camera, ctx, t, 16, V3(ap.x - 40, ap.y + 4, ap.z - 30), V3(ap.x - 30, ap.y + 5, ap.z - 50), V3(VTOP.x, 3000, VTOP.z), V3(VTOP.x, 3600, VTOP.z), { focal: 22 });
      fall(t, camera);
      return ret(ctx, camera);
    },
  };
}
export async function PJ2(ctx) {   // the lights around the mountain at night
  const W = modernWorld(ctx, 'night', { trees: false, far: 80000 }); const { scene, camera } = W;
  scene.add(modernLights());
  return {
    scene, camera, look: look('night', { uExposure: 1.6, uBloom: 0.2 }),
    update(t) {
      move(camera, ctx, t, 16, V3(-13000, 2600, 3000), V3(-12400, 2500, 2200), V3(-3300, 300, -8000), V3(-3000, 400, -8400), { focal: 24 });
      return ret(ctx, camera);
    },
  };
}
export async function PJ3(ctx) {   // tourists in the excavated street
  const W = world(ctx, 'day', { town: false, trees: false, extent: 90, sun: [140, 40] }); const { scene, camera } = W;
  const st = streetSet({ seed: 4, ruined: true }); scene.add(st);
  const n = 30, P = makeWalkers(n, { seed: 1401 }); scene.add(P.group);
  const rnd = mulberry32(5); const R = Array.from({ length: n }, () => ({ x: (rnd() - 0.5) * 5, z: -60 + rnd() * 100, v: 0.6 + rnd() * 0.5, d: rnd() < 0.5 ? -1 : 1, stop: rnd() < 0.3 }));
  return {
    scene, camera, look: look('day'),
    update(t) {
      R.forEach((r, i) => { const v = r.stop ? 0 : r.v; P.set(i, V3(r.x, 0.06, r.z + r.d * v * t), r.stop ? (i % 2 ? 1.5 : -1.5) : r.d > 0 ? 0 : Math.PI, v > 0 ? 0.8 : 0, t * 2.4 + i, { armsUp: r.stop ? 0.3 : 0 }); }); P.commit();
      move(camera, ctx, t, 16, V3(-1, 1.7, 30), V3(0, 1.7, 18), V3(0.5, 2, 0), V3(0.5, 2, -10), { focal: 26 });
      return ret(ctx, camera);
    },
  };
}
export async function PJ4(ctx) {   // the crater from above, quiet
  const W = modernWorld(ctx, 'day', { center: VTOP, sun: [150, 40] }); const { scene, camera } = W;
  return {
    scene, camera, look: look('day'),
    update(t) {
      const a = 2.2 + t * 0.025, R = 2600;
      placeCamera(camera, ctx, V3(VTOP.x + Math.cos(a) * R, VTOP.y + 1300 - t * 10, VTOP.z + Math.sin(a) * R), V3(VTOP.x, VTOP.y - 150, VTOP.z), { focal: 26, t, shake: 0.2, shakeFreq: 0.3 });
      return ret(ctx, camera);
    },
  };
}
