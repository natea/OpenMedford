"""Create dated source and building crosswalks from the pinned local release."""
import argparse
import csv
from datetime import date
import gzip
import json
from pathlib import Path
import sys

import cities
from layers.observations import exteriors

ROOT = Path(__file__).resolve().parent
CHECK = '--check' in sys.argv
WALK = ROOT / 'walk'
DATA = ROOT / 'data'


def use(city):
    """Point the module at one city's register values."""
    global CITY, REGISTER, EDITION, ONLINE
    if city.register is None:
        raise SystemExit(f"No source register values in the {city.name} profile.")
    CITY, REGISTER = city, city.register
    EDITION, ONLINE = REGISTER.edition, REGISTER.inspect_url


use(cities.load())


def output(file, rows):
    import io
    stream = io.StringIO()
    writer = csv.DictWriter(stream, fieldnames=list(rows[0]), lineterminator='\n')
    writer.writeheader()
    writer.writerows(rows)
    data = stream.getvalue().encode('utf-8')
    if CHECK:
        if data != (DATA / file).read_bytes():
            raise ValueError('Out of date: ' + file)
    else:
        (DATA / file).write_bytes(data)
    print(file, len(rows))


def sources():
    table = []
    def add(name, when, meaning, url, scope='city', digest='', checked=EDITION):
        table.append(dict(layer=name, date=when, date_type=meaning, coverage=scope,
                          checked=checked, source=url, selected_members_sha256=digest))
    for layer in CITY.parcels.layers.values():
        add(layer.title, layer.date, 'layer revision', layer.metadata)
    for group, key in [('street','layers'),('porch','sources'),('furniture','layers')]:
        for item in json.loads((WALK / (group+'-sources.json')).read_text())[key]:
            stamp = item.get('last_modified') or item['city_last_modified']
            date.fromisoformat(stamp)
            add(item['layer'], stamp, 'layer revision', item['metadata'],
                REGISTER.furniture_coverage if group=='furniture' else 'city',
                item['sha256_selected_members'])
    for entry in REGISTER.entries:
        add(entry.layer, entry.date, entry.date_type, entry.source, entry.coverage)
    # The citywide street export above already records the street centerline layer.
    # The corridor snapshot keeps hashes of full responses, not selected ZIP members.
    corridor = json.loads((DATA / 'central-transit.json').read_text(encoding='utf-8'))
    for key in ('Intersections', 'Subway_Headhouses', 'Bus_Shelters', 'rail_context'):
        source = corridor['sources'][key]
        if 'aerial_capture' in source:
            stamp = ' and '.join(source['aerial_capture'])
            kind = 'basemap flights'
        elif 'edition' in source:
            stamp, kind = source['edition'], 'layer edition'
        else:
            stamp, kind = source['dictionary_modified'], 'layer revision'
        add(source['layer'], stamp, kind, source['dictionary'],
            REGISTER.corridor_coverage, checked=corridor['checked'])
    output('source-dates.csv',table)


def building_dates():
    data = json.loads(gzip.decompress((WALK / 'sites.dat').read_bytes()))
    identities = {b[4]: (b[0], data['P'][b[5][0][0]][2] if b[5] else '')
                  for b in data['B'] if b[2] == 'BLDG'}
    observed = exteriors(DATA / 'exterior-observations.json', REGISTER.snapshot, identities)
    models = {int(r['row']):r for r in csv.DictReader((WALK/'tiles'/'models.csv').open())}
    assert (len(data['P']), len(data['B']), len(models)) == (
        CITY.parcels.layers['parcels'].rows, REGISTER.buildings, REGISTER.models)
    rows=[]
    for bid, peak, kind, _, key, lots, mesh, assessment, _, _ in data['B']:
        p = data['P'][lots[0][0]] if lots else None
        model = models.get(key,{})
        built = (assessment or [None]*4)[3] or ''
        site = observed.get(key, {})
        completed = site.get('completed','')
        when = model.get('date','')
        assert bool(when) == bool(mesh)
        flags = []
        if when:
            assert when == mesh[0] and model['building_id']==bid
            y = date.fromisoformat(when).year
            if built and int(built)>y:
                flags.append('later_assessor_year')
            if completed and int(completed)>y:
                flags.append('later_project_completion')
            if peak and abs(peak-mesh[4]) >= 5:
                flags.append('peak_gap_5ft')
        else:
            flags.append('no_model')
        if not lots:
            flags.append('no_parcel')
        elif lots[0][1]<85:
            flags.append('partial_match')
        if len(lots)>1:
            flags.append('multiple_parcels')
        link = ONLINE+'lot='+p[2]+'&row='+str(key)+'&dates=1' if p else ''
        rows.append(dict(building_row=key,building_id=bid,kind=kind,
                         primary_loc_id=p[2] if p else '',map_lot=p[1] if p else '',
                         parcel_share_pct=lots[0][1] if lots else '',
                         footprint_layer_revision=CITY.footprints.date,model_id=model.get('model_id',''),
                         model_source_date=when,model_source=model.get('source',''),
                         assessed_year_built=built,project_completed=completed,
                         review_flags='|'.join(flags),source_checked=site.get('reviewed',''),
                         independent_source=site.get('source',''),inspect=link))
    assert len(set(r['building_row'] for r in rows))==len(rows)
    assert sum(bool(r['independent_source']) for r in rows)==len(observed)
    rows.sort(key=lambda r:r['building_row'])
    output('building-dates.csv',rows)
    conflicts=[r for r in rows if 'later_' in r['review_flags']]
    output('date-review.csv',conflicts)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Compare the tables with data/. Write nothing')
    cities.add_argument(parser)
    use(cities.load(parser.parse_args().city))
    sources()
    building_dates()
