// Animation step of medford/walk/avatars/build.py: the street-life clips of Quaternius' Universal
// Animation Library (CC0), cut out of the library file with its skeleton and nothing else.
//
//   node medford/walk/avatars/moves.mjs <UAL1_Standard.glb> <out.glb> <clip name>...
//
// Kept: the library's own bone hierarchy at rest, each named clip's bone rotations, and the hips'
// movement. Dropped: the mannequin mesh, scale tracks, and the positions of every other bone (they do not
// change). The clips stay on the library's skeleton; viewer/retarget.mjs fits them to an avatar when it loads.
import {accessor, readGlb, writeGlb} from "./glb.mjs";

const HIPS = "pelvis";

export function cut(source, clips) {
  const {json} = source;
  const keep = json.nodes.map(n => !("mesh" in n));
  const index = [];
  let n = 0;
  for (let i = 0; i < keep.length; i++) index[i] = keep[i] ? n++ : -1;
  const nodes = json.nodes.filter((_, i) => keep[i]).map(node => {
    const out = {name: node.name};
    for (const k of ["translation", "rotation", "scale"]) if (node[k]) out[k] = node[k];
    if (node.children) {
      const kids = node.children.filter(c => keep[c]).map(c => index[c]);
      if (kids.length) out.children = kids;
    }
    return out;
  });
  const chunks = [], accessors = [], times = new Map();
  const add = (values, type, minmax) => {
    const data = Float32Array.from(values), width = {SCALAR: 1, VEC3: 3, VEC4: 4}[type];
    const a = {bufferView: chunks.length, componentType: 5126, count: data.length / width, type};
    if (minmax) {
      a.min = [Math.min(...data)];
      a.max = [Math.max(...data)];
    }
    chunks.push(data);
    accessors.push(a);
    return accessors.length - 1;
  };
  const animations = clips.map(name => {
    const a = json.animations.find(x => x.name === name);
    if (!a) throw new Error("The library has no clip named " + name);
    const out = {name, channels: [], samplers: []};
    for (const c of a.channels) {
      const node = json.nodes[c.target.node], path = c.target.path;
      if (!keep[c.target.node] || /_leaf_/.test(node.name) || !(path === "rotation" || (path === "translation" && node.name === HIPS))) continue;
      const s = a.samplers[c.sampler];
      if ((s.interpolation || "LINEAR") !== "LINEAR") throw new Error(name + " has a " + s.interpolation + " track");
      if (!times.has(s.input)) times.set(s.input, add(accessor(source, s.input).values, "SCALAR", true));
      out.samplers.push({input: times.get(s.input), output: add(accessor(source, s.output).values, path === "rotation" ? "VEC4" : "VEC3"), interpolation: "LINEAR"});
      out.channels.push({sampler: out.samplers.length - 1, target: {node: index[c.target.node], path}});
    }
    if (!out.channels.some(c => c.target.path === "translation")) throw new Error(name + " does not move the " + HIPS);
    return out;
  });
  return {json: {asset: {version: "2.0", generator: "Open Cambridge medford/walk/avatars/moves.mjs", copyright: "Universal Animation Library by Quaternius, CC0 1.0"},
    scene: 0, scenes: [{nodes: json.scenes[json.scene || 0].nodes.filter(i => keep[i]).map(i => index[i])}], nodes, animations, accessors}, chunks};
}

if (process.argv[1] && process.argv[1].endsWith("moves.mjs")) {
  const [from, to, ...clips] = process.argv.slice(2);
  if (!from || !to || !clips.length) throw new Error("usage: node moves.mjs <library.glb> <out.glb> <clip>...");
  const {json, chunks} = cut(readGlb(from), clips);
  writeGlb(to, json, chunks);
  console.log(to + ": " + clips.length + " clips, " + json.nodes.length + " nodes");
}
