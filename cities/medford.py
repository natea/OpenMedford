"""Medford, Massachusetts. Values for the medford-2026-12-27 snapshot built from MassGIS statewide layers.

Every URL, digest, date and count here was checked at the source on 2026-12-27 UTC. The audit
documents give the commands: docs/medford/audit/parcels.md, docs/medford/audit/buildings.md and
docs/medford/audit/city-snapshot.md. The boundary row is data/medford/source-dates.d/boundary.csv.

Medford has no City-published parcel, footprint or street layer under a stated license, so the
Cambridge sections (parcels, footprints, streets, street_publisher, atlas) are left out. A command
that needs one of them stops and says so. The Medford build reads the town section instead.
"""
from cities import Archive, Boundary, CityStructures, Grid, Layer, Profile, Terrain, Town, Transit

S3 = "https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/shapefiles/"
L3 = S3 + "l3parcels/L3_SHP_M176_MEDFORD.zip"
STRUCTURES = S3 + "structures/structures_poly_176.zip"
TOWNS = S3 + "state/townssurvey_shp.zip"
MASSGIS = "EPSG:26986"

PROFILE = Profile(
    name="medford",
    title="Medford",
    # The centroid of the City Hall parcel (85 George P Hassett Dr, LOC_ID F_762605_2977645) is
    # 762,609 E 2,977,642 N in EPSG 2249 feet. Rounded to 1,000 ft, as design decision 10 asks.
    grid=Grid(crs="EPSG:2249", unit="US survey foot", origin=(763000, 2978000)),
    town=Town(
        town_id=176,
        snapshot="medford-2026-12-27",
        out="data/medford",
        page="medford/atlas.html",
        parcel_archive=Archive(
            url=L3,
            sha256="aef001adfd3e2f4c42a4641bcd09aa51f8b4888d5aca065b80df0ef59024fa6a",
            path="sources/medford/parcels/L3_SHP_M176_MEDFORD.zip",
            retrieved="2026-12-27T03:02:42Z", modified="2026-03-31T15:20:04Z",
            title="MassGIS Level 3 parcels, Medford, CY26_FY26",
        ),
        parcels=Layer(name="L3_SHP_M176_Medford/M176TaxPar_CY26_FY26", crs=MASSGIS, rows=14823,
                      sha256="0c6667575f1bd41362c95ebe44f8b2d28e652deb8711ad7a91e44dd3887e3cf0",
                      date="2026-03-04", download=L3, title="Tax parcels CY26_FY26"),
        assessor=Layer(name="L3_SHP_M176_Medford/M176Assess_CY26_FY26", crs="none", rows=18570,
                       sha256="7b5b084b6bff5e2caa485c85c89fc1b956e19c81263b52f27be2b168974f0699",
                       download=L3, title="Assessor table FY2026"),
        use_codes=Layer(name="L3_SHP_M176_Medford/M176UC_LUT_CY26_FY26", crs="none", rows=667,
                        sha256="c7c51ea9d875035eb92e951ee76fa2df6f18bac4f4cb8aa0f888bccfa929df83",
                        download=L3, title="Use code descriptions"),
        fiscal_year=2026,
        structure_archive=Archive(
            url=STRUCTURES,
            sha256="e40994b7417fa0eb34abb93675e668d44eb95e843d85073fb65d871e2b9be108",
            path="sources/medford/buildings/structures_poly_176.zip",
            retrieved="2026-12-27T03:02:38Z", modified="2026-05-21T03:41:22Z",
            title="MassGIS Building Structures (2-D), Medford extract, last updated 2026-05-20",
        ),
        structures=Layer(name="structures_poly_176", crs=MASSGIS, rows=17972,
                         sha256="745ec6d2e3352905d5ae57de78a2322fa6813284cebcea16af478cd79b6da847",
                         date="2026-05-20", download=STRUCTURES, title="Building Structures (2-D)"),
        town_rows=17942,
        hosted="https://services1.arcgis.com/hGdibHYSPO59RG1h/ArcGIS/rest/services/Building_Structures/FeatureServer/0",
        boundary_archive=Archive(
            url=TOWNS,
            sha256="fa28c827471a88698ec0bfc7ce11b6957cfbf93f4e1e15c980e8d04410a9537d",
            path="sources/medford/boundary/townssurvey_shp.zip",
            retrieved="2026-12-27T04:34:22Z", modified="2024-05-20T19:20:35Z",
            title="MassGIS Massachusetts Municipalities (survey based)",
        ),
        boundary=Layer(name="TOWNSSURVEY_POLYM", crs=MASSGIS, rows=351,
                       sha256="2277c95307fd418cc4cd2bcf6030132b4ec44b635ab0dff9b89f9152188d6d8f",
                       date="2024-04-15", download=TOWNS, title="Municipalities (multi-part polygons)"),
        parcel_credit="MassGIS Level 3 parcels with the City of Medford Assessing Department. "
                      "Parcel mapping data maintained by CAI Technologies.",
        structure_credit="MassGIS Building Structures (2-D). Credit: Rolta, MassGIS, City of Boston.",
        boundary_credit="MassGIS Massachusetts Municipalities.",
        city_structures=CityStructures(
            path="sources/medford/city-gis/data/structures.geojson",
            sha256="78fe2201f7a9587c16a64d15fc3a11664bb9982e1068e5fabbf9c59dc8df4090",
            rows=44812,
            url="https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/AxisGISDataSync/FeatureServer/5",
            retrieved="2026-12-27T04:21:34Z",
            crs="EPSG:4326",
            id_field="FID", type_field="TYPE", building_type="BUILDING", height_field="HEIGHT",
            fields=("FID", "LAYER", "TYPE", "ELEV", "HEIGHT", "Building_N"),
            basis="City of Medford GIS HEIGHT field; method and date not stated; reuse terms unconfirmed",
            credit="City of Medford GIS (AxisGIS, CAI Technologies)",
            terms="No license stated. Reuse terms unconfirmed. Owner decision 2026-12-27 to use it as a separate layer set.",
            out="data/medford/city",
            min_share=0.5,
        ),
    ),
    # Terrain (task 4.4). Read by layers/terrain.py. The same USGS 3DEP lidar project as Cambridge
    # (docs/medford/audit/transit-terrain.md). The town polygon spans local east -12,321 to 8,947 ft and
    # north -8,333 to 12,496 ft. The grid adds about 900 ft of ground on each side; the raster adds 300 ft
    # more so the 90 ft average reaches every grid point.
    terrain=Terrain(
        project="MA_CentralEastern_2021_B21",
        acquired=("2021-03-20", "2021-04-24"),
        raster={"west": -13550, "north": 13800, "step": 10, "cols": 2374, "rows": 2336},
        grid={"west": -13250, "north": 13500, "step": 125, "cols": 186, "rows": 183},
        # Cambridge fills open pits below the river level. In Medford the hydro-flattened water itself lies
        # below that: about -2 ft on the dammed Mystic and -5.3 ft on the tidal river south of the town.
        # No open excavation is known, so the threshold sits under all of it and nothing is filled.
        pit_ft=-6.0,
    ),
    # Transit (task 4.3). Read by layers/shapes.py, bus.py, mbta.py, underground.py and boundary.py.
    # Values checked against the pinned MBTA feed (Winter 2027 version D) in docs/medford/audit/transit-terrain.md.
    # Green Line B and C reach Medford/Tufts only on atypical early morning patterns, so they are left out.
    # The boundary has no git commit: layers/boundary.py cuts it from the town boundary archive above.
    transit=Transit(
        municipality="Medford",
        rail_routes=("Green-E", "Orange", "CR-Lowell"),
        boundary=Boundary(
            url=TOWNS, commit="", commit_date="",
            publisher="MassGIS (Bureau of Geographic Information)",
            license="Not stated in the package. Metadata use limit: a cartographic product, not a legal boundary",
        ),
    ),
)
