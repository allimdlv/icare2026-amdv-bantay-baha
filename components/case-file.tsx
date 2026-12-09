"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { num, pct, php, titleCase } from "@/lib/utils";
import missing from "@/app_data/registry_missing.json";
import { direction, evalFlags, nationalDirection, rules, series, type Province } from "@/lib/data";

const CONTEXT_OPTIONS = [
  "State of calamity declared in the period",
  "A disaster or calamity in the period",
  "Carry-over documented (revised AIP approved by the sanggunian)",
  "Funds carried over, or committed but not yet paid",
  "Registry lag or registry scope (works not yet listed)",
  "Other",
];
const DECISIONS = [
  "No further action",
  "Request clarification from the province",
  "Audit sample",
  "Technical assistance",
  "Record correction",
];
const STEPS = [
  "Triage: the tool ranks provinces by published rules. It decides nothing.",
  "Verify: a designated review office (COA, DILG or DPWH) checks the source records.",
  "Ask first: the province is asked for context before any conclusion.",
  "Decide and record: a named officer chooses a response and logs it in the agency's own system.",
];

const pp = (x: number) => `${x >= 0 ? "+" : ""}${(x * 100).toFixed(1)} pp`;
const box = "inline-block h-3 w-3 shrink-0 border border-black align-[-2px]";

/** Opens a printable one-page review case file for a province. Nothing typed here is stored or sent. */
export function CaseFileButton({ p }: { p: Province }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} aria-haspopup="dialog" className="whitespace-nowrap">Review case file</Button>
      {open && <CaseFileDialog key={p.province} p={p} onClose={() => setOpen(false)} />}
    </>
  );
}

function CaseFileDialog({ p, onClose }: { p: Province; onClose: () => void }) {
  const [checked, setChecked] = useState<boolean[]>(CONTEXT_OPTIONS.map(() => false));
  const [text, setText] = useState("");
  const [by, setBy] = useState("");
  const [mounted, setMounted] = useState(false);
  const f = evalFlags(p);
  const miss = f.a ? (missing as unknown as Record<string, { completed_n: number; missing_n: number; missing_value_php: number; rows: [string, string, number, number][] }>)[p.province] : undefined;
  const pts = series(p.province);
  const d = direction(pts);
  const nat = nationalDirection();
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [onClose]);
  useEffect(() => { if (mounted) document.getElementById("cf-close")?.focus(); }, [mounted]);
  if (!mounted) return null;

  const rows: { id: string; name: string; value: string; rule: string; fired: boolean; note?: string }[] = [
    { id: "C", name: "LDRRMF spend rate, FY2021-25", value: pct(p.exec_rate, 1), rule: `at or below ${pct(rules.flag_C_unspent.threshold, 2)}`, fired: f.c, note: `Appropriated ${php(p.approp_php)}; reported spent ${php(p.spent_php)}; unspent ${php(p.unspent_php)}.` },
    { id: "A", name: "Registry gap, completed works FY2022-24", value: pct(p.registry_gap, 1), rule: `at or above ${pct(rules.flag_A_registry.threshold, 2)}`, fired: f.a, note: `${num(p.missing_n)} of ${num(p.completed_n)} completed contracts (${php(p.missing_value_php)} of ${php(p.completed_value_php)}) are listed by the DPWH portal as awarded and completed but are missing from the public flood-control registry.` },
    { id: "B", name: "Contractor concentration (supporting), FY2021-25", value: `HHI ${num(p.hhi)}`, rule: `at or above ${num(rules.flag_B_concentration.threshold)}`, fired: f.b, note: "A statistic only. Concentration can reflect a thin local supplier market." },
  ];

  const sheet = (
    <div id="case-root" className="case-overlay fixed inset-0 z-[100] overflow-y-auto bg-black/90 p-4 print:static print:overflow-visible print:bg-white print:p-0" role="dialog" aria-modal="true" aria-labelledby="cf-title" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mx-auto max-w-[820px]">
        <div className="no-print mb-3 flex flex-wrap items-center justify-between gap-2 text-white">
          <p className="text-xs text-slate-300">Fill in the grey fields, then print or save as PDF. Nothing typed here is saved or sent anywhere; closing this window clears it.</p>
          <div className="flex gap-2">
            <Button onClick={() => window.print()} className="bg-white" title="Opens your browser's print dialog. Choose Save as PDF to download.">Print or save as PDF</Button>
            <Button id="cf-close" onClick={onClose} className="bg-white" aria-label="Close case file">Close</Button>
          </div>
        </div>

        <article id="case-sheet" className="bg-white p-8 text-[12px] leading-snug text-black shadow-xl print:p-0 print:shadow-none">
          <header className="flex items-start justify-between gap-4 border-b-2 border-black pb-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest">Parola · Review case file</p>
              <h2 id="cf-title" className="mt-1 text-2xl font-semibold">{titleCase(p.province)}</h2>
              <p className="mt-0.5 text-[11px]">{f.count} of 3 review-priority indicators fired · {num(p.n_lgu)} LGUs in the LDRRMF data</p>
            </div>
            <p className="text-right text-[10px]">Prepared {today}<br />Data windows: LDRRMF FY2021-25, registry FY2022-24, contracts FY2021-25</p>
          </header>

          <p className="mt-2 text-[11px]">
            Purpose: to put the published rules for this province on one page for a human reviewer. These are review-priority signals, not findings of wrongdoing. LDRRMF utilization is posted by LGUs, but it is not consolidated or comparable across LGUs.
          </p>

          <h3 className="mt-3 border-b border-black text-[11px] font-semibold uppercase tracking-wide">1 · Published rules and this province's values</h3>
          <table className="mt-1 w-full border-collapse text-[11px]">
            <thead>
              <tr className="text-left"><th className="w-5 py-0.5"></th><th>Indicator</th><th>Value</th><th>Published threshold</th><th>Result</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-slate-400 align-top">
                  <td className="py-1 font-semibold">{r.id}</td>
                  <td className="py-1 pr-2">{r.name}<br /><span className="text-[10px] text-slate-700">{r.note}</span></td>
                  <td className="py-1 pr-2 font-semibold tabular-nums">{r.value}</td>
                  <td className="py-1 pr-2">{r.rule}</td>
                  <td className="py-1 font-semibold">{r.fired ? "TRUE" : "FALSE"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-1 text-[10px]">
            Trend (context, not a flag):{" "}
            {d ? `FY2024-25 average spend rate ${pct(d.recent, 1)} vs FY2022-23 ${pct(d.base, 1)} (${pp(d.change)}); national ${pp(nat.change)}. ${d.dir === "improving" ? "Improving" : d.dir === "deteriorating" ? "Deteriorating" : "No clear change"}. This means more or less of the fund was spent, not that it was spent well.` : "not enough years of data."}
          </p>

          {miss && (
            <p className="mt-1 text-[10px]">
              Registry gap detail: {miss.missing_n} of {miss.completed_n} completed FY2022-24 contracts, {php(miss.missing_value_php)}, are not in the registry. Listed on the next page.
            </p>
          )}

          <h3 className="mt-3 border-b border-black text-[11px] font-semibold uppercase tracking-wide">2 · Context from the province (recorded before review)</h3>
          <p className="mt-1 text-[10px]">The province explains first, so the reviewer starts from its own account. Tick what applies and add detail.</p>
          <ul className="mt-1 grid grid-cols-1 gap-0.5 sm:grid-cols-2">
            {CONTEXT_OPTIONS.map((o, i) => (
              <li key={o}>
                <label className="flex cursor-pointer items-start gap-1.5">
                  <input type="checkbox" className="no-print mt-0.5" checked={checked[i]} onChange={(e) => setChecked((c) => c.map((v, j) => (j === i ? e.target.checked : v)))} />
                  <span className={`${box} hidden print:inline-block`} aria-hidden="true">{checked[i] ? "✕" : ""}</span>
                  <span>{o}</span>
                </label>
              </li>
            ))}
          </ul>
          <textarea className="no-print mt-1 h-24 w-full resize-y border border-slate-400 bg-slate-100 p-1.5 text-[12px]" placeholder="Explanation from the province (for example: Typhoon in FY2024; balance carried to the special trust fund; works completed after the registry snapshot of 4 Aug 2025)." value={text} onChange={(e) => setText(e.target.value)} aria-label="Context from the province" />
          <div className="mt-1 hidden min-h-[4.5rem] whitespace-pre-wrap border border-black p-1.5 print:block">{text || " "}</div>
          <p className="mt-1 flex items-end gap-2 text-[11px]">Recorded by (name, office):
            <input className="no-print flex-1 border-b border-slate-500 bg-slate-100 px-1 text-[12px]" value={by} onChange={(e) => setBy(e.target.value)} aria-label="Recorded by" />
            <span className="hidden flex-1 border-b border-black print:inline">{by || " "}</span>
          </p>

          <h3 className="mt-3 border-b border-black text-[11px] font-semibold uppercase tracking-wide">3 · Human review steps</h3>
          <ol className="mt-1 list-decimal space-y-0.5 pl-4 text-[11px]">{STEPS.map((s) => <li key={s}>{s}</li>)}</ol>

          <h3 className="mt-3 border-b border-black text-[11px] font-semibold uppercase tracking-wide">4 · Reviewer decision (complete by hand)</h3>
          <div className="mt-1 grid grid-cols-2 gap-x-6 gap-y-3 text-[11px]">
            <p className="border-b border-black pb-3">Reviewer name:</p>
            <p className="border-b border-black pb-3">Office (COA / DILG / DPWH / other):</p>
            <p className="border-b border-black pb-3">Date:</p>
            <p className="border-b border-black pb-3">Signature:</p>
          </div>
          <ul className="mt-2 grid grid-cols-2 gap-0.5 text-[11px]">
            {DECISIONS.map((x) => <li key={x} className="flex items-center gap-1.5"><span className={box} aria-hidden="true"></span>{x}</li>)}
          </ul>
          <p className="mt-2 border-b border-black pb-6 text-[11px]">Notes:</p>

          <footer className="mt-3 border-t border-black pt-1 text-[9px] leading-tight text-slate-800">
            Sources: ICARE 2026 official dataset: DPWH contracts as of 29 Nov 2025 (via BetterGov.PH), flood-control registry snapshot of 4 Aug 2025, BLGF LDRRMF FY2018-25. Thresholds are the worst quartile across 73 scored provinces, so about a quarter of provinces are flagged by construction; this ranks provinces for limited review capacity and is not a standard of acceptable performance. 30% of the LDRRMF is the Quick Response Fund, usable only after a declared state of calamity (JMC 2013-1 Sec. 6.3), so some unspent money is by design; flags rank provinces against each other and do not say money was wasted or unneeded. Spent means expenditure reported to BLGF, not obligations, which this data does not show. The registry covers works DPWH implements; flood works LGUs implement themselves with the LDRRMF are outside it, and its intended scope is undocumented. Payment status is not available in the feed. No contractor or individual is named. Independent prototype; not affiliated with, or endorsed by, any government agency.
          </footer>
        </article>
        {miss && (
          <article id="case-annex" className="mt-4 bg-white p-8 text-[10px] leading-tight text-black shadow-xl print:mt-0 print:break-before-page print:p-0 print:shadow-none">
            <p className="text-[10px] font-semibold uppercase tracking-widest">Parola · Review case file · {titleCase(p.province)}</p>
            <h3 className="mt-1 text-base font-semibold">Completed FY2022-24 contracts not in the registry: {miss.missing_n} of {miss.completed_n}, {php(miss.missing_value_php)}</h3>
            <p className="mt-1 border border-black p-1.5 text-[11px] font-semibold">Not a finding of wrongdoing: works the DPWH portal lists as completed that do not appear in the registry, whose scope is undocumented.</p>
            <div className="mt-2 grid grid-cols-2 gap-x-6">
              {[miss.rows.slice(0, Math.ceil(miss.rows.length / 2)), miss.rows.slice(Math.ceil(miss.rows.length / 2))].map((part, k) => (
                <table key={k} className="h-fit w-full border-collapse text-[10px]">
                  <thead><tr className="border-b border-black text-left"><th className="py-0.5">Contract ID</th><th>Work type</th><th>FY</th><th className="text-right">Value (PHP M)</th></tr></thead>
                  <tbody>
                    {part.map((r) => (
                      <tr key={r[0]} className="border-b border-slate-300"><td className="py-0.5 tabular-nums">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td className="text-right tabular-nums">{(r[3] / 1e6).toFixed(2)}</td></tr>
                    ))}
                  </tbody>
                </table>
              ))}
            </div>
            <p className="mt-2 text-[9px]">Source: DPWH contracts as of 29 Nov 2025 and flood-control registry snapshot of 4 Aug 2025 (ICARE 2026 official dataset). Contract ID, work type, fiscal year and contract value only; no contractor, official or payment status is shown. Part of the FY2022-24 gap may reflect registry scope or timing.</p>
          </article>
        )}
      </div>
    </div>
  );
  return createPortal(sheet, document.body);
}
