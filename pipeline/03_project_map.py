"""Step 3 of 3. Map layer: one dot per flood-control contract, FY2021-25, with valid coordinates.
Usage: python 03_project_map.py <ICARE data repo> <public/data dir> <app_data dir>
Reads:  data/BetterGov/DPWH_Projects/dpwh_contracts_2016_2026.parquet (official ICARE dataset; the registry's own coordinates are unusable).
Writes: public/data/projects.json (columnar: year, lat, lon, value, status, province, work type, place) and app_data/province_geo.json
        (province centroids). Contractor names, flags and payment data are never written; free-text titles are reduced to work type + place."""
import sys, re, json, pandas as pd, numpy as np
root, out, out_geo = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/'), sys.argv[3].rstrip('/')
XW = {'COMPOSTELA VALLEY':'DAVAO DE ORO','NORTH COTABATO':'COTABATO','WESTERN SAMAR':'SAMAR','OCCIDENTAL MINDORO':'MINDORO OCCIDENTAL','ORIENTAL MINDORO':'MINDORO ORIENTAL','LOWER KALINGA':'KALINGA','UPPER KALINGA':'KALINGA'}
def prov(s):
    s = str(s).upper().strip(); s = re.sub(r'\s+(\d+(ST|ND|RD|TH))$','',s); s = re.sub(r'\s*\(.*\)','',s); return XW.get(s, s)
dc = pd.read_parquet(f'{root}/data/BetterGov/DPWH_Projects/dpwh_contracts_2016_2026.parquet')
f = dc[(dc.infra_sector=='Flood Control & Drainage') & dc.fiscal_year.between(2021,2025) & dc.status.isin(['Completed','On-Going','Terminated'])].copy()
f = f[(f.has_valid_coords==1) & f.latitude.between(4,22) & f.longitude.between(116,128)]
f['p'] = f.province_norm.map(prov)
# Describe each work by TYPE and PLACE only. Free-text titles are not copied (some name roads after officials).
TYPES = [('PUMPING','Pumping station'),('SEAWALL','Seawall'),('BREAKWATER','Seawall'),('SLOPE PROTECTION','Slope protection'),('REVETMENT','Revetment'),('RIVER WALL','River wall'),('RIVERWALL','River wall'),('DIKE','Dike'),('CULVERT','Culvert'),('DRAINAGE','Drainage'),('CANAL','Canal'),('FLOOD','Flood-control works'),('WATERWAY','Waterway'),('SPILLWAY','Spillway'),('DREDG','Dredging')]
def wtype(d):
    d = str(d).upper()
    for k,v in TYPES:
        if k in d: return v
    return 'Flood-control works'
TITLES = re.compile(r'\b(MAYOR|GOV|HON|SEN|CONG|REP|MR|MRS|ENGR|DR|PRES)\b')
def place(d):
    if TITLES.search(str(d).upper()): d = re.sub(r'\([^)]*\)','',str(d)); return ', '.join([x.strip() for x in d.split(',') if x.strip()][-2:])[:70] if not TITLES.search(', '.join(str(d).split(',')[-2:]).upper()) else ''
    d = re.sub(r'\([^)]*\)','',str(d)); parts = [x.strip() for x in d.split(',') if x.strip()]
    return ', '.join(parts[-3:])[:70] if len(parts)>1 else ''
names = sorted(f.p.unique()); idx = {n:i for i,n in enumerate(names)}
st = {'Completed':0,'On-Going':1,'Terminated':2}
f = f.sort_values(['p','fiscal_year'])
P = {'fy': f.fiscal_year.astype(int).tolist(), 'lat': f.latitude.round(4).tolist(), 'lon': f.longitude.round(4).tolist(),
     'v': (f.budget_php.astype(float)/1000).round().astype(int).tolist(), 'st': f.status.map(st).tolist(),
     'p': f.p.map(idx).tolist(), 't': f.description.map(wtype).tolist(), 'd': f.description.map(place).tolist()}
json.dump({'provinces': names, **P}, open(f'{out}/projects.json','w'), separators=(',',':'))
g = f.groupby('p').agg(lat=('latitude','median'), lon=('longitude','median'), n=('contract_id','size')).round(4)
json.dump({k:{'lat':float(r.lat),'lon':float(r.lon),'n':int(r.n)} for k,r in g.iterrows()}, open(f'{out_geo}/province_geo.json','w'), separators=(',',':'))
print(len(f), 'projects', len(names), 'provinces')
