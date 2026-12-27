# Critique r2: LIGHT, SKY, ATMOSPHERE AND POST

Critic: fresh eyes, round 2. I drove both running pages at http://127.0.0.1:8791/ in headless Chrome (playwright-core, Metal ANGLE) on 2026-12-27. The screenshots are in `/tmp/gauntlet/critique-r2/light/` and the scripts in `light/scripts/` (`shoot.cjs`, `probe.cjs`, `burst.cjs`). Timing data is in `light/run-all.json`.

- First page = Cambridge walk: Central Square `walk.html#street=central` and Norfolk St `#point=4338,-1581`, default look "Spring mist".
- Second page = Medford Walk: Medford Square `#medford-square`, Salem St `#-660.1,-190,88`, Vine St `#1032.2,197.1,169`, West Medford `#-7627.1,829.6,0` and Wellington `#5848.8,-2952.6,105`. Light stats report look `springAfterRain`, with shadows, post and film all on.

Each place has four frames at 1400x900 and 390x844: settled, after holding W for 5 s, after a 1.5 s left turn, and after dragging to look up. I also took four-heading sweeps of three Medford places (`sweep-med-*-grid.png`) and walking bursts of 8 frames at 350 ms intervals (`burst-*-grid.png`).

The blind pairs are in `light/ab/`, and `ab/key.txt` records which image is which. The UI chrome gives the cities away, so the blinding is weak. I judged light only.

## Verdicts

| Matched pair | Files (A/B per key.txt) | Verdict | Why (light only) |
| --- | --- | --- | --- |
| Commercial square, desktop: Central Sq vs Medford Square | `ab/square-d-1still` (A=Medford), `ab/square-d-2walked` (A=Medford), `ab/square-d-3turned` (B=Medford), `sweep-med-square-grid.png` | **TIE** | Medford's opening view has a real backlit sun glow and haze down High St. Tree shadows lie on the asphalt, and the facades on the shade side read darker. This is a clear advance on round 1. Cambridge is crisper and more evenly graded, with cleaner blue sky and saturation. Each wins on something different. |
| Commercial shops, desktop: Central vs Salem St | `sweep-med-salem-grid.png`, `med-salem-d-*.png` vs `cam-central-d-*.png` | **FIRST WINS** (narrowly) | Salem St's long brick facade (sweep h90) is lit evenly from end to end. The street trees standing in front of it cast no shadow on it, so the wall looks like a flat backdrop. The tower's upper floors fade well into haze (sweep h0). |
| Residential, desktop: Norfolk St vs Vine St | `ab/street-d-1still` (B=Vine), `ab/street-d-3turned` (B=Vine), `sweep-med-vine-grid.png`, `crop-vine-h90-tree-lawn.png` | **FIRST WINS** | Vine St is better than in round 1: there are soft shadows on the lawns, wall bases are darkened, and the haze down the street is good. But under the milky sky the whole frame is grey and soft. Lit and unlit house faces differ only slightly, and the cast shadows are pale. On Norfolk St, sun and shade are split hard on every house and across the pavement, and that split gives the street its depth. |
| Residential, desktop: Norfolk St vs Wellington (Third St) | `med-wellington-d-1still.png`, `burst-med-wellington-grid.png` vs `cam-norfolk-d-*.png` | **SECOND WINS** (narrowly) | This is the best Medford light I saw. Dappled tree shadows cross the whole road, the houses have a sun side and a shade side, and the street recedes into soft haze. It matches Norfolk St and has more atmosphere. |
| Phone, square: Central vs Medford Square | `ab/square-p-1still.png` (B=Medford) | **FIRST WINS** | On the phone, Medford's backlit view turns milky. The lower half of the road is a pale, low-contrast grey veil, and the sky around the sun is blown out (grey mean 179 versus 158 for Cambridge). Cambridge stays legible. |
| Phone, street: Norfolk vs Vine | `ab/street-p-1still.png` (B=Vine) | **FIRST WINS** | Same as desktop: Vine St looks grey and flat, and Norfolk St has a clear lit side. |
| Sky, looking up | `ab/*-4lookup.png`, `crop-sky-med-top-cam-bottom.png` (top Medford) | **FIRST WINS** (slightly) | Medford's sky is paler and washed out. Diagonal ray streaks across it read as a smeared post effect. Cambridge's blue is cleaner and its clouds are crisper. |
| Hitching and load | `run-all.json`, burst grids | **TIE** | Walking for 5 s, both pages hold a median and p95 of 16.7 ms everywhere. Worst single frames: Medford Vine walk 66.6 ms, Medford Square turn 50 ms, Cambridge Norfolk walk 50 ms. On the bursts, Medford is ready about 0.9 s after load and settled at 2.4 to 2.6 s; Cambridge's cover is gone at 1.9 s. No shadow popping or swimming showed in the walking bursts. |
| **Overall** | | **FIRST WINS** (narrowly) | Medford closed most of the round 1 gaps: real sun, haze in the distance, contact shade under people and cars, a calmer grade. Wellington now beats its match. But the default "after rain" veil flattens the ordinary streets and the phone view, and that is what most people will see. |

## Biggest remaining gap

**A milky veil flattens the light on ordinary streets and on the phone.** On Vine St, and in Medford Square on the phone, the whole frame sits under a pale grey haze. The sunlit face of a house and its shaded face are close in brightness. Cast shadows on lawns and road are pale grey rather than shade. On the phone, the lower road near the sun goes almost white. Wellington shows that this page can do better: its shadows are deep and its faces split.

To act on it: keep the sun and haze, but deepen the shade. Bring the near-field haze and the bloom/veil down so that the first 50 to 100 ft keep full contrast, and give shadowed faces and cast shadows a clearly darker, slightly cool fill. Check Vine St at all four headings and Medford Square on the phone (390x844).

Files: `ab/street-d-1still.png` (A=Norfolk, B=Vine), `sweep-med-vine-grid.png`, `med-vine-d-3turned.png`, `ab/square-p-1still.png` (B=Medford), with `med-wellington-d-1still.png` as the in-page example to match.

## Further gaps, largest first

1. **Large walls do not take shadows from the trees in front of them.** The Salem St brick block (`sweep-med-salem-h90.png`) and the corner building at Medford Square (`ab/square-d-3turned.png` B) are lit uniformly. Street trees a few feet away leave no dapple on the facade, so the walls read as backdrops.
2. **The sky is washed out and streaked.** It is paler and less saturated than Cambridge's, and diagonal ray streaks smear across the clouds even away from the sun (`crop-sky-med-top-cam-bottom.png`, top). Tone the rays down to near the sun and let the blue come back.
3. **Backlit views blow out.** In the Medford Square opening view, the sun glow and the bright road together wash out the lower half of the frame, which is mild on desktop and strong on the phone (`med-square-p-1still.png`, `ab/square-d-2walked.png` A). The exposure should hold the road and the near shopfronts.
4. **Close-up wall shading is flat.** Up against a West Medford brick wall, the wall is evenly lit and its window reveals show no ambient darkening (`med-westmedford-d-3turned.png`). This is minor.

## Plainly broken or ugly in the second page (this piece)

- On Vine St, the raised white slabs on the lawns are still as bright as the sky and cast no shadow, so they read as floating sheets (`med-vine-d-3turned.png`, centre). This was already flagged in round 1 and is unfixed.
- Diagonal streaks cross the sky across the whole width (`crop-sky-med-top-cam-bottom.png`).
- Outside my piece, noted because it shows in my frames: on Vine St the delivery truck still renders as an open red frame with no cab walls (`sweep-med-vine-h180.png`). On the Medford Square walk, the camera ends up nose-to-tail with a car (`med-square-d-2walked.png`).

## Unverified

- I could not test other times of day or other looks, because Medford exposes only one.
- The frame times come from headless Chrome on this Mac while other critics may have been running, so the worst single frames may include contention.
