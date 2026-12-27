// Light, sky, shadows, fog and post.
//
// Illustrated mode uses the shared Cambridge daylight: viewer/lighting.js createLighting drives one
// sun, one hemisphere fill, the sky dome from viewer/finishes.js and exponential fog from one look, so
// sky, walls and ground agree. The sun casts soft shadows over a 330 ft square aimed at the walker and
// refreshed when the walker or the scene moves on. Phone size keeps the sky and skips shadows when
// the look asks for it. Geometry mode is flat, shadowless light with the style's plain background.
//
// Interface: createLight(ctx) -> {mode(), frame(), render(), stats()}
import {createLighting, lightName} from "../../../viewer/lighting.js";
import {sky} from "../../../viewer/finishes.js";

export function createLight(ctx) {
  const {THREE, scene, renderer, camera} = ctx;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const sun = new THREE.DirectionalLight();
  const fill = new THREE.HemisphereLight();
  scene.add(sun, sun.target, fill);
  const background = new THREE.Color("#cfe6ee");
  const fog = new THREE.FogExp2("#e7e8dc", 0.0037);
  const dome = sky(scene);
  dome.scale.setScalar(1.32);
  dome.userData.illustration = "sky and clouds";
  const lighting = createLighting(sun, fill, dome, fog, background);
  sun.shadow.mapSize.setScalar(ctx.phone() ? 1024 : 2048);
  Object.assign(sun.shadow.camera, {left: -165, right: 165, bottom: -155, top: 155, near: 1, far: 650});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.08;
  sun.shadow.bias = -0.00046;
  const look = lightName(new URLSearchParams(location.search).get("light"));
  let shadowAt = [Infinity, Infinity], shadows = false, stale = true;
  ctx.on("tile", () => (stale = true));
  ctx.on("block", () => (stale = true));
  // --- green.mjs (trees): refresh the shadow map when the trees are swapped ---
  ctx.on("green", () => (stale = true));
  // --- end green.mjs ---

  function mode() {
    const st = ctx.style();
    if (st.name === "illustrated") {
      shadows = lighting.set(look, false, ctx.phone());
      lighting.setFog(false, false);
      scene.background = background;
      scene.fog = fog;
    } else {
      lighting.set("day", true, ctx.phone());
      shadows = false;
      sun.castShadow = false;
      sun.color.set(0xffffff);
      fill.color.set(0xffffff);
      fill.groundColor.set(0x8a8170);
      sun.intensity = st.light.sun;
      fill.intensity = st.light.hemi;
      sun.position.set(-0.45, 1, 0.35).multiplyScalar(500);
      sun.target.position.set(0, 0, 0);
      scene.background = new THREE.Color(st.background);
      scene.fog = new THREE.Fog(st.background, ctx.phone() ? st.fog[0] * 0.75 : st.fog[0], ctx.phone() ? 1400 : st.fog[1]);
    }
    dome.visible = st.name === "illustrated";
    stale = true;
  }

  function frame() {
    dome.position.copy(camera.position);
    if (!shadows) return;
    const x = camera.position.x, y = -camera.position.z;
    if (!stale && Math.hypot(x - shadowAt[0], y - shadowAt[1]) < 25) return;
    lighting.aim(x, y);
    const z = ctx.data.terrain.surface(x, y);
    sun.position.y += z;
    sun.target.position.y += z;
    sun.target.updateMatrixWorld();
    renderer.shadowMap.needsUpdate = true;
    shadowAt = [x, y];
    stale = false;
  }

  return {
    mode,
    frame,
    render: () => renderer.render(scene, camera),
    stats: () => ({look, shadows}),
    // --- green.mjs (trees): the look's foliage tint and sun side for the leaf cards ---
    tintTrees: group => lighting.tintTrees(group),
    // --- end green.mjs ---
  };
}
