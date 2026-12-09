"use client";

import { php } from "@/lib/utils";
import { tr, type Lang } from "@/lib/i18n";
import { totals } from "@/lib/data";

export function Hero({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const flagLabels = ["no flags", "1 flag", "2 flags", "all 3 flags"];
  return (
    <header className="relative overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(251,191,36,0.12),transparent_50%)]" />
      <nav className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 text-sm">
          <span className="flex items-center gap-2 font-bold tracking-tight">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-cyan-400" /> Bantay-Baha
          </span>
          <div className="flex items-center gap-5 text-slate-300">
            <a href="#triage" className="hover:text-white">{tr(lang, "nav_review")}</a>
            <a href="#map" className="hover:text-white">{tr(lang, "nav_map")}</a>
            <a href="#provinces" className="hover:text-white">{tr(lang, "nav_prov")}</a>
            <a href="#read" className="hover:text-white">{tr(lang, "nav_read")}</a>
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

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">ICARE 2026 Policy Hackathon · Decision-support prototype</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Bantay-Baha
          <span className="block text-xl font-semibold text-slate-300 md:text-2xl">{tr(lang, "tagline")}</span>
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-200">{tr(lang, "thesis")}</p>
        <p className="mt-2 max-w-3xl text-sm text-cyan-200">{tr(lang, "hero_for")}</p>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <Stat badge="Pillar C" title={tr(lang, "stat1_t")} sub={tr(lang, "stat1_s")} value={php(totals.unspent)} />
          <Stat badge="Pillar A" title={tr(lang, "stat2_t")} sub={tr(lang, "stat2_s")} value={php(totals.missing)} />
        </div>

        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {totals.byFlagCount.map((n, k) => (
            <span key={k} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-slate-200">
              <strong className="mr-1 text-white">{n}</strong>provinces with {flagLabels[k]}
            </span>
          ))}
          <span className="rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1.5 text-amber-100">
            <strong className="mr-1 text-white">{totals.both_A_C}</strong>carry both lead flags
          </span>
        </div>

        <p className="mt-3 max-w-4xl text-xs text-slate-400">{tr(lang, "disclaimer")}</p>
        <a href="#triage" className="mt-4 inline-block rounded-full bg-cyan-400 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300">
          {tr(lang, "tri_title")} ↓
        </a>
      </div>
    </header>
  );
}

function Stat({ badge, title, sub, value }: { badge: string; title: string; sub: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
      <span className="rounded-md bg-amber-300/20 px-2 py-0.5 text-[11px] font-semibold text-amber-200">Lead indicator · {badge}</span>
      <p className="mt-3 text-sm font-semibold text-slate-100">{title}</p>
      <p className="text-xs text-slate-400">{sub}</p>
      <p className="mt-1 text-4xl font-extrabold tabular-nums text-white">{value}</p>
      <p className="mt-1 text-[11px] text-slate-500">Source: ICARE 2026 official dataset (BLGF LDRRMF; BetterGov.PH DPWH). Sum over 73 scored provinces.</p>
    </div>
  );
}
