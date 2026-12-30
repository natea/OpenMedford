// Read and write binary glTF (GLB) for the avatar build scripts. No dependencies.
import {readFileSync, writeFileSync} from "node:fs";

const TYPES = {SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16};
const ARRAYS = {5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array};

/** {json, bin} of a GLB file. */
export function readGlb(path) {
  const b = readFileSync(path);
  if (b.readUInt32LE(0) !== 0x46546c67) throw new Error(path + " is not a GLB");
  const n = b.readUInt32LE(12);
  const json = JSON.parse(b.subarray(20, 20 + n).toString("utf8"));
  const at = 20 + n;
  const bin = at < b.length ? b.subarray(at + 8, at + 8 + b.readUInt32LE(at)) : Buffer.alloc(0);
  return {json, bin};
}

/** An accessor's values as numbers (normalized integers become floats), `width` per item. */
export function accessor({json, bin}, index) {
  const a = json.accessors[index], view = json.bufferViews[a.bufferView], width = TYPES[a.type], A = ARRAYS[a.componentType];
  const stride = view.byteStride || width * A.BYTES_PER_ELEMENT, start = (view.byteOffset || 0) + (a.byteOffset || 0);
  const out = new Float64Array(a.count * width), data = new DataView(bin.buffer, bin.byteOffset + start);
  const get = {5120: "getInt8", 5121: "getUint8", 5122: "getInt16", 5123: "getUint16", 5125: "getUint32", 5126: "getFloat32"}[a.componentType];
  const norm = a.normalized ? {5120: 127, 5121: 255, 5122: 32767, 5123: 65535}[a.componentType] : 0;
  for (let i = 0; i < a.count; i++) for (let k = 0; k < width; k++) {
    const v = data[get](i * stride + k * A.BYTES_PER_ELEMENT, true);
    out[i * width + k] = norm ? Math.max(v / norm, -1) : v;
  }
  return {values: out, width, count: a.count};
}

/** Write {json, chunks}: `chunks` are the Float32Arrays json.bufferViews point at, in order, one per view. */
export function writeGlb(path, json, chunks) {
  let at = 0;
  json.bufferViews = chunks.map(c => {
    const view = {buffer: 0, byteOffset: at, byteLength: c.byteLength};
    at += Math.ceil(c.byteLength / 4) * 4;
    return view;
  });
  json.buffers = [{byteLength: at}];
  const bin = Buffer.alloc(at);
  chunks.forEach((c, i) => Buffer.from(c.buffer, c.byteOffset, c.byteLength).copy(bin, json.bufferViews[i].byteOffset));
  let text = Buffer.from(JSON.stringify(json), "utf8");
  if (text.length % 4) text = Buffer.concat([text, Buffer.alloc(4 - (text.length % 4), 0x20)]);
  const head = Buffer.alloc(12);
  head.writeUInt32LE(0x46546c67, 0);
  head.writeUInt32LE(2, 4);
  head.writeUInt32LE(12 + 8 + text.length + 8 + bin.length, 8);
  const chunk = (type, body) => {
    const h = Buffer.alloc(8);
    h.writeUInt32LE(body.length, 0);
    h.writeUInt32LE(type, 4);
    return Buffer.concat([h, body]);
  };
  writeFileSync(path, Buffer.concat([head, chunk(0x4e4f534a, text), chunk(0x004e4942, bin)]));
}
