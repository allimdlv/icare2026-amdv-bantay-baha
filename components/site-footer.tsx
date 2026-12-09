"use client";
import { ParolaMark } from "@/components/brand";

import type { Lang } from "@/lib/i18n";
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
    <footer className="border-t border-white/10 bg-slate-950 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-8 text-sm">
        <p className="flex items-center gap-2 font-bold uppercase tracking-[0.18em] text-white">
          <ParolaMark /> Parola
          <span className="ml-2 font-normal normal-case tracking-normal text-slate-500">Team AMDV · v{pkg.version} · MIT</span>
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-white">{label}</a>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 text-xs leading-relaxed text-slate-500">
          <p>{t("sources")}: ICARE 2026 official dataset (BLGF LDRRMF; DPWH via BetterGov.PH, CC0) · Land outline: Natural Earth (public domain) · {t("local")}; {t("noext").toLowerCase()}.</p>
          <p>{t("disclaimer")}</p>
        </div>
      </div>
    </footer>
  );
}
