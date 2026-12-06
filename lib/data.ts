import board from "@/app_data/province_board.json";
import coverage from "@/app_data/registry_coverage_year.json";
import methodology from "@/app_data/methodology.json";
import ldrrmfYear from "@/app_data/ldrrmf_year.json";
import provinceYear from "@/app_data/ldrrmf_province_year.json";

export type Province = (typeof board)[number];
export const provinces: Province[] = board;
export const registryCoverage = coverage;
// Stored province values are rounded to 4 decimals, so thresholds are compared at that same precision.
const r4 = (x: number) => Math.round(x * 1e4) / 1e4;
const raw = methodology.rules;
export const rules = {
  flag_C_unspent: { ...raw.flag_C_unspent, threshold: r4(raw.flag_C_unspent.threshold) },
  flag_A_registry: { ...raw.flag_A_registry, threshold: r4(raw.flag_A_registry.threshold) },
  flag_B_concentration: { ...raw.flag_B_concentration, threshold: r4(raw.flag_B_concentration.threshold) },
};
export const meta = methodology;
export const ldrrmfByYear = ldrrmfYear;

// Re-derive each flag from the published thresholds so the audit trail is live, not just a stored 0/1.
export function evalFlags(p: Province) {
  const c = p.exec_rate <= rules.flag_C_unspent.threshold;
  const a = p.registry_gap >= rules.flag_A_registry.threshold;
  const b = p.hhi >= rules.flag_B_concentration.threshold;
  return { c, a, b, count: Number(c) + Number(a) + Number(b) };
}

export const totals = {
  unspent: provinces.reduce((s, p) => s + p.unspent_php, 0),
  missing: provinces.reduce((s, p) => s + p.missing_value_php, 0),
  count: provinces.length,
  byFlagCount: [0, 1, 2, 3].map((k) => provinces.filter((p) => evalFlags(p).count === k).length),
  both_A_C: provinces.filter((p) => { const f = evalFlags(p); return f.a && f.c; }).length,
};

// ---- Trend: LDRRMF spend rate by fiscal year (context only, never a flag) ----
export const trendRule = methodology.trend;
export type YearPoint = { fy: number; rate: number; n: number };
export const FY_RANGE = [2021, 2022, 2023, 2024, 2025];

export function series(province: string): YearPoint[] {
  return provinceYear
    .filter((r) => r.province === province)
    .map((r) => ({ fy: r.fy, rate: r.exec_rate, n: r.n_lgu }))
    .sort((a, b) => a.fy - b.fy);
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

export type Direction = "improving" | "deteriorating" | "none" | "insufficient";

// Compare the FY2024-25 average with the FY2022-23 average. FY2021 is shown but not used (before the 2022 structural break).
export function direction(pts: YearPoint[]): { dir: Direction; base: number; recent: number; change: number } | null {
  const pick = (years: number[]) => years.map((y) => pts.find((p) => p.fy === y)?.rate);
  const b = pick(trendRule.baseline_years), r = pick(trendRule.recent_years);
  if ([...b, ...r].some((x) => x === undefined)) return null;
  const base = mean(b as number[]), recent = mean(r as number[]);
  const change = recent - base, t = trendRule.threshold_pp / 100;
  return { dir: change >= t ? "improving" : change <= -t ? "deteriorating" : "none", base, recent, change };
}

export function nationalDirection() {
  const rate = (y: number) => { const r = ldrrmfYear.find((x) => x.fy === y)!; return r.spent_php / r.approp_php; };
  const base = mean(trendRule.baseline_years.map(rate)), recent = mean(trendRule.recent_years.map(rate));
  return { base, recent, change: recent - base };
}

export const trendCounts = (() => {
  const c = { improving: 0, none: 0, deteriorating: 0, insufficient: 0 };
  for (const p of provinces) { const d = direction(series(p.province)); c[d ? d.dir : "insufficient"]++; }
  return c;
})();
