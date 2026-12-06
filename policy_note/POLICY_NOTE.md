# Close the Five-Year Clock: Make Disaster-Fund Execution and Flood-Control Records Publicly Visible

*AMDV | Track: Professional*

## Executive Summary

The state cannot be held accountable for money it does not spend, or for projects it does not record. Using the official ICARE 2026 dataset, Bantay-Baha, an offline decision support system (DSS), triages 73 Philippine provinces on three published rules. Across them, PHP 115.6 billion of Local Disaster Risk Reduction and Management Fund (LDRRMF) money appropriated in FY2021-25 is not reported as spent, and PHP 77.4 billion of flood-control contracts that the DPWH portal lists as awarded and completed in FY2022-24 are missing from the public flood-control registry. These are transparency and data-integrity gaps, not allegations. We recommend seven steps that use existing mandates and that we expect to need no new law, led by making visible the five-year clock that Republic Act No. 10121, Section 21 already places on idle LDRRMF balances. Every flag is a review priority for a human reviewer, never a verdict.

## 1. Background

Two kinds of public-finance failure leave no paper trail and escape ordinary oversight. The first is money that is not spent. RA 10121 requires each local government unit (LGU) to set aside at least 5% of estimated regular-source revenue as its LDRRM Fund, 30% of which is the Quick Response Fund (QRF). Unexpended amounts accrue to a special trust fund usable for disaster risk reduction and management for five years, after which any amount not fully utilized reverts to the general fund (Republic of the Philippines, 2010, Sec. 21). The law therefore anticipated idle disaster money and set a clock on it. What it did not create is a routine, published way to see which LGUs are running that clock down.

The second failure is projects that are not recorded. The Department of Public Works and Highways (DPWH) publishes a flood-control project registry so that the public can see what is being built and where. Where completed contracts are missing from that registry, auditors, legislators and citizens cannot ask the next question.

Context matters. Following Mandanas v. Ochoa and Garcia v. Ochoa (2018) and Executive Order No. 138 (2021), LGU shares of national taxes were enlarged from FY2022 and renamed the National Tax Allotment. LDRRMF appropriations rose with them (from PHP 36.6 billion in FY2021 to PHP 59.2 billion in FY2022), raising both the stakes and the capacity burden of spending the money well.

## 2. Data & Methodology

All analytical data comes from the official ICARE 2026 dataset. One supplemental public-domain dataset is used, a Natural Earth land outline drawn only as a decorative map backdrop and used in no score, flag or figure. Vintage: DPWH contract status is as of 29 November 2025, the flood-control registry is a snapshot of 4 August 2025, and LDRRMF covers FY2018-25 (FY2025 preliminary). We used the Bureau of Local Government Finance (BLGF) LDRRMF and Statement of Receipts and Expenditures (SRE) panels, and the BetterGov.PH DPWH contracts file and flood-control registry. Contracts were joined to the registry on contract ID (every registry ID exists in the contracts file; matched costs agree at PHP 538.0 billion against PHP 542.6 billion). LDRRMF was joined to SRE by normalized province and LGU name (97.4% matched). Provinces were reconciled through a crosswalk of about ten rows. NCR districts, cities and DPWH regional offices were excluded. A province is scored if it has at least 15 completed and 20 total flood-control contracts and at least 3 LGUs with LDRRMF data, which leaves 73 provinces.

Three independent flags, each set at the worst quartile of the 73 scored provinces, are published in methodology.json and displayed in the tool: Flag A (registry gap, FY2022-24), Flag B (contractor concentration, measured by the Herfindahl-Hirschman Index, FY2021-25) and Flag C (unspent LDRRMF, FY2021-25). We report three flags rather than one index because the three are essentially uncorrelated (Spearman rho between -0.09 and 0.08); a blended score would imply a hidden risk factor the data does not show. Flag B is a supporting flag only, because concentration can reflect small local markets.

Direction of travel (context, not a flag). Each province's audit trail also shows how its LDRRMF spend rate moved across FY2021-25. The published rule compares the mean spend rate in FY2024-25 with the mean in FY2022-23: a rise of at least 10 percentage points is Improving, a fall of at least 10 is Deteriorating, and anything between is No clear change. Ten points was chosen because the median year-to-year swing in a province's spend rate is about 8 points. FY2021 is drawn but excluded from the comparison, because the 2022 Mandanas-Garcia ruling changed the revenue base. The national rate is shown beside every province, since much apparent improvement is the whole country moving. The panel also shows the province's change minus the national change, as supporting information only: it is not used for the label, which comes from the ten-point rule alone. Each bar is marked as context (FY2021), baseline (FY2022-23) or recent (FY2024-25). It is a direction of travel over five annual observations, not a forecast and not a flag, and "improving" means a province spends more of its fund, not that it spends it well. The data is annual and the latest full year is FY2025, so nothing here is real-time.

Limitations, stated plainly. (1) Registry coverage was 90% in FY2022, 89% in FY2023, 70% in FY2024 and only 5% in FY2025; the FY2025 gap reflects registry lag, not a failure, so Flag A uses FY2022-24 only. Data vintage explains part of it: the registry is a snapshot dated 4 August 2025, about four months before the contracts snapshot of 29 November 2025, so works completed in between cannot appear in it (about 32% of FY2025 completed value, by contract completion date). That is not the whole FY2025 gap, since contracts completed before the registry date still show only about 8% coverage, and it does not explain FY2022-24: only 20 of the 1,387 completed contracts missing from the registry in those years (about PHP 1.5 billion of the PHP 77.4 billion) were completed after the registry snapshot, so the PHP 77.4 billion figure is essentially unaffected. Figures cover the 73 scored provinces and are reproducible from the repository (pipeline/04_registry_vintage.py); the national total of about PHP 121 billion also counts roughly PHP 43 billion in NCR, cities and regional or cluster offices, which the scoring excludes. (2) The DPWH feed reports zero amount paid on every row, so payment status is unknowable and no statement is made about it. (3) The dataset has no hazard, damage or outcome data, so idle Quick Response Fund money cannot be told apart from a province that had no disaster, and we show idle money, not worse disaster outcomes: the data cannot show that idle LDRRMF caused harm. (4) Quartile thresholds are relative, so about a quarter of provinces are flagged by construction; this is deliberate, because the law sets no numeric execution standard and a triage tool answers where to look first. (5) "Unspent" means appropriated but not reported as spent in the SRE; carry-over is lawful. (6) We assume the registry is meant to cover every completed flood-control contract, but the dataset does not document its scope, so part of the Flag A gap may be a difference in scope rather than omission; this is the first question to put to DPWH. (7) Data traps handled: SRE values from FY2018 are in pesos despite an "In Php Million" header; the registry's own coordinates are unusable, so contract-file coordinates are used; and the 2022 Mandanas-Garcia transition is a structural break.

The map's national land outline is decorative only: it takes no clicks, carries no labels or fields, and plays no part in attributing a project to a province, which is done from the contracts-file coordinates. It has no internal province borders because the available province geometry is out of date against our 73 provinces (it omits Davao Occidental and still names Compostela Valley).

Ethics and privacy. Every committed data file is aggregate or record-level public data reduced to work type, place, fiscal year, status and value. No contractor, official or individual is named anywhere. Free-text project titles were deliberately dropped because some name people. Findings are structural and exploratory.

## 3. Key Empirical Findings

Disaster money sits idle, and the registry is incomplete. Table 1 gives the headline figures. Figure 1 shows that LGUs reported spending between 41% and 53% of what they appropriated in every year, and Figure 2 shows that the registry's coverage of completed flood-control work fell from about 90% to 70% between FY2022 and FY2024.

**Table 1: Headline findings, 73 scored provinces unless stated**

| Indicator | Value | Window |
|---|---|---|
| LDRRMF appropriated | PHP 214.3 billion | FY2021-25 |
| LDRRMF reported spent | PHP 98.7 billion (46%) | FY2021-25 |
| LDRRMF not reported as spent | PHP 115.6 billion | FY2021-25 |
| Completed flood-control contract value | PHP 437.6 billion | FY2022-24 |
| Completed value missing from the registry | PHP 77.4 billion (17.7%) | FY2022-24 |
| All LGUs nationally: LDRRMF appropriated and spent | PHP 60.1 billion and PHP 30.1 billion (50%) | FY2025 |
| All LGUs nationally: QRF appropriated and spent | PHP 18.0 billion and PHP 6.3 billion (35%) | FY2025 |
| LGUs spending under 25% of appropriation in 3 or more of 5 years | 159 of 1,766 | FY2021-25 |

Note: "Not reported as spent" is appropriation minus expenditure reported in the SRE, and carry-over to the special trust fund is lawful. "Missing from the registry" means listed by the DPWH portal as awarded and completed but absent from the public flood-control registry; it says nothing about payment. FY2025 BLGF figures are preliminary. Source: BLGF and BetterGov.PH data in the ICARE 2026 official dataset; author calculations.

![Figure 1: LDRRMF appropriated and reported spent, all LGUs, FY2021-25](figures/fig1_ldrrmf_appropriated_vs_spent.png)

**Figure 1: LDRRMF appropriated and reported spent, all LGUs, FY2021-25**  
Note: Labels are PHP billion; percentages are spend rates. FY2025 is preliminary.

![Figure 2: Share of completed flood-control contract value found in the public registry](figures/fig2_registry_coverage_by_year.png)

**Figure 2: Share of completed flood-control contract value found in the public registry**  
Note: Flag A uses FY2022-24 only. FY2025 reflects registry lag, not a failure.

Direction of travel is mostly flat, and the country moved as a whole. On the spend-rate rule, 20 provinces are Improving, 49 show No clear change and 4 are Deteriorating; the national spend rate rose 8.4 points, from 42.7% to 51.0%, over the same comparison, so most apparent improvement is a national shift, and "Improving" means spending more, not spending well.

Flags are independent and mostly isolated. Table 2 sets out the rules. Each flag fires for 19 of 73 provinces; Figure 3 shows that 28 provinces carry no flag, 34 carry one, 10 carry two and 1 carries all three, and Figure 4 shows where the recorded flood-control works sit. Only five provinces carry both the registry-gap flag and the unspent-money flag. A province's registry record says nothing about its LDRRMF execution, so reviewers should read each flag on its own.

**Table 2: The three published flag rules**

| Flag | Indicator and window | Fires when | Provinces |
|---|---|---|---|
| A. Registry gap | Completed contract value missing from the registry, FY2022-24 | Gap of 20.7% or more | 19 |
| B. Contractor concentration | HHI of flood-control contract value by contractor, FY2021-25 | HHI of about 1,175 or more | 19 |
| C. Unspent LDRRMF | Reported spent divided by appropriated, FY2021-25 | Spend rate of 44.4% or less | 19 |

Note: Thresholds are the worst quartile of the 73 scored provinces and are stored in methodology.json. Flags are review priorities, not findings of wrongdoing. Source: Bantay-Baha province board; author calculations.

![Figure 3: Provinces by number of review-priority flags](figures/fig3_provinces_by_flag_count.png)

**Figure 3: Provinces by number of review-priority flags**  
Note: n = 73 scored provinces.

![Figure 4: Map of 20,577 flood-control contracts, FY2021-25, with province flag markers](figures/fig4_map_explorer.png)

**Figure 4: Map of 20,577 flood-control contracts, FY2021-25, with province flag markers**  
Note: One dot is one contract at its published coordinates; dots carry only work type, place, fiscal year, status and value, and no flags, contractor or payment data. Markers show the number of review-priority flags per province. Source: DPWH Transparency Portal via BetterGov.PH (CC0), BLGF LDRRMF data, ICARE 2026 official dataset. Land outline: Natural Earth (public domain).

## 4. Decision Support System (DSS) Overview

Bantay-Baha is a single-page web application that works with no internet connection once installed and built. This is our own design choice, made to remove any dependence on venue connectivity, accounts or keys, so that a provincial office could run it on its own laptop. It reads pre-computed JSON committed to the repository; there is no database, no account and no call to any external service at runtime. A map plots 20,577 flood-control contracts (FY2021-25) from the contracts file's coordinates, province markers carry flag counts, a sortable table ranks provinces, and a province audit-trail panel (Figure 5) evaluates each published rule in the open: for every flag it shows the province's value, the threshold, a TRUE or FALSE result and a bar with the threshold marked, with the underlying peso figures behind a "Show figures" link. The interface switches between English and Filipino, because the intended users include provincial board members, local journalists and citizens. The design borrows from security anomaly triage: detection rules are fixed in advance, published, and auditable, and scarce reviewers are sent where the rules fire. It is not security software. The audit trail also shows each province's spend-rate direction of travel beside the national rate (Figure 6), which turns a one-year snapshot into something an administrator can follow over time. A nine-term bilingual glossary explains each technical term on screen, and the page footer states that it is an independent prototype, not affiliated with or endorsed by any government agency.

![Figure 5: Bantay-Baha province audit trail, showing each published rule evaluated in the open](figures/fig5_audit_trail_decision_rules.png)

**Figure 5: Bantay-Baha province audit trail, showing each published rule evaluated in the open**  
Note: Each rule card shows the province's value, the published threshold, a TRUE or FALSE result and a bar with the threshold marked; appropriated, spent and unspent figures sit behind a "Show figures" link. A human review block below the rules states that the tool finds and decides nothing. The province shown is illustrative of how the panel works; no flag in it is a finding, and each is a review priority for a human reviewer. Source: Bantay-Baha application, built from the ICARE 2026 official dataset.

![Figure 6](figures/fig6_trend_panel_davao_del_sur.png)

**Figure 6: Spend-rate trend panel for Davao del Sur (LDRRMF spend rate, FY2021-25)**  
Note: Bars are marked context, baseline or recent; FY2021 is excluded from the comparison. The province rose 8.9 points against 8.4 nationally, so the label is No clear change, and the relative figure (+0.6 pp) is not used for the label. Source: ICARE 2026 official dataset, BLGF LDRRMF; author calculations.

Human oversight workflow. The tool triages for review and decides nothing; each province audit trail opens with a "human review step" block that says so. The workflow has four named steps. (1) Triage: the tool sorts provinces and shows which flags fire, with the rule and the values behind it. (2) Verify: a designated review office, for example COA, DILG or DPWH, opens the audit trail and checks each flag against the source records. (3) Ask the province for context first: before anything becomes a finding, the office asks the province about the known confounders, namely disaster events, funds lawfully carried over, and a registry that has not caught up. Only the office's own review can produce a finding. (4) Decide and record: a named officer chooses a proportionate response, such as a clarification request, an audit sample, technical assistance or a record correction, and logs the outcome in the agency's own system, with thresholds reviewed in public each year. Flags and audit trails exist only at province level; no flag is ever attached to a single project, contractor or person, because aggregate statistics can support a judgement about a province and an individual record cannot.

Privacy safeguards. All committed files are aggregate or public-record fields only. The tool has no LGU-level output: per-LGU results were computed during analysis but deliberately not published, and only aggregate counts appear here. No committed file contains contractor names, official names or personal data, and free-text titles were dropped from the map layer. The full pipeline is open, so every number can be regenerated from the official dataset.

Fit with COMPASS. DBM's COMPASS portal (https://compass.gov.ph, observed December 2026) shows the national money trail from appropriation to disbursement and, for LGUs, the transfers they receive (National Tax Allotment, Local Government Support Fund), with a documented API. As presented, it does not show what an LGU then spent, LDRRMF execution, or flood-control works. Bantay-Baha asks those next questions, as a prototype of an oversight layer that could run on COMPASS-style data; we have not tested it on COMPASS data.

## 5. Policy Recommendations

Each recommendation works inside an existing mandate. Statutes are cited as the legal basis; where a specific circular, order or guideline would carry the change, it is a proposed mechanism to be confirmed with the agency, because we did not verify the current text of those instruments. Table 3 summarizes the recommendations.

**Table 3: Recommendations, lead agencies and authority**

| # | Recommendation | Lead agency | Authority |
|---|---|---|---|
| R1 | Make the five-year trust-fund clock visible in LGU reporting | DBM, DILG, BLGF | RA 10121 Sec. 21; vehicle (budget or joint issuance) to be confirmed |
| R2 | Add LDRRMF utilization and disclosure to the Seal of Good Local Governance | DILG | RA 11292 |
| R3 | Use published rules for risk-based audit targeting | COA | 1987 Constitution Art. IX-D; PD 1445 (audit mandate); adoption is COA's decision |
| R4 | Reconcile contracts with the public registry on a schedule and publish the result | DPWH | Proposed DPWH issuance; consistent with RA 12009 and its IRR |
| R5 | Ask LGUs for their own fund position before discretionary disaster support | DBM, NDRRMC | Proposed condition; fit with current calamity-fund guidelines to be confirmed |
| R6 | Pair review with technical assistance | DILG, League of Provinces | RA 7160; EO 138 |
| R7 | Ask the COMPASS Council to consider LGU LDRRMF execution and works-completion reconciliation as disclosure fields | DBM, DILG (COMPASS Council) | EO 126 as reported by DBM (official text not reviewed); guidelines pending |

Note: DBM = Department of Budget and Management; NDRRMC = National Disaster Risk Reduction and Management Council. We expect none to require new legislation, subject to confirming each mechanism with the agency concerned.

R1 (lead). Require LGUs, through the quarterly financial reports and Full Disclosure Policy submissions that already exist, to report LDRRMF and QRF appropriation, obligation, expenditure, unexpended balance and the age of each carried-over balance in an open, machine-readable format. This lets anyone see which LGUs hold balances approaching the reversion that RA 10121 Section 21 already provides for, and it removes our largest data caveat.

R2. Add a utilization and balance-disclosure indicator to the disaster-preparedness assessment of the Seal of Good Local Governance. Reward sustained execution and public disclosure, and do not penalize documented carry-over.

R3. COA should use published, rule-based indicators such as Flags A and C to choose where to sample LDRRMF balances and flood-control records first, and report special-trust-fund balances in a standard table in annual audit reports. Whether and how to adopt such indicators in audit planning is COA's decision; this is a proposal, not an existing practice.

R4. DPWH should adopt a standing duty to reconcile newly completed contracts against the public flood-control registry, publish the number and value of unreconciled contracts by province and year, and repair the registry's coordinate fields, which are unusable today. If the Flag A gap reflects a data-pipeline failure, DPWH could close it through an internal issuance such as a department order (a proposed mechanism, to be confirmed with DPWH), and the first step is to establish whether the registry's scope explains part of the gap.

R5. When an LGU seeks discretionary national disaster support, DBM and the National Disaster Risk Reduction and Management Council (NDRRMC) should ask it to show its own LDRRMF, QRF and trust-fund position first. We considered and rejected withholding or reducing the National Tax Allotment of low spenders: the LGU share is constitutionally automatic, and a penalty on transfers would fall on residents.

R6. Where low execution is persistent, DILG and the League of Provinces should offer budget-execution and procurement support first. After Mandanas-Garcia many LGUs received larger shares without matching staff, and the data cannot separate "will not" from "cannot".

R7. Put LGU execution on the COMPASS agenda. As observed in December 2026, COMPASS shows transfers to LGUs but, as presented, no LDRRMF execution or flood-control works, and none of its 25 documented API endpoints names either; our two headline findings sit in that gap. DBM reports that under EO 126 LGU participation is only encouraged and that the COMPASS Council, which includes DILG, will issue implementing guidelines. We recommend asking the Council to consider LDRRMF execution and works-completion reconciliation as standard fields. We have not read the order or the guidelines; this is a proposal.

## 6. Implementation Roadmap

The roadmap is sequenced so that each step uses an existing mandate and produces a public output. The pilot is voluntary and uses published rules, so no province is singled out.

**Table 4: Sequenced implementation roadmap**

| Phase | Step | Owner | Output and success measure |
|---|---|---|---|
| Months 0-3 | Publish the rule file and data dictionary; brief COA, DILG, DBM, DPWH and NDRRMC; agree on the review workflow; put R7 to the COMPASS Council | Bantay-Baha author with agency focal points and DILG | Rules adopted for the pilot; named reviewer in each agency |
| Months 3-6 | Pilot in 5 to 10 volunteer provinces, mixing provinces with and without flags; reviewers verify flags against source records | DILG regional offices, COA audit teams, provincial boards | Share of flags confirmed, explained (lag, carry-over) or corrected; false-positive rate published |
| Months 6-9 | Issue the R1 reporting change; DPWH starts the R4 reconciliation and publishes the first report | DBM, DILG, BLGF; DPWH | Trust-fund balance and age fields in reports; first public reconciliation |
| Months 9-12 | Add LDRRMF indicator to the next Seal of Good Local Governance cycle (R2); COA uses the rules in audit planning (R3) | DILG; COA | Indicator in the assessment; audit sample drawn using published rules |
| Months 12-24 | Review thresholds against pilot results; consider absolute standards; extend to all provinces and cities; scale technical assistance (R6); if the Council adds the fields, test the Table 5 design on COMPASS data | All agencies; League of Provinces; DBM | Revised public thresholds; proposed target of 95% registry coverage within a set period of completion; a tested or rejected COMPASS mapping |

Note: Timings and the coverage target are proposals for discussion, not commitments by any agency. The registry-coverage target is our suggestion and has no basis in current regulation.

COMPASS integration design (a roadmap item, not work done). Table 5 shows which COMPASS module could feed each Bantay-Baha input. We have not used the COMPASS API or run anything on COMPASS data. The strongest fit is identity: our province matching relies on a crosswalk of about ten manual rows because the files we join are linked by normalized names, whereas COMPASS's National Tax Allotment data is documented as carrying PSGC codes down to barangay level, which would make the join exact.

**Table 5: Proposed design for running Bantay-Baha on COMPASS-style data**

| Bantay-Baha input | Source used now | COMPASS module (observed December 2026) | Status |
|---|---|---|---|
| Province and LGU identity | Name matching with a crosswalk of about 10 rows | National Tax Allotment data with PSGC codes | Exists today; would replace name matching; untested |
| LGU revenue base for the 5% floor check | BLGF Statement of Receipts and Expenditures | National Tax Allotment and Local Government Support Fund transfers | Exists today, but covers transfers only, so partial |
| LDRRMF and QRF appropriation, obligation, expenditure, unexpended balance and its age | BLGF LDRRMF panel (no obligation or balance age) | None of the 25 documented endpoints names it | Requested (R1, R7) |
| Completed flood-control works and registry completeness | DPWH contracts file and public registry (BetterGov.PH) | None named; DBM reports EO 126 points to project and completion data for national agencies | Requested (R4, R7) |
| Province flags and audit trail | Bantay-Baha published rules | Not a COMPASS function; an analytical layer reading the documented API (key required) | Design only; not built or tested |

Note: Status reflects the COMPASS portal and API documentation as observed in December 2026, and may change. "Requested" rows are what we ask the COMPASS Council to consider; nothing in them exists today as far as we could see.

Risks and mitigations. Publishing flags can be read as accusation, so the tool shows review priorities, evidence and rules, and names no one. Published rules can be gamed, which argues for rotating audit samples and validation against source records, not secrecy. Relative thresholds always flag about a quarter of provinces, so agencies should adopt absolute standards once the pilot gives them a baseline.

## 7. References

Bureau of Local Government Finance. (n.d.). LGU fiscal data (eSRE, LIFT System and ENRD Management Tool). Department of Finance. https://blgf.gov.ph/lgu-fiscal-data/

BetterGov.PH. (n.d.). Public infrastructure and open-budget data compiled from DPWH records [Data set; CC0 1.0 Universal]. https://bettergov.ph

Constitution of the Philippines, art. IX-D (1987).

Department of Budget and Management. (2026). COMPASS: Centralized Open Monitoring Platform for Appropriations and Spending Statistics [Web portal and API documentation, observed December 2026]. https://compass.gov.ph

Department of Budget and Management. (2026). Follow every peso: PBBM orders gov't-wide disclosure of budget, procurement, project data through DBM COMPASS [Press release, September 30, 2026]. https://www.dbm.gov.ph/index.php/management-2/4275-follow-every-peso-pbbm-orders-gov-t-wide-disclosure-of-budget-procurement-project-data-through-dbm-compass

Executive Order No. 138, s. 2021. Full devolution of certain functions of the executive branch to local governments. Republic of the Philippines.

Government Procurement Policy Board. (2025). Implementing rules and regulations of Republic Act No. 12009 (New Government Procurement Act) (GPPB Resolution No. 02-2025). Republic of the Philippines. https://www.dbm.gov.ph/wp-content/uploads/Issuances/2025/GPPB-Resolution/IRR-RA-12009-Resolution-No-02-2025.pdf

ICARE 2026 Organizing Committee. (2026). ICARE 2026 Policy Hackathon official dataset [Data set]. https://github.com/ncpag-gritlabs-upd/ICARE-2026-Policy-Hackathon

Mandanas v. Ochoa and Garcia v. Ochoa, G.R. Nos. 199802 and 208488 (Philippine Supreme Court, July 3, 2018).

Natural Earth. (n.d.). Land outline used as a decorative map background [Data set; public domain; credited by choice]. https://www.naturalearthdata.com

Presidential Decree No. 1445. (1978). Government auditing code of the Philippines. Republic of the Philippines.

Republic Act No. 7160. (1991). Local Government Code of 1991. Republic of the Philippines.

Republic Act No. 10121. (2010). Philippine Disaster Risk Reduction and Management Act of 2010. Republic of the Philippines. https://faolex.fao.org/docs/pdf/phi136578.pdf

Republic Act No. 11292. (2019). Seal of Good Local Governance Act of 2019. Republic of the Philippines.

Republic Act No. 12009. (2024). New Government Procurement Act. Republic of the Philippines.
