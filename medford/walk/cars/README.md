# Cars of the Medford Walk

Added 2026-12-31. Edited 2026-12-31.

These are the fourteen cars of [Open Cars](https://github.com/qfennessy/open-cars), copied from its commit `0bf733c` and gzipped, otherwise unchanged. They are free for any use under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

They are generic shapes at ordinary sizes. No maker's car was traced, and none has a maker's name or badge. They were made with Mike C. Fletcher's [blender-vehicles](https://github.com/mcfletch/blender-vehicles), whose scripts have a separate GPL licence and are not here.

They are illustration. No car on the street is a record of a real one, and how often each kind appears is a guess (`share` in [open-cars.mjs](../src/open-cars.mjs)).

| File | Kind | Length | Triangles near | Triangles far |
| --- | --- | ---: | ---: | ---: |
| `city14` | Tiny city car | 3.62 m | 35,912 | 5,448 |
| `hatch16` | Compact hatchback | 4.24 m | 21,545 | 5,944 |
| `evhatch22` | Tall electric hatchback | 4.41 m | 21,943 | 6,910 |
| `sedan98` | Older four-door sedan | 4.76 m | 26,043 | 4,945 |
| `sedan18` | Midsize sedan | 4.89 m | 25,283 | 5,800 |
| `wagon15` | Station wagon | 4.82 m | 37,114 | 6,240 |
| `coupe19` | Two-door sports coupe | 4.79 m | 23,956 | 5,335 |
| `roadster95` | Small open two-seater | 3.97 m | 25,434 | 4,600 |
| `crossover21` | Compact crossover | 4.65 m | 38,488 | 7,094 |
| `suv20` | Large SUV | 5.22 m | 33,403 | 6,373 |
| `minivan22` | Minivan | 5.12 m | 29,247 | 7,409 |
| `pickup94` | Older two-door pickup | 5.15 m | 22,013 | 4,239 |
| `pickup22` | Crew cab pickup | 5.52 m | 29,127 | 5,924 |
| `van19` | Tall delivery van | 5.57 m | 28,549 | 4,671 |

`<name>.glb.gz` is for close by and `<name>.far.glb.gz` for the distance. The far files (1.1 MB together) load first. A near file (0.3 to 0.4 MB) loads when a car of that kind first comes close. They are gzipped here because the site sends a `.glb` as it is. The page unpacks them.

To change a car, change it in Open Cars and copy it: `gzip -9 -n -c sedan18.glb > sedan18.glb.gz`.
