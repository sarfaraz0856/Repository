// HINDENBURG – shared worlds and the model check shot.
import * as THREE from 'three';
import { ATM, patchMaterial } from './lib/atmos.js';
import { makeDaySky, sunDir, dayLights } from './lib/daysky.js';
import { makeAirship, makeCrowd, lit, HB, radiusAt } from './lib/hindenburg.js';
import { easeInOutSine, smoothstep, mulberry32 } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam, MARCH_SKY } from './fuku1.js';

export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const LOOK = { uExposure: 1.0, uLookPow: 1.2, uLookSat: 0.82, uBloom: 0.05, uHalation: 0.06, uVignette: 0.5, uGrain: 0.05, uHighTint: [1.04, 1.0, 0.94] };
export function sky(ctx, scene, { sun = sunDir(150, 40), sky = MARCH_SKY, fog = 0.00012, fogColor = [0.55, 0.6, 0.68], sunI = 3, sunCol = [1, 0.95, 0.85], skyCol = [0.5, 0.56, 0.66], gndCol = [0.2, 0.2, 0.18], hemiI = 1.1, center = V3(0, 0, 0), extent = 300 } = {}) {
  const s = makeDaySky({ noiseTex: ctx.noiseTex });
  for (const [k, v] of Object.entries(sky)) { const u = s.uniforms[k]; if (u.value?.setRGB && Array.isArray(v)) u.value.setRGB(...v); else u.value = v; }
  s.uniforms.uSunDir.value.copy(sun); scene.add(s);
  ATM.uFogColor.value.setRGB(...fogColor); ATM.uFogDensity.value = fog; ATM.uFogHeight.value = 500; ATM.uFogBase.value = 0;
  ATM.uGlowDir.value.copy(sun); ATM.uGlowCol.value.setRGB(0.25, 0.22, 0.18); ATM.uGlowPow.value = 5; ATM.uFireFog.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0; ATM.uMoonHalo?.value?.setRGB?.(0, 0, 0);
  const L = dayLights(scene, { dir: sun, sunColor: new THREE.Color(...sunCol), sunI, skyColor: new THREE.Color(...skyCol), groundColor: new THREE.Color(...gndCol), hemiI, center, extent, near: 100, far: 7000 });
  return { skyMesh: s, ...L };
}
export function ground(scene, { color = [0.22, 0.24, 0.16], size = 12000, y = 0, key = 'hbg', rough = 1 } = {}) {
  const g = new THREE.Mesh(new THREE.PlaneGeometry(size, size, 1, 1), lit(color, rough, 0, key)); g.rotation.x = -Math.PI / 2; g.position.y = y; g.receiveShadow = true; scene.add(g); return g;
}

// ---------------- HZ: model check (8 s) ----------------
export async function HZ(ctx) {
  const scene = new THREE.Scene();
  sky(ctx, scene, { sun: sunDir(200, 35), extent: 200 });
  ground(scene, { y: -60 });
  const A = makeAirship({}); scene.add(A.group);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  return { scene, camera, look: LOOK,
    update(t) {
      A.spin(t);
      const a = -0.6 + t * 0.2;
      placeCamera(camera, ctx, V3(Math.cos(a) * 330, -20, Math.sin(a) * 330), V3(0, 0, 0), { focal: 30, t });
      return dcam(ctx, camera) || {};
    } };
}
