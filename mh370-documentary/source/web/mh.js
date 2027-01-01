// MH370 – THE PLANE THAT VANISHED – all shots (16 s each)
import * as THREE from 'three';
import { ATM } from './lib/atmos.js';
import * as S from './lib/sahara.js';
import * as D from './lib/dino.js';
import * as M from './lib/mh.js';
import { move, baseWorld, palms } from './lib/krakatoa.js';
import { makeWalkers } from './lib/pmprops.js';
import { dcam } from './pomp1.js';
const { V3, world, look, smoothstep, lerp, clamp, mulberry32, fbm, lit } = S;
const ret = (ctx, camera, o = {}) => dcam(ctx, camera) || o;
const yawTo = (from, to) => Math.atan2(from.z, from.x) - Math.atan2(to.z, to.x);
const NIGHT = (o = {}) => look('snight', Object.assign({ uExposure: 1.7, uBloom: 0.2 }, o));

// ---------- helpers ----------
// night above the clouds: stars, a bright moon, a cloud deck far below
function aloft(ctx, mode = 'snight', o = {}) {
  const W = baseWorld(ctx, mode, Object.assign({ sea: false, far: 90000, center: V3(0, 0, 0), extent: 120 }, o)); const night = mode === 'snight';
  if (night) { S.stars(W.scene, { n: 6000 }); W.sun.intensity = o.moon ?? 1.3; W.lights.hemi.intensity = 0.42; }
  ATM.uFogDensity.value = night ? 0.000012 : 0.0000025; ATM.uFogHeight.value = 6000;
  if (o.deck !== false) W.deck = M.cloudDeck(W.scene, Object.assign({ y: -900, col: night ? [0.2, 0.235, 0.34] : [0.92, 0.93, 0.96], key: 'mhcloud' + mode }, o.deckO || {}));
  return W;
}
function nightSea(ctx, o = {}) {
  const W = baseWorld(ctx, 'snight', Object.assign({ far: 90000, chop: 0.5, extent: 200 }, o)); S.stars(W.scene, { n: 6000 }); W.sun.intensity = o.moon ?? 0.7; W.lights.hemi.intensity = 0.45;
  const U = W.ocean.uniforms; U.uDeep.value.setRGB(0.004, 0.008, 0.016); U.uShallow.value.setRGB(0.012, 0.02, 0.03); U.uSkyRef.value.setRGB(0.08, 0.1, 0.16); return W;
}
// the deep sea floor: black water, a little light from above, marine snow
function deep(ctx, o = {}) {
  const bg = o.bg || [0.004, 0.022, 0.036], W = baseWorld(ctx, 'day', { sea: false, far: 2500, center: o.center || V3(0, 0, 0), extent: o.extent || 60, skyO: { uZenith: bg, uHorizon: bg, uDawn: [0, 0, 0], uCloudBright: bg, uCloudShade: bg, uSunCol: [0, 0, 0], uSunDisk: 0 } });
  ATM.uFogColor.value.setRGB(...bg); ATM.uFogDensity.value = o.fog ?? 0.012; ATM.uFogHeight.value = 1e6; ATM.uGlowCol.value.setRGB(0, 0, 0);
  W.sun.color.setRGB(0.45, 0.75, 1.0); W.sun.intensity = (o.sun ?? 0.25) * 4.5; W.lights.hemi.intensity = (o.hemi ?? 0.35) * 2.2;
  const hf = o.hf || M.bedH; W.hf = hf; W.scene.add(S.makeTerrain(hf, o.cf || M.bedC, { size: o.size || 1600, seg: o.seg || 420, cx: W.scene.position.x, cz: 0, key: o.key || 'mhbed' }));
  const rnd = mulberry32(21), c = o.center || V3(0, 0, 0), sn = []; for (let i = 0; i < 900; i++) sn.push({ p: V3(c.x + (rnd() - 0.5) * 160, c.y + (rnd() - 0.3) * 50, c.z + (rnd() - 0.5) * 160), c: [0.25, 0.3, 0.34], s: 1.6 }); W.snow = M.dots(sn, W.scene);
  return W;
}
function spot(scene, I = 900, ang = 0.5, dist = 120) { const l = new THREE.SpotLight(new THREE.Color(0.85, 0.95, 1.0), I, dist, ang, 0.6, 1.6); scene.add(l); scene.add(l.target); l.aim = (p, q) => { l.position.copy(p); l.target.position.copy(q); l.target.updateMatrixWorld(); }; return l; }
// fly the jet: position, heading (yaw about y, 0 = +x), pitch (nose up +), bank (left wing down +)
function fly(jet, p, yaw = 0, pitch = 0, bank = 0) { jet.position.copy(p); jet.rotation.set(0, 0, 0); jet.rotateY(yaw); jet.rotateZ(pitch); jet.rotateX(-bank); }
const fwd = (yaw) => V3(Math.cos(yaw), 0, -Math.sin(yaw));

// ---------- the airport at night ----------
function airport(ctx) {
  const W = world(ctx, 'snight', () => 0, (x, z) => { const v = 0.8 + 0.4 * fbm(x / 30, z / 30, 3), rw = Math.abs(z - 160) < 30, ap = z < 90; return rw ? [0.05 * v, 0.05 * v, 0.055 * v] : ap ? [0.075 * v, 0.075 * v, 0.08 * v] : [0.035 * v, 0.06 * v, 0.03 * v]; }, { center: V3(0, 6, 0), extent: 110, size: 9000, seg: 300, key: 'mhapt', far: 60000 });
  const { scene } = W; S.stars(scene, { n: 5000 }); W.sun.intensity = 0.55; W.lights.hemi.intensity = 0.55;
  const wall = lit([0.3, 0.31, 0.34], 0.7, 0.1, 'mhterm'), glassM = M.basic([1.5, 1.25, 0.8]), g = new THREE.Group(); scene.add(g);
  g.add(M.box(wall, 420, 16, 40, -40, 8, -75)); g.add(M.box(M.basic([1.2, 1.05, 0.75]), 400, 5, 0.4, -40, 9, -54.7)); g.add(M.box(wall, 430, 1.6, 46, -40, 16.8, -75));
  for (let i = 0; i < 5; i++) { g.add(M.box(wall, 5, 4, 30, -200 + i * 80, 6.5, -42)); g.add(M.box(glassM, 5.2, 1.2, 28, -200 + i * 80, 7.2, -42)); }
  const tw = M.cyl(wall, 3, 4, 60, 190, 30, -110); g.add(tw); g.add(M.cyl(M.basic([0.5, 1.3, 1.2]), 7, 5.5, 5, 190, 62, -110)); g.add(M.cyl(wall, 7.5, 7.5, 1.2, 190, 65, -110));
  const L = [], rnd = mulberry32(3);
  for (let x = -2400; x <= 2400; x += 60) { L.push({ p: V3(x, 0.6, 131), c: [3, 2.8, 2.2], s: 2.4 }, { p: V3(x, 0.6, 189), c: [3, 2.8, 2.2] }); if (x % 120 === 0) L.push({ p: V3(x, 0.4, 160), c: [2.4, 2.4, 2.6] }); }
  for (let x = -1500; x <= 1500; x += 45) L.push({ p: V3(x, 0.5, 96), c: [0.2, 0.5, 3.2] }, { p: V3(x, 0.5, 106), c: [0.2, 0.5, 3.2] });
  for (let i = 0; i < 8; i++) { const x = -260 + i * 70; M.bar(g, V3(x, 0, -48), V3(x, 26, -48), 0.3, wall); L.push({ p: V3(x, 26.5, -47), c: [9, 8, 6] }, { p: V3(x + 1.5, 26.5, -47), c: [9, 8, 6] }); }
  for (let i = 0; i < 500; i++) L.push({ p: V3(-4000 + rnd() * 8000, 2 + rnd() * 20, -600 - rnd() * 2500), c: rnd() < 0.7 ? [1.6, 1.1, 0.5] : [1.3, 1.4, 1.6] });
  W.dots = M.dots(L, scene);
  for (const [x, z] of [[-30, -20], [40, -20], [-100, -20]]) { const pl = new THREE.PointLight(new THREE.Color(1, 0.9, 0.7), 1300, 240, 1.6); pl.position.set(x, 27, z - 26); scene.add(pl); }
  return W;
}
function gear(jet) { const dk = lit([0.05, 0.05, 0.06], 0.6, 0.3, 'mhgear'); const G = new THREE.Group(); for (const [x, z] of [[21, 0], [-3, 5.4], [-3, -5.4]]) { M.bar(G, V3(x, -3, z), V3(x, -5.6, z), 0.22, dk); const w = M.cyl(dk, 0.75, 0.75, x > 0 ? 0.7 : 1.6, x, -5.6, z, 14); w.rotation.x = Math.PI / 2; G.add(w); } jet.add(G); return G; }
export async function MA1(ctx) {   // Kuala Lumpur, just after midnight: the aircraft at its gate
  const W = airport(ctx), { scene, camera } = W, jet = M.makeJet({}); gear(jet); scene.add(jet); fly(jet, V3(0, 6.35, -6), Math.PI / 2 + 0.0);
  const tug = M.box(lit([0.8, 0.6, 0.1], 0.6, 0.2, 'mhtug'), 5, 2, 2.6, 6, 1, 30); scene.add(tug);
  return { scene, camera, look: NIGHT({ uExposure: 1.5 }),
    update(t) { jet.lights(t); W.dots.tick(t); move(camera, ctx, t, 16, V3(74, 3.2, 62), V3(52, 4.5, 74), V3(0, 7, -4), V3(-4, 8, -8), { focal: 30, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function MA2(ctx) {   // 00:42 – take-off
  const W = airport(ctx), { scene, camera } = W, jet = M.makeJet({}), G = gear(jet); scene.add(jet);
  const land = M.dots([{ p: V3(22, -3.5, 0), c: [14, 13, 11], s: 5 }, { p: V3(4, -2, 4), c: [12, 11, 9] }, { p: V3(4, -2, -4), c: [12, 11, 9] }], jet);
  return { scene, camera, look: NIGHT({ uExposure: 1.5 }),
    update(t) { const x = -520 + 40 * t + 2.6 * t * t, rot = smoothstep(7.5, 10.5, t), up = Math.max(0, t - 9.3), y = 6.35 + 0.9 * up * up + 2.2 * up; fly(jet, V3(x, y, 160), 0, 0.2 * rot + 0.04 * smoothstep(10, 14, t)); jet.lights(t); land.tick(t); W.dots.tick(t);
      move(camera, ctx, 0, 1, V3(40 + 4 * t, 2.2, 232), V3(0, 0, 0), jet.position.clone().add(V3(10, 2, 0)), V3(0, 0, 0), { focal: 34 + t, t, shake: 0.12 + 0.3 * smoothstep(60, 0, Math.abs(x - 40 - 4 * t)) }); return ret(ctx, camera); } };
}
export async function MA3(ctx) {   // climbing out through the cloud into moonlight
  const W = aloft(ctx, 'snight', { deckO: { y: -260, amp: 240 } }), { scene, camera } = W, jet = M.makeJet({}); scene.add(jet);
  return { scene, camera, look: NIGHT(),
    update(t) { const p = V3(-1700 + 215 * t, -330 + 36 * t, 0); fly(jet, p, 0, 0.14); jet.lights(t); move(camera, ctx, 0, 1, p.clone().add(V3(190 - 6 * t, 60 + 2 * t, 240 - 5 * t)), V3(0, 0, 0), p.clone().add(V3(10, 0, 0)), V3(0, 0, 0), { focal: 40, t, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function MA4(ctx) {   // cruise: 35,000 feet, a quiet night above the clouds
  const W = aloft(ctx), { scene, camera } = W, jet = M.makeJet({}); scene.add(jet);
  return { scene, camera, look: NIGHT(),
    update(t) { const p = V3(-2000 + 245 * t, 0, 0); fly(jet, p, 0, 0.035); jet.lights(t); const cp = V3(-2000 + 245 * t + 150 - 17 * t, 16 + 1.5 * t, 130 - 3.5 * t); move(camera, ctx, 0, 1, cp, V3(0, 0, 0), p.clone().add(V3(6, 1, 0)), V3(0, 0, 0), { focal: 36, t, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function MA5(ctx) {   // close: the lit cabin windows and the flight deck
  const W = aloft(ctx), { scene, camera } = W, jet = M.makeJet({}); scene.add(jet);
  return { scene, camera, look: NIGHT(),
    update(t) { const p = V3(245 * t, 0, 0); fly(jet, p, 0, 0.035); jet.lights(t); move(camera, ctx, 0, 1, p.clone().add(V3(52 - 2.2 * t, 5 + 0.2 * t, 30 - 0.7 * t)), V3(0, 0, 0), p.clone().add(V3(20 - 1.2 * t, 1, 0)), V3(0, 0, 0), { focal: 50, t, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function MA6(ctx) {   // far below: a small light crossing a dark sea
  const W = nightSea(ctx, { center: V3(0, 800, 0), far: 120000 }), { scene, camera } = W, jet = M.makeJet({}); scene.add(jet);
  return { scene, camera, look: NIGHT({ uExposure: 1.9 }),
    update(t) { const p = V3(-1500 + 240 * t, 2600, -400 + 30 * t); fly(jet, p, -0.12, 0.03); jet.lights(t); move(camera, ctx, t, 16, V3(900, 3900, 2600), V3(1500, 4100, 2300), p, p, { focal: 70, shake: 0.05 }); return ret(ctx, camera); } };
}

// ---------- the control room ----------
function radarTex() { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1024; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.cv = cv; t.g = cv.getContext('2d'); return t; }
function drawRadar(T, t, lost) {
  const g = T.g, W = 1024; g.fillStyle = '#02100e'; g.fillRect(0, 0, W, W); g.strokeStyle = 'rgba(40,150,120,0.5)'; g.lineWidth = 2;
  for (let r = 120; r <= 480; r += 120) { g.beginPath(); g.arc(512, 512, r, 0, 6.283); g.stroke(); } for (let a = 0; a < 6; a++) { g.beginPath(); g.moveTo(512, 512); g.lineTo(512 + 500 * Math.cos(a * 1.047), 512 + 500 * Math.sin(a * 1.047)); g.stroke(); }
  g.strokeStyle = 'rgba(60,170,140,0.75)'; g.lineWidth = 3; g.beginPath(); [[60, 700], [200, 640], [300, 520], [330, 380], [300, 250], [360, 120], [330, 40]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
  g.setLineDash([14, 12]); g.strokeStyle = 'rgba(90,150,200,0.7)'; g.beginPath(); g.moveTo(1000, 180); g.lineTo(620, 330); g.lineTo(560, 900); g.stroke(); g.setLineDash([]);
  const sw = t * 1.3; const gr = g.createConicGradient ? g.createConicGradient(sw, 512, 512) : null; if (gr) { gr.addColorStop(0, 'rgba(80,255,190,0.0)'); gr.addColorStop(0.85, 'rgba(80,255,190,0.0)'); gr.addColorStop(1, 'rgba(80,255,190,0.28)'); g.fillStyle = gr; g.beginPath(); g.arc(512, 512, 500, 0, 6.283); g.fill(); }
  g.font = 'bold 22px monospace';
  const blip = (x, y, id, fl, col = '#7dffc8') => { g.fillStyle = col; g.fillRect(x - 5, y - 5, 10, 10); g.strokeStyle = col; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + 6, y - 6); g.lineTo(x + 30, y - 26); g.stroke(); g.fillText(id, x + 34, y - 30); g.fillText(fl, x + 34, y - 8); };
  blip(260 + 6 * t, 820 - 5 * t, 'SIA318', '370'); blip(820 - 9 * t, 640 + 2 * t, 'CES539', '340'); blip(180 + 3 * t, 300 + 7 * t, 'AXM204', '300');
  const k = Math.min(t, lost), x = 440 + 13 * k, y = 600 - 20 * k;
  if (t < lost) blip(x, y, 'MAS370', '350', '#ffe08a'); else { const a = Math.max(0, 1 - (t - lost) / 1.2) * (Math.sin(t * 20) > 0 ? 1 : 0.3); g.strokeStyle = `rgba(255,224,138,${a})`; g.lineWidth = 2; g.strokeRect(x - 9, y - 9, 18, 18); }
  g.fillStyle = 'rgba(120,220,180,0.8)'; g.fillText('IGARI', 630, 322); g.fillRect(616, 326, 8, 8); T.needsUpdate = true;
}
export async function MB1(ctx) {   // air traffic control: the label MAS370 vanishes from the screen
  const W = baseWorld(ctx, 'snight', { sea: false, far: 400, center: V3(0, 1, 0), extent: 8 }), { scene, camera } = W; W.sun.intensity = 0; W.lights.hemi.intensity = 0.25; ATM.uFogDensity.value = 0;
  const dk = lit([0.05, 0.055, 0.06], 0.7, 0.2, 'mhroom'), T = radarTex(), scr = new THREE.Mesh(new THREE.CircleGeometry(0.62, 64), new THREE.MeshBasicMaterial({ map: T, fog: false, color: new THREE.Color(1.5, 1.5, 1.5) })); scr.position.set(0, 1.35, -1.2); scr.rotation.x = -0.25; scene.add(scr);
  scene.add(M.box(dk, 9, 4, 0.2, 0, 2, -2.2)); scene.add(M.box(dk, 9, 0.2, 9, 0, 0, 1)); scene.add(M.box(dk, 5, 0.9, 1.4, 0, 0.45, -1.1)); const bez = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.72, 64), dk); bez.position.copy(scr.position); bez.rotation.x = -0.25; scene.add(bez);
  for (const x of [-1.5, 1.5]) { const s2 = M.box(M.basic([0.012, 0.06, 0.055]), 0.9, 0.6, 0.03, x, 1.3, -1.25); s2.rotation.x = -0.25; s2.rotation.y = -x * 0.25; scene.add(s2); }
  const p = M.makePerson(); p.position.set(0.05, -0.1, 0.25); p.rotation.y = Math.PI / 2; scene.add(p); const gl = new THREE.PointLight(new THREE.Color(0.3, 1, 0.8), 1.2, 6, 1.5); gl.position.set(0, 1.4, -0.7); scene.add(gl);
  return { scene, camera, look: NIGHT({ uExposure: 1.3, uBloom: 0.25, uVignette: 0.7 }),
    update(t) { drawRadar(T, t, 9.2); gl.intensity = 1.2; move(camera, ctx, t, 16, V3(0.9, 1.75, 2.3), V3(0.35, 1.6, 1.25), V3(0, 1.3, -1.2), V3(0.05, 1.36, -1.2), { focal: 32, shake: 0.03 }); return ret(ctx, camera); } };
}
export async function MB2(ctx) {   // a military radar turning in the night
  const hf = (x, z) => 40 * Math.exp(-((x / 260) ** 2 + (z / 260) ** 2)) + 14 * fbm(x / 500, z / 500, 3), W = world(ctx, 'snight', hf, (x, z) => { const v = 0.6 + 0.6 * fbm(x / 50, z / 50, 3); return [0.07 * v, 0.1 * v, 0.06 * v]; }, { center: V3(0, 45, 0), extent: 60, size: 16000, seg: 380, key: 'mhradar' }), { scene, camera } = W; S.stars(scene, { n: 7000 }); W.sun.intensity = 0.7; W.lights.hemi.intensity = 0.5;
  const y = hf(0, 0), r = M.makeDish(14, { radar: true }); r.position.set(0, y, 0); scene.add(r); const rl = new THREE.PointLight(new THREE.Color(1, 0.8, 0.5), 260, 60, 1.6); rl.position.set(10, y + 6, 12); scene.add(rl); const con = lit([0.3, 0.32, 0.3], 0.8, 0.1, 'mhcon'); scene.add(M.box(con, 7, 3, 5, -12, hf(-12, -4) + 1.5, -4)); scene.add(M.box(con, 5, 2.6, 4, 14, hf(14, 6) + 1.3, 6));
  const L = M.dots([{ p: V3(0, y + 11.7, 0), c: [5, 0.2, 0.1], f: (t) => 0.6 + 0.4 * Math.sin(t * 3), s: 3.5 }, { p: V3(16.6, hf(14, 6) + 2, 7), c: [3, 2.4, 1.2] }], scene);
  return { scene, camera, look: NIGHT(),
    update(t) { r.head.rotation.y = t * 1.05; L.tick(t); move(camera, ctx, t, 16, V3(30, y + 2.2, 26), V3(22, y + 3.5, 32), V3(0, y + 10.5, 0), V3(0, y + 11.5, 0), { focal: 28, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function MB3(ctx) {   // the turn back: a hard left turn in the dark
  const W = aloft(ctx), { scene, camera } = W, jet = M.makeJet({}); scene.add(jet); const R = 5200;
  return { scene, camera, look: NIGHT(),
    update(t) { const k = smoothstep(2, 6, t) * (1 - smoothstep(13.5, 17, t)), a = 0.02 * t + 0.105 * Math.max(0, t - 3) * smoothstep(2, 6, t); const p = V3(R * Math.sin(a) - 600, 0, -R * (1 - Math.cos(a))); fly(jet, p, a, 0.03, 0.5 * k); jet.lights(t);
      const back = fwd(a).multiplyScalar(-190 + 3 * t), side = V3(Math.sin(a), 0, Math.cos(a)).multiplyScalar(70); move(camera, ctx, 0, 1, p.clone().add(back).add(side).add(V3(0, 46 + t, 0)), V3(0, 0, 0), p.clone().add(fwd(a).multiplyScalar(30)), V3(0, 0, 0), { focal: 34, t, shake: 0.1 }); return ret(ctx, camera); } };
}
export async function MB4(ctx) {   // back across the peninsula: the lights of Penang slide beneath
  const hf = (x, z) => { const isl = 260 * Math.exp(-(((x - 600) / 2600) ** 2 + ((z + 400) / 3600) ** 2)) * (0.5 + fbm(x / 900, z / 900, 3)), main = smoothstep(5200, 8200, x + 1400 * fbm(z / 5000, 3.3, 2)) * (30 + 200 * fbm(x / 2500, z / 2500, 3)); return Math.max(isl - 28, main - 6, -30); };
  const W = world(ctx, 'snight', hf, (x, z, h) => { const v = 0.6 + 0.5 * fbm(x / 300, z / 300, 3); return [0.04 * v, 0.06 * v, 0.045 * v]; }, { center: V3(0, 3000, 0), extent: 150, size: 60000, seg: 520, sea: true, key: 'mhpen', far: 120000, water: [[0.004, 0.008, 0.016], [0.012, 0.02, 0.03], [0.08, 0.1, 0.16]] }), { scene, camera } = W; S.stars(scene, { n: 5000 }); W.sun.intensity = 0.6; W.lights.hemi.intensity = 0.4;
  const rnd = mulberry32(12), L = []; for (let i = 0; i < 60000 && L.length < 5200; i++) { const x = -3000 + rnd() * 16000, z = -9000 + rnd() * 18000, h = hf(x, z); if (h < 2 || h > 90) continue; const city = Math.exp(-(((x - 2300) / 900) ** 2 + ((z + 300) / 1500) ** 2)) + 0.8 * Math.exp(-(((x - 7600) / 800) ** 2 + ((z - 600) / 2600) ** 2)) + 0.12; if (rnd() > city) continue; L.push({ p: V3(x, h + 6, z), c: rnd() < 0.75 ? [1.9, 1.25, 0.5] : [1.5, 1.6, 1.9], s: 2.0 }); }
  const lights = M.dots(L, scene), jet = M.makeJet({}); scene.add(jet);
  return { scene, camera, look: NIGHT({ uExposure: 1.8 }),
    update(t) { const p = V3(5200 - 235 * t, 3000, -900 + 40 * t), yaw = Math.PI - 0.17; fly(jet, p, yaw, 0.03); jet.lights(t); move(camera, ctx, 0, 1, p.clone().add(V3(150 + 4 * t, 120 + 3 * t, -130)), V3(0, 0, 0), p.clone().add(V3(-40, -14, 10)), V3(0, 0, 0), { focal: 30, t, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function MB5(ctx) {   // 02:22 – out over the sea, beyond the last radar
  const W = nightSea(ctx, { center: V3(0, 20, 0), far: 120000 }), { scene, camera } = W, jet = M.makeJet({}); scene.add(jet);
  return { scene, camera, look: NIGHT({ uExposure: 1.9 }),
    update(t) { const p = V3(-300 + 230 * t, 900 + 6 * t, -120 - 60 * t); fly(jet, p, 0.25, 0.03); jet.lights(t); move(camera, ctx, t, 16, V3(-80, 5, 60), V3(-60, 7, 40), p, p, { focal: 40 + 2.5 * t, shake: 0.06 }); return ret(ctx, camera); } };
}

// ---------- the sea ----------
export async function MC1(ctx) {   // dawn over an empty sea
  const W = baseWorld(ctx, 'dawn', { center: V3(0, 5, 0), extent: 200, chop: 0.55, far: 90000 }), { scene, camera } = W; const sd = V3(W.sunDir.x, 0, W.sunDir.z).normalize();
  return { scene, camera, look: S.look('sdawn', { uExposure: 1.0 }),
    update(t) { const c = V3(0, 6 + 0.5 * t, 0); move(camera, ctx, t, 16, c, c.clone().addScaledVector(sd, 30), sd.clone().multiplyScalar(4000).setY(160), sd.clone().multiplyScalar(4000).setY(260), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function MC2(ctx) {   // the first search: ships and aircraft over the South China Sea
  const W = baseWorld(ctx, 'day', { center: V3(0, 10, 0), extent: 260, chop: 0.6, far: 90000 }), { scene, camera } = W;
  const a = M.makeShip({ hull: [0.42, 0.44, 0.47], top: [0.5, 0.52, 0.55] }), b = M.makeShip({ L: 64, hull: [0.8, 0.8, 0.78], top: [0.85, 0.85, 0.83] }), pl = M.makeJet({ night: false }); pl.scale.setScalar(0.5); scene.add(a, b, pl);
  return { scene, camera, look: look('day'),
    update(t) { a.ride(t, V3(-40 + 4.5 * t, 0, 0), 0); b.ride(t + 3, V3(260 + 3 * t, 0, -420), 0.3); fly(pl, V3(900 - 95 * t, 150, -300 + 6 * t), Math.PI + 0.06, 0.02, 0.05 * Math.sin(t * 0.4));
      move(camera, ctx, t, 16, V3(70, 7, 92), V3(96, 11, 74), V3(-30, 10, -10), V3(34, 12, -20), { focal: 30, shake: 0.12 }); return ret(ctx, camera); } };
}

// ---------- the satellite ----------
async function orbit(ctx, { sun = [70, 10], sunYaw = 0.75 } = {}) {
  const W = D.space(ctx, { sun, far: 700000, extent: 60 }), e = await M.earth(6371); e.setSun(W.sunDir); W.scene.add(e); W.earth = e;
  e.rotation.y = yawTo(M.lonlat(64.5, 0, 1), W.side(sunYaw)); e.updateMatrixWorld(); W.at = (lon, lat, h = 0) => e.at(lon, lat, h).applyAxisAngle(V3(0, 1, 0), e.rotation.y);
  return W;
}
export async function MD1(ctx) {   // 36,000 km up: a communications satellite above the Indian Ocean
  const W = await orbit(ctx), { scene, camera } = W, P = W.at(64.5, 0, 35786), sat = M.makeSat(); sat.position.copy(P); scene.add(sat); const out = P.clone().normalize(), side = V3(0, 1, 0).cross(out).normalize(); sat.lookAt(0, 0, 0); sat.rotateY(-Math.PI / 2);
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.12, uVignette: 0.5 }),
    update(t) { W.earth.clouds.rotation.y = 0.002 * t; move(camera, ctx, t, 16, P.clone().addScaledVector(out, 60).addScaledVector(side, 20).add(V3(0, 9, 0)), P.clone().addScaledVector(out, 46).addScaledVector(side, 11).add(V3(0, 15, 0)), P.clone().addScaledVector(out, -40).addScaledVector(side, 4), P.clone().addScaledVector(out, -54).addScaledVector(side, -1), { focal: 30, shake: 0.02 }); return ret(ctx, camera); } };
}
export async function MD2(ctx) {   // the ground station: a dish listening to the satellite
  const hf = (x, z) => 6 * fbm(x / 900, z / 900, 3), W = world(ctx, 'sdusk', hf, (x, z) => { const v = 0.7 + 0.5 * fbm(x / 60, z / 60, 3); return [0.34 * v, 0.24 * v, 0.14 * v]; }, { center: V3(0, 10, 0), extent: 60, size: 20000, seg: 360, key: 'mhgs' }), { scene, camera } = W;
  const d = M.makeDish(13), d2 = M.makeDish(8); d.position.set(0, hf(0, 0), 0); d2.position.set(-26, hf(-26, -14), -14); d.head.rotation.y = 0.5; d2.head.rotation.y = 0.5; scene.add(d, d2);
  const con = lit([0.7, 0.68, 0.62], 0.8, 0.1, 'mhgsb'); scene.add(M.box(con, 16, 4, 9, 18, hf(18, -8) + 2, -8)); scene.add(S.tufts(hf, [-60, 60, -60, 60], 6000, { tint: [0.4, 0.33, 0.14], h: 0.6, minY: -9 }));
  return { scene, camera, look: look('sdusk'),
    update(t) { const a = 0.9 + 0.035 * t; move(camera, ctx, 0, 1, V3(Math.sin(a) * 34, hf(0, 0) + 2 + 0.25 * t, Math.cos(a) * 34), V3(0, 0, 0), V3(0, hf(0, 0) + 8.5, 0), V3(0, 0, 0), { focal: 28, t, shake: 0.05 }); return ret(ctx, camera); } };
}
const ARCS = [31.1, 29.4, 30.5, 33.5, 37.8, 44.0, 44.6];
const PATH = [[101.7, 2.7], [103.6, 6.9], [102.2, 6.2], [100.3, 5.4], [98.4, 6.0], [96.2, 6.7], [95.0, 6.3], [94.2, 3.5], [93.9, -4], [93.6, -14], [93.0, -24], [92.4, -32], [92.0, -36.5]];
export async function MD3(ctx) {   // the seven arcs: each handshake puts the aircraft somewhere on a ring
  const W = await orbit(ctx, { sunYaw: 0.35 }), { scene, camera } = W, e = W.earth, R = 6371; e.clouds.material.opacity = 0.5;
  const rings = ARCS.map((a, i) => M.geoRing(e, 64.5, 0, a * Math.PI / 180, R + 18 + i, i === 6 ? [4, 1.6, 0.3] : [0.4, 2.2, 3.2], i === 6 ? 26 : 13, 0.17, -0.17));
  const path = M.geoLine(e, PATH, R + 30, [4, 3.4, 1.2], 16), sub = new THREE.Mesh(new THREE.SphereGeometry(60, 16, 12), M.basic([3, 3, 3])); sub.position.copy(e.at(64.5, 0, 20)); e.add(sub);
  const P = W.at(64.5, 0, 35786), tgt = W.at(86, -8), up = P.clone().normalize();
  return { scene, camera, look: look('snight', { uExposure: 1.05, uBloom: 0.18, uVignette: 0.5 }),
    update(t) { rings.forEach((r, i) => r.draw(smoothstep(1 + i * 1.5, 2.2 + i * 1.5, t))); path.draw(smoothstep(0.5, 12.5, t)); e.clouds.rotation.y = 0.001 * t;
      move(camera, ctx, t, 16, W.at(78, 4, 26000), W.at(84, -8, 17000), tgt, W.at(88, -14), { focal: 30, shake: 0.02 }); return ret(ctx, camera); } };
}

// ---------- the last hours ----------
export async function ME1(ctx) {   // south, into the dawn: hour after hour over open ocean
  const W = baseWorld(ctx, 'dawn', { center: V3(0, 900, 0), extent: 150, chop: 0.5, far: 120000 }), { scene, camera } = W, jet = M.makeJet({ night: false }); scene.add(jet);
  const sd = V3(W.sunDir.x, 0, W.sunDir.z).normalize(), dir = V3(-sd.z, 0, sd.x), yaw = Math.atan2(-dir.z, dir.x);   // flying with the sun on the left
  return { scene, camera, look: S.look('sdawn', { uExposure: 1.0 }),
    update(t) { const p = dir.clone().multiplyScalar(240 * t).setY(900); fly(jet, p, yaw, 0.03); move(camera, ctx, 0, 1, p.clone().addScaledVector(sd, -(210 - 5 * t)).addScaledVector(dir, 40 - 6 * t).add(V3(0, 12 + t, 0)), V3(0, 0, 0), p.clone().addScaledVector(dir, 8), V3(0, 0, 0), { focal: 40, t, shake: 0.07 }); return ret(ctx, camera); } };
}
export async function ME2(ctx) {   // daylight: the aircraft flies on, straight and level
  const W = aloft(ctx, 'day', { deckO: { y: -1400, amp: 300 } }), { scene, camera } = W, jet = M.makeJet({ night: false }); scene.add(jet);
  return { scene, camera, look: look('day'),
    update(t) { const p = V3(240 * t, 0, 0); fly(jet, p, 0, 0.03); move(camera, ctx, 0, 1, p.clone().add(V3(-260 + 9 * t, 70 - t, 200 - 4 * t)), V3(0, 0, 0), p.clone().add(V3(10, 0, 0)), V3(0, 0, 0), { focal: 46, t, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function ME3(ctx) {   // 08:19 – out of fuel: the aircraft sinks toward the cloud
  const W = aloft(ctx, 'day', { deckO: { y: -620, amp: 260 } }), { scene, camera } = W, jet = M.makeJet({ night: false }); scene.add(jet);
  return { scene, camera, look: look('day', { uExposure: 0.95, uLookSat: 0.9 }),
    update(t) { const d = smoothstep(2, 14, t), p = V3(210 * t, -4 * t - 12 * t * d, 0); fly(jet, p, 0, -0.03 - 0.1 * d, 0.1 * d); move(camera, ctx, 0, 1, V3(210 * t + 60 - 5 * t, p.y + 30, 340 - 4 * t), V3(0, 0, 0), p.clone().add(V3(10, -20, 0)), V3(0, 0, 0), { focal: 44, t, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function ME4(ctx) {   // the southern Indian Ocean: grey, cold, empty
  const W = baseWorld(ctx, 'grey', { center: V3(0, 6, 0), extent: 200, chop: 1.25, far: 60000 }), { scene, camera } = W;
  return { scene, camera, look: look('grey'),
    update(t) { move(camera, ctx, t, 16, V3(0, 7, 0), V3(40, 16, 30), V3(600, 0, -200), V3(700, 10, 100), { focal: 26, shake: 0.2 }); return ret(ctx, camera); } };
}

// ---------- the search ----------
export async function MF1(ctx) {   // a search ship in heavy seas
  const W = baseWorld(ctx, 'grey', { center: V3(0, 10, 0), extent: 200, chop: 1.2, far: 60000 }), { scene, camera } = W, s = M.makeShip({}); scene.add(s);
  return { scene, camera, look: look('grey'),
    update(t) { s.ride(t, V3(-30 + 3.5 * t, 0, 0), 0, 2.2); move(camera, ctx, t, 16, V3(90, 6, 80), V3(60, 9, 96), V3(0, 9, 0), V3(10, 11, 0), { focal: 32, shake: 0.25 }); return ret(ctx, camera); } };
}
export async function MF2(ctx) {   // a towed sonar mapping the sea floor four kilometres down
  const W = deep(ctx, { center: V3(0, 20, 0), sun: 0.5, hemi: 0.6, fog: 0.008 }), { scene, camera } = W, f = M.makeTowfish(); scene.add(f);
  const fan = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.02, 0.16, 0.14), transparent: true, opacity: 1, side: THREE.DoubleSide, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); fan.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, -28, -45, 0, -28, 45], 3)); 
  return { scene, camera, look: look('sgreen', { uExposure: 1.25, uLookSat: 0.9, uVignette: 0.7 }),
    update(t) { const x = -90 + 9 * t, y = W.hf(x, 0) + 26 + 2 * Math.sin(t * 0.3); f.position.set(x, y, 0); f.rotation.z = 0.03 * Math.sin(t * 0.5);  W.snow.tick(t);
      move(camera, ctx, 0, 1, V3(x + 30 - t, y + 6, 26 - 0.5 * t), V3(0, 0, 0), V3(x + 3, y - 2, 0), V3(0, 0, 0), { focal: 26, t, shake: 0.06 }); return ret(ctx, camera); } };
}
export async function MF3(ctx) {   // the sea floor: mountains and valleys in total darkness
  const hf = (x, z) => 320 * fbm(x / 2600, z / 2600, 4) + 60 * fbm(x / 500, z / 500, 3) + 6 * fbm(x / 60, z / 60, 2) - 200, W = deep(ctx, { hf, size: 9000, seg: 520, center: V3(0, 40, 0), extent: 300, sun: 0.9, hemi: 0.75, fog: 0.0011, key: 'mhbed2' }), { scene, camera } = W;
  return { scene, camera, look: look('sgreen', { uExposure: 1.3, uLookSat: 0.85, uVignette: 0.7 }),
    update(t) { const x = -900 + 55 * t; W.snow.tick(t); move(camera, ctx, 0, 1, V3(x, hf(x, 0) + 170, 0), V3(0, 0, 0), V3(x + 600, hf(x + 600, 80) + 20, 80), V3(0, 0, 0), { focal: 24, t, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function MF4(ctx) {   // what the search did find: a shipwreck from another century
  const W = deep(ctx, { center: V3(0, 4, 0), sun: 0.3, hemi: 0.4 }), { scene, camera } = W, wr = M.makeWreck({}); const y0 = W.hf(0, 0); wr.position.set(0, y0 - 0.3, 0); wr.rotation.set(0.05, 0.4, 0.12); scene.add(wr);
  const auv = M.makeAUV(), sl = spot(scene, 1600, 0.6, 90); scene.add(auv);
  return { scene, camera, look: look('sgreen', { uExposure: 1.35, uLookSat: 0.9, uVignette: 0.7 }),
    update(t) { const p = V3(-34 + 3.4 * t, y0 + 9, 10 - 0.5 * t); auv.position.copy(p); auv.rotation.y = 0.14; auv.prop.rotation.x = t * 9; auv.dots.tick(t); sl.aim(p.clone().add(V3(2.5, 0, 0)), p.clone().add(V3(14, -9, -6))); W.snow.tick(t);
      move(camera, ctx, t, 16, V3(26, y0 + 5, 30), V3(16, y0 + 7, 34), V3(0, y0 + 2, 0), V3(-2, y0 + 3, 0), { focal: 26, shake: 0.05 }); return ret(ctx, camera); } };
}

// ---------- the debris ----------
const reuH = (x, z) => { const s = x - 30 * fbm(z / 220, 1.7, 2) + 14; return clamp(s * 0.045, -6, 2.6) + smoothstep(60, 900, s) * (40 + 620 * fbm(x / 1700, z / 1700, 4)) + 0.12 * fbm(x / 3, z / 3, 2); };
const reuC = (x, z, h) => { const v = 0.85 + 0.3 * fbm(x / 9, z / 9, 3), wet = smoothstep(1.0, 0.1, h), g = smoothstep(3, 9, h); const sand = [0.125 * v, 0.118 * v, 0.11 * v].map(q => q * (1 - 0.45 * wet)), q2 = 0.5 + fbm(x / 60, z / 60, 4), gr = [0.05 * v * q2, 0.13 * v * q2, 0.04 * v * q2]; return sand.map((q, i) => lerp(q, gr[i], g)); };
function beach(ctx, mode = 'day') {
  const W = world(ctx, mode, reuH, reuC, { center: V3(0, 2, 0), extent: 40, size: 14000, seg: 520, cx: 2000, sea: true, near: [-700, 500, -600, 600], chop: 0.45, key: 'mhreu' + mode, fine: { size: 120, seg: 400, cx: 0, cz: 0 }, water: [[0.01, 0.1, 0.16], [0.05, 0.36, 0.36], [0.5, 0.62, 0.78]] });
  const rnd = mulberry32(9), list = []; for (let i = 0; i < 4000 && list.length < 240; i++) { const x = 20 + rnd() * 500, z = (rnd() - 0.5) * 900, h = reuH(x, z); if (h < 2.2 || h > 40) continue; list.push([x, h, z, 0.8 + rnd() * 0.6]); } W.scene.add(palms(list, { seed: 4 }));
  const sm = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), lit([0.1, 0.1, 0.105], 0.9, 0, 'mhpeb'), 1400), o = new THREE.Object3D(); for (let i = 0; i < 1400; i++) { const x = -16 + rnd() * 26, z = -30 + rnd() * 60, q = 0.03 + Math.pow(rnd(), 3) * 0.22; o.position.set(x, reuH(x, z) + 0.25 + q * 0.2, z); o.scale.set(q * (0.8 + rnd()), q * 0.6, q * (0.8 + rnd())); o.rotation.set(rnd(), rnd() * 6, rnd()); o.updateMatrix(); sm.setMatrixAt(i, o.matrix); } sm.castShadow = sm.receiveShadow = true; W.scene.add(sm);
  return W;
}
export async function MG1(ctx) {   // July 2015, Réunion island: something lies on the black sand
  const W = beach(ctx), { scene, camera } = W, f = M.makeFlaperon({}); f.position.set(-8, reuH(-8, 0) + 0.3, 0); f.rotation.set(0.05, 0.5, -0.06); scene.add(f);
  return { scene, camera, look: look('day'),
    update(t) { move(camera, ctx, t, 16, V3(-3.5, reuH(-3.5, 13) + 1.5, 13), V3(-5, reuH(-5, 9) + 1.4, 9), V3(-8.5, 0.9, 0), V3(-8, 0.9, 0), { focal: 28, shake: 0.08 }); return ret(ctx, camera); } };
}
export async function MG2(ctx) {   // the flaperon, close: a piece of a wing, crusted with barnacles
  const W = beach(ctx), { scene, camera } = W, f = M.makeFlaperon({ barnacles: 320 }); const y = reuH(-6, 0) + 0.25; f.position.set(-6, y + 0.05, 0); f.rotation.set(0.05, 0.5, -0.06); scene.add(f);
  return { scene, camera, look: look('day'),
    update(t) { const a = 2.6 + 0.05 * t; move(camera, ctx, 0, 1, V3(-5 + Math.cos(a) * 3.6, y + 0.8 + 0.03 * t, 1 + Math.sin(a) * 3.6), V3(0, 0, 0), V3(-5.2, y + 0.25, 1.1), V3(0, 0, 0), { focal: 40, t, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function MG3(ctx) {   // more pieces, on other shores
  const W = beach(ctx, 'sdusk'), { scene, camera } = W, al = lit([0.75, 0.75, 0.73], 0.6, 0.25, 'mhpc'), dk = lit([0.25, 0.26, 0.27], 0.7, 0.2, 'mhpcd'), rnd = mulberry32(6);
  const mk = (x, z, w, d, ry) => { const s = new THREE.Shape([[0, 0], [w, 0.1 * d], [w * 0.9, d], [w * 0.45, d * 1.15], [0.1 * w, d * 0.8]].map(([a, b]) => new THREE.Vector2(a, b))); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }), rnd() < 0.7 ? al : dk); m.rotation.set(-Math.PI / 2 + 0.06, 0, ry); m.position.set(x, reuH(x, z) + 0.32, z); m.castShadow = true; scene.add(m); };
  mk(-5, 0, 1.3, 0.8, 0.4); mk(-2.5, 3.5, 0.7, 0.5, 2); mk(-7.5, -3, 0.5, 0.4, 1); mk(-4, -5, 0.9, 0.35, 3);
  return { scene, camera, look: look('sdusk'),
    update(t) { move(camera, ctx, t, 16, V3(-1.5, reuH(-1.5, 5) + 1.1, 5.5), V3(-3.5, reuH(-3.5, 3) + 1.3, 4), V3(-5, 0.8, 0), V3(-4.6, 0.8, 0.4), { focal: 32, shake: 0.06 }); return ret(ctx, camera); } };
}

// ---------- the flight deck and the recorders ----------
function panelTex() { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const g = cv.getContext('2d'); g.fillStyle = '#05070a'; g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 6; i++) { const x = 30 + i * 166; g.fillStyle = '#0a1622'; g.fillRect(x, 40, 140, 150); if (i === 0 || i === 5) { g.fillStyle = '#2a6fb0'; g.fillRect(x + 8, 48, 124, 66); g.fillStyle = '#7a4a1e'; g.fillRect(x + 8, 114, 124, 68); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 30, 114); g.lineTo(x + 110, 114); g.stroke(); }
    else if (i === 1 || i === 4) { g.strokeStyle = '#39d98a'; g.lineWidth = 2; g.beginPath(); g.arc(x + 70, 170, 100, -2.4, -0.74); g.stroke(); g.strokeStyle = '#d04fd0'; g.beginPath(); g.moveTo(x + 70, 170); g.lineTo(x + 70, 60); g.stroke(); g.fillStyle = '#e8e8e8'; g.fillRect(x + 66, 120, 8, 8); }
    else { g.fillStyle = '#39d98a'; for (let k = 0; k < 6; k++) g.fillRect(x + 12, 52 + k * 22, 60 + (k * 37) % 50, 6); g.fillStyle = '#e0a020'; g.fillRect(x + 100, 60, 26, 26); } }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; }
export async function MH1(ctx) {   // the flight deck, seen from behind the seats
  const W = aloft(ctx, 'snight', { center: V3(0, 1, 0), extent: 6, deckO: { y: -2600, amp: 300 } }), { scene, camera } = W; W.lights.hemi.intensity = 0.12; W.sun.intensity = 0.25;
  const dk = lit([0.045, 0.047, 0.052], 0.8, 0.2, 'mhfd'), seat = lit([0.07, 0.065, 0.06], 0.9, 0, 'mhseat'), g = new THREE.Group(); scene.add(g);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.56), new THREE.MeshBasicMaterial({ map: panelTex(), fog: false, color: new THREE.Color(1.3, 1.3, 1.3) })); pan.position.set(1.52, 0.86, 0); pan.rotation.y = -Math.PI / 2; pan.rotation.z = 0; g.add(pan);
  g.add(M.box(dk, 0.5, 0.12, 2.6, 1.42, 1.2, 0)); g.add(M.box(dk, 0.2, 1.1, 2.6, 1.66, 0.6, 0)); g.add(M.box(dk, 1.3, 0.5, 0.5, 0.75, 0.55, 0)); g.add(M.box(dk, 3.4, 0.1, 2.9, 0.3, 0, 0)); g.add(M.box(dk, 2.8, 0.12, 2.9, 0.1, 2.15, 0));
  const oh = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshBasicMaterial({ map: panelTex(), fog: false, color: new THREE.Color(0.5, 0.45, 0.35) })); oh.rotation.x = Math.PI / 2; oh.position.set(0.6, 2.08, 0); g.add(oh);
  for (const z of [-1.42, 1.42]) { g.add(M.box(dk, 3.4, 1.2, 0.1, 0.3, 0.6, z)); M.bar(g, V3(1.0, 1.2, z), V3(0.2, 2.1, z), 0.05, dk); M.bar(g, V3(1.75, 1.22, z * 0.98), V3(1.0, 2.12, z * 0.8), 0.05, dk); }
  for (const z of [0, -0.72, 0.72]) M.bar(g, V3(1.75, 1.22, z), V3(1.05, 2.12, z * 0.8), z === 0 ? 0.06 : 0.035, dk);
  for (const z of [-0.6, 0.6]) { g.add(M.box(seat, 0.14, 0.95, 0.56, -0.25, 0.92, z)); g.add(M.box(seat, 0.12, 0.26, 0.3, -0.25, 1.52, z)); g.add(M.box(seat, 0.55, 0.14, 0.56, 0.02, 0.45, z)); const yk = M.box(dk, 0.06, 0.5, 0.06, 0.95, 0.5, z); g.add(yk); g.add(M.box(dk, 0.06, 0.08, 0.36, 0.95, 0.78, z)); }
  const gl = new THREE.PointLight(new THREE.Color(0.5, 0.75, 1), 0.5, 5, 1.5); gl.position.set(1.0, 1.0, 0); scene.add(gl);
  return { scene, camera, look: NIGHT({ uExposure: 1.5, uVignette: 0.7 }),
    update(t) { g.rotation.z = 0.004 * Math.sin(t * 0.7); move(camera, ctx, t, 16, V3(-1.75, 1.42, 0.16), V3(-1.2, 1.36, 0.05), V3(1.5, 1.12, 0), V3(1.5, 1.15, 0), { focal: 22, shake: 0.04 }); return ret(ctx, camera); } };
}
export async function MH2(ctx) {   // somewhere on the sea floor: the flight recorders
  const W = deep(ctx, { center: V3(0, 1, 0), extent: 8, sun: 0.35, hemi: 0.4, fog: 0.03 }), { scene, camera } = W, y = W.hf(0, 0), r = M.makeRecorder(); r.position.set(0, y + 0.05, 0); r.rotation.set(0.12, 0.6, 0.2); scene.add(r);
  const sl = spot(scene, 26, 0.5, 30), rnd = mulberry32(2); for (let i = 0; i < 14; i++) { const x = (rnd() - 0.5) * 5, z = (rnd() - 0.5) * 5, s = 0.06 + rnd() * 0.16; const st = new THREE.Mesh(new THREE.DodecahedronGeometry(s), lit([0.12, 0.12, 0.12], 0.9, 0, 'mhstone')); st.position.set(x, W.hf(x, z) + s * 0.3, z); scene.add(st); }
  return { scene, camera, look: look('sgreen', { uExposure: 1.3, uLookSat: 0.95, uVignette: 0.75 }),
    update(t) { sl.aim(V3(1.5 - 0.1 * t, y + 3.5, 2.5), V3(0, y, 0)); sl.intensity = 26 * smoothstep(0.5, 5, t); W.snow.tick(t); const a = 0.6 + 0.03 * t; move(camera, ctx, 0, 1, V3(Math.cos(a) * (3.6 - 0.07 * t), y + 0.9, Math.sin(a) * (3.6 - 0.07 * t)), V3(0, 0, 0), V3(0, y + 0.18, 0), V3(0, 0, 0), { focal: 36, t, shake: 0.04 }); return ret(ctx, camera); } };
}

// ---------- the new search ----------
export async function MI1(ctx) {   // a private search ship lowers a robot into the sea
  const W = baseWorld(ctx, 'day', { center: V3(-36, 10, 0), extent: 120, chop: 0.55, far: 90000 }), { scene, camera } = W, s = M.makeShip({ hull: [0.06, 0.12, 0.3], lights: false }); scene.add(s); const auv = M.makeAUV(); s.add(auv); const dk = lit([0.05, 0.05, 0.06], 0.5, 0.4, 'mhcab'), cab = M.box(dk, 0.06, 1, 0.06); s.add(cab);
  return { scene, camera, look: look('day'),
    update(t) { s.ride(t, V3(0, 0, 0), 0, 0.8); const yy = 12.5 - 0.62 * t; auv.position.set(-78 * 0.46 - 2.7, Math.max(yy, 2.2), 0); auv.rotation.y = Math.PI / 2; auv.rotation.z = 0.05 * Math.sin(t); auv.dots.tick(t); cab.scale.y = Math.max(0.1, 14.2 - auv.position.y); cab.position.set(auv.position.x, (14.2 + auv.position.y) / 2 + 0.2, 0);
      move(camera, ctx, t, 16, V3(-86, 7, 34), V3(-74, 10, 42), V3(-36, 9, 0), V3(-34, 8, 0), { focal: 34, shake: 0.12 }); return ret(ctx, camera); } };
}
export async function MI2(ctx) {   // the robot flies low over the sea floor, lighting it as it goes
  const W = deep(ctx, { center: V3(0, 10, 0), sun: 0.3, hemi: 0.45, fog: 0.01 }), { scene, camera } = W, auv = M.makeAUV(), sl = spot(scene, 1400, 0.55, 80); scene.add(auv);
  return { scene, camera, look: look('sgreen', { uExposure: 1.35, uLookSat: 0.9, uVignette: 0.7 }),
    update(t) { const x = -50 + 5.2 * t, p = V3(x, W.hf(x, 0) + 7 + 0.6 * Math.sin(t * 0.4), 0); auv.position.copy(p); auv.rotation.z = 0.04 * Math.sin(t * 0.4 + 1); auv.prop.rotation.x = t * 10; auv.dots.tick(t); sl.aim(p.clone().add(V3(2.6, 0, 0)), p.clone().add(V3(16, -8, 0))); W.snow.tick(t);
      move(camera, ctx, 0, 1, p.clone().add(V3(9 - 0.5 * t, 1.5 + 0.1 * t, 7.5 - 0.2 * t)), V3(0, 0, 0), p.clone().add(V3(1.5, -0.3, 0)), V3(0, 0, 0), { focal: 28, t, shake: 0.05 }); return ret(ctx, camera); } };
}
export async function MI3(ctx) {   // a fleet of robots sweeping the sea floor side by side
  const W = deep(ctx, { center: V3(0, 20, 0), extent: 120, sun: 0.35, hemi: 0.5, fog: 0.006, size: 2400 }), { scene, camera } = W;
  const A = [-60, -20, 20, 60].map((z, i) => { const a = M.makeAUV(), l = spot(scene, 2600, 0.7, 110); scene.add(a); return { a, l, z, o: i * 9 }; });
  return { scene, camera, look: look('sgreen', { uExposure: 1.35, uLookSat: 0.9, uVignette: 0.7 }),
    update(t) { A.forEach(({ a, l, z, o }) => { const x = -110 + 6 * t - o, p = V3(x, W.hf(x, z) + 9, z); a.position.copy(p); a.prop.rotation.x = t * 10; a.dots.tick(t); l.aim(p.clone().add(V3(2, 0, 0)), p.clone().add(V3(22, -9, 0))); }); W.snow.tick(t);
      move(camera, ctx, t, 16, V3(-150, W.hf(-150, 0) + 60, 110), V3(-90, W.hf(-90, 0) + 70, 130), V3(-60, 0, 0), V3(-10, 0, 0), { focal: 26, shake: 0.05 }); return ret(ctx, camera); } };
}

// ---------- the changes, and the wait ----------
export async function MJ1(ctx) {   // today: every aircraft over the ocean reports its position
  const W = await orbit(ctx, { sunYaw: 0.5 }), { scene, camera } = W, e = W.earth, R = 6371; const routes = [[[72.9, 19.1], [80, 5], [95, -12], [115.9, -31.9]], [[103.9, 1.3], [90, -6], [70, -14], [57.7, -20.4]], [[55.4, 25.2], [70, 8], [90, -8], [106.7, -6.1]], [[28.2, -26.1], [55, -30], [85, -34], [115.9, -31.9]]];
  const Ls = routes.map(r => M.geoLine(e, r, R + 25, [0.5, 2.4, 3.4], 9)), marks = []; const bm = M.basic([5, 4.2, 1.6]);
  routes.forEach((r, ri) => { const cv = new THREE.CatmullRomCurve3(r.map(([lo, la]) => M.lonlat(lo, la, R + 30))); for (let i = 1; i < 12; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(34, 10, 8), bm); m.position.copy(cv.getPoint(i / 12)); m.userData = { t: 1 + ri * 0.6 + i * 1.0 }; e.add(m); marks.push(m); } });
  return { scene, camera, look: look('snight', { uExposure: 1.05, uBloom: 0.18, uVignette: 0.5 }),
    update(t) { Ls.forEach((l, i) => l.draw(smoothstep(0.5 + i * 0.6, 13 + i * 0.6, t))); marks.forEach(m => { const k = smoothstep(m.userData.t, m.userData.t + 0.3, t); m.scale.setScalar(Math.max(0.001, k * (1 + 0.8 * Math.exp(-Math.max(0, t - m.userData.t) * 3)))); }); e.clouds.rotation.y = 0.001 * t;
      move(camera, ctx, t, 16, W.at(70, 6, 15000), W.at(86, -16, 12500), W.at(84, -8), W.at(88, -14), { focal: 30, shake: 0.02 }); return ret(ctx, camera); } };
}
export async function MK1(ctx) {   // every 8 March: families gather with candles
  const hf = (x, z) => 0.05 * fbm(x / 4, z / 4, 2), W = world(ctx, 'snight', hf, (x, z) => { const v = 0.7 + 0.4 * fbm(x / 3, z / 3, 3); return [0.08 * v, 0.08 * v, 0.085 * v]; }, { center: V3(0, 1, 0), extent: 16, size: 3000, seg: 200, key: 'mhvig', fine: { size: 40, seg: 200, cx: 0, cz: 0 } }), { scene, camera } = W; S.stars(scene, { n: 5000 }); W.sun.intensity = 0.12; W.lights.hemi.intensity = 0.1;
  const N = 22, P = makeWalkers(N, { seed: 11, cloak: 0 }); scene.add(P.group); const rnd = mulberry32(5), pos = Array.from({ length: N }, (_, i) => { const a = -1.25 + 2.5 * (i / (N - 1)) + (rnd() - 0.5) * 0.08, r = 6.2 + (i % 3) * 1.1 + rnd() * 0.5; return V3(Math.sin(a) * r, 0, -Math.cos(a) * r + 6); });
  const Lc = []; for (let i = 0; i < 239; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 3.4; Lc.push({ p: V3(Math.cos(a) * r, 0.42, Math.sin(a) * r * 0.8 + 1.5), c: [3.2, 1.9, 0.6], s: 3, f: ((ph) => (t) => 0.75 + 0.25 * Math.sin(t * (5 + ph) + ph * 9))(rnd()) }); }
  const cd = M.dots(Lc, scene), wax = lit([0.8, 0.78, 0.7], 0.8, 0, 'mhwax'); Lc.forEach(l => scene.add(M.cyl(wax, 0.02, 0.02, 0.14, l.p.x, 0.33, l.p.z, 6)));
  const pl = new THREE.PointLight(new THREE.Color(1, 0.6, 0.25), 14, 22, 1.3); pl.position.set(0, 0.9, 1.5); scene.add(pl);
  return { scene, camera, look: NIGHT({ uExposure: 1.5, uBloom: 0.3 }),
    update(t) { pos.forEach((p, i) => P.set(i, p.clone().setY(0.25), Math.atan2(-p.x, 1.5 - p.z), 0, i, {})); P.commit(); cd.tick(t); pl.intensity = 14 + 1.2 * Math.sin(t * 7);
      move(camera, ctx, t, 16, V3(-5.5, 0.9, 12), V3(4.5, 1.4, 11), V3(0, 0.6, 1.5), V3(0, 0.9, 1.0), { focal: 30, shake: 0.04 }); return ret(ctx, camera); } };
}
export async function MK2(ctx) {   // the Indian Ocean from space
  const W = await orbit(ctx, { sunYaw: 0.6 }), { scene, camera } = W, e = W.earth;
  return { scene, camera, look: look('snight', { uExposure: 1.0, uBloom: 0.12, uVignette: 0.5 }),
    update(t) { e.clouds.rotation.y = 0.0025 * t; move(camera, ctx, t, 16, W.at(84, -14, 13000), W.at(70, -6, 30000), W.at(90, -20), W.at(80, -10), { focal: 34, shake: 0.02 }); return ret(ctx, camera); } };
}
export async function MK3(ctx) {   // one day, perhaps: a light finds the outline of a wing
  const W = deep(ctx, { center: V3(0, 4, 0), sun: 0.2, hemi: 0.3, fog: 0.014, key: 'mhbed3', hf: (x, z) => 1.6 * fbm(x / 70, z / 70, 3) + 0.25 * fbm(x / 6, z / 6, 2) }), { scene, camera } = W, y = W.hf(0, 0) + 0.9, al = lit([0.32, 0.34, 0.35], 0.8, 0.2, 'mhwing');
  const s = new THREE.Shape([[5, 0], [-8.5, 0], [-19, 27], [-16.4, 27]].map(([a, b]) => new THREE.Vector2(a, b))), wing = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.6, bevelEnabled: false }), al); wing.rotation.set(-Math.PI / 2 + 0.07, 0, 0.5); wing.position.set(6, y + 0.1, 12); wing.castShadow = wing.receiveShadow = true; scene.add(wing);
  const auv = M.makeAUV(), sl = spot(scene, 2200, 0.6, 90); scene.add(auv);
  return { scene, camera, look: look('sgreen', { uExposure: 1.35, uLookSat: 0.9, uVignette: 0.75 }),
    update(t) { const p = V3(-44 + 3.6 * t, y + 9, 4); auv.position.copy(p); auv.prop.rotation.x = t * 9; auv.dots.tick(t); sl.aim(p.clone().add(V3(2.5, 0, 0)), p.clone().add(V3(13, -9, -1))); W.snow.tick(t);
      move(camera, ctx, t, 16, V3(-14, y + 15, 30), V3(-6, y + 12, 26), V3(-8, y, 0), V3(2, y, -2), { focal: 26, shake: 0.05 }); return ret(ctx, camera); } };
}
