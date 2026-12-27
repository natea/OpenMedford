# Tasks

Nothing below starts until 1.1 to 1.3 are done. Each later task names its check.

## 1. Gates (owner and City)

- [ ] 1.1 Owner reviews this change and records approval with a date in `data/medford/zoning/README.md`; verify the file names the approver and date
- [ ] 1.2 Establish the ordinance edition in force and its effective date from a City source (Clerk, Planning office, or the City link downloaded in a browser), register it in `data/medford/source-dates.d/zoning-status.csv` with SHA-256, and update `docs/medford/zoning-status.md`; verify the edition includes every amendment adopted to that date in the Council records listed there, or list each one missing
- [ ] 1.3 Establish which map controls (the 1965 map set "as amended" or the 2024 GIS map) from a City source and record the answer and source in `docs/medford/zoning-status.md`; verify the entry cites the source and date, or record the block as waiting on the City and stop

## 2. Block choice

- [ ] 2.1 Take one dated snapshot of `Zoning_2025`, `Zoning`, the overlay layers and MassGIS parcels for the candidate area into `sources/medford/zoning/`, anonymous access only; verify each saved row count equals a live count taken at the same time
- [ ] 2.2 Apply the block criteria in design decision 3 and write candidates, rejections and the pick to `data/medford/zoning/block-choice.md`; verify every rejection states its failed criterion
- [ ] 2.3 Owner approves the block; verify approval and date are recorded in `block-choice.md`

## 3. Layers

- [ ] 3.1 Write `data/medford/zoning/<block>/text.csv` with quoted sections from the established edition; verify every row has section, page, edition date and source SHA-256 and quotes match the source text
- [ ] 3.2 Write `districts.csv` with each parcel's class as written by each map source; verify parcel count equals the block's MassGIS parcel count and disagreements are listed
- [ ] 3.3 A reviewer writes `interpretation.md`; verify a standard-library check script confirms each claim cites a text row and a district row and that the reviewer and date are present
- [ ] 3.4 Optionally draw an illustration labelled "Illustration, not a zoning determination"; verify it cites the interpretation version
- [ ] 3.5 Add the not-legal-advice notice, edition and snapshot to every file header; verify the check script fails on a file without them

## 4. Integration

- [ ] 4.1 Run `python3 check_project.py` and the block check script; verify both pass and Cambridge outputs are unchanged
- [ ] 4.2 Owner reviews the block record before anything is published; verify approval is recorded
