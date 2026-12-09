"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CaseFileButton } from "@/components/case-file";
import { cn, num, pct, php, titleCase } from "@/lib/utils";
import { tr, type Lang } from "@/lib/i18n";
import { direction, evalFlags, nationalDirection, provinces, rules, series, trendRule, type Province } from "@/lib/data";

type SortKey = "province" | "n_flags" | "exec_rate" | "registry_gap" | "hhi" | "unspent_php" | "missing_value_php";
type Filter = "all" | "any" | "C" | "A" | "B" | "2plus";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All provinces" },
  { id: "any", label: "Any flag" },
  { id: "C", label: "Unspent LDRRMF" },
  { id: "A", label: "Registry gap" },
  { id: "B", label: "Concentration" },
  { id: "2plus", label: "2+ flags" },
];

export function Board({ selected, onSelect, lang }: { selected: string | null; onSelect: (p: string | null) => void; lang: Lang }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "n_flags", dir: -1 });

  const rows = useMemo(() => {
    const out = provinces.filter((p) => {
      if (q && !p.province.toLowerCase().includes(q.toLowerCase())) return false;
      const f = evalFlags(p);
      if (filter === "any") return f.count > 0;
      if (filter === "C") return f.c;
      if (filter === "A") return f.a;
      if (filter === "B") return f.b;
      if (filter === "2plus") return f.count >= 2;
      return true;
    });
    out.sort((x, y) => {
      const a = x[sort.key] as number | string;
      const b = y[sort.key] as number | string;
      const cmp = typeof a === "string" ? a.localeCompare(b as string) : (a as number) - (b as number);
      // tie-break: more unspent money first, then name, so the order is stable
      return cmp * sort.dir || y.unspent_php - x.unspent_php || x.province.localeCompare(y.province);
    });
    return out;
  }, [q, filter, sort]);

  const sel = selected ? provinces.find((p) => p.province === selected) ?? null : null;

  function toggleSort(key: SortKey) {
    setSort((s) => (s.key === key ? { key, dir: (s.dir * -1) as 1 | -1 } : { key, dir: key === "province" || key === "exec_rate" ? 1 : -1 }));
  }

  return (
    <section id="provinces" className="mx-auto max-w-7xl space-y-6 px-4 py-10">
      {/* Table + drill-down */}
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Card>
          <CardHeader>
            <CardTitle>Table 1: {tr(lang, "prov_title")}</CardTitle>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search province"
                aria-label="Search province"
                className="w-44 rounded-md border border-slate-300 px-2 py-1.5 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              />
              {FILTERS.map((f) => (
                <Button key={f.id} active={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label}
                </Button>
              ))}
            </div>
            <CardDescription>
              {rows.length} of {provinces.length} provinces. Click a column to sort, click a row for its audit trail. Source: ICARE 2026 official dataset (BLGF LDRRMF FY2021-25; DPWH contracts and flood-control registry FY2022-24). Rates are shares of PHP; unspent and missing values are in PHP.
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <Th k="province" sort={sort} onSort={toggleSort}>Province</Th>
                  <Th k="n_flags" sort={sort} onSort={toggleSort}>Flags</Th>
                  <Th k="exec_rate" sort={sort} onSort={toggleSort}>C · Spend rate (%)</Th>
                  <Th k="registry_gap" sort={sort} onSort={toggleSort}>A · Registry gap (%)</Th>
                  <Th k="hhi" sort={sort} onSort={toggleSort} muted>B · HHI (0-10,000)</Th>
                  <Th k="unspent_php" sort={sort} onSort={toggleSort}>Unspent (PHP)</Th>
                  <Th k="missing_value_php" sort={sort} onSort={toggleSort}>Missing from registry (PHP)</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => {
                  const f = evalFlags(p);
                  return (
                    <tr
                      key={p.province}
                      tabIndex={0}
                      onClick={() => onSelect(p.province)}
                      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect(p.province)}
                      className={cn("cursor-pointer border-b border-slate-100 hover:bg-slate-50 focus:bg-slate-50 focus:outline-none", selected === p.province && "bg-amber-50")}
                    >
                      <td className="py-1.5 pr-2 font-medium">{titleCase(p.province)}</td>
                      <td className="pr-2 tabular-nums">{f.count}</td>
                      <td className="pr-2"><Cell fired={f.c} tone="lead">{pct(p.exec_rate, 0)}</Cell></td>
                      <td className="pr-2"><Cell fired={f.a} tone="lead">{pct(p.registry_gap, 0)}</Cell></td>
                      <td className="pr-2"><Cell fired={f.b} tone="support">{num(p.hhi)}</Cell></td>
                      <td className="pr-2 tabular-nums">{php(p.unspent_php)}</td>
                      <td className="tabular-nums">{php(p.missing_value_php)}</td>
                    </tr>
                  );
                })}
                {rows.length === 0 && (
                  <tr><td colSpan={7} className="py-6 text-center text-slate-500">No provinces match.</td></tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <div className="lg:sticky lg:top-4 lg:self-start">
          {sel ? <Drilldown p={sel} lang={lang} onClose={() => onSelect(null)} /> : (
            <Card>
              <CardHeader><CardTitle>Audit trail</CardTitle></CardHeader>
              <CardContent className="text-xs text-slate-500">
                Select a province to see each rule, the province&apos;s actual value, the published threshold, and the figures behind it.
              </CardContent>
            </Card>
          )}
        </div>
      </section>

    </section>
  );
}

export function RuleBox({ tone, title, rule, window }: { tone: "lead" | "support"; title: string; rule: string; window: string }) {
  return (
    <div className={cn("rounded-lg border p-3", tone === "lead" ? "border-amber-300 bg-amber-50/50" : "border-slate-200 bg-slate-50 text-slate-600")}>
      <p className="text-xs font-semibold">{title}</p>
      <p className="mt-1 font-mono text-sm">{rule}</p>
      <p className="mt-1 text-xs text-slate-500">Data window: {window}</p>
    </div>
  );
}

function Th({ k, sort, onSort, muted, children }: { k: SortKey; sort: { key: SortKey; dir: 1 | -1 }; onSort: (k: SortKey) => void; muted?: boolean; children: React.ReactNode }) {
  const active = sort.key === k;
  return (
    <th className={cn("py-2 pr-2 font-medium", muted && "text-slate-400")} aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button type="button" onClick={() => onSort(k)} className="inline-flex items-center gap-1 hover:text-slate-900">
        {children}
        <span aria-hidden>{active ? (sort.dir === 1 ? "▲" : "▼") : ""}</span>
      </button>
    </th>
  );
}

function Cell({ fired, tone, children }: { fired: boolean; tone: "lead" | "support"; children: React.ReactNode }) {
  return <Badge tone={fired ? tone : "muted"} className="tabular-nums">{children}{fired ? " ⚑" : ""}</Badge>;
}

export function Drilldown({ p, lang, onClose }: { p: Province; lang: Lang; onClose: () => void }) {
  const f = evalFlags(p);
  return (
    <Card className="border-slate-400">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base">{titleCase(p.province)}</CardTitle>
            <CardDescription>
              {f.count} of 3 review-priority indicators fired · {num(p.n_lgu)} LGUs in LDRRMF data
            </CardDescription>
          </div>
          <div className="flex shrink-0 items-start gap-2">
            <CaseFileButton p={p} />
            <Button onClick={onClose} aria-label="Close audit trail">Close</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <Test
          tone="lead"
          title="C · LDRRMF spend rate"
          fired={f.c}
          value={pct(p.exec_rate, 1)}
          op="≤"
          threshold={pct(rules.flag_C_unspent.threshold, 2)}
          ratio={p.exec_rate}
          mark={rules.flag_C_unspent.threshold}
          firedWhen="low"
          detail={[
            ["Appropriated FY21-25", php(p.approp_php)],
            ["Spent", php(p.spent_php)],
            ["Unspent", php(p.unspent_php)],
            ["Reading", `${tr(lang, "qrf_note")} ${tr(lang, "spent_def")}`],
            ["LGU-level context", `${pct(p.share_persistent_low, 0)} of LGUs spent under 25% in 3+ of 5 years; ${pct(p.share_below_floor, 0)} sit below the funding-floor proxy`],
          ]}
        />
        <Test
          tone="lead"
          title="A · Registry gap"
          fired={f.a}
          value={pct(p.registry_gap, 1)}
          op="≥"
          threshold={pct(rules.flag_A_registry.threshold, 2)}
          ratio={p.registry_gap}
          mark={rules.flag_A_registry.threshold}
          firedWhen="high"
          detail={[
            ["Completed contracts FY22-24", `${num(p.completed_n)} worth ${php(p.completed_value_php)}`],
            ["Missing from registry", `${num(p.missing_n)} worth ${php(p.missing_value_php)}`],
            ["Reading", "Listed by the DPWH portal as awarded and completed, but missing from the public flood-control registry."],
          ]}
        />
        <Test
          tone="support"
          title="B · Contractor concentration (supporting)"
          fired={f.b}
          value={num(p.hhi)}
          op="≥"
          threshold={num(rules.flag_B_concentration.threshold)}
          ratio={Math.min(p.hhi / 5000, 1)}
          mark={Math.min(rules.flag_B_concentration.threshold / 5000, 1)}
          firedWhen="high"
          detail={[
            ["Flood-control contracts FY21-25", num(p.contracts_n)],
            ["Largest single-supplier share of value", pct(p.top1_share, 0)],
            ["Joint-venture share of value", pct(p.jv_share, 0)],
            ["Reading", "Concentration can reflect a thin local supplier market. It is context for review, not evidence of anything improper."],
          ]}
        />
        <p className="text-[11px] text-slate-500">Black tick on each bar = published threshold.</p>
        <Oversight lang={lang} />
        <Trend p={p} lang={lang} />
        <p className="text-xs text-slate-500">
          Flags are re-derived in the browser from the thresholds in methodology.json, so what you see here is exactly what the published rule produces.
        </p>
      </CardContent>
    </Card>
  );
}

function Test(props: {
  tone: "lead" | "support";
  title: string;
  fired: boolean;
  value: string;
  op: string;
  threshold: string;
  ratio: number;
  mark: number;
  firedWhen: "low" | "high";
  detail: [string, string][];
}) {
  const { tone, title, fired, value, op, threshold, ratio, mark, detail } = props;
  const w = (x: number) => `${Math.max(0, Math.min(1, x)) * 100}%`;
  const [open, setOpen] = useState(false);
  return (
    <div className={cn("rounded-lg border p-3", fired ? (tone === "lead" ? "border-amber-300 bg-amber-50" : "border-slate-300 bg-slate-100") : "border-slate-200")}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold">{title}</p>
        <Badge tone={fired ? tone : "ok"}>{fired ? "Flag fired" : "Not flagged"}</Badge>
      </div>
      <p className="mt-1 font-mono text-xs">
        {value} {op} {threshold} → {fired ? "TRUE" : "FALSE"}
      </p>
      <div className="relative mt-2 h-2.5 rounded bg-slate-200">
        <div className={cn("h-2.5 rounded", fired ? "bg-amber-500" : "bg-slate-500")} style={{ width: w(ratio) }} />
        <div className="absolute -top-1 h-4.5 w-0.5 bg-slate-900" style={{ left: w(mark), height: "1.1rem" }} title={`Threshold ${threshold}`} />
      </div>
      <button type="button" onClick={() => setOpen(!open)} className="mt-1.5 text-[11px] font-medium text-slate-600 underline underline-offset-2 hover:text-slate-900">
        {open ? "Hide figures" : "Show figures"}
      </button>
      {open && (
        <dl className="mt-2 space-y-1 text-xs">
          {detail.map(([k, v]) => (
            <div key={k} className="flex gap-2">
              <dt className="w-32 shrink-0 text-slate-500">{k}</dt>
              <dd className="tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export function Oversight({ lang }: { lang: Lang }) {
  return (
    <div className="rounded-lg border border-sky-300 bg-sky-50 p-3 text-xs text-slate-700">
      <p className="font-semibold text-sky-900">{tr(lang, "ov_title")}</p>
      <ol className="mt-1 list-decimal space-y-1 pl-4">
        <li>{tr(lang, "ov_1")}</li>
        <li>{tr(lang, "ov_2")}</li>
        <li>{tr(lang, "ov_3")}</li>
      </ol>
    </div>
  );
}

const pp = (x: number) => `${x >= 0 ? "+" : ""}${(x * 100).toFixed(1)} pp`;

function Trend({ p, lang }: { p: Province; lang: Lang }) {
  const pts = series(p.province);
  const d = direction(pts);
  const nat = nationalDirection();
  const thr = rules.flag_C_unspent.threshold;
  const chip = !d ? "tr_insufficient" : d.dir === "improving" ? "tr_improving" : d.dir === "deteriorating" ? "tr_deteriorating" : "tr_none";
  const tone = !d || d.dir === "none" || d.dir === "insufficient" ? "border-slate-300 bg-slate-100 text-slate-700" : d.dir === "improving" ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-amber-300 bg-amber-50 text-amber-900";
  return (
    <div className="rounded-lg border border-slate-200 p-3 text-xs text-slate-700">
      <p className="font-semibold text-slate-900">{tr(lang, "tr_title")}</p>
      <p className="mt-0.5 text-[11px] text-slate-500">{tr(lang, "tr_sub")}</p>
      <div className="relative mt-3" role="img" aria-label="LDRRMF spend rate by fiscal year">
        <div className="flex items-end gap-2">
          {pts.map((x) => (
            <div key={x.fy} className={cn("flex flex-1 flex-col items-center gap-0.5", x.fy === 2021 && "mr-1 border-r border-dashed border-slate-400 pr-2")}>
              <span className="tabular-nums">{(x.rate * 100).toFixed(0)}%</span>
              <div className="relative flex h-16 w-full items-end rounded bg-slate-100">
                <div className={cn("w-full rounded", x.fy === 2021 ? "bg-slate-300" : "bg-amber-500")} style={{ height: `${Math.min(x.rate, 1) * 100}%` }} />
                <div className="absolute left-0 right-0 border-t border-dashed border-slate-900" style={{ bottom: `${thr * 100}%` }} />
              </div>
              <span className="text-[10px] text-slate-500">FY{String(x.fy).slice(2)}</span>
              <span className="text-[10px] text-slate-400">{x.n} LGUs</span>
              <span className={cn("rounded px-1 text-[9px] font-medium uppercase", x.fy === 2021 ? "bg-slate-200 text-slate-500" : trendRule.baseline_years.includes(x.fy) ? "bg-sky-100 text-sky-800" : "bg-amber-100 text-amber-900")}>
                {tr(lang, x.fy === 2021 ? "tr_ctx" : trendRule.baseline_years.includes(x.fy) ? "tr_base" : "tr_recent")}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-1 text-[10px] text-slate-500">Dashed line = flag C threshold ({pct(thr, 2)}). Dashed divider = 2022 break. Bars show % of appropriation spent.</p>
      <div className={cn("mt-2 rounded-md border px-2 py-1.5 font-medium", tone)}>{tr(lang, chip)}</div>
      <p className="mt-1 text-[11px] font-medium text-slate-700">{tr(lang, "tr_used")}</p>
      {d && (
        <p className="mt-1.5 font-mono text-[11px]">
          FY22-23 avg {pct(d.base, 1)} → FY24-25 avg {pct(d.recent, 1)} = {pp(d.change)} (rule: ±{trendRule.threshold_pp} pp)
        </p>
      )}
      <p className="mt-1 text-[11px] text-slate-500">All LGUs nationally, same periods: {pct(nat.base, 1)} → {pct(nat.recent, 1)} = {pp(nat.change)}.</p>
      {d && (
        <p className="mt-1.5 rounded-md bg-slate-50 px-2 py-1.5 text-[11px] text-slate-700">
          <strong>{tr(lang, "tr_rel")}: {pp(d.change - nat.change)}.</strong> {tr(lang, "tr_rel_note")}
        </p>
      )}
      <p className="mt-2 text-[11px] text-slate-600">{tr(lang, "tr_break")}</p>
      <p className="mt-1 text-[11px] text-slate-600">{tr(lang, "tr_caveat")}</p>
    </div>
  );
}
