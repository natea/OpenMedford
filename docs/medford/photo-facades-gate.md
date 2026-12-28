# Photo facades gate

Stage 1 (tasks 1.1 to 1.5) of the OpenSpec change `medford-photo-facades`. This note answers the three gate questions in design decision 3: may the project derive and publish coarse front attributes from Mapillary and KartaView photos, how much of Medford's street length has a photo nearby, and how many MassGIS structures have a street-facing edge that a photo faces.

The owner decides task 1.6 (go, KartaView only, or stop). Nothing in this note starts stage 2.

All checks ran on 2026-12-27 (UTC). Raw responses are in `sources/medford/imagery/raw/` (kept out of git). Each one is registered with its SHA-256 in [`data/medford/source-dates.d/imagery.csv`](../../data/medford/source-dates.d/imagery.csv). No image, thumbnail or thumbnail URL was requested or downloaded.

## Verdicts

| Service | May the project derive coarse per-building attributes from the photos and publish them as a CC BY-SA 4.0 layer outside OpenStreetMap? | Attribution |
| --- | --- | --- |
| Mapillary | **Unclear.** The photos themselves are CC BY-SA, which allows adapting them. But the terms grant a derive permission only for OpenStreetMap and Overture, forbid extraction methods "not approved by Mapillary", and reserve every use not "specifically authorized". | Per CC BY-SA 4.0: a link to each photo page, "Mapillary", and the license. Mapillary's own logo rule covers served images and data that Mapillary extracts. It does not name data a developer extracts. Showing the logo and a link to Mapillary is the safe reading. |
| KartaView | **Yes.** The terms license the street images under CC BY-SA 4.0 and say users are "free to copy, distribute, transmit and adapt data on KartaView". | "© Grab and KartaView Contributors", CC BY-SA 4.0, and a link to each photo page. |

Under design decision 3, the Mapillary verdict "unclear" means no Mapillary photo is extracted. The owner may choose a KartaView-only run. What would settle Mapillary: written confirmation from Mapillary that this use is approved. Asking is an outside message, so it is the owner's call.

## Terms read

### Mapillary

Terms of Use, effective 15 February 2024, read at https://www.mapillary.com/terms on 2026-12-27T14:59:00Z. The visible text is the same as the copy the imagery audit read at 03:08:50Z.

- Section 3, the photo license: "Your use of any User Content provided by other users is subject to the Creative Commons Share Alike (CC BY-SA) license, unless we indicate otherwise." The link goes to CC BY-SA 4.0. The same section adds that some content may carry other terms, "such as the Creative Commons Attribution NonCommercial Share Alike (CC BY-NC-SA license)".
- Section 3, the reservation: "Any use of the Mapillary Services other than as specifically authorized herein without our prior written permission, is strictly prohibited."
- Section 5, prohibited conduct: "Use any data mining, robots or similar data gathering or extraction methods not approved by Mapillary designed to scrape or extract data from the Mapillary Services".
- Section 11, developers: an application "must be designed to provide products or services that materially supplement those provided via the Mapillary Services (and not to merely redistribute Content ...)".
- Section 11, attribution: "If you are downloading individual images and serving them from your own servers, you must attribute the image(s) by visibly displaying the Mapillary logo and linking back to the Mapillary homepage or corresponding Mapillary image page. If you integrate data that Mapillary extracts from street-level images using the Mapillary API or our vector tiles in your application, you must attribute the source of the data by visibly displaying the Mapillary logo and linking back to the Mapillary homepage."
- Section 13, the one stated derive permission: "we permit you and others to use the Mapillary Services, and all Content included therein, to develop, edit and contribute content to OpenStreetMap or the Overture Maps Foundation."
- Section 12 sets extra terms for commercial use. This project is not commercial, so Section 12 is not relied on.

Why unclear and not yes: the CC BY-SA license would allow the layer. The terms route photo use through that license, which points to yes. But the use here (download photos through the API, read attributes with a model, publish them) is an extraction method that the terms neither approve nor name, and Section 13 names only OpenStreetMap and Overture. Mapillary's help article on licenses refused automated requests with HTTP 403 again at 14:59:08Z. I did not retry it.

The owner opened that article in a browser and supplied its text on 2026-12-27. It is titled "CC-BY-SA license for open data" and marked "1 year ago Updated", with no exact date. What it adds:

- "All images on Mapillary are shared under a CC-BY-SA license, which in short means that anyone can look at and distribute your images, and even modify them a bit, as long as they give attribution." This states no exception, unlike Section 3 of the terms ("unless we indicate otherwise").
- Its model credit is: "Title" with a link to the Mapillary image, "by" the username with a link to the user profile, "licensed under CC-BY-SA". Naming the user conflicts with design decision 6 (no user names in the layer). CC BY-SA 4.0 Section 3(a)(2) allows a link to the photo page instead, and the page shows the user name.
- "Feel free to contact us at support@mapillary.com if you're unsure about licenses and attribution".

The article does not change the verdict. It speaks of looking at, sharing and lightly modifying images. It says nothing about deriving data outside OpenStreetMap, and it does not lift Section 5 or the Section 3 reservation. It does name the channel that could settle the question: support@mapillary.com. Writing to it is an outside message, so it is the owner's call.

Mapillary API documentation, read at https://www.mapillary.com/developer/api-documentation on 2026-12-27T14:59:02Z, says nothing on licenses or derived data. It gives the fields, limits and header used in task 1.3.

### KartaView

Terms of Use for KartaView, effective 13 December 2019, last modified 17 June 2025. The page https://kartaview.org/terms is a script shell. The text is in the bundle `main.227ef24006ea840a0924.js` it loads, read on 2026-12-27T15:01:29Z, byte-identical to the audit's copy.

- Open Source License section: Grab licenses "the street images made available on KartaView and 3D spatial data under Creative Commons Attribution-ShareAlike 4.0 International".
- Same section: "You are free to copy, distribute, transmit and adapt data on KartaView, as long as you comply with the applicable open source license and credit Grab and the KartaView contributors. We require that you use the credit "© Grab and KartaView Contributors"."
- Intellectual Property section: "Save where stated otherwise", no one may reproduce Grab Platform content "or use for any commercial purpose" without consent. The images are stated otherwise (CC BY-SA 4.0 above). This reading is mine and not confirmed by Grab.

### CC BY-SA 4.0

Legal code read at https://creativecommons.org/licenses/by-sa/4.0/legalcode.en on 2026-12-27T15:14:48Z.

- Adapted Material is material "derived from or based upon the Licensed Material" in a way "requiring permission under the Copyright and Similar Rights". Whether a list of storeys, material, colour, roof form and shopfront needs such permission is unsettled. The design treats the layer as adapted anyway (design decision 2).
- Section 3(a)(2): attribution may be given "by providing a URI or hyperlink to a resource that includes the required information". A link to each photo page carries the creator's name without the layer storing it, which keeps the layer free of user names (design decision 6).
- Section 3(b): an adapter's license must be "a Creative Commons license with the same License Elements, this version or later, or a BY-SA Compatible License". CC BY-SA 4.0 for the layer meets this.

## Coverage of street length (task 1.3)

### Method

- Streets: the 2,917 ways of `data/medford/osm/streets.json.gz` (OSM extract `osm-medford-overpass-20261227`). Each way is cut into pieces of at most 10 m. A piece counts when its midpoint is inside OSM relation 1931997 (`data/medford/osm/boundary.json.gz`).
- "Public streets" leaves out `highway=service`, `track`, `construction`, `proposed` and `raceway`. Service ways are mostly driveways and parking aisles.
- A piece is covered when a photo lies within 25 m of its midpoint. By capture year: a piece is covered in year Y when a photo taken in Y (UTC) lies within 25 m. "Newest" counts each piece once, in the year of its newest photo within 25 m.
- Mapillary: Graph API `/images` with a bounding box per cell, `limit=2000`, cells of 0.0025 degrees that touch the boundary. A cell whose answer reached 2,000 was split in four and asked again. 560 requests, 25 split, none left capped, no error, no rate limit, from 15:00:40Z to 15:20:32Z. Fields kept: id, geometry, computed geometry, compass angle, computed compass angle, capture time, camera type, is_pano, sequence. No creator, user name, organization or thumbnail field was requested. Positions use the computed geometry where Mapillary gives one.
- KartaView: the public photo search on a 300 m grid with a 215 m radius, so each circle covers its cell whole (the imagery audit's 400 m grid with 200 m circles covered about 78.5 percent). 297 requests, all answered `apiCode 600`, none reported more data. Fields kept: id, sequence id, position, heading, projection, field of view, capture date.
- Photo positions are put on the project grid (EPSG 2249) with pyproj from latitude and longitude as the services report them. The datum difference between WGS 84 and NAD83 (about 1 m here) is ignored.

### Results

| Measure | Mapillary | KartaView | Either |
| --- | ---: | ---: | ---: |
| Distinct photos seen | 113,876 | 1,817 | |
| Photos inside the boundary | 96,496 | 1,686 | |
| Sequences inside the boundary | 385 | 79 | |
| Panoramas inside the boundary | 9,376 | 0 | |
| Public street length inside Medford | 252.87 km | 252.87 km | 252.87 km |
| Public street length with a photo within 25 m | 109.00 km (share 0.431) | 28.11 km (0.111) | 0.447 |
| All street length inside Medford | 348.22 km | 348.22 km | 348.22 km |
| All street length with a photo within 25 m | 129.22 km (0.371) | 30.73 km (0.088) | 0.386 |
| Public street share whose newest photo is from 2019 or later | 0.226 | 0.075 | 0.259 |

Share of public street length with a photo within 25 m taken in each year. A piece can count in several years.

| Year | 2014 | 2015 | 2016 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mapillary | 0.028 | 0.225 | 0.064 | 0.255 | 0.150 | 0.080 | 0.132 | 0.066 | 0 | 0.055 | 0 | 0.040 | 0.026 |
| KartaView | 0 | 0 | 0.008 | 0.008 | 0.076 | 0.024 | 0 | 0 | 0.033 | 0 | 0.038 | 0 | 0 |

Mapillary photos inside the boundary by capture year: 2014: 155, 2015: 2,360, 2016: 317, 2017: 28,809, 2018: 48,871, 2019: 3,950, 2020: 2,512, 2021: 357, 2023: 1,931, 2025: 1,473, 2026: 5,761. About 81 percent are from 2017 and 2018.

KartaView photos inside the boundary by capture year: 2016: 27, 2017: 23, 2018: 1,220, 2019: 96, 2022: 139, 2024: 181.

## Structures with a faced street front (task 1.4)

### Definitions

- **Structures.** The 17,942 MassGIS structure outlines of snapshot `medford-2026-12-27`, read from `data/medford/walk/tiles/` and identified by `source_row`. Only the outer ring of each part is used.
- **Street-facing edge.** An outer-ring edge at least 3 m long. From its midpoint three rays go outward: along the outward normal and 25 degrees to either side, each 50 m long. The edge is street-facing when any ray meets a public street centreline before it meets any structure outline, its own included. 36,795 edges on 16,909 structures pass.
- **Faces (as used for the counts).** A photo faces an edge when (a) it lies within 40 m of the edge segment, (b) it stands on the outward side of the edge, (c) the edge's angular span seen from the photo overlaps the camera's view, taken as compass angle plus or minus 45 degrees, and (d) the straight line from the photo to the nearest point of the edge crosses no structure outline. Panoramas pass (c) for every edge, as the task asks.
- **Strict faces.** As above, and also (e) the line to the edge's midpoint is within 45 degrees of the compass angle, and (f) that line is at most 60 degrees from the edge's outward normal. Rule (f) drops fronts seen only along the street, which a model would read poorly. Panoramas pass (e) but must still pass (f).
- The camera field of view is not known per photo. 90 degrees is an assumption.

### Results

| Count | Mapillary | KartaView | Either |
| --- | ---: | ---: | ---: |
| Structures with a faced street-facing edge | **3,561** (share 0.198 of 17,942) | **508** (0.028) | 3,690 (0.206) |
| Same, strict faces | 3,115 (0.174) | 299 (0.017) | 3,194 (0.178) |
| Same, without the occlusion test (d) | 3,897 (0.217) | 555 (0.031) | 4,035 (0.225) |
| Structures whose faced edge has a photo from 2019 or later | 1,392 | 321 | 1,620 |
| Structures with an edge faced by two or more photos | 2,999 | 165 | 3,061 |
| Street-facing edges faced | 6,396 | 739 | 6,632 |

The two-photo row matters for design decision 5: a value is kept at confidence `agreed` only when two photos agree.

Mapillary faced edges by the year of their newest facing photo: 2014: 30, 2015: 1,058, 2016: 1, 2017: 2,241, 2018: 489, 2019: 297, 2020: 943, 2021: 20, 2023: 27, 2025: 894, 2026: 396.

KartaView faced edges by newest year: 2018: 280, 2019: 26, 2022: 126, 2024: 307.

### Checks on the method

- **Compass convention.** In each Mapillary sequence, the bearing from one non-panorama photo to the next (at least 3 m on) was compared with the first photo's compass angle. Over 68,005 pairs the median difference is 1.8 degrees and 98 percent are within 45 degrees. So the angle convention and the projection agree, and almost all Mapillary cameras point along the street, not at the fronts.
- **Rotation test.** Turning every non-panorama Mapillary camera by 90 or 180 degrees changes the count little: 3,065, 3,157 and 3,029 structures for 0, 90 and 180 degrees (strict: 2,578, 2,899, 2,548). Streets are photographed in both directions, and a forward camera sees fronts ahead at an angle. The compass test therefore removes few candidates. The 40 m radius and occlusion test carry most of the selection. Sideways turning raises the strict count, as expected when fronts are beside the camera.
- **KartaView search is not thinned.** At one dense point (42.4184, -71.1062) a 50 m search returned the same 5 photos as the 215 m search's photos within 50 m.

## Limits

- Coverage counts where photos were taken, not what they show. A photo within 25 m may face away, be blurred or show a parked truck.
- 94 percent of structures have a street-facing edge by this definition (16,909 of 17,942). Rays 50 m long reach the next street behind some rear buildings, so this overstates street fronts. It only widens the base the faced counts are drawn from.
- The faced count is not a match count. Design decision 4 also keeps at most three newest photos per edge and flags blocks with wrong positions. That is stage 2.
- Mapillary's `/images` search returns images nearest each box's centre when more than the limit match. The split rule asks again whenever a box reached the limit, so no box was left capped.
- KartaView's grid limit from the audit (circles covered about 78.5 percent of cells) does not apply to these counts: the 215 m circles cover every 300 m cell. The search still finds only what the endpoint returns. KartaView sequence search by area refused in the audit and was not tried again.
- Capture years are UTC. Mapillary's capture time is the camera's and may be wrong for some sequences.
- Neither service's per-photo license was checked. Mapillary says some content may carry other terms.

## Reproduce

From the repository root, with the raw files in the main checkout's `sources/medford/imagery/raw/` (git-ignored) and the build libraries (`requirements.txt`) installed:

```sh
RAW=sources/medford/imagery/raw
python -I medford/photo/gate_measure.py --mapillary $RAW/mapillary_images_medford.json \
  --kartaview $RAW/kartaview_grid_300m_r215.json --check docs/medford/photo-facades-gate.json
```

Every number in this note is in [`photo-facades-gate.json`](photo-facades-gate.json), the script's output on the saved responses. Output on 2026-12-27:

```
docs/medford/photo-facades-gate.json: matches the saved responses
```

Fetching again (this changes the numbers as the services change):

```sh
python3.13 -I medford/photo/fetch_mapillary.py --env-file PATH_TO_ENV $RAW/mapillary_images_medford.json
python3.13 -I medford/photo/fetch_kartaview.py $RAW/nominatim_medford.json $RAW/kartaview_grid_300m_r215.json 300 215
```

## Token handling (task 1.1)

- The owner's Mapillary client token sits in the main checkout's `.env` (git-ignored since commit c36e82b). `fetch_mapillary.py` reads `MAPILLARY_TOKEN` from the environment, or parses the file given by `--env-file` in Python. It never runs the file through a shell.
- The token goes only to `graph.mapillary.com`, only in the `Authorization: OAuth` header. It is never printed, logged or written. The script refuses to write its output if the token appears in it.
- Checked on 2026-12-27: the token's bytes appear in no file of the worktree, the raw imagery folder or the fetch log, and `git grep` for it finds nothing.

## Claims and sources

Every claim above, with the URL that supports it and the date checked (UTC).

| # | Claim | Source URL | Checked |
| --- | --- | --- | --- |
| 1 | Mapillary User Content is CC BY-SA unless Mapillary indicates otherwise; some may carry CC BY-NC-SA | https://www.mapillary.com/terms (Section 3) | 2026-12-27T14:59:00Z |
| 2 | Mapillary reserves every use not specifically authorized | https://www.mapillary.com/terms (Section 3) | 2026-12-27T14:59:00Z |
| 3 | Mapillary forbids extraction methods not approved by Mapillary | https://www.mapillary.com/terms (Section 5) | 2026-12-27T14:59:00Z |
| 4 | Mapillary developer apps must materially supplement Mapillary; logo and link for served images and for data Mapillary extracts | https://www.mapillary.com/terms (Section 11) | 2026-12-27T14:59:00Z |
| 5 | Mapillary states a derive permission for OpenStreetMap and Overture only | https://www.mapillary.com/terms (Section 13) | 2026-12-27T14:59:00Z |
| 6 | Mapillary terms effective 15 February 2024; text unchanged since the audit's read | https://www.mapillary.com/terms | 2026-12-27T14:59:00Z |
| 7 | Mapillary help article on licenses refused with HTTP 403, not checked | https://help.mapillary.com/hc/en-us/articles/115001770409-Licenses | 2026-12-27T14:59:08Z |
| 8 | Mapillary API: image fields, bbox under 0.01 square degrees, limit up to 5000, search rate limit 10,000 per minute, Authorization header | https://www.mapillary.com/developer/api-documentation | 2026-12-27T14:59:02Z |
| 9 | KartaView street images and 3D spatial data are CC BY-SA 4.0; free to adapt with credit "© Grab and KartaView Contributors" | https://kartaview.org/terms (text in https://kartaview.org/main.227ef24006ea840a0924.js) | 2026-12-27T15:01:29Z |
| 10 | KartaView terms restrict Grab Platform content "save where stated otherwise" | https://kartaview.org/terms (same bundle) | 2026-12-27T15:01:29Z |
| 11 | CC BY-SA 4.0 defines Adapted Material, allows attribution by hyperlink, and requires a same-elements license for adaptations | https://creativecommons.org/licenses/by-sa/4.0/legalcode.en | 2026-12-27T15:14:48Z |
| 12 | Mapillary: 113,876 images seen, 96,496 inside Medford, 560 requests, none capped, no errors | https://graph.mapillary.com/images (saved file `mapillary_images_medford.json`) | 2026-12-27T15:20:32Z |
| 13 | Mapillary photo within 25 m of 0.431 of public street length and 0.371 of all street length | https://graph.mapillary.com/images (same file) | 2026-12-27T15:20:32Z |
| 14 | KartaView: 1,817 photos seen, 1,686 inside Medford, 297 requests all apiCode 600 | https://api.kartaview.org/2.0/photo/ (saved file `kartaview_grid_300m_r215.json`) | 2026-12-27T15:12:11Z |
| 15 | KartaView photo within 25 m of 0.111 of public street length and 0.088 of all street length | https://api.kartaview.org/2.0/photo/ (same file) | 2026-12-27T15:12:11Z |
| 16 | 3,561 structures faced by Mapillary, 508 by KartaView | https://graph.mapillary.com/images and https://api.kartaview.org/2.0/photo/ (saved files above) | 2026-12-27T15:20:32Z |
| 17 | KartaView 50 m search at 42.4184, -71.1062 returns the same photos as the 215 m search within 50 m | https://api.kartaview.org/2.0/photo/?lat=42.4184&lng=-71.1062&radius=50&itemsPerPage=100 | 2026-12-27T15:12:49Z |
| 18 | Mapillary help article "CC-BY-SA license for open data": all images CC-BY-SA; model credit names title, user and license; contact support@mapillary.com. Text supplied by the owner from a browser, since the page refuses automated requests | https://help.mapillary.com/hc/en-us/articles/115001770409-Licenses | 2026-12-27T15:39:23Z |

## Not verified

- Whether Mapillary approves this use. Needs Mapillary's written word (owner's call).
- Mapillary's help article on licenses, by this project's own fetch (HTTP 403). The owner's browser copy is quoted above. Whether it is the same article as the URL's slug "Licenses" was not confirmed.
- The license shown on each Medford photo page, on either service.
- Whether the attribute list is Adapted Material under copyright law.
- The real field of view of each camera.

## Verification

Check that every row of the claims table cites a URL and a UTC check date:

```sh
python3.13 -I -c "
import re
t=open('docs/medford/photo-facades-gate.md').read()
s=t.split('## Claims and sources')[1].split('## Not verified')[0]
rows=[r for r in s.splitlines() if re.match(r'\| \d+ \|',r)]
bad=[r[:40] for r in rows if not (re.search(r'https?://',r) and re.search(r'20\d\d-\d\d-\d\dT\d\d:\d\d:\d\dZ',r))]
print('claim rows',len(rows),'missing url or date',len(bad),bad)"
```

Output on 2026-12-27:

```
docs/medford/photo-facades-gate.md claim rows 18 missing url or date 0 []
```
