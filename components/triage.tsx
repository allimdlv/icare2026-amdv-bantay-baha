"use client";

import { CaseFileButton } from "@/components/case-file";
import { Button } from "@/components/ui/button";
import { pct, titleCase } from "@/lib/utils";
import { tr, type Lang } from "@/lib/i18n";
import { evalFlags, provinces, rules, type Province } from "@/lib/data";

const review = provinces
  .map((p) => ({ p, f: evalFlags(p) }))
  .filter((x) => x.f.count >= 2)
  .sort((x, y) => x.p.province.localeCompare(y.p.province));
const groups = [
  { key: "tri_g1" as const, rows: review.filter((x) => x.f.a && x.f.c) },
  { key: "tri_g2" as const, rows: review.filter((x) => !(x.f.a && x.f.c)) },
];

function Row({ p, f, lang, onSelect }: { p: Province; f: ReturnType<typeof evalFlags>; lang: Lang; onSelect: (p: string) => void }) {
  return (
    <li className="grid items-center gap-x-4 gap-y-1 border-b border-slate-200 py-2.5 md:grid-cols-[180px_1fr_1fr_300px]">
      <span className="font-semibold text-slate-900">{titleCase(p.province)}</span>
      <span className={`text-sm tabular-nums ${f.c ? "text-slate-900" : "text-slate-400"}`}>
        {f.c ? "⚑ " : "– "}{pct(p.exec_rate, 1)}
      </span>
      <span className={`text-sm tabular-nums ${f.a ? "text-slate-900" : "text-slate-400"}`}>
        {f.a ? "⚑ " : "– "}{pct(p.registry_gap, 1)}
        {f.b && <span className="ml-2 text-slate-500">+ {tr(lang, "tri_b")}</span>}
      </span>
      <span className="flex gap-2">
        <Button onClick={() => onSelect(p.province)} className="whitespace-nowrap">{tr(lang, "tri_audit")}</Button>
        <CaseFileButton p={p} />
      </span>
    </li>
  );
}

export function Triage({ lang, onSelect }: { lang: Lang; onSelect: (p: string) => void }) {
  return (
    <section id="triage" className="mx-auto max-w-7xl px-4 py-8">
      <h2 className="mt-1 text-2xl font-bold text-slate-900">{tr(lang, "tri_title")}</h2>
      {groups.map((g) => (
        <div key={g.key} className="mt-5">
          <h3 className="border-b-2 border-slate-900 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-900">
            {tr(lang, g.key)} · {g.rows.length}
          </h3>
          <div className="hidden gap-x-4 pt-2 text-[11px] uppercase tracking-wide text-slate-500 md:grid md:grid-cols-[180px_1fr_1fr_300px]"><span>Province</span><span>{tr(lang, "tri_c")} ≤ {pct(rules.flag_C_unspent.threshold, 2)}</span><span>{tr(lang, "tri_a")} ≥ {pct(rules.flag_A_registry.threshold, 2)}</span><span /></div>
          <ul>{g.rows.map((x) => <Row key={x.p.province} p={x.p} f={x.f} lang={lang} onSelect={onSelect} />)}</ul>
        </div>
      ))}
    </section>
  );
}
