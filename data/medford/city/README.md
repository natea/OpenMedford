# City of Medford GIS layers

**City of Medford GIS: reuse terms unconfirmed.**

Everything in this folder comes from the City of Medford's public ArcGIS layers, credited to the City of Medford (parcel mapping by CAI Technologies). No City layer states a license, and the City's viewer says its data is for planning and informational purposes only. The owner decided on 2026-12-27 to use the layers now as a separate, removable set (design decision 13 of the OpenSpec change `port-to-medford`). They never overwrite MassGIS geometry or identity and are never merged into the OpenStreetMap files in [../osm/](../osm/README.md). Remove this folder if the City asks.

The snapshot was taken on 2026-12-27 by anonymous HTTPS requests. Its layers, URLs, counts, dates, checksums and the fields dropped for privacy are in [docs/medford/audit/city-snapshot.md](../../../docs/medford/audit/city-snapshot.md). The raw files sit in `sources/medford/city-gis/data/`, outside git.

| Path | What | Written by | Removed by |
| --- | --- | --- | --- |
| `heights.csv`, `heights-validation.json` | City structure heights joined to the MassGIS footprints (task 3.12) | `python3 -m massgis.structures --city medford` | `--no-city` on that command |
| `streetscape/` | the street map's City layers (task 4.9), described below | `python3 -m medford_streets.city` | `python3 -m medford_streets.city --no-city` |

## Streetscape layers

Task 4.9. Drawn on the Medford street map at [medford/streets/](../../../medford/streets/) as one switch, "City of Medford layers", that hides every City feature at once. A build without the City snapshot, or with `--no-city`, deletes every file in `streetscape/` and the page then draws no City feature and says the set is not built. The OpenStreetMap set and the MassGIS tables do not change.

| File | Source layer | Features | Kept fields |
| --- | --- | ---: | --- |
| `sidewalks.json.gz` | `Sidewalk/FeatureServer/8` | 11,775 | `Type` |
| `driveways.json.gz` | `Driveway/FeatureServer/12` | 11,740 | `Type` (PAVED, UNPAVED) |
| `asphalt-paint.json.gz` | `Asphalt_Paint/FeatureServer/5` | 23,478 | `Type` (CROSSWALK, ROAD, PARKING) |
| `road-centerlines.json.gz` | `Road_CenterLine/FeatureServer/0` | 852 | `Type`, `ROAD_NAME`, `ROAD_STATUS` |
| `parks-rec.json.gz` | `City_Open_Space/FeatureServer/101` | 78 | `TYPE`, `NAME` |
| `open-space.json.gz` | `City_Open_Space/FeatureServer/100` | 48 | `Name` |
| `recreation.json.gz` | `Recreation/FeatureServer/9` | 99 | `Type` |
| `cemeteries.json.gz` | `City_Open_Space/FeatureServer/99` | 2 | `TYPE`, `NAME` |
| `trails.json.gz` | `Trails/FeatureServer/75` | 42 | `TYPE` |
| `bridges.json.gz` | `Bridge/FeatureServer/14` | 32 | `Type` |
| `ponds.json.gz` | `Ponds/FeatureServer/10` | 113 | `Type` |
| `mystic-river.json.gz` | `Mystic_River/FeatureServer/11` | 15 | `Type` |
| `streams.json.gz` | `Streams/FeatureServer/3` | 280 | `Type` |

Service base: `https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services`. Each count equals the snapshot's, which equalled two live counts on the day. The City tree inventory is not here: it belongs to the Find a Tree lane (task 4.10). No layer here holds a person's name, a phone number, a price, a sale date or free-text notes.

### Rebuild and check

```sh
python3 -m medford_streets.city     # needs pyproj (requirements.txt) and the snapshot
python3 -m medford_streets.check    # standard library only
```

The build stops if a source file's SHA-256, its count or its fields differ from the snapshot manifest. The check compares every file with `streetscape/manifest.json`, confirms the notice and credit in each, and recounts against the snapshot when it is present. With the set removed it confirms that no City file is left.

### File format

Each `*.json.gz` is one gzip-compressed JSON object with a fixed gzip header. Keys:

| Key | Meaning |
| --- | --- |
| `crs`, `origin`, `unit`, `coordinates` | `EPSG:2249`, `[763000, 2978000]`, tenths of a US survey foot. A stored pair `[x, y]` is the point `(763000 + x / 10, 2978000 + y / 10)` in EPSG 2249 feet, the same grid as `../osm/`. Projected from the snapshot's EPSG 4326 with pyproj. |
| `source`, `publisher`, `url`, `last_edit`, `retrieved`, `source_sha256`, `source_crs` | the snapshot row, the layer URL, the layer's last edit date (when the hosted copy was written, not when it was surveyed), the retrieval time and the source file's checksum |
| `credit`, `notice`, `terms` | "City of Medford GIS (parcel mapping by CAI Technologies)", "City of Medford GIS: reuse terms unconfirmed", and the terms note. Show the notice wherever the layer is drawn. |
| `layer`, `group`, `label`, `kind`, `fields`, `count` | the snapshot key, the page group (sidewalks, driveways, paint, centerlines, parks, trails, bridges, water), plain label, `polygon` or `line`, kept fields and feature count |
| `features` | one entry per source feature, in source order |

Each feature has `id` (the City `OBJECTID`), `p` (the kept fields that have a value) and `g`. For `polygon` layers `g` is a list of rings, each a flat list `[x0, y0, x1, y1, ...]`; a multipolygon's rings are listed together, so draw with the even-odd rule. For `line` layers `g` is a list of flat lines.

`streetscape/manifest.json` lists every file with its source URL, dates, checksums, size and count, plus the credit, notice and terms.
