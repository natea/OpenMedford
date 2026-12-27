"""Build a town from MassGIS statewide layers: Level 3 parcels and Building Structures.

Shared by every city whose profile has a town section (see cities/README.md). The layer names,
URLs, digests and counts live in the profile. Field names in these modules are those of the
MassGIS Level 3 parcel standard and the MassGIS Building Structures layer, which are the same
in every town.

    python3 -m massgis.parcels --city medford
    python3 -m massgis.structures --city medford
    python3 -m massgis.overlaps --city medford
    python3 -m massgis.atlas --city medford
    python3 -m massgis.build --city medford      # all of the above, in order

Each command checks --city before it imports numpy, pyshp, Shapely or pyproj. The helpers that
need them are in massgis/common.py.
"""
