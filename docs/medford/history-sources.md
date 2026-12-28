# Dated historical sources for Medford

Task 7.2 of the OpenSpec change `port-to-medford`. This note lists dated maps, atlas plates, photographs, directories, registers and views of Medford, Massachusetts, that later place studies can cite. It follows the source rules in the [evidence guide](../../evidence/README.md) and the way the Cambridge chapters use the 1916 Bromley atlas and dated photographs ([journey notes](../../journey/README.md)). Nothing here changes the map. A row is a lead for a future evidence record, not an observation.

All checks ran on 2026-12-27 (UTC) from one machine with anonymous requests only: no sign-in, no tokens. I opened each row's URL and read the item's own record. Small listing pages and search results are saved in `sources/medford/history/` (kept out of git) and registered in [`data/medford/source-dates.d/history.csv`](../../data/medford/source-dates.d/history.csv). No images, scans or PDFs were downloaded.

## What I could and could not reach

| Site | Result at check time (UTC) | What this note does |
| --- | --- | --- |
| Medford Public Library local history archive, localhistory.medfordlibrary.org | **Answered.** Home page HTTP 200 at 04:28:06. The listings are drawn by JavaScript and its search API answered HTTP 401 to a direct request, so I read the rendered pages in a browser (04:28 to 04:40). | Rows 1 to 16 come from the library's own pages. |
| Digital Commonwealth, digitalcommonwealth.org | Answered. The public `search.json` API and per-item `.json` records worked without a key (04:33). By 04:45 the HTML item pages served an automatic "Verifying you're a human" page to scripts; in a browser it cleared by itself and showed the item (row 22 checked at 04:46). The check script reads the `.json` record instead. | Rows 17 to 54. Rights quoted from each item record. |
| Allmaps annotation server, annotations.allmaps.org | Answered (04:35). | Georeferencing counts in the series table. |
| Internet Archive, archive.org | Answered (04:34 to 04:39). | Rows 55 to 62. |
| Harvard Library IIIF viewer | Answered (04:37). | Rows 63 and 64. |
| Massachusetts Historical Society | Answered (04:37). | Row 65. |
| USGS The National Map API, tnmaccess.nationalmap.gov | Answered (04:37). TopoView (ngmdb.usgs.gov/topoview) answered **HTTP 403** at 04:37, and the usgs.gov copyright page answered **HTTP 403** at 04:39. | Rows 66 to 72 use the API listing and the staged GeoPDF file URLs. |
| Tufts Digital Library, dl.tufts.edu | Answered (04:38). `catalog.json` answered HTTP 403; the HTML pages answered 200. | Rows 73 to 80. |
| Medford Historical Society and Museum, medfordhistorical.org | Answered (04:38). | Rows 81 and 82. |
| **Library of Congress, loc.gov** | **Refused.** HTTP 403 to `curl` and a "Just a moment..." challenge page with HTTP 403 in a browser, 2026-12-27 04:36 to 04:37. | No LOC row. I did not work around it. What LOC holds is described below only from other public pages, labelled as such. |
| **Historic New England, historicnewengland.org** (the `gusn.us` links) | **Refused.** HTTP 403 challenge page at 04:40. | Rows 47 to 51 cite the Digital Commonwealth record, which opened. The holder's own page was not read. |
| **Atlascope (Leventhal Center), atlascope.leventhalmap.org** | **Failed.** `curl` exit 60, TLS certificate problem, at 04:36. | Not used. Whether Atlascope covers Medford is unverified. |
| **Harvard Geospatial Library, geodata.lib.harvard.edu** | No response (connection failed) at 04:38. | Not used. |
| HistoricMapWorks and Ldsgenealogy | HTTP 403 at 04:37. | Not used. Both are named only because the Historical Society page links them. |

## Reuse terms, quoted

The table cites these by code. Each quote is copied from the URL given.

- **T1. Digital Commonwealth, no known restrictions.** Item record fields `rights_ss`: "No known copyright restrictions." and `license_ss`: "No known restrictions on use." Source: the item's record, `https://www.digitalcommonwealth.org/search/<id>.json` (the row URL plus `.json`). This is the best reuse status in the survey.
- **T2. State Library of Massachusetts via Digital Commonwealth.** "Prior written permission required to use any image from the digital collections of the State Library of Massachusetts." and "Contact host institution for more information." Source: the item's `.json` record.
- **T3. Harvested records (Historic New England, Arlington Historical Society, State Library DSpace, American Textile History Museum).** "Rights status not evaluated." and "Contact host institution for more information." Source: the item's `.json` record.
- **T4. Creative Commons non-commercial, no derivatives.** "This work is licensed for use under a Creative Commons Attribution Non-Commercial No Derivatives License (CC BY-NC-ND)." with `rights_ss` "Rights status not evaluated." Source: the item's `.json` record. Not suitable for project tables or derived images.
- **T5. Medford Public Library.** Rights field on each detail page I opened (rows 1, 4, 5, 6): "For questions or information about duplication, licensing, or copyright status for this item, contact Library staff at medford@minlib.net". Source: the row URL. No open license is stated.
- **T6. Internet Archive, item marked not in copyright.** Metadata field `possible-copyright-status`: "NOT_IN_COPYRIGHT". Source: `https://archive.org/metadata/<identifier>`. This is the scanning library's assessment, not a license.
- **T7. Internet Archive, no statement.** The item metadata at `https://archive.org/metadata/<identifier>` has no rights or copyright-status field.
- **T8. Harvard Library.** The manifest says "Provided by Harvard University under these terms" and links [the viewer terms](https://nrs.lib.harvard.edu/urn-3:hul.ois:hlviewerterms), which say: "The Content is provided for your personal, noncommercial teaching and research use." and, for works out of copyright, "The Harvard Library does not assert copyright over those digital reproductions."
- **T9. Tufts Archival Research Center.** Each item links "Detailed Rights" to [the reproductions and use policy](https://tarc.tufts.edu/research/policies-fees/reproductions-and-use): "We welcome you to use materials in our collections that are in the public domain and to make fair use of copyrighted materials as defined by copyright law." and "You are solely responsible for determining the copyright status of materials and obtaining permission to use material from the copyright holder."
- **T10. USGS.** I found no reuse statement on the pages that opened (the API listing and ScienceBase JSON record). The usgs.gov copyright page refused the request. Works of the U.S. federal government are generally public domain, but that is not quoted from a USGS page here and should be confirmed.
- **T11. Medford Historical Society and Museum.** [Municipal records page](https://medfordhistorical.org/collections/medford-municipal-records-collection/): "now made available to the public for research purposes." No license is stated.
- **T12. Massachusetts Historical Society.** The item page carries no rights statement; it links a general "Permissions and Licensing" page, which I did not open.

## Sources

"Date" is the date as the holder records it. Square brackets and "ca." are the holder's own estimates and are kept as written. "Opened" is when I first read the item record, or for rows 7 to 16 the library listing that shows it; every URL was opened again by the check script at the end of this note (04:47 UTC).

Place codes: **SQ** Medford Square, **TU** the Tufts campus edge, **MY** the Mystic River and its bridges, **WM** West Medford. A star (★) marks a best candidate for that place.

| # | Collection | Holder | Item | Item URL | Date | Type | Reuse | Georeferenced / image service | Limits | Place | Opened (UTC) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Local history archive, Maps | Medford Public Library | Sanborn Fire Insurance (the library's title) | [55653](https://localhistory.medfordlibrary.org/Documents/Detail/sanborn-fire-insurance/55653) | 1887 - 1936 | atlas plates (fire insurance) | T5 | No. Page images in the Quartex viewer, 156 images. No IIIF stated. | One date range for a whole volume. Sheets may carry paste-over corrections, so a sheet can show changes later than its edition. Which editions are bound is not stated in the listing. | SQ★ MY WM | 04:32 |
| 2 | Local history archive, Maps | Medford Public Library | Sanborn Fire Insurance Map | [55651](https://localhistory.medfordlibrary.org/Documents/Detail/sanborn-fire-insurance-map/55651) | 1887 - 1936 | atlas plates (fire insurance) | T5 | No. 158 images. | As row 1. | SQ MY | 04:32 |
| 3 | Local history archive, Maps | Medford Public Library | Sanborn Fire Insurance | [55648](https://localhistory.medfordlibrary.org/Documents/Detail/sanborn-fire-insurance/55648) | "- 1936" (no start year given) | atlas plates (fire insurance) | T5 | No. 155 images. | Publisher field gives a modern Sanborn address, so the field describes the publisher, not the edition. Start year not recorded. | SQ | 04:29 |
| 4 | Local history archive, Maps | Medford Public Library | Maps of Medford at Different Periods (author Wait, William Cushing; format Book) | [55111](https://localhistory.medfordlibrary.org/Documents/Detail/maps-of-medford-at-different-periods/55111) | undated in the record | map (book of maps) | T5 | No. 25 images. | The record gives no publication date. Do not assign one without the title page. Redrawn compilations of earlier maps, so each map's date is the period it shows, not a survey. | SQ MY | 04:32 |
| 5 | Local history archive, Maps | Medford Public Library | Maps of Medford | [1254067](https://localhistory.medfordlibrary.org/Documents/Detail/maps-of-medford/1254067) | undated in the record | map (compilation) | T5 | No. 45 images. | No date, creator or description in the record. Each map would need its own date from the sheet. | SQ | 04:32 |
| 6 | Local history archive, Directories | Medford Public Library | Medford, MA. City Directory or List of Persons (selections: Malden, Medford and Melrose directory for 1868 and for 1869; Greenough's Medford directory for 1870 and 71; later years) | [1080268](https://localhistory.medfordlibrary.org/Documents/Detail/medford-ma.-city-directory-or-list-of-persons/1080268) | 1868 - 1880 | directory | T5 | No. | The 1869 directory is pages 48 to 112 of this file, per the record. A listing gives a name and address in a year; it does not date a building. Contains names of private people; cite page and entry only. | SQ WM | 04:39 |
| 7 | Local history archive, Directories | Medford Public Library | Medford Directory | [1044683](https://localhistory.medfordlibrary.org/Documents/Detail/medford-directory/1044683) | 1893 | directory | T5 (not opened in detail; rights field assumed same as rows 1, 4 to 6) | No. 274 images. | As row 6. | SQ WM | 04:31 |
| 8 | Local history archive, Directories | Medford Public Library | Medford Directory | [1045021](https://localhistory.medfordlibrary.org/Documents/Detail/medford-directory/1045021) | 1916 | directory | T5 (as row 7) | No. 352 images. | As row 6. | SQ WM | 04:31 |
| 9 | Local history archive, Directories | Medford Public Library | Medford Directory | [1045531](https://localhistory.medfordlibrary.org/Documents/Detail/medford-directory/1045531) | 1938 | directory | T5 (as row 7) | No. 558 images. | As row 6. | SQ WM | 04:31 |
| 10 | Local history archive, Directories | Medford Public Library | Official Directory of Streets and Fire Alarm | [4284](https://localhistory.medfordlibrary.org/Documents/Detail/official-directory-of-streets-and-fire-alarm/4284) | 1914 | directory (streets) | T5 (as row 7) | No. 20 images. | Street names and alarm boxes, not buildings. | SQ MY WM | 04:31 |
| 11 | Local history archive, Historical Register | Medford Public Library | Medford Historical Register | [1047570](https://localhistory.medfordlibrary.org/Documents/Detail/medford-historical-register/1047570) | April 1898 | register (journal issue) | T5 (as row 7) | No. | Articles are secondary accounts. A described event needs its own primary source and date. | SQ MY | 04:32 |
| 12 | Local history archive, Historical Register | Medford Public Library | Medford Historical Register | [1048329](https://localhistory.medfordlibrary.org/Documents/Detail/medford-historical-register/1048329) | July 1898 | register (journal issue) | T5 (as row 7) | No. | As row 11. | SQ MY | 04:32 |
| 13 | Local history archive, Historical Register | Medford Public Library | Medford Historical Register | [1047923](https://localhistory.medfordlibrary.org/Documents/Detail/medford-historical-register/1047923) | December 1937 | register (journal issue) | T5 (as row 7) | No. | As row 11. The collection lists 189 issues; 7 on the first page have no date. | SQ MY | 04:32 |
| 14 | Local history archive, Photos | Medford Public Library | Bridges (album, "From the Medford Public Library Photograph Collection") | [1116709](https://localhistory.medfordlibrary.org/Documents/Detail/bridges/1116709) | undated in the record | photograph (album of 109 images) | T5 (as row 7) | No. | The album is undated. Each image needs its own date from its caption or the library. | MY★ | 04:32 |
| 15 | Local history archive, Photos | Medford Public Library | City Hall | [1117619](https://localhistory.medfordlibrary.org/Documents/Detail/city-hall/1117619) | 1890 - 1940 | photograph (album of 83 images) | T5 (as row 7) | No. | A 50-year range for the album; individual images are not dated in the listing. | SQ | 04:32 |
| 16 | Local history archive, Photos | Medford Public Library | Armory | [1116279](https://localhistory.medfordlibrary.org/Documents/Detail/armory/1116279) | 1903 | photograph (album of 27 images) | T5 (as row 7) | No. | One year for 27 images; check each caption. | MY | 04:32 |
| 17 | Leventhal Map & Education Center Collection | Boston Public Library | Medford, Massachusetts (bird's-eye view) | [x633ff46m](https://www.digitalcommonwealth.org/search/commonwealth:x633ff46m) | [1880] | view (bird's-eye) | T1 | IIIF manifest. Not georeferenced (no Allmaps flag). | Bracketed date is the cataloger's. Bird's-eye views are drawn, not surveyed; building counts and heights are approximate. | SQ★ MY TU | 04:33 |
| 18 | Leventhal Map & Education Center Collection | Boston Public Library | West Medford, Massachusetts (bird's-eye view) | [x633ff485](https://www.digitalcommonwealth.org/search/commonwealth:x633ff485) | 1897 | view (bird's-eye) | T1 | IIIF manifest. Georeferenced in Allmaps (1 annotation). | Drawn view; a warped overlay of a perspective drawing is only roughly aligned. | WM★ MY | 04:33 |
| 19 | Leventhal Map & Education Center Collection | Boston Public Library | Map of the town of Medford, Middlesex County, Mass (H. F. Walling) | [x059c900f](https://www.digitalcommonwealth.org/search/commonwealth:x059c900f) | 1855 | map | T1 | IIIF manifest. Georeferenced in Allmaps (1 annotation). | Town scale; buildings shown as marks with owner names. Harvard copy is row 63. | SQ MY WM | 04:33 |
| 20 | Town plans, 1830 | Massachusetts Archives | Plan of Medford made by John Sparrell, dated 1830 | [25152h026](https://www.digitalcommonwealth.org/search/commonwealth:25152h026) | 1830 | map (town plan) | T1 | IIIF manifest. Georeferenced in Allmaps (1 annotation). | Manuscript town plan; roads, river and boundary only. | MY | 04:33 |
| 21 | Town plans, 1794 | Massachusetts Archives | Plan of Medford made by Peter Tufts, Jr., dated 1794 | [2227ng58z](https://www.digitalcommonwealth.org/search/commonwealth:2227ng58z) | 1794 | map (town plan) | T1 | IIIF manifest. Georeferenced in Allmaps (1 annotation). | As row 20. | MY | 04:33 |
| 22 | Leventhal Map & Education Center Collection | Boston Public Library | Atlas of the city of Medford, Middlesex County, Mass. (Geo. W. Stadly & Co.), bound with atlases of Hyde Park and Wellesley | [th83pt32s](https://www.digitalcommonwealth.org/search/commonwealth:th83pt32s) | 1897–1899 (for the bound volume) | atlas (plates) | T1 | IIIF manifest, 67 images. Georeferenced in Allmaps: 49 annotations, 19 centred on Medford (images 7 to 26). Saved: `allmaps-annotations-th83pt32s.json`. | The range covers three atlases; the Historical Society page names the Medford atlas 1898. Record notes manuscript annotations in the volume. Plate numbers are those the Historical Society lists (row 81), not checked against each image. | SQ★ (plate 1) TU★ (plate 7) MY (plates 5, 6) WM★ (plates 9, 11, 12, 19) | 04:33 |
| 23 | Leventhal Map & Education Center Collection | Boston Public Library | County atlas of Middlesex, Massachusetts (F. W. Beers) | [db78x268n](https://www.digitalcommonwealth.org/search/commonwealth:db78x268n) | 1875 | atlas (plates) | T1 | IIIF manifest, 147 images. The record flags it as georeferenced, but the Allmaps lookup for its manifest returned 0 annotations. Unresolved. | Medford pages 105 to 109 per the Historical Society page; not matched to image numbers. | SQ MY WM | 04:33 |
| 24 | Leventhal Map & Education Center Collection | Boston Public Library | Atlas of Middlesex County, Massachusetts (Geo. H. Walker & Co.) | [1j92k2337](https://www.digitalcommonwealth.org/search/commonwealth:1j92k2337) | 1889 | atlas (plates) | T1 | IIIF manifest, 123 images. Not flagged; Allmaps has 4 annotations, none on Medford. | Medford pages 17 to 32 per the Historical Society page (Medford Square pages 18 and 19, West Medford 22 and 23). | SQ★ WM | 04:33 |
| 25 | Leventhal Map & Education Center Collection | Boston Public Library | Atlas of Middlesex County (Geo. W. Stadly & Co.) | [4j03gv46v](https://www.digitalcommonwealth.org/search/commonwealth:4j03gv46v) | 1900 | atlas (plates) | T1 | IIIF manifest, 73 images. Georeferenced in Allmaps: 55 annotations, 15 centred in a box around Medford (the box also catches neighbours). | Medford plates 33 to 36 per the Historical Society page. Medford Square is plate 35. | SQ TU WM | 04:33 |
| 26 | Massachusetts Real Estate Atlases | State Library of Massachusetts | Atlas of Middlesex County. Vol. 1 (Cambridge, Somerville, ... Medford, ...) (Geo. W. Stadly & Co.) | [zg64x938j](https://www.digitalcommonwealth.org/search/commonwealth:zg64x938j) | 1900 | atlas (plates) | T2 | IIIF manifest, 92 images. Not georeferenced. | Same edition as row 25 but restricted terms. Prefer row 25. | SQ | 04:33 |
| 27 | Massachusetts Board of Harbor and Land Commissioners | State Library of Massachusetts | Atlas of the boundaries of the city of Medford, Middlesex County | [pc289r19k](https://www.digitalcommonwealth.org/search/commonwealth-oai:pc289r19k) | 1898 | atlas (boundary survey) | T3 | Harvested record; held at the State Library DSpace (handle 2452/106283). Not georeferenced. | City boundary monuments only; no buildings. | MY WM | 04:33 |
| 28 | Land study maps, 1936-1937 | Massachusetts Archives | Topography City of Medford (State Planning Board) | [f4755514c](https://www.digitalcommonwealth.org/search/commonwealth:f4755514c) | April 1940 | map | T1 | IIIF manifest. Not georeferenced. | Collection name says 1936-1937; the item says April 1940. Both are the holder's. | MY | 04:33 |
| 29 | Land study maps, 1936-1937 | Massachusetts Archives | Roads and Buildings City of Medford | [1g05j117t](https://www.digitalcommonwealth.org/search/commonwealth:1g05j117t) | April 1940 | map | T1 | IIIF manifest. Not georeferenced. | Small-scale building marks; does not give footprints. Date note as row 28. | SQ TU WM | 04:33 |
| 30 | Land study maps, 1936-1937 | Massachusetts Archives | Roads and Waterways City of Medford | [ns066w552](https://www.digitalcommonwealth.org/search/commonwealth:ns066w552) | April 1940 | map | T1 | IIIF manifest. Not georeferenced. | As row 28. | MY★ | 04:33 |
| 31 | Dana F. Perkins, Inc. Surveying Records | Boston Public Library | Plan of Knollwood, Medford, Mass. (opposite Tufts College) | [7d27k5783](https://www.digitalcommonwealth.org/search/commonwealth:7d27k5783) | [ca. 1919] | map (subdivision plan) | T1 | IIIF manifest. Not georeferenced. | Sales plan: lots as proposed, not as built. Cataloger's date. North to the lower left. | TU★ | 04:33 |
| 32 | Leventhal Map & Education Center Collection | Boston Public Library | Plan of lots in Medford, formerly owned by Joseph B. Felt, and known as the John Quincy Adams Estate | [2z10wv39z](https://www.digitalcommonwealth.org/search/commonwealth:2z10wv39z) | [1856] | map (lot plan) | T1 | IIIF manifest. Not georeferenced. | Sales plan, cataloger's date. Location within Medford not checked. | (not placed) | 04:33 |
| 33 | Leventhal Map & Education Center Collection | Boston Public Library | Middlesex Fells Reservation (Metropolitan Park Commission) | [8336h2980](https://www.digitalcommonwealth.org/search/commonwealth:8336h2980) | [1895] | map | T1 | IIIF manifest. Georeferenced in Allmaps (1 annotation). | From the January 1896 commission report; covers the Fells north of the four places. | (north Medford) | 04:33 |
| 34 | American Textile History Museum Image Collection | American Textile History Museum | American Woolen Company ... "Oil and Soap Plant," Medford, Mass. [insurance map] | [ww72bz09p](https://www.digitalcommonwealth.org/search/commonwealth:ww72bz09p) | 1947 | map (factory insurance plan) | T3 | IIIF manifest. Not georeferenced. | Single plant; its location in Medford not checked. | (not placed) | 04:33 |
| 35 | Massachusetts Metropolitan Water Works Photograph Collection | Massachusetts Archives | Distribution Department, Low Service Pipe Line and Connections, Mystic River Pipe Bridge, from Cradock Bridge, Medford, Mass., Jun. 1898 | [ht24x628h](https://www.digitalcommonwealth.org/search/commonwealth:ht24x628h) | June 1898 | photograph | T1 | IIIF manifest. | Engineering record of the pipe bridge; the view from Cradock Bridge frames the river at the square. Direction of view not stated in the title beyond "from Cradock Bridge". | MY★ SQ★ | 04:34 |
| 36 | Massachusetts Metropolitan Water Works Photograph Collection | Massachusetts Archives | ... Mystic River Pipe Bridge, Medford, Mass., Jun. 1898 | [ht24x6145](https://www.digitalcommonwealth.org/search/commonwealth:ht24x6145) | June 1898 | photograph | T1 | IIIF manifest. | As row 35. | MY★ | 04:34 |
| 37 | Tichnor Brothers Postcard Collection | Boston Public Library | Foot Bridge over Mystic River and Armory, Medford, Mass. | [g158bk550](https://www.digitalcommonwealth.org/search/commonwealth:g158bk550) | [ca. 1930–1945] | photograph (postcard) | T1 | IIIF manifest. | Postcard art is often retouched; cataloger's date range. | MY SQ | 04:34 |
| 38 | Tichnor Brothers Postcard Collection | Boston Public Library | City hall, Medford, Mass. | [g158bk49v](https://www.digitalcommonwealth.org/search/commonwealth:g158bk49v) | [ca. 1930–1945] | photograph (postcard) | T1 | IIIF manifest. | As row 37. | SQ | 04:34 |
| 39 | Leon Abdalian Collection | Boston Public Library | Isaac Hall House at 23 High Street and Bradlee Road, Medford, Mass. | [fj237004g](https://www.digitalcommonwealth.org/search/commonwealth:fj237004g) | September 11, 1930 | photograph | T1 | IIIF manifest. | Title supplied by the cataloger. Abstract's history (Revere's ride) is a secondary claim, not evidence. | SQ★ | 04:34 |
| 40 | Leon Abdalian Collection | Boston Public Library | Old Garrison House at Bradlee Road and Brooks Lane, Medford Square, Medford, Mass. | [fj237000c](https://www.digitalcommonwealth.org/search/commonwealth:fj237000c) | September 11, 1930 | photograph | T1 | IIIF manifest. | Title supplied by the cataloger. | SQ | 04:34 |
| 41 | Leon Abdalian Collection | Boston Public Library | The Craddock House, 350 Riverside Avenue, Medford | [fj236z28p](https://www.digitalcommonwealth.org/search/commonwealth:fj236z28p) | [August 2, 1930] | photograph | T1 | IIIF manifest. | Date in brackets is the cataloger's; other prints of the same view carry the date unbracketed. | MY | 04:34 |
| 42 | Archive of Photographic Documentation of Early Massachusetts Architecture | Boston Public Library | Brooks house, 309 High St., West Medford | [tq57p131d](https://www.digitalcommonwealth.org/search/commonwealth:tq57p131d) | [ca. 1895–1905] | photograph | T1 | IIIF manifest. | Cataloger's range of ten years. | WM | 04:34 |
| 43 | Edmund L. Mitchell Collection | Boston Public Library | Bowen Gate, Tufts College | [2r36xm178](https://www.digitalcommonwealth.org/search/commonwealth:2r36xm178) | August 1954 | photograph | T1 | IIIF manifest. | Title from material accompanying the item. | TU★ | 04:34 |
| 44 | Edmund L. Mitchell Collection | Boston Public Library | Chapel, Tufts College | [5425p004w](https://www.digitalcommonwealth.org/search/commonwealth:5425p004w) | September 1953 | photograph | T1 | IIIF manifest. | Campus interior rather than its edge. | TU | 04:34 |
| 45 | Charlestown Lantern Slides | Boston Public Library | Length of Medford Street as seen from Mystic Bridge. Feb. 1950. | [8k71p879k](https://www.digitalcommonwealth.org/search/commonwealth:8k71p879k) | February 1950 | photograph | T4 | IIIF manifest. | Probably Medford Street in Charlestown and the lower Mystic, not Medford; not confirmed. Non-commercial, no derivatives. | (MY, outside Medford) | 04:34 |
| 46 | Arlington Historical Photograph Collection | Robbins Library (Arlington) | Medford Street bridge from northwest | [n009w908f](https://www.digitalcommonwealth.org/search/commonwealth:n009w908f) | August 14, 1898 | photograph | T4 | IIIF manifest. | Arlington's Medford Street crossing of the Mystic at the town line; which bank is Medford is not stated. Non-commercial, no derivatives. | MY WM | 04:34 |
| 47 | Boston Transit Archive (PC017) | Historic New England | West Medford, Auburn St. Bridge | [h989t2631](https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t2631) | 1907 | photograph | T3 | Harvested; image held by Historic New England (holder page refused). | Holder page not read. Year only. | WM★ | 04:34 |
| 48 | Boston Transit Archive (PC017) | Historic New England | B+L R.R. Bridge at West Medford | [h989t2649](https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t2649) | 1907 | photograph | T3 | As row 47. | As row 47. | WM★ | 04:34 |
| 49 | Boston Transit Archive (PC017) | Historic New England | W. Medford, concrete bridge over Boulevard, east side | [h989t2674](https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t2674) | 1908 | photograph | T3 | As row 47. | As row 47. | WM | 04:34 |
| 50 | Boston Transit Archive (PC017) | Historic New England | Medford, Wellington Bridge | [h989t274j](https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t274j) | 1934 | photograph | T3 | As row 47. | As row 47. Wellington is at the Medford end of the river crossing to Somerville and Everett. | MY | 04:34 |
| 51 | Boston Transit Archive (PC017) | Historic New England | High St., Medford | [h989t275t](https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t275t) | 1919 | photograph | T3 | As row 47. | As row 47. Which stretch of High Street is not stated. | SQ WM | 04:34 |
| 52 | Arlington Historical Society Collection | Arlington Historical Society | Building Boulevard near Tuft's College | [70799z97n](https://www.digitalcommonwealth.org/search/commonwealth-oai:70799z97n) | October 7, 1899 | photograph | T3 | Harvested; held on the society's PastPerfect site. | The abstract says it was taken in Somerville, from Packard Street toward the Powder House. Shows the area south of the campus, not Medford itself. | TU | 04:34 |
| 53 | Arlington Historical Society Collection | Arlington Historical Society | Arlington, Mass. Medford and Tufts College in distance | [t148m858k](https://www.digitalcommonwealth.org/search/commonwealth-oai:t148m858k) | 1895–1910 | photograph (postcard) | T3 | Harvested. | Distant view from an Arlington steeple; 15-year range. | TU WM | 04:34 |
| 54 | Archive of Photographic Documentation of Early Massachusetts Architecture | Boston Public Library | Medford, Blanchard House, 45 Riverside Ave., old house. | [tq57p158t](https://www.digitalcommonwealth.org/search/commonwealth:tq57p158t) | [ca. 1895–1905] | photograph | T1 | IIIF manifest. | Cataloger's ten-year range. | MY SQ | 04:34 |
| 55 | Internet Archive, americana | Allen County Public Library Genealogy Center (scan) | The Medford historical register, volumes 1-2 (1898-1899) | [medfordhistorica1218medf](https://archive.org/details/medfordhistorica1218medf) | 1898-1899 (volume field) | register | T7 | IIIF and full text at the Internet Archive. | Volume years from the item's own volume field. Secondary accounts. | SQ MY | 04:34 |
| 56 | Internet Archive, americana | Allen County Public Library Genealogy Center (scan) | The Medford historical register, volumes 13-16 (1910-1914) | [medfordhistorica1316medf](https://archive.org/details/medfordhistorica1316medf) | 1910-1914 (volume field) | register | T7 | As row 55. | As row 55. | SQ MY | 04:39 |
| 57 | Internet Archive, americana | Library of Congress (scan) | The Medford historical register (1924: Vol. 27) | [medfordhistorica01medf](https://archive.org/details/medfordhistorica01medf) | 1924 | register | T6 | As row 55. | Many Library of Congress scans in this series carry the series start date 1898 in the date field and a volume number that does not match the issue dates in the text; use the issue date printed in the scan. | SQ MY | 04:39 |
| 58 | Internet Archive, Google scans | Harvard University (scan) | Medford historical register, Volumes 19-22 | [medfordhistoric00massgoog](https://archive.org/details/medfordhistoric00massgoog) | 1916 (date field) | register | T6 | As row 55. | Four volumes in one file; 1916 is the item's date field, the volumes span several years. | SQ MY | 04:39 |
| 59 | Internet Archive, americana | Melrose Public Library (scan) | Malden, Medford, Melrose and Everett directory | [maldenmedfordmel1872unse](https://archive.org/details/maldenmedfordmel1872unse) | 1872-1873 (volume field) | directory | T7 | Full text. | Names of private people; cite page and entry. A listing dates an address, not a building. | SQ WM | 04:35 |
| 60 | Internet Archive, americana | Melrose Public Library (scan) | Malden, Medford, Melrose and Everett directory | [maldenmedfordmel1880unse](https://archive.org/details/maldenmedfordmel1880unse) | 1880 | directory | T7 | Full text. | As row 59. | SQ WM | 04:39 |
| 61 | Internet Archive, americana | Tisch Library, Tufts (scan) | Medford past and present (Medford Mercury) | [medfordpastprese00medf](https://archive.org/details/medfordpastprese00medf) | 1905 | photograph (illustrated book) | T6 | Full text. | Promotional; each illustration's own date is not given. | SQ TU MY | 04:35 |
| 62 | Internet Archive, americana | Lucius Beebe Memorial Library (scan) | Malden, Maplewood, Wakefield, Reading, Stoneham, Medford and West Medford: their representative business men and points of interest | [maldenmaplewood00mass](https://archive.org/details/maldenmaplewood00mass) | 1893 | directory (business) | T7 | Full text. | Promotional business sketches. | WM SQ | 04:39 |
| 63 | Harvard Map Collection digital maps | Harvard Library | Map of the town of Medford, Middlesex County, Mass, surveyed by order of the town (H. F. Walling), scale 1:8,000 | [ids 2569375](https://iiif.lib.harvard.edu/manifests/view/ids:2569375) | 1855 | map | T8 | IIIF manifest (URN-3:FHCL:562464). Georeferencing not checked (Harvard Geospatial Library did not respond). | Same map as row 19; row 19 has open terms and an Allmaps overlay. | SQ MY WM | 04:37 |
| 64 | Harvard Map Collection digital maps | Harvard Library | Map of Middlesex County, Massachusetts, based upon the trigonometrical survey of the state (H. F. Walling), scale 1:50,000 | [ids 2819838](https://iiif.lib.harvard.edu/manifests/view/ids:2819838) | 1856 | map | T8 | IIIF manifest (URN-3:FHCL:608302). | County scale; Medford is a small part. | (all, small scale) | 04:37 |
| 65 | MHS Collections Online, Massachusetts Maps | Massachusetts Historical Society | Manuscript map of the Ten Hills (Medford, Mass.), October 1637 | [item 1718](https://www.masshist.org/database/viewer.php?ft=Massachusetts%20Maps&from=/online/massmaps/list.php&item_id=1718) | October 1637 (in the title) | map (manuscript) | T12 | Viewer only. | Ten Hills is the farm by the lower Mystic. Earliest map; not a survey in modern terms. | MY | 04:37 |
| 66 | USGS Historical Topographic Map Collection | U.S. Geological Survey | Boston, MA, 1:62,500 quadrangle | [MA_Boston_352499_1893](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/62500/MA_Boston_352499_1893_62500_geo.pdf) | 1893 (publication); survey 1886 to 1893 per the ScienceBase record | map (topographic) | T10 | GeoPDF, georeferenced by USGS. ScienceBase item 5a8a2e8de4b00f54eb3cf510. | Four 1893 printings are listed; I picked one. Small scale; no building footprints. | SQ TU MY WM | 04:37 |
| 67 | USGS Historical Topographic Map Collection | U.S. Geological Survey | Boston, MA, 1:62,500 quadrangle | [MA_Boston_352497_1903](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/62500/MA_Boston_352497_1903_62500_geo.pdf) | 1903 | map (topographic) | T10 | GeoPDF, georeferenced. | 13 printings dated 1903 are listed; I picked one. | SQ TU MY WM | 04:37 |
| 68 | USGS Historical Topographic Map Collection | U.S. Geological Survey | Boston North, MA, 1:24,000 quadrangle | [MA_Boston North_350028_1943](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/24000/MA_Boston%20North_350028_1943_24000_geo.pdf) | 1943 | map (topographic) | T10 | GeoPDF, georeferenced. | The west edge of West Medford may fall on the Lexington sheet (row 72). | SQ TU MY WM | 04:37 |
| 69 | USGS Historical Topographic Map Collection | U.S. Geological Survey | Boston North, MA, 1:31,680 quadrangle | [MA_Boston North_351569_1946](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/31680/MA_Boston%20North_351569_1946_31680_geo.pdf) | 1946 | map (topographic) | T10 | GeoPDF, georeferenced. | Two 1946 printings listed. | SQ TU MY WM | 04:37 |
| 70 | USGS Historical Topographic Map Collection | U.S. Geological Survey | Boston North, MA, 1:24,000 quadrangle | [MA_Boston North_350029_1956](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/24000/MA_Boston%20North_350029_1956_24000_geo.pdf) | 1956 | map (topographic) | T10 | GeoPDF, georeferenced. | Three 1956 printings listed. | SQ TU MY WM | 04:37 |
| 71 | USGS Historical Topographic Map Collection | U.S. Geological Survey | Boston North, MA, 1:24,000 quadrangle | [MA_Boston North_350032_1971](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/24000/MA_Boston%20North_350032_1971_24000_geo.pdf) | 1971 | map (topographic) | T10 | GeoPDF, georeferenced. | Check the sheet's revision notes for what was updated in 1971. | MY | 04:37 |
| 72 | USGS Historical Topographic Map Collection | U.S. Geological Survey | Lexington, MA, 1:24,000 quadrangle | [MA_Lexington_350237_1944](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/24000/MA_Lexington_350237_1944_24000_geo.pdf) | 1944 | map (topographic) | T10 | GeoPDF, georeferenced. | Covers the Mystic Lakes side; how much of West Medford it shows is not checked. | WM | 04:37 |
| 73 | Historical materials collection | Tufts Archival Research Center | Tufts Boat Club on the Mystic River near Medford Square, 1874 | [bk128m52r](https://dl.tufts.edu/concern/images/bk128m52r) | 1874 | photograph | T9 | Tufts viewer. IIIF not checked. | Creator "Unknown". Boating group; people in the image should not be cropped into project files. | MY★ SQ | 04:38 |
| 74 | Edwin B. Rollins papers | Tufts Archival Research Center | Tufts crew on the Mystic River | [qj72pg39c](https://dl.tufts.edu/concern/images/qj72pg39c) | 1874 | photograph | T9 | Tufts viewer. | Crew members are the subject; the river bank is background. | MY | 04:38 |
| 75 | Edwin B. Rollins papers | Tufts Archival Research Center | View of West Medford | [6w924m17s](https://dl.tufts.edu/concern/images/6w924m17s) | 1900, "This date is approximate." | view (photograph) | T9 | Tufts viewer. | Holder says the date is approximate. | WM★ TU | 04:38 |
| 76 | Edwin B. Rollins papers | Tufts Archival Research Center | View of West Medford from the Rez | [j3860g654](https://dl.tufts.edu/concern/images/j3860g654) | 1875 | view (photograph) | T9 | Tufts viewer. | "The Rez" is the campus reservoir hill; direction of view not otherwise stated. | WM★ TU★ | 04:38 |
| 77 | Edwin B. Rollins papers | Tufts Archival Research Center | View of Medford from West Hall | [w6634c05p](https://dl.tufts.edu/concern/images/w6634c05p) | 1900, "This date is approximate." | view (photograph) | T9 | Tufts viewer. | Approximate date. | TU★ SQ | 04:38 |
| 78 | Historical materials collection | Tufts Archival Research Center | Tufts college campus, ca. 1900 | [3b591k28x](https://dl.tufts.edu/concern/images/3b591k28x) | 1900 (title says ca. 1900) | photograph | T9 | Tufts viewer. | Approximate. | TU | 04:38 |
| 79 | Facilities Management records | Tufts Archival Research Center | Lefavour Map of Tufts College in Medford and Boston | [ff365f885](https://dl.tufts.edu/concern/images/ff365f885) | 1940-1946 (header) and 1920-1945 (temporal field), "This date is approximate." | map (campus) | T9 | Tufts viewer. | The record gives two different ranges. Leave unresolved; the sheet itself may carry a date. | TU★ | 04:38 |
| 80 | Facilities Management records | Tufts Archival Research Center | Chase Map of Tufts College in Medford and Boston | [j96028985](https://dl.tufts.edu/concern/images/j96028985) | 1955-1963, "This date is approximate." | map (pictorial campus) | T9 | Tufts viewer. | Pictorial map; not to scale. | TU | 04:38 |
| 81 | Mapping Medford | Medford Historical Society and Museum | Medford Historical Maps Online (index of external map links, with plate and page lists for the 1875, 1889, 1898 and 1900 atlases) | [page](https://medfordhistorical.org/medford-history/medford-historical-maps-online/) | undated page | index (finding aid) | No statement on the page | Links only. Saved: `medfordhistorical-maps-online.html`. | A finding aid, not a source. Its plate names are what rows 22 to 25 rely on. | SQ TU MY WM | 04:36 |
| 82 | Medford Municipal Records Collection | Medford Historical Society and Museum | Directories, annual reports, poll tax lists and taxpayers by street, scanned as searchable PDF | [page](https://medfordhistorical.org/collections/medford-municipal-records-collection/) | 1838-1922 (as the page describes the set) | directory and register | T11 | PDFs; the file links did not appear in the page's HTML and were not opened. Saved: `medfordhistorical-municipal-records.html`. | Collection-level row only. Annual reports for 1875, 1880, 1885 and 1890 list properties with locations and square footage, per the page; not checked. | SQ WM | 04:38 |

Row count by collection: Medford Public Library 16; Digital Commonwealth 38 (by holder: Boston Public Library 20, Massachusetts Archives 7, Historic New England 5, State Library of Massachusetts 2, Arlington Historical Society 2, Robbins Library 1, American Textile History Museum 1); Internet Archive 8; Harvard Library 2; Massachusetts Historical Society 1; USGS 7; Tufts 8; Medford Historical Society and Museum 2. Total 82. By type: photograph 27; map 24; directory 8; register 7; atlas 6; view 5; atlas plates 3; index 1; directory and register 1.

## Atlas and map series

| Series | Years seen | Where | Georeferenced or image service |
| --- | --- | --- | --- |
| Town plans for the Commonwealth | 1794 (Peter Tufts, Jr.), 1830 (John Sparrell) | Massachusetts Archives via Digital Commonwealth (rows 20, 21) | Both georeferenced in Allmaps; IIIF. |
| H. F. Walling town map | 1855 | BPL (row 19), Harvard (row 63) | BPL copy georeferenced in Allmaps; both IIIF. |
| H. F. Walling county map | 1856 | Harvard (row 64) | IIIF; georeferencing not checked. |
| F. W. Beers county atlas | 1875 | BPL (row 23) | IIIF. Flagged georeferenced in the record but no Allmaps annotation found. Unresolved. |
| Bird's-eye views | [1880] Medford; 1897 West Medford | BPL (rows 17, 18) | 1897 georeferenced; 1880 not. The Historical Society page names an 1880 O. H. Bailey view at the Library of Congress; not reached. |
| Geo. H. Walker county atlas | 1889 | BPL (row 24) | IIIF; not georeferenced for Medford. |
| Geo. W. Stadly city atlas | 1898 (bound volume 1897–1899) | BPL (row 22) | **Georeferenced:** 19 Medford sheets in Allmaps; IIIF. Best atlas source. |
| Topographical Survey boundary atlas | 1898 | State Library (row 27) | No. |
| Geo. W. Stadly county atlas, vol. 1 | 1900 | BPL (row 25), State Library (row 26) | BPL copy georeferenced in Allmaps; State Library copy restricted. |
| Geo. H. Walker atlas | 1904 (Atlas of Massachusetts, State Library, restricted); 1906 county atlas at BPL | Digital Commonwealth | Medford coverage in either not confirmed; no row. The Historical Society page lists a 1904 Walker Medford plate on a commercial site. |
| Sanborn fire insurance maps | 1887 to 1936 in the Medford library's scans (rows 1 to 3). The Historical Society page says the Library of Congress has 1887, 1892, 1903, 1910 and 1936-1950 (not verified; LOC refused). | Medford Public Library | Page images only; no georeferenced version found. |
| State Planning Board land study maps | April 1940 (four themes) | Massachusetts Archives (rows 28 to 30) | IIIF; not georeferenced. |
| USGS topographic quadrangles | Boston 1:62,500: 1893, 1903. Boston North: 1943, 1946, 1949, 1956, 1971, 1977, 1985. Lexington: 1944, 1946, 1956, 1971, 1977 | USGS (rows 66 to 72; full list saved in `usgs-tnm-historical-topo-medford.json`) | GeoPDF, georeferenced by USGS. |

Digital Commonwealth IIIF manifests follow the pattern `https://ark.digitalcommonwealth.org/ark:/50959/<id>/manifest`, and Allmaps annotations can be looked up with `https://annotations.allmaps.org/?url=<manifest>`. Using a georeferenced atlas sheet as a backdrop is the same pattern the Cambridge chapters use with the City's Bromley 1916 service. Alignment is approximate and must be stated.

## Best candidates for the four places

- **Medford Square.** The 1898 Stadly atlas, plate 1 (row 22, open terms, georeferenced). Check it against the 1889 Walker pages 18 and 19 (row 24) and the [1880] bird's-eye view (row 17). For street-level detail, the Sanborn volumes in the library archive (row 1), then the 1898 view from Cradock Bridge (row 35) and the Abdalian photographs of 1930 (rows 39, 40). Directories of 1869 to 1938 (rows 6 to 9) date occupants, not buildings.
- **Tufts campus edge.** The 1898 atlas, plate 7, "Tufts College to Summer and Main" (row 22). The Knollwood plan of ca. 1919 (row 31) for the lots opposite the campus. Tufts' own views from the hill, 1875 and ca. 1900 (rows 76, 77), and the Lefavour campus map (row 79), under Tufts' terms. Bowen Gate, August 1954 (row 43), has open terms.
- **Mystic River and its bridges.** The June 1898 Metropolitan Water Works photographs of the pipe bridge and Cradock Bridge (rows 35, 36, open terms). The library's Bridges album (row 14, 109 images, undated). The 1855 Walling map (row 19) and the 1794 and 1830 town plans (rows 20, 21) for earlier river edges. The 1940 Roads and Waterways map (row 30).
- **West Medford.** The 1897 bird's-eye view (row 18, georeferenced, open terms). The 1898 atlas plates 9, 11, 12 and 19 (row 22). Historic New England's 1907 and 1908 bridge photographs at Auburn Street and the railroad (rows 47 to 49, terms unknown). Rollins' View of West Medford from the Rez, 1875 (row 76).

## What is not settled

- **Library of Congress.** The Sanborn sheets of 1887, 1892, 1903, 1910 and 1936-1950 and the 1880 O. H. Bailey bird's-eye view are known here only from the [Historical Society's link page](https://medfordhistorical.org/medford-history/medford-historical-maps-online/). LOC refused every request on 2026-12-27 between 04:36 and 04:37 UTC. A person with a normal browser session should open them, record the item IDs and dates, and add rows. LOC Sanborn sheets are generally marked "no known restrictions", but that is not checked here.
- **Medford Public Library photographs.** Albums are undated or carry a broad range. Individual images need their own dates before use. Many show people; link to them and never copy them into the repository.
- **Historic New England** terms and images were not reachable. Rows 47 to 51 rest on the Digital Commonwealth record only.
- **Beers 1875** georeferencing (row 23): the record says yes, the Allmaps lookup found none.
- **Plate numbers** in rows 22 to 25 come from the Historical Society's page and were not matched image by image.
- **The Medford Historical Register on the Internet Archive.** Library of Congress scans carry the series start date (1898) and volume numbers that disagree with the issue dates in their text (for example, the file labelled volume 31 prints March 1922). Cite the issue date on the page.
- **Medford Historical Society and Museum.** Its Civil War photograph collection (4,015 items on Digital Commonwealth) is portraits and war scenes, not Medford places, so it has no rows.
- Atlascope and the Harvard Geospatial Library did not respond, so whether either holds a Medford overlay is unknown.

## Check script

The script reads this file, opens every row's item URL anonymously (HEAD for the USGS PDFs, so nothing is downloaded) and prints the status and page title. A Medford Public Library page that does not exist answers 404 with the title "Missing Asset", so a 200 with the item's title means the item was returned.

```python
# Usage: python3 -I verify.py docs/medford/history-sources.md
import re,sys,urllib.request,datetime
UA={'User-Agent':'Mozilla/5.0 (open-records survey)'}
rows=[l for l in open(sys.argv[1]) if re.match(r'\| \d+ \|',l)]
ok=bad=0
for l in rows:
    n=l.split('|')[1].strip()
    m=re.search(r'\]\((https?://[^)\s]+)\)',l.split('|')[5])
    if not m: print(n,'NO-URL'); bad+=1; continue
    u=m.group(1); meth='HEAD' if u.endswith('.pdf') else 'GET'
    if 'digitalcommonwealth.org/search/' in u: u+='.json'  # HTML pages show a browser check to scripts
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers=UA,method=meth),timeout=60)
        body=r.read(200000).decode('utf8','replace') if meth=='GET' else ''
        t=re.search(r'<title>(.*?)</title>',body,re.S)
        t=re.sub(r'\s+',' ',t.group(1)).strip()[:60] if t else ''
        if u.endswith('.json'): t=re.search(r'"title_info_primary_tsi":"(.*?)"',body).group(1)[:60]
        good=r.status==200 and 'Missing Asset' not in t
        ok+=good; bad+=not good
        print(n,r.status,meth,t or r.headers.get('Content-Type',''),u[:90])
    except Exception as e:
        bad+=1; print(n,'ERR',str(e)[:60],u[:90])
print('checked',datetime.datetime.now(datetime.UTC).strftime('%Y-%m-%dT%H:%M:%SZ'),'rows',len(rows),'ok',ok,'not ok',bad)
```

Output:

```text
1 200 GET Sanborn Fire Insurance https://localhistory.medfordlibrary.org/Documents/Detail/sanborn-fire-insurance/55653
2 200 GET Sanborn Fire Insurance Map https://localhistory.medfordlibrary.org/Documents/Detail/sanborn-fire-insurance-map/55651
3 200 GET Sanborn Fire Insurance https://localhistory.medfordlibrary.org/Documents/Detail/sanborn-fire-insurance/55648
4 200 GET Maps of Medford at Different Periods https://localhistory.medfordlibrary.org/Documents/Detail/maps-of-medford-at-different-peri
5 200 GET Maps of Medford https://localhistory.medfordlibrary.org/Documents/Detail/maps-of-medford/1254067
6 200 GET Medford, MA. City Directory or List of Persons https://localhistory.medfordlibrary.org/Documents/Detail/medford-ma.-city-directory-or-lis
7 200 GET Medford Directory https://localhistory.medfordlibrary.org/Documents/Detail/medford-directory/1044683
8 200 GET Medford Directory https://localhistory.medfordlibrary.org/Documents/Detail/medford-directory/1045021
9 200 GET Medford Directory https://localhistory.medfordlibrary.org/Documents/Detail/medford-directory/1045531
10 200 GET Official Directory of Streets and Fire Alarm https://localhistory.medfordlibrary.org/Documents/Detail/official-directory-of-streets-and
11 200 GET Medford Historical Register https://localhistory.medfordlibrary.org/Documents/Detail/medford-historical-register/10475
12 200 GET Medford Historical Register https://localhistory.medfordlibrary.org/Documents/Detail/medford-historical-register/10483
13 200 GET Medford Historical Register https://localhistory.medfordlibrary.org/Documents/Detail/medford-historical-register/10479
14 200 GET Bridges https://localhistory.medfordlibrary.org/Documents/Detail/bridges/1116709
15 200 GET City Hall https://localhistory.medfordlibrary.org/Documents/Detail/city-hall/1117619
16 200 GET Armory https://localhistory.medfordlibrary.org/Documents/Detail/armory/1116279
17 200 GET Medford, Massachusetts https://www.digitalcommonwealth.org/search/commonwealth:x633ff46m.json
18 200 GET West Medford, Massachusetts https://www.digitalcommonwealth.org/search/commonwealth:x633ff485.json
19 200 GET Map of the town of Medford, Middlesex County, Mass https://www.digitalcommonwealth.org/search/commonwealth:x059c900f.json
20 200 GET Plan of Medford made by John Sparrell, dated 1830 https://www.digitalcommonwealth.org/search/commonwealth:25152h026.json
21 200 GET Plan of Medford made by Peter Tufts, Jr., dated 1794. https://www.digitalcommonwealth.org/search/commonwealth:2227ng58z.json
22 200 GET Atlas of the city of Medford, Middlesex County, Mass. ; Atla https://www.digitalcommonwealth.org/search/commonwealth:th83pt32s.json
23 200 GET County atlas of Middlesex, Massachusetts https://www.digitalcommonwealth.org/search/commonwealth:db78x268n.json
24 200 GET Atlas of Middlesex County, Massachusetts https://www.digitalcommonwealth.org/search/commonwealth:1j92k2337.json
25 200 GET Atlas of Middlesex County https://www.digitalcommonwealth.org/search/commonwealth:4j03gv46v.json
26 200 GET Atlas of Middlesex County. Vol. 1. Cambridge, Somerville, Ar https://www.digitalcommonwealth.org/search/commonwealth:zg64x938j.json
27 200 GET Atlas of the boundaries of the city of Medford, Middlesex Co https://www.digitalcommonwealth.org/search/commonwealth-oai:pc289r19k.json
28 200 GET Topography City of Medford https://www.digitalcommonwealth.org/search/commonwealth:f4755514c.json
29 200 GET Roads and Buildings City of Medford https://www.digitalcommonwealth.org/search/commonwealth:1g05j117t.json
30 200 GET Roads and Waterways City of Medford https://www.digitalcommonwealth.org/search/commonwealth:ns066w552.json
31 200 GET Plan of Knollwood, Medford, Mass. (opposite Tufts College) https://www.digitalcommonwealth.org/search/commonwealth:7d27k5783.json
32 200 GET Plan of lots in Medford, formerly owned by Joseph B. Felt, a https://www.digitalcommonwealth.org/search/commonwealth:2z10wv39z.json
33 200 GET Middlesex Fells Reservation https://www.digitalcommonwealth.org/search/commonwealth:8336h2980.json
34 200 GET American Woolen Company and Textile Realty Company and the P https://www.digitalcommonwealth.org/search/commonwealth:ww72bz09p.json
35 200 GET Distribution Department, Low Service Pipe Line and Connectio https://www.digitalcommonwealth.org/search/commonwealth:ht24x628h.json
36 200 GET Distribution Department, Low Service Pipe Lines and Connecti https://www.digitalcommonwealth.org/search/commonwealth:ht24x6145.json
37 200 GET Foot Bridge over Mystic River and Armory, Medford, Mass. https://www.digitalcommonwealth.org/search/commonwealth:g158bk550.json
38 200 GET City hall, Medford, Mass. https://www.digitalcommonwealth.org/search/commonwealth:g158bk49v.json
39 200 GET Isaac Hall House at 23 High Street and Bradlee Road, Medford https://www.digitalcommonwealth.org/search/commonwealth:fj237004g.json
40 200 GET Old Garrison House at Bradlee Road and Brooks Lane, Medford  https://www.digitalcommonwealth.org/search/commonwealth:fj237000c.json
41 200 GET The Craddock House, 350 Riverside Avenue, Medford https://www.digitalcommonwealth.org/search/commonwealth:fj236z28p.json
42 200 GET Brooks house, 309 High St., West Medford https://www.digitalcommonwealth.org/search/commonwealth:tq57p131d.json
43 200 GET Bowen Gate, Tufts College https://www.digitalcommonwealth.org/search/commonwealth:2r36xm178.json
44 200 GET Chapel, Tufts College https://www.digitalcommonwealth.org/search/commonwealth:5425p004w.json
45 200 GET Length of Medford Street as seen from Mystic Bridge. Feb. 19 https://www.digitalcommonwealth.org/search/commonwealth:8k71p879k.json
46 200 GET Medford Street bridge from northwest https://www.digitalcommonwealth.org/search/commonwealth:n009w908f.json
47 200 GET West Medford, Auburn St. Bridge https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t2631.json
48 200 GET B+L R.R. Bridge at West Medford https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t2649.json
49 200 GET W. Medford, concrete bridge over Boulevard, east side https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t2674.json
50 200 GET Medford, Wellington Bridge https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t274j.json
51 200 GET High St., Medford https://www.digitalcommonwealth.org/search/commonwealth-oai:h989t275t.json
52 200 GET Building Boulevard near Tuft's College https://www.digitalcommonwealth.org/search/commonwealth-oai:70799z97n.json
53 200 GET Arlington, Mass. Medford and Tufts College in distance https://www.digitalcommonwealth.org/search/commonwealth-oai:t148m858k.json
54 200 GET Medford, Blanchard House, 45 Riverside Ave., old house. https://www.digitalcommonwealth.org/search/commonwealth:tq57p158t.json
55 200 GET The Medford historical register : Medford Historical Society https://archive.org/details/medfordhistorica1218medf
56 200 GET The Medford historical register : Medford Historical Society https://archive.org/details/medfordhistorica1316medf
57 200 GET The Medford historical register (1924: Vol. 27) : Free Downl https://archive.org/details/medfordhistorica01medf
58 200 GET Medford historical register, Volumes 19-22 : Medford Histori https://archive.org/details/medfordhistoric00massgoog
59 200 GET Malden, Medford, Melrose and Everett directory : Free Downlo https://archive.org/details/maldenmedfordmel1872unse
60 200 GET Malden, Medford, Melrose and Everett directory : Free Downlo https://archive.org/details/maldenmedfordmel1880unse
61 200 GET Medford past and present; : Medford Publishing Company : Fre https://archive.org/details/medfordpastprese00medf
62 200 GET Malden, Maplewood, Wakefield, Reading, Stoneham, Medford and https://archive.org/details/maldenmaplewood00mass
63 200 GET text/html; charset=utf-8 https://iiif.lib.harvard.edu/manifests/view/ids:2569375
64 200 GET text/html; charset=utf-8 https://iiif.lib.harvard.edu/manifests/view/ids:2819838
65 200 GET MHS Collections Online: Manuscript map of the Ten Hills (Med https://www.masshist.org/database/viewer.php?ft=Massachusetts%20Maps&from=/online/massmaps
66 200 HEAD application/pdf https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/62500/MA_Boston
67 200 HEAD application/pdf https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/62500/MA_Boston
68 200 HEAD application/pdf https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/24000/MA_Boston
69 200 HEAD application/pdf https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/31680/MA_Boston
70 200 HEAD application/pdf https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/24000/MA_Boston
71 200 HEAD application/pdf https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/24000/MA_Boston
72 200 HEAD application/pdf https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/MA/24000/MA_Lexing
73 200 GET Image | Tufts Boat Club on the Mystic River near Medford Squ https://dl.tufts.edu/concern/images/bk128m52r
74 200 GET Image | Tufts crew on the Mystic River | ID: qj72pg39c | Tuf https://dl.tufts.edu/concern/images/qj72pg39c
75 200 GET Image | View of West Medford | ID: 6w924m17s | Tufts Digital https://dl.tufts.edu/concern/images/6w924m17s
76 200 GET Image | View of West Medford from the Rez | ID: j3860g654 |  https://dl.tufts.edu/concern/images/j3860g654
77 200 GET Image | View of Medford from West Hall | ID: w6634c05p | Tuf https://dl.tufts.edu/concern/images/w6634c05p
78 200 GET Image | Tufts college campus, ca. 1900 | ID: 3b591k28x | Tuf https://dl.tufts.edu/concern/images/3b591k28x
79 200 GET Image | Lefavour Map of Tufts College in Medford and Boston  https://dl.tufts.edu/concern/images/ff365f885
80 200 GET Image | Chase Map of Tufts College in Medford and Boston | I https://dl.tufts.edu/concern/images/j96028985
81 200 GET Medford Historical Maps Online - Medford Historical Society  https://medfordhistorical.org/medford-history/medford-historical-maps-online/
82 200 GET Medford Municipal Records Collection - Medford Historical So https://medfordhistorical.org/collections/medford-municipal-records-collection/
checked 2026-12-27T04:47:10Z rows 82 ok 82 not ok 0
```
