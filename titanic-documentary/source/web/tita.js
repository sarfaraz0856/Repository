// TITANIC – the night sea. TA1: the cold open: the lit ship slides past the camera on a black, flat sea under the stars.
import * as THREE from 'three';
import { ATM } from './lib/atmos.js';
import { makeOcean } from './lib/fuku.js';
import { makeTitanic, makeStarSky, TI } from './lib/titanic.js';
import { easeInOutSine, fovFromFocalH } from './lib/util.js';
import { placeCamera } from './shots_plant.js';
import { dcam } from './fuku1.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const SEA_X = 1200;      // the ship sails along -z .. +z around x = SEA_X, inside the detailed patch of the ocean

export function nightSea(ctx, { lights = 1.0 } = {}) {
  const scene = new THREE.Scene();
  ATM.uFogColor.value.setRGB(0.004, 0.006, 0.012); ATM.uFogDensity.value = 0.00045; ATM.uFogHeight.value = 400; ATM.uFogBase.value = 0;
  ATM.uGlowCol.value.setRGB(0, 0, 0); ATM.uMoonHalo.value.setRGB(0, 0, 0); ATM.uFireFog.value.setRGB(0, 0, 0); ATM.uLampMapOn.value = 0;
  scene.add(makeStarSky());
  const ocean = makeOcean(ctx, { near: [SEA_X - 700, SEA_X + 700, -900, 900], nearSeg: [560, 720] });
  const U = ocean.uniforms; U.uSunDir.value.set(0.3, 0.5, -0.8).normalize(); U.uSunCol.value.setRGB(0.05, 0.05, 0.06);
  U.uDeep.value.setRGB(0.002, 0.004, 0.007); U.uShallow.value.setRGB(0.004, 0.007, 0.01); U.uSkyRef.value.setRGB(0.012, 0.016, 0.03); U.uChop.value = 0.12;
  scene.add(ocean);
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.06, 0.07, 0.11), new THREE.Color(0.01, 0.01, 0.012), 0.6));
  const star = new THREE.DirectionalLight(new THREE.Color(0.35, 0.4, 0.55), 0.25); star.position.set(SEA_X + 400, 800, -300); scene.add(star);
  const ship = makeTitanic({ lights });
  // the ship's own light spilling on its decks and the sea beside it
  for (const x of [-80, -30, 20, 70]) for (const s of [-1, 1]) { const p = new THREE.PointLight(new THREE.Color(1, 0.78, 0.5), 260 * lights, 60, 1.8); p.position.set(x, TI.BOAT + 4, s * 16); ship.group.add(p); }
  for (const x of [-100, -50, 0, 50, 100]) for (const s of [-1, 1]) { const p = new THREE.PointLight(new THREE.Color(1, 0.75, 0.45), 50 * lights, 40, 1.8); p.position.set(x, 4, s * 18); ship.group.add(p); }
  scene.add(ship.group);
  return { scene, ocean, ship };
}

// ---------------- TA1: the cold open (16 s) ----------------
export async function TA1(ctx) {
  const { scene, ship } = nightSea(ctx);
  const camera = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 20000);
  const v = 11;                                  // about 22 knots
  return { scene, camera,
    look: { uExposure: 1.6, uLookPow: 1.15, uLookSat: 0.9, uBloom: 0.35, uHalation: 0.3, uVignette: 0.65, uGrain: 0.06, uShadowTint: [0.9, 0.97, 1.1], uHighTint: [1.08, 1.0, 0.9] },
    update(t) {
      // ship heading -z (bow towards -z): rotate so local +x points to -z
      const z = 190 - v * t;
      ship.group.position.set(SEA_X, 0, z); ship.group.rotation.y = Math.PI / 2;
      const k = easeInOutSine(t / 16);
      placeCamera(camera, ctx, V3(SEA_X - 95, 3.2, -40 + 6 * k), V3(SEA_X, 14, z - 60 + 40 * k), { focal: 28, shake: 0.12, shakeFreq: 0.25, t, seed: 9101 });
      return dcam(ctx, camera) || {};
    } };
}
