---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Open Medford homepage

Scope: medford/index.html, the openmedford.org landing page. Visitor mode: Persuade.

Audience: Medford residents and people thinking of moving, equally; helpers second. Job: get them into the Walk at their own spot, then show the other tools and the records behind them. Action: Start where you are (walk/#here), with named start points as the fallback. Proof: the real Walk and ride-along screenshots, the real counts, the dated source table. Constraints: no fetches to other hosts, so no live MBTA count on this page (the Walk polls only when Live is switched on); no web fonts; strict CSP.

## Direction contract

THESIS: The homepage is a Fells trailhead board. You Are Here, pick a blazed trail into Medford. It refuses the split hero with a row of equal tool cards.

OWN-WORLD: Sage contour-map ground (#cfdcc0, brown contour lines), a routed dark-wood frame and header (#5a3b22) with cream routed caps, forest ink (#1d2a1f), DCR trail blazes as painted vertical rectangles (white, blue #2a6fdb, orange #f07c1b, yellow #f2c230, green, black) that mark each tool, and one red (#d8261c) reserved for You Are Here and the primary action. Condensed uppercase sign lettering, Georgia for running text.

STORY: The visitor sees Medford's street in 3D, believes every building in it comes from a dated public record, and steps in where they stand.

FIRST VIEWPORT: Wood-framed kiosk filling the viewport. Wood header bar: name and nav. Left 60%: the Walk screenshot as the map, a red You Are Here dot near centre. Right: 76px uppercase headline "Walk any street in Medford.", one sentence, the red Start where you are button, then the trail list with blaze, name and value with source. Phone: headline, map, button, then trails.

FORM: Fells Trailhead, position 5 on my ordered list (assigned). seed:57fceb06da980f04. Signature interaction: the You Are Here dot pings, and each trail row lights its blaze on hover or focus.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Contact, Specs and Q&A still use home/style.css; a second pass carries them into this world.
