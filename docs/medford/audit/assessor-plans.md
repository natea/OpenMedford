# Assessor plan sheets (task 1.7)

Checked 2026-12-27 UTC. Anonymous access only. No sign-in, token or API key.

## What the source is

The City of Medford keeps a public Google Drive folder named `Maps`:
<https://drive.google.com/drive/folders/1-KS97rw1gTJhIJ0RPe6-fs_qJQQKgf3C>.

It holds scanned paper sheets titled CITY OF MEDFORD ASSESSORS PLANS, one PDF per grid sheet (for example `M-10.pdf`), plus `_Index.pdf`.

**The sheets are scans. They are not georeferenced.** Each sheet is one 1-bit black and white raster image (CCITT, 400 ppi). No PDF holds a text layer, coordinates or a map projection. A sheet can be read by eye but cannot be placed on a map without new control points. Nothing in this lane places them.

## Deliverables

| Path | What it is |
| --- | --- |
| `data/medford/assessor-plans.csv` | One row per file in the folder: `sheet,file_name,file_url,upload_date,revision_text,size_bytes,sha256` |
| `data/medford/source-dates.d/assessor-plans.csv` | Source register row |
| `sources/medford/assessor-plans/*.pdf` | The 246 downloaded PDFs (kept out of git by `.gitignore` line 17, `/sources/medford/`) |
| `sources/medford/assessor-plans/_scripts/` | The saved listing page (`embed.html`), the parsed listing (`list.tsv`), the download log (`dl.jsonl`) and the scripts used below |

## How the listing was read

The normal folder page loads its file list with JavaScript and its first response held only 50 file IDs. The folder's embedded list view returns the whole list as plain HTML without sign-in:

```sh
curl -sS -A "Mozilla/5.0" "https://drive.google.com/embeddedfolderview?id=1-KS97rw1gTJhIJ0RPe6-fs_qJQQKgf3C" | grep -o 'class="flip-entry" id="entry-' | wc -l
```

Output at 2026-12-27T03:12:08Z and again at 03:46:04Z: `246`. All 246 entries are PDFs. All 50 IDs on the normal folder page also appear in the embedded list. The 246 entries are `_Index.pdf` and 245 grid sheets. An earlier partial listing (noted in the task) saw 223. That was a partial view, not a different folder.

The list view shows a date of `10/25/18` for every file. The view labels that column as the last-modified date, not the upload date. The download responses agree: every file's HTTP `Last-Modified` is Thu, 25 Oct 2018 between 15:12 and 15:13 GMT. The CSV records `2018-10-25` as `upload_date` on that basis. Whether the files were changed after upload on that same day cannot be told from anonymous access.

## Download

Each file was fetched once from `https://drive.google.com/uc?export=download&id=<file id>` with a 2 second pause between files (script `_scripts/dl.py`). All 246 returned HTTP 200 and began with `%PDF-`. No refusal or rate limit was met. Total 65,523,787 bytes, fetched 2026-12-27T03:12:44Z to 03:23:25Z.

## Verification

Row count equals the folder's file count, and every checksum and size matches the file on disk:

```sh
python3.13 -I -c '
import csv,hashlib,os
rows=list(csv.DictReader(open("data/medford/assessor-plans.csv")))
bad=[r["file_name"] for r in rows if hashlib.sha256(open(os.path.join("sources/medford/assessor-plans",r["file_name"]),"rb").read()).hexdigest()!=r["sha256"] or os.path.getsize(os.path.join("sources/medford/assessor-plans",r["file_name"]))!=int(r["size_bytes"])]
print("csv rows",len(rows),"pdfs on disk",len([f for f in os.listdir("sources/medford/assessor-plans") if f.endswith(".pdf")]),"checksum or size mismatches",len(bad))'
```

Output:

```text
csv rows 246 pdfs on disk 246 checksum or size mismatches 0
```

Folder listing count 246, CSV rows 246. No shortfall. All 246 SHA-256 values are distinct, so no sheet is a byte copy of another.

## The files themselves

Read with `pdfinfo`, `pdfimages -list` and `pdftotext` (poppler 25.12.0):

- 245 sheets have 1 page. `_Index.pdf` has 7 pages.
- Every PDF says Creator Adobe Acrobat 8.15, Image Conversion Plug-in. Creation dates are 2013-09-16 (202 files) and 2013-09-17 (44 files), local time EDT. So the scans were made in 2013 and uploaded in 2018.
- Every page is one CCITT 1-bit image at 400 x 400 ppi (252 images in 246 files).
- `pdftotext` returns no text from any file. There is no text layer.
- No file contains a geospatial PDF key (`/LGIDict`, `/GPTS`, `/Measure`, `/GCS`, `/Viewport`) and none uses compressed object streams, so a plain byte search is conclusive: `grep -l -a -E "/LGIDict|/GPTS|/Measure|/GCS|/Viewport" sources/medford/assessor-plans/*.pdf | wc -l` gives `0`, and the same for `/ObjStm` gives `0`.

## Revision text

The sheets carry no text layer, so the title block was read from the image. Method: render page 1 at 200 dpi (`pdftoppm`), find the word REVISED with local Tesseract 5.5.2, crop the title block, and then read every one of the 245 crops by eye in contact sheets (`_scripts/ocr.py`). Tesseract only located the block. Its text was not used, because it misreads the hand lettering (for example `JANI` for `JAN 1`).

The printed line reads REVISED TO JAN 1 (a few sheets say REVISED JAN 1 or REVISED OF JAN 1). **No sheet shows a full year.** The `revision_text` column records what is legible after the words REVISED TO, with square brackets for what I observed rather than read:

| `revision_text` | Sheets | Meaning |
| --- | ---: | --- |
| `JAN 1` | 144 | The year space is empty |
| `JAN 1 [black mark where a year would follow]` | 90 | A solid black bar sits where a year would be written. What is under it cannot be read from the scan |
| `JAN` | 6 | No day either (C-11, H-14, J-4, J-5, J-8, R-14) |
| `JAN 1, 19` | 2 | Only the century is printed (G-14, `G-8 .5`) |
| `JAN [day partly cut off at sheet edge]` | 1 | H-11 |
| `JAN [no day; black mark where a year would follow]` | 1 | K-10 |
| blank | 2 | `_Index.pdf` (no title block) and H-10 (no revision line, only the engineer's name strip) |

Tally command: `python3.13 -I -c 'import csv,collections; print(collections.Counter(r["revision_text"] for r in csv.DictReader(open("data/medford/assessor-plans.csv"))).most_common())'`

So these sheets cannot be dated from their own revision line. No year was guessed. What could date them: the Assessor's own record of when each sheet was last revised, or the paper originals if the year was written there and blacked out only on the copy. The sheets also name the City Engineer of the time (A. J. Pagano, Anthony J. Pagano, Paul O. Hadsel, Paul O. Hadsel Jr., Paul Omer Hadsel). Their terms of office would bracket each sheet, but I did not look those up.

Other things seen in the title blocks: grid sheets read SCALE 1 IN = 80 FT. The Star sheets seen read 1 IN = 200 FT. K-2 is titled CITY OF MEDFORD ENGINEERING DEPT., not ASSESSORS PLANS.

## How sheet names relate to parcel identifiers

### The `_Index` sheet

`_Index.pdf` is titled CITY OF MEDFORD, MA ASSESSOR'S MAPS 2005 - STREET INDEX. It lists streets A to Z and, for each street, the sheets it crosses (for example Adams Street `P-4, P-5, Q-4, Q-5`). An asterisk names a Star sheet: `*5-1` is file `Star 5-1.pdf`, and `*T` is `star-T.pdf`. Half sheets appear as `R-14½` (file `R-14.5.pdf`). The index gives sheets for streets only. It gives no parcel numbers and no coordinates.

### What a sheet shows

Each grid sheet shows lot lines, street names, building outlines, house numbers, circled parcel numbers, lot areas and the neighbouring sheet names in circles at the edges (sheet A-12 shows circles A-13 and B-12). On A-12 the circled parcel numbers run 1 to 9.

### Match with the MassGIS parcel layer

The MassGIS Level 3 tax parcel layer for Medford (CY26_FY26, already downloaded by lane 1.1 to `sources/medford/parcels/`) has a field `MAP_PAR_ID`. Its common shapes are `A-99-99` (10,620 rows), `A-99-9` (1,605), `A-99-999` (874), blank (540), `A-99-9999-9999` (468) and `A-99-99A` (400) (letter for any letter, 9 for any digit). Its `MAP_NO` field holds only a number (for example `11`), not a sheet name. `LOC_ID` is a coordinate key (`F_764244_2985295`) unrelated to the sheets.

So `MAP_PAR_ID` is sheet letter, sheet number, parcel number: `A-12-1` is parcel 1 on sheet A-12. Sheet A-12 has exactly the IDs `A-12-1` to `A-12-9`, which matches the nine circled numbers on the scan. Star sheets use a number for the letter, with zero padding: `3-01-2` is parcel 2 on Star 3-1.

Comparison of the first two parts of `MAP_PAR_ID` (leading zeros removed) with the file names (`_scripts/cmp2.py`):

```sh
python3.13 -I sources/medford/assessor-plans/_scripts/cmp2.py sources/medford/parcels/extract/L3_SHP_M176_Medford/M176TaxPar_CY26_FY26.dbf sources/medford/assessor-plans/_scripts/list.tsv
```

Result:

- 14,823 parcel rows, 540 with blank `MAP_PAR_ID`.
- 234 distinct sheet prefixes. 231 of them match a sheet file.
- 3 prefixes match no file: `T-0` (11 parcels), `18-LS` (2 parcels, a Star-style prefix) and `D13-27A` (1 parcel, a malformed ID). `T-0` may be the sheet in `star-T.pdf`, but that is not established.
- 15 files match no prefix: `_Index`, the half sheets `G-8 .5`, `N-4.5`, `Q-14.5`, `R-14.5`, the Star sheets `Star 3`, `Star 3-3`, `Star 6-1`, `Star 6-2.5`, `Star 6-3`, `Star 6-3.5`, `Star 6-5`, `Star 6-6`, `star-T`, and `T-6`. Their parcels may be numbered on a neighbouring full sheet, or the sheets may be insets. Not established.

There is no field `MAP_NO` in the pattern `00-00-0000` in this layer. The task asked whether that pattern holds. It does not hold for `MAP_NO`. The closest field is `MAP_PAR_ID`, as above.

Caution: the sheets were scanned in 2013 and the parcel layer is 2026. Parcel numbers on a scan may have been split, merged or renumbered since. Match a scan to a parcel by sheet and number only as a lead, then confirm on the map.

## Rights and privacy

The folder shows no license or terms of use. Reuse terms are unconfirmed and belong in the Assessor request (task 1.10). The title blocks show only public officials' names. Sheets show house numbers and lot areas but no owner names were seen in the title blocks read. The full sheet bodies were not reviewed for personal data.

## Not verified

- Whether the folder's 10/25/18 date is the upload date or a later edit on the same day.
- The year hidden under the 91 black marks, and the revision year of every sheet.
- What `T-0`, `18-LS` and `D13-27A` refer to, and where the parcels of the 14 unmatched grid and Star sheets are numbered.
- Engineers' terms of office as a way to bracket sheet dates.
- Whether any sheet body carries owner names or other personal data.
