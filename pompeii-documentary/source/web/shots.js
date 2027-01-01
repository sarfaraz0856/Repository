import * as THREE from 'three';
import { makeSky, patchMaterial, ATM } from './lib/atmos.js';
import { VolumeFX } from './lib/volume.js';
import { fovFromFocalH, fbm1, noise1, smoothstep, clamp, lerp, easeInOut, easeInOutSine, mulberry32 } from './lib/util.js';
import { buildCity, buildForest } from './lib/city.js';
import { buildPlant, PLANT } from './lib/plant.js';
import { S2, S3, S4, S10 } from './shots_plant.js';
import { S5, S6, S7 } from './shots_fire.js';
import { S8, S9 } from './shots_after.js';
import { P1, P2, P3, P4, P5, P6, P7 } from './part2.js';
import { Q1, Q2, Q3, Q4, Q5 } from './part3.js';
import { R1, R2, R3, R4, R5 } from './part4.js';
import { T1, T2, T3, T4, T5 } from './part5.js';
import { U1, U2, U3, U4 } from './part6.js';
import { V1, V2, V3s, V4 } from './part7.js';
import { W1, W2, W3, W4 } from './part8.js';
import { X1, X2, X3, X4 } from './part9.js';
import { Y1, Y2, Y3, Y4 } from './part10.js';
import { Z1, Z2, Z3, Z4 } from './part11.js';
import { AA1, AA2, AA3, AA4 } from './part12.js';
import { AB1, AB2 } from './part13.js';
import { variant } from './cx.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const MOON_DIR = V3(0.615, 0.292, 0.733).normalize();

function baseScene(ctx, { focal = 35, near = 1, far = 15000 } = {}) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fovFromFocalH(focal, ctx.aspect), ctx.aspect, near, far);
  const sky = makeSky({ noiseTex: ctx.noiseTex });
  scene.add(sky);
  ATM.uMoonDir.value.copy(MOON_DIR);
  return { scene, camera, sky };
}

function moonLight(scene, { intensity = 0.5, shadow = false, center = V3(0, 0, 0), extent = 900, mapSize = 2048 } = {}) {
  const moon = new THREE.DirectionalLight(new THREE.Color(0.62, 0.72, 1.0), intensity);
  moon.position.copy(center).addScaledVector(MOON_DIR, 3000);
  moon.target.position.copy(center);
  scene.add(moon, moon.target);
  if (shadow) {
    moon.castShadow = true;
    moon.shadow.mapSize.set(mapSize, mapSize);
    const c = moon.shadow.camera; c.left = -extent; c.right = extent; c.top = extent; c.bottom = -extent; c.near = 100; c.far = 7000;
    moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.5; moon.shadow.radius = 2;
  }
  return moon;
}

// Camera helper: position/target + focal + handheld noise (deg) + roll
function placeCamera(camera, ctx, pos, target, { focal, roll = 0, shake = 0, shakeFreq = 0.6, t = 0, seed = 1, pos2 = 0 } = {}) {
  camera.position.copy(pos);
  if (pos2) camera.position.add(V3(fbm1(t * shakeFreq * 0.7, seed + 50, 2), fbm1(t * shakeFreq * 0.7, seed + 60, 2), fbm1(t * shakeFreq * 0.7, seed + 70, 2)).multiplyScalar(pos2));
  camera.lookAt(target);
  if (shake) {
    const yaw = fbm1(t * shakeFreq, seed, 3) * shake, pitch = fbm1(t * shakeFreq, seed + 9, 3) * shake * 0.8, rl = fbm1(t * shakeFreq * 0.8, seed + 19, 3) * shake * 0.6;
    camera.rotateY(THREE.MathUtils.degToRad(yaw)); camera.rotateX(THREE.MathUtils.degToRad(pitch)); camera.rotateZ(THREE.MathUtils.degToRad(rl + roll));
  } else if (roll) camera.rotateZ(THREE.MathUtils.degToRad(roll));
  if (focal) { camera.fov = fovFromFocalH(focal, ctx.aspect); camera.updateProjectionMatrix(); }
}

// ---------------- S1: aerial over Pripyat toward the plant ----------------
async function S1(ctx) {
  const { scene, camera, sky } = baseScene(ctx, { focal: 32, near: 3, far: 14000 });
  const city = buildCity(ctx, { litFrac: 0.075, spring: 0.35 });
  scene.add(city.group);
  const plant = buildPlant(ctx, {});
  scene.add(plant.root);
  plant.setState(0, {});
  const forest = buildForest(ctx, { center: [1200, 1300], radius: 2600, count: 26000, exclude: [[0, 0, 1350], [PLANT.x - 150, PLANT.z, 760], [PLANT.x + 1000, PLANT.z + 1100, 520], [PLANT.x + 900, PLANT.z + 1900, 1000]] });
  scene.add(forest);
  moonLight(scene, { intensity: 0.32, shadow: true, center: V3(300, 0, 300), extent: 1500, mapSize: 4096 });
  scene.add(new THREE.HemisphereLight(new THREE.Color(0.10, 0.13, 0.2), new THREE.Color(0.03, 0.025, 0.02), 0.25));
  // atmosphere
  ATM.uFogColor.value.setRGB(0.0045, 0.006, 0.0105);
  ATM.uFogDensity.value = 0.00028; ATM.uFogHeight.value = 260; ATM.uFogBase.value = 0;
  const toPlant = V3(PLANT.x, 0, PLANT.z).normalize();
  ATM.uGlowDir.value.copy(toPlant); ATM.uGlowCol.value.setRGB(0.018, 0.009, 0.004); ATM.uGlowPow.value = 10;
  ATM.uMoonHalo.value.setRGB(0.012, 0.014, 0.02);
  ATM.uLampGain.value = 6.0;
  sky.uniforms.uSkyGlowDir.value.copy(toPlant); sky.uniforms.uSkyGlowCol.value.setRGB(0.03, 0.014, 0.006); sky.uniforms.uSkyGlowPow.value = 6;
  sky.uniforms.uCloudCover.value = 0.7; sky.uniforms.uCloudLit.value.setRGB(0.018, 0.021, 0.03); sky.uniforms.uMoonCol.value.setRGB(0.22, 0.24, 0.28);
  const target0 = V3(PLANT.x - 200, 30, PLANT.z - 400);
  return {
    scene, camera,
    look: { uExposure: 1.3, uLookPow: 1.35, uLookSat: 1.1, uBloom: 0.06, uGrain: 0.05, uVignette: 0.6 },
    update(t) {
      const u = t / 9.5;
      const p = V3(-760, 172, -700).lerp(V3(-640, 160, -585), easeInOutSine(u));
      const tg = target0.clone().add(V3(0, -205, 0));
      placeCamera(camera, ctx, p, tg, { focal: 38, shake: 0.12, shakeFreq: 0.35, t, seed: 3 });
      return {};
    },
  };
}

async function testShot(ctx) {
  const { scene, camera, sky } = baseScene(ctx, { focal: 35, near: 1, far: 12000 });
  const vol = new VolumeFX({ noiseTex: ctx.noiseTex, post: ctx.post, boxMin: [-250, 0, -800], boxMax: [250, 450, -250], steps: 64, shadowSteps: 4 });
  scene.add(vol.mesh);
  return { scene, camera, look: { uExposure: 1.6 }, update(t) { camera.position.set(0, 25, 200); camera.lookAt(0, 120, -500); vol.update(t, 0, camera); return {}; } };
}

import { BH1, BH2, BH3, BH4 } from './bhopal1.js';
import { C2A, C2B, C2C, C2D } from './bhopal2.js';
import { D3A, D3B, D3C, D3D } from './bhopal3.js';
import { E4A, E4B, E4C, E4D } from './bhopal4.js';
import { F5A, F5B, F5C, F5D } from './bhopal5.js';
import { G6A, G6B, G6C, G6D } from './bhopal6.js';
import { H7A, H7B, H7C, H7D } from './bhopal7.js';
import { I8A, I8B, I8C, I8D } from './bhopal8.js';
import { J9A, J9B, J9C, J9D } from './bhopal9.js';
import { K10A, K10B, K10C, K10D } from './bhopal10.js';
import { L11A, L11B, L11C, L11D } from './bhopal11.js';
import { M12A, M12B, M12C, M12D } from './bhopal12.js';
import { N13A, N13B, N13C, N13D } from './bhopal13.js';
import { O14A, O14B, O14C, O14D } from './bhopal14.js';
import { P15A, P15B, P15C, P15D } from './bhopal15.js';
import { FK1, FK1B, FK1C, FK1D } from './fuku1.js';
import { FK3A, FK3B, FK3C, FK3D } from './fuku3.js';
import { FK5A, FK5B, FK5C } from './fuku5.js';
import { FK2A, FK2B, FK4A } from './fuku2.js';
import { FK4B, FK4C } from './fuku4.js';
import { FK6A, FK6B, FK6C } from './fuku6.js';
import { FK7A, FK7B, FK7C, FK8A } from './fuku7.js';
import { TA1 } from './tita.js';
import { TA2, TA3, TA4, TA5, TA6, TA7 } from './tita2.js';
import { TB1, TB2, TB3, TB4 } from './tita3.js';
import { TC1, TC2, TC3, TC4, TC5, TC6 } from './tita4.js';
import { TD1, TD2, TD3, TD4, TD5, TD6, TD7 } from './tita5.js';
import { TB1b, TB2b, TB3b, TB4b, TA2b, TA5b, TA6b, TA7b, TC1b, TC4b, TD1b, TD2b, TD3b, TD6b, TA8 } from './tita6.js';
export const SHOTS = {
  TA1: { duration: 16.0, build: TA1, ss: 1, msaa: 4, volScale: 0.4 },
  TB1b: { duration: 16.0, build: TB1b, ss: 1, msaa: 4 }, TB2b: { duration: 16.0, build: TB2b, ss: 1, msaa: 4 }, TB3b: { duration: 16.0, build: TB3b, ss: 1, msaa: 4 }, TB4b: { duration: 16.0, build: TB4b, ss: 1, msaa: 4 }, TA2b: { duration: 16.0, build: TA2b, ss: 1, msaa: 4 }, TA5b: { duration: 18.0, build: TA5b, ss: 1, msaa: 4 }, TA6b: { duration: 18.0, build: TA6b, ss: 1, msaa: 4 }, TA7b: { duration: 16.0, build: TA7b, ss: 1, msaa: 4 }, TC1b: { duration: 16.0, build: TC1b, ss: 1, msaa: 4 }, TC4b: { duration: 16.0, build: TC4b, ss: 1, msaa: 4 }, TD1b: { duration: 18.0, build: TD1b, ss: 1, msaa: 4 }, TD2b: { duration: 16.0, build: TD2b, ss: 1, msaa: 4 }, TD3b: { duration: 16.0, build: TD3b, ss: 1, msaa: 4 }, TD6b: { duration: 18.0, build: TD6b, ss: 1, msaa: 4 }, TA8: { duration: 18.0, build: TA8, ss: 1, msaa: 4 },
  TD1: { duration: 18.0, build: TD1, ss: 1, msaa: 4 }, TD2: { duration: 16.0, build: TD2, ss: 1, msaa: 4 }, TD3: { duration: 16.0, build: TD3, ss: 1, msaa: 4 }, TD4: { duration: 14.0, build: TD4, ss: 1, msaa: 4 }, TD5: { duration: 16.0, build: TD5, ss: 1, msaa: 4 }, TD6: { duration: 18.0, build: TD6, ss: 1, msaa: 4 }, TD7: { duration: 16.0, build: TD7, ss: 1, msaa: 4 },
  TC1: { duration: 16.0, build: TC1, ss: 1, msaa: 4 }, TC2: { duration: 16.0, build: TC2, ss: 1, msaa: 4 }, TC3: { duration: 14.0, build: TC3, ss: 1, msaa: 4 }, TC4: { duration: 16.0, build: TC4, ss: 1, msaa: 4 }, TC5: { duration: 12.0, build: TC5, ss: 1, msaa: 4 }, TC6: { duration: 14.0, build: TC6, ss: 1, msaa: 4 },
  TB1: { duration: 16.0, build: TB1, ss: 1, msaa: 4 }, TB2: { duration: 16.0, build: TB2, ss: 1, msaa: 4 }, TB3: { duration: 16.0, build: TB3, ss: 1, msaa: 4 }, TB4: { duration: 16.0, build: TB4, ss: 1, msaa: 4 },
  TA2: { duration: 16.0, build: TA2, ss: 1, msaa: 4 }, TA3: { duration: 14.0, build: TA3, ss: 1, msaa: 4 }, TA4: { duration: 14.0, build: TA4, ss: 1, msaa: 4 }, TA5: { duration: 18.0, build: TA5, ss: 1, msaa: 4 }, TA6: { duration: 18.0, build: TA6, ss: 1, msaa: 4 }, TA7: { duration: 16.0, build: TA7, ss: 1, msaa: 4 },
  FK7A: { duration: 18.0, build: FK7A, ss: 1, msaa: 4, volScale: 0.4 }, FK7B: { duration: 18.0, build: FK7B, ss: 1, msaa: 4, volScale: 0.4 }, FK7C: { duration: 14.0, build: FK7C, ss: 1, msaa: 4, volScale: 0.4 }, FK8A: { duration: 20.0, build: FK8A, ss: 1, msaa: 4, volScale: 0.4 },
  FK6A: { duration: 16.0, build: FK6A, ss: 1, msaa: 4, volScale: 0.4 }, FK6B: { duration: 16.0, build: FK6B, ss: 1, msaa: 4, volScale: 0.3 }, FK6C: { duration: 16.0, build: FK6C, ss: 1, msaa: 4, volScale: 0.3 },
  FK4B: { duration: 22.0, build: FK4B, ss: 1, msaa: 4, volScale: 0.4 }, FK4C: { duration: 16.0, build: FK4C, ss: 1, msaa: 4, volScale: 0.4 },
  FK2A: { duration: 18.0, build: FK2A, ss: 1, msaa: 4, volScale: 0.4 }, FK2B: { duration: 14.0, build: FK2B, ss: 1, msaa: 4, volScale: 0.4 }, FK4A: { duration: 18.0, build: FK4A, ss: 1, msaa: 4, volScale: 0.4 },
  FK1: { duration: 14.0, build: FK1, ss: 1, msaa: 4, volScale: 0.4 },
  FK3A: { duration: 16.0, build: FK3A, ss: 1, msaa: 4, volScale: 0.4 },
  FK1B: { duration: 18.0, build: FK1B, ss: 1, msaa: 4, volScale: 0.4 }, FK1C: { duration: 18.0, build: FK1C, ss: 1, msaa: 4, volScale: 0.4 }, FK1D: { duration: 18.0, build: FK1D, ss: 1, msaa: 4, volScale: 0.4 },
  FK5A: { duration: 18.0, build: FK5A, ss: 1, msaa: 4, volScale: 0.45 }, FK5B: { duration: 18.0, build: FK5B, ss: 1, msaa: 4, volScale: 0.45 }, FK5C: { duration: 18.0, build: FK5C, ss: 1, msaa: 4, volScale: 0.45 },
  FK3B: { duration: 18.0, build: FK3B, ss: 1, msaa: 4, volScale: 0.4 }, FK3C: { duration: 18.0, build: FK3C, ss: 1, msaa: 4, volScale: 0.4 }, FK3D: { duration: 18.0, build: FK3D, ss: 1, msaa: 4, volScale: 0.4 },
  BH1: { duration: 14.0, build: BH1, ss: 1, msaa: 4, volScale: 0.4 },
  BH2: { duration: 14.0, build: BH2, ss: 1, msaa: 4, volScale: 0.45 },
  BH3: { duration: 16.0, build: BH3, ss: 1, msaa: 4, volScale: 0.45 },
  BH4: { duration: 16.0, build: BH4, ss: 1, msaa: 4, volScale: 0.45 },
  C2A: { duration: 15.0, build: C2A, ss: 1, msaa: 4, volScale: 0.3 },
  C2B: { duration: 15.0, build: C2B, ss: 1, msaa: 4, volScale: 0.3 },
  C2C: { duration: 15.0, build: C2C, ss: 1, msaa: 4, volScale: 0.3 },
  C2D: { duration: 15.0, build: C2D, ss: 1, msaa: 4, volScale: 0.45 },
  D3A: { duration: 15.0, build: D3A, ss: 1, msaa: 4, volScale: 0.45 },
  D3B: { duration: 15.0, build: D3B, ss: 1, msaa: 4, volScale: 0.45 },
  D3C: { duration: 15.0, build: D3C, ss: 1, msaa: 4, volScale: 0.4 },
  D3D: { duration: 15.0, build: D3D, ss: 1, msaa: 4, volScale: 0.4 },
  E4A: { duration: 15.0, build: E4A, ss: 1, msaa: 4, volScale: 0.4 },
  E4B: { duration: 15.0, build: E4B, ss: 1, msaa: 4, volScale: 0.4 },
  E4C: { duration: 15.0, build: E4C, ss: 1, msaa: 4, volScale: 0.3 },
  E4D: { duration: 15.0, build: E4D, ss: 1, msaa: 4, volScale: 0.4 },
  F5A: { duration: 15.0, build: F5A, ss: 1, msaa: 4, volScale: 0.3 },
  F5B: { duration: 15.0, build: F5B, ss: 1, msaa: 4, volScale: 0.3 },
  F5C: { duration: 15.0, build: F5C, ss: 1, msaa: 4, volScale: 0.3 },
  F5D: { duration: 15.0, build: F5D, ss: 1, msaa: 4, volScale: 0.3 },
  G6A: { duration: 15.0, build: G6A, ss: 1, msaa: 4, volScale: 0.3 },
  G6B: { duration: 15.0, build: G6B, ss: 1, msaa: 4, volScale: 0.3 },
  G6C: { duration: 15.0, build: G6C, ss: 1, msaa: 4, volScale: 0.3 },
  G6D: { duration: 15.0, build: G6D, ss: 1, msaa: 4, volScale: 0.3 },
  H7A: { duration: 15.0, build: H7A, ss: 1, msaa: 4, volScale: 0.4 },
  H7B: { duration: 15.0, build: H7B, ss: 1, msaa: 4, volScale: 0.3 },
  H7C: { duration: 15.0, build: H7C, ss: 1, msaa: 4, volScale: 0.3 },
  H7D: { duration: 15.0, build: H7D, ss: 1, msaa: 4, volScale: 0.35 },
  I8A: { duration: 15.0, build: I8A, ss: 1, msaa: 4, volScale: 0.3 },
  I8B: { duration: 15.0, build: I8B, ss: 1, msaa: 4, volScale: 0.3 },
  I8C: { duration: 15.0, build: I8C, ss: 1, msaa: 4, volScale: 0.3 },
  I8D: { duration: 15.0, build: I8D, ss: 1, msaa: 4, volScale: 0.3 },
  J9A: { duration: 15.0, build: J9A, ss: 1, msaa: 4, volScale: 0.3 },
  J9B: { duration: 15.0, build: J9B, ss: 1, msaa: 4, volScale: 0.3 },
  J9C: { duration: 15.0, build: J9C, ss: 1, msaa: 4, volScale: 0.3 },
  J9D: { duration: 15.0, build: J9D, ss: 1, msaa: 4, volScale: 0.3 },
  K10A: { duration: 15.0, build: K10A, ss: 1, msaa: 4, volScale: 0.3 },
  K10B: { duration: 15.0, build: K10B, ss: 1, msaa: 4, volScale: 0.3 },
  K10C: { duration: 15.0, build: K10C, ss: 1, msaa: 4, volScale: 0.3 },
  K10D: { duration: 15.0, build: K10D, ss: 1, msaa: 4, volScale: 0.3 },
  L11A: { duration: 15.0, build: L11A, ss: 1, msaa: 4, volScale: 0.3 },
  L11B: { duration: 15.0, build: L11B, ss: 1, msaa: 4, volScale: 0.3 },
  L11C: { duration: 15.0, build: L11C, ss: 1, msaa: 4, volScale: 0.3 },
  L11D: { duration: 15.0, build: L11D, ss: 1, msaa: 4, volScale: 0.3 },
  M12A: { duration: 15.0, build: M12A, ss: 1, msaa: 4, volScale: 0.3 },
  M12B: { duration: 15.0, build: M12B, ss: 1, msaa: 4, volScale: 0.3 },
  M12C: { duration: 15.0, build: M12C, ss: 1, msaa: 4, volScale: 0.3 },
  M12D: { duration: 15.0, build: M12D, ss: 1, msaa: 4, volScale: 0.3 },
  N13A: { duration: 15.0, build: N13A, ss: 1, msaa: 4, volScale: 0.3 },
  N13B: { duration: 15.0, build: N13B, ss: 1, msaa: 4, volScale: 0.3 },
  N13C: { duration: 15.0, build: N13C, ss: 1, msaa: 4, volScale: 0.3 },
  N13D: { duration: 15.0, build: N13D, ss: 1, msaa: 4, volScale: 0.3 },
  O14A: { duration: 15.0, build: O14A, ss: 1, msaa: 4, volScale: 0.3 },
  O14B: { duration: 15.0, build: O14B, ss: 1, msaa: 4, volScale: 0.3 },
  O14C: { duration: 15.0, build: O14C, ss: 1, msaa: 4, volScale: 0.3 },
  O14D: { duration: 15.0, build: O14D, ss: 1, msaa: 4, volScale: 0.3 },
  P15A: { duration: 15.0, build: P15A, ss: 1, msaa: 4, volScale: 0.3 },
  P15B: { duration: 15.0, build: P15B, ss: 1, msaa: 4, volScale: 0.3 },
  P15C: { duration: 15.0, build: P15C, ss: 1, msaa: 4, volScale: 0.3 },
  P15D: { duration: 15.0, build: P15D, ss: 1, msaa: 4, volScale: 0.3 },
  TEST: { duration: 2, build: testShot },
  S1: { duration: 9.5, build: S1, ss: 2, msaa: 0, volScale: 0.25 },
  S2: { duration: 4.5, build: S2, ss: 1, msaa: 4, volScale: 0.5 },
  S3: { duration: 6.0, build: S3, ss: 1, msaa: 4, volScale: 0.4 },
  S4: { duration: 4.0, build: S4, ss: 1, msaa: 4, volScale: 0.4 },
  S5: { duration: 5.5, build: S5, ss: 1, msaa: 4, volScale: 0.35 },
  S6: { duration: 4.5, build: S6, ss: 1, msaa: 4, volScale: 0.35 },
  S7: { duration: 4.0, build: S7, ss: 1, msaa: 4, volScale: 0.35 },
  S8: { duration: 5.0, build: S8, ss: 1, msaa: 4, volScale: 0.4 },
  S9: { duration: 5.0, build: S9, ss: 1, msaa: 4, volScale: 0.4 },
  S10: { duration: 8.0, build: S10, ss: 1, msaa: 4, volScale: 0.4 },
  P1: { duration: 9.0, build: P1, ss: 2, msaa: 0, volScale: 0.35 },
  P2: { duration: 8.0, build: P2, ss: 2, msaa: 0, volScale: 0.3 },
  P3: { duration: 8.0, build: P3, ss: 2, msaa: 0, volScale: 0.4 },
  P4: { duration: 8.0, build: P4, ss: 1, msaa: 4, volScale: 0.3 },
  P5: { duration: 9.0, build: P5, ss: 1, msaa: 4, volScale: 0.3 },
  P6: { duration: 8.0, build: P6, ss: 1, msaa: 4, volScale: 0.3 },
  P7: { duration: 10.0, build: P7, ss: 1, msaa: 4, volScale: 0.3 },
  Q1: { duration: 11.0, build: Q1, ss: 1, msaa: 4, volScale: 0.4 },
  Q2: { duration: 9.0, build: Q2, ss: 1, msaa: 4, volScale: 0.35 },
  Q3: { duration: 13.0, build: Q3, ss: 1, msaa: 4, volScale: 0.3 },
  Q4: { duration: 11.0, build: Q4, ss: 1, msaa: 4, volScale: 0.3 },
  Q5: { duration: 15.0, build: Q5, ss: 1, msaa: 4, volScale: 0.3 },
  R1: { duration: 11.0, build: R1, ss: 1, msaa: 4, volScale: 0.35 },
  R2: { duration: 12.0, build: R2, ss: 1, msaa: 4, volScale: 0.3 },
  R3: { duration: 12.0, build: R3, ss: 1, msaa: 4, volScale: 0.5 },
  R4: { duration: 12.0, build: R4, ss: 1, msaa: 4, volScale: 0.3 },
  R5: { duration: 16.0, build: R5, ss: 1, msaa: 4, volScale: 0.4 },
  T1: { duration: 12.0, build: T1, ss: 1, msaa: 4, volScale: 0.4 },
  T2: { duration: 12.0, build: T2, ss: 1, msaa: 4, volScale: 0.5 },
  T3: { duration: 12.0, build: T3, ss: 1, msaa: 4, volScale: 0.4 },
  T4: { duration: 12.0, build: T4, ss: 1, msaa: 4, volScale: 0.3 },
  T5: { duration: 12.0, build: T5, ss: 1, msaa: 4, volScale: 0.3 },
  U1: { duration: 15.0, build: U1, ss: 1, msaa: 4, volScale: 0.4 },
  U2: { duration: 15.0, build: U2, ss: 1, msaa: 4, volScale: 0.4 },
  U3: { duration: 15.0, build: U3, ss: 1, msaa: 4, volScale: 0.35 },
  U4: { duration: 15.0, build: U4, ss: 1, msaa: 4, volScale: 0.3 },
  V1: { duration: 15.0, build: V1, ss: 1, msaa: 4, volScale: 0.3 },
  V2: { duration: 15.0, build: V2, ss: 1, msaa: 4, volScale: 0.3 },
  V3: { duration: 15.0, build: V3s, ss: 1, msaa: 4, volScale: 0.3 },
  V4: { duration: 15.0, build: V4, ss: 1, msaa: 4, volScale: 0.3 },
  W1: { duration: 15.0, build: W1, ss: 1, msaa: 4, volScale: 0.3 },
  W2: { duration: 15.0, build: W2, ss: 1, msaa: 4, volScale: 0.3 },
  W3: { duration: 15.0, build: W3, ss: 1, msaa: 4, volScale: 0.3 },
  W4: { duration: 15.0, build: W4, ss: 1, msaa: 4, volScale: 0.3 },
  X1: { duration: 15.0, build: X1, ss: 1, msaa: 4, volScale: 0.3 },
  X2: { duration: 15.0, build: X2, ss: 1, msaa: 4, volScale: 0.3 },
  X3: { duration: 15.0, build: X3, ss: 1, msaa: 4, volScale: 0.3 },
  X4: { duration: 15.0, build: X4, ss: 1, msaa: 4, volScale: 0.3 },
  Y1: { duration: 15.0, build: Y1, ss: 1, msaa: 4, volScale: 0.3 },
  Y2: { duration: 15.0, build: Y2, ss: 1, msaa: 4, volScale: 0.3 },
  Y3: { duration: 15.0, build: Y3, ss: 1, msaa: 4, volScale: 0.3 },
  Y4: { duration: 15.0, build: Y4, ss: 1, msaa: 4, volScale: 0.3 },
  Z1: { duration: 15.0, build: Z1, ss: 1, msaa: 4, volScale: 0.3 },
  Z2: { duration: 15.0, build: Z2, ss: 1, msaa: 4, volScale: 0.3 },
  Z3: { duration: 15.0, build: Z3, ss: 1, msaa: 4, volScale: 0.3 },
  Z4: { duration: 15.0, build: Z4, ss: 1, msaa: 4, volScale: 0.3 },
  AA1: { duration: 15.0, build: AA1, ss: 1, msaa: 4, volScale: 0.3 },
  AA2: { duration: 15.0, build: AA2, ss: 1, msaa: 4, volScale: 0.3 },
  AA3: { duration: 15.0, build: AA3, ss: 1, msaa: 4, volScale: 0.4 },
  AA4: { duration: 15.0, build: AA4, ss: 1, msaa: 4, volScale: 0.3 },
  AB1: { duration: 15.0, build: AB1, ss: 1, msaa: 4, volScale: 0.3 },
  AB2: { duration: 15.0, build: AB2, ss: 1, msaa: 4, volScale: 0.3 },
};

// ---- extended cut: new camera passes (see cx.js) ----
const CXV = {
  CX1A: ['W2', { zoom: 1.35, push: 0.15 }], CX1B: ['T3', { zoom: 1.3, yaw: 4 }], CX1C: ['W3', { zoom: 1.6, push: 0.25 }], CX1D: ['S10', { zoom: 1.25, push: 0.2 }],
  CX2A: ['P1', { zoom: 1.2, yaw: -6 }], CX2B: ['R4', { zoom: 1.3 }], CX2C: ['R1', { zoom: 1.35, yaw: 3 }], CX2D: ['P3', { zoom: 1.4, push: 0.15 }],
  CX3A: ['Q3', { zoom: 1.3 }], CX3B: ['Q1', { zoom: 1.15 }], CX3C: ['Q2', { zoom: 1.3, yaw: -5 }], CX3D: ['Q4', { zoom: 1.25, push: 0.15 }],
  CX4A: ['U2', { zoom: 1.35 }], CX4B: ['Z2', { zoom: 1.3, yaw: -4 }], CX4C: ['Z1', { zoom: 1.35, yaw: 4 }], CX4D: ['R5', { zoom: 1.3, a0: 0, a1: 10 }],
  CX5A: ['V2', { zoom: 1.3 }], CX5B: ['T2', { zoom: 1.35, yaw: 4 }], CX5C: ['AA2', { zoom: 1.3, yaw: -4 }], CX5D: ['V3', { zoom: 1.12, c0: 15, c1: 7 }],
  CX6A: ['Z3', { zoom: 1.3 }], CX6B: ['Y4', { zoom: 1.35, yaw: -4, a0: 0, a1: 10, c0: 10, c1: 0 }], CX6C: ['V1', { zoom: 1.3, yaw: 4 }], CX6D: ['AB1', { zoom: 1.3, push: 0.2 }],
};
for (const [k, [b, o]] of Object.entries(CXV)) {
  const base = SHOTS[b]; if (!base) throw new Error('cx base missing ' + b);
  SHOTS[k] = { ...base, duration: 15.0, build: variant(base, o) };
}

import { PSHOTS } from './pomp_reg.js';
Object.assign(SHOTS, PSHOTS);
