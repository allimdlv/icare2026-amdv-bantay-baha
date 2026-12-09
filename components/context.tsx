"use client";
import { More } from "@/components/ui/more";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn, num, pct } from "@/lib/utils";
import { RuleBox } from "@/components/board";
import { tr, type Lang } from "@/lib/i18n";
import { ldrrmfByYear, meta, registryCoverage, rules, totals, trendCounts, trendRule } from "@/lib/data";

export function Context({ lang }: { lang: Lang }) {
  return (
    <section id="read" className="mx-auto max-w-7xl space-y-6 px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight">{tr(lang, "read_title")}</h2>
      <More label="Show how to read this: flag rules, caveats and figures" className="space-y-6">
      <section aria-label="How the flags work" className="border border-slate-300 p-4 text-sm text-slate-700">
        <h3 className="font-semibold text-slate-900">How the flags work</h3>
        <p className="mt-2 max-w-4xl">These cutoffs are not legal standards. Each is the worst quarter of the 73 scored provinces: registry gap 20.73% or more (completed contract value FY2022-24 missing from the registry), spend rate 44.45% or less (LDRRMF reported spent over appropriated, FY2021-25), contractor concentration HHI 1,175 or more (supporting flag only). About a quarter of provinces are flagged by construction, so a flag means worst among comparable provinces, not failed a standard. If the cutoff is loosened to the worst third, all 11 review-first provinces stay; if tightened to the worst fifth, 8 of 11 stay. A reviewing office can set its own cutoff.</p>
      </section>
      {/* Caveats */}
      <section aria-label="Caveats" className="grid gap-4 md:grid-cols-2">
        <Card className="border-sky-300 bg-sky-50/50">
          <CardHeader>
            <CardTitle>Figure 2: Caveat 1, the registry lags, so the flag uses FY2022-24 only</CardTitle>
            <CardDescription>Share (%) of completed flood-control contract value, by fiscal year, found in the public flood-control registry. Source: ICARE 2026 official dataset, BetterGov.PH DPWH contracts and registry, FY2021-25.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-1.5">
              {registryCoverage.map((r) => {
                const inWindow = r.fiscal_year >= 2022 && r.fiscal_year <= 2024;
                return (
                  <div key={r.fiscal_year} className="flex items-center gap-2 text-xs">
                    <span className="w-14 tabular-nums">FY{r.fiscal_year}</span>
                    <div className="h-3 flex-1 rounded bg-slate-200">
                      <div className={cn("h-3 rounded", inWindow ? "bg-sky-600" : "bg-slate-400")} style={{ width: `${r.coverage * 100}%` }} />
                    </div>
                    <span className="w-10 text-right tabular-nums">{pct(r.coverage, 0)}</span>
                    <span className="w-24 text-slate-500">{inWindow ? "in flag window" : "excluded"}</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-slate-600">
              Coverage is 90% in FY2022, 89% in FY2023 and 70% in FY2024, but only 5% in FY2025. The FY2025 gap reflects registry lag, not a failure by
              any province, so FY2025 (and the incomplete FY2021) are left out of the flag.
            </p>
            <p className="mt-2 text-xs font-medium text-slate-700">{tr(lang, "cov_scope")} {tr(lang, "cov_scope2")}</p>
          </CardContent>
        </Card>
        <Card className="border-sky-300 bg-sky-50/50">
          <CardHeader>
            <CardTitle>Caveat 2: no hazard or damage data in the dataset</CardTitle>
            <CardDescription>What this board cannot tell you</CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-slate-600">
            <p>
              The ICARE data contains no typhoon, flood or damage records. Unspent Quick Response Fund (QRF) money therefore cannot be
              distinguished from a province that simply had no disaster that year. A low spend rate is a reason to ask why, not an answer.
            </p>
            <p className="mt-2">{tr(lang, "qrf_note")} {tr(lang, "spent_def")}</p>
            <p className="mt-2">
              Province scope: {totals.count} provinces. NCR, independent cities and regional offices are excluded. A province needs at least{" "}
              {meta.minimums.replace(/^>=/, "")} to be scored.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* National context: LDRRMF spend by year */}
      <Card>
        <CardHeader>
          <CardTitle>Figure 3: National LDRRMF spend rate by fiscal year (% of appropriation spent)</CardTitle>
          <CardDescription>Spent divided by appropriated (%), all LGUs in the dataset, FY2018-25. Flag window FY2021-25 highlighted. Source: ICARE 2026 official dataset, BLGF LDRRMF. {tr(lang, "spent_def")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-3" role="img" aria-label="LDRRMF spend rate by fiscal year">
            {ldrrmfByYear.map((y) => {
              const r = y.spent_php / y.approp_php;
              const inWin = y.fy >= 2021 && y.fy <= 2025;
              return (
                <div key={y.fy} className="flex flex-1 flex-col items-center gap-1">
                  <span className="text-xs tabular-nums">{pct(r, 0)}</span>
                  <div className="flex h-28 w-full items-end rounded bg-slate-100">
                    <div className={cn("w-full rounded", inWin ? "bg-amber-500" : "bg-slate-400")} style={{ height: `${r * 100}%` }} />
                  </div>
                  <span className="text-xs text-slate-500">FY{y.fy}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Methodology */}
      <Card>
        <CardHeader>
          <CardTitle>Published rules and thresholds</CardTitle>
          <CardDescription>
            Read live from methodology.json. Each threshold is the worst quartile among scored provinces. There is no blended score: the three
            pillars are statistically uncorrelated, so combining them would be misleading.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 text-sm md:grid-cols-3">
            <RuleBox tone="lead" title="C · Unspent LDRRMF" rule={`Spend rate ≤ ${pct(rules.flag_C_unspent.threshold, 2)}`} window={meta.window.pillar_C} />
            <RuleBox tone="lead" title="A · Registry gap" rule={`Gap ≥ ${pct(rules.flag_A_registry.threshold, 2)} of completed value`} window={meta.window.pillar_A} />
            <RuleBox tone="support" title="B · Contractor concentration (supporting)" rule={`HHI ≥ ${num(rules.flag_B_concentration.threshold)}`} window={meta.window.pillar_B} />
          </div>
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
            <p className="font-semibold">Trend rule (context, not a flag)</p>
            <p className="mt-1 font-mono">{trendRule.rule}.</p>
            <p className="mt-1">
              Counts across the {totals.count} scored provinces: {trendCounts.improving} improving, {trendCounts.none} no clear change, {trendCounts.deteriorating} deteriorating.
              Why 10 points: {trendRule.why_10}. FY2021 is shown but not used, because the 2022 Mandanas-Garcia revenue-base change means FY2021 is not like-for-like.
            </p>
            <p className="mt-1 text-slate-500">{trendRule.note}</p>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Minimum data to be scored: {meta.minimums}. {meta.note}. HHI is the Herfindahl-Hirschman Index (0 to 10,000) of each province&apos;s flood-control
            contract value by contractor; no contractor is named anywhere in this app.
          </p>
        </CardContent>
      </Card>

      </More>
    </section>
  );
}
