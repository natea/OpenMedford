// An illustrative flock overhead, for the street sound bird calls. Scenery
// only: no bird record, count or species survey stands behind it. Positions
// are a deterministic function of street time, so a paused clock holds the
// flock still and two visits at the same time see the same birds.
import * as T from "three";

export const SPECIES = {
  goose: { count: 9, height: 85, radius: 150, span: 5.2, flap: 2.6, color: 0x3b3a36 },
  crow: { count: 6, height: 55, radius: 110, span: 3, flap: 4.2, color: 0x16171a },
  song: { count: 10, height: 42, radius: 70, span: 1.2, flap: 11, color: 0x5b4a3c },
};
export const MAX_BIRDS = 24;

// river: mapped water within about 200 ft. park: well away from any street.
// street: everywhere else. waterNear and streetDistance come from the caller
// so this stays testable without the city data.
export function flockSetting(waterNear, streetDistance) {
  if (waterNear) return "river";
  if (streetDistance > 60) return "park";
  return "street";
}

// Geese along the river and ponds, songbirds in parks, crows on streets.
export function speciesFor(setting) {
  return setting === "river" ? "goose" : setting === "park" ? "song" : "crow";
}

const unit = (i) => {
  const v = Math.sin(i * 78.233 + 1.7) * 43758.5453;
  return v - Math.floor(v);
};

// Member positions in survey feet: {x, y, h, yaw, flap}. The flock circles a
// point that drifts around the visitor once every few minutes, so it passes
// overhead and away again.
export function flockAt(seconds, x, y, species) {
  const s = SPECIES[species];
  if (!s) return [];
  const orbit = (seconds / 150) * Math.PI * 2,
    cx = x + Math.cos(orbit) * s.radius * 0.8,
    cy = y + Math.sin(orbit * 0.7) * s.radius * 0.8;
  const out = [];
  for (let i = 0; i < Math.min(s.count, MAX_BIRDS); i++) {
    const phase = unit(i) * Math.PI * 2,
      r = s.radius * (0.25 + 0.35 * unit(i + 40)),
      w = (0.35 + 0.2 * unit(i + 80)) * (i % 2 ? 1 : -1),
      a = phase + seconds * w * (species === "goose" ? 0.3 : 1);
    const bx = cx + Math.cos(a) * r,
      by = cy + Math.sin(a) * r;
    out.push({
      x: bx,
      y: by,
      h: s.height * (0.85 + 0.3 * unit(i + 120)) + 4 * Math.sin(seconds * 0.6 + i),
      // Heading along the circle, clockwise from north.
      yaw: Math.atan2(-Math.sin(a) * Math.sign(w), Math.cos(a) * Math.sign(w)),
      flap: Math.sin(seconds * s.flap + i * 1.3),
    });
  }
  return out;
}

// A V-shaped wing silhouette, one unit across.
function wings() {
  const g = new T.BufferGeometry();
  g.setAttribute(
    "position",
    new T.BufferAttribute(new Float32Array([0, 0, 0.18, -0.5, 0, -0.2, 0, 0, -0.12, 0, 0, 0.18, 0.5, 0, -0.2, 0, 0, -0.12]), 3),
  );
  g.computeVertexNormals();
  return g;
}

export function walkFlock(scene, mobile = false) {
  const group = new T.Group();
  group.name = "Illustrative bird flock";
  group.visible = false;
  scene.add(group);
  const mesh = new T.InstancedMesh(
    wings(),
    new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide, fog: true }),
    mobile ? 16 : MAX_BIRDS,
  );
  mesh.frustumCulled = false;
  mesh.count = 0;
  group.add(mesh);
  const pose = new T.Object3D(),
    tint = new T.Color();
  let members = [],
    species = "crow";
  // ground(x, y) gives the street elevation under a bird.
  function update(cam, seconds, nextSpecies, ground = () => 0) {
    species = nextSpecies;
    const s = SPECIES[species];
    members = flockAt(seconds, cam.position.x, -cam.position.z, species).slice(0, mesh.instanceMatrix.count);
    mesh.material.color.copy(tint.setHex(s.color));
    members.forEach((m, i) => {
      pose.position.set(m.x, ground(m.x, m.y) + m.h, -m.y);
      pose.rotation.set(0, -m.yaw, 0);
      // Flap by folding the wings up and down.
      pose.scale.set(s.span, s.span * (0.25 + 0.75 * Math.abs(m.flap)), s.span);
      pose.rotateZ(0.35 * m.flap);
      pose.updateMatrix();
      mesh.setMatrixAt(i, pose.matrix);
    });
    mesh.count = members.length;
    mesh.instanceMatrix.needsUpdate = true;
    group.visible = members.length > 0;
  }
  return {
    group,
    update,
    get members() {
      return members;
    },
    get species() {
      return species;
    },
  };
}
