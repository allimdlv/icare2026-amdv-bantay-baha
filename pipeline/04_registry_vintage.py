"""Step 4 (optional check). Registry data-vintage check (reproduces the figures quoted in the README and Policy Note).
Usage: python 04_registry_vintage.py <ICARE data repo> <app_data dir>
Reads the contracts file and the flood-control registry, plus province_board.json (the 73 scored provinces).
Writes registry_vintage.json. Nothing in the app reads this file; it exists so the numbers can be reproduced.
Same flood-control population and province rules as 02_flood_board.py."""
import sys, re, json, pandas as pd
root, out = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')
XW = {'COMPOSTELA VALLEY':'DAVAO DE ORO','NORTH COTABATO':'COTABATO','WESTERN SAMAR':'SAMAR','OCCIDENTAL MINDORO':'MINDORO OCCIDENTAL','ORIENTAL MINDORO':'MINDORO ORIENTAL','LOWER KALINGA':'KALINGA','UPPER KALINGA':'KALINGA'}
def prov(s):
    s = str(s).upper().strip(); s = re.sub(r'\s+(\d+(ST|ND|RD|TH))$','',s); s = re.sub(r'\s*\(.*\)','',s); return XW.get(s, s)
SNAP = pd.Timestamp('2025-08-04')   # registry creation_date (same on all rows)
dc = pd.read_parquet(f'{root}/data/BetterGov/DPWH_Projects/dpwh_contracts_2016_2026.parquet')
fc = pd.read_parquet(f'{root}/data/BetterGov/Flood_Control/bettergov_flood_control_projects.parquet')
scored = {p['province'] for p in json.load(open(f'{out}/province_board.json'))}
f = dc[(dc.infra_sector=='Flood Control & Drainage') & dc.fiscal_year.between(2021,2025) & dc.contractor_name.notna() & (dc.status=='Completed')].copy()
f['b'] = f.budget_php.astype(float); f = f[f.b > 0]
f['p'] = f.province_norm.map(prov)
f['in_reg'] = f.contract_id.isin(fc.contract_id)
f['cd'] = pd.to_datetime(f.completion_date, errors='coerce')
f['after_snap'] = f.cd > SNAP
f['non_province'] = f.p.str.contains('REGION|CLUSTER|CITY|MANILA|MUNTINLUPA|NAVOTAS')
f['scored'] = f.p.isin(scored)
res = {'registry_creation_date': '2025-08-04', 'registry_rows': int(len(fc)), 'registry_creation_dates_distinct': int(fc.creation_date.nunique()),
       'contracts_status_date_per_dictionary': '2025-11-29', 'completion_date_missing_share': float(f.cd.isna().mean())}
def summ(d):
    tot = d.b.sum(); miss = d[~d.in_reg]
    return {'completed_contracts': int(len(d)), 'completed_value_php': float(tot), 'missing_contracts': int(len(miss)),
            'missing_value_php': float(miss.b.sum()), 'coverage': float(d.b[d.in_reg].sum()/tot) if tot else None,
            'missing_contracts_completed_after_snapshot': int(miss.after_snap.sum()),
            'missing_value_completed_after_snapshot_php': float(miss.b[miss.after_snap].sum()),
            'share_of_value_completed_after_snapshot': float(d.b[d.after_snap].sum()/tot) if tot else None}
for name, mask in [('national_all_flood_control', f.p.notna()), ('national_excl_regional_city_cluster', ~f.non_province), ('scored_73_provinces', f.scored)]:
    d = f[mask]
    res[name] = {'fy2022_24': summ(d[d.fiscal_year.between(2022,2024)]), 'fy2025': summ(d[d.fiscal_year==2025])}
    e = d[(d.fiscal_year==2025) & ~d.after_snap]
    res[name]['fy2025_completed_on_or_before_snapshot'] = {'contracts': int(len(e)), 'coverage': float(e.b[e.in_reg].sum()/e.b.sum()) if len(e) else None}
json.dump(res, open(f'{out}/registry_vintage.json','w'), indent=1)
print(json.dumps(res, indent=1))
