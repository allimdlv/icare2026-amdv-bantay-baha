"""Step 2 of 3. Province board: Pillar A (registry completeness), B (contractor concentration), C (LDRRMF) and the flags.
Usage: python 02_flood_board.py <ICARE data repo> <app_data dir>   (run 01_ldrrmf.py first)
Reads:  data/BetterGov/DPWH_Projects/dpwh_contracts_2016_2026.parquet, data/BetterGov/Flood_Control/bettergov_flood_control_projects.parquet,
        and ldrrmf_province.json from step 1.
Writes: province_board.json, registry_coverage_year.json, methodology.json (flag thresholds and the published trend rule). Province-level aggregates only; contractor names
        are used in memory to compute concentration and are never written out."""
import sys, re, json, pandas as pd, numpy as np
root, out = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')
XW = {'COMPOSTELA VALLEY':'DAVAO DE ORO','NORTH COTABATO':'COTABATO','WESTERN SAMAR':'SAMAR','OCCIDENTAL MINDORO':'MINDORO OCCIDENTAL','ORIENTAL MINDORO':'MINDORO ORIENTAL','LOWER KALINGA':'KALINGA','UPPER KALINGA':'KALINGA'}
def prov(s):
    s = str(s).upper().strip(); s = re.sub(r'\s+(\d+(ST|ND|RD|TH))$','',s); s = re.sub(r'\s*\(.*\)','',s); return XW.get(s, s)
dc = pd.read_parquet(f'{root}/data/BetterGov/DPWH_Projects/dpwh_contracts_2016_2026.parquet')
fc = pd.read_parquet(f'{root}/data/BetterGov/Flood_Control/bettergov_flood_control_projects.parquet')
f = dc[(dc.infra_sector=='Flood Control & Drainage') & dc.fiscal_year.between(2021,2025) & dc.contractor_name.notna()
       & dc.status.isin(['Completed','On-Going','Terminated'])].copy()
f['b'] = f.budget_php.astype(float); f = f[f.b > 0]
f['p'] = f.province_norm.map(prov)
f = f[~f.p.str.contains('REGION|CLUSTER|CITY|MANILA|MUNTINLUPA|NAVOTAS')]   # NCR/HUC/regional offices handled separately
f['in_reg'] = f.contract_id.isin(fc.contract_id)
# national coverage by year (completed contracts)
c_all = f[f.status=='Completed']
Y = c_all.groupby('fiscal_year').apply(lambda d: pd.Series({'completed_value_php': d.b.sum(), 'in_registry_value_php': d.b[d.in_reg].sum(), 'coverage': d.b[d.in_reg].sum()/d.b.sum()})).reset_index()
# Pillar A: FY2022-24 completed (years where registry is largely populated)
c = c_all[c_all.fiscal_year.between(2022,2024)]
A = c.groupby('p').apply(lambda d: pd.Series({'completed_n': len(d), 'completed_value_php': d.b.sum(), 'missing_value_php': d.b[~d.in_reg].sum(), 'missing_n': int((~d.in_reg).sum()), 'registry_gap': 1-d.b[d.in_reg].sum()/d.b.sum()}))
def hh(d):
    t = d.groupby('contractor_name').b.sum(); s = t/t.sum()
    return pd.Series({'contracts_n': len(d), 'hhi': (s**2).sum()*1e4, 'top1_share': s.max(), 'jv_share': d.is_joint_venture.mean()})
B = f.groupby('p').apply(hh)
P = A.join(B, how='inner'); P = P[(P.completed_n>=15) & (P.contracts_n>=20)]
L = pd.DataFrame(json.load(open(f'{out}/ldrrmf_province.json'))).set_index('province')
P = P.join(L[['n_lgu','approp_php','spent_php','exec_rate','share_persistent_low','share_below_floor']], how='inner'); P = P[P.n_lgu>=3]
P['unspent_php'] = P.approp_php - P.spent_php
# transparent flag rules: worst quartile among scored provinces
rules = {'flag_C_unspent': ('exec_rate','low'), 'flag_A_registry': ('registry_gap','high'), 'flag_B_concentration': ('hhi','high')}
thr = {}
for k,(col,dirn) in rules.items():
    q = P[col].quantile(0.25 if dirn=='low' else 0.75); thr[k] = {'column':col,'direction':dirn,'threshold':float(q)}
    P[k] = ((P[col] <= q) if dirn=='low' else (P[col] >= q)).astype(int)
P['n_flags'] = P[list(rules)].sum(axis=1)
P['hhi_band'] = pd.cut(P.hhi,[0,1000,1800,1e9],labels=['low','moderate','high'])   # HHI bands: <1000 / 1000-1800 / >1800
P = P.reset_index().rename(columns={'p':'province'}); P['hhi_band']=P.hhi_band.astype(str)
json.dump(json.loads(P.round(4).to_json(orient='records')), open(f'{out}/province_board.json','w'))
json.dump(json.loads(Y.round(4).to_json(orient='records')), open(f'{out}/registry_coverage_year.json','w'))
json.dump({'rules':thr,'window':{'pillar_A':'completed contracts FY2022-24','pillar_B':'awarded/ongoing FY2021-25','pillar_C':'FY2021-25'},
           'minimums':'>=15 completed flood contracts, >=20 contracts, >=3 LGUs','note':'review-priority flags, not findings of wrongdoing',
           'trend': {'series': 'LDRRMF spend rate (spent / appropriated), province x fiscal year', 'baseline_years': [2022, 2023], 'recent_years': [2024, 2025],
                     'threshold_pp': 10, 'context_year': 2021, 'structural_break': 2022,
                     'rule': 'improving if the FY2024-25 average spend rate is at least 10 percentage points above the FY2022-23 average; deteriorating if at least 10 points below; otherwise no clear change',
                     'why_10': 'the median year-to-year swing in a province spend rate is about 8 points, so smaller changes are within normal noise',
                     'note': 'direction of travel from five annual observations, not a forecast. No trend is computed for the registry gap because registry coverage lags in recent years.'}}, open(f'{out}/methodology.json','w'), indent=1)
print(len(P)); print(P.n_flags.value_counts().sort_index().to_dict()); print(thr); print(Y.round(3).to_string())
print('A missing value total bn', P.missing_value_php.sum()/1e9, 'C unspent bn', P.unspent_php.sum()/1e9)
