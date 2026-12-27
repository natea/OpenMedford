# Design

## Context

See proposal.md for why. Facts this design rests on, all from `docs/medford/zoning-status.md` (checked 2026-12-27):

- Held text: "Medford Zoning Ordinance Chapter 94, April 28, 2026" (`sources/medford/zoning/downloads/MedfoedSquareZoning-5.pdf`). Not proven to be the City's linked file. Excludes BANCD (ordained 2026-09-15, veto overridden 2026-10-13), the 94-8.1 fractional payment amendment (approved 2026-09-29) and 94-7.5 (approved 2026-11-10, effective 2027-08-04).
- Section 94-2.2 of that text names a 1965 map set "as amended"; the City page says Phase 1 (2024) adopted a GIS map. Which map controls is not established.
- Map sources: the Engineering map of May 2024 and the Innes analysis map of June 2024 (pictures, 16 legend entries each), and the City layers `Zoning_2025` and `Zoning` (25 classes, overlays in separate layers `PDD_1` to `PDD_3`, `MBTA3A_Boundary`, `MSO_Dissolve`). Reuse terms unconfirmed.
- Code spellings differ between the text (SF-1, APT-1) and the maps (SF1, APT1).
- `port-to-medford` decision 13 allows City layers as a separate, removable set. Its non-goals exclude any legal reading of Medford zoning in that change; this change keeps that line by treating interpretation as a reviewed human note, not a computed result.

## Goals / Non-Goals

**Goals:**
- One block, four layers, each traceable to a file, checksum, edition or snapshot, and date.
- A record that a reader can audit without trusting this project's reading.
- A clear stop when a gate fails.

**Non-Goals:**
- Any envelope, capacity or "what you could build" figure. Cambridge's envelope tool (`ZONING.md`) is not ported.
- Legal advice or a determination of any lot's rights.
- City-wide coverage, overlays beyond those touching the block, or dimensional tables for districts not on the block.
- Resolving disagreements between map sources or between text and maps.

## Decisions

**1. Four layers in four files, joined only by identifiers.**
`text.csv` (section, page, quoted text, edition, source sha256), `districts.csv` (parcel `LOC_ID` and MassGIS id, map source, snapshot date, class as written), `interpretation.md` (reviewer, date, which text rows apply to which district rows, open questions) and an optional `illustration/` folder. Alternative considered: one merged table per parcel. Rejected because it hides which statement came from where and invites reading the merge as a ruling.

**2. Districts are recorded as written by each source, never normalised.**
If `Zoning_2025` says `GR` and the text says `GR`, both are kept as written. A mapping between spellings (SF1 to SF-1) lives in the interpretation layer, labelled as an assumption. Alternative: normalise codes at import. Rejected: that is an interpretation hidden in data.

**3. Block chosen by criteria, then by the owner.**
Criteria, applied with the parcel and zoning geometry once fetching is approved: every parcel on the block has one `Zoning_Classification` in `Zoning_2025` and `Zoning`, and the same district on both 2024 maps by visual check; no overlay layer intersects it; it is outside MACD, SSNCD, MSD, BANCD and any area amended after the edition date; no `No_ZValue`; the district's text is present in the edition held. The candidate list and the reason for the pick are written to `data/medford/zoning/block-choice.md`. The owner approves the pick. Alternative: pick a well-known block now. Rejected: nothing in the statistics gathered so far justifies one block over another.

**4. Interpretation is a human note with a named reviewer.**
No script writes `interpretation.md`. A script may check that every claim in it cites a `text.csv` row and a `districts.csv` row. Alternative: generate rules from the text as Cambridge does with `envelopes.py`. Rejected for the pilot: the edition is unsettled and there is no Medford rules table to check against.

**5. Illustration depends only on the interpretation.**
Any drawing cites the interpretation version it shows and carries the label "Illustration, not a zoning determination". If the interpretation changes, the drawing is marked stale.

**6. Notice and provenance travel with every view.**
Each file header and any future view state: not legal advice; ordinance edition date and source; map snapshot and source; reuse terms unconfirmed for City layers.

## Risks / Trade-offs

- [The edition in force is never published as one file] → The pilot waits. The block stays "waiting on the City" in `docs/medford/zoning-status.md`.
- [`Zoning_2025` is not the adopted map] → Record it as one map source among several, never as the map. Disagreements stay listed.
- [A reader takes the interpretation as advice] → Notice on every view, reviewer named, no capacity figures.
- [City asks to remove its layers] → The districts layer is in its own file and is removable with the rest of the City set (decision 13).
- [Amendments continue while the pilot runs] → Every row names its edition; a later amendment marks the record stale rather than silently updating it.
