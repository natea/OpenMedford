"""Save the publisher's own EPSG 2249 output for a few structures, for the reprojection test.

Queries the MassGIS hosted Building Structures layer named in the profile twice for the same
features: once in its native EPSG 26986 metres and once with outSR=2249. Writes both, with the
query URLs and the time, to massgis/fixtures/<city>-reprojection.json. Anonymous public requests.

    python3 -m massgis.sample_reprojection --city medford
"""
import argparse
import json
import random
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import cities  # noqa: E402

SAMPLES = 8


def query(base, ids, sr):
    ids_sql = ",".join("'" + i + "'" for i in ids)
    params = {"where": f"STRUCT_ID IN ({ids_sql})", "outFields": "STRUCT_ID", "outSR": str(sr),
              "returnGeometry": "true", "geometryPrecision": "8", "f": "json"}
    url = base + "/query?" + urllib.parse.urlencode(params)
    with urllib.request.urlopen(url, timeout=90) as res:
        data = json.load(res)
    if "features" not in data:
        raise SystemExit(f"Unexpected reply from {base}: {str(data)[:300]}")
    return url, {f["attributes"]["STRUCT_ID"]: f["geometry"]["rings"] for f in data["features"]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    cities.add_argument(parser)
    name = parser.parse_args().city
    cities.check_argv()
    from massgis import common
    city, town = common.town(name)
    files = common.members(common.archive(town.structure_archive), town.structures)
    r = common.reader(files)
    ids = sorted(rec["STRUCT_ID"] for rec in r.iterRecords(fields=["STRUCT_ID", "TOWN_ID"]) if rec["TOWN_ID"] == town.town_id)
    chosen = sorted(random.Random(town.town_id).sample(ids, SAMPLES))
    started = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    native_url, native = query(town.hosted, chosen, 26986)
    grid_url, grid = query(town.hosted, chosen, 2249)
    if set(native) != set(chosen) or set(grid) != set(chosen):
        raise SystemExit("The hosted layer did not return every sampled structure.")
    out = ROOT / "massgis" / "fixtures" / f"{city.name}-reprojection.json"
    common.write_json(out, dict(retrieved_utc=started, layer=town.hosted, native_crs="EPSG:26986", grid_crs="EPSG:2249",
                                native_query=native_url, grid_query=grid_url, struct_ids=chosen,
                                native=native, grid=grid))
    print("wrote", out.relative_to(ROOT), len(chosen), "structures,",
          sum(len(r) for rings in grid.values() for r in rings), "vertices")


if __name__ == "__main__":
    main()
