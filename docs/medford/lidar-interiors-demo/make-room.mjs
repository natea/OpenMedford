// Writes room.glb: a self-made stand-in for a scanned shop room (no real scan, no third-party asset).
// A 6 m by 4.5 m room, 3 m high, with a 1 m door gap in the front wall, a counter and two shelves.
// Units are metres, +Y up, the door at the origin facing -Z, as a cleaned scan would be delivered.
// Run: node docs/medford/lidar-interiors-demo/make-room.mjs
import {writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";

const pos = [], col = [], idx = [];
function box(x0, y0, z0, x1, y1, z1, [r, g, b]) {
  const c = [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
  const faces = [[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]];
  for (const [fi, f] of faces.entries()) {
    const base = pos.length / 3, shade = 0.78 + 0.04 * fi;
    for (const k of f) pos.push(...c[k]), col.push(r * shade, g * shade, b * shade);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
}
const W = 6, D = 4.5, H = 3, T = 0.12, door = 1.0;
box(-W/2, -0.05, 0, W/2, 0, D, [0.55, 0.42, 0.30]);                 // floor
box(-W/2, H, 0, W/2, H + 0.05, D, [0.92, 0.92, 0.90]);              // ceiling
box(-W/2, 0, D - T, W/2, H, D, [0.86, 0.82, 0.74]);                 // back wall
box(-W/2, 0, 0, -W/2 + T, H, D, [0.80, 0.84, 0.78]);                // left wall
box(W/2 - T, 0, 0, W/2, H, D, [0.80, 0.84, 0.78]);                  // right wall
box(-W/2, 0, 0, -door/2, H, T, [0.86, 0.82, 0.74]);                 // front wall, left of door
box(door/2, 0, 0, W/2, H, T, [0.86, 0.82, 0.74]);                   // front wall, right of door
box(-door/2, 2.1, 0, door/2, H, T, [0.86, 0.82, 0.74]);             // over the door
box(-2.4, 0, 2.6, 0.4, 1.0, 3.2, [0.35, 0.25, 0.18]);               // counter
for (const x of [-2.6, 1.2]) box(x, 0, D - 0.5, x + 1.4, 2.0, D - T, [0.42, 0.33, 0.24]); // shelves

const f32 = (a) => Buffer.from(new Float32Array(a).buffer), u16 = (a) => Buffer.from(new Uint16Array(a).buffer);
const pad = (b) => Buffer.concat([b, Buffer.alloc((4 - b.length % 4) % 4)]);
const P = pad(f32(pos)), C = pad(f32(col)), I = pad(u16(idx));
const min = [0, 1, 2].map((k) => Math.min(...pos.filter((_, i) => i % 3 === k)));
const max = [0, 1, 2].map((k) => Math.max(...pos.filter((_, i) => i % 3 === k)));
const json = {
  asset: {version: "2.0", generator: "open-cambridge lidar-interiors demo"},
  extras: {illustration: true, note: "Self-made stand-in room. Not a scan, not a record."},
  scene: 0, scenes: [{nodes: [0]}], nodes: [{mesh: 0, name: "room"}],
  meshes: [{primitives: [{attributes: {POSITION: 0, COLOR_0: 1}, indices: 2, material: 0}]}],
  materials: [{pbrMetallicRoughness: {baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.9}}],
  buffers: [{byteLength: P.length + C.length + I.length}],
  bufferViews: [
    {buffer: 0, byteOffset: 0, byteLength: P.length, target: 34962},
    {buffer: 0, byteOffset: P.length, byteLength: C.length, target: 34962},
    {buffer: 0, byteOffset: P.length + C.length, byteLength: I.length, target: 34963},
  ],
  accessors: [
    {bufferView: 0, componentType: 5126, count: pos.length / 3, type: "VEC3", min, max},
    {bufferView: 1, componentType: 5126, count: col.length / 3, type: "VEC3"},
    {bufferView: 2, componentType: 5123, count: idx.length, type: "SCALAR"},
  ],
};
let js = Buffer.from(JSON.stringify(json));
js = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 0x20)]);
const bin = Buffer.concat([P, C, I]);
const header = Buffer.alloc(12), jh = Buffer.alloc(8), bh = Buffer.alloc(8);
header.writeUInt32LE(0x46546c67, 0); header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + js.length + 8 + bin.length, 8);
jh.writeUInt32LE(js.length, 0); jh.writeUInt32LE(0x4e4f534a, 4);
bh.writeUInt32LE(bin.length, 0); bh.writeUInt32LE(0x004e4942, 4);
const out = fileURLToPath(new URL("room.glb", import.meta.url));
const glb = Buffer.concat([header, jh, js, bh, bin]);
writeFileSync(out, glb);
console.log(`room.glb ${glb.length} bytes, ${pos.length / 3} vertices, ${idx.length / 3} triangles`);
