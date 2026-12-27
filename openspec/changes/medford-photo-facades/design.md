# Design

## Context

- `docs/medford/street-imagery.md` (task 1.4 of port-to-medford, checked 2026-12-27): Mapillary and KartaView images are CC BY-SA 4.0. KartaView had a photo within 200 m of 88 of 139 grid points in Medford, 1,031 photos seen, 757 of them from 2018. Mapillary coverage could not be measured: its tiles and API refuse requests without a registered token.
- Mapillary's terms state permission to derive data for OpenStreetMap. They do not state it for this project. That is not checked yet.
- The Walk keeps fact and illustration apart: Geometry shows only what a record gives, Illustrated adds drawn detail and says so.
- Round 4 building critique: blank shop glass, empty sign bands, bare flat roofs at the commercial square.

## Goals

- Illustrated fronts that match the real building in storeys, wall material, colour and shopfront where a recent photo shows it.
- Every photo-derived choice traceable to a photo page, a capture date and a license.
- No image data in the repository or the published site.

## Non-Goals

- Photorealism. Fronts stay drawn.
- Using photos as evidence that changes the map. That stays with `evidence/records` and `verify/`.

## Decisions

### 1. Observations, not pixels

Store only a short record per front. Colour is one of a fixed palette of about 24 named wall colours, not a sampled RGB value. Material is one of: brick, wood clapboard, vinyl or aluminium siding, stucco, stone, concrete, glass curtain wall, metal panel, unknown. Storeys visible is an integer or null. Roof form is flat, gable, hip, mansard, gambrel or unknown, and only where the photo shows the roof. Shopfront is yes, no or unknown.

Alternative considered: facade textures cut from photos. Rejected: stores people, plates and window interiors, makes the site large, and makes every wall a CC BY-SA image.

### 2. A separate share-alike layer with one switch

Reading attributes from a CC BY-SA photo may make the result adapted material. I treat it as adapted: the layer is CC BY-SA 4.0, lives only under `data/medford/photo/`, carries its own `LICENSE` and credit lines, and is never joined into `data/medford/` fact tables, `evidence/` or exports. A `--no-photo` build drops it and the Walk falls back to today's fronts. The check proves the fallback build is byte-identical to a build made before this change.

Alternative considered: treating colour and material as uncopyrightable facts and merging them into the building table. Rejected: the reading is unsettled and a wrong guess would be hard to undo.

### 3. Gate on terms and coverage before any extraction

Stage 1 answers three questions in `docs/medford/photo-facades-gate.md`, each with URL and check date:

1. Do Mapillary's developer terms allow deriving and publishing these attributes outside OpenStreetMap, with which attribution?
2. What share of Medford street length has a Mapillary photo within 25 m, by capture year?
3. What share of MassGIS structures have a street-facing edge within 40 m of a photo whose compass angle faces it?

The change stops at the gate if question 1 is no or unclear. In that case KartaView alone (CC BY-SA 4.0, "free to copy, distribute, transmit and adapt") may carry a reduced run if the owner chooses.

### 4. Matching a photo to a front

For each MassGIS structure, take its street-facing edges (the edges that face the nearest OSM street centreline with nothing between). A photo is a candidate for an edge when it is within 40 m, its compass angle points at the edge within the camera's field of view, and no other structure lies between. Keep at most the three newest candidates per edge. An edge with no candidate gets no record. Matching uses photo position and angle as the service reports them; a block where they are visibly wrong is flagged and skipped.

### 5. Extraction and where it runs

A vision model answers a fixed form for each candidate photo, told which part of the frame holds the target front. Two answers from different photos must agree for a value to be kept at confidence `agreed`; one photo alone gives `single`. Disagreement gives null.

**Open decision for the owner.** Where the model runs:

- **DGX Spark, open-weights vision model (recommended).** Photos never leave the owner's machines, no extra paid service, repeatable. Needs the host details and a model choice made in the sample stage.
- **A paid outside vision API.** Likely better answers, but sends other people's street photos to a third party and adds a paid service, which AGENTS.md forbids without permission.

### 6. Privacy

- Photos are fetched at the smallest size that still shows the front, held in a temporary folder outside the repository and deleted after each block.
- The form asks nothing about people, vehicles, plates, interiors or text. Sign lettering is never read from photos: shop names keep coming only from OpenStreetMap through the existing personal-name screen.
- No attempt to unblur or identify anyone (both services' terms and the project's rules).
- A record stores the photo page URL and capture date. It does not store the photographer's user name.

### 7. Age and conflict

Each record carries the capture date. A front whose newest photo is older than 2019 is marked `dated` and the inspector says so. Where the record disagrees with a fact table (for example storeys visible against LiDAR height, or shopfront against assessor Style), the fact table wins for anything Geometry shows, and the disagreement is written to a report for a human to look at. Nothing is resolved by the build.

### 8. What Illustrated mode does with it

`fronts.py` picks the front kind as now, then overrides wall material, palette colour, storey count of the drawn front (never the building height) and shopfront presence where a record with confidence `agreed` or `single` exists. The inspector line reads, for example: "Front drawn from a 2022 street photo (Mapillary, CC BY-SA 4.0)", with a link to the photo page and the Mapillary logo where their terms ask for it.

## Risks

- **Terms.** The gate may say no. Then the change ends with the coverage note only.
- **Thin or old coverage.** KartaView is mostly 2018. Fronts change. Mitigated by dates shown and the `dated` mark.
- **Wrong match.** A photo of the neighbour is read as this building. Mitigated by the two-photo agreement rule and the human-checked sample.
- **Share-alike spread.** The layer's license must not leak into other outputs. Mitigated by the separate folder, the switch and a check that no other output changes with the layer on.
- **Model error.** Stated as measured accuracy on the sample, not assumed.

## Stop rules

- The gate fails on terms.
- The human-checked sample block agrees with the extraction on fewer than 85 percent of non-null values.
- Any image file, crop or embedding is found under the repository or the built site.
- A build with the layer on changes any output outside the Walk's front data.
