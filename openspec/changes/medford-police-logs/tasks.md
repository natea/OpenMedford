# Tasks

## 1. Source and pilot files

- [ ] 1.1 Add the police log source (list URL, file name pattern, publisher, the two terms lines as read) to `cities/medford.py`. Verify: `python3 check_cities.py` passes and no shared script holds the URL.
- [ ] 1.2 Write `fetch` in `medford/police_logs.py`: dispatch logs only, five seconds between requests, generic client name, skips files held, `--pages` and `--since` bounds. Test with a saved list page fixture that links an arrest log. Verify: the test shows the arrest link is never requested.
- [ ] 1.3 Run the fetch for the pilot week, 20 to 27 December 2026. Verify: eight PDFs in `sources/medford/police-logs/` and eight rows in `data/medford/source-dates.d/police-logs.csv` with URL, retrieved time, checksum and entry count.

## 2. Parse and reduce

- [ ] 2.1 Write the parser for the four-line entry and the page footer, failing on an entry that lacks a line. Add the made-up fixture log and `test_medford_police_logs.py`. Verify: the fixture's entry count and fields match; a broken entry raises.
- [ ] 2.2 Reduce locations: number, unit, floor, business name and officer dropped; corner to two streets; highway and bare text handled. Verify: one test per location form in the spec.
- [ ] 2.3 Match streets to `data/medford/assessor.csv` names with the spelling rule table. Verify: a test per rule; unmatched text goes to `police-calls-unmatched.csv` without a number.
- [ ] 2.4 Apply the call type sets (sensitive, reviewed, unreviewed as sensitive) and the withheld list. Verify: tests for a `MEDICAL` row, an unseen code and a withheld call number.
- [ ] 2.5 Write `build` and `--check` with the entry count check, the changed-file stop and the privacy check. Verify: `python3 medford/police_logs.py --check` passes on the pilot; a planted house number in a street cell fails it.
- [ ] 2.6 Add the check to `check_project.py` and describe the table, its columns and its limits in `data/medford/README.md`. Verify: `python3 check_project.py` passes.

## 3. Owner review of the pilot

- [ ] 3.1 Give the owner the pilot table, the full list of call type codes with counts, and the unmatched list. Verify: the owner classes every code as sensitive or reviewed, with labels where wanted.
- [ ] 3.2 Record the classes in `cities/medford.py` and rebuild. Verify: the build lists no unreviewed code for the pilot week.
- [ ] 3.3 Owner reads the rebuilt table for any row that still points to a home or person. Verify: owner's approval noted here with the date, or rows added to the withheld list.

## 4. Page

- [ ] 4.1 Build `medford/police-log/`: day view, street view, call type filter, link to the City's PDF per day, limits text, "no log held" for gaps. Module tests for the day and street queries. Verify: `node --test` on the page's tests passes.
- [ ] 4.2 Add the map that marks whole streets with calls in view, with the OpenStreetMap credit. Verify: a medical call marks nothing; an unlocated call marks nothing.
- [ ] 4.3 Write `medford/police-log/README.md`: sources, what is left out and why, how to ask for a row to be withheld, how to rebuild. Verify: the commands in it run as written.
- [ ] 4.4 Link the page from `medford/index.html` and allow it in `medford/check_pages.py`. Verify: `python3 medford/check_pages.py` and `python3 check_project.py --viewer` pass.
- [ ] 4.5 Serve locally and view a pilot day and a street on desktop and phone width. Verify: screenshots of both, and no address, unit, business or officer name on screen.

## 5. Backfill

- [ ] 5.1 Owner approves the backfill after group 3 and 4. Verify: approval noted here with the date.
- [ ] 5.2 Fetch older logs in bounded batches, newest first, building and checking after each batch. Verify: `--check` passes per batch; the register's first date is recorded as the start of coverage.
- [ ] 5.3 If an older layout fails the parser, stop at that date and record it as the start of coverage. Verify: the page's covered range matches the register.
- [ ] 5.4 Class any new call type codes with the owner before their streets are shown. Verify: the build lists no unreviewed code.

## 6. Finish

- [ ] 6.1 Run `python3 check_project.py` and `python3 check_project.py --viewer`; confirm Cambridge outputs are unchanged. Verify: both pass and `git status` shows no Cambridge file.
- [ ] 6.2 Owner approves the commit and any publish. Verify: approval noted here.

## Workflow follow-up

- Ask the Medford Police Records unit whether a key to the call type codes exists and whether the redistribution line covers a reduced table. This is an outside message and needs the owner's approval first.
- Archive the change after the owner's review.
