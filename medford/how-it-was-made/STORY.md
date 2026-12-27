OpenMedford · a build log

# From a Slack message to a walkable 3D Medford in about 27 hours

On the morning of December 26 a friend shared Cambridge Vice Mayor
Burhan Azeem's open-source 3D model of Cambridge. By the next afternoon,
Medford had its own: an atlas, a parcel map, a tree finder, street and
transit maps, and a street-level Walk with storefronts, trees sized by
their recorded trunks, traffic, people and live MBTA buses. One human
set the direction. A coordinator agent planned. Dozens of worker agents
built, and separate critic agents judged the work against Cambridge,
round after round, overnight.

**179**commits on the port branch

**151k**lines added across 616 files

**17,942**MassGIS structures in the Walk

**10,151**City trees with species and trunk size

**4**overnight build-and-critique rounds

**6.5 h**from first box-only Walk to round 4

## The whole Walk story in 19 seconds

Same street, Medford Square on High Street, captured at the same size by
the same script after each step. The clock is Eastern time on December
27.

1:08 AM boxes on a blurred ground → 7:37 AM storefronts, real trees,
lamps, wires, traffic and a bus stop.

![First Walk](0-v1.jpg)

1:08 first Walk

![Walk v2](1-v2.jpg)

1:28 v2

![Foundation](2-foundation.jpg)

1:49 foundation

![Round 1](3-r1.jpg)

2:52 round 1

![Round 2](3-r2.jpg)

4:05 round 2

![Round 3](3-r3.jpg)

5:57 round 3

![Round 4](3-r4.jpg)

7:37 round 4

![The first Medford Walk: flat boxes, blob trees and a blurred
ground](0-v1.jpg)

**1:08 AM, first version.** Untextured boxes, blob trees, a smeared
ground texture, City layers painted in purple.

![Round 4 Medford Square: brick storefronts, lamps, wires, cars and a
bus stop](3-r4.jpg)

**7:37 AM, round 4.** Brick shopfronts with lettered signs, wooden
utility poles with wires, mast-arm signals, parked and moving cars,
people, a bus stop, cracked asphalt, clouds and one coherent sun.

## Play-by-play

All times Eastern. Commit times come from git; the morning comes from
Retrace, the screen history on my Mac.

### Friday, December 26

- 8:51 AM  
  Wendy posts the Open Cambridge link in the Appsembler alumni Slack.
- 11:33 AM  
  I open the Slack activity view. One minute later I'm on
  burhanazeem.github.io/open-cambridge.
- 11:36 to 11:49 AM  
  Down the rabbit hole: the Central Square walk, the bike mode, the
  atlas, a parcel page on Magazine Street, the Reddit thread
  ("ridiculously detailed new open source 3D model of Cambridge"), the
  GitHub repo and the project Discord.
- 11:59 AM  
  I draft a note to a local tech group: "Check out this new initiative
  from the mayor of Cambridge."
- 8:27 PM  
  **git clone.** First question to Claude: "what would it take to modify
  this but for Medford, MA instead of Cambridge, MA?"
- 10:00 PM  
  The port becomes an OpenSpec change with seven stages, run as an Orca
  swarm: Fable plans, Opus 5.5 workers build, each in its own worktree,
  reporting to one coordinator. An Excalidraw map of the whole system
  comes out of the same hour.
- 10:10 to 11:22 PM  
  **Stage 2: make the code city-agnostic.** Every Cambridge-specific
  value moves out of the shared scripts into `cities/cambridge.py`, one
  script per commit, with every Cambridge output checked byte-for-byte
  against a baseline. A new project check fails if a city value creeps
  back into shared code.
- 11:05 PM  
  **Stage 1: the Medford data audit lands** (more below). Nineteen
  sources registered with publisher, edition date, row counts and terms.
- 11:42 PM to 12:12 AM  
  Stage 3: the Medford profile, MassGIS parcels reprojected, the
  footprint table, building/parcel overlaps, City heights joined in, and
  the first offline Medford atlas.

### Saturday, December 27

- 12:24 to 12:46 AM  
  Parallel workers land the OSM street layers, sidewalk coverage, parks,
  the parcel map with shareable links, the City streetscape switch, Find
  a Tree, the MBTA transit page, USGS lidar terrain checked against NGS
  survey marks, and the Medford home page. Seven tools in 22 minutes.
- 1:08 AM  
  **The first Medford Walk.** Box structures and a geometry mode. It
  works, and it looks like 1998.
- 1:28 AM  
  Walk v2: kerbs, windows, wall collisions, signal posts, an overview
  map.
- ~1:30 AM  
  **The pivot: run a gauntlet loop.** Instead of one agent polishing,
  the Walk is split into six pieces (ground, buildings, light, trees,
  street life, feel). Each gets a builder. After each round, a fresh
  critic with no memory of the build compares Medford with Cambridge's
  Central Square, blind, in headless Chrome at desktop and phone size,
  and names the single biggest gap. That gap is the builder's next
  brief.
- 1:49 AM  
  Round 0, the foundation: the Walk is split into modules behind a thin
  shell, a real street section with kerbs, one sun with shadows, and a
  capture script that shoots 24 matched screenshots (5 Medford places ×
  illustrated/geometry × desktop/phone, plus Cambridge) for every
  critic.
- 2:04 to 2:52 AM  
  **Round 1.** Assessor style, storeys, year built and use steer each
  building's front. Branched trees from Cambridge's generator, sized by
  each City tree's recorded trunk diameter, crown shape by species.
  Signals with phases, lamps, utility poles, parked cars that keep clear
  of driveways. Paving materials, crosswalk bars, porches on
  three-deckers.
- 3:27 to 4:05 AM  
  **Round 2.** Tree crowns read from the 2021 USGS lidar. Shopfronts
  over taller ground floors. People on City sidewalks crossing at
  corners. A brick band inside wide sidewalks, kerb ramps, driveway
  aprons.
- 4:38 to 5:57 AM  
  **Round 3.** Shop rows of distinct storefront buildings with OSM-named
  sign boards. Lane paint from OSM lane tags. Matte asphalt with sealed
  cracks. A bluer sky. Walk follows the street's kinks.
- 6:26 to 7:37 AM  
  **Round 4.** Shop glass reflects the street opposite. Traffic arrives
  out of sight and passes the walker. Parked cars stand in the parking
  stalls the City has painted. Lamps light at dusk. Street and Rooftops
  views, a Bike pace, a light picker. Sign names screened so no personal
  names appear.
- 8:01 AM  
  From my phone over Tailscale: "If you know 509 Bow St is a bakery can
  you make it look like one?" The assessor style now picks the
  storefront kind where it names a trade.
- 9:15 AM  
  **Live MBTA.** An opt-in departures board, and the buses and trains on
  screen carry real route signs from the live MBTA feed.
- 9:32 AM  
  OpenSpec proposal: building fronts steered by Mapillary street photos.
  The terms gate runs at 10:27.
- 10:06 AM  
  A 2:21 narrated film of how it was made: ElevenLabs voice, an Epidemic
  Sound track, captured Walk footage.
- 1:01 to 1:10 PM  
  Upstream Cambridge merged in (it had moved on overnight), then the
  live-departures branch.
- Afternoon  
  **Deployed** to Cloudflare Pages at openmedford.pages.dev, minus the
  large Cambridge videos and the 2.9 GB of lidar tiles. Homepage
  redesign started, Walk first. Three scouting workers: Matterport HM3D
  (academic-only licence, so no), iPhone LiDAR interiors you can walk
  into through a front door (a working demo room), and robots trained in
  NVIDIA Isaac Lab on the DGX Spark walking Medford's sidewalks (a
  replay proof and an OpenSpec proposal at 3:11 PM).

## The quiet reason it looks this good: the data

The single biggest lever was not rendering code. It was handing the
agents the right records before they drew anything. Cambridge's Walk
already had a strong renderer; what made Medford's version believable is
that almost every illustrated thing is anchored to a real record.

| Source | What it gave | Where you see it |
|----|----|----|
| **MassGIS Building Structures** | 17,942 footprints | Every building in the Walk and atlas |
| **MassGIS Level 3 parcels + assessor table** | 14,823 parcels, 18,570 assessor rows: style, storeys, year built, use | Three-deckers get stacked porches, shops get storefronts, the bakery looks like a bakery |
| **City of Medford ArcGIS** (62 public services surveyed) | Heights on 15,215 structures; 11,775 sidewalk polygons; 23,478 paint lines (road, crosswalk, parking); 11,740 driveways; centerlines; parks; zoning | True building heights, sidewalks where they really are, crosswalk bars, parked cars in painted stalls, kerbs dropped at driveways |
| **City tree inventory** | 10,151 trees with species and trunk diameter | Each tree drawn at its recorded size and species habit; tap one for its record |
| **Owner-supplied planting lists** | Six City planting documents, 2020 to 2023, 343 rows | Young trees scaled to their trunk; Find a Tree |
| **USGS 3DEP 2021 lidar** | 18 point-cloud tiles (2.9 GB), bare-earth terrain | Hills, plus tree crowns where the City has no record |
| **OpenStreetMap** | 30,326 elements: streets, widths, lanes, crossings, signals, shop names | Lane paint, signals only where mapped, shop sign lettering |
| **MBTA GTFS + V3 API** | Routes, stops, live vehicles and predictions | Real buses and trains with route signs; departures board |
| **Assessor plan sheets** | 246 scanned sheets from the City's public Drive | Registered for the parcel map |
| **History** | Medford Public Library local history, 1854 and 1916 maps, zoning maps | Medford Square place study; zoning pilot proposal |

**Revelation**The City publishes far more than its website lets on. Its
ArcGIS account had 62 public services, including heights, every painted
line on the asphalt and a full tree inventory. Those three layers alone
account for most of the "how is this so detailed?" reaction.

**Rule that kept it honest**Fact and illustration stay separate.
Everything drawn without a record (wall materials, windows, people,
cars, clouds) is tagged as illustration and disappears in Geometry mode.
Some City layers, like the tree requests, water mains and the assessor's
owner data, were never fetched at all.

![Illustrated mode](3-r4.jpg)

**Illustrated.** Records plus labelled illustration.

![Geometry mode](r4-geometry.jpg)

**Geometry.** The same view with only what the records give.

## The gauntlet loop, and what the critics said

Each round, six builders worked in parallel worktrees, an integrator
merged them and rebuilt the bundle, and six fresh critics judged blind
A/B pairs against Cambridge. They were harsh on purpose. Most verdicts
in rounds 1 to 3 were "Cambridge wins". By round 4:

- **Light:** "SECOND WINS, narrowly, in the default daylight look.
  Medford's sun, cast shadows and wall shading now beat Cambridge at the
  matched places."
- **Feel:** "In the moment-to-moment feel, Medford now matches Cambridge
  and sometimes beats it: frame times are equal ... its collisions and
  search landing are better."
- **Street life, ground, buildings, trees:** Medford wins or ties on
  ordinary residential streets; Cambridge still wins at the busy
  commercial squares, which is where the loop was paused.

**Revelation**A builder grading its own work always thinks it's done. A
critic with no context, looking only at pixels next to the bar, finds
the one thing a visitor notices first. Separating the two roles is what
made the work converge overnight without me awake.

![Residential side street, round 1](resid-r1.jpg)

Residential side street, round 1.

![Residential side street, round 4](resid-r4.jpg)

Same street, round 4.

![Cambridge Central Square, the bar](cam-central.jpg)

**The bar:** Cambridge's Central Square walk.

![Medford Square round 4](3-r4.jpg)

**Medford Square** after round 4.

![A bakery storefront on Bow Street](bakery.jpg)

The bakery request from my phone: the assessor's trade picks the
storefront.

![Medford Square at dusk](dusk.jpg)

Blue hour: lamps light with pools of light, shop windows glow.

![Salem Street shops](salem-r4.jpg)

Salem Street shop block, round 4.

![Wellington](wellington-r4.jpg)

Wellington, round 4.

**Revelation**The buses are real. The MBTA publishes live vehicle
positions and predictions, and the opt-in board reads them in the
browser with no server of ours in between. Watching a real, live bus
roll through Medford is the moment the model stopped feeling like a
model.

## The film

2:21, made on December 27: ElevenLabs narration, Epidemic Sound music,
Walk footage captured by script.

## What made the pace possible

- **A plan before code.** OpenSpec turned "do Medford" into seven stages
  and 49 checkable tasks, so parallel workers never lost the thread.
- **Swarm, not a single agent.** Orca ran each worker in its own git
  worktree. Six builders worked at once each round; an integrator
  merged.
- **Hard rules that never bent.** Cambridge outputs stay byte-identical.
  Every check stays green. Never hand-edit a bundle. No personal data.
  No paid services. These let me sleep while it ran.
- **A measurable bar.** "As good as Central Square" plus a capture
  script meant every round was judged on the same pixels.
- **Human taste at the right moments.** Pause after round 4. Make the
  bench face the road. Make the bakery a bakery. Put the Walk first on
  the homepage.

## Where it goes next

openmedford.org custom domainWalk-first homepageFronts from street
photos (Mapillary)Walk inside: iPhone LiDAR roomsRobots trained in Isaac
Lab on the DGX SparkPer-town support as a pull request upstreamOne-block
zoning pilotLiDAR heights citywide

Built with Claude (Fable for planning, Opus 5.5 workers), Orca, OpenSpec
and Retrace, on top of Burhan Azeem's Open Cambridge. Map data ©
OpenStreetMap contributors. Structures and parcels: MassGIS. City of
Medford GIS: reuse terms unconfirmed. Terrain: USGS 3DEP. Transit: MBTA.
Everything drawn without a record is illustration. Page compiled
December 27, 2026 from git history and the gauntlet capture folders.
