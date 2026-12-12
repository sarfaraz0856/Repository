// POMPEII – close-up sets and props: a detailed street, a bakery yard, a painted room, galleys, the Herculaneum
// boathouses, walking figures, plaster casts, a dog, the inscription, modern lights and the crater.
import * as THREE from 'three';
import { mulberry32, smoothstep, clamp, lerp } from './util.js';
import { mergeGeos } from './city.js';
import { lit, glow, V3, terrainH, VES, VTOP, TOWN } from './pompeii.js';

const C = (r, g, b) => new THREE.Color(r, g, b);
const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
function canvasTex(w, h, draw, { repeat = [1, 1] } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); return t;
}

// ---------------- textures ----------------
export function basaltTex() {
  return canvasTex(512, 512, (g) => {
    const rnd = mulberry32(21); g.fillStyle = '#1b1a19'; g.fillRect(0, 0, 512, 512);
    for (let k = 0; k < 160; k++) {
      const cx = rnd() * 512, cy = rnd() * 512, r = 22 + rnd() * 18, n = 5 + Math.floor(rnd() * 3), v = 52 + rnd() * 34;
      g.fillStyle = `rgb(${v},${v * 0.97},${v * 0.93})`; g.beginPath();
      for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd() * 0.5, rr = r * (0.75 + rnd() * 0.3); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.closePath(); g.fill();
    }
  }, { repeat: [1, 1] });
}
export function plasterTex(base, { dado = '#7a2a1c', band = 0.24, seed = 3 } = {}) {
  return canvasTex(256, 256, (g, w, h) => {
    const rnd = mulberry32(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 900; k++) { const v = rnd() < 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)'; g.fillStyle = v; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 12, 2 + rnd() * 10); }
    if (dado) { g.fillStyle = dado; g.fillRect(0, h * (1 - band), w, h * band); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, h * (1 - band) - 3, w, 3); }
    for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(40,30,20,0.12)'; g.fillRect(rnd() * w, h * (0.6 + rnd() * 0.4), 1 + rnd() * 3, 6 + rnd() * 30); }
  });
}
// red fresco: panels with black frieze and small vignettes (Fourth Style)
export function frescoTex(seed = 1) {
  return canvasTex(1024, 512, (g, w, h) => {
    const rnd = mulberry32(seed);
    g.fillStyle = '#1a1210'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#8f2417'; for (let i = 0; i < 4; i++) g.fillRect(20 + i * 252, 90, 228, 300);
    g.strokeStyle = '#d8b46a'; g.lineWidth = 3; for (let i = 0; i < 4; i++) g.strokeRect(30 + i * 252, 100, 208, 280);
    g.fillStyle = '#2c2a22'; g.fillRect(0, 400, w, 112);
    g.fillStyle = '#d9c9a0'; g.fillRect(0, 0, w, 70);
    for (let i = 0; i < 4; i++) {   // small figures/birds in each panel
      const cx = 134 + i * 252, cy = 240; g.fillStyle = ['#e5d2a8', '#c9a46a', '#6f8a5a', '#e0c08a'][i];
      g.beginPath(); g.ellipse(cx, cy, 16 + rnd() * 10, 28 + rnd() * 10, 0, 0, 6.283); g.fill();
      g.beginPath(); g.arc(cx, cy - 40, 10, 0, 6.283); g.fill();
    }
    for (let k = 0; k < 2500; k++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,240,220'},${0.03 + rnd() * 0.05})`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 2 + rnd() * 6); }
  });
}
// a painted electoral notice: red/black capitals on a white panel
export function graffitiTex() {
  return canvasTex(1024, 512, (g, w, h) => {
    const rnd = mulberry32(8);
    g.fillStyle = '#d9cdb4'; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 1600; k++) { g.fillStyle = `rgba(90,70,50,${0.03 + rnd() * 0.05})`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 8, 2 + rnd() * 8); }
    g.textAlign = 'center';
    const lines = [['CN · HELVIVM · SABINVM', '#7a1d12', 92], ['AED · O · V · F', '#1b1410', 84], ['MARCELLVS · ROGAT', '#7a1d12', 56]];
    lines.forEach(([s, c, sz], i) => { g.font = `700 ${sz}px serif`; g.fillStyle = c; g.save(); g.translate(w / 2, 140 + i * 130); g.scale(0.82, 1.25); g.fillText(s, 0, 0); g.restore(); });
    g.font = 'italic 34px serif'; g.fillStyle = 'rgba(30,20,15,0.8)'; g.fillText('hic fuimus', 190, 480);
  });
}
// the marble inscription
export function inscriptionTex() {
  return canvasTex(1024, 512, (g, w, h) => {
    const rnd = mulberry32(5);
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#d8d2c4'); gr.addColorStop(1, '#bdb5a5'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 60; k++) { g.strokeStyle = `rgba(120,110,95,${0.08 + rnd() * 0.1})`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y); for (let i = 0; i < 6; i++) { x += (rnd() - 0.5) * 120; y += (rnd() - 0.3) * 60; g.lineTo(x, y); } g.stroke(); }
    g.textAlign = 'center';
    const L = ['T · SVEDIVS · CLEMENS', 'TRIBVNVS', 'LOCA · PVBLICA', 'REI · PVBLICAE', 'POMPEIANORVM'];
    L.forEach((s, i) => {
      const y = 92 + i * 92, sz = i === 4 ? 78 : 62; g.font = `600 ${sz}px serif`;
      g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillText(s, w / 2 + 2, y + 2);
      g.fillStyle = 'rgba(55,45,35,0.92)'; g.fillText(s, w / 2, y);
    });
    g.fillStyle = 'rgba(70,60,50,0.5)'; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10);
  });
}

// ---------------- walking figures (instanced, with swinging legs and arms) ----------------
const TUNICS = [[0.62, 0.58, 0.5], [0.5, 0.36, 0.22], [0.45, 0.15, 0.1], [0.32, 0.34, 0.4], [0.56, 0.49, 0.32], [0.7, 0.68, 0.62], [0.28, 0.22, 0.16], [0.4, 0.42, 0.3]];
export function makeWalkers(n, { seed = 9, scale = 1, cloak = 0.3 } = {}) {
  const rnd = mulberry32(seed);
  const tunic = new THREE.CylinderGeometry(0.2, 0.33, 0.95, 9); tunic.translate(0, 0.55 + 0.475, 0);
  const chest = new THREE.CylinderGeometry(0.19, 0.2, 0.42, 9); chest.translate(0, 1.21, 0);
  const head = new THREE.SphereGeometry(0.115, 10, 8); head.scale(1, 1.12, 1.05); head.translate(0, 1.6, 0);
  const neck = new THREE.CylinderGeometry(0.05, 0.06, 0.12, 6); neck.translate(0, 1.47, 0);
  const leg = new THREE.CylinderGeometry(0.06, 0.05, 0.62, 6); leg.translate(0, -0.31, 0);
  const arm = new THREE.CylinderGeometry(0.05, 0.045, 0.62, 6); arm.translate(0, -0.31, 0);
  const body = mergeGeos([tunic, chest]);
  const mk = (g, m) => { const im = new THREE.InstancedMesh(g, m, n); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; return im; };
  const B = mk(body, lit([1, 1, 1], 0.95, 0, 'pmwtunic')), H = mk(mergeGeos([head, neck]), lit([0.42, 0.29, 0.2], 0.75, 0, 'pmwskin'));
  const LL = mk(leg, lit([0.36, 0.25, 0.18], 0.8, 0, 'pmwleg')), LR = mk(leg, lit([0.36, 0.25, 0.18], 0.8, 0, 'pmwleg'));
  const AL = mk(arm, lit([0.4, 0.28, 0.2], 0.8, 0, 'pmwarm')), AR = mk(arm, lit([0.4, 0.28, 0.2], 0.8, 0, 'pmwarm'));
  const col = new THREE.Color();
  const P = [];
  for (let i = 0; i < n; i++) { const c = TUNICS[Math.floor(rnd() * TUNICS.length)], v = 0.8 + rnd() * 0.35; col.setRGB(c[0] * v, c[1] * v, c[2] * v); B.setColorAt(i, col); P.push({ ph: rnd() * 6.28, s: scale * (0.88 + rnd() * 0.2) }); }
  const g = new THREE.Group(); g.add(B, H, LL, LR, AL, AR);
  const M = new THREE.Matrix4(), Mb = new THREE.Matrix4(), Ml = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), S = V3(1, 1, 1), up = V3(0, 1, 0);
  // set(i, pos, yaw, gait 0..1 (0 = standing), phase, {lean, armsUp, hide})
  function set(i, pos, yaw, gait = 1, phase = 0, o = {}) {
    if (o.hide) { M.makeScale(0, 0, 0); for (const im of [B, H, LL, LR, AL, AR]) im.setMatrixAt(i, M); return; }
    const p = P[i], ph = phase + p.ph, sw = Math.sin(ph) * 0.45 * gait, bob = Math.abs(Math.cos(ph)) * 0.03 * gait;
    q.setFromEuler(e.set(o.lean || 0, yaw, 0, 'YXZ')); Mb.compose(V3(pos.x, pos.y + bob, pos.z), q, S.set(p.s, p.s, p.s));
    B.setMatrixAt(i, Mb); H.setMatrixAt(i, Mb);
    const limb = (im, x, y, ang, side = 0) => { Ml.compose(V3(x, y, 0), q.setFromEuler(e.set(ang, 0, side, 'XYZ')), S.set(1, 1, 1)); M.multiplyMatrices(Mb, Ml); im.setMatrixAt(i, M); };
    limb(LL, -0.1, 0.62, sw); limb(LR, 0.1, 0.62, -sw);
    const au = o.armsUp || 0;
    limb(AL, -0.25, 1.38, -sw * 0.8 - au * 2.6, -0.08 - au * 0.25); limb(AR, 0.25, 1.38, sw * 0.8 - au * 2.6, 0.08 + au * 0.25);
  }
  function commit() { for (const im of [B, H, LL, LR, AL, AR]) im.instanceMatrix.needsUpdate = true; }
  return { group: g, n, set, commit };
}

// ---------------- the detailed street (local: street along z, centre x = 0) ----------------
const WALLC = ['#b9a888', '#c4b08e', '#a8846a', '#b06a4c', '#cdbf9f', '#9e8a6a', '#b99a62', '#a65a42'];
export function streetSet({ len = 170, ruined = false, seed = 4, people = 0 } = {}) {
  const rnd = mulberry32(seed);
  const g = new THREE.Group();
  const bt = basaltTex(); bt.repeat.set(1.2, len / 5);
  const road = mesh(new THREE.PlaneGeometry(6, len).rotateX(-Math.PI / 2), lit([1, 1, 1], 0.7, 0, 'pmbasalt', { map: bt }), false); road.position.y = 0.06; g.add(road);
  const kerbM = lit([0.38, 0.35, 0.3], 0.9, 0, 'pmkerb'), walkM = lit([0.34, 0.3, 0.25], 0.95, 0, 'pmwalk');
  const geosK = [], geosW = [];
  for (const sx of [-1, 1]) { geosK.push(box(0.3, 0.42, len, sx * 3.15, 0.21, 0)); geosW.push(box(1.6, 0.36, len, sx * 4.1, 0.18, 0)); }
  for (const zz of [8, -46]) for (const xx of [-1.6, 0, 1.6]) { const s = new THREE.CylinderGeometry(0.5, 0.55, 0.4, 12); s.scale(1, 1, 1.5); s.translate(xx, 0.2, zz); geosK.push(s); }
  g.add(mesh(mergeGeos(geosK), kerbM));
  const facades = [], openings = [], roofsG = [], doorsG = [], winG = [];
  const doorM = lit([0.17, 0.1, 0.06], 0.8, 0, 'pmwood'), darkM = lit([0.02, 0.018, 0.016], 1, 0, 'pmdark'), roofM = lit([0.48, 0.21, 0.12], 0.7, 0, 'pmtile');
  const wallMats = WALLC.map((c, i) => lit([1, 1, 1], 0.95, 0, 'pmfac' + i, { map: plasterTex(ruined ? '#a89a82' : c, { dado: ruined ? '#6a4636' : ['#7a2a1c', '#2a2520', '#8a6a2a'][i % 3], seed: i + 3 }) }));
  const units = [];
  for (const sx of [-1, 1]) {
    let z = -len / 2;
    while (z < len / 2) {
      const w = 6 + rnd() * 7, h = (rnd() < 0.3 ? 7 + rnd() * 1.5 : 4.6 + rnd() * 1.4), mi = Math.floor(rnd() * WALLC.length);
      const zc = z + w / 2, xin = sx * 4.9, xc = sx * (4.9 + 5);
      let hh = h; if (ruined) hh = h * (0.45 + rnd() * 0.5);
      const kind = rnd(); const u = { sx, zc, w, h: hh, kind: kind < 0.45 ? 'shop' : kind < 0.85 ? 'door' : 'wall' };
      units.push(u);
      const face = xin + sx * 0.01;
      if (u.kind === 'shop') {
        const ow = Math.min(w - 1.5, 3.2 + rnd() * 1.5), D = 3.6, oh = 3.0; u.ow = ow;
        const back = mesh(new THREE.BoxGeometry(10 - D, hh, w - 0.05), wallMats[mi]); back.position.set(sx * (4.9 + D + (10 - D) / 2), hh / 2, zc); g.add(back);
        const pw = (w - 0.05 - ow) / 2;
        for (const e of [-1, 1]) { const pr = mesh(new THREE.BoxGeometry(D, hh, pw), wallMats[mi]); pr.position.set(sx * (4.9 + D / 2), hh / 2, zc + e * (ow / 2 + pw / 2)); g.add(pr); }
        const li = mesh(new THREE.BoxGeometry(D, hh - oh - 0.36, ow), wallMats[mi]); li.position.set(sx * (4.9 + D / 2), oh + 0.36 + (hh - oh - 0.36) / 2, zc); g.add(li);
        openings.push(box(0.05, oh, ow, sx * (4.9 + D - 0.02), 0.36 + oh / 2, zc));
        const fl = new THREE.BoxGeometry(D, 0.36, ow); fl.translate(sx * (4.9 + D / 2), 0.18, zc); geosW.push(fl);
        u.room = { x0: sx * 4.9, x1: sx * (4.9 + D) };
      } else { const f = mesh(new THREE.BoxGeometry(10, hh, w - 0.05), wallMats[mi]); f.position.set(xc, hh / 2, zc); g.add(f); facades.push(f); }
      if (u.kind === 'door') { doorsG.push(box(0.06, 2.5, 1.5, face, 1.25 + 0.36, zc + (rnd() - 0.5) * (w - 3))); }
      if (!ruined && hh > 6 && u.kind !== 'shop') for (let k = 0; k < 2; k++) winG.push(box(0.04, 0.6, 0.5, face, h - 1.6, zc - w / 4 + k * w / 2));
      if (!ruined) {   // tiled eave sloping over the pavement
        const r = new THREE.BoxGeometry(1.5, 0.12, w - 0.1); r.rotateZ(sx * 0.3); r.translate(sx * 4.4, hh - 0.25, zc); roofsG.push(r);
        const sh = new THREE.Shape(); sh.moveTo(-5.2, 0); sh.lineTo(5.2, 0); sh.lineTo(0, 1.9); sh.lineTo(-5.2, 0); const r2 = new THREE.ExtrudeGeometry(sh, { depth: w - 0.1, bevelEnabled: false }); r2.translate(0, 0, -(w - 0.1) / 2); r2.translate(xc, hh, zc); roofsG.push(r2);
      }
      z += w;
    }
  }
  g.add(mesh(mergeGeos(geosW), walkM));
  g.add(mesh(mergeGeos(openings), lit([0.09, 0.075, 0.06], 1, 0, 'pmshopback'), false), mesh(mergeGeos(doorsG), doorM, false));
  if (winG.length) g.add(mesh(mergeGeos(winG), darkM, false));
  if (roofsG.length) g.add(mesh(mergeGeos(roofsG), roofM));
  // closing walls at both ends (a cross street's far side)
  for (const ez of [-1, 1]) { const e = mesh(new THREE.BoxGeometry(30, 6.5, 3), wallMats[ez > 0 ? 2 : 5]); e.position.set(0, 3.25, ez * (len / 2 + 9)); g.add(e); }
  // the thermopolium counter in the first shop on the left near the camera end
  const shop = units.find(u => u.kind === 'shop' && u.sx === -1 && u.zc > 4 && u.zc < 40) || units.find(u => u.kind === 'shop');
  if (shop) {
    const marbleT = canvasTex(256, 128, (q, w2, h2) => { const r2 = mulberry32(2); q.fillStyle = '#cfc6b4'; q.fillRect(0, 0, w2, h2); for (let k = 0; k < 90; k++) { q.fillStyle = ['#9c3a26', '#3a5a3a', '#e0d8c8', '#7a6a50', '#2a2a2a'][k % 5]; q.beginPath(); q.moveTo(r2() * w2, r2() * h2); for (let i = 0; i < 4; i++) q.lineTo(r2() * w2, r2() * h2); q.fill(); } });
    const cm = lit([1, 1, 1], 0.5, 0, 'pmcounter', { map: marbleT });
    const cx = shop.sx * 4.9, L = (shop.ow || 3) - 0.4;
    const ct = mesh(new THREE.BoxGeometry(0.8, 0.95, L), cm); ct.position.set(cx + shop.sx * 0.6, 0.36 + 0.475, shop.zc); g.add(ct);
    const holes = []; for (let k = 0; k < 3; k++) { const c = new THREE.CircleGeometry(0.2, 16); c.rotateX(-Math.PI / 2); c.translate(cx + shop.sx * 0.6, 0.36 + 0.956, shop.zc - L / 3 + k * L / 3); holes.push(c); }
    g.add(mesh(mergeGeos(holes), darkM, false));
    // jars on a shelf behind
    const jars = []; for (let k = 0; k < 5; k++) { const j = new THREE.SphereGeometry(0.17, 10, 8); j.scale(1, 1.4, 1); j.translate(cx + shop.sx * 3.3, 2.05, shop.zc - 1 + k * 0.5); jars.push(j); }
    g.add(mesh(mergeGeos(jars), lit([0.55, 0.3, 0.18], 0.8, 0, 'pmjar')));
    g.userData.counter = V3(cx + shop.sx * 0.6, 1.3, shop.zc); g.userData.shop = shop;
  }
  // the painted notice on a long wall on the right
  const wallU = units.find(u => u.sx === 1 && u.kind === 'wall' && u.zc > -20 && u.zc < 60) || units.find(u => u.sx === 1 && u.kind !== 'shop' && u.zc > -10 && u.w > 7) || units[units.length - 1];
  { const p = mesh(new THREE.PlaneGeometry(4.2, 2.1), lit([1, 1, 1], 0.9, 0, 'pmgraf', { map: graffitiTex() }), false); p.rotation.y = -Math.PI / 2; p.position.set(4.9 - 0.03, 3.6, wallU.zc + (wallU.kind === 'wall' ? 0 : 0)); g.add(p); g.userData.graffiti = p.position.clone(); }
  // a street fountain on the left pavement
  { const fz = 26; const b1 = mesh(new THREE.BoxGeometry(1.0, 0.8, 1.6), kerbM); b1.position.set(-4.1, 0.76, fz); g.add(b1);
    const pil = mesh(new THREE.BoxGeometry(0.4, 1.2, 0.4), kerbM); pil.position.set(-4.5, 1.2, fz); g.add(pil);
    const wat = mesh(new THREE.PlaneGeometry(0.85, 1.45).rotateX(-Math.PI / 2), lit([0.05, 0.08, 0.09], 0.05, 0, 'pmwater'), false); wat.position.set(-4.1, 1.13, fz); g.add(wat); }
  // grass for the ruined (modern) street
  if (ruined) {
    const tufts = []; for (let k = 0; k < 500; k++) { const t2 = new THREE.ConeGeometry(0.12 + rnd() * 0.15, 0.2 + rnd() * 0.3, 5); t2.translate((rnd() < 0.5 ? -1 : 1) * (4.9 + rnd() * 9), (rnd() < 0.3 ? 2 + rnd() * 2 : 0), -len / 2 + rnd() * len); tufts.push(t2); }
    g.add(mesh(mergeGeos(tufts), lit([0.12, 0.16, 0.06], 1, 0, 'pmtuft'), false));
  }
  g.userData.units = units;
  return g;
}

// ---------------- the bakery yard: a domed oven and lava-stone mills ----------------
export function bakerySet() {
  const g = new THREE.Group();
  const wallM = lit([1, 1, 1], 0.95, 0, 'pmbkw', { map: plasterTex('#b9a888', { dado: '#6e2a1c' }) });
  const floor = mesh(new THREE.PlaneGeometry(16, 12).rotateX(-Math.PI / 2), lit([0.36, 0.33, 0.28], 0.95, 0, 'pmbkf'), false); floor.position.y = 0.02; g.add(floor);
  g.add(mesh(mergeGeos([box(16, 5, 0.5, 0, 2.5, -6), box(0.5, 5, 12, -8, 2.5, 0), box(0.5, 5, 12, 8, 2.5, 0)]), wallM));
  const brick = lit([0.42, 0.2, 0.12], 0.9, 0, 'pmbrick'), lava = lit([0.2, 0.19, 0.18], 0.95, 0, 'pmlava');
  // oven: a block with a dome and an arched mouth
  const ob = mesh(new THREE.BoxGeometry(4.2, 1.6, 3.4), brick); ob.position.set(-3.5, 0.8, -4); g.add(ob);
  const dome = mesh(new THREE.SphereGeometry(1.7, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), brick); dome.scale.set(1.2, 0.75, 0.95); dome.position.set(-3.5, 1.6, -4.2); g.add(dome);
  const mouthS = new THREE.Shape(); mouthS.moveTo(-0.55, 0); mouthS.lineTo(0.55, 0); mouthS.lineTo(0.55, 0.45); mouthS.absarc(0, 0.45, 0.55, 0, Math.PI, false); mouthS.lineTo(-0.55, 0);
  const mouth = mesh(new THREE.ShapeGeometry(mouthS), lit([0.02, 0.012, 0.008], 1, 0, 'pmmouth'), false); mouth.position.set(-3.5, 1.65, -2.29); g.add(mouth);
  const fire = new THREE.Mesh(new THREE.ShapeGeometry(mouthS).scale(0.8, 0.7, 1), glow([2.4, 0.9, 0.25])); fire.position.set(-3.5, 1.66, -2.27); g.add(fire);
  g.userData.fire = fire; g.userData.firePos = V3(-3.5, 2.0, -2.0);
  // mills: a cone base (meta) and an hourglass top (catillus)
  const mills = [];
  for (const [x, z] of [[1.5, -1], [4.5, -1.5], [3, 2]]) {
    const m = new THREE.Group();
    const base = mesh(new THREE.CylinderGeometry(0.7, 0.75, 0.5, 18), lava); base.position.y = 0.25; m.add(base);
    const meta = mesh(new THREE.ConeGeometry(0.62, 1.0, 18), lava); meta.position.y = 1.0; m.add(meta);
    const cat = mesh(new THREE.LatheGeometry([0.6, 0.45, 0.32, 0.45, 0.6].map((r, i) => new THREE.Vector2(r, i * 0.38)), 20), lava); cat.position.y = 0.8; m.add(cat);
    const arm = mesh(new THREE.BoxGeometry(2.6, 0.14, 0.14), lit([0.25, 0.16, 0.08], 0.8, 0, 'pmwood2')); arm.position.y = 1.55; m.add(arm);
    m.position.set(x, 0, z); g.add(m); mills.push(m);
  }
  g.userData.mills = mills;
  // a table with round loaves
  const tb = mesh(new THREE.BoxGeometry(2.4, 0.1, 1.1), lit([0.3, 0.2, 0.11], 0.8, 0, 'pmtable')); tb.position.set(-0.5, 0.9, 1.5); g.add(tb);
  g.add(mesh(mergeGeos([box(0.1, 0.9, 0.1, -1.6, 0.45, 1.05), box(0.1, 0.9, 0.1, 0.6, 0.45, 1.05), box(0.1, 0.9, 0.1, -1.6, 0.45, 1.95), box(0.1, 0.9, 0.1, 0.6, 0.45, 1.95)]), lit([0.3, 0.2, 0.11], 0.8, 0, 'pmtable')));
  const loaves = []; for (let i = 0; i < 8; i++) { const l = new THREE.CylinderGeometry(0.17, 0.19, 0.08, 16); l.scale(1, 1.6, 1); l.translate(-1.5 + (i % 4) * 0.6, 1.02, 1.25 + Math.floor(i / 4) * 0.5); loaves.push(l); }
  g.add(mesh(mergeGeos(loaves), lit([0.5, 0.3, 0.13], 0.7, 0, 'pmloaf')));
  return g;
}

// ---------------- a painted room with an oil lamp ----------------
export function roomSet({ w = 6, d = 5, h = 4 } = {}) {
  const g = new THREE.Group();
  const fm = lit([1, 1, 1], 0.85, 0, 'pmfresco', { map: frescoTex(3) });
  const walls = [];
  const plane = (pw, ph, x, y, z, ry) => { const p = new THREE.PlaneGeometry(pw, ph); p.rotateY(ry); p.translate(x, y, z); return p; };
  walls.push(plane(w, h, 0, h / 2, -d / 2, 0), plane(d, h, -w / 2, h / 2, 0, Math.PI / 2), plane(d, h, w / 2, h / 2, 0, -Math.PI / 2), plane(w, h, 0, h / 2, d / 2, Math.PI));
  g.add(mesh(mergeGeos(walls), fm, false));
  const fl = mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), lit([0.22, 0.2, 0.17], 0.8, 0, 'pmrfloor'), false); g.add(fl);
  const ce = mesh(new THREE.PlaneGeometry(w, d).rotateX(Math.PI / 2), lit([0.12, 0.09, 0.06], 0.9, 0, 'pmceil'), false); ce.position.y = h; g.add(ce);
  // table, lamp
  const tm = lit([0.22, 0.14, 0.08], 0.75, 0, 'pmtable2');
  g.add(mesh(mergeGeos([new THREE.CylinderGeometry(0.55, 0.55, 0.06, 20).translate(0, 0.78, 0), new THREE.CylinderGeometry(0.05, 0.08, 0.76, 8).translate(0, 0.38, 0)]), tm));
  const lamp = new THREE.Group();
  const bodyL = mesh(new THREE.SphereGeometry(0.09, 14, 8), lit([0.32, 0.2, 0.1], 0.35, 0.7, 'pmbronze')); bodyL.scale.set(1.5, 0.55, 1); lamp.add(bodyL);
  const nozzle = mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.1, 8), bodyL.material); nozzle.rotation.z = Math.PI / 2; nozzle.position.set(0.15, 0.01, 0); lamp.add(nozzle);
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), glow([6, 3.2, 1.1])); flame.scale.set(1, 2.4, 1); flame.position.set(0.19, 0.07, 0); lamp.add(flame);
  lamp.position.set(0, 0.86, 0); g.add(lamp);
  const pl = new THREE.PointLight(C(1, 0.6, 0.3), 6, 12, 2); pl.position.set(0.19, 1.05, 0); pl.castShadow = true; pl.shadow.mapSize.set(1024, 1024); pl.shadow.bias = -0.002; g.add(pl);
  g.userData = { lamp, flame, light: pl };
  // a bench
  g.add(mesh(new THREE.BoxGeometry(2.6, 0.45, 0.5).translate(-0.4, 0.225, -1.6), tm));
  return g;
}

// ---------------- a Roman galley ----------------
export function makeGalley({ seed = 1, sail = true, oars = true, len = 38 } = {}) {
  const g = new THREE.Group(); const rnd = mulberry32(seed);
  const wood = lit([0.2, 0.12, 0.07], 0.8, 0, 'pmhull'), dark = lit([0.08, 0.05, 0.03], 0.85, 0, 'pmhull2');
  const hull = new THREE.SphereGeometry(1, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); hull.scale(len / 2, 2.8, 2.8);
  g.add(mesh(hull, dark));
  const deck = new THREE.CylinderGeometry(1, 1, 0.6, 32); deck.scale(len / 2 * 0.98, 1, 2.75); deck.translate(0, 0.3, 0); g.add(mesh(deck, wood));
  // stern post curling up and ram at the bow
  const stern = new THREE.TorusGeometry(2.2, 0.28, 8, 16, Math.PI * 0.9); stern.rotateY(Math.PI); stern.translate(-len / 2 + 1.2, 2.2, 0); g.add(mesh(stern, wood));
  const ram = new THREE.ConeGeometry(0.4, 2.6, 8); ram.rotateZ(-Math.PI / 2); ram.translate(len / 2 + 0.8, -0.6, 0); g.add(mesh(ram, lit([0.3, 0.22, 0.1], 0.4, 0.7, 'pmram')));
  const mast = mesh(new THREE.CylinderGeometry(0.16, 0.22, 14, 8), wood); mast.position.set(1, 7, 0); g.add(mast);
  const yard = mesh(new THREE.CylinderGeometry(0.1, 0.1, 13, 6), wood); yard.rotation.x = Math.PI / 2; yard.position.set(1, 13.2, 0); g.add(yard);
  let sailM = null;
  if (sail) { const sg = new THREE.PlaneGeometry(12, 9, 8, 6); const P = sg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); P.setZ(i, 1.2 * (1 - (x / 6) ** 2) * (1 - ((y - 0) / 4.5) ** 2 * 0.4)); } sg.computeVertexNormals(); sg.rotateY(Math.PI / 2); sg.translate(1.5, 8.6, 0);
    sailM = mesh(sg, lit([0.72, 0.66, 0.55], 0.95, 0, 'pmsail', { side: THREE.DoubleSide })); g.add(sailM); }
  const oarList = [];
  if (oars) {
    const og = new THREE.CylinderGeometry(0.05, 0.07, 7, 5); og.translate(0, -3.5, 0);
    const im = new THREE.InstancedMesh(og, wood, 40); im.castShadow = true; g.add(im);
    for (let i = 0; i < 20; i++) for (const s of [-1, 1]) oarList.push({ x: -len / 2 + 7 + i * (len - 14) / 19, s });
    g.userData.oars = { im, list: oarList };
  }
  g.userData.row = (t, rate = 0.55) => {
    if (!g.userData.oars) return; const { im, list } = g.userData.oars; const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    list.forEach((o, i) => { const ph = t * rate * 6.283; const sw = Math.sin(ph) * 0.35, lift = Math.max(0, Math.cos(ph)) * 0.25;
      q.setFromEuler(e.set(o.s * (1.0 + lift), 0, sw, 'XYZ')); M.compose(V3(o.x, 0.9, o.s * 2.7), q, V3(1, 1, 1)); im.setMatrixAt(i, M); });
    im.instanceMatrix.needsUpdate = true;
  };
  g.userData.row(0);
  return g;
}

// ---------------- the Herculaneum boathouses (fornici) in the sea wall ----------------
export function boathouseSet({ n = 12 } = {}) {
  const g = new THREE.Group();
  const tufa = lit([0.38, 0.34, 0.28], 0.95, 0, 'pmtufa2');
  const W = n * 5.2 + 4, H = 9;
  const s = new THREE.Shape(); s.moveTo(-W / 2, 0); s.lineTo(W / 2, 0); s.lineTo(W / 2, H); s.lineTo(-W / 2, H); s.lineTo(-W / 2, 0);
  for (let i = 0; i < n; i++) { const cx = -W / 2 + 4 + i * 5.2 + 0.6; const h = new THREE.Path(); h.moveTo(cx - 1.8, 0.01); h.lineTo(cx + 1.8, 0.01); h.lineTo(cx + 1.8, 3.6); h.absarc(cx, 3.6, 1.8, 0, Math.PI, false); h.lineTo(cx - 1.8, 0.01); s.holes.push(h); }
  const front = mesh(new THREE.ExtrudeGeometry(s, { depth: 1.2, bevelEnabled: false }), tufa); front.position.z = 0; g.add(front);
  // the vaults behind: dark boxes
  const vaults = []; for (let i = 0; i < n; i++) { const cx = -W / 2 + 4 + i * 5.2 + 0.6; vaults.push(box(3.8, 5.6, 0.2, cx, 2.8, -8), box(0.3, 5.6, 8, cx - 1.95, 2.8, -4), box(0.3, 5.6, 8, cx + 1.95, 2.8, -4), box(3.8, 0.2, 8, cx, 5.5, -4)); }
  g.add(mesh(mergeGeos(vaults), lit([0.1, 0.09, 0.075], 1, 0, 'pmvault')));
  g.add(mesh(box(W + 10, 30, 30, 0, 9 + 15 - 0.01, -15), tufa));   // the town terrace above
  const sand = mesh(new THREE.PlaneGeometry(W + 80, 60).rotateX(-Math.PI / 2), lit([0.2, 0.18, 0.15], 1, 0, 'pmbeach'), false); sand.position.set(0, 0, 20); g.add(sand);
  // the terrace buildings: a few houses and a temple on top
  const houses = []; const rnd = mulberry32(4); for (let i = 0; i < 16; i++) houses.push(box(6 + rnd() * 6, 4 + rnd() * 4, 7, -W / 2 + rnd() * W, 9 + 2.5, -4 - rnd() * 20));
  g.add(mesh(mergeGeos(houses), lit([0.55, 0.47, 0.36], 0.95, 0, 'pmhhouse')));
  g.userData.arches = Array.from({ length: n }, (_, i) => -W / 2 + 4 + i * 5.2 + 0.6);
  return g;
}

// ---------------- plaster casts and the dog ----------------
function capsule(r, l, a, b) { const g = new THREE.CapsuleGeometry(r, l, 4, 10); const d = b.clone().sub(a); const q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); g.applyQuaternion(q); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); return g; }
// pose 0..3: curled on the side, face down with arms over the head, sitting hunched, lying on the back with knees up
export function castFigure(pose = 0, { scale = 1, seed = 1 } = {}) {
  const P = [
    { hip: V3(0, 0.22, 0), chest: V3(0.45, 0.25, 0.1), head: V3(0.72, 0.24, 0.22), kneeL: V3(-0.25, 0.2, 0.42), footL: V3(-0.65, 0.15, 0.3), kneeR: V3(-0.15, 0.32, 0.35), footR: V3(-0.6, 0.3, 0.22), handL: V3(0.62, 0.28, 0.35), handR: V3(0.6, 0.42, 0.18) },
    { hip: V3(0, 0.2, 0), chest: V3(0.5, 0.2, 0), head: V3(0.82, 0.18, 0.02), kneeL: V3(-0.45, 0.15, 0.18), footL: V3(-0.9, 0.12, 0.2), kneeR: V3(-0.4, 0.2, -0.15), footR: V3(-0.8, 0.35, -0.2), handL: V3(0.95, 0.3, 0.25), handR: V3(0.98, 0.32, -0.2) },
    { hip: V3(0, 0.22, 0), chest: V3(0.12, 0.6, 0.15), head: V3(0.2, 0.75, 0.35), kneeL: V3(0.1, 0.45, 0.45), footL: V3(0.05, 0.12, 0.62), kneeR: V3(-0.1, 0.42, 0.45), footR: V3(-0.12, 0.12, 0.6), handL: V3(0.22, 0.68, 0.45), handR: V3(0.05, 0.66, 0.48) },
    { hip: V3(0, 0.18, 0), chest: V3(0.52, 0.2, 0), head: V3(0.85, 0.25, 0), kneeL: V3(-0.3, 0.5, 0.15), footL: V3(-0.62, 0.15, 0.18), kneeR: V3(-0.32, 0.45, -0.18), footR: V3(-0.65, 0.12, -0.2), handL: V3(0.7, 0.55, 0.15), handR: V3(0.75, 0.5, -0.15) },
  ][pose % 4];
  const geos = [capsule(0.17, 0.38, P.hip, P.chest), capsule(0.12, 0.05, P.chest.clone().lerp(P.head, 0.75), P.head), capsule(0.08, 0.3, P.hip, P.kneeL), capsule(0.065, 0.3, P.kneeL, P.footL), capsule(0.08, 0.3, P.hip, P.kneeR), capsule(0.065, 0.3, P.kneeR, P.footR),
    capsule(0.06, 0.25, P.chest, P.handL), capsule(0.06, 0.25, P.chest, P.handR)];
  const g = mergeGeos(geos);
  // lumpy plaster surface
  const pos = g.attributes.position, rnd = mulberry32(seed);
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); const n = Math.sin(x * 23 + seed) * Math.sin(z * 19) * Math.sin(y * 29) * 0.014 + Math.sin(x * 61 + y * 47) * 0.004; pos.setXYZ(i, x + n, y + n, z + n); }
  g.computeVertexNormals(); g.scale(scale * 1.6, scale * 1.6, scale * 1.6);
  return mesh(g, lit([0.62, 0.6, 0.55], 0.98, 0, 'pmcast'));
}
export function makeDog({ cast = false, curled = false } = {}) {
  const geos = [];
  if (curled) { // the chained dog, twisted on its back
    geos.push(capsule(0.13, 0.3, V3(-0.2, 0.18, 0), V3(0.2, 0.22, 0.05)), capsule(0.08, 0.06, V3(0.3, 0.3, 0.1), V3(0.38, 0.4, 0.12)));
    for (const [a, b] of [[V3(0.2, 0.25, 0.05), V3(0.35, 0.55, -0.1)], [V3(0.15, 0.25, -0.05), V3(0.2, 0.55, -0.2)], [V3(-0.2, 0.22, 0), V3(-0.35, 0.5, 0.15)], [V3(-0.25, 0.2, 0), V3(-0.1, 0.5, 0.2)]]) geos.push(capsule(0.04, 0.2, a, b));
  } else {    // asleep on its belly, head on the front paws
    geos.push(capsule(0.12, 0.34, V3(-0.26, 0.13, 0), V3(0.12, 0.14, 0)));                  // body
    geos.push(capsule(0.09, 0.08, V3(0.14, 0.15, 0), V3(0.24, 0.13, 0)));                    // chest/neck
    const hd = new THREE.SphereGeometry(0.085, 14, 10); hd.scale(1.15, 0.9, 0.95); hd.translate(0.33, 0.1, 0.0); geos.push(hd);
    geos.push(capsule(0.04, 0.07, V3(0.38, 0.08, 0), V3(0.47, 0.065, 0)));                   // muzzle
    for (const e of [-1, 1]) { const ear = new THREE.ConeGeometry(0.035, 0.08, 6); ear.rotateZ(-0.5); ear.translate(0.3, 0.18, e * 0.05); geos.push(ear); }
    for (const e of [-1, 1]) geos.push(capsule(0.025, 0.2, V3(0.22, 0.03, e * 0.06), V3(0.46, 0.025, e * 0.07)));   // front paws forward
    for (const e of [-1, 1]) geos.push(capsule(0.04, 0.12, V3(-0.3, 0.06, e * 0.1), V3(-0.12, 0.03, e * 0.13)));    // tucked hind legs
    geos.push(capsule(0.025, 0.22, V3(-0.42, 0.08, 0), V3(-0.38, 0.03, 0.2)));               // tail curled round
  }
  const g = mergeGeos(geos); g.computeVertexNormals(); g.scale(1.6, 1.6, 1.6);
  return mesh(g, cast ? lit([0.62, 0.6, 0.55], 0.98, 0, 'pmcast') : lit([0.36, 0.25, 0.15], 0.9, 0, 'pmdog'));
}

// ---------------- modern lights around the mountain, and the crater ----------------
export function modernLights({ n = 26000, seed = 12 } = {}) {
  const rnd = mulberry32(seed); const pos = new Float32Array(n * 3), col = new Float32Array(n * 3); let k = 0;
  while (k < n) {
    const a = rnd() * 6.283, r = 2600 + Math.pow(rnd(), 0.7) * 14000;
    const x = VES.x + Math.cos(a) * r, z = VES.z + Math.sin(a) * r * 1.1; const h = terrainH(x, z);
    if (h < 0.5 || h > 650) continue;
    const town = Math.sin(x / 900) * Math.sin(z / 700) + Math.sin(x / 2300 + 1) * Math.cos(z / 1900);
    if (rnd() > 0.25 + 0.5 * (town + 1)) continue;
    pos.set([x, h + 4, z], k * 3); const w = rnd(); col.set(w < 0.6 ? [1.0, 0.62, 0.3] : w < 0.85 ? [1.0, 0.85, 0.6] : [0.75, 0.85, 1.0], k * 3); k++;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const p = new THREE.Points(g, m); p.frustumCulled = false; return p;
}
export function makeCrater() {
  // the modern summit: a ring rim with a wide pit, set over the old cone top
  const R = 330, geo = new THREE.RingGeometry(40, R * 1.5, 96, 24); geo.rotateX(-Math.PI / 2);
  const P = geo.attributes.position; const rnd = mulberry32(3);
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), z = P.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x);
    const rim = Math.exp(-(((r - R) / 70) ** 2)) * 60, pit = r < R ? -200 * (1 - (r / R) ** 2) ** 0.6 : 0;
    const n = Math.sin(a * 9) * 8 + Math.sin(a * 23 + 1) * 4;
    P.setY(i, rim + pit + n * smoothstep(R * 0.5, R, r) - smoothstep(R, R * 1.5, r) * 60);
  }
  geo.computeVertexNormals();
  const m = mesh(geo, lit([0.16, 0.14, 0.12], 1, 0, 'pmcrater'), false); m.position.set(VTOP.x, VTOP.y - 40, VTOP.z); return m;
}
