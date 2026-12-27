# Proposal

## Why

Stage 6 of `port-to-medford` found a zoning map as data: the City's public `Zoning_2025` layer (14,889 polygons, 25 classes, last edit 2026-05-14), see `docs/medford/zoning-status.md`. Medford has no zoning tool, and the ordinance is changing fast (four amendments adopted between April and November 2026). A one-block pilot tests whether the record can show zoning for a place honestly before anything larger is attempted. It is a spike: one block, and a stop if the sources do not hold.

The ordinance edition in force is not established. The newest consolidated text held is dated April 28, 2026 and omits later amendments, and `Zoning_2025` predates the Boston Avenue district. So this change plans the pilot and gates every build step on the owner's review and on the edition being established.

## What Changes

- Add a zoning record for one Medford block made of four separate layers that are never merged:
  1. **Ordinance text**: quoted sections of the edition in force, each with section number, page, edition date and source checksum.
  2. **Map districts**: the district class each parcel falls in, from a named map source and snapshot, with any disagreement between map sources listed and left unresolved.
  3. **Interpretation**: a reviewed, signed, dated note that links text to districts for that block, labelled as interpretation, with its open questions.
  4. **Illustration**: an optional drawing derived from the interpretation, labelled illustrative, never shown as a right to build.
- Every view of the record states that it is not legal advice and names the edition and map snapshot used.
- Choose the block by written criteria from the data (single district on every map source, no overlay, no amendment after the edition date, no `No_ZValue`), and record why. This proposal does not name a block: the statistics gathered so far cannot show which block meets the criteria, and choosing one needs geometry, which is a build step gated below.
- Gates: no data is fetched and nothing is built until (a) the owner approves this proposal, (b) the ordinance edition in force and its effective date are established from a City source, and (c) the owner approves the chosen block.
- If the gates are not met, the block stays recorded as waiting on the City and nothing is published.

No legal reading is made in this proposal. No code changes in this proposal.

## Capabilities

### New Capabilities

- `zoning-interpretation`: how the record keeps ordinance text, mapped districts, interpretation and illustration as separate, sourced and reviewable layers for a place, with edition and map snapshot named and a no-legal-advice notice on every view.

### Modified Capabilities

None. The `source-register` and `city-atlas` capabilities in `port-to-medford` are not yet archived to `openspec/specs/`; this change adds register rows through the existing lane files and does not change their requirements.

## Impact

- New files only, under `data/medford/zoning/` (block record), `sources/medford/zoning/` (held sources and snapshots) and one lane file in `data/medford/source-dates.d/`.
- Uses the City's public GIS layers under decision 13 of `port-to-medford`: a separate, credited, removable layer set with reuse terms marked unconfirmed.
- No change to Cambridge files, MassGIS geometry or the shared viewer until a later change proposes a view.
- Depends on the City (Clerk, Planning office, GIS staff) for the edition in force and the adopted map. See `docs/medford/zoning-status.md` section 4.
