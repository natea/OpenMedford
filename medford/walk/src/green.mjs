// Trees and greenery. Illustrated mode draws a simple trunk and crown at each City tree record of a tile
// (meshes.mjs treeMarkers), labelled as illustration; geometry mode draws none. Lawns and parks are part
// of the street section (ground.mjs). data.streets.trees holds [x, y, diameter in inches] in tenths in
// the shape viewer/green.js reads, for a builder who brings in branched trees sized by trunk.
//
// Interface: createGreen(ctx) -> {tile(t)}
import {tileKey, tileOf} from "./geo.mjs";
import {treeMarkers} from "./meshes.mjs";

export function createGreen(ctx) {
  const {THREE, data} = ctx;
  return {
    tile(t) {
      if (ctx.state.mode !== "illustrated") return null;
      const trees = t.items.filter(x => x.layer === "city:trees").map(x => x.f.tree)
        .filter(tr => tileKey(...tileOf(tr.x, tr.y)) === t.key);
      const m = treeMarkers(THREE, trees, data.terrain.surface);
      if (m) m.traverse(o => (o.castShadow = true));
      return m;
    },
  };
}
