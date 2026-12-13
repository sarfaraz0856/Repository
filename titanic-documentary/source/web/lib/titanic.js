// RMS Titanic (1912), built procedurally. Local axes: +x towards the bow, +y up, +z to port. Metres.
// The waterline is y = 0. Hull 269 m long and 28 m wide, black above the waterline with a thin gold line,
// red anti-fouling below; white superstructure; four buff funnels with black tops; two masts; lit portholes;
// the boat deck with its 20 lifeboats on davits.
import * as THREE from 'three';
import { patchMaterial } from './atmos.js';
import { mulberry32 } from './util.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const TI = { L: 269, B: 28, XB: 134.5, XS: -134.5, DECK: 11.0, BOAT: 19.5, draft: 10.5 };
const lit = (c, r = 0.8, m = 0, key = 'ti', extra = {}) => patchMaterial(new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(...c), roughness: r, metalness: m }, extra)), { key });

// half-width of the hull at station x (fine bow, full midships, rounded stern)
export function halfW(x) {
  const u = (x - TI.XS) / TI.L;                     // 0 stern .. 1 bow
  let w = 1;
  if (u > 0.62) w = Math.pow(Math.max(0, 1 - (u - 0.62) / 0.38), 0.72);
  if (u < 0.22) w = Math.min(w, 0.42 + 0.58 * Math.sin((u / 0.22) * Math.PI / 2));
  return (TI.B / 2) * w;
}
function sheer(x) { const u = (x - TI.XS) / TI.L; return 1.6 * Math.pow(Math.max(0, u - 0.55) / 0.45, 2) * 2.4 + 0.9 * Math.pow(Math.max(0, 0.18 - u) / 0.18, 2); }

// canvas textures: hull side with portholes, superstructure with windows
function sideTexture(seed, { w = 4096, h = 256, rows = [], base = '#111', stripe = null, red = null }) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  if (red) { g.fillStyle = '#5a1510'; g.fillRect(0, h * red, w, h * (1 - red)); }
  if (stripe) { g.fillStyle = '#b08a3a'; g.fillRect(0, h * stripe, w, 2); }
  const e = document.createElement('canvas'); e.width = w; e.height = h; const ge = e.getContext('2d'); ge.fillStyle = '#000'; ge.fillRect(0, 0, w, h);
  const rnd = mulberry32(seed);
  for (const [v, spacing, size, frac, from, to] of rows) for (let x = from * w; x < to * w; x += spacing) {
    if (rnd() > frac) { g.fillStyle = '#1c1c1c'; g.beginPath(); g.arc(x, v * h, size * 0.8, 0, 7); g.fill(); continue; }
    const k = 0.65 + 0.35 * rnd(); ge.fillStyle = `rgb(${255 * k | 0},${205 * k | 0},${130 * k | 0})`; ge.beginPath(); ge.arc(x, v * h, size, 0, 7); ge.fill();
    g.fillStyle = '#d8c08a'; g.beginPath(); g.arc(x, v * h, size, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c), te = new THREE.CanvasTexture(e);
  for (const x of [t, te]) { x.anisotropy = 8; x.colorSpace = THREE.SRGBColorSpace; }
  return { map: t, emissiveMap: te };
}

function hullGeometry() {
  // lofted hull: stations along x, around each section from the port deck edge down to the keel and up to starboard
  const NX = 140, NS = 28, pos = [], uv = [], idx = [];
  for (let i = 0; i <= NX; i++) {
    const x = TI.XS + (TI.L * i) / NX, hw = halfW(x), top = TI.DECK + sheer(x);
    const keel = -TI.draft + (x > TI.XB - 8 ? (x - (TI.XB - 8)) * 0.9 : 0) + (x < TI.XS + 14 ? (TI.XS + 14 - x) * 0.55 : 0);
    for (let j = 0; j <= NS; j++) {
      const s = j / NS;                              // 0 port deck edge -> 0.5 keel -> 1 starboard deck edge
      const side = s < 0.5 ? 1 : -1, q = s < 0.5 ? s * 2 : (1 - s) * 2;   // q: 0 deck edge .. 1 keel centre
      let y, z;
      if (q < 0.72) { y = top + (keel + 2.5 - top) * (q / 0.72); z = hw; }
      else { const a = ((q - 0.72) / 0.28) * Math.PI / 2; y = keel + 2.5 - 2.5 * Math.sin(a); z = hw * Math.cos(a) * 0.98 + hw * 0.02; }
      pos.push(x, y, side * z); uv.push((x - TI.XS) / TI.L, (y + TI.draft) / (TI.DECK + 4 + TI.draft));
    }
  }
  for (let i = 0; i < NX; i++) for (let j = 0; j < NS; j++) {
    const a = i * (NS + 1) + j, b = a + NS + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
function deckGeometry() {
  const shape = new THREE.Shape(); const N = 120;
  for (let i = 0; i <= N; i++) { const x = TI.XS + (TI.L * i) / N; const p = [x, halfW(x) - 0.2]; i === 0 ? shape.moveTo(...p) : shape.lineTo(...p); }
  for (let i = N; i >= 0; i--) { const x = TI.XS + (TI.L * i) / N; shape.lineTo(x, -(halfW(x) - 0.2)); }
  const g = new THREE.ShapeGeometry(shape); g.rotateX(Math.PI / 2); return g;
}

export function makeTitanic({ seed = 1912, lights = 1.0 } = {}) {
  const g = new THREE.Group(); const rnd = mulberry32(seed);
  // hull: rows of portholes on D, E and F decks, lit at night
  const hs = sideTexture(seed, { base: '#0d0d0e', red: 0.56, stripe: 0.735, rows: [[0.78, 9, 2.6, 0.55, 0.03, 0.97], [0.86, 9, 2.6, 0.6, 0.05, 0.95], [0.93, 9, 2.6, 0.62, 0.08, 0.9]] });
  const hullM = lit([1, 1, 1], 0.55, 0.1, 'tihull', { map: hs.map, emissiveMap: hs.emissiveMap, emissive: new THREE.Color(1, 1, 1), emissiveIntensity: 2.2 * lights, side: THREE.DoubleSide });
  const hull = new THREE.Mesh(hullGeometry(), hullM); hull.castShadow = hull.receiveShadow = true; g.add(hull);
  const deckM = lit([0.42, 0.33, 0.24], 0.9, 0, 'tideck');
  const deck = new THREE.Mesh(deckGeometry(), deckM); deck.position.y = TI.DECK; g.add(deck);
  // superstructure: two white tiers (A and B decks) with windows, and the boat deck on top
  const ws = sideTexture(seed + 1, { w: 4096, h: 128, base: '#e6e2d6', rows: [[0.35, 7, 3.2, 0.7, 0.02, 0.98], [0.75, 7, 3.2, 0.75, 0.02, 0.98]] });
  const whiteM = lit([1, 1, 1], 0.7, 0, 'tiwhite', { map: ws.map, emissiveMap: ws.emissiveMap, emissive: new THREE.Color(1, 1, 1), emissiveIntensity: 1.8 * lights });
  const plainW = lit([0.9, 0.88, 0.82], 0.7, 0, 'tiwhite2');
  const box = (x0, x1, y0, y1, hw, m, parent = g) => { const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, hw * 2), m); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); b.castShadow = b.receiveShadow = true; parent.add(b); return b; };
  const sup = box(-96, 86, TI.DECK, TI.BOAT - 0.4, 12.6, [plainW, plainW, plainW, deckM, whiteM, whiteM].length ? undefined : plainW);
  sup.material = [plainW, plainW, deckM, plainW, whiteM, whiteM];   // +x,-x,+y,-y,+z,-z
  // a band of white shell plating along the upper hull amidships (the C-deck line)
  box(-110, 100, TI.DECK - 0.01, TI.DECK + 0.9, halfW(0) + 0.05, plainW);
  // boat deck and the officers' quarters / bridge
  const bd = box(-92, 82, TI.BOAT - 0.4, TI.BOAT, 13.6, deckM);
  box(52, 80, TI.BOAT, TI.BOAT + 2.8, 7, plainW);              // officers' house
  const bridge = box(78, 82, TI.BOAT, TI.BOAT + 3.2, 14.2, whiteM); // bridge front with wing cabs
  box(-48, -12, TI.BOAT, TI.BOAT + 2.6, 5, plainW);           // first-class lounge roof / grand staircase dome house
  const dome = new THREE.Mesh(new THREE.SphereGeometry(3.2, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), lit([0.8, 0.85, 0.9], 0.2, 0.1, 'tidome', { emissive: new THREE.Color(1, 0.85, 0.6), emissiveIntensity: 0.6 * lights }));
  dome.scale.set(1.3, 0.5, 1); dome.position.set(58, TI.BOAT + 2.8, 0); g.add(dome);
  // forecastle and poop deck houses
  box(TI.XB - 34, TI.XB - 4, TI.DECK + 0.1, TI.DECK + 2.4, 0.01, plainW).visible = false;
  // funnels: buff with black tops, slightly raked aft
  const buff = lit([0.78, 0.52, 0.2], 0.6, 0, 'tibuff'), black = lit([0.03, 0.03, 0.03], 0.6, 0, 'tiblack');
  const funnels = [];
  for (const fx of [57, 24, -9, -42]) {
    const f = new THREE.Group(); f.position.set(fx, TI.BOAT, 0); f.rotation.z = 0.035; g.add(f);
    const tube = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true);
    const lower = new THREE.Mesh(tube, buff); lower.scale.set(3.6, 17.5, 2.9); lower.position.y = 17.5 / 2; f.add(lower);
    const upper = new THREE.Mesh(tube, black); upper.scale.set(3.62, 4.5, 2.92); upper.position.y = 17.5 + 2.25; f.add(upper);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(1, 28), black); cap.scale.set(3.6, 2.9, 1); cap.rotation.x = -Math.PI / 2; cap.position.y = 21.9; f.add(cap);
    for (const sx of [-1, 1]) { const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 21, 8), buff); pipe.position.set(sx * 3.9, 10.5, 0); f.add(pipe); }
    f.traverse(o => { if (o.isMesh) o.castShadow = true; }); funnels.push(f);
  }
  // masts and rigging
  const mastM = lit([0.55, 0.42, 0.25], 0.7, 0, 'timast');
  const masts = [];
  for (const [mx, h] of [[106, 52], [-112, 48]]) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.6, h, 10), mastM); m.position.set(mx, TI.DECK + h / 2, 0); m.rotation.z = 0.035; m.castShadow = true; g.add(m); masts.push(m);
  }
  const nest = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2.2, 14), mastM); nest.position.set(106 + 0.9, TI.DECK + 28, 0); g.add(nest);
  const wireM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.08, 0.08, 0.08) });
  const wire = (a, b, r = 0.05) => { const d = b.clone().sub(a); const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 4), wireM); w.position.copy(a).add(b).multiplyScalar(0.5); w.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(w); };
  wire(V3(106 + 1.8, TI.DECK + 52, 0), V3(-112 - 1.7, TI.DECK + 48, 0), 0.06);          // aerial between the masts
  wire(V3(106 + 1.8, TI.DECK + 50, 0), V3(TI.XB - 1, TI.DECK + 4.5, 0));                  // forestay
  wire(V3(-112 - 1.7, TI.DECK + 46, 0), V3(TI.XS + 3, TI.DECK + 2, 0));                    // backstay
  for (const f of funnels) for (const s of [-1, 1]) wire(V3(f.position.x + 1, TI.BOAT + 19, s * 2.6), V3(f.position.x - 6, TI.BOAT, s * 12.5), 0.04);
  // lifeboats: 16 wooden boats in four groups along the boat deck, plus collapsibles stowed by the bridge
  const boatM = lit([0.92, 0.92, 0.88], 0.6, 0, 'tiboat'), davitM = lit([0.85, 0.85, 0.82], 0.5, 0.2, 'tidavit'), coverM = lit([0.75, 0.73, 0.65], 0.9, 0, 'ticover');
  const bg = new THREE.SphereGeometry(1, 16, 8); bg.scale(4.5, 0.9, 1.1);
  const boats = [];
  const BX = [74, 66, 58, 50, -50, -58, -66, -74];
  for (const side of [1, -1]) BX.forEach((bx, k) => {
    const b = new THREE.Group(); b.position.set(bx, TI.BOAT + 1.6, side * 12.3); g.add(b);
    const hullB = new THREE.Mesh(bg, boatM); b.add(hullB); const cov = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.25, 1.9), coverM); cov.position.y = 0.45; b.add(cov);
    for (const dx of [-3.6, 3.6]) { const dv = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.1, 6, 10, Math.PI * 0.75), davitM); dv.rotation.y = side > 0 ? 0 : Math.PI; dv.rotation.x = Math.PI / 2; dv.position.set(bx + dx, TI.BOAT + 1.5, side * 12.8); dv.rotation.set(0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0); g.add(dv); }
    b.traverse(o => { if (o.isMesh) o.castShadow = true; }); boats.push({ g: b, side, x: bx, home: b.position.clone() });
  });
  // deck lights: small glowing lamps along the rails of the boat deck and the well decks
  const lampM = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 4.8, 3.0).multiplyScalar(lights) });
  const lampG = new THREE.SphereGeometry(0.22, 6, 4);
  const lamps = new THREE.InstancedMesh(lampG, lampM, 140); let n = 0; const M = new THREE.Matrix4();
  for (let x = -90; x <= 80 && n < 140; x += 5) for (const s of [-1, 1]) { M.makeTranslation(x, TI.BOAT + 2.4, s * 13.4); lamps.setMatrixAt(n++, M); }
  lamps.count = n; lamps.visible = lights > 0; g.add(lamps);
  // railings along the boat deck and the forecastle
  const railM = lit([0.85, 0.83, 0.78], 0.6, 0.2, 'tirail');
  const rail = (x0, x1, y, z) => { for (const h of [0.55, 1.05]) { const r = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.06, 0.06), railM); r.position.set((x0 + x1) / 2, y + h, z); g.add(r); }
    const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 1.1, 0.06), railM, Math.ceil((x1 - x0) / 2) + 1); let k = 0; const PM = new THREE.Matrix4();
    for (let x = x0; x <= x1; x += 2) { PM.makeTranslation(x, y + 0.55, z); posts.setMatrixAt(k++, PM); } posts.count = k; g.add(posts); };
  for (const s of [-1, 1]) { rail(-92, 82, TI.BOAT, s * 13.5); rail(TI.XB - 40, TI.XB - 6, TI.DECK + sheer(TI.XB - 20), s * (halfW(TI.XB - 20) - 0.4)); }
  // masthead light and the navigation lights
  const navW = new THREE.Mesh(new THREE.SphereGeometry(0.4, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(8, 8, 7) })); navW.position.set(106.5, TI.DECK + 35, 0); g.add(navW);
  for (const [s, col] of [[1, [0.2, 6, 0.6]], [-1, [7, 0.3, 0.2]]]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(...col) })); l.position.set(80, TI.BOAT + 2, s * 14.6); g.add(l); }
  g.traverse(o => { o.frustumCulled = false; });
  return { group: g, funnels, boats, masts, hullM, whiteM, lampM, deckM };
}

// a starry, moonless night sky dome (very dark blue, Milky Way band, thousands of stars)
export function makeStarSky({ radius = 9000 } = {}) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { uGain: { value: 1.0 } },
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w; }`,
    fragmentShader: `varying vec3 vD; uniform float uGain;
      float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main(){
        vec3 d = normalize(vD);
        float hz = clamp(d.y, 0.0, 1.0);
        vec3 col = mix(vec3(0.010, 0.014, 0.026), vec3(0.0015, 0.0025, 0.007), pow(hz, 0.5));
        // Milky Way: a soft band across the sky
        vec3 ax = normalize(vec3(0.3, 0.55, 0.78)); float band = exp(-pow(dot(d, ax) * 6.0, 2.0));
        col += vec3(0.010, 0.011, 0.016) * band * smoothstep(0.0, 0.3, d.y);
        float s = 0.0;
        for (int k = 0; k < 3; k++) {
          float sc = 180.0 + float(k) * 170.0; vec3 q = d * sc; vec3 c = floor(q); vec3 f = fract(q) - 0.5;
          float r = h(c + float(k) * 7.1);
          float thr = k == 0 ? 0.985 : 0.992 - band * 0.012;
          if (r > thr) { float b = (r - thr) / (1.0 - thr); s += smoothstep(0.32, 0.0, length(f)) * (0.4 + 3.0 * b * b) * (k == 0 ? 2.5 : 1.0); }
        }
        col += vec3(0.95, 0.95, 1.0) * s * smoothstep(0.0, 0.12, d.y) * 0.9 * uGain;
        gl_FragColor = vec4(col * uGain, 1.0);
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 24), mat); m.frustumCulled = false; m.renderOrder = -10; return m;
}
