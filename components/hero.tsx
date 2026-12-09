"use client";
import { ParolaLockup } from "@/components/brand";

import { php } from "@/lib/utils";
import { tr, type Lang } from "@/lib/i18n";
import { totals } from "@/lib/data";

export function Hero({ lang, setLang, view = "review", setView }: { lang: Lang; setLang: (l: Lang) => void; view?: "review" | "insights"; setView?: (v: "review" | "insights") => void }) {
  const go = (id: string) => (e: React.MouseEvent) => {
    if (view === "insights" && setView) { e.preventDefault(); setView("review"); setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60); }
  };
  const flagLabels = ["no flags", "1 flag", "2 flags", "3 flags"];
  return (
    <header className="relative overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(251,191,36,0.12),transparent_50%)]" />
      <nav className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 text-sm">
          <ParolaLockup className="text-base" />
          <div className="flex items-center gap-5 text-slate-300">
            <a href="#triage" onClick={go("triage")} className="hover:text-white">{tr(lang, "nav_review")}</a>
            <button type="button" onClick={() => { setView?.(view === "insights" ? "review" : "insights"); window.scrollTo({ top: 0 }); }} className={view === "insights" ? "font-semibold text-white" : "hover:text-white"}>Insights</button>
            <a href="#map" onClick={go("map")} className="hover:text-white">{tr(lang, "nav_map")}</a>
            <a href="#provinces" onClick={go("provinces")} className="hover:text-white">{tr(lang, "nav_prov")}</a>
            <a href="#read" onClick={go("read")} className="hover:text-white">{tr(lang, "nav_read")}</a>
            <div className="flex overflow-hidden rounded-md border border-white/20 text-xs" role="group" aria-label="Language">
              {(["en", "fil"] as const).map((l) => (
                <button key={l} type="button" onClick={() => setLang(l)} className={l === lang ? "bg-white px-2.5 py-1 font-semibold text-slate-900" : "px-2.5 py-1 hover:bg-white/10"}>
                  {l === "en" ? "EN" : "FIL"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-12">
        <h1 className="text-3xl font-bold leading-tight tracking-tight">{tr(lang, "thesis")}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">{tr(lang, "hero_for")}</p>

        <div className="mt-10 grid border-y border-white/15 md:grid-cols-2 md:divide-x md:divide-white/15">
          <Stat badge="Pillar C" title={tr(lang, "stat1_t")} sub={tr(lang, "stat1_s")} value={php(totals.unspent)} />
          <Stat badge="Pillar A" title={tr(lang, "stat2_t")} sub={tr(lang, "stat2_s")} value={php(totals.missing)} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
          <p className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-sm text-slate-400">
            {totals.byFlagCount.map((n, k) => (
              <span key={k} className="whitespace-nowrap"><strong className="mr-1 text-lg font-semibold tabular-nums text-white">{n}</strong>{flagLabels[k]}</span>
            ))}
            <span className="whitespace-nowrap text-amber-200"><strong className="mr-1 text-lg font-semibold tabular-nums">{totals.both_A_C}</strong>both lead flags</span>
          </p>
          <a href="#triage" className="inline-block rounded-full bg-cyan-400 px-7 py-3 text-base font-bold text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300">
            {tr(lang, "tri_title")} ↓
          </a>
        </div>
      </div>
    </header>
  );
}

function Stat({ title, value }: { badge: string; title: string; sub: string; value: string }) {
  return (
    <div className="py-7 md:px-8 md:first:pl-0 md:last:pr-0">
      <p className="text-sm font-medium text-slate-300">{title}</p>
      <p className="mt-2 text-6xl font-extrabold leading-none tracking-tight tabular-nums text-white">{value}</p>
      <p className="mt-3 text-[11px] text-slate-500" title="ICARE 2026 official dataset (BLGF LDRRMF; BetterGov.PH DPWH). Sum over 73 scored provinces.">Source: ICARE 2026 dataset · 73 provinces</p>
    </div>
  );
}
