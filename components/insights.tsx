"use client";

import { useMemo } from "react";
import { cn, pct, titleCase } from "@/lib/utils";
import { evalFlags, ldrrmfByYear, provinces, registryCoverage, rules } from "@/lib/data";

// Insights view: three descriptive charts over the same 73 scored provinces. Nothing here ranks or scores a province.
const SRC = "Source: ICARE 2026 official dataset (BLGF LDRRMF; DPWH contracts and flood-control registry via BetterGov.PH). 73 scored provinces.";
const tC = rules.flag_C_unspent.threshold;
const tA = rules.flag_A_registry.threshold;

function Fig({ n, title, takeaway, children, note }: { n: number; title: string; takeaway: string; children: React.ReactNode; note?: string }) {
  return (
    <figure className="border-t-2 border-slate-900 pt-3">
      <figcaption>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Figure {n}</p>
        <h3 className="mt-0.5 text-xl font-bold text-slate-900">{title}</h3>
        <p className="mt-1 max-w-3xl text-sm text-slate-700">{takeaway}</p>
      </figcaption>
      <div className="mt-4">{children}</div>
      {note && <p className="mt-2 max-w-4xl text-xs text-slate-600">{note}</p>}
      <p className="mt-1 text-[11px] text-slate-500">{SRC}</p>
    </figure>
  );
}

function Scatter() {
  const W = 760, H = 460, L = 56, R = 16, T = 12, B = 48;
  const xMax = 0.85, yMax = 0.6;
  const x = (v: number) => L + (v / xMax) * (W - L - R);
  const y = (v: number) => H - B - (v / yMax) * (H - T - B);
  const pts = useMemo(() => provinces.map((p) => ({ p, f: evalFlags(p) })), []);
  const both = pts.filter((q) => q.f.a && q.f.c);
  const bothSorted = [...both].sort((a, b) => a.p.province.localeCompare(b.p.province));
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[760px]" role="img" aria-label={`Scatter of ${pts.length} provinces by spend rate and registry gap. ${both.length} provinces fall in the both-flags corner.`}>
        <rect x={L} y={T} width={x(tC) - L} height={y(tA) - T} fill="#fef3c7" />
        {[0, 0.2, 0.4, 0.6].map((v) => (
          <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#e2e8f0" /><text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="12" fill="#64748b">{Math.round(v * 100)}%</text></g>
        ))}
        {[0, 0.2, 0.4, 0.6, 0.8].map((v) => (
          <g key={v}><line y1={T} y2={H - B} x1={x(v)} x2={x(v)} stroke="#f1f5f9" /><text x={x(v)} y={H - B + 18} textAnchor="middle" fontSize="12" fill="#64748b">{Math.round(v * 100)}%</text></g>
        ))}
        <line x1={x(tC)} x2={x(tC)} y1={T} y2={H - B} stroke="#0f172a" strokeDasharray="5 4" />
        <line x1={L} x2={W - R} y1={y(tA)} y2={y(tA)} stroke="#0f172a" strokeDasharray="5 4" />
        <text x={x(tC) + 6} y={T + 12} fontSize="11" fill="#0f172a">spend rate ≤ {pct(tC, 2)}</text>
        <text x={W - R - 4} y={y(tA) - 6} textAnchor="end" fontSize="11" fill="#0f172a">registry gap ≥ {pct(tA, 2)}</text>
        {pts.map(({ p, f }) => (
          <circle key={p.province} cx={x(p.exec_rate)} cy={y(p.registry_gap)} r={f.a && f.c ? 6 : 4} fill={f.a && f.c ? "#f59e0b" : "#94a3b8"} stroke={f.a && f.c ? "#0f172a" : "#fff"} strokeWidth="1.5">
            <title>{titleCase(p.province)}: spend rate {pct(p.exec_rate, 1)}, registry gap {pct(p.registry_gap, 1)}</title>
          </circle>
        ))}
        <text x={(L + W - R) / 2} y={H - 8} textAnchor="middle" fontSize="12" fill="#334155">LDRRMF spend rate, FY2021-25 (reported spent ÷ appropriated)</text>
        <text transform={`translate(14 ${(T + H - B) / 2}) rotate(-90)`} textAnchor="middle" fontSize="12" fill="#334155">Registry gap, FY2022-24</text>
      </svg>
      <p className="mt-2 text-xs text-slate-700">
        <span className="mr-1 inline-block h-2.5 w-2.5 bg-amber-500 align-middle" />Both lead flags ({both.length}): {bothSorted.map((q) => titleCase(q.p.province)).join(", ")}. Shaded corner = both thresholds crossed. Spend rate only: {pts.filter((q) => q.f.c && !q.f.a).length}. Registry gap only: {pts.filter((q) => q.f.a && !q.f.c).length}. Neither: {pts.filter((q) => !q.f.a && !q.f.c).length}.
      </p>
    </>
  );
}

function Hist({ title, values, cut, dir, max }: { title: string; values: number[]; cut: number; dir: "below" | "above"; max: number }) {
  const bins = Math.round(max / 0.1), w = 0.1;
  const counts = Array.from({ length: bins }, (_, i) => values.filter((v) => v >= i * w && (i === bins - 1 ? v <= max : v < (i + 1) * w)).length);
  const top = Math.max(...counts);
  const W = 360, H = 190, L = 28, B = 30, T = 10;
  const bw = (W - L - 8) / bins;
  return (
    <div>
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 w-full max-w-[420px]" role="img" aria-label={`${title}: histogram of ${values.length} provinces`}>
        {counts.map((c, i) => {
          const lo = i * w, hi = (i + 1) * w;
          const flagged = dir === "below" ? hi <= cut + 1e-9 : lo >= cut - 1e-9;
          const mixed = !flagged && (dir === "below" ? lo < cut : hi > cut);
          const h = (c / top) * (H - T - B);
          return (
            <g key={i}>
              <rect x={L + i * bw + 1} y={H - B - h} width={bw - 2} height={h} fill={flagged ? "#f59e0b" : mixed ? "#fcd34d" : "#cbd5e1"} />
              <text x={L + i * bw + bw / 2} y={H - B - h - 3} textAnchor="middle" fontSize="10" fill="#334155">{c}</text>
              <text x={L + i * bw + bw / 2} y={H - B + 13} textAnchor="middle" fontSize="9" fill="#64748b">{Math.round(lo * 100)}</text>
            </g>
          );
        })}
        <line x1={L + (cut / max) * (bins * bw)} x2={L + (cut / max) * (bins * bw)} y1={T} y2={H - B} stroke="#0f172a" strokeDasharray="4 3" />
        <text x={W / 2} y={H - 4} textAnchor="middle" fontSize="10" fill="#334155">% (10-point bins) · dashed line = cutoff {pct(cut, 2)}</text>
        <text x={4} y={T + 8} fontSize="10" fill="#64748b">n</text>
      </svg>
    </div>
  );
}

function YearBars({ title, rows, valueLabel, hi }: { title: string; rows: { fy: number; v: number; inWin: boolean }[]; valueLabel: string; hi: string }) {
  return (
    <div>
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <div className="mt-2 flex items-end gap-2" role="img" aria-label={title}>
        {rows.map((r) => (
          <div key={r.fy} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-xs tabular-nums">{pct(r.v, 0)}</span>
            <div className="flex h-28 w-full items-end bg-slate-100"><div className={cn("w-full", r.inWin ? hi : "bg-slate-400")} style={{ height: `${r.v * 100}%` }} /></div>
            <span className="text-[11px] text-slate-500">{r.fy}</span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[11px] text-slate-500">{valueLabel}</p>
    </div>
  );
}

export function Insights() {
  const spend = useMemo(() => provinces.map((p) => p.exec_rate), []);
  const gap = useMemo(() => provinces.map((p) => p.registry_gap), []);
  const nat = ldrrmfByYear.map((y) => ({ fy: y.fy, v: y.spent_php / y.approp_php, inWin: y.fy >= 2021 && y.fy <= 2025 }));
  const cov = registryCoverage.map((r) => ({ fy: r.fiscal_year, v: r.coverage, inWin: r.fiscal_year >= 2022 && r.fiscal_year <= 2024 }));
  return (
    <section id="insights" className="mx-auto max-w-7xl space-y-14 px-4 py-10">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Insights</h2>
        <p className="mt-1 text-sm text-slate-600">Three descriptive views of the same 73 provinces. No province is ranked or scored here.</p>
      </div>

      <Fig n={4} title="The two lead findings are independent" takeaway="Provinces that spend little are not the same provinces with large registry gaps. Only a few sit in the shaded corner, which is why Parola shows separate flags and no single score."
        note="Each dot is one province. Hover a dot for its name and values. Cutoffs are the worst quarter of these 73 provinces, not legal standards.">
        <Scatter />
      </Fig>

      <Fig n={5} title="The cutoffs sit inside a continuous spread" takeaway="There is no natural break in the data. A flag means worst among comparable provinces, so about a quarter are flagged by construction."
        note="Counts of provinces per 10-point band. Amber bands are wholly on the flagged side of the cutoff; the light-amber band contains the cutoff.">
        <div className="grid gap-8 md:grid-cols-2">
          <Hist title="LDRRMF spend rate, FY2021-25" values={spend} cut={tC} dir="below" max={1} />
          <Hist title="Registry gap, FY2022-24" values={gap} cut={tA} dir="above" max={0.6} />
        </div>
      </Fig>

      <Fig n={6} title="Why the windows differ: registry coverage lags in recent years" takeaway="National spend rate stays between about 40% and 65% across years, while registry coverage falls to 5% in FY2025, partly because the registry snapshot (4 Aug 2025) is older than the contracts file (29 Nov 2025)."
        note="Spent means expenditure reported to BLGF, not obligations. FY2021 and FY2025 coverage are left out of the registry flag.">
        <div className="grid gap-8 md:grid-cols-2">
          <YearBars title="National LDRRMF spend rate by fiscal year" rows={nat} valueLabel="Amber = flag window FY2021-25." hi="bg-amber-500" />
          <YearBars title="Share of completed works found in the registry" rows={cov} valueLabel="Amber = flag window FY2022-24." hi="bg-sky-600" />
        </div>
      </Fig>
    </section>
  );
}
