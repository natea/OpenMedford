# Street-level imagery in Medford

Task 1.4 of the OpenSpec change `port-to-medford`. This note records how much street-level photo coverage of Medford, Massachusetts, can be measured on Mapillary and KartaView without an account or key, what each service's license says, and what a contributor may do with those photos.

All checks ran on 2026-12-27 (UTC) from one machine, with anonymous requests only. Raw responses are in `sources/medford/imagery/` (kept out of git) and each one is registered with its SHA-256 in [`data/medford/source-dates.d/imagery.csv`](../../data/medford/source-dates.d/imagery.csv).

## What a contributor may do

1. **Link, do not copy.** Cite a Mapillary or KartaView photo in an evidence record by its page URL, the photo's capture date as the service shows it, the service name and the date you checked it. The photo stays on the service.
2. **Never store images in the repository.** No photos, thumbnails, crops, screenshots, tiles or downloaded sequences. This follows decision 3 of the design and the project rule against faces, plates and location metadata in the repo. Both services blur faces and plates by machine, and Mapillary asks users to report what the blurring misses. Machine blurring is not a guarantee.
3. **Attribute every link.**
   - Mapillary: name Mapillary and the license, for example "Photo: Mapillary, CC BY-SA 4.0". Mapillary's terms ask anyone who serves its images or integrates data it extracts to show the Mapillary logo and link to Mapillary. A plain text link to the photo page is the minimum for an evidence record.
   - KartaView: use the credit "© Grab and KartaView Contributors" and the license, for example "Photo: © Grab and KartaView Contributors, CC BY-SA 4.0".
4. **Treat a photo as an observation, not a measurement.** Record what the photo shows, its capture date and its limits (angle, distance, blur). A photo alone does not update the map. Follow the [evidence guide](../../evidence/README.md).
5. **Do not derive map data from these photos into project tables.** Images are CC BY-SA 4.0. Anything adapted from them would carry share-alike terms into the project's data, which the design keeps free of share-alike outside the separate OpenStreetMap layer. Mapillary's permission to derive data is stated for OpenStreetMap, not for this project.
   - **The one exception, pending the owner's gate decision:** the separate photo layer `data/medford/photo/` proposed by the OpenSpec change `medford-photo-facades`. It would hold only coarse observations of building fronts (storeys visible, wall material class, palette colour, roof form, shopfront yes or no), under its own CC BY-SA 4.0 license file and credits, removable by one build switch, and never joined into any other table, `evidence/` or exports. It does not exist until the owner answers task 1.6 of that change. The gate note is [photo-facades-gate.md](photo-facades-gate.md). Until then, and for every other table always, this rule stands.
6. **Do not try to unblur or identify anyone.** Mapillary's terms forbid it, and the project's privacy rules forbid it.

## Coverage results

### KartaView: measured

KartaView's public photo search answered without a key. I sampled Medford on a regular grid and asked for every photo within 200 m of each grid point.

| Measure | Value |
| --- | --- |
| Grid spacing / search radius | 400 m / 200 m |
| Grid points inside the Medford boundary | 139 |
| Points with at least one photo within 200 m | 88 (share 0.633) |
| Points that hit the 100-photo page limit | 0 |
| Distinct photos seen | 1,031 |
| Distinct sequences seen | 79 |
| Earliest and latest capture date (`shotDate`) | 2016-06-14 and 2024-11-11 |
| Photos by capture year | 2016: 17, 2017: 15, 2018: 757, 2019: 58, 2022: 85, 2024: 99 |
| Visibility of photos seen | all 1,031 `public` |

Reproduce (from `sources/medford/imagery/`):

```sh
python3.13 -I scripts/kartaview_grid.py raw/nominatim_medford.json raw/kartaview_grid_400m_r200.json 400 200
python3.13 -I scripts/kartaview_summary.py raw/kartaview_grid_400m_r200.json
```

Output of the summary on the saved file (sha256 `9edde6f6...f2a234`):

```
spacing_m 400.0 radius_m 200 retrieved_utc 2026-12-27T03:08:28Z
grid_points 139 api_codes {600: 139}
points_with_photo 88 share 0.633
points_capped_at_100_hasMoreData 0
distinct_photos_seen 1031 distinct_sequences_seen 79
shotDate_min 2016-06-14 13:00:31.000 max 2024-11-11 20:25:30.000
photos_by_shot_year {'2016': 17, '2017': 15, '2018': 757, '2019': 58, '2022': 85, '2024': 99}
visibility {'public': 1031}
```

Limits of this measure:

- It measures area, not streets. Grid points also fall in the Middlesex Fells, the Mystic River and other places with no street. A share of street length covered needs the street network from task 1.3 and a nearest-photo test per street segment.
- The 200 m circles cover about 78.5 percent of each 400 m cell (π × 200² / 400²). Photos in the gaps are not seen. The 1,031 count is a lower bound for Medford.
- 757 of the 1,031 photos were taken in 2018. Most KartaView coverage is about eight years old.
- The boundary is OpenStreetMap relation 1931997 from Nominatim, used only to place points. It is not the MassGIS town boundary.
- The script keeps only photo id, sequence id, position, capture date, upload date, distance and visibility. It drops user names and account fields before saving.

KartaView's sequence search by bounding box answered `Restricted access!` (apiCode 400). I stopped there and did not retry it.

### Mapillary: not measured

No Mapillary coverage number was reachable without a key.

- The public coverage vector tiles (`mly1_public`) returned HTTP 403 with an empty body.
- The Graph API image search returned the error "Invalid OAuth 2.0 Access Token" (code 190).
- Mapillary's terms (Section 11) require every application using the API or vector tiles to register for a client id. The Mapillary web app carries its own client token in its page. Using it would work around the refusal, so I did not.
- Mapillary's help article on licenses returned HTTP 403. Not checked.

**What would settle it:** the owner registers a free Mapillary developer application, accepts the developer terms and runs the same grid or a tile count with that token. That is an account step, so it is the owner's call.

### OpenStreetMap links to photos

An Overpass query counted Medford features that already link to a street photo: 2 nodes tagged `mapillary=*`, 0 tagged `kartaview=*` and 3 tagged `panoramax=*` (OSM base 2026-12-27T03:07:50Z). Query saved as `sources/medford/imagery/raw/overpass_photo_tags.ql`. Panoramax is a third open service not audited here.

## License terms

| Service | Images | Derived data | Attribution asked for |
| --- | --- | --- | --- |
| Mapillary | Other users' content under CC BY-SA (linked to 4.0), "unless we indicate otherwise"; some sets may carry CC BY-NC-SA | Data Mapillary extracts from images, via API or vector tiles, must show the Mapillary logo and link to Mapillary | Logo and link to Mapillary or the image page when serving images |
| KartaView | Street images and 3D spatial data under CC BY-SA 4.0 | Same license; "free to copy, distribute, transmit and adapt data" if you comply and credit | "© Grab and KartaView Contributors" |

KartaView's terms also say that, "save where stated otherwise", nobody may reproduce Grab Platform content or "use hyperlinks to connect or transmit" it without consent. The imagery is stated otherwise (CC BY-SA 4.0), so linking a photo page is within the license. This reading is mine and not confirmed by Grab.

## Claims and sources

Every claim above, with the URL that supports it and the date checked (UTC).

| # | Claim | Source URL | Checked |
| --- | --- | --- | --- |
| 1 | KartaView photo search answers anonymously with apiCode 600 | https://api.kartaview.org/2.0/photo/?lat=42.4184&lng=-71.1062&radius=200&itemsPerPage=5 | 2026-12-27T03:02:46Z |
| 2 | 88 of 139 grid points have a KartaView photo within 200 m; 1,031 photos, 79 sequences, dates 2016-06-14 to 2024-11-11 | https://api.kartaview.org/2.0/photo/ (139 queries, saved file `kartaview_grid_400m_r200.json`) | 2026-12-27T03:08:28Z |
| 3 | KartaView sequence search by bounding box refuses with Restricted access | https://api.kartaview.org/2.0/sequence/?bbTopLeft=42.4534451,-71.1498864&bbBottomRight=42.3954973,-71.0712966&itemsPerPage=5 | 2026-12-27T03:09:45Z |
| 4 | Mapillary coverage tiles return HTTP 403 without a token | https://tiles.mapillary.com/maps/vtp/mly1_public/2/14/4955/6056 | 2026-12-27T03:09:45Z |
| 5 | Mapillary Graph API requires an OAuth access token (error code 190) | https://graph.mapillary.com/images?bbox=-71.1498864,42.3954973,-71.0712966,42.4534451&limit=1 | 2026-12-27T03:09:45Z |
| 6 | Mapillary user content is CC BY-SA unless stated otherwise, linked to CC BY-SA 4.0; terms effective 15 February 2024 | https://www.mapillary.com/terms | 2026-12-27T03:08:50Z |
| 7 | Mapillary requires logo and link attribution for served images and extracted data, and a registered client id for developer tools | https://www.mapillary.com/terms | 2026-12-27T03:08:50Z |
| 8 | Mapillary forbids attempts to unblur or re-identify people or plates, and blurs faces and plates by machine | https://www.mapillary.com/terms | 2026-12-27T03:08:50Z |
| 9 | Mapillary help article on licenses refused with HTTP 403, not checked | https://help.mapillary.com/hc/en-us/articles/115001770409-Licenses | 2026-12-27T03:08:50Z |
| 10 | KartaView images and 3D spatial data are CC BY-SA 4.0; credit "© Grab and KartaView Contributors"; terms last modified 17 June 2025 | https://kartaview.org/terms (text served in https://kartaview.org/main.227ef24006ea840a0924.js) | 2026-12-27T03:09:13Z |
| 11 | KartaView terms restrict reproducing and hyperlinking Grab Platform content "save where stated otherwise" | https://kartaview.org/terms (same bundle) | 2026-12-27T03:09:13Z |
| 12 | KartaView blurs faces and number plates by machine | https://kartaview.org/main.227ef24006ea840a0924.js (FAQ text) | 2026-12-27T03:09:13Z |
| 13 | Secondary: Mapillary images CC BY-SA 4.0 with special permission to derive data for OpenStreetMap | https://wiki.openstreetmap.org/wiki/Mapillary | 2026-12-27T03:08:52Z |
| 14 | Secondary: KartaView images CC BY-SA 4.0 | https://wiki.openstreetmap.org/wiki/KartaView | 2026-12-27T03:08:51Z |
| 15 | Medford boundary used for the grid is OpenStreetMap relation 1931997 | https://nominatim.openstreetmap.org/search?city=Medford&state=Massachusetts&country=USA&format=json&polygon_geojson=1&limit=1 | 2026-12-27T03:02:30Z |
| 16 | OpenStreetMap has 2 `mapillary`, 0 `kartaview` and 3 `panoramax` tagged features in Medford | https://overpass-api.de/api/interpreter (query `overpass_photo_tags.ql`) | 2026-12-27T03:09:52Z |

## Not verified

- Mapillary coverage of Medford. Needs a registered developer token (see above).
- Coverage by street length for either service. Needs the task 1.3 street network.
- The exact photo page URL form for each service. The KartaView app defines the route `details/:id/:imageId`. I did not confirm which ids fill it. Mapillary's image page form was not checked. Copy the URL from the browser address bar when you cite a photo.
- Whether any Mapillary photos in Medford carry a license other than CC BY-SA. Check the license shown on each photo page before citing it.

## Verification

Check that every row of the claims table cites a URL and a UTC check date:

```sh
python3.13 -I -c "
import re
t=open('docs/medford/street-imagery.md').read()
s=t.split('## Claims and sources')[1].split('## Not verified')[0]
rows=[r for r in s.splitlines() if re.match(r'\| \d+ \|',r)]
bad=[r[:40] for r in rows if not (re.search(r'https?://',r) and re.search(r'20\d\d-\d\d-\d\dT\d\d:\d\d:\d\dZ',r))]
print('claim rows',len(rows),'missing url or date',len(bad),bad)"
```

Output on 2026-12-27:

```
claim rows 16 missing url or date 0 []
```
