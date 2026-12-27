# Critique r2: street life and transit

Piece judged: signals, lamps, poles and wires, signs, parked and moving vehicles, people, buses, trains, street furniture.
FIRST = Cambridge walk (`walk.html`). SECOND = Medford walk (`medford/walk/`). Both served at http://127.0.0.1:8791/.
Taken 2026-12-27 in headless Chrome (playwright-core, Metal ANGLE), 1400x900 and 390x844 touch. All screenshots are in `/tmp/gauntlet/critique-r2/life/` (raw frames in `life/raw/`, blind pairs in `life/pairs/` with `pairs/key.txt`).

## Verdicts

| Matched pair | Verdict | Why (what is visible) |
| --- | --- | --- |
| Commercial square, desktop: Central Square vs Medford Square opening view (still, walked, turned, 4-heading sweep) | **FIRST WINS** (clearly) | In blind pair `comm-desk-1still`, B (Central) has mast-arm signals with street-name blades, ped heads, a T sign, lamps, bins, a parked bike, painted bike lanes and traffic in both directions. A (Medford Square) has no signals, no lamps, no poles and no wires. It has one bus-stop post, a few cars and a clump of three overlapping walkers. The 4-heading sweep (`med-square-sweep-sheet.png`) is the same in every direction: a crosswalked four-way with no signal or lamp, and no bins, benches, racks, hydrants or meters along the frontage. Central's sweep (`cam-central-turn-sheet.png`) has signals, lamps, bins, a bike rack with a bike, a T headhouse and people in every heading. |
| Commercial square, phone | **FIRST WINS** | `pairs/comm-phone-sheet.png`: Central's phone opening view shows signals, the T sign and lane paint. The Medford Square phone view faces a shopfront: almost empty, with one bus-stop post and a few people. |
| Secondary shop street: Salem Street vs Central | **FIRST WINS** (narrower) | `med-salem-desk-sheet.png` is the second page's best street-life view. It has a mast-arm signal with a "Salem St" blade, a ped head, a hydrant, a bench, a bin, a parking-meter post, people and a distant bus. It still has no street lamps, and the furniture is thin next to Central. |
| Residential, desktop: Norfolk St vs Vine Street | **SECOND WINS** | In blind pair `res-desk-1still`, A (Vine) has timber utility poles with crossarms, sagging wires running pole to pole, cobra-head lights, a parked car and a car further off. B (Norfolk) has one lamp, no cars, no people and no wires. Close-up: `z-med-vine-pole.png`. Wellington (`med-wellington-desk-sheet.png`) has the same wires and parked cars. |
| Residential, phone | **SECOND WINS** | `pairs/res-phone-sheet.png`: Vine shows poles, wires and cars; Norfolk shows an empty street. |
| Transit (buses and trains) | **TIE** | The second page shows trains at its stations: a purple commuter consist at West Medford and Medford/Tufts, and an Orange Line set at Wellington (`med-trains-desk-sheet.png`). It also shows buses on route. The first page showed no trains or buses in any of my views (its trains are live MBTA positions, and none came into view at Porter, `cam-porter-sheet.png`). But the second page's trains glide over lawn and a parking lot with no rails, ballast or platform, and the cars kink apart (see below). What the second page gains by showing trains at all, it loses by how they look. |
| Feel | **TIE** | Both hold vsync: frame median 16.7 ms still and walking, 95th percentile 16.7 to 16.8 ms. The worst hitch while walking on desktop was 133 to 217 ms in both (Cambridge 133/217, Medford 117 to 217). On phone it was 17 ms for Cambridge and 17 to 33 ms for Medford. Medford is ready sooner (first frame 0.64 to 0.98 s against 1.6 to 2.3 s), but it reaches settled in 1.7 to 3.0 s, the same as Cambridge's 1.7 to 2.4 s. Clicking a car, bus or person does nothing special in either page: the click goes through to the building behind. |

**Overall: FIRST WINS.** The second page wins ordinary residential streets, because its poles, wires and parked cars beat an empty Norfolk St. But the commercial square is the first impression and the place this piece matters most, and Medford Square has almost no street furniture at all. Its trains look broken next to anything else on the page.

## Biggest remaining gap

**Medford Square (the opening view) has no street infrastructure.** There are no traffic signals at its crosswalked four-way, no street lamps, no poles or wires, and almost no furniture along the shop frontage: no bins, benches, bike racks, hydrants or meters. It looks like a quiet back road, not a town centre. Salem Street already shows the second page can draw signals, a hydrant and a bench, so the opening square, and every commercial frontage, needs at least that density. Every signalised intersection needs signals, with street-name blades on the arm. Lamps need to line the commercial sidewalks at a regular spacing (none are visible on High Street or Salem Street, though Vine has cobra-heads on its poles). The frontage needs bins, benches and bike racks, plus people spread along it rather than in one clump. Commercial squares must look at least as furnished as Central from every heading.
Screens: `raw/med-square-desk-1still.png`, `med-square-sweep-sheet.png`, `pairs/comm-phone-sheet.png`, against `raw/cam-central-desk-1still.png` and `cam-central-turn-sheet.png`.

## Further gaps, largest first

1. **Trains run on bare ground, and the consists break apart.** At Wellington an Orange Line set slides across an asphalt lot. At West Medford a commuter locomotive crosses lawn. At Medford/Tufts the bi-level cars sit at an angle to one another, with a wide gap between them. None of them has rails, ties, ballast or a platform, and the station marker is a lone purple post in a field. A train needs at least a track bed under it, and coupled cars must stay coupled through curves. Screens: `med-trains-desk-sheet.png`, `raw/med-medfordtufts-stn-desk-train0-d25.png`, `raw/med-wellington-stn-desk-train0-d35.png`, `raw/med-medfordtufts-stn-desk-train1-d17.png`.
2. **Vehicles pull up to, and into, the camera.** The opening views stand the walker on the road centreline. A car sits stalled head-on just ahead on High Street (`raw/med-square-desk-3walked.png`, `raw/med-square-desk-click0.png`). On Vine Street a box truck stops inside the viewer, and its cab shatters into long red spikes (`z-med-vine-truck.png`, `raw/med-vine-sweep-desk-h2.png`, `h3`). Start views need to be on the sidewalk or on a crossing, and traffic must never enter the camera's space.
3. **People and car models are broken up close.** At the Medford Square opening, three walkers' bodies pass through each other (`z-med-square-people.png`). A grey car parked on High Street is missing its roof and glass, so it shows as an open frame (`z-med-square-cars-overlap.png`, from `raw/med-square-sweep-desk-h1.png`).
4. **Pedestrians are sparse and bunched in commercial places.** Central has single walkers spread along both sidewalks at every distance. Medford Square has one clump at the left kerb and a few distant figures, and the phone opening view shows almost none.

## Plainly broken or ugly in the second page (this piece)

- A flat patch of grass lies on the asphalt in the middle of High Street, with no kerb, in the opening view and every frame after it (`raw/med-square-desk-1still.png`, `raw/med-square-desk-5turnedR.png`).
- A box truck's cab breaks into spikes when it reaches the camera on Vine Street (`z-med-vine-truck.png`).
- A see-through car with no roof on High Street (`z-med-square-cars-overlap.png`).
- Three walkers interpenetrate (`z-med-square-people.png`).
- Train cars kink apart and float over grass and asphalt with no track (`med-trains-desk-sheet.png`).
- At Medford/Tufts there are stray flat purple and green polygons on the lawn near the station post (`raw/med-medfordtufts-stn-desk-train1-d17.png`).
- Outside my piece, but seen: at the West Medford place view, holding W for 4 s walks the camera through a wall into a building interior (`med-westmedford-desk-sheet.png`). I saw no transit at the West Medford or Wellington place views themselves. Trains show only once you go to the station points.

## Method notes

- Scripts are in `/tmp/gauntlet/critique-r2/scripts/`: `shoot.cjs` for the matched shots and frame timing while still and while walking, `sweep.cjs` and `camwait.cjs` for 4-heading sweeps, `trains.cjs` for waiting at stations and aiming at the nearest train, and `click.cjs` for the click tests. Metrics are in `life/raw/metrics-*.json`.
- Blind pairs were built with random A/B order. The key is in `pairs/key.txt`: comm-desk-1still A=Medford, B=Cambridge; res-desk-1still A=Medford, B=Cambridge. The page chrome identifies each city, so the blinding is weak.
- Unverified: I did not see the first page's live trains at all (MBTA live feed), so the transit tie compares Medford's trains against no trains, not against Cambridge's trains.
