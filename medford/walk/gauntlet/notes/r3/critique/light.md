# Critique r3: light, sky, atmosphere and post

Judged on 2026-12-27 against the running pages at http://127.0.0.1:8791/ in headless Chrome (playwright-core, Metal ANGLE), at 1400x900 and 390x844 (touch, DPR 1).
First = Cambridge walk (`walk.html`). Second = Medford walk (`medford/walk/`).
Screenshots: `/tmp/gauntlet/critique-r3/light/`. Scripts: `/tmp/gauntlet/critique-r3/scripts/`. Blind A/B key: `/tmp/gauntlet/critique-r3/ab-key.json`.

## Verdict

**Overall: FIRST WINS.** The second wins quiet residential streets. It loses the commercial square, which matters most and is the opening view.

| Pair (file) | A / B | Pick | Why (light only) |
|---|---|---|---|
| Commercial square, still, desktop (`pair-sq-still-d.png`) | A = Central, B = Medford Sq | **A, FIRST WINS** | B faces straight into the sun. Every storefront you look at is in flat blue-grey shade, a bloom disc washes the upper right, and the end of High Street dissolves into a pale white wall with grey ghost trees. A has sunlit, warm facades, a clean blue sky and a graded haze where distant towers stay readable. |
| Square, after walking, desktop (`pair-sq-walked-d.png`) | A = Central, B = Medford Sq | **A, FIRST WINS** | Same story after moving: B stays backlit and greyed, A keeps colour and depth. |
| Square, turned to a side street, desktop (`pair-sq-turned-d.png`) | A = Central, B = Salem St | **A, FIRST WINS** | B's long shopfront (Pure Hockey) is one flat slab of shade with no gradation and no sky fill. A's brick blocks take side light and read as volumes. |
| Shop block, still, desktop (`pair-shop-still-d.png`) | A = Salem St, B = Central | **B, FIRST WINS** | A's mid-distance brick block on the right is already hazed to pastel at about 100 m. The haze starts too close and reads as fog, not air. |
| Residential, still, desktop (`pair-res-still-d.png`) | A = Vine St, B = Norfolk St | **A, SECOND WINS** | A has crisp porch and eave shadows, a believable shade side, and haze that recedes down the street. B is pleasant but flatter. |
| Residential, after walking, desktop (`pair-res-walked-d.png`) | A = Norfolk, B = Vine | **B, SECOND WINS** | Same reason: stronger form from cast shadow. |
| Residential, turned, desktop (`pair-res-turned-d.png`) | A = Vine, B = Norfolk | **A, SECOND WINS** | A's clapboard house with porch shadows, lit lawn and a dappled sky is the best frame in either walk. B's big road shadow is fine but the facades are soft. |
| Residential (West Medford), desktop (`pair-res2-still-d.png`) | A = West Medford, B = Norfolk | **TIE** | A's brick front takes light well, but the opening camera is jammed against a wall. B is clean but flat. |
| Square, phone (`pair-sq-still-p.png`) | A = Central, B = Medford Sq | **A, FIRST WINS** | On the phone B is the worst case: a big grey road, a hazy sun washing a third of the sky, grey shade on both sides. A is bright and blue. |
| Residential, phone (`pair-res-still-p.png`, `cmp-res-p.png`) | A = Norfolk, B = Vine | **A, FIRST WINS (narrow)** | On the phone, B's foreground asphalt goes near-black and the houses on the left sit in heavy shade. The frame is murky at phone size. |
| Square, phone, walked (`pair-sq-walked-p.png`) | A = Medford Sq, B = Central | **B, FIRST WINS** | Same backlit greyness. |
| Residential, phone, walked (`pair-res-walked-p.png`) | A = Norfolk, B = Vine | **TIE** | The Norfolk camera walked into a wall, so it can't be judged fairly. Vine is fine. |

Tally: FIRST 7, SECOND 3, TIE 2. The losses are all in commercial places and on the phone, and those are the views that matter most.

## Feel (measured)

| | Cambridge Central | Cambridge Norfolk | Medford Sq | Salem St | Vine St | West Medford |
|---|---|---|---|---|---|---|
| Desktop: first scene shown / settled (ms) | 1674 / 1759 | 1911 / 1965 | 886 / 2739 | 1272 / 3026 | 709 / 2118 | 673 / 1981 |
| Phone: first / settled (ms) | 1837 / 1895 | 1314 / 1368 | 706 / 1904 | 928 / 2388 | 549 / 1503 | 585 / 1814 |
| Frame time walking 6 s, desktop (median / p99 / max ms) | 16.7 / 16.8 / 33.3 | 16.7 / 16.8 / 16.8 | 16.7 / 16.8 / 33.3 | 16.7 / 16.8 / 16.8 | 16.7 / 16.8 / 33.4 | 16.7 / 33.2 / 33.4 |

Both hold 60 fps while walking, with at most one 33 ms frame in 6 s and nothing over 50 ms. Medford's CPU work per frame is 5 to 7 ms median and 13 ms p95 at the square. Medford shows its scene sooner but settles 1 to 1.3 s later. The light does not visibly pop when it settles: after the cover fades out (`cmp-M-load-pop.png`) the grade is stable, with grey mean 0.551 ± 0.0001 across 5 frames. There is no hitching in my piece. Feel is a **TIE**.

## Biggest gap

**At its opening view, Medford Square looks straight into the sun, so the place reads grey, flat and foggy.** At `#medford-square` (High Street, heading east) the sun sits in the upper right of the frame. Every storefront facing the camera is in uniform blue-grey shade. A bloom disc washes about a quarter of the sky (a third on the phone). The far end of High Street fades into a pale white wall with grey disc-shaped ghost trees and building silhouettes. Cambridge's opening has the sun behind or to the side, so warm facades contrast against blue sky and distant towers stay readable through a light, warm haze.

What a builder could do, judged only by what would show on screen:
- Put the sun behind or beside the opening camera so the square's storefronts take direct light. Changing the time of day, the azimuth or the opening heading would all work.
- Give shade sides sky and bounce fill so a shaded facade keeps its colour instead of going grey.
- Push the start of the haze further out and tint it warm, so shops 100 to 300 m away keep their colour and only the true horizon softens.

Files: `pair-sq-still-d.png`, `pair-sq-still-p.png`, `crop-M-square-horizon.png` vs `crop-C-central-horizon.png`, `crop-M-square-ghosts.png`, `M-square-d-1still.png`, `M-square-p-1still.png`.

## Further gaps, largest first

1. **Haze starts too close in commercial places.** On Salem Street, a large brick block about 100 m to the right is already pastel. Distant trees at the end of High Street are flat grey discs with no colour or form. The distance looks like fog, not a skyline. Files: `crop-M-salem-band.png`, `crop-M-square-ghosts.png`.
2. **Shade sides are dead flat.** Long shopfronts in shadow (Pure Hockey on Salem Street, the High Street row) are a single tone from cornice to sidewalk, with no gradient, no sky fill and no darkening toward the ground. Cambridge's shade sides still read as volumes. File: `pair-sq-turned-d.png` (bottom).
3. **On the phone the grade goes murky.** On Vine Street the foreground asphalt goes near-black and the left houses sit in heavy shade. On Medford Square the sky is washed by the sun glow. Cambridge's phone frames stay bright and blue. Files: `cmp-res-p.png`, `pair-sq-still-p.png`.
4. **Contact shading is weak where buildings meet the sidewalk in commercial places.** Storefront bases meet the pavement with almost no darkening, so the blocks look placed rather than grounded. Residential porches and stoops are better. Files: `M-salem-d-4turned.png`, `crop-M-square-horizon.png` (right-hand shops).

## Plainly broken or ugly in the second page (my piece)

- **Ghost trees and buildings at the far end of High Street.** Pale, colourless disc shapes against white haze (`crop-M-square-ghosts.png`). This is the most visible ugliness in the opening view.
- **Sun bloom over the UI area on the phone.** The glow sits behind the top-right controls and lowers their contrast (`M-square-p-1still.png`). They stay readable, but it is the brightest, flattest part of the frame.
- I saw no z-fighting, shadow swimming or shadow-cascade popping while walking 7 s down High Street (`sheet-walk-M.png`), and no grade pop at load.

## What I did not verify

- Only the default look (Medford reports `springAfterRain`, with shadows, post and film on). I did not try other times of day or the Display menu's options.
- In Cambridge, holding ArrowUp moved the camera on the avenue, but on Norfolk Street on the phone it walked into a wall, so that walked pair is not a fair comparison.
- Headless Chrome on this Mac's GPU. A real phone GPU may change frame times and possibly the shadow quality.
