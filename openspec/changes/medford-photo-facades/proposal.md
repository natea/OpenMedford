# Proposal

## Why

The Medford Walk draws every building front from a small set of illustrated kinds chosen by land use, assessor Style and OpenStreetMap tags. Round 4 of the Walk review still has Cambridge ahead on buildings at the commercial square: shop glass is blank, sign bands are empty and roofs are bare. Street-level photos on Mapillary and KartaView show what each front really looks like, but the project uses them only as links in evidence records (port-to-medford design decision 3, `docs/medford/street-imagery.md`). The owner asked whether the Walk could draw buildings from that imagery.

Copying photos onto walls is ruled out by privacy, size and license. A narrower use is open: read a few coarse facts about each front from the photos (how many storeys, what the wall is made of, its main colour, whether there is a shopfront), keep no pixels, and let Illustrated mode choose its drawn parts from those facts.

## What Changes

- A gate first, with the owner's Mapillary token: measure Mapillary coverage of Medford by street length, read the developer terms on deriving data, and state in writing whether this use is allowed. Nothing else starts if it is not.
- One sample block, extracted and then checked by a person against the photos, before any citywide run (AGENTS.md: sample one case and ask for human verification before a bulk import).
- A new, separate layer set `data/medford/photo/`: one record per MassGIS structure front that a photo shows, with visible storeys, wall material class, wall colour from a fixed palette, roof form where visible, shopfront yes or no, the photo page URLs, capture dates, service, license and a confidence. No images, crops, thumbnails or embeddings are stored.
- The layer is published under CC BY-SA 4.0, credited to Mapillary or to "© Grab and KartaView Contributors", and removable by one switch, in the way the City layers are (port-to-medford design decision 13).
- Illustrated mode reads the layer to pick storeys, wall material, colour and shopfront for a front. Geometry mode is unchanged. The inspector says where each drawn choice came from and the year of the photo.
- Photo-derived values never fill or replace a MassGIS, assessor, City or LiDAR value, and never update the map record.

Out of scope: photo textures on walls, 3D reconstruction from photos, heights from photos, reading sign lettering or any text from photos, people, vehicles, interiors, storing or redistributing images, Cambridge, and any push or publish.

## Capabilities

### New Capabilities

- `facade-observations`: coarse, dated, attributed observations of building fronts read from openly licensed street photos, kept without pixels in their own share-alike layer, used only to steer illustration.

### Modified Capabilities

None. The project has no archived specs yet. The `street-imagery` rules in `docs/medford/street-imagery.md` say "Do not derive map data from these photos into project tables". This change keeps that rule for every existing table and adds one separately licensed layer as the stated exception; the note is amended in task 1.5.

## Impact

- **New code.** A fetch-and-measure script and an extraction builder under `medford_walk/` (or `medford/photo/`), each with a `--check` mode. Changes to `medford_walk/fronts.py` and the Walk's front renderer to read the layer.
- **New data.** `data/medford/photo/facades.csv`, a `LICENSE` and `README.md` beside it, and register rows in `data/medford/source-dates.d/photo.csv`.
- **Raw files.** Photos are fetched to a temporary folder outside the repository, read once and deleted. API responses kept under `sources/medford/imagery/` (git-ignored) hold ids, positions and dates only.
- **Secrets.** The Mapillary token stays in a file outside the repository and is read from the environment. It is never committed, logged or sent anywhere but Mapillary.
- **Compute.** Extraction runs a vision model over photos. Where it runs (the DGX Spark or a paid outside service) is the owner's decision in design.md.
- **Viewer.** Medford Walk Illustrated fronts, the inspector and the sources panel.
- **Cambridge.** Untouched. Cambridge outputs stay byte-identical.
