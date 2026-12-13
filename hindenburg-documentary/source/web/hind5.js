// HINDENBURG – after the fire.
// HK1 the radio reporter at his microphone, the fire beyond · HK2 a cinema: the newsreel on the screen, the audience in shock
// HL1 the cause: a wet landing rope touches the ground, a blue spark at the tail · HM1 1940: a zeppelin's frame being taken apart
// HM2 a passenger aeroplane takes off · HM3 Lakehurst today: the empty field at sunset
import * as THREE from 'three';
import { ATM } from './lib/atmos.js';
import { sunDir } from './lib/daysky.js';
import { makeCivilian } from './lib/street.js';
import { loadRig, pose } from './lib/people.js';
import { mergeGeos } from './lib/city.js';
import { makeAirship, makeCrowd, lit } from './lib/hindenburg.js';
import { easeInOutSine, smoothstep, clamp, mulberry32, lerp, fbm1 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam, MARCH_SKY } from './fuku1.js';
import { V3, LOOK, sky, ground } from './hind1.js';
import { lakehurst, fireState, shipFire, LK_LOOK, DUSK_SKY } from './hind2.js';

// ---------------- HK1: the radio reporter (16 s) ----------------
export async function HK1(ctx) {
  const W = lakehurst(ctx, { mode: 'night', crowd: false });
  const A = makeAirship({ lights: 1 }); W.scene.add(A.group);
  const fire = shipFire(ctx, W.scene, A, { light: 1 });
  const rig = await loadRig();
  const man = makeCivilian(rig, { seed: 181, kind: 'man', bag: 'none', outfit: { top: [0.18, 0.15, 0.12], leg: [0.12, 0.1, 0.09] } }); man.root.position.set(330, 0, 160); man.root.rotation.y = -2.4; W.scene.add(man.root);
  const eng = makeCivilian(rig, { seed: 182, kind: 'man', bag: 'none', outfit: { top: [0.3, 0.28, 0.25], leg: [0.15, 0.14, 0.12] } }); eng.root.position.set(331.6, 0, 158.2); eng.root.rotation.y = -2.0; W.scene.add(eng.root);
  const metal = lit([0.4, 0.4, 0.42], 0.3, 0.9, 'hk1metal'), wood = lit([0.25, 0.16, 0.1], 0.6, 0, 'hk1wood');
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.55, 6), metal); stand.position.set(329.55, 0.78, 159.55); W.scene.add(stand);
  const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16), metal); mic.rotation.x = Math.PI / 2; mic.position.set(329.55, 1.6, 159.55); W.scene.add(mic);
  const table = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.75, 0.6), wood); table.position.set(332.0, 0.37, 157.4); W.scene.add(table);
  const rec = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.45), lit([0.08, 0.08, 0.08], 0.5, 0.2, 'hk1rec')); rec.position.set(332.0, 0.85, 157.4); W.scene.add(rec);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.01, 32), lit([0.03, 0.03, 0.03], 0.2, 0.3, 'hk1disc')); disc.position.set(332.0, 0.96, 157.4); W.scene.add(disc);
  // newsreel cameras on tripods further along
  for (const [x, z] of [[340, 150], [348, 145]]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.3), lit([0.06, 0.06, 0.06], 0.5, 0.3, 'hk1cam')); c.position.set(x, 1.6, z); W.scene.add(c); for (let k = 0; k < 3; k++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.6, 5), wood); const a = k * 2.1; l.position.set(x + Math.cos(a) * 0.25, 0.75, z + Math.sin(a) * 0.25); l.rotation.set(Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3); W.scene.add(l); } }
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 20000);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uExposure: 1.2, uBloom: 0.3, uHalation: 0.35 }),
    update(t) {
      const s = t + 4.5, fs = fireState(s);
      A.group.position.set(160, fs.y, 20); A.group.rotation.set(0, Math.PI, 0); A.inner.rotation.z = fs.pitch; A.inner.scale.set(1, fs.squash, 1); A.mats.frameM.emissiveIntensity = fs.glow * 0.22; A.mats.frameM.color.setRGB(0.2, 0.19, 0.18); A.setBurn(fs.burn); fire.update(s, fs);
      pose(man, 'Idle', t, { rate: 1.6 }); pose(eng, 'Idle', t, { offset: 2 }); disc.rotation.y = t * 8;
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(332.4 + 0.6 * k, 1.8, 162.6 + 0.6 * k), V3(255, 7, 98), { focal: 24 + 4 * k, shake: 0.1, shakeFreq: 0.4, t, seed: 3401 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HK2: a cinema – the newsreel (14 s) ----------------
export async function HK2(ctx) {
  const scene = new THREE.Scene();
  ATM.uFogColor.value.setRGB(0.02, 0.018, 0.016); ATM.uFogDensity.value = 0.02; ATM.uFogHeight.value = 1e5; ATM.uFogBase.value = -1e4;
  ATM.uGlowCol.value.setRGB(0, 0, 0); ATM.uFireFog.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  const wall = lit([0.25, 0.08, 0.06], 0.9, 0, 'hk2wall'), seatM = lit([0.35, 0.06, 0.05], 0.8, 0, 'hk2seat');
  const room = new THREE.Mesh(new THREE.BoxGeometry(22, 10, 40), wall); room.material.side = THREE.BackSide; room.position.set(0, 5, 0); scene.add(room);
  // the screen shows the fire: an animated canvas
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 288; const g = cv.getContext('2d'); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(12, 6.75), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(2.2, 2.2, 2.2) })); screen.position.set(0, 5, -16.9); scene.add(screen);
  const glow = new THREE.PointLight(new THREE.Color(1, 0.85, 0.7), 60, 60, 1.4); glow.position.set(0, 5, -14); scene.add(glow);
  const seats = []; for (let r = 0; r < 12; r++) for (let c = -8; c <= 8; c++) { if (c === 0) continue; const b = new THREE.BoxGeometry(0.55, 0.9, 0.1); b.translate(c * 0.62, 0.45 + r * 0.18, -8 + r * 1.1); seats.push(b); }
  scene.add(new THREE.Mesh(mergeGeos(seats), seatM));
  const aud = makeCrowd(140, (i, r) => { const row = Math.floor(i / 14), c = i % 14 - 7; return V3((c + (c >= 0 ? 1 : 0)) * 0.62 + (r() - 0.5) * 0.05, -0.65 + row * 0.18, -8.3 + row * 1.1); }, { seed: 91, colors: [[0.05, 0.05, 0.05], [0.1, 0.09, 0.08], [0.2, 0.18, 0.16]] }); scene.add(aud.group);
  const rnd = mulberry32(5);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 200);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.35, uExposure: 1.1, uBloom: 0.3, uHalation: 0.35, uVignette: 0.85 }),
    update(t) {
      // a black-and-white newsreel frame: grey sky, a long bright fire shape sinking
      const k = clamp(t / 12, 0, 1); g.fillStyle = '#2a2a2a'; g.fillRect(0, 0, 512, 288);
      g.fillStyle = '#5a5a5a'; g.fillRect(0, 200, 512, 88);
      const y = 90 + 90 * k * k; g.save(); g.translate(256, y); g.rotate(-0.25 * Math.sin(k * 3)); const gr = g.createLinearGradient(-180, 0, 180, 0); gr.addColorStop(0, '#fff'); gr.addColorStop(Math.min(1, 0.2 + k), '#ddd'); gr.addColorStop(1, '#666');
      g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, 180, 26, 0, 0, 7); g.fill();
      for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + 0.4 * Math.random()})`; g.beginPath(); g.ellipse(-180 + i * 9, -30 - Math.random() * 40, 6, 20 + Math.random() * 25, 0, 0, 7); g.fill(); }
      g.restore(); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(Math.random() * 512, 0, 1, 288); }
      tex.needsUpdate = true; glow.intensity = 50 + 30 * Math.random();
      aud.set((i, p) => V3(p.x, p.y + (t > 4 + (i % 9) * 0.2 ? 0.04 : 0), p.z));
      const c = easeInOutSine(t / 14);
      placeCamera(camera, ctx, V3(1.5 - 1 * c, 5.2, 10 - 1.5 * c), V3(0, 4.2, -16), { focal: 26, shake: 0.03, shakeFreq: 0.3, t, seed: 3402 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HL1: the cause – a rope touches the ground, a spark at the tail (14 s) ----------------
export async function HL1(ctx) {
  const W = lakehurst(ctx, { mode: 'storm', crowd: false });
  const A = makeAirship({ lights: 1 }); A.group.position.set(160, 58, 20); A.group.rotation.set(0, Math.PI, 0); W.scene.add(A.group); A.group.updateMatrixWorld(true);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 6), lit([0.18, 0.15, 0.12], 0.3, 0, 'hl1rope')); rope.geometry.translate(0, -0.5, 0); W.scene.add(rope);
  const nose = A.toWorld(V3(A.L / 2 - 6, -A.R * 0.6, 0)); rope.position.copy(nose); rope.scale.y = nose.y;
  const sparkM = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 8, 16) });
  const arcs = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 4), sparkM); m.geometry.translate(0, 0.5, 0); W.scene.add(m); return m; });
  const blue = new THREE.PointLight(new THREE.Color(0.5, 0.7, 1), 0, 120, 1.6); W.scene.add(blue);
  // the leak: a faint shimmer near the upper fin, then the first flame
  const fire = shipFire(ctx, W.scene, A, { light: 1, n: 0 });
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 20000);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uLookSat: 0.5, uBloom: 0.35 }),
    update(t) {
      const fl = t > 4 && t < 9 ? Math.max(0, Math.sin(t * 37) * Math.sin(t * 11)) : 0;
      const top = A.toWorld(V3(-A.L * 0.38, A.R * 0.62, 0));
      arcs[0].position.copy(t < 8 ? V3(nose.x + 0.3, 0, nose.z) : top); arcs[0].scale.set(1, fl * (t < 8 ? 1.2 : 3), 1); arcs[0].rotation.z = Math.sin(t * 50) * 0.5;
      arcs[1].position.copy(arcs[0].position); arcs[1].scale.set(1, fl * 0.8 * (t < 8 ? 1 : 2), 1); arcs[1].rotation.z = -Math.sin(t * 43) * 0.6;
      blue.position.copy(arcs[0].position).add(V3(0, 1, 0)); blue.intensity = fl * 3e3;
      const s = t - 11.5; fire.update(s, fireState(s));
      const k = smoothstep(7.5, 10, t), camGround = V3(nose.x + 9, 1.2, nose.z + 12), camTail = top.clone().add(V3(50, -30, 110));
      placeCamera(camera, ctx, camGround.clone().lerp(camTail, k), V3(nose.x, 0.8 + 3 * (1 - smoothstep(0, 4, t)), nose.z).lerp(top, k), { focal: 30 + 20 * k, shake: 0.1, shakeFreq: 0.4, t, seed: 3403 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HM1: 1940 – a zeppelin's frame being taken apart (16 s) ----------------
export async function HM1(ctx) {
  const scene = new THREE.Scene();
  ATM.uFogColor.value.setRGB(0.05, 0.05, 0.055); ATM.uFogDensity.value = 0.004; ATM.uFogHeight.value = 1e5; ATM.uFogBase.value = 0;
  ATM.uGlowCol.value.setRGB(0, 0, 0); ATM.uFireFog.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 320), lit([0.25, 0.24, 0.22], 0.9, 0, 'hm1floor')); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(320, 60), lit([0.16, 0.16, 0.17], 0.9, 0, 'hm1wall')); w.position.set(s * 32, 30, 0); w.rotation.y = -s * Math.PI / 2; scene.add(w); }
  const skyl = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 1.22, 1.3) }); for (const x of [-14, 14]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(4, 320), skyl); s.rotation.x = Math.PI / 2; s.position.set(x, 56, 0); scene.add(s); }
  const roof = new THREE.Mesh(new THREE.PlaneGeometry(64, 320), lit([0.12, 0.12, 0.13], 0.9, 0, 'hm1roof')); roof.rotation.x = Math.PI / 2; roof.position.y = 56.1; scene.add(roof);
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.6, 0.62, 0.68), new THREE.Color(0.18, 0.17, 0.16), 0.9));
  const d = new THREE.DirectionalLight(new THREE.Color(0.95, 0.95, 1), 1.4); d.position.set(10, 300, 40); d.castShadow = true; d.shadow.mapSize.set(4096, 4096); const c = d.shadow.camera; c.left = -60; c.right = 60; c.top = 170; c.bottom = -170; c.near = 100; c.far = 500; scene.add(d, d.target);
  const A = makeAirship({ kind: 'graf', L: 236.6, R: 15.25, name: null }); scene.add(A.group);
  A.showCover(false); A.inner.children.forEach(ch => { if (ch !== A.frameMesh) ch.visible = false; });
  A.group.position.set(0, 20, 0); A.group.rotation.set(0, -Math.PI / 2, 0); A.mats.frameM.color.setRGB(0.5, 0.5, 0.52);
  A.mats.frameM.clippingPlanes = [new THREE.Plane(V3(0, 0, -1), 0)];
  // stacks of girder pieces on the floor
  const rnd = mulberry32(17), pieces = []; for (let i = 0; i < 120; i++) { const b = new THREE.BoxGeometry(0.4, 0.4, 6 + rnd() * 8); b.rotateY((rnd() - 0.5) * 0.3); b.translate(-24 + rnd() * 10 + (i % 2) * 38, 0.2 + Math.floor(i / 8) * 0.1, -30 + rnd() * 20); pieces.push(b); }
  const pm = new THREE.Mesh(mergeGeos(pieces), A.mats.frameM.clone()); pm.material.clippingPlanes = []; scene.add(pm);
  const workers = makeCrowd(40, (i, r) => V3((r() - 0.5) * 40, 0, -40 + r() * 70), { seed: 33, colors: [[0.2, 0.22, 0.28], [0.4, 0.38, 0.33]] }); scene.add(workers.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 2000);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.3, uVignette: 0.75, uGrain: 0.08 }),
    update(t) {
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(18 - 6 * k, 3 + 6 * k, -70 + 20 * k), V3(0, 18, 30), { focal: 20, shake: 0.05, shakeFreq: 0.3, t, seed: 3404 });
      return dcam(ctx, camera) || {};
    } };
}
// a twin-engined airliner of the late 1930s, built from simple parts; +x forward
function makeAirliner() {
  const g = new THREE.Group(), al = lit([0.78, 0.78, 0.8], 0.3, 0.85, 'hm2al'), dark = lit([0.05, 0.05, 0.06], 0.3, 0.5, 'hm2dark');
  const fus = new THREE.Mesh(new THREE.CapsuleGeometry(1.2, 15, 8, 16), al); fus.rotation.z = Math.PI / 2; fus.scale.set(1, 1, 1.05); g.add(fus);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 29), al); wing.position.set(1.2, -0.6, 0); g.add(wing);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.2, 8), al); tail.position.set(-8, 0.4, 0); g.add(tail);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.2, 0.2), al); fin.position.set(-8.3, 1.9, 0); fin.rotation.z = -0.3; g.add(fin);
  const props = [];
  for (const s of [-1, 1]) { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.6, 3.6, 16), al); n.rotation.z = Math.PI / 2; n.position.set(2.5, -0.5, s * 5.2); g.add(n); const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.4, 0.3), dark); p.position.set(4.4, -0.5, s * 5.2); g.add(p); props.push(p); }
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.05), dark); w.position.set(4 - i * 1.3, 0.4, s * 1.18); g.add(w); }
  const cock = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 1.6), dark); cock.position.set(7.6, 0.6, 0); g.add(cock);
  for (const s of [-1, 1]) { const wh = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.18, 8, 16), dark); wh.position.set(2.6, -2.2, s * 5.2); g.add(wh); }
  const tw = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.08, 6, 12), dark); tw.position.set(-8.3, -0.8, 0); g.add(tw);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return { group: g, props };
}
// ---------------- HM2: an airliner takes off (14 s) ----------------
export async function HM2(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(230, 25);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.35 }), fog: 0.0004, extent: 200 });
  ground(scene, { color: [0.26, 0.3, 0.18] });
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(1600, 40), lit([0.32, 0.31, 0.3], 0.9, 0, 'hm2strip')); strip.rotation.x = -Math.PI / 2; strip.position.y = 0.05; strip.receiveShadow = true; scene.add(strip);
  for (let x = -800; x < 800; x += 30) { const m = new THREE.Mesh(new THREE.PlaneGeometry(12, 0.6), lit([0.8, 0.8, 0.78], 0.9, 0, 'hm2mark')); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.07, 0); scene.add(m); }
  const P = makeAirliner(); scene.add(P.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.55 }),
    update(t) {
      const v = 20 + 3 * t, x = -200 + 20 * t + 1.5 * t * t, lift = smoothstep(6, 14, t);
      P.group.position.set(x, 2.8 + 60 * lift * lift, 0); P.group.rotation.set(0, 0, (1 - lift) * 0.12 + lift * 0.18 - 0.1 * smoothstep(0, 1.5, t) * 0);
      P.props.forEach(p => p.rotation.x = t * 120);
      placeCamera(camera, ctx, V3(40, 1.5, 70), P.group.position.clone().add(V3(4, 0, 0)), { focal: 35, shake: 0.08, shakeFreq: 0.4, t, seed: 3405 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HM3: Lakehurst today – the empty field at sunset (16 s) ----------------
export async function HM3(ctx) {
  const W = lakehurst(ctx, { mode: 'dusk', crowd: false });
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  // a low memorial slab where the ship came down
  const slab = new THREE.Mesh(new THREE.BoxGeometry(40, 0.4, 9), lit([0.55, 0.53, 0.5], 0.8, 0, 'hm3slab')); slab.position.set(160, 0.2, 20); W.scene.add(slab);
  return { scene: W.scene, camera, look: Object.assign({}, LK_LOOK, { uExposure: 1.15 }),
    update(t) {
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(250 - 30 * k, 1.6 + 3 * k, 90 - 20 * k), V3(120 - 60 * k, 12 + 10 * k, 10), { focal: 24, shake: 0.05, shakeFreq: 0.25, t, seed: 3406 });
      return dcam(ctx, camera) || {};
    } };
}
