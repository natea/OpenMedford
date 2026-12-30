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

## 5. Typed building forms

Independent of groups 1 to 4, except 5.7.

- [ ] 5.1 Add a `form` to the Style table in `medford/walk/src/fronts.mjs` for Fire Station, Churches, Parking Garage, Auto Sales Rpr, Car Wash, the three Serv Sta Styles and Gas Mart; verify with a test in `medford/walk/walk.test.mjs` that each listed Style resolves to its form and an unlisted Style resolves to none
- [ ] 5.2 Count structures per listed Style in `data/medford/walk/fronts/fronts.json.gz`, and service station and Gas Mart parcels that hold a second MassGIS structure, and write the counts with the command to `docs/medford/typed-forms.md`; verify each number traces to that command's output
- [ ] 5.3 Draw service station bay doors (count from the Style), car wash openings and dealer showroom glass; verify at 510 Main Street that two bay doors show, on desktop and phone at the same camera before and after
- [ ] 5.4 Draw fire station apparatus doors and parking garage decks; verify one of each at a fixed camera, and that the record says the door and level counts are illustration
- [ ] 5.5 Draw the house of worship form with no symbol; verify with a test that no structure is drawn above its recorded height and that no symbol is drawn without a matched landmark tag
- [ ] 5.6 Say on the record which Style the form came from, and show no typed form in Geometry mode; verify that Geometry screenshots at the 5.3 and 5.4 cameras are byte-identical before and after
- [ ] 5.7 After group 2, list matched landmarks whose OpenStreetMap kind disagrees with the assessor Style in `docs/medford/landmarks.md`; verify the list is built by the check, not by hand
- [ ] 5.8 Rebuild with `node medford/walk/bundle.mjs`; verify `node medford/walk/bundle.mjs --check` matches, median frame time at the capture cameras is not worse, and `python3 check_project.py` and `python3 check_project.py --viewer` pass
