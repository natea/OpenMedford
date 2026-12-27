// Movement and collisions. Keys (W A S D, arrows, Q E, Shift to run), the on-screen pad and dragging
// to look. The walker is a 1 ft circle that slides along structure walls (geo.mjs step) and keeps its
// eye 5.5 ft above the drawn terrain. "Walk" follows the street graph (viewer/navigation.mjs on
// data.nav, built by streets.mjs): the walker moves along the nearest street and takes the
// straightest way at each junction. A click that does not drag emits "pick" for the inspector.
//
// Interface: createMovement(ctx) -> {goTo(x, y, heading), frame(dt), walking(), setWalking(on), inside(x, y)}
import {EYE_FT, blocked, step} from "./geo.mjs";

export function createMovement(ctx) {
  const {camera, state} = ctx;
  const keys = new Set();
  const pad = {f: 0, s: 0, t: 0};
  let pitch = 0, drag = null, walk = null;
  const el = ctx.renderer.domElement;

  addEventListener("keydown", e => {
    if (e.target.closest && e.target.closest("input, select, textarea, button")) return;
    keys.add(e.code);
    if (e.code.startsWith("Arrow") || e.code === "Space") e.preventDefault();
    if (e.code === "KeyW" || e.code === "KeyS" || e.code.startsWith("Arrow")) setWalking(false);
  });
  addEventListener("keyup", e => keys.delete(e.code));
  addEventListener("blur", () => keys.clear());

  el.addEventListener("pointerdown", e => {
    el.setPointerCapture(e.pointerId);
    drag = {x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false};
  });
  el.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.moved = true;
    camera.rotation.y += dx * 0.004;
    pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.004));
    camera.rotation.x = pitch;
    headingFromCamera();
  });
  el.addEventListener("pointerup", e => {
    if (drag && !drag.moved) ctx.emit("pick", {x: e.clientX, y: e.clientY});
    drag = null;
  });
  el.addEventListener("pointercancel", () => (drag = null));
  for (const b of document.querySelectorAll("[data-pad]")) {
    const [axis, v] = b.dataset.pad.split(":");
    const on = e => {
      e.preventDefault();
      pad[axis] = Number(v);
      if (axis === "f") setWalking(false);
    };
    const off = () => (pad[axis] = 0);
    b.addEventListener("pointerdown", on);
    b.addEventListener("pointerup", off);
    b.addEventListener("pointerleave", off);
    b.addEventListener("pointercancel", off);
  }

  function headingFromCamera() {
    state.heading = ((-camera.rotation.y * 180) / Math.PI % 360 + 360) % 360;
    ctx.save();
  }

  function place(x, y) {
    camera.position.set(x, ctx.data.terrain.surface(x, y) + EYE_FT, -y);
    state.x = x;
    state.y = y;
    ctx.save();
  }

  function goTo(x, y, heading) {
    camera.rotation.y = (-heading * Math.PI) / 180;
    pitch = 0;
    camera.rotation.x = 0;
    state.heading = heading;
    walk = null;
    place(x, y);
  }

  const structures = (x, y) => ctx.get("buildings").near(x, y, 60);
  const inside = (x, y) => !!blocked(x, y, 0, structures(x, y));

  function setWalking(on) {
    const nav = ctx.data.nav;
    if (!on || !nav) {
      if (walk) ctx.emit("walking", false);
      walk = null;
      return;
    }
    const yaw = (state.heading * Math.PI) / 180;
    const pos = nav.nearest(state.x, state.y, {dx: Math.sin(yaw), dy: Math.cos(yaw)});
    if (!pos) return;
    walk = {pos};
    ctx.emit("walking", true);
  }

  function frame(dt) {
    const run = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 4 : 1;
    const f = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) + pad.f;
    const s = (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0) + pad.s;
    const t = (keys.has("ArrowLeft") || keys.has("KeyQ") ? 1 : 0) - (keys.has("ArrowRight") || keys.has("KeyE") ? 1 : 0) + pad.t;
    if (t) {
      camera.rotation.y += t * dt * 1.4;
      headingFromCamera();
    }
    if (walk && ctx.data.nav) {
      // Street-following Walk at 7 ft/s (28 ft/s running), along the street graph.
      const nav = ctx.data.nav;
      walk.pos = nav.advance(walk.pos, 7 * run * dt);
      const p = nav.sample(walk.pos);
      if (Number.isFinite(p.x)) {
        if (p.dx || p.dy) {
          const want = Math.atan2(p.dx, p.dy), cur = (state.heading * Math.PI) / 180;
          const d = Math.atan2(Math.sin(want - cur), Math.cos(want - cur));
          camera.rotation.y = -(cur + d * Math.min(1, dt * 3));
          headingFromCamera();
        }
        place(p.x, p.y);
        ctx.emit("moved");
      }
    } else if (f || s) {
      const speed = 7 * run * dt, yaw = camera.rotation.y;
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      const dx = (fx * f - fz * s) * speed, dy = -(fz * f + fx * s) * speed;
      const x = camera.position.x, y = -camera.position.z;
      const [nx, ny] = step(x, y, dx, dy, 1, structures(x, y));
      place(nx, ny);
      ctx.emit("moved");
    }
    camera.position.y = ctx.data.terrain.surface(camera.position.x, -camera.position.z) + EYE_FT;
  }

  return {goTo, frame, inside, walking: () => !!walk, setWalking};
}
