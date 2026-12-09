# Make Idle Disaster Funds and Unrecorded Flood-Control Works Visible

*AMDV | Track: Professional*

## Executive Summary

Government cannot be held accountable for money it does not spend, or for projects it does not record. Using the official ICARE 2026 dataset, we built Bantay-Baha, an offline decision support system (DSS) that ranks 73 Philippine provinces for human review on three published rules. Across them, PHP 115.6 billion of Local Disaster Risk Reduction and Management Fund (LDRRMF) money appropriated in FY2021-25 is not reported as spent, and PHP 77.4 billion of flood-control contracts that the DPWH portal lists as awarded and completed in FY2022-24 are missing from the public flood-control registry. These are transparency gaps, not allegations. We recommend five steps that use existing mandates and that we expect to need no new law. The lead step is to consolidate and publish what LGUs already report on the LDRRMF, including balances and their age, so the five-year limit that Republic Act (RA) 10121 already places on idle balances can be seen across LGUs. Where pre-budget review looks at what LGUs plan, Bantay-Baha checks after the fact what happened, putting money not spent and works not recorded side by side. Every flag is a review priority for a person, never a verdict.

## 1. Background

Two failures leave no paper trail and escape ordinary oversight. The first is money not spent. RA 10121, Sec. 21, requires each local government unit (LGU) to set aside at least 5% of regular-source revenue as its LDRRM Fund, 30% of it a Quick Response Fund (QRF). Unspent amounts go to a special trust fund usable for five years, after which any amount not fully used reverts to the general fund (Republic of the Philippines, 2010). The law anticipated idle disaster money, and LGUs already report on the fund: Joint Memorandum Circular (JMC) 2013-1, Sec. 7.1, requires a monthly and annual utilization report, and JMC 2014-1, Sec. 7.1.10, has the local DRRM office report LDRRMF utilization to the local COA, copied to the OCD regional director and DILG. Yet in the data available to us we found no consolidated, comparable public series showing which LGUs are running that limit down, and we have not verified whether the Office of Civil Defense (OCD) holds one. The PFM Reforms Roadmap itself notes that LGUs lack a standardized coding structure, which makes their reports hard to analyse (Department of Budget and Management [DBM], n.d.).

The second is projects not recorded. The Department of Public Works and Highways (DPWH) publishes a flood-control registry, yet contracts its own portal lists as completed are missing from it. Since the 2022 Mandanas-Garcia ruling, LGUs hold larger shares of national taxes (Mandanas v. Ochoa, 2018; Executive Order 138, 2021), so the stakes of local execution are higher.

## 2. Data and Methodology

All analytical data comes from the official ICARE 2026 dataset: LDRRMF and revenue reports from the Bureau of Local Government Finance (BLGF), and DPWH contracts and the flood-control registry via BetterGov.PH. DPWH contract status is as of 29 November 2025; the registry is a snapshot dated 4 August 2025. One supplemental public-domain dataset, a Natural Earth land outline, is drawn only as a decorative map backdrop and is used in no score or figure. Registry rows were matched to the contracts file by contract ID. Province scoring covers 73 provinces; NCR, cities and regional offices are excluded.

Three rules, each set at the worst quartile of the 73 provinces, are published in the tool: Flag A, registry gap (missing share of completed contract value, FY2022-24, at or above 20.73%); Flag B, contractor concentration (Herfindahl-Hirschman Index at or above 1,175, a supporting flag); Flag C, unspent LDRRMF (spend rate at or below 44.45%, FY2021-25). The three are nearly uncorrelated (Spearman rho between -0.09 and 0.08), so we report three flags rather than one index. Ethics: no contractor, official or individual is named anywhere, and free-text project titles were dropped. Limits of Flag C: spent means expenditure reported to BLGF, not obligations, which our data do not show. Thirty percent of the LDRRMF is the QRF, usable only after a declared state of calamity (JMC 2013-1, Sec. 6.3), so some unspent money is by design. Nationally (all LGUs, FY2021-25) the QRF was 29% of appropriations and 35% of the amount not spent, and the other 70% of the fund was itself spent at only 52%, so the QRF explains part of the gap, not all of it. We also tested whether LGUs that depend more on national transfers spend less of the fund; they do not (Spearman rho +0.20 across 1,700 LGUs, no effect within LGUs over time), so the data do not support that explanation, and we make no claim about why a province spends little. The flags rank provinces against each other; they do not say money is idle.

## 3. Key Empirical Findings

**Table 1: Headline findings, 73 scored provinces unless stated**

| Indicator | Value | Window |
|---|---|---|
| LDRRMF appropriated | PHP 214.3 billion | FY2021-25 |
| LDRRMF not reported as spent | PHP 115.6 billion (54%) | FY2021-25 |
| Completed flood-control contract value | PHP 437.6 billion | FY2022-24 |
| Completed value missing from the registry | PHP 77.4 billion (17.7%) | FY2022-24 |
| All LGUs: LDRRMF appropriated and spent | PHP 60.1 billion and 30.1 billion (50%) | FY2025 |
| Provinces with 0, 1, 2 or 3 flags | 28, 34, 10, 1 | Current |

Note: "Not reported as spent" is appropriation minus expenditure reported to BLGF; carry-over to the trust fund is lawful, and the 30% QRF is usable only after a declared calamity (JMC 2013-1, Sec. 6.3). "Missing from the registry" says nothing about payment. FY2025 figures are preliminary. Source: ICARE 2026 official dataset; author calculations.

![Figure 1: Share of completed flood-control contract value found in the public registry](figures/fig2_registry_coverage_by_year.png)

**Figure 1: Share of completed flood-control contract value found in the public registry**  
Note: Flag A uses FY2022-24 only. FY2025 coverage is low partly because the registry snapshot (4 August 2025) predates about 32% of FY2025 completed value; this does not explain FY2022-24, where only about PHP 1.5 billion of the 77.4 billion was completed after the snapshot. Source: DPWH contracts and flood-control registry (BetterGov.PH), ICARE 2026 official dataset; author calculations.

Spending is low every year, not in one bad year: all LGUs reported spending 41% to 53% of LDRRMF appropriated in each year of FY2021-25. Nationally, 159 of 1,766 LGUs spent under 25% of their appropriation in three or more of five years. Flags are independent and mostly isolated: 45 provinces carry at least one flag, and five carry both the registry-gap and unspent-fund flags. On direction of travel, the national spend rate rose from 42.7% to 51.0% between FY2022-23 and FY2024-25, so most provinces that look improved simply moved with the country; "improving" means spending more, not spending well.

Limits, stated plainly. (1) Thresholds are relative, so about a quarter of provinces are flagged by construction: the tool ranks provinces for limited review capacity and is not a standard of acceptable performance. (2) The dataset has no hazard or damage data, so idle money cannot be told apart from a province that had no disaster; we show idle money, not harm. (3) The registry's intended scope is undocumented, so part of the gap may be scope rather than omission; this is the first question to put to DPWH. (4) The DPWH feed reports zero payment on every row, so we say nothing about payment. (5) Nothing validates the flags against ground truth; a pilot is the test.

## 4. Decision Support System Overview

Bantay-Baha is a single-page web app that runs offline once installed, from pre-computed files in the public repository, with no database or external call at runtime. A map plots 20,577 flood-control contracts; a province audit trail (Figure 2) shows each rule, the province's value, the published threshold and a TRUE or FALSE result. Flags exist only at province level; project dots carry no flag, contractor or payment data. The interface works in English and Filipino. It is built for reviewers at COA, DILG and DPWH who must decide where to look first: the province audit trail is the working view and the map is a public context layer. From any province's audit trail a reviewer can open a printable one-page review case file, with a box for the province's own context; nothing typed is saved or sent.

Human oversight. The tool decides nothing. (1) It sorts provinces and shows the evidence behind each flag. (2) A designated review office, for example the Commission on Audit (COA), the Department of the Interior and Local Government (DILG) or DPWH, checks each flag against source records. (3) The office asks the province for context first (disasters, carried-over funds, registry lag). (4) A named officer decides the response and records it. Privacy: only aggregate or public-record fields are committed; no LGU-level results are published.

Relation to existing portals. The DPWH Transparency Portal, BetterGov.ph's Flood Watch and flood-control dashboard, and the citizen-reporting tool Bisto Proyekto already let people browse flood-control projects (observed 9 December 2026). Bantay-Baha does not replace them. It adds a province-level review-priority layer on two questions those portals, as publicly presented, do not address: whether appropriated disaster funds were spent, and whether works recorded as awarded and completed appear in the public registry. The counts differ by design. The map's 20,577 are awarded DPWH flood-control contracts for FY2021-25 in the ICARE contracts file, with valid coordinates; the registry lists 9,855 records from a 4 August 2025 snapshot. By count the registry holds 69% of completed FY2021-25 contracts, and comparing the two is the registry-gap check. We chose not to show contractor names, which other portals publish, because our unit of analysis is the province. Bantay-Baha uses no hazard layer. Overlaying hazard data such as Project NOAH flood maps, and using field checks from citizen channels such as Bisto Proyekto, are proposals for a pilot, not integrations, and we have not tested either.

![Figure 2: Province audit trail showing each published rule evaluated in the open](figures/fig5_audit_trail_decision_rules.png)

**Figure 2: Province audit trail showing each published rule evaluated in the open**  
Note: Davao del Sur is shown as an illustration: spend rate 26.3% against a 44.45% threshold, registry gap 23.1% against 20.73%, concentration 674 against 1,175. No flag is a finding. Source: Bantay-Baha application, ICARE 2026 official dataset.

## 5. Policy Recommendations

Each step works within an existing mandate. Statutes are cited as the legal basis; the specific circular or order that would carry each change is a proposed mechanism to be confirmed with the agency, because we did not verify the current text of those instruments.

**Table 2: Recommendations, lead agencies and authority**

| # | Recommendation | Lead agency | Authority |
|---|---|---|---|
| R1 | Consolidate and publish existing LDRRMF and QRF reports, with balances and their age | OCD (NDRRMC Secretariat) with DBM, DILG, COA; LGUs report | RA 10121 Secs. 6(i), 21; JMC 2013-1 Sec. 7.1 and JMC 2014-1 Sec. 7.1.10, to be harmonised |
| R2 | Add LDRRMF execution and disclosure to the Seal of Good Local Governance | DILG | RA 11292 |
| R3 | Use published rules to choose where to audit first | COA | 1987 Constitution Art. IX-D; PD 1445; COA's decision |
| R4 | Reconcile completed contracts against the registry and publish the gap | DPWH | Proposed DPWH issuance; consistent with RA 12009 |
| R5 | Offer technical help before any consequence; ask LGUs for their own fund position before discretionary disaster support | DILG, DBM, NDRRMC | RA 7160; EO 138; proposed condition |

Note: DBM = Department of Budget and Management; NDRRMC = National Disaster Risk Reduction and Management Council. We expect none to need new legislation, subject to confirming each mechanism with the agency concerned.

R1 (lead). Under RA 10121 Sec. 6(i), the National Disaster Risk Reduction and Management Council (NDRRMC) monitors and issues guidelines on LDRRMF releases, utilization, accounting and auditing. LGUs already report: JMC 2013-1 Sec. 7.1 requires a monthly and annual LDRRMF utilization report through the OCD regional office, copied to DILG and DBM, and JMC 2014-1 Sec. 7.1.10 has the local DRRM office report to the local COA, copied to the OCD regional director and DILG. The two circulars name different recipients, so the amendment should join them into one filing that OCD consolidates. The quarterly Full Disclosure Policy form on LDRRMF utilization (FDP Form 8) has lines for continuing appropriations and prior-year balances held in the special trust fund, by year (we reviewed one completed form). We propose an NDRRMC Technical Working Group, with OCD as secretariat and lead for consolidation and DBM, DILG and COA as members, to amend JMC 2013-1 Sec. 7 so these reports are consolidated in one open, machine-readable file showing, for the QRF and the rest of the fund, appropriation, obligation, expenditure, unexpended balance and the year of origin of each carried-over balance. LGUs remain the reporting units. Anyone could then see which LGUs hold balances approaching the five-year limit, and which hold unspent QRF with no declared calamity, which is lawful (JMC 2013-1 Sec. 6.3). This would remove our carry-over caveat; it would not remove our other limits. On the national side, agencies already report unobligated allotments and unpaid obligations, with the ageing of unpaid obligations, under COA-DBM Joint Circular No. 2019-1; that circular does not cover LGUs. DBM's COMPASS portal (observed December 2026) shows transfers to LGUs but not what they then spend, and is a natural place to publish these fields; we have not tested Bantay-Baha on COMPASS data. We found JMC 2013-1 still cited as current in DBM Local Budget Circular No. 130 (2020) and found no amendment, but we have not checked exhaustively. R2. Reward sustained execution and public disclosure, and do not penalize documented carry-over. The Disaster Preparedness criteria in the Seal law (RA 11292, Sec. 7(b)) cover plans, structures, early-warning and evacuation systems and equipment, not fund execution, so an execution and disclosure indicator would fill a gap. The PFM Roadmap rates its SGLG-linked reward for LGU PFM performance as low priority (DBM, n.d., SFA 10), so we propose a small change to an existing programme, not a new reward. R3. COA would use rule-based indicators such as Flags A and C to decide where to sample first; whether to adopt them is COA's decision. The PFM Reforms Roadmap already lists a strategic initiative to follow up systematically on audit findings related to disaster risk reduction and management (DBM, n.d., SFA 9); our rules would add an earlier step, where to sample first. R4. DPWH would reconcile newly completed contracts against the registry on a schedule, publish unreconciled counts and values by province and year, and first establish whether registry scope explains part of the gap. This applies to works DPWH implements; flood works that LGUs implement themselves with the LDRRMF (JMC 2013-1 Sec. 5.1.7) fall outside the DPWH registry and are covered by R1. R5. We rejected withholding the National Tax Allotment of low spenders: the LGU share is constitutionally automatic and a penalty would fall on residents. Many LGUs gained larger shares without matching staff, and the data cannot separate "will not" from "cannot", so support comes first.

## 6. Implementation Roadmap

Months 0-3: publish the rules and data dictionary, brief COA, DILG, DBM, OCD and DPWH, name a reviewer in each, and convene the NDRRMC Technical Working Group to draft the amendment to JMC 2013-1 Sec. 7 (R1). Months 3-6: pilot in 5 to 10 volunteer provinces, flagged and unflagged, with reviewers checking flags against source records; publish the share of flags confirmed, explained (lag, carry-over) or corrected, and the false-positive rate. Months 6-12: issue the R1 amendment, start the R4 reconciliation and add the indicator in the next Seal cycle (R2). Months 12-24: revise thresholds against pilot results, consider absolute standards, extend to all provinces, and use the rules in audit planning (R3). Timings are proposals for discussion, not agency commitments. Risks: flags can be read as accusation, so the tool shows review priorities and evidence and names no one; published rules can be gamed, which argues for rotating audit samples and source verification, not secrecy.

## 7. References

Bureau of Local Government Finance. (n.d.). LGU fiscal data (eSRE, LIFT System and ENRD Management Tool). Department of Finance. https://blgf.gov.ph/lgu-fiscal-data/

BetterGov.PH. (n.d.). Public infrastructure and open-budget data compiled from DPWH records [Data set; CC0 1.0 Universal]. https://bettergov.ph

BetterGov.PH. (n.d.). Flood Watch [Web portal, observed 9 December 2026]. https://flood-control.bettergov.ph

BetterGov.PH. (n.d.). Flood control projects dashboard [Web portal, observed 9 December 2026]. https://bettergov.ph/flood-control-projects

Bisto Proyekto. (n.d.). Citizen reporting on DPWH projects [Web portal, observed 9 December 2026]. https://bisto.ph

Commission on Audit & Department of Budget and Management. (2019). Joint Circular No. 2019-1: Updated guidelines relative to budget and financial accountability reports starting FY 2019. https://dbm.gov.ph/wp-content/uploads/Issuances/2019/Joint-Circular/COA-DBM-JOINT-CIRCULAR-NO-2019-1-DATED-JANUARY-1-2019.pdf

Constitution of the Philippines, art. IX-D (1987).

Department of Budget and Management. (n.d.). Reform action plan: PFM reforms roadmap 2024-2028 midterm update, SFA 9 (Disaster risk reduction and management) and SFA 10 (PFM for local government units). https://www.dbm.gov.ph/index.php/ph-pfm-reforms-roadmap-2024-2028-midterm-update

Department of Budget and Management. (2020). Local Budget Circular No. 130. https://www.dbm.gov.ph/wp-content/uploads/Issuances/2020/Local-Budget-Circular/LOCAL-BUDGET-CIRCULAR-NO-130.pdf

Department of Budget and Management. (2026). COMPASS: Centralized Open Monitoring Platform for Appropriations and Spending Statistics [Web portal, observed December 2026]. https://compass.gov.ph

Department of Public Works and Highways. (n.d.). Transparency portal [Web portal, observed 9 December 2026]. https://transparency.dpwh.gov.ph

Executive Order No. 138, s. 2021. Full devolution of certain functions of the executive branch to local governments. Republic of the Philippines.

ICARE 2026 Organizing Committee. (2026). ICARE 2026 Policy Hackathon official dataset [Data set]. https://github.com/ncpag-gritlabs-upd/ICARE-2026-Policy-Hackathon

Mandanas v. Ochoa and Garcia v. Ochoa, G.R. Nos. 199802 and 208488 (Philippine Supreme Court, July 3, 2018).

National Disaster Risk Reduction and Management Council, Department of Budget and Management, & Department of the Interior and Local Government. (2013). Joint Memorandum Circular No. 2013-1: Allocation and utilization of the Local Disaster Risk Reduction and Management Fund (LDRRMF).

National Disaster Risk Reduction and Management Council, Department of the Interior and Local Government, Department of Budget and Management, & Civil Service Commission. (2014). Joint Memorandum Circular No. 2014-1: Implementing guidelines for the establishment of Local DRRM Offices (LDRRMOs) or Barangay DRRM Committees (BDRRMCs) in local government units.

Natural Earth. (n.d.). Land outline used as a decorative map background [Data set; public domain]. https://www.naturalearthdata.com

Presidential Decree No. 1445. (1978). Government auditing code of the Philippines. Republic of the Philippines.

Republic Act No. 7160. (1991). Local Government Code of 1991. Republic of the Philippines.

Republic Act No. 10121. (2010). Philippine Disaster Risk Reduction and Management Act of 2010. Republic of the Philippines. https://faolex.fao.org/docs/pdf/phi136578.pdf

Republic Act No. 11292. (2019). Seal of Good Local Governance Act of 2019. Republic of the Philippines. https://legacy.senate.gov.ph/republic_acts/ra%2011292.pdf

Republic Act No. 11292. (2019). Seal of Good Local Governance Act of 2019. Republic of the Philippines.

Republic Act No. 12009. (2024). New Government Procurement Act. Republic of the Philippines.
