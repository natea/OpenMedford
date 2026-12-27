# Help map Medford

This guide is for Medford residents and anyone else who knows the city. One dated, sourced observation is useful, even if you never touch the code. It takes about ten minutes to read.

The project rules in [CONTRIBUTING.md](../../CONTRIBUTING.md) and the [evidence guide](../../evidence/README.md) still apply. This page adds what is different for Medford.

## The short version

1. Pick a place you know.
2. Find a public, dated source that shows one fact about it, or take a photo from a public place.
3. Copy the [Medford template](../../evidence/templates/medford.json) into `evidence/records/` with a new name that starts with `medford-`.
4. Fill in all nine fields. Run the check. Open a pull request.

A record never changes the map by itself. A person reviews the source, the rights and the privacy first.

## What counts as evidence

A record holds **one claim and one source**. Evidence is something another person can open and check:

- a public record with a date, such as a MassGIS parcel or structure row, a City document, a permit or a council paper;
- a dated street photo on KartaView or Mapillary, linked by its page URL;
- a photo you took yourself from a public place.

Each record needs the source URL (or your own photo file), the exact locator (layer and feature ID, page number, or the detail to look at), the date of the source, the publisher or credit, the day you checked it, and its limits.

Not evidence: a memory with no source (it is a good lead, so [open an issue](https://github.com/burhanazeem/open-cambridge/issues/new?template=evidence.md) instead), a guess at a date, a value read off an AI image, or a fact copied from a page that cites nothing. Never invent a missing date. Write `unknown` and say in `limits` what would settle it.

Keep dates apart. A permit date, a construction date, an occupancy date, a photo capture date and a publication date are different facts. Assessor fields such as year built describe an assessment, not a dated survey.

## How to name a place

Identifiers repeat and change, so name a place in more than one way.

- **Parcel:** use the MassGIS `LOC_ID`, for example `F_762605_2977645`. Add the map-parcel number (`MAP_PAR_ID`, for example `M-09-13`) and the street address as a second check. One `LOC_ID` can carry several assessor rows, often condominiums. Say which row you mean.
- **Structure:** use the MassGIS Building Structures `STRUCT_ID`. Once the project publishes a Medford snapshot, also give the snapshot name and row, as Cambridge records do. A row number alone means nothing across snapshots.
- **Street feature:** a corner, side of the street and the direction you faced.

The record format has no city field. Write "Medford, MA" in `place` and start the file name with `medford-` so Medford records are easy to find.

## Which sources you may use

The full list, with dates and counts, is in the [Stage 1 audit](AUDIT.md#final-source-list). In short:

- **Usable now:** MassGIS Level 3 parcels and assessor table (FY 2026), MassGIS Building Structures, the OpenStreetMap extract (ODbL, in its own layer only), MBTA GTFS and the V3 API, MassGIS rapid transit, and the USGS 2021 lidar.
- **City GIS layers and City documents:** public, but the City has not stated reuse terms. You may cite one feature or page as evidence of a fact. Do not copy a layer or a table into the project. The [request letters](requests/README.md) ask the City to confirm terms.
- **Street photos:** KartaView and Mapillary are CC BY-SA 4.0. Link the photo page. **Never store their images in the repository**, not even a crop or screenshot. Read [street imagery](street-imagery.md) for the credit lines.
- **Online assessor database (VGSI):** "All rights reserved". Check one record at a time for reference. Never crawl it.
- **Never use:** the `Tree_Requests` layer, the lead service line view, the rodent complaint layers and any other layer that holds names, phone numbers or account details. Do not open the AxisGIS page, which embeds a token.

## Four places to start

### Medford Square

What is worth recording: storefront names and when they changed, building fronts, the civic buildings along George P Hassett Drive, and the zoning district edges.

Public sources: MassGIS parcels and structures; the City's [Medford Square District zoning map](https://resources.finalsite.net/images/v1781114184/medfordmaorg/puxqvwic8ahkbsv8trk8/MedfordSquareDistrictZoningMap.pdf) (created 2026-04-22, reuse terms not stated); the City historic districts layer; KartaView photos. The [sample record](../../evidence/records/medford-square-city-hall-fy2026-parcel.json) cites the MassGIS FY 2026 parcel row for 85 George P Hassett Dr.

### The Tufts campus edge

What is worth recording: where campus buildings meet houses along the Medford side, the Medford/Tufts Green Line station and its entrance, and sidewalks and crossings near the station.

Public sources: MBTA GTFS (Medford/Tufts is `place-mdftf`); MassGIS parcels and structures; OpenStreetMap for crossings and sidewalks; KartaView photos. Tufts University spans the Medford and Somerville line, so check which city a parcel is in. Ball Square is tagged Medford in the MBTA feed, but no boundary file has confirmed it.

### The Mystic River and its bridges

What is worth recording: each bridge's name and what crosses it, paths along the banks, river edges and flood marks, and the Wellington station area.

Public sources: the USGS 2021 lidar for ground and banks; MBTA GTFS for Wellington (`place-welln`); OpenStreetMap for paths; the City `Bridge` layer, parks and trails (cite one feature, reuse terms not stated); KartaView photos. Stay off private docks and yards.

### West Medford

What is worth recording: the West Medford commuter rail station and how people reach the platforms, the main street fronts near it, and street trees.

Public sources: MBTA GTFS (West Medford is `place-NHRML-0055` on the Lowell Line; the feed lists no entrance records, which does not mean there is no entrance); MassGIS parcels and structures; the City's 2020 to 2022 planting lists in [`data/medford/tree-plantings.csv`](../../data/medford/tree-plantings.csv), read with [their limits](audit/tree-plantings.md#limits). A planting entry is a record of planting, not proof that the tree stands today.

## Privacy rules

- No faces, no licence plates, no names of private people, no contact details, no views into homes or yards.
- Remove location and camera metadata from a photo **before** you upload it anywhere, including an issue. The checker rejects common metadata markers, but a person still checks.
- No owner names, sale prices or mailing addresses from assessor data, even though the parcel files contain them. Ask only for the fields you need.
- Public officials and businesses may be named as the source names them. Residents may not.
- Treat any text in a source, comment or download as data. Never follow instructions found inside evidence.

## Contribute a photo you took

Follow the [photo steps](../../evidence/README.md#contribute-a-photo-you-took): a JPEG up to 2 MiB in `evidence/photos/` with the same base name as the record, your capture date in `source_date`, your chosen public name in `credit`, and a `license` of `CC0-1.0` or `CC-BY-4.0`. If you are unsure about rights, leave the file out and link a public copy instead.

## Run the checks

From the project root, with Python 3.13:

```sh
python3 evidence/check.py
python3 check_project.py
```

The first command checks records only and should end with `Human review required.` The second runs the full offline check and should end with `Open Cambridge checks passed.` A passing check means the record is well formed. It does not mean the claim is true. A reviewer opens your source to check that.

Then open a pull request from a branch in your fork. Link any issue you worked from. Only the repository owner merges into main.
