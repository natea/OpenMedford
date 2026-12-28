# SeeClickFix reports in the walk: exploration

Status: exploration with a small working prototype. Not a production feature. Checked 2026-12-27 (US Eastern), from a laptop, with anonymous public GET requests only. Nothing was created, commented on, voted on, flagged or closed on any SeeClickFix host, and no account or token was used.

Prototype: [`seeclickfix/index.html`](../../seeclickfix/index.html) with [`scf.mjs`](../../seeclickfix/scf.mjs) (pure helpers), [`app.mjs`](../../seeclickfix/app.mjs) (UI) and [`scf.test.mjs`](../../seeclickfix/scf.test.mjs) (8 Node tests).

## Summary

- **Read works from a static page.** The SeeClickFix API v2 (`https://seeclickfix.com/api/v2/...`) answers anonymous GETs with `access-control-allow-origin: *`. A browser page on `http://127.0.0.1` fetched it directly. No proxy and no key are needed for reading.
- **Open311 does not work from a browser.** `https://seeclickfix.com/open311/v2/...` returned no CORS headers on GET or on a POST preflight. It is usable from a server or a build script only.
- **Both cities are active.** Cambridge is place 9833 (`/cambridge`, organization "Cambridge, MA"), 41 request types at Central Square. Medford is place 9838 (`/medford_3`, organization "City of Medford"), 62 request types at Medford Square. Both had reports created on the day of the check.
- **Submitting from our page needs a signed-in SeeClickFix user.** API v2 says "Issues can be created by any authenticated user." A static site cannot hold that secret. Recommendation: deep-link to the official SeeClickFix report page with the location prefilled. That link was checked in a browser and drops the pin at the given point.
- **Rate limit is 20 requests per minute** (documented) and the **data license is CC BY-NC-SA 3.0 US with attribution to seeclickfix.com**, plus a request to contact SeeClickFix before reusing "large portions" of data. This favors live, on-demand fetches for small areas over a bulk snapshot published with the repository.
- **Recommended architecture:** live fetch from the browser for nearby reports, small client-side cache and self-imposed rate limit, sanitize to an allowlist before rendering, a separate removable overlay, and a deep link for submission. No proxy, no snapshot in git.

## 1. Read access

### Endpoints

| Purpose | Endpoint | Key needed | CORS observed |
| --- | --- | --- | --- |
| Issues near a point | `GET /api/v2/issues?lat=..&lng=..&zoom=..` | No | `*` |
| Issues in a bounding box | `GET /api/v2/issues?min_lat=..&min_lng=..&max_lat=..&max_lng=..` | No | `*` |
| Issues in a city | `GET /api/v2/issues?place_url=cambridge` | No | `*` |
| Places near a point | `GET /api/v2/places?lat=..&lng=..` | No | `*` |
| Request types at a point | `GET /api/v2/issues/new?lat=..&lng=..` | No | `*` |
| Questions for a request type | `GET /api/v2/request_types/:id` | No | `*` |
| Open311 requests near a point | `GET /open311/v2/requests.json?lat=..&long=..` | No | none |
| Open311 services near a point | `GET /open311/v2/services.json?lat=..&long=..` | No | none |
| Open311 per organization | `GET /open311/v2/:organization_id/requests.json` | No | n/a, see below |

Documented `GET /api/v2/issues` parameters ([dev.seeclickfix.com/v2/issues](https://dev.seeclickfix.com/v2/issues/)): `page`, `per_page` (default 20, maximum 100, 20 with `details=true`), `status` (open, acknowledged, closed, archived; default open,acknowledged,closed), `sort` (updated_at, created_at, rating, distance), `sort_direction`, `after`, `before`, `updated_at_after`, `updated_at_before`, `search`, `request_types`, `details`. The `address` geography is deprecated. Pagination returns `metadata.pagination` with `entries`, `pages`, `next_page_url`. The overview says most responses return `Last-Modified` and `ETag` for conditional requests; I did not test 304 handling.

`/open311/v2/9833/...` and `/open311/v2/9838/...` returned `404 {"description":"Invalid Organization ID"}`. The place ID is not the Open311 organization ID. The unscoped lat/long form worked. I did not find the organization IDs.

### Calls made (all anonymous GET, 2026-12-27 about 14:30 US Eastern)

Response times are single samples from one laptop. Counts are what the server returned at that moment.

| Call | HTTP | Time | Returned | `entries` | Notes |
| --- | --- | --- | --- | --- | --- |
| `/api/v2/places?lat=42.3736&lng=-71.1097` | 200 | 0.22 s | 20 places | 75469 | Cambridge (9833) listed, plus neighborhoods |
| `/api/v2/places?lat=42.4184&lng=-71.1062` | 200 | 0.29 s | 20 places | 75469 | Medford (9838) listed |
| `/api/v2/issues?lat=42.3655&lng=-71.1037&zoom=17&per_page=100` (Central Square) | 200 | 1.83 s | 68 | 68 | Open 11, Acknowledged 29, Closed 28. Created 2019-07-17 to 2026-12-23 |
| `/api/v2/issues?place_url=cambridge&per_page=100` | 200 | 2.76 s | 100 | 2987 | Open 70, Ack 16, Closed 14. Page 1 created 2026-12-23 to 2026-12-27 |
| `/api/v2/issues?min_lat=42.360&min_lng=-71.110&max_lat=42.370&max_lng=-71.095&per_page=100` | 200 | 2.27 s | 100 | 430 | Open 17, Ack 21, Closed 62 |
| `/api/v2/issues?place_url=cambridge&status=closed&per_page=100` | 200 | 2.23 s | 100 | 331 | All Closed |
| `/api/v2/issues?lat=42.4184&lng=-71.1062&zoom=17&per_page=100` (Medford Square) | 200 | 1.16 s | 42 | 42 | Open 21, Ack 21. Created 2017-03-16 to 2026-11-07 |
| `/api/v2/issues?place_url=medford_3&per_page=100` | 200 | 2.61 s | 100 | 4491 | Open 68, Ack 17, Closed 15. Page 1 created 2026-12-15 to 2026-12-27 |
| `/api/v2/issues?lat=42.3655&lng=-71.1037&sort=distance&per_page=5&details=true` | 200 | 2.33 s | 5 | | `sort=distance` accepted |
| `/api/v2/issues/new?lat=42.3655&lng=-71.1037` | 200 | 0.28 s | 41 types | | Cambridge request types |
| `/api/v2/issues/new?lat=42.4184&lng=-71.1062` | 200 | 0.18 s | 62 types | | Medford request types |
| `/api/v2/request_types/14027` | 200 | 0.13 s | 1 | | Questions: summary (required), description, a note, one required select, issue_image |
| `/open311/v2/requests.json?lat=42.3655&long=-71.1037` | 200 | 0.66 s | 20 | | All `agency_responsible` "City of Cambridge". No CORS header |
| `/open311/v2/requests.json?lat=42.4184&long=-71.1062` | 200 | 0.39 s | | | Medford requests. No CORS header |
| `/open311/v2/services.json?lat=42.3655&long=-71.1037` | 200 | 0.37 s | | | Cambridge services |
| `/open311/v2/9833/services.json` and `.../9838/...` (4 calls) | 404 | ~0.1 s | | | "Invalid Organization ID" |
| `https://test.seeclickfix.com/api/v2/issues?lat=42.3655&lng=-71.1037&per_page=5` | 200 | 4.14 s | 5 | | Returned New Haven test issues, not Cambridge |
| `https://test.seeclickfix.com/open311/v2/services.json?lat=..` | 200 | 0.31 s | `[]` | | No services at Cambridge on that host |
| `https://int.seeclickfix.com/open311/v2/services.json?lat=..` | 200 | 0.63 s | | | Has a "City of Cambridge" org with different service codes (e.g. 51806) |
| `/api/v2/places/9833`, `/api/v2/places/9838` | 200 | | | | `html_report_url` `https://seeclickfix.com/cambridge/report`, `.../medford_3/report` |
| The prototype in a browser, `GET /api/v2/issues?min_lat=42.36325&...&status=open%2Cacknowledged&sort=updated_at&per_page=100` | 200 | | 95 shown | | Fetched from `http://127.0.0.1:8017` with no proxy |

Raw responses were saved to `seeclickfix/samples/*.local.json`. They are already ignored by the existing `*.local.*` rule in `.gitignore` (checked with `git check-ignore`), so **no `.gitignore` change was made**. They contain reporter names and photo URLs and must not be committed.

### Fields

Every issue object in v2 list responses had these keys: `acknowledged_at, address, closed_at, comment_url, created_at, description, flag_url, html_url, id, lat, lng, media, point, private_visibility, rating, reopened_at, reporter, request_type, show_blocked_issue_text, status, summary, transitions, updated_at, url`.

- `reporter`: `id, name, role, avatar {full, square_100x100}, witty_title, civic_points`
- `media`: `video_url, image_full, image_square_100x100, representative_image_url`
- `request_type`: `id, title, organization, url, related_issues_url`
- `status` values seen: `Open`, `Acknowledged`, `Closed`.

Open311 request objects had: `address, address_id, agency_responsible, description, expected_datetime, lat, long, media_url, requested_datetime, service_code, service_name, service_notice, service_request_id, status, status_notes, updated_datetime, zipcode`.

Common Cambridge types near Central Square: Bike Lane Obstruction (27 of 68), Bike Rack Request, Concrete Sidewalk Replacement (Internal), Bike Rack/Bike Repair Station Damage. Common Medford types near Medford Square: Pothole (9 of 42), Other, Sidewalk Issue, Illegal Dumping, Tree Pruning Request.

### Rate limits, paging, CORS

- Documented: "The rate limit allows for up to 20 requests per minute. Rate limit is subject to change." Over the limit: `429` with `Retry-After`. Abuse: `403`. ([dev.seeclickfix.com](https://dev.seeclickfix.com/)) No rate-limit headers appeared on successful responses, so a client cannot see its remaining budget.
- The limit is per client. In a static page each visitor's browser is its own client, so live fetches spread naturally. The prototype limits itself to 6 requests per minute and refetches only after the search point moves 75 m.
- The docs require a User-Agent and ask anonymous callers to add identification. Browsers send their own User-Agent and a page cannot set it. Our scripts used a generic `open-cambridge-exploration` value.
- CORS: v2 sends `access-control-allow-origin: *` on GET and answers a POST preflight with `access-control-allow-headers: content-type`. Open311 sends none.
- Responses carry `Cache-Control: max-age=0, private, must-revalidate`, so the browser will not cache them for us.

## 2. Coverage

- **Cambridge:** active on SeeClickFix as place 9833 "Cambridge", url name `cambridge`, request-type organization "Cambridge, MA". 2987 entries for `place_url=cambridge` with the default status filter, newest created 2026-12-27T14:24. At Central Square 41 request types were offered, all allowing guest and anonymous reporting. Two belong to internal organizations and are private: "Special Event Setup" (City Special Event Requests (INTERNAL USE ONLY)) and "Dedication Sign Request" (City Dedication Sign Requests (INTERNAL USE ONLY)). Types: Abandoned Bicycle; Bike Lane Obstruction; Bike Rack Request; Bike Rack/Bike Repair Station Damage; Botanical Obstruction; Construction Complaint; Dumping in Storm Drain; Fresh Pond Reservation Issue; Graffiti; Icy or Snowy Bike Lane; Icy or Snowy Street; Icy or Unshoveled Sidewalk; Leaf Blower Complaint; Manhole/Street Drain Issue; Missed Food Waste Pickup (Green Bin); Missed Holiday Tree Pickup; Missed Recycling Pickup; Missed Trash Pickup; Missed Yard Waste Pickup; Needle Pickup; Other; Overflowing Public Trash/Recycling Receptacle; Park Equipment Repair; Park Maintenance Request (General); Park Surface Repair; Pavement Marking Issue; Pothole; Roadkill / Dead Animal; Rodent Sighting; Sidewalk Defect; Sidewalk Obstruction; Streetlight Defect; Traffic Sign Issue; Traffic/Pedestrian Signal Issue; Tree Planting Request; Tree Pruning Request; Tree Removal Request; Tree Stump Removal Request; Trees - General Inquiry. I did not verify the name "Commonsense"; SeeClickFix calls the place "Cambridge".
- **Medford:** active as place 9838 "Medford", url name `medford_3`, organization "City of Medford". 4491 entries for `place_url=medford_3`, newest created 2026-12-27T14:18. At Medford Square 62 types were offered. Some route elsewhere by phone, stated in the type title itself:
  - "Abandoned Vehicle - REQUESTS SUBMITTED HERE WILL NOT BE ADDRESSED BY MEDFORD POLICE. PLEASE CALL 781-395-1212." (`block_submission: true`)
  - "City of Medford FREE Composting Program Questions? - Please contact service provider, Garbage to Garden directly ..." (`block_submission: true`)
  - "Fire Pit - Please CALL (781) 395-1212 to report", and several types with emergency notices (Noise, Parking and Traffic, Traffic Signal, Drainage/Flooding, Electrical Wires Down, Domestic Water & Sewage).
  - "Graffiti - Public Property" is `private_visibility: true`. "Trees: Fallen / Broken Limbs" does not permit guest reporting.
  - Full Medford list: Abandoned Pet Report; Abandoned Vehicle (blocked); Animal Waste in a Park; Barking Complaint; Bicycle Rack Request; Bicycle Road Hazard; Broken Glass (in a Park); Composting Program Questions (blocked); Clippership Pop-up; Crosswalk Needs Repainting; Dead Animal; Dog Bite (Animal on Animal); Dog Bite (On Human); Dog Off Leash; Domestic Water & Sewage; Drainage/Flooding Issue; Electrical Wires Down; Fire Pit; Food Facility; Graffiti - Private Property; Graffiti - Public Property; Illegal Dumping; Lost Animal; Manhole/Catch Basin; Missed Recycling; Missed Trash; Missed Yard Waste; Noise Complaint; Nuisance Wildlife; Other; Overflowing Public Trash (Not at a Park); Overflowing Trash - Park; Park Play Structure Issue; Parking and Traffic Issue(s); Permit Parking Issue; Pothole; Private Property Issue; Public Health Nuisance - Odors; Repaint Bike Lane(s); Residential Property Issue; Residential Property Issue (Tenant); Residential or Commercial Demolition and/or Construction; Restricted Way Enforcement; Roadwork / Street Construction Topics; Rodents or Other Pests; Sick or Injured animal; Sidewalk Issue (asphalt/concrete); Sidewalk: Snow/Ice Removal; Speed Enforcement; Stop Sign/Light Enforcement; Street Light Issue; Street Signage; Streets: Snow/Ice Removal; Swimming pool issue; Traffic Signal Issue; Tree Health Assessment Request; Tree Planting Request; Tree Pruning Request; Tree Stump Removal Request; Trees: Fallen / Broken Limbs; Water Meter; Work Before or After Permitted Hours.
- The request-type list depends on the point. A point near a city line can offer types from more than one organization; the app must group by `organization`.
- **The 3D walk on this branch models Cambridge only.** A separate Medford Walk exists on the `medford-walk` worktree (`medford/walk/index.html`, hash `#east,north,heading` in feet from origin 763000, 2978000 on EPSG:2249). The prototype links Medford reports to it and shows it beside the list. Until both are on one branch, serve that worktree separately and pass `?medfordWalk=http://127.0.0.1:8018/medford/walk/index.html` ([screenshot](desktop-medford-walk.png)). Its extent is approximated by the box of its tile manifest (1000 ft tiles, x -13 to 9, y -9 to 12).

## 3. Submit

From the docs ([reporting](https://dev.seeclickfix.com/v2/issues/reporting/), [authentication](https://dev.seeclickfix.com/v2/overview/authentication/), [recommendations](https://dev.seeclickfix.com/v2/recommendations/)):

- Three steps: `GET /issues/new?lat&lng` for request types, `GET /request_types/:id` for questions, then `POST /api/v2/issues`.
- "Issues can be created by any authenticated user." Required: `address`, `lat`, `lng`, `request_type_id`, `answers` (when questions are required). Optional `anonymize_reporter`, device fields. Photo: "you must use multipart form data not json", as `answers[issue_image]`. Responses: `201`, `422` with field errors, or `202 {"metadata":{"moderated":true}}`.
- Auth options: a Personal Access Token (a secret, "Authorization: Bearer") or OAuth2. OAuth needs an application registered by emailing SeeClickFix with organization and contact details and a callback URI. The page then describes an implicit flow returning an `access_token` to the redirect URI.
- `permit_guest_reporting` and `permit_anonymous_reporting` are true for every Cambridge type and most Medford types. These flags describe what the official SeeClickFix apps allow. The v2 API docs still say creation requires authentication. I did not test an unauthenticated POST (that would be a production write).
- The recommendations page says Open311 "does not require authentication" for reporting. The GeoReport v2 standard normally requires an `api_key` for POST; I could not re-read the spec (wiki.open311.org failed with a TLS error and a 404 over http), so that point is unverified. Open311 has no CORS, so it would need a server anyway.
- **Sandbox:** the v2 overview says "Testing can be done on the test.seeclickfix.com subdomain. This subdomain has data replicated from production." The Open311 page links "Test (sandbox)" to `https://int.seeclickfix.com/open311/v2`. Both answer GETs anonymously. **I did not submit a test report.** Reasons: v2 on the test host still requires an authenticated user, which means creating an account (forbidden here); Open311 on `int` might accept an anonymous POST, but the host replicates organizations from production, and I could not confirm that it never emails staff at the replicated "City of Cambridge" organization. A sandbox write that might notify a real person breaks the "no messages to anyone" rule. Open question for the owner below.
- **Deep link (recommended):** `https://seeclickfix.com/web_portal/community/report/location?device_os=Portal3-DesktopWeb&lat=<lat>&lng=<lng>`. This is the form the official `/cambridge/report` page embeds. Opened in a browser at 390 px wide with Medford Square coordinates, it showed "Select a Location" with the pin at Medford Square ([screenshot](phone-official-deeplink.png)). I stopped there and did not press "Confirm Location". The official page then handles request type, questions, photo, sign-in or guest reporting, and terms.

## 4. Phone and GPS flow

Built in the prototype:

1. Page opens at a default point (Central Square on desktop, or `?place=medford`). "Use my location" starts `navigator.geolocation.watchPosition` with `enableHighAccuracy: true, maximumAge: 10000, timeout: 20000`. Nothing is requested until the user taps.
2. Geolocation needs a secure context. `localhost` and `127.0.0.1` count; a phone reaching a laptop by LAN IP over plain HTTP does not. The page checks `isSecureContext` and says so. For phone testing, serve over HTTPS (the published GitHub Pages site is HTTPS) or a tunnel.
3. If permission is declined, unavailable, or accuracy is worse than 100 m, the page says so and the user taps the map to set the point. Tapping the map always works.
4. The user's fix is drawn as a dot with an accuracy circle of the reported radius. Reports are dots colored by status. Rings at 100 m and the chosen radius (150, 250 or 500 m).
5. The list is sorted by great-circle distance from the search point and shows distance, request type, status, short summary, street (house number removed), reported and updated dates, a "View on SeeClickFix" link and, inside Cambridge, "Stand here in the walk".
6. Refetch only when the fix moves 75 m or more, and at most 6 requests per minute.

Walk integration, without touching generated bundles:

- The walk's hash `walk.html#point=<east>,<north>` takes local east and north in US survey feet from origin 761000, 2963000 in EPSG:2249 (`viewer/walk.js` line ~3696). `scf.mjs` ports `layers/shapes.py` `local()` (Lambert Conformal Conic, GRS 1980) to JavaScript. Tests match the Python output to 0.05 ft at three points. In the browser, the walk opened at `#point=2266,-4534` reported its own street-photo viewpoint as 42.36541, -71.10371, about 10 m from the input 42.3655, -71.1037 (the walk snaps to the nearest street).
- On desktop, `?walk=1` shows the walk beside the list in an iframe, and selecting a report moves it. On phones the iframe is hidden and each report has a link instead.
- Markers *inside* the 3D scene need a small hook in `viewer/walk.js` (see task list). Not done here.

## 5. Privacy and rights

What reports contain (in the saved samples): every issue in the four main samples carried a `reporter.name` (309 of 310 had a name that did not look anonymous), avatars, and many carried photos (Central Square 51 of 68, Medford Square 20 of 42, Cambridge page 60 of 100, Medford page 56 of 100). Free-text `summary` and `description` can name people; one nearby Cambridge summary reads "Inappropriate behavior of Police Officer".

Rules used in the prototype (enforced in `sanitize()` in `scf.mjs`, tested):

- Allowlist only: `id, status, summary (80 chars), request type, organization, created, updated, lat, lng, approximate street, link`. Reporter, avatar, role, media, description, comments, answers and `transitions` are never copied, so they cannot be rendered by mistake.
- Coordinates rounded to 4 decimals (about 10 m). Leading house numbers are removed from addresses.
- Issues with `private_visibility: true` are dropped. Links are kept only if they are `https://seeclickfix.com/issues/...`.
- Content Security Policy allows images only from `self`, `blob:` and `data:`, so SeeClickFix photo URLs cannot load even if a future change slips one through. `referrer` is `no-referrer` and fetches use `credentials: "omit"`.
- All text is inserted with `textContent`, never HTML.
- Summaries remain free text. A real build should consider showing the request type only and hiding the summary unless it equals the type, or adding a review step.

Submit design: the photo input re-encodes through a canvas to JPEG at most 1600 px. The output contains pixels only, so EXIF GPS, camera serial and timestamps are gone. The page tells the user to check the frame for faces and plates. In the prototype the photo never leaves the device. With the deep-link flow the user uploads on the official SeeClickFix page, outside our control; we should say that the official page receives the original file unless the user strips it first.

Terms (quoted from [dev.seeclickfix.com](https://dev.seeclickfix.com/), "Data License"):

> SeeClickFix data sources, including XML, RSS, KML and JSON, are licensed under a Creative Commons Attribution-Noncommercial-Share Alike 3.0 United States License. Attribution should be to seeclickfix.com. Persons or organizations wishing to reuse large portions (ie., more than occasional queries) of data are required to contact us first ...

Consequences: credit "seeclickfix.com" next to the overlay; the overlay inherits NonCommercial and ShareAlike, which differ from this repository's own license (`LICENSE`), so the data must stay out of the repository and out of release bundles; bulk snapshots need SeeClickFix's agreement first. `https://seeclickfix.com/terms_of_use` redirects to `https://www.civicplus.com/terms-of-service`, which returned 403 to a script, so the site terms of use were **not read**. A human should read them before publishing.

## 6. Factual layer

- The overlay is a separate page under `seeclickfix/`. It adds nothing to `data/`, `evidence/`, `verify/`, atlas or walk bundles. Removing it means deleting that folder.
- Header badges say "Prototype" and "Third-party overlay" and state that reports are unverified and not part of the building or evidence records.
- The footer names the source, says live API or local sample, and gives the fetch time in UTC and the license.
- Reports are never matched to buildings or parcels. If a future build links a report to a footprint, it must follow AGENTS.md: snapshot and row, cited source, and an unresolved state when the match is uncertain.

## Recommended architecture

| Option | Verdict |
| --- | --- |
| **Live fetch from the browser (v2)** | **Recommended.** Works today (CORS `*`, no key). Data stays fresh, stays out of git, and per-visitor rate limits spread load. Cost: 1 to 3 s per request; offline use not possible. |
| Prebuilt snapshot in the repo | Not recommended. License is NC-SA and differs from the repo; "large portions" need SeeClickFix's consent; data goes stale; the snapshot holds names and photo URLs unless scrubbed. |
| Small proxy | Only if we later need Open311, caching across visitors, or authenticated submit. Adds hosting, a secret and an operator. Not needed for read plus deep-link submit. |
| Submit via API in our page | Not recommended now. Needs OAuth app registration with SeeClickFix and token handling. |
| **Submit via deep link** | **Recommended.** No secrets. Official page handles sign-in or guest reporting, terms and photos. Verified to prefill the pin. |

## Prototype

Run from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
# open http://127.0.0.1:8000/seeclickfix/index.html?walk=1
# or   http://127.0.0.1:8000/seeclickfix/index.html?place=medford
# offline, from the ignored samples: add &sample=1
node --test seeclickfix/scf.test.mjs
```

(Port 8000 was busy with another process during this check, so the screenshots were taken on port 8017.)

URL options: `place=central|harvard|medford`, `walk=1` (desktop iframe), `report=1` (open the report panel), `sample=1` (read `seeclickfix/samples/*.local.json` instead of the live API).

Screenshots (live API, 2026-12-27 about 19:38 to 19:40 UTC):

- [desktop-central.png](desktop-central.png): 1360 px wide, Central Square, 95 open or acknowledged reports within the 250 m box, nearest 8 m; walk at Mass Ave at Prospect beside it.
- [phone-medford-list.png](phone-medford-list.png): 390 px wide, Medford Square, 93 reports, map above the list.
- [phone-medford-report-dryrun.png](phone-medford-report-dryrun.png): report panel with live Pothole questions (two required selects) and the dry-run payload, marked "Not sent".
- [desktop-medford-walk.png](desktop-medford-walk.png): Medford Square, 93 reports, the Medford Walk beside the list, served from the `medford-walk` worktree on port 8018.
- [phone-official-deeplink.png](phone-official-deeplink.png): the official SeeClickFix location step opened by the deep link, pin at Medford Square.

What works: live nearby list sorted by distance, 2D map, GPS with accuracy and tap fallback (permission prompt path not exercised in headless Chrome), request types and questions loaded live, EXIF-stripping re-encode, dry-run payload, official deep link, walk deep link and side-by-side walk for Cambridge.

Not done or not verified: markers inside the 3D scene; a real GPS session on a phone; the HTTPS phone path; the photo re-encode was not run with a real camera file in this check; whether the deep-linked portal keeps the pin through guest reporting to completion (stopped at the first step on purpose).

## Open questions

1. May we contact SeeClickFix (dev support) to confirm display terms, ask whether `int.seeclickfix.com` sends notifications, and request one sandbox test? That message must come from the owner.
2. Should summaries be shown at all, given they are free text and can name people?
3. Do we want closed reports by default? Near Central Square closed reports are about 40 percent of the default response.
4. Open311 organization IDs for Cambridge and Medford are unknown (place IDs 9833 and 9838 are rejected).
5. The site terms of use at civicplus.com were not readable by script. A human should read them.
6. Is a Medford walk planned? Without it Medford stays 2D only.

## Task list for a real build

1. Owner reads CivicPlus terms and, if needed, writes to SeeClickFix about display, attribution and rate limits.
2. Add an overlay toggle to the walk (`viewer/walk.js`) that lazy-loads `seeclickfix/scf.mjs`, fetches reports for the current block, and draws billboard markers at `local(lon, lat)` on the terrain height. Rebuild `walk/app.js` from source with the existing build; never hand-edit the bundle.
3. Marker click opens a card with the same allowlisted fields and the SeeClickFix link. Label "SeeClickFix · unverified · fetched HH:MM".
4. Add a phone mode to the walk: GPS position as the walker, with snapping to the nearest street (`nav.nearest`) and the same 75 m refetch rule.
5. "Report here" button in the walk opens the official deep link with the walker's position.
6. Shared rate gate and in-memory cache keyed by rounded bounding box; honor `429 Retry-After`; try `ETag` conditional requests.
7. Move `scf.test.mjs` under a folder covered by `check_project.py --viewer`, or add `seeclickfix` to its test folders.
8. Accessibility pass: keyboard focus for list and markers, color plus text for status, map alternative text.
9. Phone checks over HTTPS on iOS Safari and Android Chrome: permission prompt, denied path, accuracy circle, battery use of `watchPosition`.
10. If in-page submission is ever wanted: register an OAuth app with SeeClickFix, use the authorization code flow with PKCE, keep tokens in memory only, strip EXIF before upload, and show the 202 moderation case.
