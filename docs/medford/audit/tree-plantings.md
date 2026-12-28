# Medford tree planting documents

Checked 2026-12-27 UTC. Task 1.9 of the `port-to-medford` change.

## What these are

Six documents published by the City of Medford. The project owner downloaded them from the Tree Inventory section of the Forestry page, https://www.medfordma.org/departments/forestry, and placed them in `sources/medford/trees/`. The City site refuses automated requests (HTTP 403), so the link for each single file was not recorded by a program. The page address above is the source of record until someone copies the six links by hand.

No license or reuse statement appears in any of the documents. They are public records of a Massachusetts city. Reuse terms are not confirmed.

| File | Title | Document date | Basis for the date | Bytes | SHA-256 |
| --- | --- | --- | --- | ---: | --- |
| `Fall-2020-Tree-Planting-FINAL.pdf` | Fall Tree Planting Update (2020 list) | 2020-11-25 | PDF creation date; author field names the Tree Warden | 116791 | `c1b902551568fd4d024574b5bb8fb2c1e65ddf46bab75572b866084f287b3af9` |
| `New-Trees-Planted-in-2021.pdf` | New Trees Planted in 2021 | 2022-03-15 | printed "Updated 3/15/22 by ... Tree Warden"; PDF created 2022-03-16 | 143651 | `d8c8d83731d79737a7b474d60924fccda8501393614b1930ba2b3a455dfa83f0` |
| `2022NewTreePlantings.xlsx` | 2022 new tree plantings spreadsheet | 2023-04-06 | workbook last-modified date; created 2023-01-24 | 17137 | `3b115aaec76388a2b4522993b2ae4fe4220f2dff87710a7faa563c7c94792f97` |
| `Feb2823Speciesoftreesplanted2022.docx` | Species Summary of Medford Trees Planted 2022 | 2023-02-28 | printed "Submitted ... February 28, 2023" | 13212 | `d5b2de1e82bd7a40bcd0c53950ee79dd1264221fc75a8a0d586dbc5b5d8b14f9` |
| `New_Tree_Plantings_3_2023_E_Size.pdf` | Map: New Tree Plantings - 2022 | 2023-03 | printed "City of Medford, MA Engineering Department (GIS) - March 2023"; PDF created 2023-03-21 | 4900091 | `9c0a63dce2c22f05d273c336d44777c39191fe22bf27233801c85f6e7196784f` |
| `Tree_Plantings_2022_and_2023.pdf` | Map: Municipal Tree Plantings Years 2022 and 2023 | 2024-04 | printed "City of Medford, MA Engineering Department - April 2024"; PDF created 2024-04-12 | 13767758 | `cc5d4634ccbc04e831a809ab042dc75d3e925c7a110416912e13e595ccd07a11` |

Reproduce the checksums with `shasum -a 256 sources/medford/trees/*`.

## Transcription

`python3 medford/tree_plantings.py` reads the 2020 list, the 2021 list and the 2022 spreadsheet and writes `data/medford/tree-plantings.csv`. It needs `pdftotext` from poppler. `python3 medford/tree_plantings.py --check` confirms the table still matches the documents.

- One row per entry in the source. A table cell that wraps over several printed lines is one entry.
- `location_text` and `species_text` are kept as written, including spelling such as "Gingko", "Crapabble" and "Sagamore Pak". Nothing is corrected.
- `tree_count` is the printed count. `count_basis` says where it came from: `stated`, `one line, one tree`, `sum of counts in the cell` (2021 park rows), or `not printed, read as one` (15 entries in the 2020 list that print no number).
- Nothing is geocoded. No position was read off the two map PDFs.

## Totals against the documents

Output of `python3 medford/tree_plantings.py` on 2026-12-27:

```
2020: 101 entries, 121 trees, document states 120 (difference +1)
2021: 103 entries, 209 trees, document states 209 (difference +0)
2022: 139 entries, 180 trees, document states 181 (difference -1)
```

Differences, listed and not resolved:

- 2020: the list sums to 121 if each of the 15 entries with no printed count is one tree. The document's summary says 120. Which entry accounts for the one tree is not known.
- 2022: the spreadsheet sums to 180. The 181 figure comes from the separate species summary dated February 28, 2023, which also says it will be updated when sidewalk contractors report. The spreadsheet was saved later, on April 6, 2023. Which is right is not known.

## Against the City's public planting layers

The City's public ArcGIS account (audited in `docs/medford/city-gis.md`) has point layers of newly planted trees by year. Row counts on 2026-12-27 UTC, from
`https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/Newly_Planted_Trees_<year>/FeatureServer/0/query?where=1%3D1&returnCountOnly=true&f=json`:

| Year | Documents here | City layer rows |
| --- | --- | --- |
| 2020 | 121 listed, 120 stated | no layer found |
| 2021 | 209 | no layer found |
| 2022 | 180 listed, 181 stated | 175 |
| 2023 | map only | 173 |
| 2024 | none | 101 |
| 2025 | none | 116 |

A layer row may stand for one tree while a list entry may stand for several, so the 2022 figures are not expected to be equal. The two maps were drawn by the City's Engineering Department from this GIS, so the layers, not the PDFs, are the source for positions, once the City confirms reuse terms.

## Limits

- The lists cover City plantings only. Contractor plantings for 2022 may be missing, as the summary says.
- Addresses are the planting location as the Tree Warden wrote it, often "on" a side street. They are not parcel addresses.
- A planted tree may since have died or been replaced. These are planting records, not a current inventory.
- The public `Tree_Requests` layer in the same City account holds resident names and telephone numbers. It was not fetched and must not be.
- The files are not in git yet (19 MB). Whether to commit them or keep only checksums is the owner's call.
