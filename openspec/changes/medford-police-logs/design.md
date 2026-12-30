# Design

## Context

See proposal.md for motivation and for what was read on 2026-12-29. What shapes the approach:

- AGENTS.md: no personal details, never invent a missing value, sample one case and ask the owner before a bulk import, keep raw sources intact.
- `sources/medford/` is ignored by git. Medford source rows live in `data/medford/source-dates.d/<lane>.csv`.
- `medford/tree_plantings.py` already reads City PDFs with `pdftotext -layout` and writes one row per source entry, text as written, with a `--check` mode.
- `data/medford/assessor.csv` has a `full_str` column with street names in the same short form the log uses (`ELM ST`, `AQUAVIA RD`). It comes from MassGIS, a public record.
- Street lines for drawing are in `data/medford/osm/streets.json.gz` under ODbL, in their own directory.
- The log PDFs are made by Microsoft Access. Each entry is four lines: `Received:` with `CFS #:`, `Call Type:`, `Location:`, and a disposition line that may end with an officer's login. A footer line repeats on each page.
- The police site is WordPress. Files sit at `/wp-content/uploads/YYYY/MM/MPD-Dispatch-Log-MM-DD-YYYY.pdf`. The list pages are `/police-logs?sf_paged=N`.

## Goals / Non-Goals

**Goals:**

- A table and page where no row says more about a person or a home than a street name.
- Every number on the page can be recounted from the City's files.
- A pilot week the owner can read in full before anything older is fetched.

**Non-Goals:**

- Analysis: trends, rates, rankings of streets, comparisons with other cities.
- Matching calls to parcels, buildings or 311 reports.
- A feed, an API or a scheduled job.

## Decisions

**1. Leave arrest logs out entirely.** They list names, ages and home addresses of people who have not been tried. Publishing them again in a searchable form outlasts the City's own listing and harms people whose charges are dropped. Alternative considered: charges and counts without names. Rejected for now because three to a few rows a week with a date and charge can still point to one person. It can be a later change.

**2. Street level, not address or block.** The log gives exact addresses with unit numbers. A street name keeps the page useful for "what happens on my street" and removes the home. Alternative: the hundred-block (`100 block of HIGH ST`). Rejected because on short residential streets a block is a handful of houses.

**3. Business names are dropped too.** `Name / address` entries include nursing homes and housing blocks as well as shops, and no rule tells them apart safely. Dropping the name is one rule with no exceptions.

**4. A reviewed call type list in `cities/medford.py`, closed by default.** Three sets: `sensitive` (street withheld; starts with `MEDICAL`), `reviewed` (street shown, with an optional plain label) and everything else, which is treated as sensitive. The pilot week will show the real code list, and the owner classes each code before the page goes up. Codes about a person's health, family, age or a sexual offence go in `sensitive`. Alternative: an open list that shows every code unless blocked. Rejected because a new code would be published before anyone had read it.

**5. Match street names against the assessor table, not OpenStreetMap.** The table is a public record in the log's own spelling, so the call table stays free of ODbL data. The spelling rules (for example `GEO P HASSETT DR`, `MYSTIC VLY PRKWY`, `AV` and `AVE`) are a small table in the script with one test each. The page joins a matched name to the OSM street lines only when it draws, and shows the OSM credit beside the map.

**6. Three steps in one script, `medford/police_logs.py`.**
- `fetch`: reads list pages from page 1 until it meets a file it holds, saves dispatch PDFs to `sources/medford/police-logs/`, appends register rows. Five seconds between requests, a generic client name, no cookies. `--pages N` and `--since DATE` bound a run.
- `build`: `pdftotext -layout`, parse, reduce, write `police-calls.csv`, `police-calls-unmatched.csv` and the page's data file.
- `--check`: rebuilds in memory and compares, checks entry counts per file against the register, and runs the privacy check (no digit, `#`, `/` or `FL` token in a street cell; no column beyond the fixed set).

**7. Columns of `police-calls.csv`:** `log_date, received_time, cfs, call_type, disposition, street, street2, located, withheld_reason, source_file, entry`. `received_time` is the log's local time as written. `located` is `street`, `corner`, `unlocated` or `withheld`.

**8. The unmatched list holds the street text without its number.** It exists so a person can add a spelling rule. A text that still looks like a name of a place or person after the number is cut is replaced by its length and file name only.

**9. Tests use a made-up log.** The fixture is hand-written text in the log's layout with invented streets and call numbers, so no real address enters git. One local-only test runs against the real pilot files when they are present.

**10. The page follows `medford/trees/`:** a static page, a data file built by the script, a small module with tests, and the map drawn from the existing street lines. Day view first, street view second. No colour scale by count: a street is marked or not.

**11. Withheld list:** `data/medford/police-calls-withheld.txt`, one call number per line, no reason recorded in the file. Requests come through the existing contact page.

**12. Pilot, then a gate.** The eight dispatch files of 20 to 27 December 2026 only. The owner reads the full table, the code list and the unmatched list. The backfill and each later refresh are separate runs after that approval.

## Risks / Trade-offs

- [A street with one house, or a call time that neighbours remember, can still point to a home] → Sensitive types carry no street; the withheld list handles single cases; the owner reads the pilot for this.
- [Readers take calls for crime, or a busy shopping street for a dangerous one] → The limits text sits above the list, there is no ranking or colour scale, and `PRMISCHK` and `MV STOP` style codes stay visible as what they are.
- [Reuse terms are mixed: the PDF footer says open for redistribution, the website footer claims copyright] → The register records both lines as read. The project republishes a reduced table and links the City's files without hosting them.
- [The City changes the PDF layout or the list page] → The parser fails loudly on an entry that lacks its four lines; the entry count check catches silent loss.
- [The backfill is about 2,870 files] → At five seconds each it is about four hours, run by a person in bounded batches.
- [A street name is shared with a neighbouring city for calls outside Medford] → Only assessor names match; the rest are unlocated and counted.

## Migration Plan

New files only. To roll back, remove the page link and the outputs; no existing output changes.

## Open Questions

- How far back the logs go, and whether older files use the same layout. Known after the first list pages are read in the backfill.
- Whether the Records unit publishes a key to the call type codes. If it does, its wording replaces the project's labels.
