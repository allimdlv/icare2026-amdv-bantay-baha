"""Step 6 (used by the review case file). Completed FY2022-24 DPWH flood-control contracts that do not appear in the public flood-control registry,
listed per province for the provinces that carry the registry-gap flag. Same population and province rules as 02_flood_board.py.
Usage: python 06_registry_missing.py <ICARE data repo> <app_data dir>
Writes registry_missing.json: {province: {completed_n, missing_n, missing_value_php, rows: [[contract_id, work type, fiscal year, contract value PHP]]}}
Columns are contract ID, work type, fiscal year and contract value only. No contractor, official, payment status or free-text title is written
(work type is derived from the title, the title itself is not kept)."""
import sys, re, json, pandas as pd
root, out = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')
XW = {'COMPOSTELA VALLEY':'DAVAO DE ORO','NORTH COTABATO':'COTABATO','WESTERN SAMAR':'SAMAR','OCCIDENTAL MINDORO':'MINDORO OCCIDENTAL','ORIENTAL MINDORO':'MINDORO ORIENTAL','LOWER KALINGA':'KALINGA','UPPER KALINGA':'KALINGA'}
def prov(s):
    s = str(s).upper().strip(); s = re.sub(r'\s+(\d+(ST|ND|RD|TH))$','',s); s = re.sub(r'\s*\(.*\)','',s); return XW.get(s, s)
TYPES = [('PUMPING','Pumping station'),('SEAWALL','Seawall'),('BREAKWATER','Seawall'),('SLOPE PROTECTION','Slope protection'),('REVETMENT','Revetment'),('RIVER WALL','River wall'),('RIVERWALL','River wall'),('DIKE','Dike'),('CULVERT','Culvert'),('DRAINAGE','Drainage'),('CANAL','Canal'),('FLOOD','Flood-control works'),('WATERWAY','Waterway'),('SPILLWAY','Spillway'),('DREDG','Dredging')]
def wtype(d):
    d = str(d).upper()
    for k, v in TYPES:
        if k in d: return v
    return 'Flood-control works'
dc = pd.read_parquet(f'{root}/data/BetterGov/DPWH_Projects/dpwh_contracts_2016_2026.parquet')
fc = pd.read_parquet(f'{root}/data/BetterGov/Flood_Control/bettergov_flood_control_projects.parquet')
board = {p['province']: p for p in json.load(open(f'{out}/province_board.json'))}
thr = json.load(open(f'{out}/methodology.json'))['rules']['flag_A_registry']['threshold']
flagged = {k for k, p in board.items() if round(p['registry_gap'], 4) >= round(thr, 4)}
f = dc[(dc.infra_sector=='Flood Control & Drainage') & dc.fiscal_year.between(2022,2024) & dc.contractor_name.notna() & (dc.status=='Completed')].copy()
f['b'] = f.budget_php.astype(float); f = f[f.b > 0]
f['p'] = f.province_norm.map(prov)
f = f[f.p.isin(flagged)]
f['in_reg'] = f.contract_id.isin(fc.contract_id)
res = {}
for p, d in f.groupby('p'):
    m = d[~d.in_reg].sort_values(['fiscal_year', 'b'], ascending=[True, False])
    res[p] = {'completed_n': int(len(d)), 'missing_n': int(len(m)), 'missing_value_php': float(m.b.sum()),
              'rows': [[str(r.contract_id), wtype(r.description), int(r.fiscal_year), int(round(r.b))] for r in m.itertuples()]}
json.dump(res, open(f'{out}/registry_missing.json', 'w'), separators=(',', ':'))
print(len(res), 'provinces;', sum(v['missing_n'] for v in res.values()), 'contracts;', max(v['missing_n'] for v in res.values()), 'max per province')
for k in ('TARLAC',): print(k, res[k]['missing_n'], res[k]['completed_n'], round(res[k]['missing_value_php']/1e9, 2))
