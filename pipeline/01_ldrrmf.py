"""Step 1 of 3. LDRRMF spend rate per province.
Usage: python 01_ldrrmf.py <ICARE data repo> <app_data dir>
Reads:  data/LGF/LDRRMF/lgu_ldrrmf_2018_2025.parquet and data/LGF/SRE/lgu_finance_1992_2025.parquet (official ICARE dataset).
Writes: ldrrmf_province.json (province aggregates), ldrrmf_province_year.json (province x fiscal year spend series, FY2021-25, used for the
        trend) and ldrrmf_year.json (national totals by fiscal year).
LGU-level rows are used only in memory to compute province shares; they are deliberately not written out."""
import sys, re, json, pandas as pd, numpy as np
root, out = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')
YEARS = range(2021, 2026)
def nn(s):
    s = str(s).lower().strip().replace('city of ','').replace('municipality of ','').replace('sto.','santo').replace('sta.','santa')
    return re.sub(r'\s+',' ',re.sub(r'[^a-z0-9 ]','',s)).strip()
XW = {'COMPOSTELA VALLEY':'DAVAO DE ORO','NORTH COTABATO':'COTABATO','WESTERN SAMAR':'SAMAR','OCCIDENTAL MINDORO':'MINDORO OCCIDENTAL','ORIENTAL MINDORO':'MINDORO ORIENTAL'}
def prov(s):
    s = re.sub(r'\s*\(.*\)','',str(s).upper().strip()); return XW.get(s, s)
l = pd.read_parquet(f'{root}/data/LGF/LDRRMF/lgu_ldrrmf_2018_2025.parquet')
l.columns = ['fy','sf','ss','su','c0','region','province','lgu','lgutype','a70','e70','a30','e30','atot','etot','lgucode']
l['k'] = l.province.map(nn)+'::'+l.lgu.map(nn)
l = l.drop_duplicates(['fy','k'])
s = pd.read_parquet(f'{root}/data/LGF/SRE/lgu_finance_1992_2025.parquet')
TCI = 'CURRENT OPERATING INCOME | TOTAL CURRENT OPERATING INCOME | TOTAL EXTERNAL SOURCES | Total Non-Tax Revenue | Total'
s = s[s.fiscal_year >= 2018].copy()
s['k'] = s.PROVINCE.map(nn)+'::'+s['LGU NAME'].map(nn)
s['tci'] = pd.to_numeric(s[TCI], errors='coerce')   # already PESOS despite 'In Php Million' header
s = s.drop_duplicates(['fiscal_year','k'])
m = l.merge(s[['fiscal_year','k','tci']], left_on=['fy','k'], right_on=['fiscal_year','k'], how='left')
m['floor_pct'] = np.where((m.tci > 0), m.atot/m.tci*100, np.nan)
m.loc[m.floor_pct > 25, 'floor_pct'] = np.nan        # unit/entry errors, excluded
m['p'] = m.province.map(prov)
w = m[m.fy.isin(YEARS) & (m.atot > 0)].copy()
w['low'] = (w.etot/w.atot < 0.25)
def lgu(d):
    return pd.Series({'region': d.region.iloc[0], 'province': d.p.iloc[0], 'lgu': d.lgu.iloc[0], 'years': len(d),
        'approp_php': d.atot.sum(), 'spent_php': d.etot.sum(), 'exec_rate': d.etot.sum()/d.atot.sum(),
        'qrf_exec_rate': d.e30.sum()/d.a30.sum() if d.a30.sum() > 0 else np.nan,
        'low_years': int(d.low.sum()), 'floor_pct_med': d.floor_pct.median()})
L = w.groupby('k').apply(lgu).reset_index(drop=True)
L['flag_persistent_low'] = (L.low_years >= 3).astype(int)         # rule: <25% executed in >=3 of 5 yrs
L['flag_below_floor'] = (L.floor_pct_med < 4.0).astype(int)       # rule: median LDRRMF/income < 4%
P = L.groupby('province').apply(lambda d: pd.Series({'n_lgu': len(d), 'approp_php': d.approp_php.sum(), 'spent_php': d.spent_php.sum(),
    'exec_rate': d.spent_php.sum()/d.approp_php.sum(), 'share_persistent_low': d.flag_persistent_low.mean(), 'share_below_floor': d.flag_below_floor.mean()})).reset_index()
PY = w.groupby(['p', 'fy']).agg(approp_php=('atot', 'sum'), spent_php=('etot', 'sum'), n_lgu=('k', 'nunique')).reset_index().rename(columns={'p': 'province'})
PY['exec_rate'] = PY.spent_php / PY.approp_php
PY = PY[['province', 'fy', 'approp_php', 'spent_php', 'exec_rate', 'n_lgu']]
Y = m[m.atot > 0].groupby('fy').apply(lambda d: pd.Series({'approp_php': d.atot.sum(), 'spent_php': d.etot.sum(), 'qrf_approp_php': d.a30.sum(), 'qrf_spent_php': d.e30.sum()})).reset_index()
rd = lambda df: json.loads(df.round(4).to_json(orient='records'))
for name, df in [('ldrrmf_province', P), ('ldrrmf_province_year', PY), ('ldrrmf_year', Y)]:
    json.dump(rd(df), open(f'{out}/{name}.json', 'w'))
    print(name, len(df))
