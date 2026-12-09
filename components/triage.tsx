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
    <li className="grid items-center gap-x-4 gap-y-1 border-b border-slate-200 py-2.5 md:grid-cols-[180px_1fr_1fr_auto]">
      <span className="font-semibold text-slate-900">{titleCase(p.province)}</span>
      <span className={`text-xs tabular-nums ${f.c ? "text-slate-900" : "text-slate-400"}`}>
        {f.c ? "⚑ " : "– "}{tr(lang, "tri_c")} {pct(p.exec_rate, 1)} <span className="text-slate-500">(≤ {pct(rules.flag_C_unspent.threshold, 2)})</span>
      </span>
      <span className={`text-xs tabular-nums ${f.a ? "text-slate-900" : "text-slate-400"}`}>
        {f.a ? "⚑ " : "– "}{tr(lang, "tri_a")} {pct(p.registry_gap, 1)} <span className="text-slate-500">(≥ {pct(rules.flag_A_registry.threshold, 2)})</span>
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
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">{tr(lang, "tri_for")}</p>
      <h2 className="mt-1 text-2xl font-bold text-slate-900">{tr(lang, "tri_title")}</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">{tr(lang, "tri_sub")}</p>
      {groups.map((g) => (
        <div key={g.key} className="mt-5">
          <h3 className="border-b-2 border-slate-900 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-900">
            {tr(lang, g.key)} · {g.rows.length}
          </h3>
          <ul>{g.rows.map((x) => <Row key={x.p.province} p={x.p} f={x.f} lang={lang} onSelect={onSelect} />)}</ul>
        </div>
      ))}
      <p className="mt-3 max-w-4xl text-[11px] text-slate-500">
        {tr(lang, "tri_note")} <a href="#provinces" className="underline">{tr(lang, "nav_prov")}</a>
      </p>
    </section>
  );
}
