// LZ 129 Hindenburg (1936), built procedurally, plus the older zeppelins (LZ 1, Graf Zeppelin) from the same parts.
// Local axes: +x towards the nose, +y up, +z to port. Metres. The hull axis is y = 0, x = 0 is the middle of the hull.
// The covering, fins and cars can be cut away behind a burn front (a world-space clipping plane), revealing the
// ring-and-girder frame, which can glow red hot.
import * as THREE from 'three';
import { patchMaterial } from './atmos.js';
import { mergeGeos } from './city.js';
import { mulberry32 } from './util.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const HB = { L: 245, R: 20.5 };
export const lit = (c, r = 0.8, m = 0, key = 'hb', extra = {}) => patchMaterial(new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(...c), roughness: r, metalness: m }, extra)), { key });

// hull profile of LZ 129, normalised: u = x / L in [-0.5, 0.5], radius / R
const PROF = [[-122.5, 0], [-120.5, 2.2], [-117, 4.4], [-110, 7.2], [-95, 11.2], [-80, 14.6], [-60, 17.6], [-40, 19.4], [-20, 20.3], [0, 20.5], [20, 20.5], [40, 20.3],
  [60, 19.6], [75, 18.6], [90, 16.6], [100, 14.4], [108, 12.0], [114, 9.4], [118, 6.8], [121, 3.8], [122.2, 1.6], [122.5, 0]];
const profCurve = new THREE.SplineCurve(PROF.map(([x, r]) => new THREE.Vector2(x / 245, r / 20.5)));
const PROF_N = 160, PROF_PTS = [];
for (let i = 0; i <= 2000; i++) PROF_PTS.push(profCurve.getPoint(i / 2000));
export function radiusAt(xn) {                        // xn = x / L in [-0.5, 0.5] -> r / R
  if (xn <= -0.5 || xn >= 0.5) return 0;
  let lo = 0, hi = PROF_PTS.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (PROF_PTS[m].x < xn) lo = m; else hi = m; }
  const a = PROF_PTS[lo], b = PROF_PTS[hi], k = (xn - a.x) / Math.max(1e-6, b.x - a.x);
  return Math.max(0, a.y + (b.y - a.y) * k);
}

// hull surface between x0 and x1 (local metres) and around phi0..phi1 (phi = 0 on the port side +z, pi/2 at the bottom)
function hullPatch(L, R, { x0 = -L / 2, x1 = L / 2, phi0 = 0, phi1 = Math.PI * 2, nx = PROF_N, nphi = 72, scale = 1, sides = 0 } = {}) {
  const pos = [], uv = [], nor = [], idx = [];
  for (let i = 0; i <= nx; i++) {
    // denser stations near the ends
    const s = i / nx, x = x0 + (x1 - x0) * s, r = radiusAt(x / L) * R * scale;
    const dr = (radiusAt((x + 0.5) / L) - radiusAt((x - 0.5) / L)) * R;   // slope for the normal
    for (let j = 0; j <= nphi; j++) {
      let phi = phi0 + (phi1 - phi0) * j / nphi;
      if (sides) phi = phi0 + (phi1 - phi0) * (Math.round(j / nphi * sides) / sides);
      const cy = -Math.sin(phi), cz = Math.cos(phi);
      pos.push(x, r * cy, r * cz);
      const n = V3(-dr, cy, cz).normalize(); nor.push(n.x, n.y, n.z);
      uv.push((x + L / 2) / L, j / nphi);
    }
  }
  for (let i = 0; i < nx; i++) for (let j = 0; j < nphi; j++) { const a = i * (nphi + 1) + j, b = a + nphi + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); return g;
}

// the doped cotton covering: silver panels between the longitudinal girders, faint ring lines, weathering
function coverTexture(seed, rings) {
  const w = 4096, h = 1024, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const rnd = mulberry32(seed);
  g.fillStyle = '#bfc2c4'; g.fillRect(0, 0, w, h);
  // panels: each bay between rings and between longitudinals slightly different
  const nl = 36;
  for (let r = 0; r < rings.length - 1; r++) for (let k = 0; k < nl; k++) {
    const x0 = rings[r] * w, x1 = rings[r + 1] * w, y0 = k / nl * h, y1 = (k + 1) / nl * h, v = 186 + rnd() * 18;
    g.fillStyle = `rgb(${v | 0},${(v + 2) | 0},${(v + 4) | 0})`; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    // sag shading in the middle of the panel
    const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, 'rgba(0,0,0,0.05)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.05)'); gr.addColorStop(1, 'rgba(0,0,0,0.06)');
    g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  }
  g.strokeStyle = 'rgba(70,72,76,0.22)'; g.lineWidth = 2;
  for (let k = 0; k <= nl; k++) { g.beginPath(); g.moveTo(0, k / nl * h); g.lineTo(w, k / nl * h); g.stroke(); }
  g.lineWidth = 3; g.strokeStyle = 'rgba(80,80,84,0.3)';
  for (const r of rings) { g.beginPath(); g.moveTo(r * w, 0); g.lineTo(r * w, h); g.stroke(); }
  // streaks of grime under the longitudinals
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(60,60,60,${0.02 + rnd() * 0.03})`; g.fillRect(rnd() * w, rnd() * h, 30 + rnd() * 200, 2 + rnd() * 3); }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function letterTexture(name, reg) {
  const w = 2048, h = 512, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.clearRect(0, 0, w, h); g.fillStyle = '#7d1712';
  g.font = 'bold 300px "UnifrakturMaguntia", "Old English Text MT", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(name, w / 2, h * 0.42);
  if (reg) { g.font = 'bold 110px Georgia, serif'; g.fillStyle = '#1a1a1a'; g.fillText(reg, w / 2, h * 0.86); }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}
// the tail-fin marking: a red band with a white disc (no emblem)
function finMarkTexture() {
  const w = 512, h = 256, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = '#a3161a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f2efe8'; g.beginPath(); g.arc(w / 2, h / 2, h * 0.36, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function finGeometry(rootX0, rootX1, tipX0, tipX1, span, thick) {
  const s = new THREE.Shape(); s.moveTo(rootX0, 0); s.lineTo(rootX1, 0); s.lineTo(tipX1, span); s.lineTo(tipX0, span); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelThickness: thick * 0.4, bevelSize: thick * 0.4, bevelSegments: 2 });
  g.translate(0, 0, -thick / 2); return g;
}

// propeller: 4 blades around +x
function propGeo(r) {
  const gs = [];
  for (let k = 0; k < 4; k++) { const b = new THREE.BoxGeometry(0.12, r, 0.45); b.translate(0, r / 2, 0); b.rotateX(k * Math.PI / 2); gs.push(b); }
  gs.push(new THREE.SphereGeometry(0.35, 10, 8)); return mergeGeos(gs);
}

// options: L, R (hull), kind 'lz129' | 'graf' | 'lz1', name lettering, night lights
export function makeAirship({ L = HB.L, R = HB.R, kind = 'lz129', name = 'Hindenburg', reg = 'D-LZ129', lights = 0, seed = 129, frame = true, cells = false } = {}) {
  const group = new THREE.Group(), inner = new THREE.Group(); group.add(inner);
  const clip = new THREE.Plane(V3(1, 0, 0), 1e5);       // keeps x_world_along_axis < burn front; default: keep everything
  const clipping = [clip];
  const nRings = kind === 'lz1' ? 16 : 16, ringX = [];
  for (let i = 0; i <= nRings; i++) ringX.push(-L / 2 + L * (0.04 + 0.92 * i / nRings));
  // covering
  const coverM = lit([1, 1, 1], 0.55, 0.15, 'hbcover', { map: coverTexture(seed, ringX.map(x => (x + L / 2) / L)), clippingPlanes: clipping, clipShadows: true, side: THREE.DoubleSide });
  const hull = new THREE.Mesh(hullPatch(L, R, { nphi: 72 }), coverM); hull.castShadow = hull.receiveShadow = true; inner.add(hull);
  // lettering on both sides near the nose
  if (name) {
    const lm = lit([1, 1, 1], 0.6, 0.05, 'hbletters', { map: letterTexture(name, reg), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, clippingPlanes: clipping });
    for (const side of [1, -1]) {
      const g = hullPatch(L, R, { x0: L * 0.06, x1: L * 0.3, phi0: side > 0 ? -0.2 : Math.PI - 0.62, phi1: side > 0 ? 0.62 : Math.PI + 0.2, nx: 40, nphi: 16, scale: 1.003 });
      const P = g.attributes.position, uv = g.attributes.uv; let y0 = 1e9, y1 = -1e9; for (let i = 0; i < P.count; i++) { y0 = Math.min(y0, P.getY(i)); y1 = Math.max(y1, P.getY(i)); }
      const xa = L * 0.06, xb = L * 0.3;
      for (let i = 0; i < P.count; i++) { const u = (P.getX(i) - xa) / (xb - xa); uv.setXY(i, side > 0 ? u : 1 - u, (P.getY(i) - y0) / (y1 - y0)); }
      const m = new THREE.Mesh(g, lm); inner.add(m);
    }
  }
  // fins
  const finM = lit([0.78, 0.79, 0.8], 0.55, 0.15, 'hbfin', { clippingPlanes: clipping, clipShadows: true });
  const xt = -L / 2, finSpan = R * (kind === 'lz1' ? 0.5 : 0.9);
  const fg = finGeometry(xt + L * 0.035, xt + L * 0.17, xt + L * 0.012, xt + L * 0.075, finSpan, 1.0);
  const markM = lit([1, 1, 1], 0.6, 0, 'hbmark', { map: finMarkTexture(), clippingPlanes: clipping, polygonOffset: true, polygonOffsetFactor: -2 });
  const fins = [];
  for (let k = 0; k < 4; k++) {
    const f = new THREE.Mesh(fg, finM); f.castShadow = true;
    const a = k * Math.PI / 2;                          // 0 up, pi/2 port, pi down, 3pi/2 starboard
    const root = radiusAt((xt + L * 0.1) / L) * R * 0.55;
    const holder = new THREE.Group(); holder.rotation.x = -a; f.position.y = root; holder.add(f); inner.add(holder); fins.push(holder);
    // markings on the vertical fins, both faces
    if (kind === 'lz129' && (k === 0 || k === 2)) for (const s of [1, -1]) {
      const mk = new THREE.Mesh(new THREE.PlaneGeometry(L * 0.07, finSpan * 0.42), markM);
      mk.position.set(xt + L * 0.07, root + finSpan * 0.42, s * 0.75); if (s < 0) mk.rotation.y = Math.PI; holder.add(mk);
    }
  }
  // cars: control car under the nose, engine cars on struts
  const carM = lit([0.62, 0.63, 0.64], 0.45, 0.4, 'hbcar', { clippingPlanes: clipping, clipShadows: true });
  const glassM = lit([0.05, 0.06, 0.07], 0.15, 0.6, 'hbglass', { emissive: new THREE.Color(1, 0.78, 0.48), emissiveIntensity: 0.0, clippingPlanes: clipping });
  const darkM = lit([0.08, 0.08, 0.09], 0.5, 0.3, 'hbdark', { clippingPlanes: clipping });
  const ctrlX = kind === 'lz1' ? 0 : L * 0.33, ry = -radiusAt(ctrlX / L) * R;
  if (kind !== 'lz1') {
    const cc = new THREE.Mesh(new THREE.CapsuleGeometry(1.7, 8, 6, 14), carM); cc.rotation.z = Math.PI / 2; cc.scale.set(1, 1, 1.15); cc.position.set(ctrlX, ry - 1.2, 0); cc.castShadow = true; inner.add(cc);
    const win = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.9, 3.9), glassM); win.position.set(ctrlX + 0.4, ry - 1.0, 0); inner.add(win);
  } else {
    for (const gx of [-L * 0.27, L * 0.27]) { const gc = new THREE.Mesh(new THREE.BoxGeometry(7, 1.6, 1.9), darkM); gc.position.set(gx, -radiusAt(gx / L) * R - 2.5, 0); inner.add(gc); }
  }
  const props = [], engines = [];
  const engList = kind === 'lz129' ? [[-L * 0.08, 1], [-L * 0.08, -1], [-L * 0.2, 1], [-L * 0.2, -1]]
    : kind === 'graf' ? [[-L * 0.05, 1], [-L * 0.05, -1], [-L * 0.17, 1], [-L * 0.17, -1], [-L * 0.24, 0]] : [[-L * 0.27, 0], [L * 0.27, 0]];
  const pg = propGeo(kind === 'lz1' ? 1.2 : 2.6);
  engList.forEach(([ex, s], i) => {
    const rr = radiusAt(ex / L) * R, low = i < 2 ? 0.78 : 0.55;
    const ang = s === 0 ? Math.PI / 2 : (Math.PI / 2 - s * Math.acos(low));
    const hx = Math.cos(ang) * rr, hy = -Math.sin(ang) * rr;       // point on the hull
    const p = V3(ex, hy - 3.4, s === 0 ? 0 : s * (Math.abs(hx) + 3.8));
    if (kind === 'lz1') p.set(ex, -radiusAt(ex / L) * R - 2.5, 0);
    const e = new THREE.Mesh(new THREE.CapsuleGeometry(kind === 'lz1' ? 0.6 : 1.25, kind === 'lz1' ? 2 : 4.2, 6, 12), carM); e.rotation.z = Math.PI / 2; e.position.copy(p); e.castShadow = true; inner.add(e); engines.push(e);
    if (kind !== 'lz1') for (const dz of [-0.6, 0.6]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1, 6), darkM); const a = V3(ex + dz * 2, hy * 0.97, Math.sign(hx || 1) * Math.abs(hx) * 0.97 * (s === 0 ? 0 : 1)), b = p.clone().add(V3(dz * 2, 0.8, 0)); st.position.copy(a).add(b).multiplyScalar(0.5); st.scale.y = a.distanceTo(b); st.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize()); inner.add(st); }
    const pr = new THREE.Mesh(pg, darkM); pr.position.copy(p).add(V3(-(kind === 'lz1' ? 1.8 : 3.6), 0, 0)); inner.add(pr); props.push(pr);
  });
  // passenger windows: two rows of slanted windows each side, behind the control car
  const winM = lit([0.06, 0.07, 0.08], 0.2, 0.5, 'hbwin', { emissive: new THREE.Color(1, 0.8, 0.5), emissiveIntensity: 0, clippingPlanes: clipping });
  if (kind === 'lz129') {
    const wg = [];
    for (const side of [1, -1]) for (let x = L * 0.12; x < L * 0.235; x += 2.2) for (const [phiDeg, hgt] of [[58, 1.25], [66, 0.9]]) {
      const phi = THREE.MathUtils.degToRad(side > 0 ? phiDeg : 180 - phiDeg), r = radiusAt(x / L) * R * 1.004;
      const b = new THREE.BoxGeometry(1.7, hgt, 0.08); b.rotateX(side > 0 ? -phi : -phi + Math.PI); b.translate(x, -Math.sin(phi) * r, Math.cos(phi) * r); wg.push(b);
    }
    const wins = new THREE.Mesh(mergeGeos(wg), winM); inner.add(wins);
  }
  // frame: ring girders and longitudinals (visible where the covering is gone, or in the hangar)
  let frameMesh = null, frameM = null;
  if (frame) {
    frameM = lit([0.55, 0.56, 0.58], 0.45, 0.7, 'hbframe', { emissive: new THREE.Color(1, 0.32, 0.06), emissiveIntensity: 0 });
    const fg2 = [];
    for (const x of ringX) {
      const r = radiusAt(x / L) * R * 0.985; if (r < 1) continue;
      const tg = new THREE.TorusGeometry(r, kind === 'lz1' ? 0.12 : 0.42, 4, 36); tg.rotateY(Math.PI / 2); tg.translate(x, 0, 0); fg2.push(tg);
      // wire bracing: a few chords across the ring
      for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, b = a + Math.PI * 0.62; const p0 = V3(x, Math.sin(a) * r, Math.cos(a) * r), p1 = V3(x, Math.sin(b) * r, Math.cos(b) * r); const c = new THREE.CylinderGeometry(0.05, 0.05, p0.distanceTo(p1), 3); c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), p1.clone().sub(p0).normalize())); const m = p0.clone().add(p1).multiplyScalar(0.5); c.translate(m.x, m.y, m.z); fg2.push(c); }
    }
    for (let k = 0; k < 36; k++) {
      const a = k / 36 * Math.PI * 2, pts = [];
      for (let i = 0; i <= 60; i++) { const x = -L / 2 + L * (0.005 + 0.99 * i / 60), r = radiusAt(x / L) * R * 0.985; pts.push(V3(x, Math.sin(a) * r, Math.cos(a) * r)); }
      fg2.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, kind === 'lz1' ? 0.08 : 0.22, 3, false));
    }
    // the axial gangway / keel along the bottom
    const keel = []; for (let i = 0; i <= 40; i++) { const x = -L / 2 + L * (0.04 + 0.92 * i / 40); keel.push(V3(x, -radiusAt(x / L) * R * 0.9, 0)); }
    fg2.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(keel), 40, 0.7, 4, false));
    frameMesh = new THREE.Mesh(mergeGeos(fg2), frameM); frameMesh.castShadow = true; inner.add(frameMesh);
  }
  // gas cells (cutaway or construction shots)
  let cellMesh = null;
  if (cells) {
    const cg = [];
    for (let i = 0; i < ringX.length - 1; i++) { const xm = (ringX[i] + ringX[i + 1]) / 2, w = (ringX[i + 1] - ringX[i]) / 2, r = radiusAt(xm / L) * R * 0.92; const s = new THREE.SphereGeometry(1, 28, 18); s.scale(w * 0.98, r, r); s.translate(xm, 0, 0); cg.push(s); }
    cellMesh = new THREE.Mesh(mergeGeos(cg), lit([0.82, 0.74, 0.6], 0.8, 0, 'hbcell', { transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }));
    cellMesh.renderOrder = 2; inner.add(cellMesh);
  }
  // navigation lights
  const navs = [];
  if (lights) for (const [p, c] of [[V3(ctrlX, ry - 2.5, 0), [1, 0.95, 0.85]], [V3(-L / 2 + 2, 0, 0), [1, 1, 1]], [V3(L * 0.2, -radiusAt(0.2) * R * 0.7, R * 0.72), [0.2, 1, 0.3]], [V3(L * 0.2, -radiusAt(0.2) * R * 0.7, -R * 0.72), [1, 0.1, 0.1]]]) {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c).multiplyScalar(8) })); l.position.copy(p); inner.add(l); navs.push(l);
  }
  function setNight(k) { glassM.emissiveIntensity = 1.6 * k; winM.emissiveIntensity = 2.2 * k; }
  setNight(lights);
  const api = {
    group, inner, hull, fins, props, engines, frameMesh, cellMesh, clip, ringX, L, R, kind,
    mats: { coverM, finM, carM, glassM, winM, frameM, markM },
    setNight,
    spin(t, rpm = 900) { props.forEach((p, i) => { p.rotation.x = t * rpm / 60 * Math.PI * 2 + i; }); },
    // burn front at local x: the covering behind it (x < burnX) is gone. Call after the group's world matrix is final.
    setBurn(burnX) {
      group.updateMatrixWorld(true);
      if (burnX === null || burnX === undefined) { clip.normal.set(1, 0, 0); clip.constant = 1e5; return; }
      // plane in local space: x - burnX >= 0 kept  -> n = +x_local, constant = -burnX
      const lp = new THREE.Plane(V3(1, 0, 0), -burnX); lp.applyMatrix4(inner.matrixWorld); clip.copy(lp);
    },
    showCover(v) { hull.visible = v; fins.forEach(f => f.visible = v); },
    toWorld(p) { inner.updateMatrixWorld(true); return p.clone().applyMatrix4(inner.matrixWorld); },
  };
  return api;
}

// simple instanced crowd of standing people (coats and hats) at a list of positions; returns the meshes and a setter
export function makeCrowd(n, place, { seed = 7, colors = null, scale = 1 } = {}) {
  const rnd = mulberry32(seed);
  const body = new THREE.CylinderGeometry(0.2, 0.27, 1.45, 7); body.translate(0, 0.72, 0);
  const head = new THREE.SphereGeometry(0.14, 8, 6); head.translate(0, 1.6, 0);
  const hat = new THREE.CylinderGeometry(0.19, 0.19, 0.1, 8); hat.translate(0, 1.73, 0);
  const cols = colors || [[0.07, 0.07, 0.08], [0.14, 0.12, 0.1], [0.28, 0.26, 0.24], [0.45, 0.42, 0.36], [0.18, 0.2, 0.26], [0.6, 0.58, 0.52]];
  const B = new THREE.InstancedMesh(body, lit([1, 1, 1], 0.9, 0, 'hbcrowd'), n), Hd = new THREE.InstancedMesh(head, lit([0.6, 0.46, 0.36], 0.8, 0, 'hbhead'), n), Ht = new THREE.InstancedMesh(hat, lit([0.05, 0.05, 0.05], 0.8, 0, 'hbhat'), n);
  const M = new THREE.Matrix4(), col = new THREE.Color(), q = new THREE.Quaternion(), S = new THREE.Vector3(scale, scale, scale);
  const pos = [];
  for (let i = 0; i < n; i++) { const p = place(i, rnd); pos.push(p); col.setRGB(...cols[Math.floor(rnd() * cols.length)]); B.setColorAt(i, col); }
  function set(fn) {
    for (let i = 0; i < n; i++) { const p = fn ? fn(i, pos[i]) : pos[i]; M.compose(p, q, S); B.setMatrixAt(i, M); Hd.setMatrixAt(i, M); Ht.setMatrixAt(i, M); }
    B.instanceMatrix.needsUpdate = Hd.instanceMatrix.needsUpdate = Ht.instanceMatrix.needsUpdate = true;
  }
  set(); B.castShadow = true;
  const g = new THREE.Group(); g.add(B, Hd, Ht);
  return { group: g, pos, set, body: B };
}
