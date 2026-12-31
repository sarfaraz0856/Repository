// MH370 – models: a wide-body twin jet, the real Earth, a communications satellite, dishes, ships, underwater robots, debris
import * as THREE from 'three';
import * as S from './sahara.js';
const { V3, lit, fbm, mulberry32, smoothstep, clamp, lerp } = S;
const C = (r, g, b) => new THREE.Color(r, g, b);
const basic = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: C(...c), fog: false }, o));
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
export const box = (m, w, h, d, x = 0, y = 0, z = 0) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
export const cyl = (m, r0, r1, h, x = 0, y = 0, z = 0, seg = 20) => mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m, x, y, z);
export function bar(g, a, b, r, m) { const d = b.clone().sub(a), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), m); o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); o.castShadow = true; g.add(o); return o; }
// a flat plate from an outline [[x, z], ...] lying in the x-z plane, thickness th
function plate(pts, th, m) { const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, z))); const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false }); g.rotateX(Math.PI / 2); g.translate(0, th / 2, 0); const o = new THREE.Mesh(g, m); o.castShadow = true; return o; }
// point lights drawn as screen-space dots: list of { p: V3, c: [r,g,b], s: px, f: (t) => gain }
export function dots(list, parent) {
  const g = new THREE.BufferGeometry(), n = list.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  list.forEach((l, i) => { pos.set([l.p.x, l.p.y, l.p.z], i * 3); });
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const size = list[0]?.s || 3, p = new THREE.Points(g, new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending })); p.frustumCulled = false; parent.add(p);
  p.tick = (t) => { list.forEach((l, i) => { const k = l.f ? l.f(t) : 1; col.set([l.c[0] * k, l.c[1] * k, l.c[2] * k], i * 3); }); g.attributes.color.needsUpdate = true; }; p.tick(0);
  return p;
}
const strobe = (ph, w = 0.07, per = 1.1) => (t) => (((t + ph) % per) < w ? 1 : 0);

// ---------------- the aircraft: a long-range wide-body twin (generic livery); +x forward, +z right wing ----------------
export function makeJet({ night = true, cabin = 1 } = {}) {
  const g = new THREE.Group(), wh = lit([0.86, 0.87, 0.89], 0.42, 0.25, 'mhwh'), gr = lit([0.5, 0.52, 0.56], 0.5, 0.4, 'mhgr'), dk = lit([0.04, 0.045, 0.055], 0.4, 0.4, 'mhdk'), blue = lit([0.05, 0.1, 0.32], 0.45, 0.3, 'mhblue'), red = lit([0.55, 0.06, 0.07], 0.45, 0.3, 'mhred');
  const fus = mesh(new THREE.CapsuleGeometry(3.1, 50, 12, 28), wh); fus.rotation.z = Math.PI / 2; g.add(fus);
  const tc = cyl(wh, 3.05, 0.7, 12, -30.5, 0.9, 0, 28); tc.rotation.z = -Math.PI / 2; g.add(tc);
  const nose = mesh(new THREE.SphereGeometry(3.1, 28, 18), wh, 25, -0.25, 0); nose.scale.set(2.1, 0.92, 1); g.add(nose);
  const belly = mesh(new THREE.CapsuleGeometry(2.6, 22, 8, 20), gr, -1, -1.25, 0); belly.rotation.z = Math.PI / 2; belly.scale.set(1, 1, 1.5); g.add(belly);
  // cheat line and tail colours
  for (const s of [-1, 1]) { const st = box(blue, 52, 0.42, 0.06, -1, -0.55, s * 3.07); g.add(st); const st2 = box(red, 52, 0.16, 0.06, -1, -0.95, s * 3.0); g.add(st2); }
  // wings
  const WP = [[5, 2.6], [-8.5, 2.6], [-19, 30.2], [-16.4, 30.2]];
  for (const s of [-1, 1]) { const w = plate(WP.map(([x, z]) => [x, z * s]), 0.75, gr); w.position.y = -1.5; w.rotation.x = -s * 0.09; g.add(w);
    const e = cyl(wh, 1.75, 1.55, 7.2, 1.5, -3.6, s * 9.8, 26); e.rotation.z = Math.PI / 2; g.add(e); const lip = cyl(dk, 1.5, 1.5, 0.3, 5.15, -3.6, s * 9.8, 26); lip.rotation.z = Math.PI / 2; g.add(lip);
    const ex = cyl(dk, 0.9, 0.5, 2.4, -3.2, -3.6, s * 9.8, 16); ex.rotation.z = Math.PI / 2; g.add(ex); g.add(box(gr, 5.5, 1.6, 0.4, -0.5, -2.3, s * 9.8));
    const hs = plate([[-24.5, 1.2], [-30, 1.2], [-34.5, 10.6], [-32.5, 10.6]].map(([x, z]) => [x, z * s]), 0.45, gr); hs.position.y = 1.4; hs.rotation.x = -s * 0.1; g.add(hs); }
  const fin = plate([[-21.5, 0], [-31.5, 0], [-36, 10.5], [-32.6, 10.5]], 0.5, blue); fin.rotation.x = -Math.PI / 2; fin.position.set(0, 2.6, 0.25); g.add(fin);
  // cockpit and cabin windows
  const cw = box(dk, 1.3, 0.75, 4.2, 28.2, 0.95, 0); cw.rotation.z = -0.5; g.add(cw);
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 8; const q = cv.getContext('2d'); q.clearRect(0, 0, 1024, 8); const rnd = mulberry32(5);
  for (let i = 0; i < 86; i++) { if (i === 22 || i === 44 || i === 66) continue; const on = rnd() < 0.8 * cabin; q.fillStyle = night ? (on ? 'rgb(255,214,150)' : 'rgb(40,36,30)') : 'rgb(12,14,18)'; q.fillRect(8 + i * 11.7, 1, 6, 6); }
  const wt = new THREE.CanvasTexture(cv); wt.colorSpace = THREE.SRGBColorSpace;
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(46, 0.5), new THREE.MeshBasicMaterial({ map: wt, transparent: true, fog: false, color: night ? C(1.6, 1.3, 0.9) : C(1, 1, 1), side: THREE.DoubleSide })); p.position.set(0, 0.55, s * 3.075); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
  // navigation lights
  const L = night ? dots([
    { p: V3(-17.5, -0.6, -30.4), c: [3.5, 0.15, 0.1], s: 3.2 }, { p: V3(-17.5, -0.6, 30.4), c: [0.1, 3.2, 0.5] },
    { p: V3(-18.5, -0.6, -30.4), c: [7, 7, 8], f: strobe(0) }, { p: V3(-18.5, -0.6, 30.4), c: [7, 7, 8], f: strobe(0) }, { p: V3(-36.5, 1.2, 0), c: [6, 6, 7], f: strobe(0.12) },
    { p: V3(2, 3.4, 0), c: [5, 0.2, 0.15], f: strobe(0.55, 0.12) }, { p: V3(0, -4.2, 0), c: [5, 0.2, 0.15], f: strobe(0.55, 0.12) }, { p: V3(-35, 10, 0), c: [1.6, 1.6, 1.7] },
  ], g) : null;
  g.lights = (t, on = 1) => { if (L) { L.tick(t); L.visible = on > 0.5; } };
  g.winMat = g.children.filter(o => o.material?.map === wt).map(o => o.material);
  return g;
}

// ---------------- the Earth (real coastlines) ----------------
let _earthTex = null;
export async function earthTex() { if (!_earthTex) { _earthTex = await new THREE.TextureLoader().loadAsync('/web/assets/mh_earth.jpg'); _earthTex.colorSpace = THREE.SRGBColorSpace; _earthTex.anisotropy = 8; } return _earthTex; }
export const lonlat = (lon, lat, R = 1) => { const ph = (lon + 180) * Math.PI / 180, la = lat * Math.PI / 180; return V3(-Math.cos(ph) * Math.cos(la) * R, Math.sin(la) * R, Math.sin(ph) * Math.cos(la) * R); };
function cloudTex(cover = 0.4, seed = 3) {
  const w = 1024, h = 512, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), im = g.createImageData(w, h), D = im.data;
  for (let j = 0; j < h; j++) { const lat = (0.5 - j / h) * Math.PI, cl = Math.cos(lat), y = Math.sin(lat);
    for (let i = 0; i < w; i++) { const lon = i / w * Math.PI * 2, x = cl * Math.cos(lon), z = cl * Math.sin(lon);
      const n = 0.6 * fbm(x * 2.4 + 11 + seed, y * 3.4 + z * 2.1, 5) + 0.4 * fbm(x * 6 + z * 5 + 1, y * 8 - z * 3, 4); const a = smoothstep(1 - cover, 1 - cover + 0.22, n) * 0.9;
      const k = (j * w + i) * 4; D[k] = D[k + 1] = D[k + 2] = 255; D[k + 3] = 255 * a; } }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export async function earth(R = 6371, { cover = 0.42 } = {}) {
  const g = new THREE.Group(), e = new THREE.Mesh(new THREE.SphereGeometry(R, 160, 100), lit([1, 1, 1], 0.75, 0, 'mhearth', { map: await earthTex() })); g.add(e); g.ball = e;
  const cl = new THREE.Mesh(new THREE.SphereGeometry(R * 1.006, 96, 64), new THREE.MeshLambertMaterial({ map: cloudTex(cover), transparent: true, depthWrite: false, fog: false })); g.add(cl); g.clouds = cl;
  const atm = new THREE.Mesh(new THREE.SphereGeometry(R * 1.03, 96, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide, uniforms: { uSun: { value: V3(1, 0, 0) }, uCol: { value: C(0.25, 0.5, 1.0) } },
    vertexShader: `varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vN, vV; uniform vec3 uSun, uCol; void main(){ float r = pow(clamp(1.0 + dot(vN, vV), 0.0, 1.0), 2.2); float d = smoothstep(-0.25, 0.5, dot(-vN, uSun)); gl_FragColor = vec4(uCol * r * d * 1.6, 1.0); }` })); g.add(atm);
  g.setSun = (d) => atm.material.uniforms.uSun.value.copy(d);
  g.at = (lon, lat, h = 0) => lonlat(lon, lat, R + h);     // local coordinates
  return g;
}
// a glowing line on the globe through [lon, lat] points (drawn up to fraction k)
export function geoLine(globe, pts, R, col = [4, 1.2, 0.3], w = 30) {
  const P = pts.map(([lo, la]) => lonlat(lo, la, R)), curve = new THREE.CatmullRomCurve3(P), geo = new THREE.TubeGeometry(curve, 240, w, 6), m = new THREE.Mesh(geo, basic(col)); globe.add(m);
  const total = geo.index.count; m.draw = (k) => geo.setDrawRange(0, Math.floor(total * clamp(k, 0, 1) / 36) * 36); return m;
}
// a ring on the globe: all points at angular distance ang (rad) from the sub-satellite point
export function geoRing(globe, lon0, lat0, ang, R, col = [0.5, 2.5, 3.5], w = 22, from = 0, to = 1) {
  const c = lonlat(lon0, lat0, 1), u = V3(0, 1, 0).cross(c).normalize(), v = c.clone().cross(u), P = [];
  for (let i = 0; i <= 200; i++) { const a = (from + (to - from) * i / 200) * Math.PI * 2; P.push(c.clone().multiplyScalar(Math.cos(ang)).addScaledVector(u, Math.sin(ang) * Math.cos(a)).addScaledVector(v, Math.sin(ang) * Math.sin(a)).multiplyScalar(R)); }
  const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 300, w, 6), m = new THREE.Mesh(geo, basic(col, { transparent: true })); globe.add(m);
  const total = geo.index.count; m.draw = (k) => geo.setDrawRange(0, Math.floor(total * clamp(k, 0, 1) / 36) * 36); return m;
}

// ---------------- a moonlit cloud deck (a soft white "terrain") ----------------
export function cloudDeck(scene, { y = 0, cx = 0, cz = 0, size = 60000, seg = 460, col = [0.36, 0.4, 0.5], amp = 260, key = 'mhcloud' } = {}) {
  const hf = (x, z) => { const n = fbm(x / 4200, z / 4200, 4), b = fbm(x / 900 + 9, z / 900, 4), c = fbm(x / 210, z / 210 + 4, 3); return y - amp + 2 * amp * clamp(0.72 * smoothstep(0.3, 0.75, n) * (0.55 + 0.9 * b) + 0.1 * c, 0, 1); };
  const m = S.makeTerrain(hf, (x, z, h) => { const v = 0.22 + 1.15 * smoothstep(y - amp, y + amp * 0.7, h); return [col[0] * v, col[1] * v, col[2] * v]; }, { size, seg, cx, cz, key, rough: 1 });
  m.castShadow = false; scene.add(m); return hf;
}

// ---------------- the communications satellite ----------------
export function makeSat() {
  const g = new THREE.Group(), gold = lit([0.75, 0.55, 0.18], 0.4, 0.6, 'mhgold'), pan = lit([0.05, 0.11, 0.42], 0.35, 0.3, 'mhpan'), wh = lit([0.85, 0.85, 0.88], 0.45, 0.2, 'mhsw'), dk = lit([0.16, 0.16, 0.18], 0.5, 0.5, 'mhsd');
  g.add(box(gold, 2.4, 3.4, 2.4)); g.add(box(dk, 2.5, 0.25, 2.5, 0, 1.2, 0)); g.add(box(dk, 2.5, 0.25, 2.5, 0, -1.2, 0));
  for (const s of [-1, 1]) { g.add(box(dk, 0.16, 0.16, 2.2, 0, 0, s * 2.3)); for (let i = 0; i < 5; i++) { g.add(box(pan, 2.7, 0.05, 2.5, 0, 0, s * (4.6 + i * 2.62))); g.add(box(wh, 2.76, 0.07, 0.1, 0, 0, s * (3.32 + i * 2.62))); } g.add(box(wh, 0.08, 0.07, 13.2, 1.36, 0, s * 9.85)); g.add(box(wh, 0.08, 0.07, 13.2, -1.36, 0, s * 9.85)); }
  // dishes open toward +x (the Earth)
  for (const [y, z, r] of [[0.9, -0.75, 1.0], [0.9, 0.75, 1.0], [-0.9, 0, 0.75]]) { const P = []; for (let i = 0; i <= 10; i++) { const q = r * i / 10; P.push(new THREE.Vector2(q, q * q / (4 * r * 0.75))); } const d = new THREE.Mesh(new THREE.LatheGeometry(P, 28), wh.clone()); d.material.side = THREE.DoubleSide; d.rotation.z = -Math.PI / 2; d.position.set(1.5, y, z); d.castShadow = true; g.add(d); bar(g, V3(1.2, y, z), V3(1.5 + r * 0.75, y, z), 0.035, dk); }
  bar(g, V3(0, 1.7, 0), V3(0, 3.6, 0), 0.05, dk); g.add(cyl(dk, 0.5, 0.3, 0.7, -1.5, 0, 0, 12)).rotation.z = Math.PI / 2;
  return g;
}
// a parabolic dish antenna on a pedestal (ground station or radar); dish diameter d
export function makeDish(d = 12, { radar = false } = {}) {
  const g = new THREE.Group(), wh = lit([0.8, 0.81, 0.83], 0.5, 0.2, 'mhdish'), st = lit([0.36, 0.37, 0.4], 0.5, 0.5, 'mhdst');
  if (radar) {   // a surveillance radar: a wide curved lattice reflector turning on a tower
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { bar(g, V3(x * 2.6, 0, z * 2.6), V3(x * 1.3, d * 0.8, z * 1.3), 0.14, st); } for (let i = 1; i < 5; i++) { const k = 2.6 - 1.3 * i / 5, y = d * 0.8 * i / 5; for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) bar(g, V3(a[0] * k, y, a[1] * k), V3(b[0] * k, y, b[1] * k), 0.07, st); }
    g.add(box(st, 3.6, 0.3, 3.6, 0, d * 0.8, 0)); const head = new THREE.Group(); head.position.y = d * 0.8 + 0.3; g.add(head); g.head = head; head.add(cyl(st, 0.5, 0.7, 1.2, 0, 0.6, 0, 12));
    const W = d * 1.05, H = d * 0.42, P = (u, v) => V3(-1.6 * (1 - u * u) + 0.6 * v * v, 1.4 + (v + 1) * H / 2, u * W / 2);
    for (let i = 0; i <= 16; i++) { const u = -1 + i / 8; bar(head, P(u, -1), P(u, 1), 0.045, wh); } for (let j = 0; j <= 6; j++) { const v = -1 + j / 3; for (let i = 0; i < 16; i++) bar(head, P(-1 + i / 8, v), P(-1 + (i + 1) / 8, v), j % 6 === 0 ? 0.08 : 0.04, wh); }
    bar(head, V3(0, 1.3, 0), V3(-1.6, 1.4, 0), 0.12, st); bar(head, V3(-1.5, 1.5, 0), V3(1.9, 1.5 + H * 0.3, 0), 0.07, st); head.add(box(st, 0.5, 0.5, 0.9, 2.0, 1.5 + H * 0.3, 0));
    return g; }
  g.add(cyl(st, d * 0.09, d * 0.14, d * 0.6, 0, d * 0.3, 0)); const head = new THREE.Group(); head.position.y = d * 0.62; g.add(head); g.head = head; head.add(box(st, d * 0.2, d * 0.16, d * 0.2));
  const hold = new THREE.Group(); head.add(hold); g.hold = hold; const f = d * 0.38, P = []; for (let i = 0; i <= 14; i++) { const r = d / 2 * i / 14; P.push(new THREE.Vector2(r, r * r / (4 * f))); }
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(P, 44), wh.clone()); bowl.material.side = THREE.DoubleSide; bowl.castShadow = true; bowl.position.y = d * 0.08; hold.add(bowl);
  for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.785, r = d * 0.36; bar(hold, V3(r * Math.cos(a), d * 0.08 + r * r / (4 * f), r * Math.sin(a)), V3(0, d * 0.08 + f, 0), 0.06, st); } hold.add(cyl(st, d * 0.03, d * 0.03, d * 0.06, 0, d * 0.08 + f, 0, 10));
  for (let i = 0; i < 8; i++) { const a = i * 0.785; bar(hold, V3(0, 0, 0), V3(d * 0.3 * Math.cos(a), d * 0.08 + (d * 0.3) ** 2 / (4 * f) - 0.05, d * 0.3 * Math.sin(a)), 0.05, st); }
  hold.rotation.z = -0.7;   // tilt toward +x
  return g;
}

// ---------------- ships ----------------
// a modern offshore survey vessel; +x forward, length L
export function makeShip({ L = 78, hull = [0.62, 0.1, 0.06], top = [0.86, 0.86, 0.84], lights = false } = {}) {
  const g = new THREE.Group(), hm = lit(hull, 0.6, 0.2, 'mhhull' + hull[0]), wm = lit(top, 0.55, 0.1, 'mhtop'), dk = lit([0.08, 0.09, 0.1], 0.5, 0.4, 'mhsdk'), yl = lit([0.8, 0.55, 0.08], 0.5, 0.3, 'mhsyl'), B = L * 0.115;
  const out = [[L * 0.5, 0], [L * 0.36, B], [-L * 0.48, B], [-L * 0.5, B * 0.8], [-L * 0.5, -B * 0.8], [-L * 0.48, -B], [L * 0.36, -B]];
  const h = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(out.map(([x, z]) => new THREE.Vector2(x, z))), { depth: 9, bevelEnabled: false }), hm); h.rotation.x = Math.PI / 2; h.position.y = 5; h.castShadow = true; g.add(h);
  g.add(box(dk, L * 0.82, 0.3, B * 1.9, -L * 0.06, 5.1, 0));
  g.add(box(wm, L * 0.24, 5.5, B * 1.7, L * 0.2, 7.9, 0)); g.add(box(wm, L * 0.17, 3, B * 1.5, L * 0.21, 12.1, 0)); g.add(box(dk, L * 0.165, 1.1, B * 1.52, L * 0.215, 12.6, 0)); g.add(box(wm, L * 0.08, 2.4, B * 1.0, L * 0.2, 14.8, 0));
  bar(g, V3(L * 0.2, 16, 0), V3(L * 0.2, 23, 0), 0.25, wm); g.add(box(wm, 0.3, 0.3, 5, L * 0.2, 21, 0)); const dome = mesh(new THREE.SphereGeometry(1.5, 16, 12), wm, L * 0.16, 17, 0); g.add(dome);
  g.add(box(dk, L * 0.14, 0.4, B * 1.9, L * 0.41, 9.4, 0)); for (const s of [-1, 1]) bar(g, V3(L * 0.36, 5, s * B * 0.7), V3(L * 0.36, 9.3, s * B * 0.7), 0.25, wm);   // helideck
  const cr = new THREE.Group(); cr.position.set(-L * 0.2, 5.2, B * 0.55); g.add(cr); g.crane = cr; cr.add(cyl(yl, 0.8, 1.0, 5, 0, 2.5, 0, 12)); const boom = box(yl, 14, 0.7, 0.7, 5.5, 7.2, 0); boom.rotation.z = 0.42; cr.add(boom);
  const af = new THREE.Group(); af.position.set(-L * 0.46, 5.2, 0); g.add(af); for (const s of [-1, 1]) bar(af, V3(0, 0, s * B * 0.7), V3(-2.5, 9, s * B * 0.55), 0.35, yl); af.add(box(yl, 0.7, 0.7, B * 1.2, -2.5, 9, 0));
  g.add(box(wm, L * 0.12, 3, B * 1.1, -L * 0.02, 6.7, -B * 0.25));
  if (lights) { const Lg = []; for (let i = 0; i < 9; i++) Lg.push({ p: V3(L * 0.1 + i * L * 0.025, 12.4, B * 0.78 * (i % 2 ? 1 : -1)), c: [2.5, 2.1, 1.4], s: 2.6 }); Lg.push({ p: V3(L * 0.2, 23.2, 0), c: [3, 3, 3] }, { p: V3(-L * 0.3, 14, 0), c: [5, 4.4, 3.2] }, { p: V3(-L * 0.46, 14.4, 0), c: [5, 4.4, 3.2] }, { p: V3(L * 0.3, 9, -B), c: [3, 0.2, 0.1] }, { p: V3(L * 0.3, 9, B), c: [0.1, 3, 0.4] }); g.dots = dots(Lg, g); }
  // ride the swell
  g.ride = (t, p, yaw = 0, sea = 1) => { g.position.set(p.x, p.y - 4.2 + 0.5 * sea * Math.sin(t * 0.7), p.z); g.rotation.set(0.035 * sea * Math.sin(t * 0.55 + 1), yaw, 0.03 * sea * Math.sin(t * 0.7)); };
  return g;
}
// an autonomous underwater vehicle (torpedo-shaped robot); +x forward, about 6 m
export function makeAUV() {
  const g = new THREE.Group(), or = lit([0.85, 0.36, 0.05], 0.45, 0.2, 'mhauv'), dk = lit([0.05, 0.05, 0.06], 0.5, 0.4, 'mhauvd'), yl = lit([0.8, 0.7, 0.1], 0.5, 0.2, 'mhauvy');
  const b = mesh(new THREE.CapsuleGeometry(0.44, 4.6, 10, 20), or); b.rotation.z = Math.PI / 2; g.add(b); const n = mesh(new THREE.SphereGeometry(0.455, 24, 14), dk, 2.3, 0, 0); n.scale.x = 1.5; g.add(n); const nb = cyl(dk, 0.455, 0.455, 0.5, 2.06, 0, 0, 24); nb.rotation.z = Math.PI / 2; g.add(nb);
  g.add(box(yl, 1.2, 0.1, 0.9, 0.2, 0.47, 0)); for (const a of [0, 1.571, 3.142, 4.712]) { const f = box(dk, 0.6, 0.55, 0.05, -2.5, 0, 0); f.position.set(-2.5, 0.5 * Math.cos(a), 0.5 * Math.sin(a)); f.rotation.x = a; g.add(f); }
  const prop = new THREE.Group(); prop.position.x = -3.0; for (let i = 0; i < 3; i++) { const p = box(dk, 0.05, 0.42, 0.14, 0, 0, 0); p.rotation.x = i * 2.094; p.geometry.translate(0, 0.21, 0); prop.add(p); } g.add(prop); g.prop = prop;
  g.add(box(dk, 1.6, 0.12, 0.16, 0.3, -0.42, 0.3)); g.add(box(dk, 1.6, 0.12, 0.16, 0.3, -0.42, -0.3));
  g.dots = dots([{ p: V3(2.9, 0, 0), c: [6, 6.5, 7], s: 4 }, { p: V3(0.2, 0.6, 0), c: [0.3, 3, 0.5], f: strobe(0, 0.15, 2), s: 4 }], g);
  return g;
}
// a towed sonar "fish" on a cable
export function makeTowfish() {
  const g = new THREE.Group(), yl = lit([0.82, 0.68, 0.08], 0.5, 0.2, 'mhfish'), dk = lit([0.06, 0.06, 0.07], 0.5, 0.4, 'mhfishd');
  const b = mesh(new THREE.CapsuleGeometry(0.3, 3.4, 8, 16), yl); b.rotation.z = Math.PI / 2; g.add(b); for (const a of [0.785, 2.356, 3.927, 5.498]) { const f = box(dk, 0.7, 0.6, 0.05); f.position.set(-1.8, 0.45 * Math.cos(a), 0.45 * Math.sin(a)); f.rotation.x = a; g.add(f); }
  g.add(box(dk, 2.2, 0.16, 0.08, 0.2, -0.1, 0.31)); g.add(box(dk, 2.2, 0.16, 0.08, 0.2, -0.1, -0.31)); bar(g, V3(0.6, 0.3, 0), V3(60, 46, 0), 0.035, dk);
  return g;
}
// a wing control surface (flaperon), about 2.4 m x 1.6 m, broken along its rear edge, with goose barnacles
export function makeFlaperon({ barnacles = 160, seed = 4 } = {}) {
  const g = new THREE.Group(), al = lit([0.74, 0.75, 0.74], 0.6, 0.25, 'mhflap'), dk = lit([0.3, 0.31, 0.32], 0.7, 0.2, 'mhflapd'), sh = lit([0.1, 0.09, 0.08], 0.7, 0, 'mhbarn'), w2 = lit([0.8, 0.78, 0.72], 0.6, 0, 'mhbarn2'), rnd = mulberry32(seed);
  const prof = [[0, 0], [0.12, 0.17], [0.5, 0.2], [1.5, 0.07], [1.62, 0.03], [1.5, 0.0], [0.5, -0.03], [0.1, -0.02]].map(([x, y]) => new THREE.Vector2(x, y));
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(prof), { depth: 2.4, bevelEnabled: false }), al); body.castShadow = body.receiveShadow = true; g.add(body);
  for (let i = 0; i < 9; i++) { const z = 0.1 + i * 0.26 + rnd() * 0.1, l = 0.1 + rnd() * 0.22; const t = box(dk, l, 0.03, 0.14 + rnd() * 0.1, 1.6 + l * 0.3, 0.03, z); t.rotation.z = (rnd() - 0.5) * 0.5; g.add(t); }
  g.add(box(dk, 0.2, 0.22, 0.12, 0.25, 0.1, -0.06)); g.add(box(dk, 0.2, 0.22, 0.12, 0.25, 0.1, 2.46)); g.add(box(dk, 1.3, 0.012, 0.03, 0.9, 0.125, 0.8)); g.add(box(dk, 1.3, 0.012, 0.03, 0.9, 0.125, 1.6));
  for (let i = 0; i < barnacles; i++) { const e = rnd() < 0.85, x = e ? 1.42 + rnd() * 0.22 : rnd() * 1.6, z = rnd() * 2.4, y = e ? 0.05 : 0.2 - 0.09 * x, s = 0.012 + rnd() * 0.016; const b = mesh(new THREE.SphereGeometry(s, 6, 5), rnd() < 0.7 ? sh : w2, x, y + s * 0.7, z); b.scale.y = 1.8; b.rotation.z = (rnd() - 0.5); g.add(b); }
  return g;
}
// a flight recorder: an orange box with a cylindrical beacon
export function makeRecorder() {
  const g = new THREE.Group(), or = lit([0.9, 0.3, 0.03], 0.55, 0.2, 'mhrec'), wh = lit([0.8, 0.8, 0.8], 0.5, 0.2, 'mhrecw'), st = lit([0.5, 0.5, 0.52], 0.4, 0.7, 'mhrecs');
  g.add(box(or, 0.5, 0.16, 0.32, 0, 0.08, 0)); const c = cyl(or, 0.11, 0.11, 0.3, 0.02, 0.27, 0, 20); c.rotation.x = Math.PI / 2; g.add(c); const bc = cyl(st, 0.025, 0.025, 0.12, 0.22, 0.24, 0, 10); bc.rotation.x = Math.PI / 2; g.add(bc);
  for (const z of [-0.09, 0.09]) g.add(box(wh, 0.5, 0.165, 0.035, 0, 0.08, z)); g.add(box(wh, 0.035, 0.165, 0.32, -0.12, 0.08, 0));
  return g;
}
// an old wooden shipwreck: keel, ribs, a fallen mast
export function makeWreck({ L = 34 } = {}) {
  const g = new THREE.Group(), wd = lit([0.16, 0.13, 0.1], 0.95, 0, 'mhwreck'), rnd = mulberry32(8);
  g.add(box(wd, L, 0.6, 0.7, 0, 0.3, 0));
  for (let i = 0; i < 26; i++) { const x = -L / 2 + 1 + i * (L - 2) / 25, w = 4.6 * Math.sin(Math.PI * (i + 1) / 27) ** 0.6, hh = (2 + rnd() * 2.2) * (rnd() < 0.18 ? 0.3 : 1);
    for (const s of [-1, 1]) { if (rnd() < 0.12) continue; const c = new THREE.QuadraticBezierCurve3(V3(x, 0.4, 0), V3(x, 0.3, s * w), V3(x + (rnd() - 0.5) * 0.4, hh, s * (w + 0.4))); const t = new THREE.Mesh(new THREE.TubeGeometry(c, 8, 0.14, 5), wd); t.castShadow = true; g.add(t); } }
  for (let i = 0; i < 9; i++) { const p = box(wd, 5 + rnd() * 6, 0.12, 0.35, (rnd() - 0.5) * L * 0.8, 0.5 + rnd() * 0.5, (rnd() - 0.5) * 6); p.rotation.y = (rnd() - 0.5) * 0.4; p.rotation.z = (rnd() - 0.5) * 0.2; g.add(p); }
  const mast = cyl(wd, 0.25, 0.4, 20, 3, 1.4, 4, 8); mast.rotation.z = 1.45; mast.rotation.y = 0.5; g.add(mast);
  return g;
}
// a dark seabed with ridges; returns the height function
export const bedH = (x, z) => 60 * fbm(x / 900, z / 900, 4) + 9 * fbm(x / 120, z / 120, 3) + 0.5 * fbm(x / 9, z / 9, 2) - 40;
export const bedC = (x, z, h, ny) => { const v = 0.6 + 0.6 * fbm(x / 40, z / 40, 3); const s = smoothstep(0.75, 0.95, ny ?? 1); return [0.3 * v * (0.6 + 0.4 * s), 0.31 * v * (0.6 + 0.4 * s), 0.29 * v]; };
// a flat-shaded person seen from behind (control rooms): torso, head, shoulders
export function makePerson(col = [0.03, 0.035, 0.045]) { const g = new THREE.Group(), m = lit(col, 0.9, 0, 'mhppl' + col[0]); const b = mesh(new THREE.CapsuleGeometry(0.2, 0.42, 6, 12), m, 0, 1.05, 0); b.scale.set(0.85, 1, 1.2); g.add(b); g.add(mesh(new THREE.SphereGeometry(0.115, 14, 10), m, 0, 1.56, 0)); g.add(box(m, 0.3, 0.5, 0.36, 0.02, 0.55, 0)); for (const s of [-1, 1]) { const a = mesh(new THREE.CapsuleGeometry(0.06, 0.4, 4, 8), m, 0.12, 1.02, s * 0.27); a.rotation.z = -0.9; g.add(a); } return g; }
export { basic, C };
