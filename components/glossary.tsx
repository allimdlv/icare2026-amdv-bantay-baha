"use client";

import type { Lang } from "@/lib/i18n";

const TERMS: { term: string; en: string; fil: string }[] = [
  {
    term: "LDRRMF",
    en: "Local Disaster Risk Reduction and Management Fund. Money each local government sets aside every year for disaster preparedness and response (RA 10121).",
    fil: "Local Disaster Risk Reduction and Management Fund. Perang inilalaan ng bawat lokal na pamahalaan taon-taon para sa paghahanda at pagtugon sa sakuna (RA 10121).",
  },
  {
    term: "Quick Response Fund (QRF)",
    en: "30% of the LDRRMF, kept for immediate relief and usable only after a declared state of calamity. A low spend rate can simply mean no calamity was declared.",
    fil: "30% ng LDRRMF na nakalaan para sa agarang tulong at magagamit lamang matapos ideklara ang state of calamity. Ang mababang gastos ay maaaring nangangahulugang walang idineklarang calamity.",
  },
  {
    term: "Spend rate",
    en: "Expenditure reported to BLGF (not obligations) divided by money appropriated, shown as a percentage. Flag C fires at or below the published threshold.",
    fil: "Perang nagastos hinati sa perang inilaan, ipinapakita bilang porsyento. Lumilitaw ang Flag C kapag nasa o mas mababa sa nakalathalang hangganan.",
  },
  {
    term: "Public flood-control registry",
    en: "The public list of flood-control projects published in the BetterGov.PH flood-control dataset. The dataset does not say exactly what it is meant to cover.",
    fil: "Ang pampublikong listahan ng mga proyektong kontra-baha sa dataset ng BetterGov.PH. Hindi nakasaad sa dataset kung ano talaga ang dapat nitong saklawin.",
  },
  {
    term: "Registry gap",
    en: "Share of completed flood-control contract value (FY2022-24) that the DPWH portal lists but the public registry does not. Flag A fires at or above the threshold.",
    fil: "Bahagi ng halaga ng natapos na kontrata kontra-baha (FY2022-24) na nasa DPWH portal pero wala sa pampublikong talaan. Lumilitaw ang Flag A kapag nasa o higit sa hangganan.",
  },
  {
    term: "HHI (concentration)",
    en: "Herfindahl-Hirschman Index, from 0 to 10,000. Higher means a province's flood-control contract value is spread over fewer suppliers. Supporting flag B only; no supplier is named.",
    fil: "Herfindahl-Hirschman Index, mula 0 hanggang 10,000. Mas mataas ang halaga kapag kakaunti ang mga supplier sa kontrata ng lalawigan. Pansuportang Flag B lamang; walang supplier na pinangalanan.",
  },
  {
    term: "Review-priority flag",
    en: "A signal that a province is worth a closer look first. It is not a finding of wrongdoing, and a person always decides what happens next.",
    fil: "Hudyat na dapat unang tingnan ang isang lalawigan. Hindi ito paratang ng pagkakamali, at tao ang laging magpapasya sa susunod na hakbang.",
  },
  {
    term: "Audit trail",
    en: "The panel that shows each rule, the province's actual value and the published threshold, so anyone can check why a flag fired.",
    fil: "Ang panel na nagpapakita ng bawat patakaran, ng aktwal na halaga ng lalawigan at ng nakalathalang hangganan, para masuri ng sinuman kung bakit lumitaw ang flag.",
  },
  {
    term: "Fiscal year (FY)",
    en: "The government's budget year. FY2024 means the budget year 2024.",
    fil: "Taon ng badyet ng pamahalaan. Ang FY2024 ay ang taon ng badyet na 2024.",
  },
];

export function Glossary({ lang }: { lang: Lang }) {
  return (
    <section id="glossary" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-bold tracking-tight">{lang === "en" ? "Glossary" : "Talahulugan"}</h2>
        <p className="mt-1 text-sm text-slate-500">
          {lang === "en" ? "Plain-language meanings of the terms used on this board." : "Simpleng kahulugan ng mga salitang ginamit sa board na ito."}
        </p>
        <dl className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {TERMS.map((t) => (
            <div key={t.term} className="border-l-2 border-cyan-500 pl-3">
              <dt className="text-sm font-semibold text-slate-900">{t.term}</dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-slate-600">{t[lang]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
