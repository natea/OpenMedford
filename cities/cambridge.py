"""Cambridge, Massachusetts. Values for the 2026-12-23 snapshot built from City of Cambridge GIS.

Every value here was moved unchanged from the build scripts. Do not edit one without
rebuilding and reviewing the outputs that depend on it.
"""
from cities import Addresses, Grid, Layer, Parcels, Profile, Publisher, Register, RegisterEntry, Terrain, Transit, Boundary, Meshes

GIS = "https://www.cambridgema.gov/gis/gisdatadictionary/"
DOWNLOAD = "https://gis.cambridgema.gov/download/shp/"


def city_layer(name, sha256, metadata=None, **kw):
    """A City GIS shapefile download. metadata defaults to the dictionary page named after the layer."""
    page = metadata or name.split("_")[0].lower() + "/" + name.lower()
    return Layer(name=name, sha256=sha256, metadata=GIS + page, download=DOWNLOAD + name + ".shp.zip", **kw)

ARCGIS = "https://gisserver.cambridgema.gov/arcgis/rest/services/Images/"
IMAGERY = {1916: "Bromley_1916", 2023: "Bluesky_2023"}


def imagery(year):
    ident = IMAGERY.get(year, "Cambridge_" + str(year))
    return RegisterEntry(ident, str(year), "atlas publication" if year == 1916 else "city service year label",
                         ARCGIS + ident + "/MapServer", "city, live request")


PROFILE = Profile(
    name="cambridge",
    title="Cambridge",
    grid=Grid(crs="EPSG:2249", unit="US survey foot", origin=(761000, 2963000)),
    parcels=Parcels(
        publisher="City of Cambridge, Massachusetts GIS",
        retrieved="2026-12-23",
        license="https://opendatacommons.org/licenses/pddl/1.0/",
        layers={
            "parcels": city_layer("ASSESSING_ParcelsFY2027", "2d3d76a4f2427822d7eec21e41af977de5c1698a3611d9dff10c567721b02f51",
                                  "assessing/fy2027/assessing_parcelsfy2027", date="2026-09-29", rows=12920,
                                  title="Assessing parcels FY2027"),
            "land_use": city_layer("CDD_LandUseFY2027", "eb701071df6e22658c58038aff40927f329e0cb57af2c1767b9668e88101dcb3",
                                   "cdd/cdd_landusefy2027", date="2026-07-28", rows=12806, title="CDD land use FY2027"),
            "zoning": city_layer("CDD_ZoningDistricts", "78a12ad7335177b2586b5692715f44b8d2318ba99e933a821745aaf1a8788879",
                                 date="2026-10-05", rows=260, title="Base zoning districts"),
            "overlays": city_layer("CDD_ZoningOverlayDistricts", "6a246ecd59ca55991e60ed046cc607c867f76af9497a3cdeea000d2d2949a1b2",
                                   date="2026-03-02", rows=53, title="Zoning overlay districts"),
        },
        table="cambridge-parcels-fy2027.csv",
        intersections="parcel-district-intersections.csv",
    ),
    footprints=city_layer("BASEMAP_Buildings", "eda4cc484d1bf1695363c5d62d50713c3adcac7eac0a06eebfe199ce532db07a",
                          date="2026-10-28"),
    streets={
        "water": city_layer("HYDRO_WaterBodies", "6589a8b6773d6326e86f7b229098e5ab7157c402fb28e57776e41910d0510249",
                            date="2021-07-27", rows=74),
        "centerlines": city_layer("TRANS_Centerlines", "0ad6890f293ee5199a4387030626ff25160cd280d4343df510b0d37824c3dd71",
                                  date="2026-10-29", rows=2644),
        "roads": city_layer("BASEMAP_Roads", "b26f8776c914a45cc89aaea5bc5a99e73bc6c336b7c605e6e0385c8c17c8c5cf",
                            date="2025-11-04", rows=205,
                            slim_sha256="f17c1d5a4fdf40072f6d9de4f2b7f3a76dfb127a3d4d01594d4ef7c757a6f8a3"),
        "sidewalks": city_layer("BASEMAP_Sidewalks", "d1b933dbd5999d465c83a31aef7c9603e14e031cc8aaba55186cb5b1471acaf6",
                                date="2026-02-13", rows=17085,
                                slim_sha256="94232f72e107cbe29e4427cdad5c0260574428def8e26a9def0ae3b88d77eeed"),
        "parking": city_layer("BASEMAP_ParkingLots", "92ce0566505d9289ef31c0bd5636991969c09eacedd80e00c2fdbddd56ecbae8",
                              date="2025-07-07", rows=1533,
                              slim_sha256="c8a51ed669c19ec1587a5f4745a266a56fd029427f227632a0287cb77eaa770b"),
        "driveways": city_layer("BASEMAP_Driveways", "7a9d957610234075332d09c952c0ef3f83ee69ad96e6422588c075a61b09210e",
                                date="2026-02-13", rows=8381,
                                slim_sha256="1777cd79ac1b26cd6324bb55cab68b16655ed5bc0306ae92145013d61110a922"),
        "footpaths": city_layer("BASEMAP_PublicFootpaths", "f712846add33ca9bbd73f5fa254146245a18bbe2df6ba4cfe4f773e53b68cfc0",
                                date="2025-08-05", rows=471,
                                slim_sha256="71d3b9eeec3773ab6e56c723931fab089baba97602f6f484f67b11122352a75d"),
        "curbs": city_layer("BASEMAP_Curbs", "8b0e78602b86f731f3db30e7fbebb8d4bab9f7f2dc37163474a61957fe8c0f87",
                            date="2025-08-05", rows=9681,
                            slim_sha256="8fd09599ce7b18633c217abe6ba7ac12d8ed38a9f22a580288e21176974d46ed"),
        "trees": city_layer("ENVIRONMENTAL_StreetTrees", "201ee1bdfb322d93fdcf255e3f9e79c3b32addb92a31ded9408bf4b226630f26",
                            date="2026-11-30", rows=43527,
                            slim_sha256="573d899c5f8075585bb433d9f5660d5059297bc4f019cc8fa2b289e15aab4c62"),
        "lights": city_layer("INFRA_StreetLights", "5ddff5db17e6765a6c478408653da9b89659640dc3dda7f1cbfcc94767ffd899",
                             date="2025-10-06", rows=6157,
                             slim_sha256="90b71789120dba497018ad75cf0e8395cd1c761213734f54b8e9aea5de14f590"),
        "markings": city_layer("TRAFFIC_PavementMarkings", "8dd15f28b55355ad81f5f4b91d1e4c5982e6db241a90ceff2874ce215f73fc98",
                               date="2025-08-25", rows=95791,
                               slim_sha256="627807fa50286c3b33a87d20b9f063fc399605a48f8cc94969ae7b8cab37a9cb"),
    },
    # The street manifest has always written the license URL with a hyphen. Kept as published.
    street_publisher=Publisher(name="City of Cambridge, Massachusetts GIS", retrieved="2026-12-23",
                               license="https://opendatacommons.org/licenses/pddl/1-0/"),
    atlas="Cambridge.html",
    addresses=Addresses(
        url="https://data.cambridgema.gov/resource/vup6-kpwv.csv",
        fields=("address_id", "full_addr", "maplot", "building_id", "type", "latitude", "longitude"),
        min_rows=20000,
        table="addresses.csv",
    ),
    register=Register(
        edition="2026-12-23",
        snapshot="cambridge-2026-12-23",
        inspect_url="https://burhanazeem.github.io/open-cambridge/baseline.html#",
        entries=(
            RegisterEntry("Municipal 3D models", "2010-2023", "per-model source dates in walk/tiles/models.csv",
                          "https://www.cambridgema.gov/gis/3d/3ddata"),
            RegisterEntry("Property records", "FY2027", "fiscal year",
                          "https://data.cambridgema.gov/Assessing/Cambridge-Property-Database-FY2016-FY2027/eey2-rv59"),
            *(imagery(year) for year in (1916, 1947, 1978, 2010, 2018, 2023, 2026)),
        ),
        furniture_coverage="Hampshire corridor",
        corridor_coverage="Central Square corridor",
        buildings=18234,
        models=13567,
    ),
    scene_lot="F_766939_2960510",  # 112 Berkshire St
    scene_copyright="Source geometry: City of Cambridge, Massachusetts. See index.json.",
    terrain=Terrain(
        project="MA_CentralEastern_2021_B21",
        acquired=("2021-03-20", "2021-04-24"),
        # The raster: pixel centres every 10 ft, local east and north feet, first row in the north.
        raster={"west": -13800, "north": 10200, "step": 10, "cols": 2731, "rows": 2041},
        # The grid: every street in the walk plus the ground seen past the last one.
        grid={"west": -13500, "north": 9750, "step": 125, "cols": 207, "rows": 157},
        pit_ft=-0.5,  # land below this is under the level of the Charles River
    ),
    transit=Transit(
        municipality="Cambridge",
        rail_routes=("Red", "Green-D", "Green-E", "CR-Fitchburg", "CR-Lowell"),
        boundary=Boundary(
            url=("https://raw.githubusercontent.com/cambridgegis/cambridgegis_data/main/"
                 "Boundary/City_Boundary/BOUNDARY_CityBoundary.geojson"),
            # The repository gives no survey date for the boundary itself.
            commit="9a0a1c731dccf2e916142cac045397c12e2c3d77", commit_date="2020-06-15",
            publisher="City of Cambridge GIS", license="PDDL 1.0",
        ),
    ),
    meshes=Meshes(
        template="https://cambmagisdata.blob.core.windows.net/camb3d/Camb3D_{}_2023_Bulding_Models_OBJ.zip",
        obj_origin=(731100, 2902900),
        tiles=tuple(sorted("C-1 C-2 C-3 D-1 D-2 D-3 E-1 E-2 E-3 E-4 F-2 F-3 F-4 G-3 G-4 H-3".split())),
    ),
    # The two Carleton studies drawn at the Kendall station.
    walk_studies=(18211, 18213),
    traffic_pages=("streets.html", "central-traffic.html"),
)
