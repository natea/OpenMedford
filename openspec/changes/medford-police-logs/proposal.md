# Proposal

## Why

OpenMedford shows what is built on each block but nothing about what happens there day to day. The Medford Police Department publishes a dispatch log for every day as a PDF, and each page of it reads "Public Information. Open for release and redistribution." The files are hard to use as published: one PDF per day, about 287 list pages, no search and no street view. The site can make them readable by day and by street, with every row traced to the City's file.

The logs also hold personal detail, so the change sets privacy rules before any data is drawn.

## What Changes

What was read on 2026-12-29 (one list page and two files):

- `https://medfordpolice.com/police-logs/` lists one dispatch log per day and one arrest log per week. Page 1 of 287 held ten files, 20 to 27 December 2026. The oldest date is not yet known.
- The dispatch log for 27 December 2026 is a text PDF of 9 pages and 63 entries. Each entry has a received time, a call number (CFS #), a call type code, a location, a disposition and sometimes an officer's login name. 18 of the 63 are `MEDICAL`. Call numbers skip, so the log is not every call.
- Locations come as a house number with unit and floor, a business name with an address, a street alone, a corner, or a highway.
- The arrest log for the same week names three people with age, home address and charges.

The change:

- **Dispatch logs only.** Arrest logs are not fetched, stored or shown. They name people who have been charged, not convicted.
- **A call table at street level.** `data/medford/police-calls.csv` has one row per log entry: date, time, call number, call type as written, disposition as written, street name and the source file. House numbers, units, floors, business names and officer names are left out.
- **Sensitive call types carry no street.** `MEDICAL` rows keep the date and type and nothing about place. A call type the owner has not yet reviewed is treated the same way.
- **A source register row per file** with URL, date retrieved, checksum and entry count. The City's PDFs stay in `sources/medford/police-logs/`, which git ignores.
- **A page, `medford/police-log/`,** that shows the calls for a day and for a street, a filter by call type, a small map that marks the streets with calls on the chosen day, and a link to the City's PDF for every day.
- **Limits in view.** The page says that a call is not a crime, that the log is not complete, the dates covered, and what the project leaves out and why.
- **A one-week pilot first.** The eight dispatch logs of 20 to 27 December 2026 are built and reviewed by the owner before any older file is fetched.
- **Removal on request.** A row can be withheld by call number through a short list the build reads.

Out of scope: arrest logs, names of any person, points at an address, heat maps and per-person or per-building histories, rates per resident, a scheduled fetch, the Walk, Cambridge.

## Capabilities

### New Capabilities

- `police-call-log`: the Medford police dispatch log as a street-level call table and page, with privacy rules, source tracing and stated limits.

### Modified Capabilities

None. The new source rows follow the existing `source-register` requirements unchanged.

## Impact

- New: `medford/police_logs.py` (fetch, parse, build, `--check`), `test_medford_police_logs.py` with a made-up fixture, `medford/police-log/` (page, script, style, README), `data/medford/police-calls.csv`, `data/medford/police-calls-unmatched.csv`, `data/medford/source-dates.d/police-logs.csv`.
- Changed: `cities/medford.py` (source URL, call type review list), `check_project.py` (runs the new check), `medford/index.html` and `medford/check_pages.py` (link to the page), `data/medford/README.md`.
- Needs `pdftotext` (poppler), as `medford/tree_plantings.py` already does.
- Reads `medfordpolice.com` slowly and only when a person runs the fetch command.
- Cambridge outputs are untouched.
