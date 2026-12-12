// HINDENBURG – history and construction.
// HB1 Lake Constance, 1900: LZ 1 rises from its floating shed · HB2 a city at night in the First World War: searchlights find a zeppelin
// HB3 1929: the Graf Zeppelin above a sea of cloud · HC1 inside the Friedrichshafen hangar: the frame of LZ 129 on scaffolds
// HC2 March 1936: the finished ship walked out of the hangar · HC3 how big: the Hindenburg over a liner the size of the Titanic
// HD1 cutaway: sixteen gas cells inside the frame · HD2 hydrogen and helium: a spark, and one cell bursts into flame
// HD3 Texas: the helium plant behind a fence
import * as THREE from 'three';
import { ATM } from './lib/atmos.js';
import { sunDir } from './lib/daysky.js';
import { makeOcean } from './lib/fuku.js';
import { Flames } from './lib/fx.js';
import { makeTitanic } from './lib/titanic.js';
import { makeAirship, makeCrowd, lit } from './lib/hindenburg.js';
import { mergeGeos } from './lib/city.js';
import { easeInOutSine, smoothstep, clamp, mulberry32, lerp, fbm1 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam, MARCH_SKY } from './fuku1.js';
import { V3, LOOK, sky, ground } from './hind1.js';

const DAWN_SKY = { uZenith: [0.12, 0.18, 0.34], uHorizon: [0.62, 0.55, 0.5], uDawn: [0.9, 0.45, 0.2], uDawnPow: 3, uCloudBright: [1.0, 0.8, 0.65], uCloudShade: [0.35, 0.3, 0.35], uCloudCover: 0.35, uSunCol: [1.3, 0.8, 0.45] };
const SEPIA = Object.assign({}, LOOK, { uLookSat: 0.35, uHighTint: [1.1, 1.0, 0.82], uShadowTint: [1.02, 0.98, 0.92], uGrain: 0.08, uVignette: 0.75 });

function mountains(scene, { z = -9000, color = [0.32, 0.36, 0.45], seed = 3 } = {}) {
  const rnd = mulberry32(seed), m = lit(color, 1, 0, 'hbmtn');
  for (let i = 0; i < 40; i++) { const h = 600 + rnd() * 1500, c = new THREE.Mesh(new THREE.ConeGeometry(h * (1.2 + rnd()), h, 5), m); c.position.set(-9000 + i * 470 + rnd() * 200, h / 2 - 20, z - rnd() * 2500); c.rotation.y = rnd() * 3; scene.add(c); }
}
function lake(ctx, scene, sun, { deep = [0.02, 0.05, 0.07], chop = 0.25 } = {}) {
  const o = makeOcean(ctx, { near: [-700, 700, -900, 900], nearSeg: [400, 500] }); o.uniforms.uSunDir.value.copy(sun); o.uniforms.uChop.value = chop; o.uniforms.uDeep.value.setRGB(...deep); scene.add(o); return o;
}

// ---------------- HB1: Lake Constance, 2 July 1900 (16 s) ----------------
export async function HB1(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(70, 7);
  sky(ctx, scene, { sun, sky: DAWN_SKY, fog: 0.00018, fogColor: [0.6, 0.52, 0.48], sunI: 2.2, sunCol: [1, 0.7, 0.45], skyCol: [0.45, 0.5, 0.62], hemiI: 1.0, extent: 250 });
  lake(ctx, scene, sun, { chop: 0.12 }); mountains(scene);
  // the floating shed: a long wooden hall on pontoons
  const wood = lit([0.3, 0.22, 0.15], 0.9, 0, 'hb1wood');
  const shed = new THREE.Mesh(new THREE.BoxGeometry(142, 22, 25), wood); shed.position.set(-60, 11, -90); shed.castShadow = true; scene.add(shed);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 142, 12, 1, false, 0, Math.PI), lit([0.22, 0.2, 0.2], 0.8, 0, 'hb1roof')); roof.rotation.z = Math.PI / 2; roof.rotation.y = 0; roof.position.set(-60, 22, -90); scene.add(roof);
  const A = makeAirship({ kind: 'lz1', L: 128, R: 5.85, name: null }); scene.add(A.group);
  A.mats.coverM.color.setRGB(0.92, 0.88, 0.78);
  // a few rowing boats
  const boatM = lit([0.35, 0.25, 0.16], 0.8, 0, 'hb1boat'); const boats = [];
  for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(5, 0.8, 1.6), boatM); b.position.set(40 + i * 18, 0.2, 30 + (i % 3) * 14); scene.add(b); boats.push(b); }
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 30000);
  return { scene, camera, look: SEPIA,
    update(t) {
      const k = smoothstep(1, 16, t);
      A.group.position.set(-40 + 30 * k, 14 + 40 * k * k, -30 + 10 * k); A.group.rotation.set(0, 0.25, 0.03 * k); A.spin(t, 200);
      const c = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(140 - 30 * c, 3, 160 - 20 * c), A.group.position.clone().add(V3(0, 4, 0)), { focal: 30, shake: 0.08, shakeFreq: 0.3, t, seed: 3201 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HB2: a city at night, 1915: searchlights find a zeppelin (16 s) ----------------
export async function HB2(ctx) {
  const scene = new THREE.Scene();
  ATM.uFogColor.value.setRGB(0.012, 0.014, 0.02); ATM.uFogDensity.value = 0.0006; ATM.uFogHeight.value = 600; ATM.uFogBase.value = 0;
  ATM.uGlowCol.value.setRGB(0, 0, 0); ATM.uFireFog.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  const bg = new THREE.Mesh(new THREE.SphereGeometry(15000, 24, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.006, 0.008, 0.016), side: THREE.BackSide })); scene.add(bg);
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.05, 0.06, 0.1), new THREE.Color(0.01, 0.01, 0.01), 0.7));
  ground(scene, { color: [0.05, 0.05, 0.05] });
  // terraces and chimneys
  const rnd = mulberry32(15), bM = lit([0.12, 0.1, 0.09], 0.9, 0, 'hb2b'), wM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 0.8, 0.4) });
  const N = 1800, box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0); const blds = new THREE.InstancedMesh(box, bM, N), wins = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.9, 1.3), wM, 600);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(); let wn = 0;
  for (let i = 0; i < N; i++) { const x = (rnd() - 0.5) * 2400, z = -200 - rnd() * 1800, h = 8 + rnd() * 14 + (rnd() < 0.03 ? 30 : 0), w = 10 + rnd() * 20; M.compose(V3(x, 0, z), q, V3(w, h, 12 + rnd() * 10)); blds.setMatrixAt(i, M); if (wn < 600 && rnd() < 0.35) { M.compose(V3(x + (rnd() - 0.5) * w * 0.6, h * 0.5, z + 7 + 0.05), q, V3(1, 1, 1)); wins.setMatrixAt(wn++, M); } }
  wins.count = wn; scene.add(blds, wins);
  // searchlight beams: additive cones
  const beamM = new THREE.ShaderMaterial({ uniforms: {}, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float e = pow(abs(dot(vN, vV)), 1.5); gl_FragColor = vec4(vec3(0.55,0.6,0.7) * 1.1 * e * (0.25 + 0.75 * vY), 1.0); }' });
  const beams = [0, 1, 2, 3].map(i => { const g = new THREE.CylinderGeometry(9, 0.6, 1500, 24, 1, true); g.translate(0, -750, 0); const m = new THREE.Mesh(g, beamM); m.position.set(-500 + i * 330, 2, -300 - (i % 2) * 300); scene.add(m); return m; });
  const A = makeAirship({ kind: 'graf', L: 163, R: 9.5, name: null }); scene.add(A.group); A.mats.coverM.color.setRGB(0.55, 0.55, 0.55);
  const spot = { intensity: 0 }; const under = new THREE.DirectionalLight(new THREE.Color(0.8, 0.85, 1), 0); under.position.set(-200, -400, 300); scene.add(under);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 30000);
  return { scene, camera, look: Object.assign({}, SEPIA, { uExposure: 1.4, uBloom: 0.25, uHalation: 0.25 }),
    update(t) {
      const ap = V3(-300 + 26 * t, 330, -700); A.group.position.copy(ap); A.group.rotation.set(0, 0.15, 0); A.spin(t, 500);
      beams.forEach((b, i) => { const lock = smoothstep(5 + i, 8 + i, t); const wander = V3(Math.sin(t * 0.3 + i * 2) * 500, 650, -900 + Math.cos(t * 0.25 + i) * 300); const tgt = wander.lerp(ap, lock * (i < 3 ? 1 : 0.6)); const d = tgt.clone().sub(b.position).normalize(); b.quaternion.setFromUnitVectors(V3(0, -1, 0), d); });
      spot.intensity = 0; under.intensity = 2.5 * smoothstep(6, 9, t);
      placeCamera(camera, ctx, V3(-200, 40, 300), ap.clone().add(V3(80, -170, 0)), { focal: 24, shake: 0.06, shakeFreq: 0.3, t, seed: 3202 });
      return dcam(ctx, camera) || {};
    } };
}
// a sea of white cloud far below, drawn as a lit noise plane
export function cloudDeck(ctx, scene, { y = 0, sun, size = 30000, bright = [1.25, 1.22, 1.18], shade = [0.55, 0.58, 0.66], cover = 0.62 } = {}) {
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { tNoise: { value: ctx.noiseTex }, uSun: { value: sun.clone() }, uB: { value: new THREE.Color(...bright) }, uS: { value: new THREE.Color(...shade) }, uCov: { value: cover }, uTime: ATM.uTime, uFogColor: ATM.uFogColor, uFogDensity: ATM.uFogDensity },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp sampler3D; uniform sampler3D tNoise; uniform vec3 uSun, uB, uS, uFogColor; uniform float uCov, uTime, uFogDensity; varying vec3 vW;
      float d(vec2 p){ float n = texture(tNoise, vec3(p*0.00011, 0.3)).r*0.55 + texture(tNoise, vec3(p*0.00031, 0.6)).g*0.3 + texture(tNoise, vec3(p*0.0011, 0.1)).b*0.15; return smoothstep(1.0-uCov-0.1, 1.0-uCov+0.2, n); }
      void main(){ vec2 p = vW.xz + vec2(uTime*3.0, 0.0); float c = d(p); float s = d(p + normalize(uSun.xz+1e-4)*90.0); vec3 col = mix(uS, uB, clamp(1.0 - s*0.6 + (c - s)*1.5, 0.0, 1.0));
        float dist = length(cameraPosition - vW); float f = 1.0 - exp(-uFogDensity*dist*0.6); gl_FragColor = vec4(mix(col, uFogColor, f), c); }` });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat); m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m); return m;
}
// ---------------- HB3: 1929, the Graf Zeppelin above a sea of cloud (16 s) ----------------
export async function HB3(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(120, 25);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.15 }), fog: 0.00005, fogColor: [0.62, 0.68, 0.78], sunI: 3.2, extent: 200 });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(60000, 60000), lit([0.04, 0.07, 0.1], 0.4, 0, 'hb3sea')); sea.rotation.x = -Math.PI / 2; sea.position.y = -900; scene.add(sea);
  cloudDeck(ctx, scene, { y: -300, sun });
  const A = makeAirship({ kind: 'graf', L: 236.6, R: 15.25, name: 'Graf Zeppelin', reg: 'D-LZ127' }); scene.add(A.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 40000);
  return { scene, camera, look: Object.assign({}, SEPIA, { uLookSat: 0.5 }),
    update(t) {
      A.group.position.set(-25 * t, 0, 0); A.group.rotation.set(0, Math.PI, 0.01); A.spin(t);
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(-200 - 300 * k, 30 - 10 * k, 330 - 60 * k), A.group.position.clone().add(V3(-30, -10, 0)), { focal: 28, shake: 0.05, shakeFreq: 0.2, t, seed: 3203 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- the Friedrichshafen hangar (interior) ----------------
function hangarInterior(ctx, { light = 1 } = {}) {
  const scene = new THREE.Scene();
  ATM.uFogColor.value.setRGB(0.06, 0.06, 0.065); ATM.uFogDensity.value = 0.0035; ATM.uFogHeight.value = 1e5; ATM.uFogBase.value = 0;
  ATM.uGlowCol.value.setRGB(0, 0, 0); ATM.uFireFog.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  const W = 60, H = 55, Lh = 300;
  const steel = lit([0.24, 0.24, 0.25], 0.7, 0.4, 'hchsteel'), floor = lit([0.3, 0.29, 0.27], 0.9, 0, 'hchfloor'), skin = lit([0.2, 0.2, 0.21], 0.9, 0.1, 'hchskin');
  const f = new THREE.Mesh(new THREE.PlaneGeometry(W, Lh), floor); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; scene.add(f);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(Lh, H), skin); w.position.set(s * W / 2, H / 2, 0); w.rotation.y = -s * Math.PI / 2; scene.add(w); }
  const roofM = lit([0.16, 0.16, 0.17], 0.9, 0, 'hchroof'); const r = new THREE.Mesh(new THREE.PlaneGeometry(W, Lh), roofM); r.rotation.x = Math.PI / 2; r.position.y = H; scene.add(r);
  // roof trusses and skylight strips
  const sky1 = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.62, 1.7).multiplyScalar(light) });
  for (let z = -Lh / 2; z <= Lh / 2; z += 12) { const b = new THREE.Mesh(new THREE.BoxGeometry(W, 1.2, 0.6), steel); b.position.set(0, H - 1, z); scene.add(b); }
  for (const x of [-18, 0, 18]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(4, Lh), sky1); s.rotation.x = Math.PI / 2; s.position.set(x, H - 0.05, 0); scene.add(s); }
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.7, 0.72, 0.78).multiplyScalar(light), new THREE.Color(0.2, 0.19, 0.18), 0.9));
  const d = new THREE.DirectionalLight(new THREE.Color(1, 0.98, 0.95), 1.6 * light); d.position.set(5, 300, 20); d.castShadow = true; d.shadow.mapSize.set(4096, 4096); const c = d.shadow.camera; c.left = -60; c.right = 60; c.top = 160; c.bottom = -160; c.near = 100; c.far = 500; scene.add(d, d.target);
  // work lamps
  for (let z = -120; z <= 120; z += 30) for (const s of [-1, 1]) { const p = new THREE.PointLight(new THREE.Color(1, 0.85, 0.6), 400 * light, 40, 1.8); p.position.set(s * 24, 6, z); scene.add(p); }
  return { scene, steel };
}
function scaffolds(scene, steel, { from = -110, to = 110 } = {}) {
  const g = [];
  for (let z = from; z <= to; z += 10) for (const s of [-1, 1]) for (let y = 0; y < 44; y += 4) {
    const b = new THREE.BoxGeometry(0.15, 4, 0.15); b.translate(s * 25, y + 2, z); g.push(b);
    const h = new THREE.BoxGeometry(0.12, 0.12, 10); h.translate(s * 25, y + 4, z + 5); g.push(h);
    if (y % 8 === 0) { const p = new THREE.BoxGeometry(3, 0.2, 10); p.translate(s * 23.5, y + 4, z + 5); g.push(p); }
  }
  const m = new THREE.Mesh(mergeGeos(g), steel); m.castShadow = true; scene.add(m); return m;
}
// ---------------- HC1: the frame of LZ 129 under construction (16 s) ----------------
export async function HC1(ctx) {
  const { scene, steel } = hangarInterior(ctx);
  const A = makeAirship({ name: null, cells: false }); scene.add(A.group);
  A.showCover(false); A.engines.forEach(e => e.visible = false); A.props.forEach(p => p.visible = false);
  A.inner.children.forEach(c => { if (c !== A.frameMesh) c.visible = false; });
  A.group.position.set(0, 26, 0); A.group.rotation.set(0, -Math.PI / 2, 0);
  A.mats.frameM.color.setRGB(0.7, 0.71, 0.72);
  // the front of the frame is not yet built: clip it away
  A.mats.frameM.clippingPlanes = [new THREE.Plane(V3(0, 0, -1), 20)];
  scaffolds(scene, steel);
  const workers = makeCrowd(70, (i, r) => V3((r() - 0.5) * 40, i < 30 ? 0 : 4 + 8 * Math.floor(r() * 5), -120 + r() * 200), { seed: 51, colors: [[0.2, 0.22, 0.3], [0.5, 0.48, 0.42], [0.15, 0.14, 0.13]] });
  workers.set((i, p) => i < 30 ? p : V3(Math.sign(p.x || 1) * 23.5, p.y, p.z)); scene.add(workers.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 2000);
  return { scene, camera, look: Object.assign({}, SEPIA, { uLookSat: 0.45, uExposure: 1.05 }),
    update(t) {
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(-14 + 8 * k, 1.7 + 12 * k, 60 - 40 * k), V3(0, 22, -60 - 20 * k), { focal: 18, shake: 0.06, shakeFreq: 0.3, t, seed: 3204 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HC2: March 1936, the finished ship is walked out of the hangar (16 s) ----------------
export async function HC2(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(160, 28);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.5 }), fog: 0.00025, extent: 320 });
  ground(scene, { color: [0.24, 0.26, 0.18] });
  const hM = lit([0.42, 0.4, 0.37], 0.9, 0.1, 'hc2h');
  const hg = new THREE.Group(); const roof = new THREE.Mesh(new THREE.BoxGeometry(60, 6, 280), hM); roof.position.set(0, 53, 0); hg.add(roof);
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(3, 56, 280), hM); w.position.set(s * 31, 28, 0); w.castShadow = true; hg.add(w); const dr = new THREE.Mesh(new THREE.BoxGeometry(30, 56, 2), hM); dr.position.set(s * 45, 28, 141); hg.add(dr); }
  const back = new THREE.Mesh(new THREE.PlaneGeometry(60, 56), lit([0.03, 0.03, 0.03], 1, 0, 'hc2in')); back.position.set(0, 28, -138); hg.add(back);
  hg.position.set(0, 0, -100); scene.add(hg);
  const A = makeAirship({}); scene.add(A.group);
  const crew = makeCrowd(220, (i, r) => V3((i % 2 ? 1 : -1) * (24 + r() * 3), 0, (i >> 1) * 2.1 - 120), { seed: 61, colors: [[0.12, 0.13, 0.18], [0.65, 0.64, 0.6]] }); scene.add(crew.group);
  const crowd = makeCrowd(900, (i, r) => V3((r() < 0.5 ? -1 : 1) * (70 + r() * 60), 0, 60 + r() * 120), { seed: 62 }); scene.add(crowd.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, look: Object.assign({}, SEPIA, { uLookSat: 0.55 }),
    update(t) {
      const z = -120 + 9 * t; A.group.position.set(0, 24, z); A.group.rotation.set(0, -Math.PI / 2, 0);
      crew.set((i, p) => V3(p.x, Math.abs(Math.sin(t * 6 + i)) * 0.05, p.z + 9 * t));
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(120 - 30 * k, 2, 240 - 30 * k), V3(0, 25, 20 + 40 * k), { focal: 26, shake: 0.08, shakeFreq: 0.3, t, seed: 3205 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HC3: how big – over a liner the size of the Titanic (16 s) ----------------
export async function HC3(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(150, 38);
  sky(ctx, scene, { sun, fog: 0.00012, extent: 260, center: V3(0, 40, 0) });
  const o = makeOcean(ctx, { near: [-700, 700, -900, 900], nearSeg: [500, 600] }); o.uniforms.uSunDir.value.copy(sun); o.uniforms.uChop.value = 0.45; scene.add(o);
  const T = makeTitanic({ lights: 0 }); scene.add(T.group);
  const A = makeAirship({}); scene.add(A.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, look: LOOK,
    update(t) {
      T.group.position.set(-6 * t, 0, 0); T.group.rotation.set(0, Math.PI, 0);
      A.group.position.set(-6 * t - 12, 95, 0); A.group.rotation.set(0, Math.PI, 0); A.spin(t, 400);
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(-6 * t + 60 - 100 * k, 45 + 40 * k, 420 - 40 * k), V3(-6 * t - 6, 45, 0), { focal: 22, shake: 0.05, shakeFreq: 0.2, t, seed: 3206 });
      return dcam(ctx, camera) || {};
    } };
}
// a dark studio
function studio(ctx) {
  const scene = new THREE.Scene();
  ATM.uFogColor.value.setRGB(0.01, 0.012, 0.016); ATM.uFogDensity.value = 0.0012; ATM.uFogHeight.value = 1e5; ATM.uFogBase.value = -1e4;
  ATM.uGlowCol.value.setRGB(0, 0, 0); ATM.uFireFog.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  const bg = new THREE.Mesh(new THREE.SphereGeometry(8000, 24, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.012, 0.014, 0.02), side: THREE.BackSide })); scene.add(bg);
  const key = new THREE.DirectionalLight(new THREE.Color(1, 0.95, 0.88), 2.2); key.position.set(200, 300, 300); scene.add(key);
  const rim = new THREE.DirectionalLight(new THREE.Color(0.5, 0.6, 0.85), 1.6); rim.position.set(-300, 100, -300); scene.add(rim);
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.15, 0.16, 0.2), new THREE.Color(0.02, 0.02, 0.02), 0.6));
  return scene;
}
// ---------------- HD1: cutaway – sixteen gas cells inside the frame (16 s) ----------------
export async function HD1(ctx) {
  const scene = studio(ctx);
  const A = makeAirship({ cells: true }); scene.add(A.group);
  // cut the covering away on the near (port) side
  const cut = new THREE.Plane(V3(0, 0, -1), 2);
  for (const m of [A.mats.coverM, A.mats.finM, A.mats.carM, A.mats.winM, A.mats.glassM]) { m.clippingPlanes = [cut]; m.needsUpdate = true; }
  A.inner.children.forEach(c => { if (c.material && c.material.map && c.material.transparent) c.material.clippingPlanes = [cut]; });
  A.cellMesh.material.color.setRGB(0.95, 0.82, 0.6); A.cellMesh.material.emissive = new THREE.Color(0.25, 0.18, 0.08);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.7, uVignette: 0.8 }),
    update(t) {
      A.spin(t, 300);
      const a = 1.25 - t * 0.05, k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(Math.cos(a) * (330 - 60 * k), 40 - 20 * k, Math.sin(a) * (330 - 60 * k)), V3(0, -4, 0), { focal: 28, t });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HD2: hydrogen and helium – a spark, and one cell bursts into flame (14 s) ----------------
export async function HD2(ctx) {
  const scene = studio(ctx);
  const cellM = (c, key) => lit(c, 0.6, 0, key, { transparent: true, opacity: 0.75, emissive: new THREE.Color(...c).multiplyScalar(0.25) });
  const h2 = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), cellM([0.9, 0.62, 0.45], 'hd2a')); h2.position.set(-16, 12, 0); scene.add(h2);
  const he = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), cellM([0.55, 0.72, 0.9], 'hd2b')); he.position.set(16, 12, 0); scene.add(he);
  const floorM = lit([0.06, 0.06, 0.07], 0.4, 0.2, 'hd2floor'); const fl = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), floorM); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const rnd = mulberry32(7), list = [];
  for (let i = 0; i < 26; i++) { const a = rnd() * Math.PI * 2, r = rnd() * 7; list.push({ pos: [-16 + Math.cos(a) * r, 4 + rnd() * 10, Math.sin(a) * r], w: 8 + rnd() * 8, h: 14 + rnd() * 16, seed: rnd() * 30, gain: 0, born: -1e3 }); }
  const F = new Flames(ctx, list, { layer: 2 }); scene.add(F.mesh);
  const fl1 = new THREE.PointLight(new THREE.Color(1, 0.55, 0.2), 0, 300, 1.6); fl1.position.set(-16, 14, 6); scene.add(fl1);
  const spark = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(12, 14, 20) })); scene.add(spark);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, look: Object.assign({}, LOOK, { uLookSat: 0.8, uVignette: 0.8, uBloom: 0.25, uHalation: 0.3 }),
    update(t) {
      const ig = 5.0, k = smoothstep(ig, ig + 0.8, t);
      spark.visible = t > ig - 0.6 && t < ig + 0.1; spark.position.set(-16 + 12 * (1 - smoothstep(ig - 0.6, ig, t)), 3, 9);
      h2.scale.setScalar(1 + 0.15 * k); h2.material.opacity = 0.75 * (1 - k); h2.visible = k < 0.99;
      list.forEach((f, i) => { F.aSize.setZ(i, k * (1.6 * Math.exp(-Math.max(0, t - ig) / 2.5) + 0.3)); }); F.aSize.needsUpdate = true;
      fl1.intensity = 2e4 * k * (0.9 + 0.2 * fbm1(t * 6, 3, 2)) * (0.4 + Math.exp(-Math.max(0, t - ig) / 2.5));
      const c = easeInOutSine(t / 14);
      placeCamera(camera, ctx, V3(-6 + 12 * c, 16, 78 - 14 * c), V3(0, 13, 0), { focal: 30, shake: t > ig ? 0.15 : 0.03, shakeFreq: 0.5, t, seed: 3207 });
      return dcam(ctx, camera) || {};
    } };
}
// ---------------- HD3: the helium plant in Texas (14 s) ----------------
export async function HD3(ctx) {
  const scene = new THREE.Scene(); const sun = sunDir(220, 40);
  sky(ctx, scene, { sun, sky: Object.assign({}, MARCH_SKY, { uCloudCover: 0.2, uHorizon: [0.7, 0.66, 0.6] }), fog: 0.0003, fogColor: [0.72, 0.66, 0.58], extent: 200 });
  ground(scene, { color: [0.45, 0.36, 0.25] });
  const tank = lit([0.75, 0.74, 0.72], 0.5, 0.4, 'hd3tank'), pipe = lit([0.35, 0.34, 0.33], 0.6, 0.5, 'hd3pipe'), brick = lit([0.45, 0.3, 0.22], 0.9, 0, 'hd3brick');
  for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 18, 24), tank); c.position.set(-60 + i * 22, 9, -40); c.castShadow = true; scene.add(c); }
  for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(8, 24, 16), tank); s.position.set(-40 + i * 25, 10, 10); s.castShadow = true; scene.add(s); }
  const bld = new THREE.Mesh(new THREE.BoxGeometry(40, 12, 20), brick); bld.position.set(60, 6, -10); bld.castShadow = true; scene.add(bld);
  const stack = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2, 35, 12), brick); stack.position.set(75, 17, -15); scene.add(stack);
  for (let i = 0; i < 8; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 120, 8), pipe); p.rotation.z = Math.PI / 2; p.position.set(0, 2 + i * 0.9, -70 - i * 1.2); scene.add(p); }
  // the fence
  const post = lit([0.4, 0.38, 0.35], 0.6, 0.5, 'hd3post'), wire = new THREE.MeshBasicMaterial({ color: 0x444444, transparent: true, opacity: 0.35 });
  for (let x = -120; x <= 120; x += 4) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 5), post); p.position.set(x, 1.3, 70); scene.add(p); }
  const wf = new THREE.Mesh(new THREE.PlaneGeometry(240, 2.4, 1, 1), wire); wf.position.set(0, 1.3, 70); scene.add(wf);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.3, 20000);
  return { scene, camera, look: Object.assign({}, SEPIA, { uLookSat: 0.5 }),
    update(t) {
      const k = easeInOutSine(t / 14);
      placeCamera(camera, ctx, V3(-30 + 40 * k, 1.7, 80), V3(-10 + 30 * k, 9, 0), { focal: 26, shake: 0.06, shakeFreq: 0.3, t, seed: 3208 });
      return dcam(ctx, camera) || {};
    } };
}
