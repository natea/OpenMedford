# Medford street-work permits

`street-work.csv` holds 30 permits from the City of Medford's public permit search (its CitizenServe
portal), the newest 30 of 4,784 results when the project owner ran the search in their own browser on
2026-12-30. The rows were transcribed from a screenshot of that results page. Nothing was fetched by a
program: the portal turns automated readers away, and this project does not work around that.

| Column | From |
| --- | --- |
| `permit`, `address`, `permit_type`, `sub_type`, `status`, `issue_date` | the results page, as shown (dates rewritten as year-month-day) |
| `work` | a few words in this project's own wording for the page's Work Description. The description itself, with its work order numbers and company names, is not kept. |
| `work_zone` | this project's reading: `yes` where the permit is for construction or utility work at the street (trench, paving, poles, a dumpster for a renovation, drainage, a closed sidewalk), `no` for tree work, pest management and a trash drop-off event |

The results page shows no applicant or owner, and none is recorded here.

## Limits

- A sample, not the record: 30 of 4,784, issued from 2026-11-23 to 2027-01-15. Two issue dates are later
  than the day the page was read; they are kept as shown.
- Transcribed by eye from an image and not yet checked against the portal by a person. Check a permit
  number there before relying on a row.
- A permit says work was allowed at an address from a date. It does not say work is under way, or has
  ended; the page gives no end date.
- The search's address is as typed by the applicant ("5 Walkling ct on North St").

## Work zones

`python3 -m medford_walk.workzones` writes `workzones.json`: each `work_zone=yes` permit at the centre
point of the assessor parcel with that site address (`data/medford/parcels.csv`), permits at one address
as one zone. An address that matches no single parcel is listed under `unplaced` and is not drawn: 15
zones are placed and 8 permits at 7 addresses are not. The Medford Walk stands construction workers at a
zone for `active_days` (60, an assumption) from a permit's issue date. See `medford/walk/README.md`.
