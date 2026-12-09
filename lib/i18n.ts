export type Lang = "en" | "fil";

const dict = {
  hero_for: {
    en: "Built for COA, DILG and DPWH reviewers deciding where to look first. A person decides; the tool only points.",
    fil: "Para sa mga tagasuri ng COA, DILG at DPWH na nagpapasya kung saan unang titingin. Tao ang nagpapasya; nagtuturo lamang ang tool.",
  },
  nav_review: { en: "Review list", fil: "Listahan ng susuriin" },
  tri_for: { en: "For COA, DILG and DPWH reviewers deciding where to look first", fil: "Para sa mga tagasuri ng COA, DILG at DPWH na nagpapasya kung saan unang titingin" },
  tri_title: { en: "Provinces to review first", fil: "Mga lalawigang dapat unang suriin" },
  tri_sub: {
    en: "Two findings drive this list: disaster money (LDRRMF) reported as unspent, and completed works missing from the public registry. A person reviews every case. The tool only points.",
    fil: "Dalawang natuklasan ang batayan ng listahan: pondong pang-sakuna (LDRRMF) na iniulat na hindi nagastos, at mga natapos na gawain na wala sa pampublikong rehistro. Isang tao ang susuri sa bawat kaso. Nagtuturo lamang ang tool.",
  },
  tri_g1: { en: "Both lead findings", fil: "Parehong pangunahing natuklasan" },
  tri_g2: { en: "One lead finding plus contractor concentration", fil: "Isang pangunahing natuklasan at konsentrasyon ng kontratista" },
  tri_c: { en: "Spend rate", fil: "Rate ng paggasta" },
  tri_a: { en: "Registry gap", fil: "Registry gap" },
  tri_b: { en: "concentration", fil: "konsentrasyon" },
  tri_audit: { en: "Audit trail", fil: "Audit trail" },
  tri_note: {
    en: "Alphabetical within each group, not ranked. Thresholds are the worst quartile, so about a quarter of provinces are flagged by construction. All 73 provinces:",
    fil: "Ayon sa alpabeto sa loob ng bawat grupo, hindi nirarangkada. Ang mga threshold ay ang pinakamasamang quartile, kaya halos isang-kapat ng mga lalawigan ay naka-flag ayon sa disenyo. Lahat ng 73 lalawigan:",
  },
  map_def: {
    en: "Map definition: 20,577 DPWH flood-control contracts (awarded status, FY2021-25, valid coordinates) from the ICARE 2026 dataset. The public flood-control registry lists 9,855 records from an earlier snapshot (4 Aug 2025). Comparing the two is the registry-gap check, not a dispute over the count.",
    fil: "Kahulugan ng mapa: 20,577 kontrata ng DPWH sa flood control (iginawad, FY2021-25, may wastong coordinates) mula sa ICARE 2026 dataset. Ang pampublikong rehistro ng flood-control ay may 9,855 talaan mula sa naunang snapshot (4 Ago 2025). Ang paghahambing ng dalawa ang registry-gap check, hindi pagtatalo sa bilang.",
  },
  nav_map: { en: "Map", fil: "Mapa" },
  nav_prov: { en: "Provinces", fil: "Mga Lalawigan" },
  nav_read: { en: "How to read this", fil: "Paano basahin" },
  tagline: { en: "Flood-Control Accountability and Readiness Monitor", fil: "Bantay sa Pondo at Proyektong Kontra-Baha" },
  thesis: {
    en: "The state cannot be held accountable for money it does not spend, or works it does not record.",
    fil: "Hindi natin mababantayan ang perang hindi nagagastos, o ang mga proyektong hindi naitatala.",
  },
  stat1_t: { en: "Disaster money appropriated but not reported as spent", fil: "Pondong pang-sakuna na inilaan pero hindi iniulat na nagastos" },
  stat1_s: { en: "LDRRMF, 73 provinces, FY2021-25", fil: "LDRRMF, 73 lalawigan, FY2021-25" },
  stat2_t: { en: "Completed flood-control contracts missing from the public registry", fil: "Natapos na kontrata kontra-baha na wala sa pampublikong talaan" },
  stat2_s: { en: "Listed by the DPWH portal as awarded and completed, FY2022-24", fil: "Nakalista sa DPWH portal bilang igawad at natapos, FY2022-24" },
  disclaimer: {
    en: "Flags are review-priority, decision-support indicators for provinces. They are not findings of wrongdoing, and nobody is accused of anything.",
    fil: "Ang mga flag ay indikasyon ng prayoridad sa pagsusuri para sa mga lalawigan. Hindi ito paratang ng katiwalian o pagkakamali ng sinuman.",
  },
  map_title: { en: "Explore flood-control works across the country", fil: "Tuklasin ang mga proyektong kontra-baha sa buong bansa" },
  map_sub: {
    en: "Each dot is one flood-control contract (FY2021-25) as published. There is no risk marker on any single project; review-priority flags exist only at province level.",
    fil: "Bawat tuldok ay isang kontrata kontra-baha (FY2021-25) ayon sa nakalathala. Walang marka ng panganib sa alinmang proyekto; sa antas ng lalawigan lamang may flag.",
  },

  color_by: { en: "Colour dots by", fil: "Kulay ng tuldok ayon sa" },
  by_year: { en: "Fiscal year", fil: "Taon" },
  by_type: { en: "Type of work", fil: "Uri ng gawa" },
  show_prov: { en: "Show province markers", fil: "Ipakita ang mga lalawigan" },
  reset: { en: "Reset view", fil: "I-reset ang view" },
  years: { en: "Fiscal years", fil: "Mga taon" },
  hint: { en: "Drag to pan, scroll to zoom, click a dot or a ring for details.", fil: "I-drag para gumalaw, i-scroll para mag-zoom, pindutin ang tuldok o bilog para sa detalye." },
  pick_title: { en: "Start here", fil: "Magsimula dito" },
  pick_c: { en: "Show provinces with the most unspent disaster money", fil: "Ipakita ang mga lalawigang may pinakamalaking hindi nagastos na pondo" },
  pick_a: { en: "Show provinces with the largest registry gaps", fil: "Ipakita ang mga lalawigang may pinakamalaking puwang sa talaan" },
  pick_multi: { en: "Show provinces with 2 or more flags", fil: "Ipakita ang mga lalawigang may 2 o higit pang flag" },
  prov_title: { en: "Province triage board", fil: "Talaan ng mga lalawigan" },
  read_title: { en: "How to read this, and what it cannot tell you", fil: "Paano basahin ito, at ang hindi nito masasabi" },
  legend_flags: { en: "Province markers: number of review-priority flags", fil: "Marka ng lalawigan: bilang ng flag sa pagsusuri" },
  project: { en: "Published record", fil: "Nakatalang proyekto" },
  value: { en: "Contract value", fil: "Halaga ng kontrata" },
  status: { en: "Status", fil: "Katayuan" },
  fy: { en: "Fiscal year", fil: "Taon" },
  source: { en: "Source: DPWH Transparency Portal via BetterGov.PH (CC0), ICARE 2026 dataset.", fil: "Pinagmulan: DPWH Transparency Portal via BetterGov.PH (CC0), ICARE 2026 dataset." },
  proj_note: {
    en: "This card shows the published record only. It says nothing about quality, cost fairness or who built it.",
    fil: "Ito ay nakatalang datos lamang. Wala itong sinasabi tungkol sa kalidad, presyo, o kung sino ang gumawa.",
  },
  province_stats: { en: "Flood-control contracts on the map in this province", fil: "Mga kontrata kontra-baha sa mapa sa lalawigang ito" },
  flags0: { en: "No flags", fil: "Walang flag" },
  ov_title: { en: "Human review step", fil: "Hakbang ng pagsusuri ng tao" },
  ov_1: {
    en: "This tool only sorts provinces for review. It does not find or decide anything.",
    fil: "Pinag-uuri lamang ng tool na ito ang mga lalawigan para suriin. Wala itong natutuklasan o pinagpapasyahan.",
  },
  ov_2: {
    en: "A designated review office (for example COA, DILG or DPWH) opens this audit trail and checks each flag against the source records.",
    fil: "Ang itinalagang tanggapan sa pagsusuri (halimbawa COA, DILG o DPWH) ang magbubukas ng audit trail na ito at magsusuri sa bawat flag laban sa mga orihinal na talaan.",
  },
  ov_3: {
    en: "That office asks the province for context first: disaster events, funds carried over, or a registry that has not caught up. Only its own review can produce a finding.",
    fil: "Itatanong muna ng tanggapang iyon sa lalawigan ang konteksto: mga sakuna, pondong inilipat sa susunod na taon, o talaang hindi pa napapanahon. Ang sarili nitong pagsusuri lamang ang makabubuo ng natuklasan.",
  },
  src_map: {
    en: "Source: ICARE 2026 Policy Hackathon official dataset. Dots: BetterGov.PH DPWH contracts, flood control and drainage, FY2021-25. Province markers: BLGF LDRRMF FY2021-25 and DPWH flood-control registry FY2022-24. Land outline: Natural Earth (public domain).",
    fil: "Pinagmulan: opisyal na dataset ng ICARE 2026 Policy Hackathon. Mga tuldok: kontrata ng DPWH mula sa BetterGov.PH, kontra-baha at drainage, FY2021-25. Mga marka ng lalawigan: BLGF LDRRMF FY2021-25 at rehistro ng kontra-baha ng DPWH FY2022-24. Balangkas ng lupa: Natural Earth (public domain).",
  },
  qrf_note: {
    en: "30% of the LDRRMF is the Quick Response Fund, usable only after a declared state of calamity (JMC 2013-1 Sec. 6.3), so some unspent money is by design. Flags rank provinces against each other; they do not say money was wasted or unneeded.",
    fil: "Ang 30% ng LDRRMF ay ang Quick Response Fund, magagamit lamang matapos ideklara ang state of calamity (JMC 2013-1 Sek. 6.3), kaya ang ilang hindi nagastos na pondo ay sadya. Inihahambing ng mga flag ang mga lalawigan sa isa't isa; hindi nito sinasabing nasayang o hindi kailangan ang pera.",
  },
  spent_def: {
    en: "Spent means expenditure reported to BLGF, not obligations, which this data does not show.",
    fil: "Ang \"nagastos\" ay ang gastusing iniulat sa BLGF, hindi ang mga obligasyon, na hindi makikita sa datos na ito.",
  },
  cov_scope2: {
    en: "Covers works DPWH implements; flood works LGUs implement themselves with the LDRRMF are outside this registry.",
    fil: "Sakop ang mga gawaing ipinatutupad ng DPWH; ang mga gawaing pang-baha na ipinatutupad mismo ng LGU gamit ang LDRRMF ay wala sa rehistrong ito.",
  },
  cov_scope: {
    en: "The dataset does not document what the registry is meant to cover, so part of this gap may be a difference in scope rather than an omission.",
    fil: "Hindi nakasaad sa dataset kung ano ang dapat saklawin ng talaan, kaya maaaring bahagi ng puwang na ito ay pagkakaiba ng saklaw at hindi pagkukulang.",
  },
  tr_title: { en: "Spend-rate trend (context, not a flag)", fil: "Takbo ng paggasta (konteksto, hindi flag)" },
  tr_sub: {
    en: "LDRRMF spend rate by fiscal year. Direction of travel from five annual observations, not a forecast.",
    fil: "Rate ng paggasta ng LDRRMF kada taon ng badyet. Direksyon ng galaw mula sa limang taunang datos, hindi hula sa hinaharap.",
  },
  tr_improving: { en: "Improving: spending more of its disaster fund", fil: "Bumubuti: mas malaking bahagi ng pondo ang nagagastos" },
  tr_deteriorating: { en: "Deteriorating: spending less of its disaster fund", fil: "Lumalala: mas maliit na bahagi ng pondo ang nagagastos" },
  tr_none: { en: "No clear change", fil: "Walang malinaw na pagbabago" },
  tr_insufficient: { en: "Not enough data", fil: "Kulang ang datos" },
  tr_break: {
    en: "FY2021 comes before the 2022 revenue-base change (Mandanas-Garcia), so it is shown for context only and left out of the direction.",
    fil: "Nauna ang FY2021 sa pagbabago ng batayan ng kita noong 2022 (Mandanas-Garcia), kaya ipinapakita lamang ito bilang konteksto at hindi isinama sa direksyon.",
  },
  tr_used: {
    en: "Improving means more of the fund is being spent, not that it was spent well.",
    fil: "Ang Bumubuti ay nangangahulugang mas malaking bahagi ng pondo ang nagagastos, hindi na maayos itong nagastos.",
  },
  tr_caveat: {
    en: "No trend is shown for the registry gap, because the registry lags in recent years.",
    fil: "Walang trend para sa registry gap dahil huli ang talaan sa mga pinakabagong taon.",
  },
  tr_rel: { en: "Compared with the national change", fil: "Kumpara sa pambansang pagbabago" },
  tr_rel_note: {
    en: "Positive means the province moved more than the country did; near zero means it tracked the national drift. Supporting information only: the label above does not use it.",
    fil: "Positibo ang ibig sabihin ay mas malaki ang galaw ng lalawigan kaysa sa bansa; malapit sa zero ay sumabay ito sa pambansang galaw. Pansuportang impormasyon lamang: hindi ito ginagamit ng label sa itaas.",
  },
  tr_ctx: { en: "context", fil: "konteksto" },
  tr_base: { en: "baseline", fil: "batayan" },
  tr_recent: { en: "recent", fil: "kamakailan" },
  vintage: {
    en: "Data vintage: DPWH contract status as of 29 Nov 2025; flood-control registry snapshot of 4 Aug 2025; LDRRMF FY2018-25. All from the official ICARE 2026 dataset. A dated snapshot, not a live feed.",
    fil: "Petsa ng datos: katayuan ng kontrata ng DPWH noong 29 Nob 2025; snapshot ng talaan ng kontra-baha noong 4 Ago 2025; LDRRMF FY2018-25. Lahat mula sa opisyal na dataset ng ICARE 2026. Naka-petsang snapshot ito, hindi live na feed.",
  },
  fig_map: { en: "Figure 1", fil: "Figure 1" },
  dot_unit: { en: "One dot = one contract, placed at its published coordinates.", fil: "Isang tuldok = isang kontrata, nasa nakatalang koordinado nito." },
} as const;

export type Key = keyof typeof dict;
export const tr = (lang: Lang, k: Key): string => dict[k][lang] ?? dict[k].en;
