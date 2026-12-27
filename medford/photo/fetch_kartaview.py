"""Fetch KartaView photo positions and headings over Medford for the photo-facades gate (task 1.4).

    python3.13 -I medford/photo/fetch_kartaview.py BOUNDARY_JSON OUT_JSON [SPACING_M] [RADIUS_M]

Anonymous public endpoint (https://api.kartaview.org/2.0/photo/), one request a second. The
grid is the imagery audit's grid, but the radius is chosen to cover each cell whole
(radius >= spacing / sqrt 2), and a point whose answer says hasMoreData is paged until it does not.
Kept per photo: id, sequenceId, lat, lng, heading, projection, fieldOfView, shotDate. User
names, account fields and image URLs are dropped before saving. No image is downloaded.
"""
import datetime
import json
import math
import sys
import time
import urllib.parse
import urllib.request

API = "https://api.kartaview.org/2.0/photo/"
UA = "OpenMedford-audit/0.1 (open records research)"
KEEP = ("id", "sequenceId", "lat", "lng", "heading", "projection", "fieldOfView", "shotDate")
MAX_PAGES = 20


def inside(x, y, ring):
    c = False
    for i in range(len(ring)):
        x1, y1 = ring[i - 1]
        x2, y2 = ring[i]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


def main():
    bpath, out = sys.argv[1], sys.argv[2]
    spacing = float(sys.argv[3]) if len(sys.argv) > 3 else 300.0
    radius = int(sys.argv[4]) if len(sys.argv) > 4 else 215
    if radius < spacing / math.sqrt(2):
        sys.exit("radius must cover each cell: radius >= spacing / sqrt 2")
    b = json.load(open(bpath))[0]
    outer = b["geojson"]["coordinates"][0]
    s, n, w, e = map(float, b["boundingbox"])
    lat0 = (s + n) / 2
    dlat = spacing / 111320.0
    dlon = spacing / (111320.0 * math.cos(math.radians(lat0)))
    pts = []
    lat = s + dlat / 2
    while lat < n + dlat / 2:
        lon = w + dlon / 2
        while lon < e + dlon / 2:
            # keep a point when its cell touches the boundary (any corner or the centre inside)
            corners = [(lon + sx * dlon / 2, lat + sy * dlat / 2) for sx in (-1, 0, 1) for sy in (-1, 0, 1)]
            if any(inside(x, y, outer) for x, y in corners):
                pts.append((round(lat, 6), round(lon, 6)))
            lon += dlon
        lat += dlat
    started = datetime.datetime.now(datetime.UTC).strftime("%Y-%m-%dT%H:%M:%SZ")
    results, errors = [], 0
    for la, lo in pts:
        photos, page, more, codes = [], 1, True, []
        while more and page <= MAX_PAGES:
            q = urllib.parse.urlencode({"lat": la, "lng": lo, "radius": radius, "itemsPerPage": 100, "page": page})
            req = urllib.request.Request(f"{API}?{q}", headers={"User-Agent": UA})
            try:
                with urllib.request.urlopen(req, timeout=60) as r:
                    d = json.load(r)
            except Exception as ex:  # noqa: BLE001
                errors += 1
                codes.append(f"error {type(ex).__name__}")
                if errors >= 5:
                    sys.exit("five errors; stopping")
                time.sleep(5)
                break
            codes.append(d["status"]["apiCode"])
            res = d.get("result", {})
            photos += [{k: p.get(k) for k in KEEP} for p in res.get("data", [])]
            more = bool(res.get("hasMoreData"))
            page += 1
            time.sleep(1.0)
        results.append({"lat": la, "lng": lo, "api_codes": codes, "pages": page - 1,
                        "more_left": more, "photos": photos})
        print(len(results), "of", len(pts), file=sys.stderr)
    json.dump({"endpoint": API, "spacing_m": spacing, "radius_m": radius,
               "boundary_osm_relation": b["osm_id"], "started_utc": started,
               "retrieved_utc": datetime.datetime.now(datetime.UTC).strftime("%Y-%m-%dT%H:%M:%SZ"),
               "points": results}, open(out, "w"), indent=0)
    print(len(pts), "grid points")


main()
