## 1. First example

- [ ] 1.1 Check MACRIS for the Chevalier Theatre (30 Forest Street). Record the inventory number, listing and check date, or record that none was found. Read MACRIS terms of use first.
- [ ] 1.2 Add the Chevalier row to `data/medford/landmarks.csv` by hand: OSM way 29686962, structure `232168_907828`, snapshot medford-2026-12-27, row 3282, both overlap measures.
- [ ] 1.3 Show the name, kind and sources in the Walk record panel for that structure. Compare before and after at the same camera on desktop and phone.

## 2. Matching

- [ ] 2.1 Add a `landmarks` step to `medford_streets/osm.py` that reprojects named building outlines and intersects them with MassGIS structures.
- [ ] 2.2 Hand-check a sample of about 20 matches (Tufts campus, Medford Square, churches) to set the two overlap thresholds. Ask for human review before the bulk run.
- [ ] 2.3 Run on all 156 named building ways. List unmatched and ambiguous rows in `docs/medford/landmarks.md`.
- [ ] 2.4 Add a check that every matched row's structure ID exists in the snapshot and that no structure has two names.

## 3. Walk

- [ ] 3.1 Record panel: name, kind, OSM link, Wikidata link, MACRIS link where recorded.
- [ ] 3.2 Optional facade name plate or marquee for matched rows, as illustration.
- [ ] 3.3 Legend and Sources line for landmark names and historic status.

## 4. Source rule

- [ ] 4.1 Write the source precedence table into `docs/medford/sources.md` (or the existing sources page) so every later layer follows it.
