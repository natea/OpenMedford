# Medford parcels audit (task 1.1)

Lane: parcels. Stage 1 of the OpenSpec change `port-to-medford`.
Checked: 2026-12-27 UTC. This lane gathers facts only. It builds nothing.

Register rows: [data/medford/source-dates.d/parcels.csv](../../../data/medford/source-dates.d/parcels.csv).
Raw files: `sources/medford/parcels/` (a local `.gitignore` there keeps them out of git).

## Summary

| Item | Value | Source of the value |
| --- | --- | --- |
| Publisher | MassGIS (Massachusetts Office of Geographic Information), with the City of Medford Assessing Department. Metadata says "Parcel mapping data maintained by CAI Technologies". | `rpOrgName` and abstract in `M176TaxPar_CY26_FY26.shp.xml` (command C3) |
| Title | Parcel data for Medford, MA complying with Level 3 of MassGIS digital parcel standard | `resTitle` in `M176TaxPar_CY26_FY26.shp.xml` (C3) |
| URL | https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/shapefiles/l3parcels/L3_SHP_M176_MEDFORD.zip | public S3 bucket listing (C1) |
| Edition | CY26_FY26. Every assessor row has `FY` = 2026. | file names; `FY` count (C2) |
| Package dates | S3 Last-Modified 2026-03-31T15:20:04Z. Metadata ModDate 20260319. Metadata dates 2024-03-29 (publication) and 2026-03-04. Tax parcel `LAST_EDIT` runs 20110727 to 20260304. | response headers (C1); C3 |
| Size | 4,757,499 bytes | `ls -l` and Content-Length (C1) |
| SHA-256 | `aef001adfd3e2f4c42a4641bcd09aa51f8b4888d5aca065b80df0ef59024fa6a` | `shasum -a 256` (C1) |
| CRS | NAD83 State Plane Massachusetts Mainland, metres. This is EPSG 26986 by name match. The `.prj` holds no EPSG code. | `.prj` text (C3) |
| License or terms | Metadata: "This parcel data is in the public domain and should not be redistributed for a fee beyond reproduction costs." Also: "This data may be appropriate for planning purposes. It should not be utilized where legal and surveyed property boundaries are required." | `useLimit`, `accconst`, `useconst` (C3) |
| Terms web page | Not checked. https://www.mass.gov/info-details/massgis-data-property-tax-parcels returned HTTP 403 at 2026-12-27T03:03:39Z. I stopped there. | `curl -w "%{http_code}"` |
| Tax parcel polygons | 14,823 features, 14,823 distinct `LOC_ID` | C2 |
| Fee (tax) parcels | 14,307 `FEE` plus 469 `TAX` | C2 |
| Assessor rows | 18,570 rows, 14,731 distinct non-blank `LOC_ID`, 15 blank | C2, C4 |

## Verification: second download

Both downloads came from the same URL, six seconds apart, into separate empty folders.
The publisher also states a SHA-256 in its response header. All three values match.

```
$ U=https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/shapefiles/l3parcels/L3_SHP_M176_MEDFORD.zip
$ curl -sS -D dl1/headers.txt -o dl1/L3_SHP_M176_MEDFORD.zip "$U"   # 2026-12-27T03:02:42Z
$ curl -sS -D dl2/headers.txt -o dl2/L3_SHP_M176_MEDFORD.zip "$U"   # 2026-12-27T03:02:48Z
$ shasum -a 256 dl1/*.zip dl2/*.zip
aef001adfd3e2f4c42a4641bcd09aa51f8b4888d5aca065b80df0ef59024fa6a  dl1/L3_SHP_M176_MEDFORD.zip
aef001adfd3e2f4c42a4641bcd09aa51f8b4888d5aca065b80df0ef59024fa6a  dl2/L3_SHP_M176_MEDFORD.zip
$ grep -i -e last-modified -e checksum -e content-length dl1/headers.txt
Content-Length: 4757499
Last-Modified: Tue, 31 Mar 2026 15:20:04 GMT
x-amz-meta-checksum-sha256: aef001adfd3e2f4c42a4641bcd09aa51f8b4888d5aca065b80df0ef59024fa6a
```

## Package contents

| File | Kind | Rows | Notes |
| --- | --- | --- | --- |
| `M176TaxPar_CY26_FY26` | polygons (shape type 5) | 14,823 | tax parcels, one row per `LOC_ID` |
| `M176OthLeg_CY26_FY26` | polygons (shape type 5) | 1,751 | other legal interests |
| `M176Misc_CY26_FY26` | polygons (shape type 5) | 19 | reference features |
| `M176Assess_CY26_FY26.dbf` | table | 18,570 | assessor records, join on `LOC_ID` |
| `M176UC_LUT_CY26_FY26.dbf` | table | 667 | use code descriptions |
| `M176_LUT_CY26_FY26.dbf` | table | 16 | codes for `LEGAL_TYPE` and `MISC_TYPE` |

No deleted DBF records in any table (header count equals live count, C2).
Tax parcel bounding box in metres: x 228,807.5 to 235,313.5, y 905,156.3 to 911,505.1 (C2).

## Polygon types

Tax parcel layer, `POLY_TYPE` (C2):

| POLY_TYPE | Count | With an assessor row | Without |
| --- | --- | --- | --- |
| FEE | 14,307 | 14,245 | 62 |
| TAX | 469 | 469 | 0 |
| RAIL_ROW | 19 | 10 | 9 |
| ROW | 20 | 0 | 20 |
| WATER | 5 | 0 | 5 |
| PRIV_ROW | 3 | 0 | 3 |
| Total | 14,823 | 14,724 | 99 |

The package does not define `FEE` versus `TAX` in its lookup table. The MassGIS Level 3 standard would settle it; I could not read it here because mass.gov refused the request.

Other legal layer, `LEGAL_TYPE` (C4): `FEE` 1,147 ("parcel of land moved from the TaxPar layer"), `EASE` 604 (easement).
Misc layer, `MISC_TYPE` (C4): `TRAFFIC_ISLAND` 16, `ISLAND` 3. The lookup table lists a `BLDG` type for building outlines, but this package has none.
`SOURCE` is `ASSESS` for 14,821 tax parcels and `OTHER` for 2. `NO_MATCH` is `Y` for 1 tax parcel. `PLAN_ID` and `BND_CHK` are blank in every row.

## LOC_ID

| Check | Value | Command |
| --- | --- | --- |
| Tax parcel rows | 14,823 | C2 |
| Distinct tax parcel `LOC_ID` | 14,823 (no blanks, no repeats) | C2 |
| Assessor rows | 18,570 | C2 |
| Distinct non-blank assessor `LOC_ID` | 14,731 | C4 |
| Assessor rows with blank `LOC_ID` | 15 | C2 |
| Assessor `LOC_ID` values used more than once | 730 values, covering 4,553 rows, up to 260 rows on one `LOC_ID` | C2, C4 |
| Tax parcels with at least one assessor row | 14,724 | C4 |
| Tax parcels with no assessor row | 99 (see polygon types table) | C4 |
| Assessor `LOC_ID` values with no tax parcel | 7 | C4 |
| Distinct assessor `PROP_ID` | 18,569 of 18,570 rows, so one `PROP_ID` repeats | C4 |

Repeated assessor `LOC_ID` values most likely mean condominium units or several accounts on one lot. That is an inference. A Stage 3 build should test it against `USE_CODE` and `STYLE` before relying on it.

The City AxisGIS figure in `design.md` (14,823 tax parcels with `LOC_ID`) equals this package's tax parcel count. I did not query the City layer myself; lane 1.8 owns that.

## Assessor fields

`M176Assess_CY26_FY26.dbf` has 37 fields (C2). "Rows filled" counts rows that are not blank and not zero.

### Building and property fields (keep, subject to review)

| Field | Type | Rows filled | Meaning |
| --- | --- | --- | --- |
| `PROP_ID` | C30 | 18,570 | assessor property id |
| `LOC_ID` | C18 | 18,555 | parcel key, joins to tax parcels |
| `CAMA_ID` | N10 | 18,570 | assessing system record id |
| `TOWN_ID` | N5 | 18,570 | 176 in every row |
| `FY` | N5 | 18,570 | 2026 in every row |
| `USE_CODE` | C4 | 18,570 | 128 distinct codes; descriptions in `M176UC_LUT` |
| `STYLE` | C20 | 18,559 | building style, such as "2 Family", "Cape Cod", "Condo Mid/Hi Rise" |
| `STORIES` | C6 | 12,896 | text; 5,674 rows hold "0"; values include 2, 2.5, 2.25, 1.75 |
| `YEAR_BUILT` | N5 | 17,391 | range 1678 to 2026 |
| `BLD_AREA` | N10 | 17,328 | building area (unit not stated in the table) |
| `RES_AREA` | N10 | 17,318 | residential area (unit not stated) |
| `UNITS` | N5 | 251 | dwelling units; sparse |
| `NUM_ROOMS` | N5 | 14,981 | room count |
| `LOT_SIZE` | F19.11 | 18,570 | lot size; `LOT_UNITS` is `A` in every row |
| `LOT_UNITS` | C1 | 18,570 | `A` everywhere; meaning not defined in the package (likely acres, unconfirmed) |
| `ZONING` | C8 | 17,902 | assessor zoning code |
| `SITE_ADDR`, `ADDR_NUM`, `FULL_STR`, `LOCATION`, `CITY`, `ZIP` | C | see C2 | property site address. `CITY` reads MEDFORD in 18,565 rows; 5 rows hold other or misspelled names |
| `BLDG_VAL`, `LAND_VAL`, `OTHER_VAL`, `TOTAL_VAL` | N10 | 16,990 / 14,040 / 12,162 / 18,164 | assessed values. Public assessment data, not sale data. Whether to show them is a project decision |

### Personal fields (must be dropped by any later build)

| Field | Rows filled | Why |
| --- | --- | --- |
| `OWNER1` | 18,568 | owner name |
| `OWN_CO` | 8,006 | care-of name |
| `OWN_ADDR` | 18,557 | owner mailing address |
| `OWN_CITY` | 18,565 | owner mailing address |
| `OWN_STATE` | 18,564 | owner mailing address |
| `OWN_ZIP` | 18,565 | owner mailing address |
| `LS_PRICE` | 17,119 | last sale price |
| `LS_DATE` | 18,260 | last sale date |
| `LS_BOOK` | 18,206 | deed book; leads to the deed and owner names |
| `LS_PAGE` | 18,176 | deed page; same reason |
| `REG_ID` | 0 | registered land id; empty here, drop anyway |

The other legal layer also carries `LS_BOOK` (904 filled), `LS_PAGE` (904) and an empty `REG_ID`. Drop them there too.
The `.shp.xml` metadata names individual staff with telephone numbers and email addresses. Do not copy metadata text wholesale into any output.

No owner name, address, sale date or sale price value appears in this document, the register or the audit outputs. The audit scripts print field names and counts only.

## Commands

All commands run from `sources/medford/parcels/` with Python 3.13 and the standard library.
The scripts live in `sources/medford/parcels/tools/`, apart from the downloaded data, and read it with `python3.13 -I`.

- **C1** List the public bucket, find the file, download twice, hash:
  `curl -s "https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/?list-type=2&prefix=shapefiles/l3parcels/&max-keys=1000" -o s3-listing-l3parcels.xml` (359 keys; one Medford key, `L3_SHP_M176_MEDFORD.zip`), then the download block above.
- **C2** `unzip -q dl1/L3_SHP_M176_MEDFORD.zip -d extract && python3.13 -I tools/audit_parcels.py extract/L3_SHP_M176_Medford > audit-output.txt`
  Reads every DBF header and record and every SHP record header. Prints fields, filled counts, `POLY_TYPE`, `FY`, `SOURCE` and `LOC_ID` counts.
- **C3** `tools/audit_parcels_2.py` (same run as C4) also prints `.prj` text and metadata tags (`resTitle`, `rpOrgName`, `pubDate`, `ModDate`, `useLimit`, `accconst`, `useconst`).
- **C4** `python3.13 -I tools/audit_parcels_2.py extract/L3_SHP_M176_Medford > audit-output-2.txt`
  Prints `LEGAL_TYPE`, `MISC_TYPE`, `NO_MATCH`, `LAST_EDIT` range, the `LOC_ID` join between tax parcels and assessor rows, `PROP_ID` distinct count, `YEAR_BUILT` range, top `STYLE` and `STORIES` values, and lookup table rows.

The scripts are not in git, because `sources/` is local. If this audit must be rerun by someone else, a reviewer should decide whether to move them into a tracked tools folder.

## Not verified

- MassGIS terms page and the Level 3 standard text: mass.gov returned HTTP 403. Terms here come only from the metadata inside the package. Settle it by reading the page in a browser or asking MassGIS.
- Meaning of `POLY_TYPE` `FEE` versus `TAX`, and of `LOT_UNITS` `A`. Settle it with the Level 3 standard document.
- Units of `BLD_AREA` and `RES_AREA`. The table does not state them. Settle it with the standard or the City Assessor.
- The cause of repeated assessor `LOC_ID` values (condominiums is an inference).
- Whether the City's own AxisGIS parcel layer matches this package row for row. Only the total count was compared, and that figure came from `design.md`, not from my own query.
