# Sidewalk coverage by street in Medford

Task 4.2 of the OpenSpec change `port-to-medford`. Built by `python3 -m medford_streets.coverage` from the registered OpenStreetMap extract `osm-medford-overpass-20261227` (data timestamp 2026-12-27T03:01:32Z, SHA-256 `d3853d89e7abc4ea`). The same numbers are in [sidewalk-coverage.csv](../../data/medford/osm/sidewalk-coverage.csv).

Map data (c) OpenStreetMap contributors, available under the Open Database License (ODbL) 1.0. https://www.openstreetmap.org/copyright

This page says where OpenStreetMap maps a sidewalk. It does not say where sidewalks exist. "Not mapped" means the extract holds no sidewalk for that street. A walk or a photograph is needed to know what is on the ground. The street map at [medford/streets/](../../medford/streets/) draws a sidewalk only where a sidewalk way is mapped. A street that is not mapped draws no sidewalk.

## Totals

| Group | Street names | Share of 671 |
| --- | ---: | ---: |
| Mapped by a sidewalk tag on the street | 171 | 25.5% |
| Mapped by a sidewalk way within 20 m | 380 | 56.6% |
| Mapped either way | 393 | 58.6% |
| Mapped both ways | 158 | |
| Every way tagged no sidewalk, and no sidewalk way near | 8 | 1.2% |
| Not mapped | 270 | 40.2% |

Every way of 10 names is tagged no sidewalk. For 2 of them a sidewalk way runs within 20 m, so they count as mapped by a way.

By length: the named streets total 230.9 km. Ways with any mapped sidewalk (tag or way test) total 155.8 km (67.5%). Sampled point by point, 84.0 km (36.4%) has a mapped sidewalk way within 20 m on at least one side.

These totals equal the Stage 1 count in [osm-coverage.md](osm-coverage.md#sidewalk-coverage-by-street-name), which used the same extract and method.

## Crossings and signals

The map draws 1,086 mapped crossing ways, 1,291 mapped crossing points and 125 mapped traffic signals, every one the extract holds (see [data/medford/osm/manifest.json](../../data/medford/osm/manifest.json)). Crossing ways and crossing points describe the same crossings two ways and are not added together. OpenStreetMap gives no count of the crossings or signals on the ground, so no share is claimed. A crossing or signal that is not mapped is not drawn.

## Method

1. Take street ways whose mean vertex lies inside the OpenStreetMap Medford boundary (relation 1931997). Keep trunk, primary, secondary, tertiary, unclassified, residential and living street ways and their links. Leave out motorways. Keep ways with a `name`. Group by exact name. A name is one street even when OpenStreetMap splits it into many ways.
2. **Tag test.** A name passes if any of its ways has `sidewalk`, `sidewalk:both`, `sidewalk:left` or `sidewalk:right` set to `both`, `left`, `right`, `yes` or `separate`.
3. **Way test.** Sample each street way every 5 m and skip 20 m at each end, so a cross street's sidewalk at a corner does not count. A sample passes if a segment of a mapped sidewalk way (`footway=sidewalk`) lies within 20 m. A name passes if any sample passes.
4. "Tagged no" means every way of the name says `no` or `none`. "Not mapped" means neither test passed and not every way says no.

Limits: a name shared by two separate streets is counted once. A sidewalk way within 20 m may belong to a parallel street. A street with a tag but no sidewalk way draws no sidewalk on the map, because the tag gives no position.

## By street

Columns: status, number of OpenStreetMap ways, street length in metres, length in metres within 20 m of a mapped sidewalk way, and ways whose tag says a sidewalk exists. Way ids are in the CSV.

| Street | Status | Ways | Length m | Near a sidewalk way m | Ways tagged yes |
| --- | --- | ---: | ---: | ---: | ---: |
| Abbott Street | not mapped | 1 | 132 | 0 | 0 |
| Adam Circle | not mapped | 1 | 99 | 0 | 0 |
| Adams Street | mapped: sidewalk way | 2 | 437 | 360 | 0 |
| Alan Dale Road | not mapped | 1 | 166 | 0 | 0 |
| Albion Street | mapped: tag and sidewalk way | 2 | 412 | 335 | 1 |
| Alden Lane | not mapped | 1 | 80 | 0 | 0 |
| Alexander Avenue | mapped: tag and sidewalk way | 1 | 503 | 465 | 1 |
| Alfred Street | mapped: tag and sidewalk way | 2 | 208 | 130 | 1 |
| Alfred Terrace | mapped: sidewalk way | 1 | 108 | 70 | 0 |
| Allen Court | mapped: sidewalk way | 1 | 89 | 10 | 0 |
| Allston Court | not mapped | 1 | 40 | 0 | 0 |
| Allston Street | mapped: sidewalk way | 2 | 772 | 50 | 0 |
| Allston Terrace | not mapped | 1 | 75 | 0 | 0 |
| Almont Court | mapped: sidewalk way | 1 | 51 | 10 | 0 |
| Almont Street | mapped: sidewalk way | 2 | 374 | 325 | 0 |
| Alto Drive | mapped: sidewalk way | 1 | 88 | 10 | 0 |
| Amaranth Avenue | mapped: sidewalk way | 4 | 316 | 220 | 0 |
| Amaranth Place | mapped: sidewalk way | 2 | 253 | 15 | 0 |
| Ames Street | not mapped | 2 | 297 | 0 | 0 |
| Andrews Street | not mapped | 1 | 407 | 0 | 0 |
| Apache Trail | not mapped | 1 | 185 | 0 | 0 |
| Aquavia Road | mapped: sidewalk way | 1 | 403 | 5 | 0 |
| Arden Road | not mapped | 1 | 122 | 0 | 0 |
| Arlington Street | mapped: sidewalk way | 4 | 1,313 | 585 | 0 |
| Ash Street | mapped: sidewalk way | 1 | 116 | 80 | 0 |
| Ashcroft Road | mapped: tag only | 2 | 746 | 0 | 1 |
| Ashland Place | not mapped | 1 | 73 | 0 | 0 |
| Ashland Street | mapped: tag and sidewalk way | 1 | 373 | 335 | 1 |
| Auburn Street | mapped: tag and sidewalk way | 3 | 590 | 495 | 3 |
| Austin Road | mapped: sidewalk way | 1 | 145 | 15 | 0 |
| Badger Road | mapped: sidewalk way | 1 | 364 | 20 | 0 |
| Bailey Street | not mapped | 1 | 167 | 0 | 0 |
| Barbara Lane | not mapped | 1 | 274 | 0 | 0 |
| Barnard Road | not mapped | 1 | 136 | 0 | 0 |
| Barrett Street | not mapped | 1 | 95 | 0 | 0 |
| Baxter Street | mapped: sidewalk way | 2 | 229 | 30 | 0 |
| Baxter Terrace | not mapped | 1 | 98 | 0 | 0 |
| Beech Street | not mapped | 1 | 69 | 0 | 0 |
| Belle Avenue | not mapped | 1 | 425 | 0 | 0 |
| Bellevue Street | mapped: tag and sidewalk way | 1 | 117 | 80 | 1 |
| Bellevue Terrace | mapped: sidewalk way | 1 | 46 | 10 | 0 |
| Benham Street | mapped: tag and sidewalk way | 1 | 201 | 160 | 1 |
| Benjamin Circle | not mapped | 1 | 86 | 0 | 0 |
| Benmor Street | not mapped | 1 | 182 | 0 | 0 |
| Bennett Place | not mapped | 1 | 45 | 0 | 0 |
| Bennett Street | mapped: sidewalk way | 1 | 89 | 10 | 0 |
| Benton Road | mapped: tag and sidewalk way | 1 | 87 | 50 | 1 |
| Berwick Road | mapped: tag and sidewalk way | 1 | 89 | 50 | 1 |
| Billings Avenue | mapped: tag and sidewalk way | 2 | 399 | 325 | 2 |
| Blaisdell Road | not mapped | 1 | 98 | 0 | 0 |
| Blake Street | not mapped | 1 | 124 | 0 | 0 |
| Blakely Road | not mapped | 1 | 338 | 0 | 0 |
| Bonner Avenue | mapped: tag and sidewalk way | 3 | 526 | 410 | 2 |
| Boston Avenue | mapped: tag and sidewalk way | 8 | 2,387 | 1,975 | 4 |
| Bow Street | mapped: tag and sidewalk way | 2 | 615 | 540 | 1 |
| Bowdoin Street | mapped: tag and sidewalk way | 1 | 494 | 455 | 1 |
| Bowen Avenue | mapped: tag and sidewalk way | 2 | 422 | 375 | 1 |
| Bowen Street | not mapped | 1 | 68 | 0 | 0 |
| Bower Street | mapped: sidewalk way | 1 | 371 | 155 | 0 |
| Boylston Terrace | not mapped | 1 | 49 | 0 | 0 |
| Boynton Road | mapped: sidewalk way | 1 | 220 | 10 | 0 |
| Brackett Street | not mapped | 1 | 164 | 0 | 0 |
| Bradbury Avenue | mapped: sidewalk way | 2 | 570 | 190 | 0 |
| Bradford Avenue | mapped: tag and sidewalk way | 1 | 88 | 50 | 1 |
| Bradlee Road | mapped: tag and sidewalk way | 3 | 363 | 5 | 3 |
| Bradshaw Street | not mapped | 1 | 322 | 0 | 0 |
| Braemore Road | mapped: tag and sidewalk way | 1 | 100 | 60 | 1 |
| Brainard Avenue | mapped: sidewalk way | 3 | 317 | 15 | 0 |
| Brewster Road | not mapped | 1 | 291 | 0 | 0 |
| Bristol Road | mapped: tag and sidewalk way | 1 | 231 | 190 | 1 |
| Brogan Road | mapped: tag and sidewalk way | 1 | 278 | 240 | 1 |
| Brookings Street | mapped: tag and sidewalk way | 1 | 627 | 585 | 1 |
| Brooks Lane | mapped: tag and sidewalk way | 1 | 70 | 10 | 1 |
| Brooks Park | mapped: sidewalk way | 1 | 242 | 205 | 0 |
| Brooks Street | mapped: sidewalk way | 3 | 1,041 | 5 | 0 |
| Brookside Parkway | mapped: tag and sidewalk way | 4 | 706 | 205 | 3 |
| Burbank Road | mapped: sidewalk way | 1 | 180 | 10 | 0 |
| Burget Avenue | mapped: tag and sidewalk way | 2 | 527 | 450 | 2 |
| Burnside Street | not mapped | 1 | 272 | 0 | 0 |
| Bussell Road | not mapped | 2 | 393 | 0 | 0 |
| Butler Street | not mapped | 1 | 130 | 0 | 0 |
| Buzzells Lane | mapped: sidewalk way | 2 | 309 | 190 | 0 |
| Cabot Road | mapped: sidewalk way | 1 | 149 | 110 | 0 |
| Canal Street | mapped: sidewalk way | 3 | 380 | 5 | 0 |
| Capen Street | mapped: sidewalk way | 1 | 679 | 640 | 0 |
| Capen Street East | mapped: sidewalk way | 1 | 277 | 240 | 0 |
| Carberry Street | not mapped | 2 | 142 | 0 | 0 |
| Carney Street | not mapped | 1 | 143 | 0 | 0 |
| Carolina Street | not mapped | 1 | 262 | 0 | 0 |
| Cedar Cliff Terrace | mapped: sidewalk way | 2 | 90 | 5 | 0 |
| Cedar Road | mapped: sidewalk way | 5 | 419 | 15 | 0 |
| Cedar Road North | mapped: tag only | 5 | 462 | 0 | 1 |
| Central Avenue | mapped: sidewalk way | 4 | 1,065 | 500 | 0 |
| Century Street | mapped: sidewalk way | 3 | 372 | 10 | 0 |
| Century Street Extension | mapped: sidewalk way | 1 | 292 | 30 | 0 |
| Chandler Road | not mapped | 2 | 468 | 0 | 0 |
| Chardon Road | mapped: sidewalk way | 1 | 148 | 10 | 0 |
| Charlemont Road | not mapped | 1 | 129 | 0 | 0 |
| Charles Street | not mapped | 1 | 41 | 0 | 0 |
| Charlton Street | mapped: sidewalk way | 1 | 73 | 35 | 0 |
| Charnwood Road | mapped: tag and sidewalk way | 1 | 277 | 240 | 1 |
| Cherry Court | not mapped | 1 | 30 | 0 | 0 |
| Cherry Street | mapped: tag and sidewalk way | 2 | 308 | 260 | 1 |
| Chester Avenue | mapped: tag and sidewalk way | 1 | 334 | 295 | 1 |
| Chestnut Street | not mapped | 1 | 132 | 0 | 0 |
| Chipman Street | not mapped | 1 | 269 | 0 | 0 |
| Circuit Road | not mapped | 1 | 411 | 0 | 0 |
| Circuit Street | mapped: tag and sidewalk way | 1 | 295 | 5 | 1 |
| City Hall Mall | mapped: tag and sidewalk way | 5 | 204 | 30 | 5 |
| Clark Street | mapped: tag and sidewalk way | 1 | 324 | 285 | 1 |
| Clayton Avenue | mapped: sidewalk way | 1 | 215 | 175 | 0 |
| Clematis Road | not mapped | 1 | 271 | 0 | 0 |
| Cleveland Street | not mapped | 1 | 262 | 0 | 0 |
| Clewley Road | mapped: sidewalk way | 1 | 396 | 20 | 0 |
| Clifton Street | not mapped | 1 | 84 | 0 | 0 |
| Clippership Drive | mapped: tag and sidewalk way | 6 | 720 | 490 | 6 |
| Cobb Street | not mapped | 1 | 193 | 0 | 0 |
| Codding Avenue | mapped: sidewalk way | 1 | 76 | 10 | 0 |
| Colby Street | mapped: tag and sidewalk way | 2 | 211 | 135 | 2 |
| College Avenue | mapped: tag and sidewalk way | 8 | 1,083 | 805 | 6 |
| Collings Circle | not mapped | 1 | 57 | 0 | 0 |
| Columbia Road | mapped: tag and sidewalk way | 1 | 169 | 130 | 1 |
| Commercial Street | mapped: sidewalk way | 5 | 791 | 245 | 0 |
| Congress Avenue | mapped: sidewalk way | 1 | 107 | 70 | 0 |
| Constitution Way | mapped: sidewalk way | 4 | 465 | 110 | 0 |
| Cook Circle | not mapped | 1 | 118 | 0 | 0 |
| Coolidge Road | not mapped | 1 | 214 | 0 | 0 |
| Corey Street | mapped: tag and sidewalk way | 1 | 140 | 100 | 1 |
| Corinne Road | not mapped | 1 | 193 | 0 | 0 |
| Cottage Street | not mapped | 1 | 178 | 0 | 0 |
| Cotting Street | mapped: tag and sidewalk way | 1 | 415 | 375 | 1 |
| Court Street | mapped: tag and sidewalk way | 2 | 413 | 335 | 2 |
| Craddock Avenue | not mapped | 1 | 413 | 0 | 0 |
| Crane Street | not mapped | 1 | 32 | 0 | 0 |
| Crescent Street | mapped: tag and sidewalk way | 1 | 135 | 15 | 1 |
| Crest Road | not mapped | 1 | 73 | 0 | 0 |
| Crocker Road | not mapped | 1 | 233 | 0 | 0 |
| Cross Street | mapped: sidewalk way | 1 | 139 | 100 | 0 |
| Crowley Road | mapped: sidewalk way | 1 | 68 | 5 | 0 |
| Cudworth Street | mapped: sidewalk way | 1 | 95 | 10 | 0 |
| Cummings Street | not mapped | 1 | 174 | 0 | 0 |
| Curtis Street | mapped: sidewalk way | 1 | 181 | 60 | 0 |
| Cushing Street | not mapped | 1 | 353 | 0 | 0 |
| Cypress Road | mapped: sidewalk way | 1 | 85 | 10 | 0 |
| Daly Road | mapped: tag and sidewalk way | 2 | 266 | 215 | 1 |
| Damon Road | not mapped | 3 | 454 | 0 | 0 |
| Daniels Street | mapped: sidewalk way | 1 | 166 | 130 | 0 |
| Dartmouth Street | mapped: sidewalk way | 1 | 309 | 270 | 0 |
| Dearborn Street | mapped: tag and sidewalk way | 1 | 284 | 245 | 1 |
| Dell Avenue | not mapped | 2 | 81 | 0 | 0 |
| Dexter Street | mapped: tag and sidewalk way | 2 | 466 | 385 | 2 |
| Dianne Road | mapped: sidewalk way | 1 | 187 | 25 | 0 |
| Doane Road | not mapped | 1 | 106 | 0 | 0 |
| Doble Avenue | mapped: sidewalk way | 1 | 85 | 45 | 0 |
| Doonan Street | not mapped | 3 | 1,025 | 0 | 0 |
| Douglas Road | mapped: tag and sidewalk way | 1 | 272 | 235 | 1 |
| Dover Street | not mapped | 1 | 417 | 0 | 0 |
| Draper Street | not mapped | 1 | 167 | 0 | 0 |
| Dudley Street | mapped: sidewalk way | 1 | 535 | 285 | 0 |
| Dunbar Avenue | not mapped | 1 | 148 | 0 | 0 |
| Dutton Circle | mapped: sidewalk way | 2 | 111 | 5 | 0 |
| Dwyer Circle | mapped: tag and sidewalk way | 1 | 174 | 135 | 1 |
| Earhart Landing | mapped: sidewalk way | 2 | 199 | 120 | 0 |
| Earl Avenue | not mapped | 1 | 110 | 0 | 0 |
| Earl Avenue Terrace | not mapped | 1 | 51 | 0 | 0 |
| Early Avenue | not mapped | 1 | 161 | 0 | 0 |
| East Albion Street | mapped: sidewalk way | 2 | 459 | 110 | 0 |
| East Border Circle | not mapped | 1 | 172 | 0 | 0 |
| East Border Road | not mapped | 1 | 492 | 0 | 0 |
| East Transit Way | mapped: sidewalk way | 3 | 103 | 35 | 0 |
| Eastman Street | mapped: sidewalk way | 1 | 90 | 10 | 0 |
| Edison Avenue | mapped: sidewalk way | 2 | 121 | 45 | 0 |
| Edward Place | not mapped | 1 | 34 | 0 | 0 |
| Edward Street | mapped: tag and sidewalk way | 2 | 468 | 395 | 2 |
| Eliot Street | mapped: tag and sidewalk way | 1 | 233 | 195 | 1 |
| Ellis Avenue | mapped: tag and sidewalk way | 1 | 131 | 95 | 1 |
| Ellsworth Street | not mapped | 1 | 244 | 0 | 0 |
| Elm Street | mapped: sidewalk way | 9 | 1,100 | 590 | 0 |
| Elsmere Terrace | not mapped | 1 | 34 | 0 | 0 |
| Emerald Street | not mapped | 1 | 377 | 0 | 0 |
| Emerson Street | mapped: tag and sidewalk way | 2 | 203 | 130 | 2 |
| Emery Street | mapped: sidewalk way | 1 | 284 | 245 | 0 |
| Emile Circle | not mapped | 1 | 60 | 0 | 0 |
| Englehutt Road | not mapped | 1 | 242 | 0 | 0 |
| Essex Street | mapped: sidewalk way | 1 | 301 | 105 | 0 |
| Eugene Road | not mapped | 1 | 61 | 0 | 0 |
| Evans Street | not mapped | 1 | 264 | 0 | 0 |
| Everett Street | mapped: tag and sidewalk way | 1 | 260 | 220 | 1 |
| Everlyn Avenue | not mapped | 1 | 112 | 0 | 0 |
| Exchange Avenue | mapped: sidewalk way | 1 | 231 | 195 | 0 |
| Exeter Street | tagged no sidewalk | 2 | 202 | 0 | 0 |
| Fairfield Street | mapped: sidewalk way | 1 | 383 | 60 | 0 |
| Fairmount Street | mapped: sidewalk way | 1 | 110 | 75 | 0 |
| Farragut Avenue | not mapped | 1 | 324 | 0 | 0 |
| Farview Road | not mapped | 1 | 75 | 0 | 0 |
| Fells Avenue | not mapped | 3 | 674 | 0 | 0 |
| Fells Avenue Terrace | not mapped | 2 | 250 | 0 | 0 |
| Fellsview Avenue | not mapped | 1 | 170 | 0 | 0 |
| Fellsway | mapped: tag and sidewalk way | 28 | 4,141 | 3,225 | 24 |
| Fellsway West | mapped: tag and sidewalk way | 24 | 6,368 | 3,830 | 14 |
| Fellswood Circle | not mapped | 1 | 58 | 0 | 0 |
| Fern Road | mapped: sidewalk way | 3 | 550 | 280 | 0 |
| Fifth Street | mapped: tag and sidewalk way | 1 | 254 | 10 | 1 |
| First Street | not mapped | 2 | 571 | 0 | 0 |
| Fleming Street | mapped: sidewalk way | 1 | 103 | 65 | 0 |
| Florence Avenue | not mapped | 1 | 79 | 0 | 0 |
| Florence Street | mapped: sidewalk way | 1 | 170 | 130 | 0 |
| Forest Street | mapped: tag and sidewalk way | 12 | 1,355 | 810 | 11 |
| Foss Street | mapped: sidewalk way | 1 | 299 | 10 | 0 |
| Foster Court | not mapped | 1 | 308 | 0 | 0 |
| Fountain Court | mapped: sidewalk way | 1 | 40 | 5 | 0 |
| Fountain Street | mapped: tag and sidewalk way | 4 | 493 | 355 | 1 |
| Fountain Street Connector | mapped: sidewalk way | 2 | 309 | 60 | 0 |
| Fountain Terrace | not mapped | 1 | 17 | 0 | 0 |
| Fourth Street | mapped: tag and sidewalk way | 5 | 876 | 160 | 2 |
| Franklin Avenue | not mapped | 1 | 173 | 0 | 0 |
| Franklin Street | mapped: sidewalk way | 1 | 247 | 55 | 0 |
| Frederick Avenue | mapped: tag and sidewalk way | 1 | 388 | 350 | 1 |
| Freedom Way | mapped: sidewalk way | 9 | 1,175 | 365 | 0 |
| Frye Road | not mapped | 1 | 124 | 0 | 0 |
| Fulbright Street | mapped: sidewalk way | 2 | 332 | 30 | 0 |
| Fulton Spring Road | mapped: sidewalk way | 2 | 569 | 35 | 0 |
| Fulton Street | mapped: tag and sidewalk way | 11 | 2,792 | 760 | 4 |
| Garden Street | mapped: sidewalk way | 1 | 131 | 45 | 0 |
| Garfield Avenue | not mapped | 1 | 307 | 0 | 0 |
| Gaston Street | not mapped | 4 | 901 | 0 | 0 |
| George P Hassett Drive | mapped: sidewalk way | 1 | 57 | 20 | 0 |
| George Street | mapped: tag and sidewalk way | 4 | 841 | 690 | 4 |
| Gibson Circle | not mapped | 1 | 200 | 0 | 0 |
| Gibson Street | mapped: sidewalk way | 2 | 396 | 85 | 0 |
| Gilson Avenue | not mapped | 1 | 61 | 0 | 0 |
| Gleason Street | not mapped | 1 | 276 | 0 | 0 |
| Glenwood Avenue | not mapped | 1 | 129 | 0 | 0 |
| Golden Avenue | mapped: tag and sidewalk way | 1 | 452 | 415 | 1 |
| Golden Court | not mapped | 1 | 32 | 0 | 0 |
| Goldsmith Avenue | mapped: tag and sidewalk way | 1 | 168 | 130 | 1 |
| Gordon Road | mapped: sidewalk way | 1 | 141 | 5 | 0 |
| Gorham Road | mapped: sidewalk way | 1 | 179 | 15 | 0 |
| Gourley Road | mapped: tag and sidewalk way | 1 | 290 | 250 | 1 |
| Governors Avenue | mapped: tag and sidewalk way | 10 | 2,688 | 1,240 | 10 |
| Grace Road | mapped: tag only | 1 | 236 | 0 | 1 |
| Grand View Avenue | not mapped | 1 | 227 | 0 | 0 |
| Granite Road | not mapped | 1 | 121 | 0 | 0 |
| Grant Avenue | mapped: tag and sidewalk way | 3 | 968 | 470 | 1 |
| Granville Avenue | mapped: tag and sidewalk way | 2 | 170 | 85 | 1 |
| Green Road | not mapped | 1 | 99 | 0 | 0 |
| Greenhalge Street | not mapped | 1 | 151 | 0 | 0 |
| Greenleaf Avenue | mapped: tag and sidewalk way | 2 | 404 | 330 | 2 |
| Greenwood Street | not mapped | 1 | 53 | 0 | 0 |
| Grove Street | mapped: tag and sidewalk way | 10 | 1,905 | 250 | 6 |
| Grover Road | not mapped | 3 | 492 | 0 | 0 |
| Grover Road Extension | not mapped | 1 | 115 | 0 | 0 |
| Guild Street | not mapped | 1 | 178 | 0 | 0 |
| Hadley Place | mapped: tag and sidewalk way | 2 | 173 | 100 | 2 |
| Hadley Street | mapped: sidewalk way | 1 | 107 | 10 | 0 |
| Haines Street | not mapped | 1 | 220 | 0 | 0 |
| Hale Avenue | mapped: tag and sidewalk way | 1 | 107 | 70 | 1 |
| Hall Avenue | mapped: sidewalk way | 1 | 243 | 25 | 0 |
| Hall Street | not mapped | 1 | 294 | 0 | 0 |
| Hamilton Street | mapped: sidewalk way | 1 | 197 | 160 | 0 |
| Hamlin Avenue | not mapped | 1 | 163 | 0 | 0 |
| Hammond Place | not mapped | 1 | 80 | 0 | 0 |
| Hancock Avenue | mapped: tag and sidewalk way | 2 | 277 | 200 | 2 |
| Hancock Avenue Extension | mapped: sidewalk way | 1 | 50 | 15 | 0 |
| Hancock Court | mapped: sidewalk way | 1 | 187 | 20 | 0 |
| Hancock Street | mapped: tag and sidewalk way | 1 | 344 | 305 | 1 |
| Harold Street | mapped: sidewalk way | 1 | 98 | 60 | 0 |
| Harris Road | mapped: sidewalk way | 1 | 183 | 145 | 0 |
| Harrison Street | not mapped | 2 | 145 | 0 | 0 |
| Harvard Avenue | mapped: tag and sidewalk way | 5 | 773 | 270 | 1 |
| Harvard Street | mapped: tag and sidewalk way | 3 | 1,031 | 920 | 3 |
| Harvard Terrace | mapped: tag and sidewalk way | 1 | 89 | 50 | 1 |
| Hastings Lane | mapped: sidewalk way | 3 | 317 | 85 | 0 |
| Hatch Road | not mapped | 1 | 171 | 0 | 0 |
| Hatch Street | not mapped | 1 | 65 | 0 | 0 |
| Hawthorn Street | mapped: sidewalk way | 1 | 124 | 5 | 0 |
| Headland Way | not mapped | 1 | 305 | 0 | 0 |
| Held Circle | not mapped | 1 | 65 | 0 | 0 |
| Henley Street | not mapped | 1 | 119 | 0 | 0 |
| Henry Street | mapped: tag and sidewalk way | 1 | 180 | 140 | 1 |
| Hickory Avenue | not mapped | 1 | 211 | 0 | 0 |
| Hicks Avenue | mapped: tag and sidewalk way | 5 | 558 | 160 | 2 |
| Higgins Avenue | mapped: tag and sidewalk way | 1 | 108 | 70 | 1 |
| High Street | mapped: tag and sidewalk way | 20 | 2,894 | 1,860 | 11 |
| Highland Avenue | mapped: tag and sidewalk way | 8 | 929 | 160 | 4 |
| Highland Terrace | not mapped | 1 | 96 | 0 | 0 |
| Hillcroft Park | not mapped | 1 | 120 | 0 | 0 |
| Hillsboro Road | not mapped | 1 | 146 | 0 | 0 |
| Hillsdale Road | mapped: sidewalk way | 2 | 356 | 280 | 0 |
| Hillside Avenue | mapped: sidewalk way | 1 | 172 | 10 | 0 |
| Hinsdale Street | mapped: tag and sidewalk way | 1 | 78 | 40 | 1 |
| Hobbs Road | not mapped | 1 | 69 | 0 | 0 |
| Holmes Road | mapped: tag only | 3 | 129 | 0 | 1 |
| Holton Street | mapped: sidewalk way | 1 | 308 | 40 | 0 |
| Homer Circle | not mapped | 1 | 71 | 0 | 0 |
| Hooker Street | mapped: sidewalk way | 1 | 152 | 70 | 0 |
| Horne Avenue | not mapped | 2 | 268 | 0 | 0 |
| Howard Road | not mapped | 1 | 220 | 0 | 0 |
| Howland Circle | tagged no sidewalk | 1 | 39 | 0 | 0 |
| Hume Avenue | mapped: tag and sidewalk way | 2 | 368 | 290 | 2 |
| Hunewill Avenue | not mapped | 1 | 283 | 0 | 0 |
| Hurlcroft Avenue | not mapped | 1 | 199 | 0 | 0 |
| Hutchins Road | not mapped | 1 | 342 | 0 | 0 |
| Intervale Avenue | tagged no sidewalk | 1 | 119 | 0 | 0 |
| Irving Street | not mapped | 2 | 355 | 0 | 0 |
| Ivy Road | mapped: sidewalk way | 1 | 68 | 10 | 0 |
| Jackson Road | not mapped | 1 | 257 | 0 | 0 |
| James Street | mapped: sidewalk way | 1 | 295 | 35 | 0 |
| Jeremiah Circle | mapped: tag only | 1 | 117 | 0 | 1 |
| Jerome Street | mapped: sidewalk way | 1 | 904 | 255 | 0 |
| Joan Road | not mapped | 1 | 34 | 0 | 0 |
| Johnson Avenue | mapped: sidewalk way | 1 | 371 | 40 | 0 |
| Joseph Street | mapped: tag and sidewalk way | 1 | 250 | 210 | 1 |
| Josephine Road | mapped: tag only | 1 | 158 | 0 | 1 |
| Joyce Road | not mapped | 1 | 120 | 0 | 0 |
| Judkins Road | not mapped | 1 | 261 | 0 | 0 |
| Keith Road | not mapped | 1 | 166 | 0 | 0 |
| Kenmere Road | mapped: sidewalk way | 1 | 261 | 220 | 0 |
| Kenway Street | mapped: tag and sidewalk way | 1 | 92 | 55 | 1 |
| Kilgore Avenue | mapped: sidewalk way | 1 | 238 | 200 | 0 |
| Kilsyth Road | mapped: tag and sidewalk way | 1 | 100 | 60 | 1 |
| King Avenue | mapped: sidewalk way | 3 | 177 | 10 | 0 |
| Knollwood Road | mapped: tag and sidewalk way | 1 | 127 | 90 | 1 |
| Laird Road | not mapped | 1 | 126 | 0 | 0 |
| Lakeview Avenue | mapped: sidewalk way | 1 | 123 | 10 | 0 |
| Lambert Street | mapped: tag and sidewalk way | 2 | 353 | 270 | 1 |
| Landry Road | not mapped | 1 | 128 | 0 | 0 |
| Lapham Street | not mapped | 1 | 151 | 0 | 0 |
| Larkin Road | mapped: sidewalk way | 2 | 68 | 20 | 0 |
| Laurel Street | not mapped | 1 | 135 | 0 | 0 |
| Lauriat Place | not mapped | 2 | 88 | 0 | 0 |
| Lawler Road | not mapped | 1 | 197 | 0 | 0 |
| Lawrence Road | mapped: sidewalk way | 7 | 1,252 | 15 | 0 |
| Lawrence Street | mapped: sidewalk way | 2 | 647 | 235 | 0 |
| Lee Street | not mapped | 1 | 79 | 0 | 0 |
| Leighton Street | not mapped | 1 | 113 | 0 | 0 |
| Leon Circle | not mapped | 1 | 87 | 0 | 0 |
| Leonard Circle | not mapped | 1 | 133 | 0 | 0 |
| Lewis Street | mapped: tag and sidewalk way | 1 | 216 | 180 | 1 |
| Leyden Avenue | mapped: sidewalk way | 1 | 58 | 10 | 0 |
| Leyden Street | mapped: tag and sidewalk way | 1 | 188 | 150 | 1 |
| Liberty Avenue | mapped: sidewalk way | 1 | 131 | 95 | 0 |
| Light Guard Drive | not mapped | 1 | 261 | 0 | 0 |
| Lila Avenue | not mapped | 1 | 184 | 0 | 0 |
| Lincoln Road | not mapped | 2 | 816 | 0 | 0 |
| Lincoln Street | not mapped | 1 | 380 | 0 | 0 |
| Linden Street | not mapped | 1 | 215 | 0 | 0 |
| Linwood Street | not mapped | 1 | 272 | 0 | 0 |
| Locke Road | not mapped | 1 | 60 | 0 | 0 |
| Locust Street | mapped: tag and sidewalk way | 11 | 732 | 340 | 9 |
| Logan Avenue | mapped: sidewalk way | 1 | 326 | 285 | 0 |
| Long Street | not mapped | 1 | 79 | 0 | 0 |
| Lookout Road | not mapped | 1 | 118 | 0 | 0 |
| Lorraine Road | not mapped | 2 | 191 | 0 | 0 |
| Lowell Court | not mapped | 1 | 51 | 0 | 0 |
| Lund Road | not mapped | 2 | 223 | 0 | 0 |
| Luther Road | not mapped | 1 | 109 | 0 | 0 |
| Lyman Avenue | mapped: tag and sidewalk way | 1 | 409 | 370 | 1 |
| Mabelle Avenue | not mapped | 1 | 140 | 0 | 0 |
| Macklin Road | not mapped | 1 | 122 | 0 | 0 |
| Madison Street | mapped: sidewalk way | 1 | 327 | 10 | 0 |
| Magoun Avenue | not mapped | 1 | 575 | 0 | 0 |
| Main Street | mapped: tag and sidewalk way | 20 | 2,901 | 2,330 | 16 |
| Malden Street | mapped: sidewalk way | 1 | 260 | 15 | 0 |
| Malvern Terrace | mapped: sidewalk way | 1 | 74 | 10 | 0 |
| Mammola Way | not mapped | 1 | 236 | 0 | 0 |
| Mangles Street | not mapped | 1 | 205 | 0 | 0 |
| Manning Street | mapped: sidewalk way | 1 | 230 | 190 | 0 |
| Maple Avenue | mapped: sidewalk way | 1 | 218 | 180 | 0 |
| Maple Park Avenue | mapped: sidewalk way | 1 | 149 | 110 | 0 |
| Marine Street | mapped: tag and sidewalk way | 1 | 59 | 10 | 1 |
| Marion Street | mapped: tag and sidewalk way | 1 | 398 | 360 | 1 |
| Marshall Street | mapped: tag and sidewalk way | 2 | 429 | 355 | 2 |
| Marston Street | mapped: sidewalk way | 1 | 289 | 250 | 0 |
| Martin Street | mapped: tag and sidewalk way | 1 | 206 | 170 | 1 |
| Mary Kenny Way | mapped: sidewalk way | 1 | 67 | 10 | 0 |
| Mason Street | mapped: tag and sidewalk way | 1 | 111 | 75 | 1 |
| Massachusetts Avenue | tagged no sidewalk | 1 | 409 | 0 | 0 |
| Maurice Street | not mapped | 2 | 461 | 0 | 0 |
| Maverick Street | not mapped | 1 | 70 | 0 | 0 |
| Mayberry Avenue | mapped: sidewalk way | 1 | 201 | 165 | 0 |
| Maynard Street | mapped: sidewalk way | 1 | 116 | 80 | 0 |
| Mccall Street | mapped: sidewalk way | 1 | 125 | 20 | 0 |
| McCormack Avenue | not mapped | 2 | 423 | 0 | 0 |
| McDonald Road | mapped: sidewalk way | 2 | 131 | 5 | 0 |
| Meacham Street | not mapped | 1 | 15 | 0 | 0 |
| Medford Street | mapped: tag and sidewalk way | 3 | 587 | 480 | 2 |
| Metcalf Street | mapped: sidewalk way | 1 | 206 | 170 | 0 |
| Middlesex Avenue | mapped: tag and sidewalk way | 8 | 1,282 | 415 | 5 |
| Middlesex Rotary | mapped: sidewalk way | 6 | 143 | 5 | 0 |
| Mitchell Avenue | not mapped | 3 | 360 | 0 | 0 |
| Monmouth Avenue | not mapped | 1 | 235 | 0 | 0 |
| Monument Street | mapped: sidewalk way | 2 | 679 | 325 | 0 |
| Monument Terrace | not mapped | 1 | 32 | 0 | 0 |
| Morgan Avenue | not mapped | 1 | 275 | 0 | 0 |
| Morrison Street | not mapped | 1 | 186 | 0 | 0 |
| Morton Avenue | mapped: tag and sidewalk way | 2 | 415 | 335 | 1 |
| Murray Hill Road | not mapped | 3 | 149 | 0 | 0 |
| Murray Street | not mapped | 1 | 111 | 0 | 0 |
| Myrtle Street | mapped: sidewalk way | 5 | 732 | 605 | 0 |
| Mystic Avenue | mapped: tag and sidewalk way | 27 | 2,605 | 1,775 | 19 |
| Mystic River Road | mapped: sidewalk way | 2 | 788 | 70 | 0 |
| Mystic Street | mapped: sidewalk way | 4 | 732 | 10 | 0 |
| Mystic Street Extension | not mapped | 1 | 60 | 0 | 0 |
| Mystic Valley Parkway | mapped: tag and sidewalk way | 63 | 9,756 | 3,170 | 30 |
| Mystic Valley Parkway Connector | mapped: tag and sidewalk way | 6 | 564 | 340 | 6 |
| Naomi Street | not mapped | 1 | 32 | 0 | 0 |
| Nathaniel Road | not mapped | 1 | 217 | 0 | 0 |
| Navarro Circle | not mapped | 1 | 91 | 0 | 0 |
| Newbern Avenue | mapped: tag and sidewalk way | 3 | 402 | 260 | 2 |
| Newcomb Street | mapped: sidewalk way | 1 | 95 | 10 | 0 |
| Newport Avenue | mapped: sidewalk way | 2 | 107 | 15 | 0 |
| Newton Road | mapped: sidewalk way | 1 | 143 | 5 | 0 |
| Ninth Street | mapped: sidewalk way | 1 | 229 | 10 | 0 |
| North Hill Road | mapped: sidewalk way | 2 | 171 | 10 | 0 |
| North Street | mapped: sidewalk way | 4 | 595 | 485 | 0 |
| Norton Avenue | mapped: sidewalk way | 1 | 145 | 15 | 0 |
| Norwich Circle | mapped: tag only | 1 | 631 | 0 | 1 |
| Oak Bluff | mapped: sidewalk way | 1 | 62 | 5 | 0 |
| Oak Ridge Road | not mapped | 1 | 247 | 0 | 0 |
| Oak Road | not mapped | 1 | 113 | 0 | 0 |
| Oakland Park | mapped: sidewalk way | 2 | 115 | 25 | 0 |
| Oakland Street | mapped: tag and sidewalk way | 3 | 338 | 250 | 2 |
| Orchard Street | mapped: tag and sidewalk way | 1 | 451 | 415 | 1 |
| Osborne Road | mapped: sidewalk way | 1 | 216 | 15 | 0 |
| Osgood Street | mapped: sidewalk way | 1 | 216 | 180 | 0 |
| Otis Street | mapped: sidewalk way | 1 | 594 | 305 | 0 |
| Packard Avenue | mapped: sidewalk way | 1 | 210 | 170 | 0 |
| Palmer Street | not mapped | 1 | 233 | 0 | 0 |
| Paris Street | mapped: tag and sidewalk way | 2 | 425 | 375 | 1 |
| Park Avenue | not mapped | 2 | 448 | 0 | 0 |
| Park Street | mapped: tag and sidewalk way | 5 | 1,215 | 745 | 1 |
| Park Street Court | tagged no sidewalk | 1 | 92 | 0 | 0 |
| Parkway Road | not mapped | 1 | 136 | 0 | 0 |
| Paul Road | not mapped | 1 | 124 | 0 | 0 |
| Pearl Street | mapped: tag and sidewalk way | 1 | 234 | 195 | 1 |
| Pembroke Street | not mapped | 1 | 329 | 0 | 0 |
| Piedmont Road | not mapped | 1 | 52 | 0 | 0 |
| Pierce Avenue | mapped: tag and sidewalk way | 1 | 271 | 230 | 1 |
| Piggott Road | mapped: sidewalk way | 1 | 293 | 30 | 0 |
| Pilgrim Road | not mapped | 1 | 161 | 0 | 0 |
| Pine Ridge Road | tagged no sidewalk | 1 | 663 | 0 | 0 |
| Pine Ridge Terrace | tagged no sidewalk | 1 | 77 | 0 | 0 |
| Pinkert Street | mapped: sidewalk way | 1 | 341 | 300 | 0 |
| Pinkham Road | mapped: sidewalk way | 1 | 178 | 140 | 0 |
| Pitcher Avenue | mapped: sidewalk way | 1 | 351 | 5 | 0 |
| Playstead Road | mapped: tag and sidewalk way | 6 | 2,077 | 1,670 | 5 |
| Pleasant Street | mapped: sidewalk way | 1 | 319 | 210 | 0 |
| Pleasant Street Court | not mapped | 1 | 50 | 0 | 0 |
| Pond Circle | not mapped | 1 | 34 | 0 | 0 |
| Poole Street | not mapped | 1 | 267 | 0 | 0 |
| Porter Road | mapped: tag and sidewalk way | 1 | 83 | 10 | 1 |
| Powder House Road | mapped: sidewalk way | 1 | 308 | 95 | 0 |
| Powder House Road Extension | not mapped | 1 | 204 | 0 | 0 |
| Powder House Terrace | not mapped | 1 | 184 | 0 | 0 |
| Prescott Street | mapped: tag and sidewalk way | 2 | 539 | 205 | 1 |
| Presidents Landing | mapped: sidewalk way | 7 | 284 | 115 | 0 |
| Princeton Street | mapped: tag and sidewalk way | 1 | 480 | 440 | 1 |
| Priscilla Lane | not mapped | 2 | 160 | 0 | 0 |
| Quincy Street | mapped: sidewalk way | 2 | 433 | 360 | 0 |
| Radcliffe Street | mapped: tag and sidewalk way | 2 | 202 | 125 | 2 |
| Ralph Street | not mapped | 1 | 163 | 0 | 0 |
| Ramshead Road | not mapped | 1 | 359 | 0 | 0 |
| Ravine Road | mapped: sidewalk way | 2 | 376 | 10 | 0 |
| Raymond Street | not mapped | 2 | 163 | 0 | 0 |
| Rear Mystic Avenue | not mapped | 1 | 400 | 0 | 0 |
| Reardon Road | mapped: sidewalk way | 1 | 195 | 20 | 0 |
| Regis Road | not mapped | 1 | 141 | 0 | 0 |
| Renfrew Street | mapped: sidewalk way | 1 | 94 | 55 | 0 |
| Revere Beach Parkway | mapped: tag and sidewalk way | 16 | 1,406 | 800 | 16 |
| Revere Place | mapped: tag only | 1 | 98 | 0 | 1 |
| Rhinecliff Street | not mapped | 1 | 35 | 0 | 0 |
| Rice Avenue | mapped: sidewalk way | 1 | 119 | 80 | 0 |
| Richard Street | not mapped | 1 | 340 | 0 | 0 |
| Ridgeway Road | mapped: sidewalk way | 1 | 284 | 10 | 0 |
| Ripley Road | not mapped | 3 | 309 | 0 | 0 |
| Rita Drive | not mapped | 1 | 237 | 0 | 0 |
| River Street | mapped: tag only | 3 | 92 | 0 | 3 |
| Rivers Edge Drive | mapped: tag and sidewalk way | 21 | 2,136 | 375 | 1 |
| Riverside Avenue | mapped: tag and sidewalk way | 19 | 2,697 | 965 | 12 |
| Roberts Road | mapped: sidewalk way | 1 | 434 | 15 | 0 |
| Robinson Road | not mapped | 1 | 281 | 0 | 0 |
| Rock Glen Circle | not mapped | 1 | 41 | 0 | 0 |
| Rock Glen Road | not mapped | 2 | 465 | 0 | 0 |
| Rock Hill Street | mapped: sidewalk way | 2 | 282 | 10 | 0 |
| Rockwell Avenue | not mapped | 2 | 198 | 0 | 0 |
| Rockwood Terrace | mapped: tag and sidewalk way | 1 | 99 | 60 | 1 |
| Roland G. Pothier Way | mapped: tag and sidewalk way | 2 | 61 | 5 | 2 |
| Roland Street | not mapped | 1 | 78 | 0 | 0 |
| Ronaele Road | not mapped | 1 | 315 | 0 | 0 |
| Roosevelt Circle | mapped: tag and sidewalk way | 8 | 468 | 185 | 7 |
| Roosevelt Road | mapped: sidewalk way | 1 | 445 | 20 | 0 |
| Rosina Street | not mapped | 2 | 105 | 0 | 0 |
| Ross Street | not mapped | 1 | 264 | 0 | 0 |
| Royall Street | mapped: tag and sidewalk way | 1 | 216 | 180 | 1 |
| Rural Avenue | not mapped | 3 | 392 | 0 | 0 |
| Russell Street | not mapped | 1 | 203 | 0 | 0 |
| Sagamore Avenue | mapped: tag and sidewalk way | 2 | 684 | 15 | 1 |
| Sagamore Park | mapped: sidewalk way | 2 | 227 | 5 | 0 |
| Saint Clare Road | not mapped | 2 | 178 | 0 | 0 |
| Saint Clements Road | mapped: tag and sidewalk way | 1 | 223 | 185 | 1 |
| Saint Denis Avenue | not mapped | 1 | 48 | 0 | 0 |
| Saint Francis Street | mapped: sidewalk way | 1 | 210 | 10 | 0 |
| Saint James Road | mapped: sidewalk way | 4 | 287 | 15 | 0 |
| Salem Street | mapped: tag and sidewalk way | 32 | 2,247 | 1,170 | 26 |
| Salem Street Circle | mapped: tag and sidewalk way | 8 | 472 | 215 | 2 |
| Saltonstall Road | not mapped | 1 | 268 | 0 | 0 |
| Samson Road | mapped: tag only | 1 | 232 | 0 | 1 |
| Sanger Street | mapped: tag and sidewalk way | 1 | 158 | 115 | 1 |
| Saunders Street | not mapped | 1 | 492 | 0 | 0 |
| Savin Street | tagged no sidewalk | 1 | 54 | 0 | 0 |
| Sawyer Street | not mapped | 1 | 53 | 0 | 0 |
| School House Road | mapped: tag and sidewalk way | 1 | 113 | 75 | 1 |
| Scott Street | not mapped | 1 | 67 | 0 | 0 |
| Second Street | mapped: sidewalk way | 6 | 748 | 5 | 0 |
| Seventh Street | mapped: sidewalk way | 1 | 187 | 10 | 0 |
| Shapley Avenue | mapped: tag and sidewalk way | 1 | 110 | 70 | 1 |
| Sharon Street | mapped: sidewalk way | 1 | 812 | 20 | 0 |
| Shepherd Road | not mapped | 1 | 310 | 0 | 0 |
| Sherborn Court | not mapped | 2 | 121 | 0 | 0 |
| Sheridan Avenue | mapped: tag and sidewalk way | 3 | 950 | 550 | 1 |
| Sherman Court | not mapped | 1 | 140 | 0 | 0 |
| Sherman Place | not mapped | 1 | 154 | 0 | 0 |
| Sherman Street | mapped: sidewalk way | 1 | 223 | 185 | 0 |
| Sherwood Road | not mapped | 1 | 407 | 0 | 0 |
| Ship Avenue | not mapped | 2 | 348 | 0 | 0 |
| Shirley Road | not mapped | 1 | 78 | 0 | 0 |
| Short Street | not mapped | 1 | 168 | 0 | 0 |
| Sixth Street | mapped: sidewalk way | 1 | 266 | 10 | 0 |
| Smith Lane | not mapped | 2 | 216 | 0 | 0 |
| Smith Street | mapped: tag and sidewalk way | 1 | 108 | 70 | 1 |
| South Border Road | mapped: tag and sidewalk way | 9 | 2,169 | 100 | 5 |
| South Street | mapped: tag and sidewalk way | 3 | 636 | 560 | 2 |
| South Street Court | mapped: sidewalk way | 1 | 72 | 10 | 0 |
| Spencer Road | mapped: tag and sidewalk way | 1 | 94 | 55 | 1 |
| Sprague Court | not mapped | 2 | 201 | 0 | 0 |
| Spring Street | mapped: sidewalk way | 3 | 1,295 | 390 | 0 |
| Spring Street Extension | mapped: sidewalk way | 2 | 122 | 75 | 0 |
| Stanley Avenue | mapped: tag and sidewalk way | 1 | 325 | 285 | 1 |
| Station Landing | mapped: sidewalk way | 2 | 290 | 215 | 0 |
| Stearns Avenue | mapped: tag and sidewalk way | 1 | 269 | 230 | 1 |
| Sterling Street | mapped: sidewalk way | 1 | 83 | 45 | 0 |
| Stevens Street | mapped: sidewalk way | 1 | 100 | 10 | 0 |
| Stickney Road | not mapped | 1 | 176 | 0 | 0 |
| Stoughton Street | mapped: sidewalk way | 1 | 115 | 75 | 0 |
| Stowers Avenue | not mapped | 1 | 46 | 0 | 0 |
| Strathmore Road | mapped: tag and sidewalk way | 1 | 112 | 75 | 1 |
| Sturges Street | mapped: sidewalk way | 2 | 541 | 10 | 0 |
| Sturtevant Terrace | mapped: sidewalk way | 1 | 61 | 5 | 0 |
| Suffolk Street | mapped: sidewalk way | 1 | 314 | 200 | 0 |
| Summer Street | mapped: tag and sidewalk way | 4 | 718 | 595 | 3 |
| Summit Road | not mapped | 1 | 447 | 0 | 0 |
| Sumner Avenue | mapped: tag and sidewalk way | 1 | 95 | 55 | 1 |
| Sunnyside Terrace | mapped: sidewalk way | 1 | 50 | 10 | 0 |
| Sunset Avenue | mapped: sidewalk way | 1 | 127 | 90 | 0 |
| Surrey Street | mapped: sidewalk way | 1 | 416 | 5 | 0 |
| Swan Street | mapped: sidewalk way | 1 | 199 | 20 | 0 |
| Sycamore Avenue | not mapped | 1 | 205 | 0 | 0 |
| Sydney Street | mapped: sidewalk way | 1 | 325 | 10 | 0 |
| Sylvia Road | mapped: tag and sidewalk way | 1 | 143 | 105 | 1 |
| Symmes Street | not mapped | 1 | 91 | 0 | 0 |
| Taft Street | mapped: sidewalk way | 4 | 433 | 40 | 0 |
| Tainter Street | mapped: tag and sidewalk way | 1 | 364 | 325 | 1 |
| Talbot Street | not mapped | 1 | 96 | 0 | 0 |
| Tamar Drive | not mapped | 1 | 346 | 0 | 0 |
| Taylor Street | mapped: sidewalk way | 1 | 104 | 65 | 0 |
| Teele Court | not mapped | 1 | 120 | 0 | 0 |
| Temple Street | not mapped | 1 | 108 | 0 | 0 |
| Terrace Road | mapped: sidewalk way | 2 | 498 | 135 | 0 |
| Terrier Road | mapped: tag only | 1 | 164 | 0 | 1 |
| Tesla Avenue | mapped: sidewalk way | 1 | 209 | 170 | 0 |
| Teton Lane | not mapped | 1 | 67 | 0 | 0 |
| Thatcher Street | not mapped | 2 | 275 | 0 | 0 |
| Third Street | mapped: sidewalk way | 3 | 653 | 5 | 0 |
| Thomas Street | mapped: tag and sidewalk way | 1 | 244 | 205 | 1 |
| Thresa Avenue | not mapped | 1 | 61 | 0 | 0 |
| Tontine Street | mapped: sidewalk way | 1 | 109 | 70 | 0 |
| Touro Avenue | mapped: sidewalk way | 1 | 220 | 180 | 0 |
| Traincroft | mapped: tag and sidewalk way | 5 | 517 | 210 | 4 |
| Traincroft Northwest | not mapped | 1 | 292 | 0 | 0 |
| Trainer Avenue | not mapped | 1 | 86 | 0 | 0 |
| Trout Avenue | mapped: sidewalk way | 2 | 118 | 45 | 0 |
| Tucker Street | not mapped | 2 | 185 | 0 | 0 |
| Tufts Street | mapped: sidewalk way | 1 | 89 | 5 | 0 |
| Turell Road | mapped: sidewalk way | 1 | 97 | 5 | 0 |
| Tyler Avenue | not mapped | 1 | 339 | 0 | 0 |
| Union Street | mapped: sidewalk way | 1 | 126 | 10 | 0 |
| University Avenue | mapped: sidewalk way | 1 | 95 | 5 | 0 |
| Upland Road | not mapped | 1 | 75 | 0 | 0 |
| Upton Terrace | not mapped | 1 | 55 | 0 | 0 |
| Usher Road | not mapped | 1 | 153 | 0 | 0 |
| Valley Park Street | mapped: sidewalk way | 2 | 110 | 5 | 0 |
| Valley Place | not mapped | 2 | 52 | 0 | 0 |
| Valley Road | not mapped | 1 | 103 | 0 | 0 |
| Valley Street | mapped: sidewalk way | 2 | 229 | 10 | 0 |
| Vassar Street | mapped: sidewalk way | 1 | 86 | 50 | 0 |
| Vernon Street | not mapped | 1 | 290 | 0 | 0 |
| Via Marino | not mapped | 1 | 128 | 0 | 0 |
| Victor Street | mapped: tag only | 1 | 109 | 0 | 1 |
| Vine Street | mapped: sidewalk way | 1 | 194 | 10 | 0 |
| Vista Avenue | mapped: sidewalk way | 2 | 276 | 20 | 0 |
| Waddell Street | not mapped | 1 | 156 | 0 | 0 |
| Wagner Road | not mapped | 1 | 119 | 0 | 0 |
| Walker Street | mapped: sidewalk way | 1 | 50 | 5 | 0 |
| Walkling Court | mapped: sidewalk way | 1 | 179 | 140 | 0 |
| Walnut Street | mapped: sidewalk way | 1 | 261 | 225 | 0 |
| Walnut Street Terrace | mapped: sidewalk way | 1 | 75 | 5 | 0 |
| Walsh Street | not mapped | 2 | 574 | 0 | 0 |
| Walter Street | not mapped | 1 | 208 | 0 | 0 |
| Wareham Street | mapped: tag and sidewalk way | 1 | 411 | 375 | 1 |
| Warner Street | mapped: tag and sidewalk way | 1 | 115 | 80 | 1 |
| Warren Street | not mapped | 3 | 673 | 0 | 0 |
| Washington Place | mapped: sidewalk way | 1 | 95 | 5 | 0 |
| Washington Street | mapped: tag and sidewalk way | 4 | 919 | 765 | 1 |
| Wason Street | mapped: sidewalk way | 2 | 418 | 180 | 0 |
| Water Street | mapped: tag and sidewalk way | 3 | 411 | 270 | 1 |
| Watervale Road | not mapped | 2 | 420 | 0 | 0 |
| Webber Street | mapped: sidewalk way | 1 | 137 | 100 | 0 |
| Webster Street | mapped: tag and sidewalk way | 1 | 450 | 415 | 1 |
| Wedgemere Road | mapped: sidewalk way | 1 | 122 | 85 | 0 |
| Welgate Road | not mapped | 1 | 144 | 0 | 0 |
| Wellesley Street | mapped: sidewalk way | 3 | 378 | 175 | 0 |
| Wellington Road | mapped: sidewalk way | 2 | 278 | 225 | 0 |
| West Dover Street | not mapped | 1 | 89 | 0 | 0 |
| West Sagamore Park | not mapped | 1 | 59 | 0 | 0 |
| West Street | mapped: tag and sidewalk way | 1 | 484 | 445 | 1 |
| Westvale Road | mapped: sidewalk way | 1 | 316 | 10 | 0 |
| Westwood Road | mapped: sidewalk way | 2 | 375 | 60 | 0 |
| Wheeler Avenue | mapped: tag and sidewalk way | 1 | 108 | 70 | 1 |
| Wheelwright Road | mapped: sidewalk way | 1 | 148 | 15 | 0 |
| Whitman Road | mapped: sidewalk way | 1 | 133 | 10 | 0 |
| Whitney Road | not mapped | 1 | 418 | 0 | 0 |
| Whittemore Street | mapped: tag and sidewalk way | 1 | 109 | 70 | 1 |
| Whittier Road | not mapped | 1 | 376 | 0 | 0 |
| Whittle Terrace | not mapped | 1 | 48 | 0 | 0 |
| Whyte Street | mapped: tag and sidewalk way | 1 | 149 | 110 | 1 |
| Wicklow Avenue | mapped: sidewalk way | 1 | 314 | 10 | 0 |
| Wildwood Road | mapped: sidewalk way | 1 | 271 | 15 | 0 |
| Willard Avenue | mapped: sidewalk way | 1 | 200 | 160 | 0 |
| William Place | mapped: sidewalk way | 1 | 47 | 10 | 0 |
| William Street | mapped: sidewalk way | 1 | 307 | 270 | 0 |
| Willis Avenue | mapped: tag and sidewalk way | 4 | 1,034 | 880 | 3 |
| Wilson Street | not mapped | 1 | 207 | 0 | 0 |
| Winchester Court | mapped: sidewalk way | 1 | 48 | 5 | 0 |
| Winchester Place | mapped: sidewalk way | 1 | 49 | 5 | 0 |
| Winchester Street | mapped: tag and sidewalk way | 3 | 527 | 415 | 3 |
| Windsor Road | mapped: tag and sidewalk way | 1 | 393 | 355 | 1 |
| Winford Way | not mapped | 2 | 532 | 0 | 0 |
| Winslow Avenue | not mapped | 1 | 353 | 0 | 0 |
| Winter Hill Road | mapped: sidewalk way | 1 | 107 | 70 | 0 |
| Winter Street | mapped: tag and sidewalk way | 1 | 285 | 250 | 1 |
| Winthrop Court | mapped: sidewalk way | 1 | 68 | 5 | 0 |
| Winthrop Place | mapped: sidewalk way | 1 | 186 | 60 | 0 |
| Winthrop Square | mapped: tag only | 6 | 81 | 0 | 2 |
| Winthrop Street | mapped: tag and sidewalk way | 27 | 3,508 | 1,795 | 20 |
| Woburn Street | mapped: sidewalk way | 3 | 1,260 | 100 | 0 |
| Wolcott Park | not mapped | 1 | 86 | 0 | 0 |
| Wolcott Street | mapped: sidewalk way | 3 | 460 | 140 | 0 |
| Woodbine Road | mapped: tag and sidewalk way | 2 | 141 | 75 | 1 |
| Woodland Avenue | not mapped | 3 | 232 | 0 | 0 |
| Woodland Road | mapped: sidewalk way | 4 | 1,127 | 665 | 0 |
| Woodrow Avenue | mapped: sidewalk way | 1 | 207 | 10 | 0 |
| Woodruff Avenue | not mapped | 1 | 392 | 0 | 0 |
| Woods Edge Road | not mapped | 1 | 67 | 0 | 0 |
| Woods Road | mapped: sidewalk way | 1 | 351 | 20 | 0 |
| Woodside Road | not mapped | 1 | 384 | 0 | 0 |
| Worster Street | not mapped | 1 | 105 | 0 | 0 |
| Wright Avenue | mapped: tag and sidewalk way | 2 | 372 | 300 | 2 |
| Wyman Street | mapped: tag and sidewalk way | 3 | 661 | 5 | 1 |
| Yale Street | mapped: tag and sidewalk way | 2 | 467 | 415 | 2 |
| Yeomans Avenue | not mapped | 1 | 452 | 0 | 0 |
