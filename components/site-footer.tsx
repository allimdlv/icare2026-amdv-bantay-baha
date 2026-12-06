"use client";

import type { Lang } from "@/lib/i18n";
import { totals } from "@/lib/data";
import pkg from "@/package.json";

const T = {
  about: { en: "About and resources", fil: "Tungkol at mga sanggunian" },
  sources: { en: "Data sources", fil: "Mga pinagmulan ng datos" },
  status: { en: "System status", fil: "Katayuan ng sistema" },
  proto: { en: "Decision-support prototype for the ICARE 2026 Policy Hackathon, Professional Track.", fil: "Prototype na decision-support para sa ICARE 2026 Policy Hackathon, Professional Track." },
  desc: { en: "Flood-Control Accountability and Readiness Monitor", fil: "Bantay sa Pondo at Proyektong Kontra-Baha" },
  local: { en: "Data bundled with this app", fil: "Kasama sa app ang datos" },
  noext: { en: "Nothing sent to any external service", fil: "Walang ipinapadala sa anumang panlabas na serbisyo" },
  disclaimer: {
    en: "Independent prototype. Not affiliated with, or endorsed by, any government agency. Flags are review-priority indicators, not findings of wrongdoing.",
    fil: "Independiyenteng prototype. Walang kaugnayan o pag-endorso mula sa anumang ahensya ng pamahalaan. Ang mga flag ay indikasyon ng prayoridad sa pagsusuri, hindi paratang ng pagkakamali.",
  },
} as const;

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = (k: keyof typeof T) => T[k][lang];
  const links = [
    ["#map", lang === "en" ? "Map" : "Mapa"],
    ["#provinces", lang === "en" ? "Province board" : "Talaan ng mga lalawigan"],
    ["#read", lang === "en" ? "Methodology and caveats" : "Pamamaraan at mga paalala"],
    ["#glossary", lang === "en" ? "Glossary" : "Talahulugan"],
  ];
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white">
            <span className="inline-block h-3 w-3 rounded-full bg-cyan-400" /> Bantay-Baha
          </p>
          <p className="mt-2 text-base text-slate-200">{t("desc")}</p>
          <p className="mt-1 text-xs text-slate-400">{t("proto")}</p>
          <p className="mt-1 text-xs text-slate-500">Team AMDV · Allianne Matthew Dela Vega</p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{t("about")}</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {links.map(([href, label]) => (
              <li key={href}><a href={href} className="hover:text-white">{label}</a></li>
            ))}
          </ul>
          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">{t("sources")}</p>
          <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
            <li>ICARE 2026 Policy Hackathon official dataset</li>
            <li>BLGF LGU fiscal data (LDRRMF), FY2018-25</li>
            <li>DPWH Transparency Portal via BetterGov.PH (CC0), FY2021-25</li>
            <li>Land outline: Made with Natural Earth (public domain)</li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{t("status")}</p>
          <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3 font-mono text-xs">
            <p className="flex items-center gap-2 text-emerald-300"><span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />{t("local")}</p>
            <p className="mt-2 text-slate-400">{totals.count} provinces · FY2021-25</p>
            <p className="text-slate-400">{t("noext")}</p>
            <p className="mt-2 text-slate-500">v{pkg.version} · MIT</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 text-[11px] leading-relaxed text-slate-500">
          <p>{t("disclaimer")}</p>
          <p>
            Sources and wording: &quot;missing from the registry&quot; means a contract the DPWH portal lists as awarded and completed has no matching entry in the public
            flood-control registry. It does not mean the work was not done or that money was misused. Payment status is not available in the feed. The only request
            this app makes is for its own data file from the local server.
          </p>
        </div>
      </div>
    </footer>
  );
}
