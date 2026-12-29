// Detailed cars, vans and trucks for the Medford Walk street life: the three CC0 vehicle meshes of the
// Central Square study, a cargo van from the same source, and a box truck and a flatbed built on that van's
// cab, with a street sweeper and a refuse truck on the same chassis (tour/traffic/README.md has their source, licence and measurements), finished the way
// tour/traffic.mjs and the Memorial Drive ride finish them. Illustration only: no vehicle, colour, plate
// or lettering is a record of a real vehicle, and the liveries are of no real company.
//
// loadCars(THREE) resolves to a fleet or rejects; life.mjs keeps its simple vehicles.js cars if it rejects.
//   fleet.moving(seed, truck, works)  one moving vehicle, or null when no detailed truck loaded; works is "sweeper" or "garbage"
//   fleet.parked({car, van, truck})  instanced sets [{key, truck, cap, meshes, set(i, matrix, paint), count(n)}]
//   fleet.choose(seed, truck)    {key, paint}: the parked set and paint a seed draws, or null
//   fleet.trucks                 whether any detailed truck loaded (else the simple box truck stays)
//   fleet.sweeper, fleet.garbage whether the street sweeper and the refuse truck loaded; they only ever move, never park
// The van and each truck load on their own: one that fails is left out and the rest still draw.
// Models face -Z in metres; everything returned here is in feet.
import {GLTFLoader} from "../../../viewer/node_modules/three/examples/jsm/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "../../../viewer/node_modules/three/examples/jsm/libs/meshopt_decoder.module.js";
import {mergeGeometries} from "../../../viewer/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js";
import {driver, probe, tread, tireUV, sill, fascia} from "../../../tour/traffic/details.mjs";
import {finish, roadLight, registration} from "../../../tour/traffic.mjs";

export const FT_PER_M = 3937 / 1200;
/**
 * Type order follows tour/traffic.mjs: 0 electric sedan, 1 utility, 2 fastback. The files are fetched,
 * not bundled (about 1.3 MB together), from the repository copy beside the Central Square study.
 */
export const SOURCES = ["evsedan24", "suv90", "fastback24"].map(n => "../../tour/traffic/" + n + ".glb");
const TIRE_M = [0.40449, 0.36975, 0.40449];
/**
 * The box truck: the cab of a 1970s full-size van with a cargo box, 25 ft long like the simple truck.
 * Its origin is the van's middle, `centreM` ahead of the truck's own; `seat` is the driver's place;
 * `side` is the box side that carries a livery, as [front z, rear z] and [low y, high y].
 */
export const TRUCK = {source: "../../tour/traffic/boxtruck75.glb", tireM: 0.36, centreM: 1.26, lengthM: 7.62,
  seat: [-0.54, 0.38, -1.0], axlesM: [-1.6225, 2.95], trackM: [0.86, 0.86], side: [[-0.42, 4.97], [0.96, 3.5]]};
/** The flatbed: the same cab, chassis and length with a stake-sided deck and a load. */
export const FLATBED = {...TRUCK, source: "../../tour/traffic/flatbed75.glb", side: null};
/** The street sweeper: the same cab, chassis and length with a water tank, hopper and brooms. */
export const SWEEPER = {...TRUCK, source: "../../tour/traffic/sweeper75.glb", side: null};
/** Public works paint of the sweeper: its cab, tank and hopper. */
export const SWEEPER_PAINT = 0xe2a51d;
/** The refuse truck: the same cab, chassis and length with a hopper, a lift arm on the kerb side, a packer body and a tailgate. */
export const GARBAGE = {...TRUCK, source: "../../tour/traffic/garbage75.glb", side: null};
/** The refuse truck's cab (white), its body (green) and its lift arm and sign band (yellow). No name or mark is drawn. */
export const GARBAGE_PAINT = 0xeeeae1, REFUSE_GREEN = 0x1c6a3a, ARM_YELLOW = 0xe9b61c;
/** The whole cargo van, drawn among the cars. `side` is its blind load bay. */
export const VAN = {source: "../../tour/traffic/fullvan75.glb", tireM: 0.36, lengthM: 5.1, seat: [-0.54, 0.38, -1.0],
  side: [[-0.3, 2.25], [0.78, 2.02]]};
/** Cab paint of the plain trucks: mostly fleet white. A plain cargo box stays off-white. */
export const TRUCK_PAINT = [0xeeeae1, 0xd8dbd7, 0xb23a2a, 0xf1eee0, 0x305877, 0xd9a62b, 0xeeeae1, 0x2f5d50];
/** Paint of the plain vans: tradesmen's whites and greys. */
export const VAN_PAINT = [0xeeeae1, 0xd8dbd7, 0x8a999d, 0xeeeae1, 0x2a3644, 0xb6a486];
const BOX_PANEL = 0xe6e5dc;
/**
 * Liveries, painted on a box truck's box (`on: "box"`, with the cab in `cab`) or a van's load bay
 * (`on: "van"`). They suggest kinds of carrier by colour and a generic word. None is a real company's
 * name, logo or trade dress.
 */
export const LIVERIES = {
  freight: {on: "box", base: 0xe6e5dc, cab: 0x1f3f66, ink: "#1f3f66", accent: "#c8322b", word: "FREIGHT LINES", style: "stripe"},
  moving: {on: "box", base: 0xe6e5dc, cab: 0x2f5d50, ink: "#2f5d50", accent: "#d9a62b", word: "MOVING & STORAGE", style: "stripe"},
  rental: {on: "box", base: 0xf1eee0, cab: 0xd9772b, ink: "#c9641f", accent: "#2a3644", word: "TRUCK RENTAL", style: "stripe"},
  parcel: {on: "box", base: 0x4a3524, cab: 0x4a3524, ink: "#e0b23c", accent: "#e0b23c", word: "PARCEL SERVICE", style: "line"},
  express: {on: "box", base: 0xf2f1ec, cab: 0xf2f1ec, ink: "#4b2a8a", accent: "#e8641b", word: "EXPRESS", style: "blocks"},
  vanDelivery: {on: "van", base: 0x2b3a4a, ink: "#e9edf0", accent: "#3fb6e8", word: "DELIVERY", style: "sweep"},
  vanParcel: {on: "van", base: 0x4a3524, ink: "#e0b23c", accent: "#e0b23c", word: "PARCEL SERVICE", style: "line"},
  vanExpress: {on: "van", base: 0xf2f1ec, ink: "#4b2a8a", accent: "#e8641b", word: "EXPRESS", style: "blocks"},
};
// Which livery a box truck or van draws, by seed; null is plain.
const BOX_ROTA = [null, "freight", null, "parcel", "moving", null, "express", "rental", "parcel"];
const VAN_ROTA = [null, "vanDelivery", "vanParcel", null, "vanDelivery", "vanExpress"];
/** Paint chosen to read as ordinary street traffic; repeated by seed. */
export const PAINT = [0x697f90, 0x113843, 0x354e41, 0x2a3644, 0xa52221, 0x656a72, 0xd8dbd7, 0x1b1d21,
  0x832e31, 0xeeeae1, 0x305877, 0x8a999d, 0xb6a486];
/** Paint reflection strength (tour/traffic.mjs uses 1.84). */
export const PAINT_REFLECTION = 0.65;
/** Tread sits this far above the road surface, as on the Memorial Drive ride. */
export const LIFT_FT = 0.127;

/** Which model and paint a seed draws (pure, for tests). */
export function pick(seed) {
  const n = Math.abs(Math.floor(seed));
  return {type: n % 3, paint: PAINT[Math.floor(n / 3) % PAINT.length], plate: 100 + (n * 37) % 900};
}

/**
 * The truck a seed draws (pure, for tests): one in four a flatbed, the rest box trucks, some in a livery.
 * `key` names its parked set. `paint` is the cab's.
 */
export function pickTruck(seed) {
  const n = Math.abs(Math.floor(seed)), plate = 100 + (n * 53) % 900;
  const plain = TRUCK_PAINT[Math.floor(n / 36) % TRUCK_PAINT.length];
  if (n % 4 === 3) return {body: "flatbed", livery: null, key: "flatbed", paint: plain, plate};
  const livery = BOX_ROTA[Math.floor(n / 4) % BOX_ROTA.length];
  return {body: "box", livery, key: livery ? "box:" + livery : "box", paint: livery ? LIVERIES[livery].cab : plain, plate};
}

/**
 * The van a car seed draws instead of a car, or null (pure, for tests): one car in eight, two in three of
 * them in a delivery livery. A liveried van's paint comes from its livery, so its `paint` is white.
 */
export function pickVan(seed) {
  const n = Math.abs(Math.floor(seed));
  if (n % 8 !== 5) return null;
  const livery = VAN_ROTA[Math.floor(n / 8) % VAN_ROTA.length];
  return {livery, key: livery ? "van:" + livery : "van", paint: livery ? 0xffffff : VAN_PAINT[Math.floor(n / 48) % VAN_PAINT.length],
    plate: 100 + (n * 41) % 900};
}

/** Draw a livery on a 2:1 canvas context: base colour to every edge, so the unlettered faces sample it. */
export function paintLivery(c, W, H, livery) {
  const hex = n => "#" + n.toString(16).padStart(6, "0");
  c.fillStyle = hex(livery.base);
  c.fillRect(0, 0, W, H);
  c.textAlign = "center";
  c.textBaseline = "middle";
  const fit = (text, font, size, width) => {
    c.font = font.replace("SIZE", size);
    const w = c.measureText(text).width;
    if (w > width) c.font = font.replace("SIZE", Math.floor(size * width / w));
  };
  const m = W * 0.06;
  if (livery.style === "stripe") {
    fit(livery.word, "italic 900 SIZEpx Helvetica, Arial, sans-serif", H * 0.24, W - 2.4 * m);
    c.fillStyle = livery.ink;
    c.fillText(livery.word, W / 2, H * 0.4);
    c.fillStyle = livery.ink;
    c.fillRect(m, H * 0.66, W - 2 * m, H * 0.1);
    c.fillStyle = livery.accent;
    c.fillRect(m, H * 0.79, W - 2 * m, H * 0.035);
  } else if (livery.style === "line") {
    fit(livery.word, "700 SIZEpx Georgia, serif", H * 0.13, W * 0.5);
    c.fillStyle = livery.ink;
    c.fillText(livery.word, W / 2, H * 0.42);
    c.fillRect(W * 0.2, H * 0.56, W * 0.6, H * 0.012);
    c.fillRect(W * 0.2, H * 0.28, W * 0.6, H * 0.012);
  } else if (livery.style === "blocks") {
    fit(livery.word, "900 SIZEpx Helvetica, Arial, sans-serif", H * 0.34, W - 3 * m);
    const half = Math.ceil(livery.word.length / 2), a = livery.word.slice(0, half), b = livery.word.slice(half);
    const wa = c.measureText(a).width, wb = c.measureText(b).width, x0 = (W - wa - wb) / 2;
    c.textAlign = "left";
    c.fillStyle = livery.ink;
    c.fillText(a, x0, H * 0.48);
    c.fillStyle = livery.accent;
    c.fillText(b, x0 + wa, H * 0.48);
  } else {
    fit(livery.word, "900 SIZEpx Helvetica, Arial, sans-serif", H * 0.2, W - 4 * m);
    c.fillStyle = livery.ink;
    c.fillText(livery.word, W / 2, H * 0.4);
    c.strokeStyle = livery.accent;
    c.lineWidth = H * 0.05;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(W * 0.22, H * 0.62);
    c.quadraticCurveTo(W * 0.5, H * 0.8, W * 0.78, H * 0.6);
    c.stroke();
  }
}

/**
 * Texture coordinates for a livery: the faces of `mesh` that look sideways are laid over the rectangle
 * `side` ([front z, rear z], [low y, high y], metres in the model's frame), reading forwards on both
 * sides of the vehicle. Every other face samples the corner, which is the base colour.
 */
function sideUV(THREE, mesh, side) {
  const g = mesh.geometry, pos = g.attributes.position, normal = g.attributes.normal;
  const uv = new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2), p = new THREE.Vector3();
  const [[z0, z1], [y0, y1]] = side;
  mesh.updateWorldMatrix(true, false);
  for (let i = 0; i < pos.count; i++) {
    const nx = normal ? normal.getX(i) / Math.hypot(normal.getX(i), normal.getY(i), normal.getZ(i)) : 0;
    if (Math.abs(nx) < 0.7) continue;
    p.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
    const along = (p.z - z0) / (z1 - z0);
    uv.setXY(i, nx < 0 ? along : 1 - along, (p.y - y0) / (y1 - y0));
  }
  g.setAttribute("uv", uv);
}

/** A geometry with plain float attributes, so meshes of different quantization can be merged. */
function plain(THREE, geometry, matrix) {
  const g = new THREE.BufferGeometry();
  for (const name of ["position", "normal", "uv"]) {
    const a = geometry.getAttribute(name);
    if (!a) continue;
    const out = new Float32Array(a.count * a.itemSize);
    for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) out[i * a.itemSize + k] = a.getComponent(i, k);
    g.setAttribute(name, new THREE.BufferAttribute(out, a.itemSize));
  }
  if (!g.getAttribute("uv")) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(g.getAttribute("position").count * 2), 2));
  if (!g.getAttribute("normal")) g.computeVertexNormals();
  if (geometry.index) g.setIndex(Array.from(geometry.index.array));
  g.applyMatrix4(matrix);
  return g;
}

/** The dark patch under a truck: its long body and its three pairs of tyres. A 3.6 by 9 m plane. */
function truckShade(THREE) {
  const size = 128, data = new Uint8Array(size * size * 4).fill(255);
  for (let i = 0; i < size * size; i++) {
    const x = 1.8 * ((i % size + 0.5) / 64 - 1), z = -4.5 * ((Math.floor(i / size) + 0.5) / 64 - 1); // row 0 is the tail
    let a = 0.8 * Math.exp(-((x / 1.22) ** 6 + (z / 3.72) ** 6)) + 0.19 * Math.exp(-((x / 1.4) ** 2 + (z / 3.4) ** 2));
    TRUCK.axlesM.forEach((axle, k) => {
      a += 0.51 * Math.exp(-(((Math.abs(x) - TRUCK.trackM[k]) / (k ? 0.3 : 0.19)) ** 2 + ((z - axle + TRUCK.centreM) / 0.3) ** 2));
    });
    data[4 * i + 3] = 255 * Math.min(1, Math.max(0, a));
  }
  const map = new THREE.DataTexture(data, size, size);
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = map.needsUpdate = true;
  return new THREE.MeshBasicMaterial({map, color: 0x080a10, transparent: true, depthWrite: false});
}

export async function loadCars(THREE) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const env = probe(THREE), tires = tread(THREE);
  const load = url => loader.loadAsync(new URL(url, document.baseURI).href);
  // Medford's daylight is brighter than the Central Square study's: at the study's reflection strength
  // a dark roof mirrors the probe's sky and reads as an open top.
  const dim = model => model.traverse(o => { if (o.material?.name === "paint") o.material.envMapIntensity = PAINT_REFLECTION; });
  // The contact shade lies on the road, just above it: the body stands LIFT_FT above the road, and a shade
  // at the body's foot would sit across the bottom of the tyres and read as a car floating over its shadow.
  const carContact = new THREE.PlaneGeometry(3.4, 6.2).rotateX(-Math.PI / 2).translate(0, (0.02 - LIFT_FT) / FT_PER_M, 0);
  const truckContact = new THREE.PlaneGeometry(3.6, 9).rotateX(-Math.PI / 2).translate(0, (0.02 - LIFT_FT) / FT_PER_M, 0);
  const NAMES = [["electric sedan", "electric sedans"], ["utility", "utilities"], ["fastback", "fastbacks"]];
  const solid = (name, color, roughness) => {
    const m = new THREE.MeshStandardMaterial({color, roughness});
    m.name = name;
    return m;
  };
  const panel = new THREE.MeshPhysicalMaterial({color: BOX_PANEL, roughness: 0.46, metalness: 0.04, clearcoat: 0.25,
    clearcoatRoughness: 0.4, envMap: env, envMapIntensity: 0.3});
  panel.name = "box";
  const wood = solid("wood", 0x8a6a45, 0.85), cargo = solid("cargo", 0xb9a27e, 0.7), bristle = solid("bristle", 0x23261f, 1);
  const refuse = new THREE.MeshPhysicalMaterial({color: REFUSE_GREEN, roughness: 0.42, metalness: 0.05, clearcoat: 0.3,
    clearcoatRoughness: 0.4, envMap: env, envMapIntensity: 0.3});
  refuse.name = "refuse";
  const arm = solid("arm", ARM_YELLOW, 0.55);
  let haulShade = null;
  // The van and the trucks built on it: finished as the utility is, then every tyre (finish() reaches only
  // the steered pair's), the box, deck and load, and the faces a livery is laid on.
  const hauler = (spec, names, liveried, truck) => load(spec.source).then(({scene}) => {
    finish(THREE, scene, true, env, tires);
    scene.updateMatrixWorld(true);
    scene.traverse(o => {
      if (!o.isMesh) return;
      const name = o.material.name;
      if (name === "box") o.material = panel;
      else if (name === "wood") o.material = wood;
      else if (name === "cargo") o.material = cargo;
      else if (name === "bristle") o.material = bristle;
      else if (name === "refuse") o.material = refuse;
      else if (name === "arm") o.material = arm;
      if (spec.side && name === liveried) sideUV(THREE, o, spec.side);
      let pivot = o.parent;
      while (pivot && !pivot.name.includes("wheel")) pivot = pivot.parent;
      if (pivot && name === "rubber") {
        tireUV(THREE, o, spec.tireM);
        o.material = tires;
      }
    });
    dim(scene);
    // The simple truck and the street life place a truck by its middle.
    const centre = spec.centreM || 0;
    scene.position.z = -centre;
    const model = new THREE.Group();
    model.add(scene);
    if (truck) haulShade ||= truckShade(THREE);
    return {model, shadow: truck ? haulShade : roadLight(THREE, true), radiusFt: spec.tireM * FT_PER_M, names, truck, liveried,
      contact: truck ? truckContact : carContact, seat: [spec.seat[0], spec.seat[1], spec.seat[2] - centre]};
  }).catch(e => {
    console.warn("Medford Walk: the detailed " + names[0] + " did not load; it is left out.", e);
    return null;
  });
  const extras = Promise.all([hauler(VAN, ["cargo van", "cargo vans"], "paint", false),
    hauler(TRUCK, ["box truck", "box trucks"], "box", true), hauler(FLATBED, ["flatbed truck", "flatbed trucks"], null, true),
    hauler(SWEEPER, ["street sweeper", "street sweepers"], null, true),
    hauler(GARBAGE, ["refuse truck", "refuse trucks"], null, true)]);
  const cars = await Promise.all(SOURCES.map(async (url, type) => {
    const {scene: model} = await load(url);
    if (type !== 1) {
      sill(THREE, model);
      fascia(THREE, model, type === 2, env);
    }
    finish(THREE, model, type === 1, env, tires);
    dim(model);
    return {model, shadow: roadLight(THREE, type === 1), radiusFt: TIRE_M[type] * FT_PER_M, names: NAMES[type], contact: carContact, crew: type};
  }));
  const [van, box, flatbed, sweeper, garbage] = await extras;
  const types = {car0: cars[0], car1: cars[1], car2: cars[2], van, box, flatbed, sweeper, garbage};

  /** What a seed draws: {type, livery, paint, plate, key} with `key` its parked set, or null (no detailed truck). */
  function select(seed, truck) {
    if (truck) {
      let t = pickTruck(seed);
      // A body that did not load gives way to the other, plain.
      if (!types[t.body]) t = {...t, body: t.body === "box" ? "flatbed" : "box", livery: null, paint: TRUCK_PAINT[Math.abs(Math.floor(seed)) % TRUCK_PAINT.length]};
      if (!types[t.body]) return null;
      return {type: t.body, livery: t.livery, paint: t.paint, plate: t.plate, key: t.livery ? t.body + ":" + t.livery : t.body};
    }
    const v = van && pickVan(seed);
    if (v) return {type: "van", livery: v.livery, paint: v.paint, plate: v.plate, key: v.key};
    const c = pick(seed);
    return {type: "car" + c.type, livery: null, paint: c.paint, plate: c.plate, key: "car" + c.type};
  }

  const paints = new Map(), plates = new Map(), coats = new Map();
  const base = (type, name) => {
    let found = null;
    types[type].model.traverse(o => { if (o.material?.name === name) found = o.material; });
    return found;
  };
  const paintFor = (type, color) => {
    const key = type + ":" + color;
    if (!paints.has(key)) {
      const m = base(type, "paint").clone();
      m.color.set(color);
      paints.set(key, m);
    }
    return paints.get(key);
  };
  // A livery's material: the box panel or the van's paint, white, with the livery as its colour map.
  const coatFor = (type, livery) => {
    const key = type + ":" + livery;
    if (!coats.has(key)) {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 512;
      paintLivery(canvas.getContext("2d"), 1024, 512, LIVERIES[livery]);
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 8;
      const m = base(type, types[type].liveried).clone();
      m.color.set(0xffffff);
      m.map = map;
      coats.set(key, m);
    }
    return coats.get(key);
  };
  const plateFor = number => {
    if (!plates.has(number)) plates.set(number, registration(THREE, number));
    return plates.get(number);
  };

  /** One moving vehicle: {object, pose(x, y, heading, elevation, travelledFt)}. Shared buffers carry userData.keep. */
  function moving(seed, truck = false, works = null) {
    const works59 = 100 + (Math.abs(Math.floor(seed)) * 59) % 900;
    const sel = works === "sweeper" && sweeper ? {type: "sweeper", livery: null, paint: SWEEPER_PAINT, plate: works59}
      : works === "garbage" && garbage ? {type: "garbage", livery: null, paint: GARBAGE_PAINT, plate: works59} : select(seed, truck);
    if (!sel) return null;
    const {type, livery, paint, plate} = sel, t = types[type];
    const object = t.model.clone(), wheels = [];
    object.traverse(o => {
      if (/wheel(front|rear)(left|right)$/.test(o.name)) wheels.push(o);
      if (!o.isMesh) return;
      o.userData.keep = true;
      o.castShadow = false;
      const name = o.material?.name;
      if (livery && name === t.liveried) o.material = coatFor(type, livery);
      else if (name === "paint") o.material = paintFor(type, paint);
      else if (name === "whitewall") o.material = plateFor(plate);
    });
    const crew = driver(THREE, t.seat ? 1 : t.crew, seed % 4);
    if (t.seat) crew.position.set(...t.seat);
    object.add(crew);
    const shade = new THREE.Mesh(t.contact, t.shadow);
    shade.userData.keep = true;
    shade.renderOrder = 2;
    object.add(shade);
    object.scale.setScalar(FT_PER_M);
    const body = new THREE.Group();
    body.add(object);
    body.name = t.names[0];
    return {
      object: body,
      tilt: new THREE.Quaternion(),
      // `turn`, when given, is the whole orientation (heading and lean on a slope); else heading alone.
      pose(x, y, heading, elevation, travelled, turn = null) {
        body.position.set(x, elevation + LIFT_FT, -y);
        if (turn) body.quaternion.copy(turn);
        else body.rotation.set(0, -heading, 0);
        for (const w of wheels) w.rotation.x = -travelled / t.radiusFt;
      },
    };
  }

  // A model's parked geometry: one merged geometry per material, made once and shared by its liveries.
  const merged = new Map();
  function partsOf(type) {
    if (merged.has(type)) return merged.get(type);
    const t = types[type], groups = new Map();
    t.model.updateMatrixWorld(true);
    const scale = new THREE.Matrix4().makeScale(FT_PER_M, FT_PER_M, FT_PER_M);
    t.model.traverse(o => {
      if (!o.isMesh) return;
      const m = o.material;
      if (!groups.has(m)) groups.set(m, []);
      const at = new THREE.Matrix4().multiplyMatrices(scale, o.matrixWorld);
      // The fascia trim (details.mjs) is itself instanced: each piece at its own place, not one at the origin.
      if (o.isInstancedMesh) {
        const piece = new THREE.Matrix4();
        for (let i = 0; i < o.count; i++) {
          o.getMatrixAt(i, piece);
          groups.get(m).push(plain(THREE, o.geometry, piece.premultiply(at)));
        }
      } else groups.get(m).push(plain(THREE, o.geometry, at));
    });
    groups.set(t.shadow, [t.contact.clone().applyMatrix4(scale)]);
    const parts = [];
    for (const [material, list] of groups) {
      const geometry = list.length > 1 ? mergeGeometries(list, false) : list[0];
      if (geometry) parts.push({material, geometry});
    }
    merged.set(type, parts);
    return parts;
  }

  /** One parked set: instanced meshes, so a street of parked cars costs a few draw calls. */
  function parkedSet(type, livery, cap, plateNumber) {
    const t = types[type], meshes = [];
    for (const {material, geometry} of partsOf(type)) {
      let mat = material;
      const name = material.name;
      if (livery && name === t.liveried) mat = coatFor(type, livery);
      else if (name === "paint") {
        mat = material.clone();
        mat.color.set(0xffffff);
      } else if (name === "whitewall") mat = plateFor(plateNumber);
      const mesh = new THREE.InstancedMesh(geometry, mat, cap);
      mesh.name = "parked " + t.names[1];
      // Only the painted body casts a sun shadow: the rest would multiply the shadow pass for little gain.
      mesh.castShadow = name === "paint" || name === "box";
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.raycast = () => {};
      if (material === t.shadow) mesh.renderOrder = 2;
      mesh.userData.paint = name === "paint";
      meshes.push(mesh);
    }
    const color = new THREE.Color();
    return {
      key: livery ? type + ":" + livery : type, truck: !!t.truck, cap, meshes,
      set(i, matrix, paint) {
        for (const mesh of meshes) {
          mesh.setMatrixAt(i, matrix);
          if (mesh.userData.paint) mesh.setColorAt(i, color.set(paint));
        }
      },
      count(n) {
        for (const mesh of meshes) {
          mesh.count = n;
          mesh.instanceMatrix.needsUpdate = true;
          if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        }
      },
    };
  }

  /** Every parked set, with room for `caps.car` of each car model, `caps.van` of each van and `caps.truck` of each truck. */
  function parked(caps) {
    const sets = cars.map((_, k) => parkedSet("car" + k, null, caps.car, 200 + k));
    const liveries = on => Object.keys(LIVERIES).filter(k => LIVERIES[k].on === on);
    if (van) for (const [k, l] of [null, ...liveries("van")].entries()) sets.push(parkedSet("van", l, caps.van, 210 + k));
    if (box) for (const [k, l] of [null, ...liveries("box")].entries()) sets.push(parkedSet("box", l, caps.truck, 220 + k));
    if (flatbed) sets.push(parkedSet("flatbed", null, caps.truck, 230));
    return sets;
  }

  return {moving, parked, liftFt: LIFT_FT, trucks: !!(box || flatbed), sweeper: !!sweeper, garbage: !!garbage,
    choose(seed, truck) {
      const sel = select(seed, truck);
      return sel && {key: sel.key, paint: sel.paint};
    }};
}
