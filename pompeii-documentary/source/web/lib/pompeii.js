// POMPEII, 79 AD: the set. The walled town on its low plateau (street grid, insulae of plastered houses with
// terracotta roofs, the Forum with the Temple of Jupiter, the amphitheatre), the plain with vineyards, the bay to
// the west and Vesuvius to the north-west. World axes: +x east, +z south, metres. Town centre at the origin.
import * as THREE from 'three';
import { patchMaterial, ATM } from './atmos.js';
import { mulberry32, smoothstep, clamp, lerp } from './util.js';
import { mergeGeos } from './city.js';
import { makeDaySky, sunDir, dayLights } from './daysky.js';

export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const C = (r, g, b) => new THREE.Color(r, g, b);
export function lit(c, r = 0.9, m = 0, key = 'pm', extra = {}) { return patchMaterial(new THREE.MeshStandardMaterial(Object.assign({ color: Array.isArray(c) ? C(...c) : c, roughness: r, metalness: m }, extra)), { key }); }
export function glow(c) { return new THREE.MeshBasicMaterial({ color: C(...c), fog: false }); }

// key places
export const VES = V3(-3300, 0, -8600);      // Vesuvius summit (x, z), about 9.2 km north-north-west of the town
export const VES_H = 1700;                   // the pre-79 mountain, a single tall cone
export const VTOP = V3(VES.x, VES_H, VES.z);
export const TOWN = { rx: 620, rz: 360 };    // the walls: an ellipse around the plateau
export const FORUM = { x: -250, z: 60, w: 38, l: 150 };
export const AMPHI = V3(430, 0, 230);
export const coastX = (z) => -1500 + 0.12 * z;   // the shoreline in 79 AD, west of the town

// ---------------- terrain ----------------
function hash2(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hash2(xi, zi), b = hash2(xi + 1, zi), c = hash2(xi, zi + 1), d = hash2(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, z, o = 5) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, z * f); f *= 2.03; a *= 0.5; } return s; }
export const TOPTS = { crater: false };
export function terrainH(x, z) {
  const d = Math.hypot(x - VES.x, z - VES.z);
  const ang = Math.atan2(z - VES.z, x - VES.x);
  // the cone, with radial ravines
  const k = Math.max(0, 1 - d / 7800);
  let h = VES_H * (0.55 * Math.pow(k, 2.4) + 0.45 * Math.pow(k, 1.25)) * (1 + 0.05 * Math.sin(ang * 23 + d * 0.002) * k);
  if (d < 900) h = lerp(h, VES_H * 0.985, smoothstep(900, 500, d));   // a broad, rounded summit
  h += (fbm(x / 900, z / 900) - 0.5) * 80 * (0.3 + k);
  if (TOPTS.crater && d < 520) h -= smoothstep(520, 380, d) * 300;
  // crater lip
  // the plain: a gentle rise to the town plateau, falling to the sea in the west
  h += 6 + (fbm(x / 1500 + 7, z / 1500) - 0.5) * 18;
  const town = Math.max(0, 1 - Math.hypot(x / (TOWN.rx * 1.5), z / (TOWN.rz * 1.6)));
  h = lerp(h, 0, smoothstep(0.0, 0.35, town));
  const cx = coastX(z), sea = smoothstep(cx + 260, cx - 120, x);
  h = lerp(h, -14, sea);
  // the hills to the south-east (Monti Lattari), across the river plain
  const hl = Math.max(0, (z - 2600) / 4000) * Math.max(0, (x + 3000) / 9000);
  h += 900 * Math.pow(Math.min(1, hl), 1.4) * (0.7 + 0.6 * fbm(x / 1200, z / 1200));
  return h;
}

export function makeTerrain(ctx, { size = 36000, seg = 640, cx = -3000, cz = -2000 } = {}) {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg); geo.rotateX(-Math.PI / 2); geo.translate(cx, 0, cz);
  const P = geo.attributes.position, n = P.count;
  const col = new Float32Array(n * 3), base = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const x = P.getX(i), z = P.getZ(i), h = terrainH(x, z); P.setY(i, h);
  }
  geo.computeVertexNormals();
  const N = geo.attributes.normal;
  for (let i = 0; i < n; i++) {
    const x = P.getX(i), z = P.getZ(i), h = P.getY(i), ny = N.getY(i);
    const v = 0.85 + 0.3 * fbm(x / 140, z / 140, 3);
    // a patchwork of fields: wheat, vines, olive groves, fallow
    const fp = fbm(x / 260 + 3.1, z / 260 - 1.7, 2), fq = hash2(Math.floor(x / 180), Math.floor(z / 140));
    const FIELDS = [[0.1, 0.13, 0.05], [0.2, 0.18, 0.09], [0.08, 0.11, 0.045], [0.15, 0.15, 0.08], [0.12, 0.15, 0.06]];
    let c = FIELDS[Math.floor(fq * 4.999)].map(q => q * v * (0.9 + 0.2 * fp));
    if (h > 500) c = c.map((q, j) => lerp(q, [0.1, 0.11, 0.06][j] * v, smoothstep(500, 1100, h)));   // woods
    if (h > 1250) c = c.map((q, j) => lerp(q, [0.17, 0.155, 0.13][j] * v, smoothstep(1250, 1550, h))); // bare top
    if (ny < 0.82) c = c.map((q, j) => lerp(q, [0.14, 0.12, 0.09][j] * v, smoothstep(0.82, 0.6, ny)));
    if (h < -2) c = [0.12, 0.11, 0.09];
    base.set(c, i * 3); col.set(c, i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = lit([1, 1, 1], 0.98, 0, 'pmterr', { vertexColors: true });
  const mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true;
  // ash: blend every vertex towards grey, more near the mountain and downwind (south-east)
  mesh.setAsh = (a) => {
    for (let i = 0; i < n; i++) {
      const x = P.getX(i), z = P.getZ(i);
      const dw = clamp(0.55 + 0.45 * (((x - VES.x) * 0.55 + (z - VES.z) * 0.83) / 9000), 0, 1);
      const k = clamp(a * (0.35 + 0.65 * dw), 0, 1);
      for (let j = 0; j < 3; j++) col[i * 3 + j] = lerp(base[i * 3 + j], [0.3, 0.29, 0.27][j], k);
    }
    geo.attributes.color.needsUpdate = true;
  };
  return mesh;
}

export function makeSea(ctx, { size = 60000 } = {}) {
  const m = lit([0.02, 0.05, 0.07], 0.12, 0.0, 'pmsea');
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m); sea.rotation.x = -Math.PI / 2; sea.position.set(-size / 2 + 500, -1.5, 0); sea.receiveShadow = true;
  return sea;
}

// ---------------- the town ----------------
const PLASTER = [[0.62, 0.56, 0.45], [0.66, 0.6, 0.5], [0.55, 0.42, 0.3], [0.6, 0.3, 0.2], [0.68, 0.64, 0.56], [0.5, 0.45, 0.36], [0.62, 0.5, 0.32], [0.56, 0.24, 0.16]];
export const inTown = (x, z, m = 1) => (x / (TOWN.rx * m)) ** 2 + (z / (TOWN.rz * m)) ** 2 < 1;
function hipRoofGeo() {
  // unit hip roof on a 1x1 base at y=0, height 1, ridge along x (half length 0.25)
  const g = new THREE.BufferGeometry();
  const p = [-0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5, -0.25, 1, 0, 0.25, 1, 0];
  const idx = [0, 4, 5, 0, 5, 1, 1, 5, 2, 2, 5, 4, 2, 4, 3, 3, 4, 0];
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx);
  const ng = g.toNonIndexed(); ng.computeVertexNormals(); return ng;
}
// streets: x lines and z lines of the grid (the two main streets wider)
export const STREETS_X = [-520, -430, -340, -250 - 19, -250 + 19, -160, -60, 40, 150, 250, 350, 450, 540];   // north-south streets (x)
export const STREETS_Z = [-280, -190, -100, -20, 60 + 50, 160, 250, 320];                                      // east-west streets (z)
export const MAIN_Z = -20;   // the "Via dell'Abbondanza" of our grid
export const MAIN_X = 150;   // the "Via Stabiana"
const SW = (main) => (main ? 8.5 : 6);
function streetDist(x, z) {
  let d = 1e9;
  for (const sx of STREETS_X) d = Math.min(d, Math.abs(x - sx) - SW(sx === MAIN_X) / 2);
  for (const sz of STREETS_Z) d = Math.min(d, Math.abs(z - sz) - SW(sz === MAIN_Z) / 2);
  return d;
}
const inForum = (x, z, pad = 0) => Math.abs(x - FORUM.x) < FORUM.w / 2 + 14 + pad && Math.abs(z - FORUM.z) < FORUM.l / 2 + 22 + pad;
const inAmphi = (x, z, pad = 0) => ((x - AMPHI.x) / (70 + pad)) ** 2 + ((z - AMPHI.z) / (56 + pad)) ** 2 < 1;

export function buildTown(ctx, { seed = 79, lod = 1, shadows = true } = {}) {
  const rnd = mulberry32(seed);
  const boxes = [], roofs = [], doors = [];
  const xs = STREETS_X.slice().sort((a, b) => a - b), zs = STREETS_Z.slice().sort((a, b) => a - b);
  const edgesX = [-TOWN.rx, ...xs, TOWN.rx], edgesZ = [-TOWN.rz, ...zs, TOWN.rz];
  for (let i = 0; i < edgesX.length - 1; i++) for (let j = 0; j < edgesZ.length - 1; j++) {
    const ax = edgesX[i] + SW(edgesX[i] === MAIN_X) / 2 + 0.6, bx = edgesX[i + 1] - SW(edgesX[i + 1] === MAIN_X) / 2 - 0.6;
    const az = edgesZ[j] + SW(edgesZ[j] === MAIN_Z) / 2 + 0.6, bz = edgesZ[j + 1] - SW(edgesZ[j + 1] === MAIN_Z) / 2 - 0.6;
    if (bx - ax < 8 || bz - az < 8) continue;
    // an insula: houses along its two long sides, each running to the middle, with a garden or atrium gap
    const along = (bz - az) > (bx - ax) ? 'z' : 'x';
    const L0 = along === 'z' ? az : ax, L1 = along === 'z' ? bz : bx, W0 = along === 'z' ? ax : az, W1 = along === 'z' ? bx : bz;
    const mid = (W0 + W1) / 2;
    for (const side of [0, 1]) {
      let s = L0;
      while (s < L1 - 4) {
        const w = Math.min(L1 - s, 7 + rnd() * 9);
        const deep = (W1 - W0) / 2 - (rnd() < 0.35 ? 3 + rnd() * 6 : 0.3);
        const d0 = side ? W1 - deep : W0, d1 = side ? W1 : W0 + deep;
        const cxl = s + w / 2, cwl = (d0 + d1) / 2;
        const x = along === 'z' ? cwl : cxl, z = along === 'z' ? cxl : cwl;
        const bw = along === 'z' ? d1 - d0 : w - 0.25, bd = along === 'z' ? w - 0.25 : d1 - d0;
        if (!inTown(x, z, 0.97) || inForum(x, z) || inAmphi(x, z, 6)) { s += w; continue; }
        const two = rnd() < 0.28;
        const h = two ? 7.2 + rnd() * 1.6 : 4.4 + rnd() * 1.4;
        const pc = PLASTER[Math.floor(rnd() * PLASTER.length)], v = 0.85 + rnd() * 0.25;
        boxes.push({ x, z, w: bw, d: bd, h, col: [pc[0] * v, pc[1] * v, pc[2] * v] });
        if (rnd() < 0.9) {
          // roof: two hipped halves around an atrium opening in bigger houses
          const rv = 0.8 + rnd() * 0.3, rc = [0.46 * rv, 0.2 * rv, 0.12 * rv];
          if (bw > 9 && bd > 9 && rnd() < 0.6) {
            const ax2 = along === 'z' ? 'x' : 'z';
            for (const hlf of [-1, 1]) {
              const ow = ax2 === 'x' ? bw * 0.42 : bw + 0.6, od = ax2 === 'z' ? bd * 0.42 : bd + 0.6;
              roofs.push({ x: x + (ax2 === 'x' ? hlf * bw * 0.29 : 0), z: z + (ax2 === 'z' ? hlf * bd * 0.29 : 0), w: ow, d: od, y: h, h: 1.6 + rnd() * 0.5, ry: ax2 === 'x' ? Math.PI / 2 : 0, col: rc });
            }
          } else roofs.push({ x, z, w: bw + 0.6, d: bd + 0.6, y: h, h: 1.4 + Math.min(bw, bd) * 0.12, ry: bw > bd ? 0 : Math.PI / 2, col: rc });
        }
        // a shop or house door on the street side
        const nx = along === 'z' ? (side ? 1 : -1) : 0, nz = along === 'x' ? (side ? 1 : -1) : 0;
        if (rnd() < 0.75) doors.push({ x: x + nx * (bw / 2 + 0.02), z: z + nz * (bd / 2 + 0.02), n: V3(nx, 0, nz), w: 1.6 + rnd() * 1.6, h: 2.5 + rnd() * 0.6 });
        s += w;
      }
    }
  }
  const group = new THREE.Group();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = V3(1, 1, 1), p = V3(0, 0, 0), up = V3(0, 1, 0), col = new THREE.Color();
  const bg = new THREE.BoxGeometry(1, 1, 1); bg.translate(0, 0.5, 0);
  const wallM = lit([1, 1, 1], 0.95, 0, 'pmhouse');
  const bi = new THREE.InstancedMesh(bg, wallM, boxes.length);
  boxes.forEach((b, i) => { m4.compose(p.set(b.x, 0, b.z), q.identity(), s.set(b.w, b.h, b.d)); bi.setMatrixAt(i, m4); bi.setColorAt(i, col.setRGB(...b.col)); });
  bi.castShadow = shadows; bi.receiveShadow = true; group.add(bi);
  const rm = lit([1, 1, 1], 0.75, 0, 'pmroof');
  const ri = new THREE.InstancedMesh(hipRoofGeo(), rm, roofs.length);
  roofs.forEach((r, i) => { q.setFromAxisAngle(up, r.ry); m4.compose(p.set(r.x, r.y, r.z), q, s.set(r.w, r.h, r.d)); ri.setMatrixAt(i, m4); ri.setColorAt(i, col.setRGB(...r.col)); });
  ri.castShadow = shadows; ri.receiveShadow = true; group.add(ri);
  const dm = lit([0.04, 0.03, 0.025], 0.9, 0, 'pmdoor');
  const di = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), dm, doors.length);
  doors.forEach((d, i) => { q.setFromUnitVectors(V3(0, 0, 1), d.n); m4.compose(p.set(d.x, 0, d.z), q, s.set(d.w, d.h, 1)); di.setMatrixAt(i, m4); });
  group.add(di);
  // streets (dark basalt) and raised pavements
  const streetM = lit([0.13, 0.125, 0.12], 0.85, 0, 'pmstreet');
  for (const sx of xs) { const w = SW(sx === MAIN_X); const g = new THREE.Mesh(new THREE.PlaneGeometry(w, TOWN.rz * 2), streetM); g.rotation.x = -Math.PI / 2; g.position.set(sx, 0.03, 0); g.receiveShadow = true; group.add(g); }
  for (const sz of zs) { const w = SW(sz === MAIN_Z); const g = new THREE.Mesh(new THREE.PlaneGeometry(TOWN.rx * 2, w), streetM); g.rotation.x = -Math.PI / 2; g.position.set(0, 0.035, sz); g.receiveShadow = true; group.add(g); }
  // the walls with towers
  const wallStone = lit([0.42, 0.38, 0.31], 0.95, 0, 'pmwall');
  const segs = 120, wg = [];
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2, a1 = ((i + 1) / segs) * Math.PI * 2;
    const ax = Math.cos(a0) * TOWN.rx, az = Math.sin(a0) * TOWN.rz, bx2 = Math.cos(a1) * TOWN.rx, bz2 = Math.sin(a1) * TOWN.rz;
    const L = Math.hypot(bx2 - ax, bz2 - az), a = Math.atan2(bz2 - az, bx2 - ax);
    // gaps for the gates where the main streets leave the town
    const mx = (ax + bx2) / 2, mz = (az + bz2) / 2;
    if (Math.abs(mz - MAIN_Z) < 10 || Math.abs(mx - MAIN_X) < 10 || Math.abs(mx + 430) < 8 && mz < 0) continue;
    const g = new THREE.BoxGeometry(L + 0.4, 8, 4); g.translate(0, 4, 0); g.rotateY(-a); g.translate(mx, 0, mz); wg.push(g);
    if (i % 8 === 0) { const t = new THREE.BoxGeometry(8, 13, 8); t.translate(0, 6.5, 0); t.rotateY(-a); t.translate(mx, 0, mz); wg.push(t); }
  }
  const wm = new THREE.Mesh(mergeGeos(wg), wallStone); wm.castShadow = shadows; wm.receiveShadow = true; group.add(wm);
  group.add(buildForum(ctx), buildAmphi(ctx));
  return { group, houses: bi, roofs: ri, boxes, roofList: roofs };
}

// ---------------- the Forum and the Temple of Jupiter ----------------
function paveTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); const rnd = mulberry32(11);
  g.fillStyle = '#b8b0a0'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) { let x = -rnd() * 60; while (x < 512) { const w = 40 + rnd() * 50, v = 150 + rnd() * 60; g.fillStyle = `rgb(${v},${v * 0.96},${v * 0.88})`; g.fillRect(x + 1, y + 1, w - 2, 30); x += w; } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 24); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const MARBLE = [0.72, 0.68, 0.6], TUFA = [0.58, 0.52, 0.42];
export function columnRow(list, { r = 0.45, h = 6, mat }) {
  const g = new THREE.CylinderGeometry(r * 0.88, r, h, 14); g.translate(0, h / 2, 0);
  const cap = new THREE.BoxGeometry(r * 2.6, r * 0.5, r * 2.6); cap.translate(0, h + r * 0.25, 0);
  const base = new THREE.BoxGeometry(r * 2.4, r * 0.4, r * 2.4); base.translate(0, r * 0.2, 0);
  const geo = mergeGeos([g, cap, base]);
  const im = new THREE.InstancedMesh(geo, mat, list.length), m4 = new THREE.Matrix4();
  list.forEach((p, i) => { m4.makeTranslation(p.x, p.y || 0, p.z); im.setMatrixAt(i, m4); });
  im.castShadow = true; im.receiveShadow = true; return im;
}
export function buildForum() {
  const g = new THREE.Group(); const { x, z, w, l } = FORUM;
  const pave = lit([0.42, 0.4, 0.35], 0.85, 0, 'pmpave', { map: paveTex() }), stone = lit(TUFA, 0.9, 0, 'pmtufa'), marble = lit(MARBLE, 0.6, 0, 'pmmarble');
  const roofM = lit([0.44, 0.2, 0.12], 0.75, 0, 'pmroof2');
  const floor = new THREE.Mesh(new THREE.BoxGeometry(w + 20, 0.3, l + 10), pave); floor.position.set(x, 0.15, z); floor.receiveShadow = true; g.add(floor);
  // two-storey porticoes on the long sides and the south end
  const cols = [];
  for (let k = 0; k <= 30; k++) for (const sx of [-1, 1]) cols.push({ x: x + sx * (w / 2 + 1), z: z - l / 2 + 8 + k * ((l - 8) / 30) });
  for (let k = 0; k <= 8; k++) cols.push({ x: x - w / 2 + 1 + k * (w - 2) / 8, z: z + l / 2 + 1 });
  g.add(columnRow(cols, { r: 0.42, h: 6.2, mat: stone }));
  for (const sx of [-1, 1]) {
    const ent = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, l - 6), stone); ent.position.set(x + sx * (w / 2 + 1), 6.9, z + 3); ent.castShadow = true; g.add(ent);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1, 9, l), lit([0.55, 0.47, 0.36], 0.95, 0, 'pmfwall')); back.position.set(x + sx * (w / 2 + 8), 4.5, z); back.castShadow = true; back.receiveShadow = true; g.add(back);
    const rf = new THREE.Mesh(new THREE.BoxGeometry(8, 0.5, l - 4), roofM); rf.position.set(x + sx * (w / 2 + 4.5), 7.6, z + 2); rf.rotation.z = sx * 0.18; rf.castShadow = true; g.add(rf);
  }
  // statue bases along the west side
  for (let k = 0; k < 9; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.4, 3), marble); b.position.set(x - w / 2 + 4, 1.2, z - l / 2 + 25 + k * 12); b.castShadow = true; g.add(b); }
  // the Temple of Jupiter at the north end, its back to Vesuvius
  const T = buildTemple({ w: 17, l: 37, h: 12, podium: 3, mat: stone, marble, roofM }); T.position.set(x, 0, z - l / 2 - 14); g.add(T);
  return g;
}
export function buildTemple({ w = 17, l = 37, h = 12, podium = 3, mat, marble, roofM, ncol = 6 }) {
  const g = new THREE.Group();
  const pod = new THREE.Mesh(new THREE.BoxGeometry(w, podium, l), mat); pod.position.y = podium / 2; pod.castShadow = pod.receiveShadow = true; g.add(pod);
  const steps = new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, podium, 6), mat); steps.position.set(0, podium / 2 - 0.4, l / 2 + 2); steps.scale.y = 0.75; g.add(steps);
  const cella = new THREE.Mesh(new THREE.BoxGeometry(w - 4, h, l * 0.55), lit([0.6, 0.54, 0.44], 0.9, 0, 'pmcella')); cella.position.set(0, podium + h / 2, -l * 0.18); cella.castShadow = cella.receiveShadow = true; g.add(cella);
  const cols = [];
  for (let i = 0; i < ncol; i++) for (let r = 0; r < 3; r++) cols.push({ x: -w / 2 + 1.3 + i * (w - 2.6) / (ncol - 1), y: podium, z: l / 2 - 1.5 - r * 4.2 });
  g.add(columnRow(cols, { r: 0.62, h, mat: marble }));
  const ent = new THREE.Mesh(new THREE.BoxGeometry(w, 1.6, l), marble); ent.position.y = podium + h + 0.8; ent.castShadow = true; g.add(ent);
  const roof = new THREE.Mesh(new THREE.BufferGeometry(), roofM);
  { const s = new THREE.Shape(); s.moveTo(-w / 2 - 0.4, 0); s.lineTo(w / 2 + 0.4, 0); s.lineTo(0, 3.6); s.lineTo(-w / 2 - 0.4, 0);
    roof.geometry = new THREE.ExtrudeGeometry(s, { depth: l + 0.6, bevelEnabled: false }).translate(0, 0, -l / 2 - 0.3); }
  roof.position.y = podium + h + 1.6; roof.castShadow = true; g.add(roof);
  const ped = new THREE.Mesh(new THREE.ShapeGeometry((() => { const s = new THREE.Shape(); s.moveTo(-w / 2 + 0.3, 0); s.lineTo(w / 2 - 0.3, 0); s.lineTo(0, 3.2); return s; })()), marble);
  ped.position.set(0, podium + h + 1.65, l / 2 + 0.32); g.add(ped);
  return g;
}

// ---------------- the amphitheatre ----------------
export function buildAmphi() {
  const g = new THREE.Group();
  const A = 67, B = 52, a = 33, b = 18;   // outer and arena half-axes
  const stone = lit([0.5, 0.45, 0.37], 0.95, 0, 'pmamphi'), sand = lit([0.55, 0.47, 0.34], 1, 0, 'pmsand');
  // seating: concentric elliptical tiers, as a lathe-like ring built per tier
  const tiers = 18, geos = [];
  for (let k = 0; k < tiers; k++) {
    const f0 = k / tiers, f1 = (k + 1) / tiers;
    const shape = new THREE.Shape(), hole = new THREE.Path(), N = 72;
    for (let i = 0; i <= N; i++) { const t = i / N * Math.PI * 2; const p = [Math.cos(t) * lerp(a + 2, A - 3, f1), Math.sin(t) * lerp(b + 2, B - 3, f1)]; i ? shape.lineTo(...p) : shape.moveTo(...p); }
    for (let i = 0; i <= N; i++) { const t = i / N * Math.PI * 2; const p = [Math.cos(t) * lerp(a + 2, A - 3, f0), Math.sin(t) * lerp(b + 2, B - 3, f0)]; i ? hole.lineTo(...p) : hole.moveTo(...p); }
    shape.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.6, bevelEnabled: false, curveSegments: 1 }); geo.rotateX(-Math.PI / 2); geo.translate(0, 1.5 + k * 0.6, 0); geos.push(geo);
  }
  const seats = new THREE.Mesh(mergeGeos(geos), stone); seats.castShadow = seats.receiveShadow = true; g.add(seats);
  // outer wall with arches (dark recesses)
  const wallS = new THREE.Shape(), wallH = new THREE.Path(), N = 96;
  for (let i = 0; i <= N; i++) { const t = i / N * Math.PI * 2; const p = [Math.cos(t) * A, Math.sin(t) * B]; i ? wallS.lineTo(...p) : wallS.moveTo(...p); }
  for (let i = 0; i <= N; i++) { const t = i / N * Math.PI * 2; const p = [Math.cos(t) * (A - 3), Math.sin(t) * (B - 3)]; i ? wallH.lineTo(...p) : wallH.moveTo(...p); }
  wallS.holes.push(wallH);
  const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(wallS, { depth: 13, bevelEnabled: false }).rotateX(-Math.PI / 2), stone); wall.castShadow = wall.receiveShadow = true; g.add(wall);
  const arch = new THREE.InstancedMesh(new THREE.PlaneGeometry(3.2, 5).translate(0, 2.5, 0), lit([0.06, 0.05, 0.04], 1, 0, 'pmarch'), 40), m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 2; const x = Math.cos(t) * (A + 0.05), z = Math.sin(t) * (B + 0.05); const n = V3(Math.cos(t) / A, 0, Math.sin(t) / B).normalize(); q.setFromUnitVectors(V3(0, 0, 1), n); m4.compose(V3(x, 0.2, z), q, V3(1, 1, 1)); arch.setMatrixAt(i, m4); }
  g.add(arch);
  const arena = new THREE.Mesh(new THREE.CircleGeometry(1, 48), sand); arena.rotation.x = -Math.PI / 2; arena.scale.set(a + 2, b + 2, 1); arena.position.y = 0.2; arena.receiveShadow = true; g.add(arena);
  g.position.copy(AMPHI);
  return g;
}

// ---------------- trees and vineyards ----------------
export function buildTrees(list, { tint = [0.06, 0.09, 0.035] } = {}) {
  const g = new THREE.Group(); if (!list.length) return g;
  const blob = (r, x, y, z) => { const b = new THREE.IcosahedronGeometry(r, 1); b.translate(x, y, z); return b; };
  const pine = mergeGeos([blob(0.8, 0, 0, 0), blob(0.6, 0.6, -0.1, 0.1), blob(0.6, -0.55, -0.05, -0.2), blob(0.5, 0.1, 0.1, 0.55), blob(0.5, -0.1, 0.05, -0.6)]); pine.scale(1.3, 0.38, 1.3);
  const cyp = new THREE.ConeGeometry(0.5, 1, 7); cyp.translate(0, 0.5, 0);
  const trunk = new THREE.CylinderGeometry(0.12, 0.2, 1, 5); trunk.translate(0, 0.5, 0);
  const cm = lit([1, 1, 1], 0.95, 0, 'pmcrown'), tm = lit([0.1, 0.075, 0.055], 0.95, 0, 'pmtrunk');
  const pines = list.filter(t => t.kind !== 'cypress'), cyps = list.filter(t => t.kind === 'cypress');
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
  if (pines.length) {
    const ci = new THREE.InstancedMesh(pine, cm, pines.length), ti = new THREE.InstancedMesh(trunk, tm, pines.length);
    pines.forEach((t, i) => {
      m4.compose(V3(t.x, t.y + t.h, t.z), q.setFromAxisAngle(V3(0, 1, 0), t.x * 0.37), V3(t.r, t.r, t.r)); ci.setMatrixAt(i, m4);
      const k = 0.8 + 0.4 * Math.abs(Math.sin(t.x * 1.7 + t.z)); ci.setColorAt(i, col.setRGB(tint[0] * k, tint[1] * k, tint[2] * k));
      m4.compose(V3(t.x, t.y, t.z), q.identity(), V3(t.r * 0.5, t.h, t.r * 0.5)); ti.setMatrixAt(i, m4);
    });
    ci.castShadow = true; ci.receiveShadow = true; g.add(ci, ti);
  }
  if (cyps.length) {
    const ci = new THREE.InstancedMesh(cyp, cm, cyps.length);
    cyps.forEach((t, i) => { m4.compose(V3(t.x, t.y, t.z), q.identity(), V3(t.r, t.h, t.r)); ci.setMatrixAt(i, m4); ci.setColorAt(i, col.setRGB(0.035, 0.06, 0.03)); });
    ci.castShadow = true; g.add(ci);
  }
  return g;
}
export function scatterTrees({ n = 9000, seed = 5, x0 = -5000, x1 = 3500, z0 = -6000, z1 = 2500, townTrees = 220 } = {}) {
  const rnd = mulberry32(seed), list = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0);
    if (inTown(x, z, 1.08)) continue;
    const y = terrainH(x, z); if (y < 1 || y > 1300) continue;
    list.push({ x, z, y, r: 4 + rnd() * 4, h: 8 + rnd() * 8, kind: rnd() < 0.3 ? 'cypress' : 'pine' });
  }
  // gardens inside the town
  for (let i = 0; i < townTrees; i++) {
    const x = (rnd() - 0.5) * TOWN.rx * 1.8, z = (rnd() - 0.5) * TOWN.rz * 1.8;
    if (!inTown(x, z, 0.95) || inForum(x, z, 5) || streetDist(x, z) < 2) continue;
    list.push({ x, z, y: 0, r: 2 + rnd() * 2, h: 4 + rnd() * 4, kind: rnd() < 0.45 ? 'cypress' : 'pine' });
  }
  return list;
}
export function buildVineyards({ seed = 3, n = 60, near = V3(0, 0, 0), spread = 2600 } = {}) {
  const rnd = mulberry32(seed), geos = [];
  const row = new THREE.BoxGeometry(1, 1.4, 0.8); row.translate(0, 0.7, 0);
  const items = [];
  for (let k = 0; k < n; k++) {
    const cx = near.x + (rnd() - 0.5) * spread, cz = near.z + (rnd() - 0.5) * spread;
    if (inTown(cx, cz, 1.15)) continue;
    const y0 = terrainH(cx, cz); if (y0 < 2) continue;
    const a = rnd() * Math.PI, L = 30 + rnd() * 50, rows = 8 + Math.floor(rnd() * 10);
    for (let r = 0; r < rows; r++) items.push({ x: cx + Math.cos(a + Math.PI / 2) * (r - rows / 2) * 2.4, z: cz + Math.sin(a + Math.PI / 2) * (r - rows / 2) * 2.4, a, L });
  }
  const im = new THREE.InstancedMesh(row, lit([0.08, 0.13, 0.04], 1, 0, 'pmvine'), items.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  items.forEach((it, i) => { m4.compose(V3(it.x, terrainH(it.x, it.z), it.z), q.setFromAxisAngle(V3(0, 1, 0), -it.a), V3(it.L, 1, 1)); im.setMatrixAt(i, m4); });
  im.receiveShadow = true; im.castShadow = true;
  return im;
}

// ---------------- people (simple tunics, for crowds at a distance) ----------------
export function makeRomans(n, place, { seed = 7, scale = 1 } = {}) {
  const rnd = mulberry32(seed);
  const body = new THREE.CylinderGeometry(0.17, 0.3, 1.4, 8); body.translate(0, 0.7, 0);
  const head = new THREE.SphereGeometry(0.13, 10, 8); head.translate(0, 1.56, 0);
  const cols = [[0.62, 0.58, 0.5], [0.5, 0.36, 0.22], [0.42, 0.14, 0.1], [0.3, 0.32, 0.38], [0.55, 0.48, 0.3], [0.68, 0.66, 0.6], [0.25, 0.2, 0.15]];
  const B = new THREE.InstancedMesh(body, lit([1, 1, 1], 0.95, 0, 'pmtunic'), n), Hd = new THREE.InstancedMesh(head, lit([0.5, 0.36, 0.26], 0.8, 0, 'pmhead'), n);
  const M = new THREE.Matrix4(), col = new THREE.Color(), q = new THREE.Quaternion(), S = V3(scale, scale, scale);
  const pos = [];
  for (let i = 0; i < n; i++) { pos.push(place(i, rnd)); col.setRGB(...cols[Math.floor(rnd() * cols.length)]); B.setColorAt(i, col); }
  function set(fn) {
    for (let i = 0; i < n; i++) { const p = fn ? fn(i, pos[i]) : { p: pos[i] }; const pp = p.p || p; q.setFromAxisAngle(V3(0, 1, 0), p.ry || 0); M.compose(pp, q, S); B.setMatrixAt(i, M); Hd.setMatrixAt(i, M); }
    B.instanceMatrix.needsUpdate = Hd.instanceMatrix.needsUpdate = true;
  }
  set(); B.castShadow = true; Hd.castShadow = true;
  const g = new THREE.Group(); g.add(B, Hd);
  return { group: g, pos, set };
}

// ---------------- the pumice fill that buries the town ----------------
export function makeFill({ rx = TOWN.rx * 1.6, rz = TOWN.rz * 1.8, color = [0.42, 0.4, 0.36] } = {}) {
  const g = new THREE.CircleGeometry(1, 64); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, lit(color, 1, 0, 'pmfill')); m.scale.set(rx, 1, rz); m.receiveShadow = true;
  m.setDepth = (d) => { m.position.y = d; m.visible = d > 0.02; };
  m.setDepth(0);
  return m;
}

// ---------------- the world ----------------
// mode: 'day' (before), 'ash' (the dark afternoon under the fall), 'night', 'dawn' (the last morning), 'after'
export const SUMMER_SKY = { uZenith: [0.09, 0.2, 0.46], uHorizon: [0.58, 0.64, 0.72], uCloudBright: [1.2, 1.16, 1.1], uCloudShade: [0.5, 0.52, 0.58], uCloudCover: 0.22, uCloudScale: 1.3, uSunCol: [1.25, 1.1, 0.92] };
export function pompeiiWorld(ctx, { near = 1, far = 60000, sun = [200, 45], sky = SUMMER_SKY, fog = [0.6, 0.66, 0.76], density = 0.000035, fogH = 700,
  sunI = 4.2, sunCol = [1, 0.93, 0.8], skyCol = [0.5, 0.58, 0.72], hemiI = 1.0, extent = 900, center = V3(0, 0, 0), town = true, trees = true, vines = true, ash = 0, glowCol = [0.35, 0.28, 0.2], exposure = null } = {}) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, ctx.aspect, near, far);
  const sd = sunDir(sun[0], sun[1]);
  const sk = makeDaySky({ noiseTex: ctx.noiseTex }); sk.uniforms.uSunDir.value.copy(sd);
  for (const [k, v] of Object.entries(sky || {})) { const u = sk.uniforms[k]; if (u && u.value?.setRGB && Array.isArray(v)) u.value.setRGB(...v); else if (u) u.value = v; }
  scene.add(sk);
  const L = dayLights(scene, { dir: sd, sunColor: C(...sunCol), sunI, skyColor: C(...skyCol), groundColor: C(0.2, 0.17, 0.12), hemiI, center, extent, near: 100, far: 12000 });
  ATM.uMoonDir.value.copy(sd); ATM.uLampMapOn.value = 0; ATM.uLampGain.value = 0;
  ATM.uFogColor.value.setRGB(...fog); ATM.uFogDensity.value = density; ATM.uFogHeight.value = fogH; ATM.uFogBase.value = 0;
  ATM.uGlowDir.value.set(sd.x, 0, sd.z).normalize(); ATM.uGlowCol.value.setRGB(...glowCol); ATM.uGlowPow.value = 6;
  ATM.uMoonHalo?.value?.setRGB?.(0.3, 0.25, 0.18); ATM.uFirePos.value.set(0, -1e5, 0); ATM.uFireFog.value.setRGB(0, 0, 0);
  const terr = makeTerrain(ctx); scene.add(terr); if (ash) terr.setAsh(ash);
  scene.add(makeSea(ctx));
  let T = null;
  if (town) { T = buildTown(ctx); scene.add(T.group); }
  if (trees) scene.add(buildTrees(scatterTrees({})));
  if (vines) scene.add(buildVineyards({ n: 140, spread: 4200, near: V3(-900, 0, -1400) }));
  return { scene, camera, sky: sk, sun: L.sun, sunDir: sd, terrain: terr, town: T, lights: L };
}

// ---------------- the eruption column (ray-marched) ----------------
import { VolumeFX } from './volume.js';
// amount 0..1: the Plinian column grows to ~30 km and spreads into an umbrella drifting south-east
export function eruptionFX(ctx, scene, { steps = 96, box = null, sunDir: sd, sunCol = [1.2, 1.05, 0.9], amb = [0.22, 0.24, 0.28], ambBot = [0.09, 0.08, 0.07], ext = 0.003 } = {}) {
  const bmin = box ? box[0] : [VES.x - 16000, 0, VES.z - 9000], bmax = box ? box[1] : [VES.x + 22000, 34000, VES.z + 22000];
  const v = new VolumeFX({ noiseTex: ctx.noiseTex, post: ctx.post, boxMin: bmin, boxMax: bmax, steps, shadowSteps: 4, albedo: 0.8 });
  scene.add(v.mesh);
  v.setLighting({ firePos: [VTOP.x, VTOP.y + 50, VTOP.z], fireCol: [0, 0, 0], fireR: 800, fireShadowLen: 2000, moonDir: sd.toArray(), moonCol: sunCol, ambTop: amb, ambBot, ext, minStep: 60, shScale: 120 });
  return v;
}
export function columnPlumes(amount, t, { umbrella = 1, fire = 0 } = {}) {
  const H = 3000 + 27000 * amount;
  return [
    // the jet and the convective column
    { base: [VTOP.x, VTOP.y - 150, VTOP.z], r0: 400 + 700 * amount, spread: 0.16, height: H, density: 0.9 + 0.6 * amount, rise: 260, wind: [0.06, 0.1], noiseScale: 1 / 1400, fireH: fire * 600 * amount, fireEmis: 30 * fire, seed: 0.2 },
    // the umbrella: a wide, flat cloud at the top, bent downwind (south-east)
    { base: [VTOP.x + 2500 * amount, VTOP.y + H * 0.55, VTOP.z + 4000 * amount], r0: 1500 + 6000 * amount * umbrella, spread: 0.6, height: H * 0.42, density: 0.7 * umbrella * smoothstep(0.15, 0.5, amount), rise: 120, wind: [0.9, 1.4], noiseScale: 1 / 2400, seed: 0.7 },
  ];
}
