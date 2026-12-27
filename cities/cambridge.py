"""Cambridge, Massachusetts. Values for the 2026-12-23 snapshot built from City of Cambridge GIS.

Every value here was moved unchanged from the build scripts. Do not edit one without
rebuilding and reviewing the outputs that depend on it.
"""
from cities import Grid, Layer, Parcels, Profile

GIS = "https://www.cambridgema.gov/gis/gisdatadictionary/"
DOWNLOAD = "https://gis.cambridgema.gov/download/shp/"


def city_layer(name, sha256, metadata=None, **kw):
    """A City GIS shapefile download. metadata defaults to the dictionary page named after the layer."""
    page = metadata or name.split("_")[0].lower() + "/" + name.lower()
    return Layer(name=name, sha256=sha256, metadata=GIS + page, download=DOWNLOAD + name + ".shp.zip", **kw)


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
)
