A direct request from the owner, outside the round loop (the loop pauses after round 4, so this is the only build task now). Bring your worktree up to openspec/port-to-medford first (head 5377069, fast-forward, rebuild the bundle).

The owner tapped 509 Main St (seen from Bow St) on a phone. The inspector shows the assessor record: Use "Small retail and services stores (under 10,000 sq. ft.)", Style "Bakery", 1 storey, built 1920, footprint 2,757 sq ft. The owner asks: if we know it is a bakery, make it look like one.

Do this as a general rule, not a one-off for that address:
- Let the assessor Style value steer the illustrated storefront kind wherever it names one (look at the distinct Style values in the Medford assessor table first and map the ones that clearly name a trade or building type: bakery, restaurant, bank, service station, church and so on; leave the rest as they are). OSM tags, where present, still take precedence for the business name.
- A bakery gets a bakery front: display window with bread and pastry cases, a warm awning, and a board. Lettering rule stays: a business name only from OpenStreetMap, screened as now. Where OSM has no name, the board may carry the generic trade word from the assessor Style (for example "Bakery"), which is a record value, never an invented name.
- Everything stays labelled illustration, absent in Geometry mode, with a test that the storefront kind comes from the Style value and that no name is invented. The inspector should say the front is drawn from the assessor Style.
- Show 509 Main St before and after from the Bow St side at 390x844 and 1400x900 in /tmp/gauntlet/capture-bakery/.

All checks green (check_project.py in .venv, bare python3.13 and --viewer; check_cities.py; medford/check_pages.py; walk and fronts tests; e2e), frame time unchanged on the phone, commit locally on natea/walk-buildings, never push, and report with worker_done: commits, the Style values you mapped with counts, captures, checks.
