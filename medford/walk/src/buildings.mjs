// Buildings and fronts. One merged mesh of MassGIS structures a tile, raised to the City height where
// one is recorded; a structure with no height is a low marker with an outline. Illustrated mode adds
// wall colours, a roof edge band and window rows (meshes.mjs buildingMeshes), each labelled.
//
// Interface: createBuildings(ctx) -> {tile(t), near(x, y, r), records()}
//   tile(t)        a Group for the tile, with userData.records for picking and collisions
//   near(x, y, r)  structure records of loaded tiles within r ft of a point (bbox in feet, rings in tenths)
import {tilesNear} from "./geo.mjs";
import {buildingMeshes} from "./meshes.mjs";

export function createBuildings(ctx) {
  const {THREE, data} = ctx;
  const windowTexture = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const x = c.getContext("2d");
    x.fillStyle = "#2f3a48";
    x.fillRect(18, 12, 28, 34);
    x.fillStyle = "#56657a";
    x.fillRect(20, 14, 24, 13);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = ctx.renderer.capabilities.getMaxAnisotropy();
    return t;
  })();
  const materials = {
    material: new THREE.MeshLambertMaterial({vertexColors: true, side: THREE.DoubleSide}),
    edgeMaterial: new THREE.LineBasicMaterial({color: 0x4b4336}),
    windowMaterial: new THREE.MeshBasicMaterial({map: windowTexture, alphaTest: 0.5, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2}),
  };
  for (const m of Object.values(materials)) m.userData.shared = true;
  const byTile = new Map();

  function tile(t) {
    if (!t.data.b.length) return null;
    const b = buildingMeshes(THREE, t.data, data.heights, data.terrain.surface, ctx.style(), materials);
    b.mesh.castShadow = b.mesh.receiveShadow = true;
    const group = new THREE.Group();
    group.add(...[b.mesh, b.windows, b.outlines].filter(Boolean));
    group.userData.records = b.records;
    byTile.set(t.key, b.records);
    group.userData.dispose = () => byTile.delete(t.key);
    return group;
  }

  return {
    tile,
    near(x, y, r = 60) {
      const out = [];
      for (const w of tilesNear(x, y, r)) if (byTile.has(w.key)) out.push(...byTile.get(w.key));
      return out;
    },
    count: () => [...byTile.values()].reduce((a, r) => a + r.length, 0),
  };
}
