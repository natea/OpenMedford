"""Fetch Mapillary image positions over Medford for the photo-facades gate (task 1.3).

    python3.13 -I medford/photo/fetch_mapillary.py --env-file PATH OUT_JSON
    python3.13 -I medford/photo/fetch_mapillary.py --probe --env-file PATH

The token is read from the environment variable MAPILLARY_TOKEN, or, when that is unset, from the
line MAPILLARY_TOKEN=... of the file given by --env-file (parsed here, never sourced by a shell).
It is sent only to graph.mapillary.com, only in the Authorization header, and never printed,
logged or written. Request URLs saved in the output carry no token.

Search: Graph API /images with a bbox per cell. Medford's bounding box (from the Nominatim
boundary saved by the imagery audit) is cut into cells of CELL_DEG degrees, and only cells that
touch the boundary's outer ring are asked. A cell whose answer
reaches LIMIT images is split in four and asked again, so no cell is silently capped.

Kept per image: id, geometry, computed_geometry, compass_angle, computed_compass_angle,
captured_at, camera_type, is_pano, sequence. No creator, username, organization or thumbnail
field is requested. No image or thumbnail is downloaded.
"""
import argparse
import datetime
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

API = "https://graph.mapillary.com/images"
UA = "OpenMedford-audit/0.1 (open records research)"
FIELDS = ("id,geometry,computed_geometry,compass_angle,computed_compass_angle,"
          "captured_at,camera_type,is_pano,sequence")
ALLOWED = set(FIELDS.split(","))
LIMIT = 2000
CELL_DEG = 0.0025
PAUSE_S = 1.0
MIN_CELL_DEG = 0.0003


def token(env_file):
    t = os.environ.get("MAPILLARY_TOKEN")
    if not t and env_file:
        with open(env_file, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, value = line.split("=", 1)
                if key.strip() == "MAPILLARY_TOKEN":
                    t = value.strip().strip('"').strip("'")
    if not t:
        sys.exit("MAPILLARY_TOKEN not found in the environment or the env file")
    return t


class Stop(Exception):
    pass


def get(url, tok):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Authorization": "OAuth " + tok})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return r.status, json.load(r)
    except urllib.error.HTTPError as e:
        body = e.read()[:2000]
        try:
            body = json.loads(body)
        except ValueError:
            body = {"raw": body.decode("utf-8", "replace")}
        return e.code, body


def query(bbox, tok, errors):
    q = urllib.parse.urlencode({"bbox": ",".join(f"{v:.6f}" for v in bbox), "fields": FIELDS, "limit": LIMIT})
    url = f"{API}?{q}"
    for attempt in range(3):
        status, body = get(url, tok)
        if status == 200 and "data" in body:
            return url, body
        err = body.get("error", {}) if isinstance(body, dict) else {}
        if status == 429 or err.get("code") in (4, 17, 32, 613):
            raise Stop(f"rate limited: HTTP {status} code {err.get('code')}")
        errors.append({"url": url, "status": status, "error": {k: err.get(k) for k in ("code", "message", "type")}})
        if len(errors) >= 5:
            raise Stop("five errors; stopping")
        time.sleep(5 * (attempt + 1))
    raise Stop(f"bbox {bbox} failed three times")


def clean(img):
    out = {k: img[k] for k in img if k in ALLOWED}
    return out


def inside(x, y, ring):
    c = False
    for i in range(len(ring)):
        x1, y1 = ring[i - 1]
        x2, y2 = ring[i]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


def touches(cell, ring):
    """True when the cell's corners or centre lie inside the boundary, or a boundary vertex lies in the cell."""
    x0, y0, x1, y1 = cell
    pts = [(x0, y0), (x1, y0), (x0, y1), (x1, y1), ((x0 + x1) / 2, (y0 + y1) / 2)]
    if any(inside(x, y, ring) for x, y in pts):
        return True
    return any(x0 <= x <= x1 and y0 <= y <= y1 for x, y in ring)


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("out", nargs="?")
    ap.add_argument("--env-file")
    ap.add_argument("--boundary", default="sources/medford/imagery/raw/nominatim_medford.json")
    ap.add_argument("--probe", action="store_true", help="one small query; prints counts only")
    a = ap.parse_args(argv)
    tok = token(a.env_file)
    errors = []
    if a.probe:
        url, body = query((-71.1080, 42.4170, -71.1040, 42.4200), tok, errors)
        print("probe ok, images", len(body["data"]), "keys", sorted({k for d in body["data"] for k in d}))
        return
    b = json.load(open(a.boundary))[0]
    s, n, w, e = map(float, b["boundingbox"])
    cells = []
    lat = s
    while lat < n:
        lon = w
        while lon < e:
            cell = (lon, lat, min(lon + CELL_DEG, e), min(lat + CELL_DEG, n))
            if touches(cell, b["geojson"]["coordinates"][0]):
                cells.append(cell)
            lon += CELL_DEG
        lat += CELL_DEG
    started = datetime.datetime.now(datetime.UTC).strftime("%Y-%m-%dT%H:%M:%SZ")
    responses, stopped = [], None
    try:
        while cells:
            bbox = cells.pop(0)
            url, body = query(bbox, tok, errors)
            data = [clean(d) for d in body["data"]]
            capped = len(data) >= LIMIT
            responses.append({"bbox": bbox, "url": url, "count": len(data), "capped": capped,
                              "split": capped and (bbox[2] - bbox[0]) > MIN_CELL_DEG, "data": data})
            if capped and (bbox[2] - bbox[0]) > MIN_CELL_DEG:
                x0, y0, x1, y1 = bbox
                xm, ym = (x0 + x1) / 2, (y0 + y1) / 2
                cells[:0] = [(x0, y0, xm, ym), (xm, y0, x1, ym), (x0, ym, xm, y1), (xm, ym, x1, y1)]
            print(f"{len(responses)} done, {len(cells)} left, last {len(data)}", file=sys.stderr)
            time.sleep(PAUSE_S)
    except Stop as ex:
        stopped = str(ex)
    finished = datetime.datetime.now(datetime.UTC).strftime("%Y-%m-%dT%H:%M:%SZ")
    doc = {"endpoint": API, "fields": FIELDS, "limit": LIMIT, "cell_deg": CELL_DEG,
           "boundary_bbox": [w, s, e, n], "started_utc": started, "finished_utc": finished,
           "stopped": stopped, "errors": errors, "responses": responses}
    text = json.dumps(doc, indent=0)
    if tok in text:
        sys.exit("refusing to write: token found in output")
    with open(a.out, "w", encoding="utf-8") as f:
        f.write(text)
    print("cells", len(responses), "stopped", stopped, "errors", len(errors))


if __name__ == "__main__":
    main()
