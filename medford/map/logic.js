// Search, link and geometry helpers for the Medford parcel map. No DOM here, so Node can test it.
// Loaded by index.html as a classic script; logic.test.cjs requires it.
(function (root) {
  "use strict";

  // Street suffixes as the Medford assessor table writes them (ST, AV, TR, PY, WY). Both the
  // search list and the query pass through the same map, so a visitor may type either form.
  const SUFFIX = {
    STREET: "ST", AVENUE: "AV", AVE: "AV", ROAD: "RD", DRIVE: "DR", PLACE: "PL", COURT: "CT", TERRACE: "TR",
    TER: "TR", PARKWAY: "PY", PKWY: "PY", LANE: "LN", CIRCLE: "CR", CIR: "CR", WAY: "WY", PARK: "PK",
    EXTENSION: "EXT", SQUARE: "SQ", BOULEVARD: "BLVD",
  };

  /** Address text in one form: upper case, single spaces, no punctuation, short suffixes. */
  function normAddress(text) {
    return String(text || "")
      .toUpperCase()
      .replace(/[.,#]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .map((w) => SUFFIX[w] || w)
      .join(" ");
  }

  /** An identifier in one form: upper case, parts joined by "-", leading zeros dropped from numbers.
   *  "M-09-13", "m 9 13" and "M-09_13" all become "M-9-13". */
  function normId(text) {
    return String(text || "")
      .toUpperCase()
      .trim()
      .split(/[\s_\-./]+/)
      .filter(Boolean)
      .map((part) => (/^\d+$/.test(part) ? String(Number(part)) : part.replace(/^0+(\d)/, "$1")))
      .join("-");
  }

  /** The search list: [key, label, detail, selection]. Keys of kind "a" are addresses, "i" identifiers. */
  function entries(P, B) {
    const out = [];
    P.forEach((p, i) => {
      const sel = ["p", i];
      const seen = new Set();
      const addr = (a, detail) => {
        const key = normAddress(a);
        if (!key || seen.has(key)) return;
        seen.add(key);
        out.push(["a", key, a, detail, sel]);
      };
      if (p[2]) addr(p[2], "Parcel " + (p[1] || p[0]));
      for (const r of p[10]) if (r[1]) addr(r[1], "Assessor record " + r[0] + " · parcel " + (p[1] || p[0]));
      out.push(["i", normId(p[0]), "LOC_ID " + p[0], p[2] || "Parcel", sel]);
      if (p[1]) out.push(["i", normId(p[1]), "Map-parcel " + p[1], p[2] || "LOC_ID " + p[0], sel]);
      for (const r of p[10])
        if (r[0] && normId(r[0]) !== normId(p[1])) out.push(["i", normId(r[0]), "Assessor PROP_ID " + r[0], r[1] || p[2] || "Parcel", sel]);
    });
    B.forEach((b, i) => out.push(["i", normId(b[1]), "STRUCT_ID " + b[1], "Structure, row " + b[0], ["b", i]]));
    return out;
  }

  /** Ranked matches for a query: exact first, then starts-with, then contains, shorter keys first. */
  function search(list, query, limit = 12) {
    const qa = normAddress(query), qi = normId(query);
    if (qa.length < 2 && qi.length < 2) return [];
    const hits = [];
    for (const e of list) {
      const q = e[0] === "a" ? qa : qi;
      if (!q) continue;
      let rank = -1;
      if (e[1] === q) rank = 0;
      else if (e[1].startsWith(q)) rank = 1;
      else if (e[0] === "a" ? e[1].includes(" " + q) || e[1].includes(q) : e[1].includes(q)) rank = 2;
      if (rank >= 0) hits.push([rank, e]);
    }
    hits.sort((a, b) => a[0] - b[0] || a[1][1].length - b[1][1].length || (a[1][1] < b[1][1] ? -1 : 1));
    const seen = new Set(), out = [];
    for (const [, e] of hits) {
      const id = e[4].join(":") + "|" + e[2];
      if (seen.has(id)) continue;
      seen.add(id);
      out.push(e);
      if (out.length >= limit) break;
    }
    return out;
  }

  /** The page address fragment for a selection. */
  function toHash(sel, P, B) {
    if (!sel) return "";
    return sel[0] === "p" ? "#lot=" + encodeURIComponent(P[sel[1]][0]) : "#struct=" + encodeURIComponent(B[sel[1]][1]);
  }

  /** The selection a fragment names, or null. Reads #lot=, #par=, #struct= and the atlas's #row=. */
  function fromHash(hash, P, B) {
    const h = new URLSearchParams(String(hash || "").replace(/^#/, ""));
    if (h.get("lot")) {
      const i = P.findIndex((p) => p[0] === h.get("lot"));
      if (i >= 0) return ["p", i];
    }
    if (h.get("par")) {
      const want = normId(h.get("par"));
      const i = P.findIndex((p) => p[1] && normId(p[1]) === want);
      if (i >= 0) return ["p", i];
    }
    if (h.get("struct")) {
      const i = B.findIndex((b) => b[1] === h.get("struct"));
      if (i >= 0) return ["b", i];
    }
    if (h.get("row")) {
      const i = B.findIndex((b) => b[0] === Number(h.get("row")));
      if (i >= 0) return ["b", i];
    }
    return null;
  }

  /** The 3D atlas address for the same selection. The atlas reads #lot= and #row=. */
  function atlasHash(sel, P, B) {
    if (!sel) return "";
    return sel[0] === "p" ? "#lot=" + encodeURIComponent(P[sel[1]][0]) : "#row=" + B[sel[1]][0];
  }

  /** A link into the Walk that stands on the street nearest the selection, facing it: #to=x,y in local
   * feet, the mean of the outline's first ring (parcel rings in P[i][9], structure rings in B[i][7]). */
  function walkHash(sel, P, B) {
    if (!sel) return "";
    const ring = (sel[0] === "p" ? P[sel[1]][9] : B[sel[1]][7])[0][0];
    let sx = 0, sy = 0;
    for (let j = 0; j < ring.length; j += 2) (sx += ring[j]), (sy += ring[j + 1]);
    const n = ring.length / 2;
    return "#to=" + (sx / n).toFixed(1) + "," + (sy / n).toFixed(1);
  }

  /** Rings stored as a first vertex and steps, expanded to absolute local feet. */
  function decode(polys) {
    return polys.map((poly) =>
      poly.map((ring) => {
        const out = [ring[0], ring[1]];
        let x = ring[0], y = ring[1];
        for (let j = 2; j < ring.length; j += 2) {
          x += ring[j];
          y += ring[j + 1];
          out.push(x, y);
        }
        return out;
      }),
    );
  }

  /** Whether a point lies inside a set of polygons (even-odd across each polygon's rings). */
  function inside(polys, px, py) {
    for (const poly of polys) {
      let odd = false;
      for (const ring of poly) {
        const n = ring.length / 2;
        for (let a = 0, b = n - 1; a < n; b = a++) {
          const ax = ring[2 * a], ay = ring[2 * a + 1], bx = ring[2 * b], by = ring[2 * b + 1];
          if (ay > py !== by > py && px < ((bx - ax) * (py - ay)) / (by - ay) + ax) odd = !odd;
        }
      }
      if (odd) return true;
    }
    return false;
  }

  function bounds(polys) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const poly of polys)
      for (const ring of poly)
        for (let j = 0; j < ring.length; j += 2) {
          if (ring[j] < x0) x0 = ring[j];
          if (ring[j] > x1) x1 = ring[j];
          if (ring[j + 1] < y0) y0 = ring[j + 1];
          if (ring[j + 1] > y1) y1 = ring[j + 1];
        }
    return [x0, y0, x1, y1];
  }

  const api = { normAddress, normId, entries, search, toHash, fromHash, atlasHash, walkHash, decode, inside, bounds };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.MedfordMapLogic = api;
})(typeof globalThis === "object" ? globalThis : this);
