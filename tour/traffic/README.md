# Modern Central Square traffic

These vehicle meshes are [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) exports of [Mike C. Fletcher’s blender-vehicles](https://github.com/mcfletch/blender-vehicles/tree/729850699941bc641c798d1437df8554d34609e1#licences). The upstream build scripts have a separate GPL license and are not included here.

| File | Generic vehicle | Length including bumpers | Wheelbase | Tire radius |
| --- | --- | ---: | ---: | ---: |
| evsedan24.glb | 2024 electric sedan | 4.28 m | 2.78 m | 0.4045 m |
| fastback24.glb | 2024 gasoline fastback | 4.29 m | 2.78 m | 0.4045 m |
| suv90.glb | Utility with updated lamps and trim | 4.73 m | 2.79 m | 0.3698 m |
| boxtruck75.glb | Box truck on a 1970s full-size van cab | 7.62 m | 4.57 m | 0.36 m |
| flatbed75.glb | Flatbed truck on the same cab and chassis | 7.62 m | 4.57 m | 0.36 m |
| sweeper75.glb | Street sweeper on the same cab and chassis | 7.62 m | 4.57 m | 0.36 m |
| garbage75.glb | Refuse truck (automated side loader) on the same cab and chassis | 7.62 m | 4.57 m | 0.36 m |
| fullvan75.glb | 1970s full-size cargo van | 5.10 m | 3.14 m | 0.36 m |

These are rounded measurements of the meshes. Vehicles, plates and timings are illustrative. No individual vehicle or traffic count was surveyed.

The models were exported locally with Blender 5.3.1 from the pinned source above. The fastback adapts the sedan shape with the generator’s gasoline, sport, alloy wheels, creased hood, bar handles and wide tail lamp options. The utility keeps the original 1990 silhouette and uses the generator’s 2021 details, blade lamps, rear light bar, painted bumpers, roof rails and alloy wheels.

For browser use, static parts were combined, unused dashboard details and textures removed, materials grouped, and geometry simplified and compressed with gltfpack 1.3 and EXT_meshopt_compression. Each car retains four independent wheel pivots. The tour adds front fittings, sill panels, drivers, tire surfaces, contact shading and wheel motion. Paint and glass use a simplified procedural street panorama for reflections. The three car GLBs can be embedded under their filenames without extensions in OC_ASSETS.

## Van and trucks

These five are drawn by the [Medford Walk](../../medford/walk/README.md) only, near the walker: the van among the cars, the trucks in place of its simple box truck, and the sweeper and the refuse truck, one of each at a time, moving slowly along the kerb. Neither parks. The refuse truck is out only on a collection day of the City of Medford's calendar ([waste.mjs](../../medford/walk/src/waste.mjs)).

`fullvan75.glb` is the upstream `fullvan75` (a mid-1970s American full-size cargo van) built unchanged from the same pinned source with Blender 5.2.1. Only the dashboard needles were removed and the parts regrouped, as for the cars.

`boxtruck75.glb`, `flatbed75.glb`, `sweeper75.glb` and `garbage75.glb` keep that van's cab, cut 0.36 m ahead of the middle of the van, just behind the cab doors. The load bay and its doors were removed. Everything behind the cab was made for Open Cambridge and is not from upstream:

- all four: frame rails, floor bearers, axle, drive shaft, fuel tank, battery box, exhaust, mud flaps, a step bumper, marker lamps, a rear plate and towing mirrors on the cab doors. The van's rear wheels were moved back 1.43 m and doubled.
- box truck: a 5.39 m cargo box 2.5 m wide and 3.5 m tall with corner posts, rails, panel seams and a six-slat roll-up door.
- flatbed: a plank deck with a headboard, stake sides and a tail board, carrying a strapped stack of lumber and two wrapped pallets.
- sweeper: a water tank behind the cab, a ribbed hopper with inspection doors and roof hatches, a gutter broom on an arm at each side, a main broom across the back under its hood, dust skirts, a conveyor housing and an amber beacon bar on the cab roof. It is painted public works yellow and carries no city's name or seal.
- refuse truck: an open-topped hopper behind the cab, a lift arm with its gripper stowed against the hopper on the kerb side (the right), a ribbed packer body, a taller top-hinged tailgate with its lift cylinders, conspicuity tape, and amber beacons on the cab roof and the tailgate. The Walk paints the body green, the arm and a band yellow and the cab white, with a blank white sign panel on each side: the colours of the green trucks the City's hauler shows on its residential page (https://www.wm.com/us/en/home/residential-waste-recycling-pickup, seen 2026-12-28), with no name, logo or lettering. Those trucks have a cab-over cab, three axles and a larger body; this one keeps the generic van cab and two axles of the other trucks, so it is a likeness in colour and kind only.

All four are generic, of no make, and 25 ft long like the simple truck they replace. No sweeper route or sweeping day was surveyed, and no refuse route or hour: the collection day is the only record the refuse truck follows.

Each file was then simplified to about 70,000 triangles and compressed with gltfpack 1.3 like the cars. Each keeps four wheel pivots; on the trucks each rear pivot turns both of its wheels. The Walk adds the driver, tire surfaces, plates, paint and contact shading.

### Liveries

The Walk takes its cars from [medford/walk/cars](../../medford/walk/cars/README.md). It still uses the vans and trucks of this folder.

The Walk paints some box trucks and vans in liveries drawn in the browser (`LIVERIES` in [cars.mjs](../../medford/walk/src/cars.mjs)): a colour scheme and a generic word such as FREIGHT LINES, PARCEL SERVICE, EXPRESS or DELIVERY. They suggest kinds of carrier. None is a real company's name, logo or trade dress, and no truck, van or delivery was surveyed.
