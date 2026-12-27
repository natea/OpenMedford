import {bounds, palette, radius, chooseAt, centerlines, nameOf} from "./records.mjs";

// A light canvas map: the MassGIS town outline, City water polygons, City road centerlines and
// one dot per inventory row. Road widths and colors are schematic.
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const dark = "#102750", paper = "#fffbef";
const $ = id => document.getElementById(id);

function path(lines, close = false) {
  const p = new Path2D();
  for (const {points} of lines) {
    if (!points.length) continue;
    p.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) p.lineTo(points[i].x, points[i].y);
    if (close) p.closePath();
  }
  return p;
}

export function createMap(data, select) {
  const canvas = $("map"), ctx = canvas.getContext("2d");
  const outline = path(data.outline, true), water = data.water.map(shape => path(shape, true));
  const roads = path(data.lines.flatMap(r => r.lines));
  const city = bounds(data.outline.flatMap(p => p.points));
  const desktop = matchMedia("(min-width:761px)");
  const max = 6;
  let w, h, left, mx, my, ratio, min, camera;
  let visible = data.trees, groups, street, selected, selectedPath, frame, hover;
  const X = x => mx + (x - camera.x) * camera.scale;
  const Y = y => my - (y - camera.y) * camera.scale;
  const world = (x, y) => ({x: camera.x + (x - mx) / camera.scale, y: camera.y - (y - my) / camera.scale});

  function drawSoon() {
    if (!frame) frame = requestAnimationFrame(() => {frame = null; paint();});
  }
  function move(x, y, scale) {
    camera = {x: clamp(x, city.left, city.right), y: clamp(y, city.bottom, city.top), scale: clamp(scale, min, max)};
    if (hover) {hover = null; $("hover").hidden = true; canvas.style.cursor = "grab";}
    drawSoon();
  }
  function fit(box = city) {
    const dx = Math.max(530, box.right - box.left), dy = Math.max(500, box.top - box.bottom);
    const scale = Math.min((w - left - 40) / dx, (h - 85) / dy);
    move((box.left + box.right) / 2, (box.top + box.bottom) / 2, box === city ? min : scale * .88);
  }
  function focus(tree) {
    move(tree.x, tree.y, Math.max(camera.scale, Math.min(1.1, (w - left) / 800)));
  }
  function resize() {
    const full = !camera || Math.abs(camera.scale - min) < .00001;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    ratio = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    left = desktop.matches ? $("panel").getBoundingClientRect().right + 15 : 0;
    mx = left + (w - left) / 2;
    my = h / 2;
    min = Math.min((w - left - 25) / (city.right - city.left), (h - 78) / (city.top - city.bottom));
    if (full) fit();
    else if (selected) focus(selected);
    else move(camera.x, camera.y, camera.scale);
  }
  function update(trees, name, tree, resetView = false) {
    visible = trees;
    street = name;
    selected = tree;
    const lines = centerlines(data, street);
    selectedPath = lines.length ? path(lines) : null;
    groups = new Map([...palette.keys()].map(k => [k, []]));
    for (const t of trees) groups.get(t.group).push(t);
    if (tree) focus(tree);
    else if (resetView) {
      if (street && trees.length) fit(bounds([...trees, ...lines.flatMap(p => p.points)]));
      else if (trees.length && trees.length < data.trees.length) fit(bounds(trees));
      else fit();
    } else drawSoon();
  }
  function label(text, x, y, size, angle = 0, color = dark) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.font = "600 " + size + "px Instrument, sans-serif";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.lineWidth = size > 12 ? 4.5 : 3.5;
    ctx.strokeStyle = paper;
    ctx.strokeText(text, 0, 0);
    ctx.fillStyle = color;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  function streetNames() {
    const placed = [], size = desktop.matches ? 12 : 11;
    for (const {name, lines} of data.lines) {
      if (!name) continue;
      let longest = 0, candidate;
      for (const line of lines) {
        if (X(line.left) > w || X(line.right) < left || Y(line.top) > h || Y(line.bottom) < 0) continue;
        for (let i = 1; i < line.points.length; i++) {
          const a = line.points[i - 1], b = line.points[i];
          const x = X((a.x + b.x) * .5), y = Y((a.y + b.y) * .5);
          if (x < left + 46 || x > w - 46 || y < 38 || y > h - 45) continue;
          const dx = X(b.x) - X(a.x), dy = Y(b.y) - Y(a.y), len = Math.hypot(dx, dy);
          if (len < name.length * 6.5 || len < longest ||
              placed.some(p => Math.abs(x - p.x) < 110 && Math.abs(y - p.y) < 46)) continue;
          if (selected && Math.hypot(X(selected.x) - x, Y(selected.y) - y) < 54) continue;
          longest = len;
          candidate = {x, y, angle: Math.atan(dy / dx)};
        }
      }
      if (candidate) {
        placed.push(candidate);
        label(name, candidate.x, candidate.y, size, candidate.angle);
      }
    }
  }

  function dot(x, y, r, color, stroke, width) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (color) {ctx.fillStyle = color; ctx.fill();}
    if (stroke) {ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke();}
  }
  function drawTrees(scale) {
    const sparse = visible.length < 1600, rare = visible.length <= 40;
    const size = clamp(2.3 * Math.sqrt(scale * 10), rare ? 5 : sparse ? 3.2 : (w < 760 ? 1.15 : 1.5), 10);
    for (const [name, trees] of groups) {
      const color = palette.get(name);
      ctx.fillStyle = color;
      for (const t of trees) {
        const x = X(t.x), y = Y(t.y);
        if (x < -12 || y < -12 || x > w + 12 || y > h + 12) continue;
        if (size < 4.7) {
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          dot(x, y + size * .25, size, "#26375242");
          dot(x, y, size, color, paper, 1.3);
          dot(x - size * .28, y - size * .28, size * .38, "#fff9cf5e");
        }
      }
    }
  }
  // Point at one real record on the opening view: the American elm at 503 Main St (row 8868).
  const sample = data.trees.find(t => t.row === 8868);
  function showHint() {
    return sample && visible === data.trees && !selected && camera.scale === min && h >= 375;
  }
  function hint() {
    if (!showHint()) return;
    const x = X(sample.x), y = Y(sample.y);
    const compact = w - left < 645;
    const offset = compact ? 47 : 99, rise = compact ? 80 : 91;
    if (x + offset + (compact ? 63 : 100) > w || y - rise < 65 || x < left + 90) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#c65923";
    ctx.fillStyle = "#003da5";
    ctx.beginPath();
    ctx.moveTo(offset + 15, -rise + 10);
    ctx.quadraticCurveTo(offset + 47, -rise + 48, 12, -12);
    ctx.moveTo(24, -27); ctx.lineTo(12, -12); ctx.lineTo(33, -10);
    ctx.stroke();
    ctx.translate(offset, -rise);
    ctx.rotate(-.1);
    ctx.font = (compact ? 21 : 28) + "px Hand, cursive";
    ctx.textAlign = "center";
    ctx.fillText(desktop.matches ? "Pick a tree" : "Tap a tree", 0, 0);
    ctx.restore();
    dot(x, y, 7, paper, dark, 1.5);
    dot(x, y, 4.4, palette.get(sample.group));
  }

  function paint() {
    if (!groups) return;
    const scale = camera.scale;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.save();
    ctx.translate(X(0), Y(0));
    ctx.scale(scale, -scale);
    ctx.save();
    ctx.translate(0, -4 / scale);
    ctx.fillStyle = "#26375255";
    ctx.fill(outline, "evenodd");
    ctx.restore();
    ctx.fillStyle = "#e1e9d3";
    ctx.fill(outline, "evenodd");
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.5 / scale;
    ctx.stroke(outline);
    ctx.save();
    ctx.clip(outline, "evenodd");
    ctx.fillStyle = "#9ccfd2";
    ctx.strokeStyle = "#5c9fa9";
    ctx.lineWidth = .7 / scale;
    for (const p of water) {ctx.fill(p, "evenodd"); ctx.stroke(p);}
    ctx.lineWidth = Math.max(1.3 / scale, 34);
    ctx.strokeStyle = "#c4cdb8";
    ctx.stroke(roads);
    ctx.lineWidth = Math.max(.92 / scale, 30);
    ctx.strokeStyle = paper;
    ctx.stroke(roads);
    ctx.restore();
    if (selectedPath) {
      ctx.lineWidth = Math.max(5 / scale, 26);
      ctx.strokeStyle = "#f5cb73";
      ctx.stroke(selectedPath);
      ctx.lineWidth = Math.max(1.3 / scale, 2.2);
      ctx.strokeStyle = dark;
      ctx.stroke(selectedPath);
    }
    ctx.restore();

    if (selected && visible === data.trees && radius * scale >= 48) {
      ctx.save();
      ctx.setLineDash([6, 5]);
      dot(X(selected.x), Y(selected.y), radius * scale, "#73d9c625", "#003da5", 1.7);
      ctx.restore();
    }
    drawTrees(scale);
    if (scale >= .19) streetNames();
    hint();
    if (selected) {
      const x = X(selected.x), y = Y(selected.y);
      dot(x, y, 18, paper, dark, 2.5);
      dot(x, y, 11, palette.get(selected.group), dark, 1.4);
      label(nameOf(selected), x, y - 34, 16);
    }
    if (hover) dot(X(hover.x), Y(hover.y), 11, null, dark, 2);

    const interval = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000].filter(n => n * scale <= 105).pop() || 10;
    $("scale").style.width = interval * scale + "px";
    $("scale").textContent = interval.toLocaleString("en-US") + " ft";
    $("plus").disabled = scale >= max;
    $("minus").disabled = scale <= min;
  }
  function zoom(factor, x = mx, y = my) {
    const a = world(x, y), scale = clamp(camera.scale * factor, min, max);
    if (scale === min && factor < 1) return fit();
    move(a.x - (x - mx) / scale, a.y + (y - my) / scale, scale);
  }
  function pick(x, y, range) {
    if (showHint() && Math.hypot(X(sample.x) - x, Y(sample.y) - y) <= 8) return sample;
    let best = range * range, choice;
    for (const t of visible) {
      const px = X(t.x), py = Y(t.y);
      if (px < 0 || px > w || py < 0 || py > h || (range === Infinity && px < left)) continue;
      const d = (px - x) ** 2 + (py - y) ** 2;
      if (d < best) {best = d; choice = t;}
    }
    if (selected && choice?.x === selected.x && choice.y === selected.y) return selected;
    return choice;
  }
  const touches = new Map();
  let start, dragged;
  const local = e => {
    const box = canvas.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  function gesture() {
    const [[x, y], [a, b] = [x, y]] = touches.values();
    return {x: (x + a) / 2, y: (y + b) / 2, size: Math.hypot(x - a, y - b)};
  }
  canvas.onpointerdown = e => {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, local(e));
    start = gesture();
    dragged = touches.size > 1;
  };
  canvas.onpointermove = e => {
    const [x, y] = local(e);
    if (!touches.has(e.pointerId)) {
      if (e.pointerType !== "mouse" || touches.size) return;
      const tree = pick(x, y, 10);
      if (tree !== hover) {
        hover = tree;
        canvas.style.cursor = tree ? "pointer" : "grab";
        drawSoon();
      }
      const tip = $("hover");
      tip.hidden = !tree;
      if (tree) {
        tip.textContent = nameOf(tree);
        tip.style.left = Math.min(e.clientX + 14, w - tip.offsetWidth - 8) + "px";
        tip.style.top = (e.clientY - 34) + "px";
      }
      return;
    }
    const old = gesture();
    touches.set(e.pointerId, [x, y]);
    const next = gesture();
    if (Math.hypot(next.x - start.x, next.y - start.y) > 5) dragged = true;
    if (!dragged) return;
    const p = world(old.x, old.y);
    const scale = clamp(camera.scale * (old.size ? next.size / old.size : 1), min, max);
    move(p.x - (next.x - mx) / scale, p.y + (next.y - my) / scale, scale);
  };
  canvas.onpointerup = e => {
    if (!touches.delete(e.pointerId) || dragged) return;
    const [x, y] = local(e), tree = pick(x, y, e.pointerType === "mouse" ? 10 : 19);
    if (tree) select(chooseAt(visible, tree, selected));
    else zoom(2, x, y);
  };
  canvas.onpointercancel = e => touches.delete(e.pointerId);
  canvas.onpointerleave = () => {hover = null; $("hover").hidden = true; drawSoon();};
  canvas.addEventListener("wheel", e => {
    e.preventDefault();
    const speed = e.deltaMode === 1 ? .08 : .003;
    zoom(Math.exp(-e.deltaY * speed), ...local(e));
  }, {passive: false});
  canvas.onkeydown = e => {
    const shifts = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1]};
    if (Object.hasOwn(shifts, e.key)) {
      const [dx, dy] = shifts[e.key];
      move(camera.x + dx * 90 / camera.scale, camera.y + dy * 90 / camera.scale, camera.scale);
    } else if (["=", "+"].includes(e.key)) zoom(1.7);
    else if (e.key === "-") zoom(1 / 1.7);
    else if (e.key === "Home") fit();
    else if (e.key === "Enter") {
      const tree = pick(mx, my, Infinity);
      if (tree) select(chooseAt(visible, tree, selected));
    } else return;
    e.preventDefault();
  };
  $("plus").onclick = () => zoom(1.7);
  $("minus").onclick = () => zoom(1 / 1.7);
  $("fit").onclick = () => fit();
  resize();
  new ResizeObserver(resize).observe(canvas);
  document.fonts.ready.then(drawSoon);
  document.fonts.load("24px Hand").then(drawSoon);
  return {update};
}
