// Street life and transit. MBTA station markers (records, approximate) once for the town, and in
// illustrated mode a signal post at each mapped OpenStreetMap traffic signal of a tile (labelled
// illustration). People, vehicles, buses and trains belong here.
//
// Interface: createLife(ctx) -> {tile(t), frame(dt)}
import {tileKey, tileOf} from "./geo.mjs";
import {signalPosts, stationMarkers} from "./meshes.mjs";

export function createLife(ctx) {
  const {THREE, data} = ctx;
  let stations = null;
  ctx.on("layers", () => {
    if (stations) ctx.world.remove(stations);
    stations = null;
  });
  return {
    tile(t) {
      if (ctx.state.mode !== "illustrated") return null;
      const points = t.items.filter(x => x.layer === "osm:signals").map(x => [x.f.g[0] / 10, x.f.g[1] / 10])
        .filter(([x, y]) => tileKey(...tileOf(x, y)) === t.key);
      const posts = signalPosts(THREE, points, data.terrain.surface);
      if (posts) posts.traverse(o => (o.castShadow = true));
      return posts;
    },
    frame() {
      if (stations || !ctx.ready() || !data.stations.length) return;
      stations = stationMarkers(THREE, data.stations, data.terrain.surface);
      ctx.world.add(stations);
    },
  };
}
