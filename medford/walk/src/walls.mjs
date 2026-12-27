// Wall, roof and trim materials for Illustrated Medford fronts, built from the shared Cambridge finishes:
// viewer/finishes.js (boards, brick, tan brick, shingle, glass), viewer/residential-finish.mjs (cedar
// shakes, flat roof cover) and viewer/architecture.js (one light on walls, trim and glass; rooms behind
// painted windows). All of it is illustration.
//
// A far wall carries its windows painted into the cladding (a window mask, as viewer/window-mask.mjs
// does for distant Cambridge houses). Near the walker the same walls are drawn plain and relief.mjs
// adds real window bays, doors and shopfronts in exactly the same places. One shared uniform, `near`
// (x, y, radius in feet), says where the relief is; a wall whose structure centre lies inside it drops
// its painted windows. Each vertex carries its structure centre in the `site` attribute.
import {materials as finishes} from "../../../viewer/finishes.js";
import {shadeArchitecture} from "../../../viewer/architecture.js";
import {detailBay} from "../../../viewer/details.js";
import {cedarShingles, flatCover} from "../../../viewer/residential-finish.mjs";
import {reflectSky} from "../../../viewer/window-sky.js";

// The same mask as viewer/window-mask.mjs windowMask (not exported there): R casing, G glass, B lintel
// and sill, drawn from one viewer/details.js bay 8.1 ft wide and 10.5 ft high.
function windowMask(THREE, wood, shape) {
  const size = 128, width = 8.1, height = 10.5;
  const data = new Uint8Array(size * size * 4);
  const px = t => Math.max(0, Math.min(size, Math.round(size * t)));
  function rect(channel, x, y, w, h) {
    const l = px(0.5 + (x - w / 2) / width), r = px(0.5 + (x + w / 2) / width);
    const lo = px((y - h / 2) / height), hi = px((y + h / 2) / height);
    for (let v = lo; v < hi; v++)
      for (let u = l; u < r; u++) {
        const i = (v * size + u) * 4;
        data[i] = data[i + 1] = data[i + 2] = 0;
        data[i + channel] = 255;
      }
  }
  const panes = [];
  const style = {modern: "modern", single: "greek", paired: "colonial", shop: "modern"}[shape];
  if (shape === "shop") {
    // A ground-floor shopfront seen from afar: a tall glass band over a low base, under a fascia.
    // A storefront from afar: piers at each side, a bulkhead, display glass, a transom over a bar, the
    // blank sign band (fascia) and a cap. R and B take the shop colour; G is glass.
    rect(2, 0, 0.6, width, 1.2);
    rect(1, 0, 4.55, width - 1.4, 6.7);
    rect(0, 0, 8.0, width - 1.2, 0.25);
    rect(1, 0, 8.55, width - 1.4, 0.85);
    rect(2, 0, 9.6, width, 1.2);
    rect(0, 0, 10.35, width, 0.3);
    for (const sx of [-1, 1]) rect(0, sx * (width / 2 - 0.35), 5.25, 0.7, 10.5);
  } else {
    detailBay({width, height, kind: wood ? "wood" : "brick", style, quality: 0, trim: "#ffffff", accent: "#ffffff"},
      (x, y, z, w, h, d, color) => rect(color === "#ffffff" ? 0 : 2, x, y, w, h),
      (x, y, z, w, h) => panes.push([x, y, w, h]));
    for (const p of panes) rect(1, ...p);
    if (shape === "paired") for (const [, y, , h] of panes) rect(0, 0, y, 0.4, h);
  }
  const map = new THREE.DataTexture(data, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

export function createWallMaterials(THREE, renderer) {
  const base = finishes();
  const sharp = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  for (const {mat} of Object.values(base)) if (mat.map) mat.map.anisotropy = sharp;
  const white = new THREE.DataTexture(new Uint8Array([236, 236, 236, 255]), 1, 1);
  white.needsUpdate = true;
  const block = (() => {
    // Painted concrete block: a 16 x 8 in course on a light ground. Not a sampled photograph.
    const n = 256, d = new Uint8Array(n * n * 4);
    let s = 41;
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        const row = Math.floor(y / 32), joint = y % 32 < 2 || (x + (row % 2) * 64) % 128 < 2;
        const v = joint ? 168 : 222 + ((s >>> 24) % 14) - 7;
        d.set([v, v, v, 255], (y * n + x) * 4);
      }
    const t = new THREE.DataTexture(d, n, n);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = sharp;
    t.needsUpdate = true;
    return t;
  })();
  const maps = {boards: base.boards.mat.map, shingle: null, brick: base.brick.mat.map, tan: base.tan.mat.map,
    stucco: white, block};
  const near = {value: new THREE.Vector3(0, 0, -1)};
  const shared = m => ((m.userData.shared = true), m);
  const cache = new Map();
  const once = (key, make) => (cache.has(key) ? cache.get(key) : (cache.set(key, make()), cache.get(key)));
  const mapOf = finish => (finish === "shingle" ? cedarShingles().map : maps[finish]);

  /** Cladding with no windows: gables, short walls and every wall inside the relief range. */
  const plain = finish => once("plain:" + finish, () => finish === "shingle" ? cedarShingles() :
    shared(shadeArchitecture(new THREE.MeshLambertMaterial({map: mapOf(finish), vertexColors: true, side: THREE.DoubleSide}))));

  /** Cladding with painted windows, dropped where the relief takes over. */
  const masked = (finish, shape) => once("mask:" + finish + ":" + shape, () => {
    const mask = windowMask(THREE, finish === "boards" || finish === "shingle", shape);
    const mat = shared(new THREE.MeshLambertMaterial({map: mapOf(finish), vertexColors: true, side: THREE.DoubleSide}));
    shadeArchitecture(mat, "facade");
    const compile = mat.onBeforeCompile;
    // Shop glass reads as a lit interior from afar; house and office glass stays dark.
    const glassTint = shape === "shop" ? "vec3(.42,.34,.24)" : "vec3(.055,.08,.105)";
    mat.customProgramCacheKey = () => "medford-front-windows-" + (shape === "shop" ? "shop" : "bay");
    mat.defaultAttributeValues.framePaint = [1, 1, 1];
    mat.defaultAttributeValues.site = [0, 0];
    mat.onBeforeCompile = shader => {
      compile(shader);
      shader.uniforms.ocWindowMask = {value: mask};
      shader.uniforms.mfNear = near;
      shader.vertexShader = "attribute vec3 framePaint;\nattribute vec2 site;\nvarying vec3 vFramePaint;\nvarying float vFar;\nuniform vec3 mfNear;\n" +
        shader.vertexShader.replace("#include <color_vertex>",
          "#include <color_vertex>\nvFramePaint = framePaint;\nvFar = mfNear.z > 0. && distance(site, mfNear.xy) < mfNear.z ? 0. : 1.;");
      shader.fragmentShader = "uniform sampler2D ocWindowMask;\nvarying vec3 vFramePaint;\nvarying float vFar;\n" +
        shader.fragmentShader.replace("#include <color_fragment>", `
          #include <color_fragment>
          vec3 windowParts = texture2D(ocWindowMask, vMapUv).rgb * vFar;
          diffuseColor.rgb = diffuseColor.rgb * max(0., 1.-dot(windowParts,vec3(1.)))
            + vFramePaint * (windowParts.r + windowParts.b*.65)
            + ${glassTint}*windowParts.g;
          diffuseColor.a = 1.-.5*windowParts.g;
        `);
    };
    return mat;
  });

  const trim = once("trim", () => shared(shadeArchitecture(new THREE.MeshLambertMaterial({vertexColors: true, side: THREE.DoubleSide}))));
  const roof = once("roof", () => shared(shadeArchitecture(base.shingle.mat.clone())));
  const flat = once("flat", () => flatCover({}, true));
  // Relief: solid boxes and glass panes that open onto rooms (viewer/rooms.js through window-sky.js).
  const solid = once("solid", () => shared(shadeArchitecture(new THREE.MeshLambertMaterial({side: THREE.FrontSide}))));
  let glass = null;
  function glassFor(sky) {
    if (glass) return glass;
    glass = shared(base.glass.mat.clone());
    glass.vertexColors = false;
    glass.side = THREE.FrontSide;
    if (sky) reflectSky(glass, sky);
    return glass;
  }
  return {plain, masked, trim, roof, flat, solid, glassFor, near, base};
}
