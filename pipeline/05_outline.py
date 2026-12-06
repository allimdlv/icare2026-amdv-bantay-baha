"""Step 5 (optional). Land outline for the map background.
Usage: python 05_outline.py <ne_10m_admin_1_states_provinces.geojson> <app_data dir>
Reads:  Natural Earth 1:10m Admin 1 states/provinces GeoJSON (public domain), https://www.naturalearthdata.com
        (raw file: github.com/nvkelso/natural-earth-vector, geojson/ne_10m_admin_1_states_provinces.geojson). Needs: pip install shapely
Writes: ph_outline.json, the dissolved and simplified Philippine land outline (no internal province borders, so the map makes no claim about
        province boundaries). It is only drawn as a background; no analysis uses it."""
import sys, json
from shapely.geometry import shape
from shapely.ops import unary_union
src, out = sys.argv[1], sys.argv[2].rstrip('/')
d = json.load(open(src))
ph = [shape(f['geometry']) for f in d['features'] if f['properties'].get('iso_a2') == 'PH']
s = unary_union([g.buffer(0.0005) for g in ph]).simplify(0.008, preserve_topology=True)
polys = list(s.geoms) if s.geom_type == 'MultiPolygon' else [s]
rings = [[[round(x, 3), round(y, 3)] for x, y in p.exterior.coords] for p in polys if p.area > 0.0015]
json.dump({'source': 'Natural Earth 1:10m Admin 1 (public domain), dissolved and simplified', 'rings': rings}, open(f'{out}/ph_outline.json', 'w'), separators=(',', ':'))
print(len(rings), 'land rings')
