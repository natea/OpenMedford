# Draft: request to the Medford Planning office

**Status: draft, not sent.** For the owner to review and send. Sources for every link and count: `docs/medford/city-sources.md` (rows 1a to 1c) and `docs/medford/city-gis.md` (section Zoning).

---

To: Planning office, City of Medford
From: [your name], [your contact]
Date: [date]
Subject: The current zoning map as a file, the ordinance edition, and reuse terms

Hello,

I am building a free, open, non-commercial public-records model of Medford. It shows parcels, buildings, streets and public layers on a map, each with its source and date. The source code is public at [repository link]. Nothing is sold, and no personal data is used.

I would like to show Medford's zoning districts as the City publishes them, with the edition date, and without any reading of what the rules allow. I have three questions and one request.

**1. Which zoning map is current, and can I have it as a file?**

I found these, but your site refuses automated downloads, so I could not open the first three:

- "Adopted Zoning Map": https://www.medfordma.org/fs/resource-manager/view/d2854837-61fd-4997-89b2-8ee4c16148a5
- "Zoning Map" and "Legal Zoning Map" (Engineering and Planning pages): https://www.medfordma.org/fs/resource-manager/view/fdedec52-6f8e-4230-8711-7c3a46ceee73
- An older citywide district map that now returns "not found": https://resources.finalsite.net/images/v1725990867/medfordmaorg/qyyuubcognakrfyxns7a/Medford_Zoning_E_Size_5_2024002cropped.pdf
- The Medford Square District zoning map, which I could download (created 2026-04-22): https://resources.finalsite.net/images/v1781114184/medfordmaorg/puxqvwic8ahkbsv8trk8/MedfordSquareDistrictZoningMap.pdf

The City's public ArcGIS account also holds two zoning layers with the same 14,889 polygons and 25 classes:

- `Zoning`: https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/Zoning/FeatureServer/0 (last edited 2026-05-19)
- `Zoning_2025`: https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/Zoning_2025/FeatureServer/0 (last edited 2026-05-14)
- Overlays: `PDD_1`, `PDD_2`, `PDD_3`, `MSO_Dissolve` and `MBTA3A_Boundary` under the same address.

Is one of these layers the legal zoning map, or a working copy of it? If they differ from the adopted map, which should a member of the public treat as current? What do the fields `Innes_Check`, `Innes_Classification` and `Innes_Descrip` record?

**2. Which edition of the zoning ordinance is current?**

The link "Medford Zoning Ordinance" is https://www.medfordma.org/fs/resource-manager/view/f12496f8-2c47-4ee0-87e1-daa65e91ea4a. A search result says the page calls it "Updated as of April 28, 2026", but I could not open the file to confirm. What is the date of the current edition, and of the map it adopts?

**3. May I reuse the map and layers?**

No page, file or layer item I found states a license or terms of use. May I copy, convert and republish the zoning map and the zoning layers, with credit to the City, in this free public project? Would the City be willing to state a license, such as the Open Data Commons Public Domain Dedication and License (PDDL) or Creative Commons CC0? If you prefer other terms, or a particular credit line, please tell me.

**Request.** If possible, please send the current zoning map as a GIS file (shapefile, GeoJSON or file geodatabase), or confirm that the `Zoning` layer above is that map.

I will cite the City as the source, show the edition date, and say plainly that the map is not legal advice. Thank you for your time.

[your name]
[your contact]
