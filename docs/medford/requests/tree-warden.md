# Draft: request to the Tree Warden

**Status: draft, not sent.** For the owner to review and send. Sources for every link and count: `docs/medford/audit/tree-plantings.md`, `docs/medford/city-sources.md` (rows 3a and 3b) and `docs/medford/city-gis.md` (section Trees).

---

To: Tree Warden, Forestry, City of Medford
From: [your name], [your contact]
Date: [date]
Subject: Medford tree inventory and planting lists: file links and reuse

Hello,

I am building a free, open, non-commercial public-records model of Medford. One part shows the City's street trees and yearly plantings on a map, each with its source and date. The source code is public at [repository link]. Nothing is sold, and no personal data is used.

## What I have

From the Tree Inventory section of the Forestry page (https://www.medfordma.org/departments/forestry), I have these six City documents:

| Document | Date |
| --- | --- |
| Fall Tree Planting Update (2020 list) | 2020-11-25 |
| New Trees Planted in 2021 | updated 2022-03-15 |
| 2022 new tree plantings spreadsheet | saved 2023-04-06 |
| Species Summary of Medford Trees Planted 2022 | 2023-02-28 |
| Map: New Tree Plantings - 2022 (Engineering, GIS) | March 2023 |
| Map: Municipal Tree Plantings Years 2022 and 2023 (Engineering) | April 2024 |

The City's public ArcGIS account also holds tree layers (base `https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/`):

- `Municipal_Tree_Inventory/FeatureServer/0`: 10,151 points
- `Davey_Trees/FeatureServer/0`: 9,586 points, survey dates from April 2020 to March 2025
- `Newly_Planted_Trees_2022` to `Newly_Planted_Trees_2025` (layer 0 each): 175, 173, 101 and 116 points
- `New_Tree_Plantings_2/FeatureServer/1`: 180 points, no year field

## Questions

**1. A link to each file.** Your site refuses automated requests, so I could not record a direct link for each document. An Internet Archive copy of the Forestry page (27 July 2026) shows these links under `https://www.medfordma.org/fs/resource-manager/view/`:

- 2022 and 2023 municipal tree plantings map: `5d30fe1b-45ce-426b-bf8f-a3de67a57f2d`
- 2022 Tree Planting Map: `0a05f918-9d0f-4d97-a852-b682fb67c2c6`
- 2022 Tree Plantings: `a02bdb4b-9a9a-4449-a554-4baeab5245ee`
- 2022 Tree Inventory List: `9f029bc1-3ad0-4e0b-8649-23b98806069b`
- 2021 tree planting inventory: `afa5a796-5112-4331-83ef-279d9a4c90fb`
- Fall 2020 Tree Planting Inventory: `6707571b-7122-4e55-a0b8-bb0e7d887295`

Are these still the right links, and which link goes with which of the six documents above?

**2. Two counts.**

- 2020: the list adds up to 121 trees if each of the 15 entries with no printed number is one tree. The summary says 120. Is one entry not a tree, or is the total 121?
- 2022: the spreadsheet adds up to 180, the species summary says 181, the Forestry page says 180, and the 2022 GIS layer has 175 points. Which total should I show? Were contractor plantings added later?

**3. The inventory.** Is `Municipal_Tree_Inventory` the current street tree inventory, and is it the Davey inventory plus the yearly plantings? What unit is `Diameter_at_Breast_Height` (inches?), and what does `inv_date` record? The TreeKeeper map at https://medfordma.treekeepersoftware.com/ says its subscription has expired. Is there another public copy?

**4. Reuse terms.** None of the documents or layers states a license. May I copy, transcribe and republish the planting lists and the tree layers, with credit to the City, in this free public project? Would the City be willing to state a license, such as the Open Data Commons Public Domain Dedication and License (PDDL) or Creative Commons CC0? If you prefer a credit line, please tell me.

I will keep the location text as you wrote it, I will not guess positions from the map PDFs, and I will not use the tree request layer, which holds residents' details.

Thank you for your work on Medford's trees and for your time.

[your name]
[your contact]
