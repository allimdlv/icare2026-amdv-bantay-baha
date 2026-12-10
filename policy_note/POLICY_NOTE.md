# Make Unspent Disaster Funds and Unrecorded Flood-Control Works Visible

AMDV | Track: Professional

## Executive Summary

Government cannot be held accountable for money it does not spend, or for projects it does not record. Using the official ICARE 2026 dataset, we built Parola, an offline decision support system (DSS) that triages 73 provinces for human review on three published rules. PHP 115.6 billion of Local Disaster Risk Reduction and Management Fund (LDRRMF) money appropriated in FY2021-25 is not reported as spent, and PHP 77.4 billion of flood-control contracts that the DPWH portal lists as awarded and completed in FY2022-24 are missing from the public flood-control registry. These are transparency gaps, not allegations. We propose six steps inside existing mandates, expected to need no new law. The lead step is to consolidate and publish what LGUs already report on the LDRRMF, with balances and their age, so carried-over balances, and their age against the five-year limit in Republic Act (RA) 10121, can be seen across LGUs. Every flag is a review priority for a person, never a verdict.

## 1. Background

Two failures leave no paper trail. The first is money not spent. RA 10121 Sec. 21 requires each local government unit (LGU) to set aside at least 5% of regular-source revenue as its LDRRM Fund, 30% of it a Quick Response Fund (QRF). Unspent amounts go to a special trust fund usable for five years, then revert to the general fund (Republic of the Philippines, 2010). LGUs already report on the fund: Joint Memorandum Circular (JMC) 2013-1 Sec. 7.1 requires a monthly and annual utilization report, and JMC 2014-1 Sec. 7.1.10 a report to the local COA, copied to the Office of Civil Defense (OCD) and DILG. We found no consolidated, comparable public series of carried-over balances and their age, and have not verified whether OCD holds one. Our prototype measures five-year spending, not balance age; balance age is a pilot's first measurement. The second failure is projects not recorded: the Department of Public Works and Highways (DPWH) publishes a flood-control registry, yet contracts its own portal lists as completed are missing from it.

## 2. Data and Methodology

All analytical data comes from the official ICARE 2026 dataset: LDRRMF and revenue reports from the Bureau of Local Government Finance (BLGF), and DPWH contracts (status as of 29 November 2025) and the flood-control registry (snapshot of 4 August 2025) via BetterGov.PH, matched by contract ID. A public-domain Natural Earth land outline is a decorative map backdrop only. Scoring covers 73 provinces; NCR, cities and regional offices are excluded. Three rules are published in the tool: Flag A, registry gap (1 minus registry-matched share of completed contract value, FY2022-24, at or above 20.73%); Flag B, contractor concentration (Herfindahl-Hirschman Index, FY2021-25, at or above 1,175, supporting only); Flag C, unspent LDRRMF (reported spending over appropriation, FY2021-25, at or below 44.45%). These cutoffs are the worst quartile (75th or 25th percentile) of the 73 provinces, not legal standards: no law sets a numeric line, so about a quarter are flagged by construction and a flag means worst among comparable provinces. At the worst third all 11 review-first provinces stay on the list; at the worst fifth 8 of 11 stay, and Tarlac, our worked example, is flagged at every cutoff tested (README 5.2.1). They are nearly uncorrelated (Spearman rho -0.09 to 0.08), so we report three flags, not one index. No contractor, official or individual is named.

Limits of Flag C. Spent means expenditure reported to BLGF, not obligations, which our data do not show. The QRF is usable only after a declared state of calamity (JMC 2013-1 Sec. 6.3), so some unspent money is by design: across all LGUs in FY2021-25 it was 29% of appropriations and 35% of the amount not spent, and the other 70% of the fund was spent at only 52%, so the QRF explains part of the gap, not all of it. LGUs that depend more on national transfers do not spend less (Spearman rho +0.20 across 1,700 LGUs; no within-LGU effect), so we make no claim about why a province spends little. Flags compare provinces with each other; they say nothing about whether money was needed.

## 3. Key Empirical Findings

**Table 1: Headline findings, 73 scored provinces unless stated**  

| Indicator | Value | Window |
|---|---|---|
| LDRRMF not reported as spent | PHP 115.6 billion (54% of PHP 214.3 billion appropriated) | FY2021-25 |
| Completed value missing from the registry | PHP 77.4 billion (17.7% of PHP 437.6 billion) | FY2022-24 |
| Provinces with 0, 1, 2 or 3 flags | 28, 34, 10, 1 | Current |

Note: "Not reported as spent" is appropriation minus expenditure reported to BLGF; carry-over to the trust fund is lawful. "Missing from the registry" says nothing about payment. FY2025 figures are preliminary. Source: ICARE 2026 official dataset; author calculations.

![Figure 1: Share of completed flood-control contract value found in the public registry](figures/fig2_registry_coverage_by_year.png)

**Figure 1: Share of completed flood-control contract value found in the public registry**  

Note: Flag A uses FY2022-24 only. FY2025 coverage is low partly because the registry snapshot (4 August 2025) predates about 32% of FY2025 completed value; for FY2022-24 only about PHP 1.5 billion of the 77.4 billion was completed after it. Source: DPWH contracts and registry (BetterGov.PH), ICARE 2026 dataset; author calculations.

Spending is low every year: all LGUs reported spending 41% to 53% of LDRRMF appropriated in each year of FY2021-25, and 159 of 1,766 LGUs spent under 25% in three or more of five years. Five provinces carry both the registry-gap and unspent flags.

Other limits. About a quarter of provinces are flagged by construction: the tool triages provinces and sets no standard of acceptable performance. The registry's intended scope is undocumented, so part of the gap may be scope, not omission. The dataset has no hazard, damage or payment data, so we show unspent money, not harm, and say nothing on payment. Nothing validates the flags against ground truth; a pilot is the test.

## 4. Decision Support System Overview

Parola is a single-page web app that runs offline from pre-computed files in the public repository, with no database or external call at runtime. It is built for reviewers at COA, DILG and DPWH deciding where to look first. A list of provinces with two or more flags opens a province audit trail (Figure 2) showing each rule, the province's value, the published threshold and a TRUE or FALSE result, and a printable one-page review case file with a box for the province's own context. A map of 20,577 flood-control contracts is public context. Flags exist only at province level; project dots carry no flag, contractor or payment data.

Human oversight. The tool decides nothing. (1) It sorts provinces and shows the evidence behind each flag. (2) A designated review office (COA, DILG or DPWH) checks each flag against source records. (3) It asks the province for context first: a declared calamity, documented carry-over, registry lag. (4) A named officer decides and records the response. Only aggregate or public-record fields are committed; no LGU-level results are published.

Relation to existing portals. The DPWH Transparency Portal, BetterGov.ph's Flood Watch and flood-control dashboard, and Bisto Proyekto already let people browse flood-control projects (observed 9 December 2026). Parola adds a province-level review layer on two questions they do not, as presented, address: whether appropriated disaster funds were spent, and whether finished works appear in the public registry. The map's 20,577 awarded DPWH contracts (FY2021-25, valid coordinates) differ from the registry's 9,855 records (4 August 2025 snapshot); comparing them is the registry-gap check. We show no contractor names. Hazard overlays and citizen field checks are untested pilot ideas.

![Figure 2: Province audit trail showing each published rule evaluated in the open](figures/fig5b_audit_trail_cropped.png)

**Figure 2: Province audit trail showing each published rule evaluated in the open**  

Note: Tarlac is an illustration: spend rate 40.8% against a 44.45% threshold, registry gap 26.2% against 20.73%, concentration 663 against 1,175. No flag is a finding. Source: Parola application; ICARE 2026 dataset.

## 5. Policy Recommendations

Each step works within an existing mandate; the vehicle for each is a proposal to confirm with the agency.

**Table 2: Recommendations, lead agencies and authority**  

| # | Recommendation | Lead agency | Authority |
|---|---|---|---|
| R1 | Consolidate and publish existing LDRRMF and QRF reports, with balances and their age | OCD with DBM, DILG, COA; LGUs report | RA 10121 Secs. 6(i), 21; JMC 2013-1 Sec. 7.1, JMC 2014-1 Sec. 7.1.10 |
| R2 | Add LDRRMF execution and disclosure to the Seal of Good Local Governance | DILG | RA 11292 |
| R3 | Use published rules to choose where to audit first | COA | Const. Art. IX-D; COA's decision |
| R4 | Reconcile completed contracts against the registry; publish the gap | DPWH | Proposed DPWH issuance; RA 12009 |
| R5 | Technical help before any consequence; ask LGUs for their fund position before discretionary support | DILG, DBM, NDRRMC | RA 7160; EO 138; proposed condition |
| R6 | Add LDRRMF execution and works completion to COMPASS disclosure | DBM, DILG | EO 126, as reported by DBM; guidelines pending |

Note: DBM = Department of Budget and Management; DILG = Department of the Interior and Local Government; COA = Commission on Audit; NDRRMC = National Disaster Risk Reduction and Management Council. None is expected to need new legislation.

**R1 (lead).** Under RA 10121 Sec. 6(i) the National Disaster Risk Reduction and Management Council (NDRRMC) monitors LDRRMF utilization, and LGUs already report under JMC 2013-1 Sec. 7.1 and JMC 2014-1 Sec. 7.1.10, to different recipients. We propose an NDRRMC Technical Working Group, led by OCD as secretariat with DBM, DILG and COA, to amend JMC 2013-1 Sec. 7 so these reports become one open, machine-readable file showing, for the QRF and the rest of the fund, appropriation, obligation, expenditure, balance and the year each carried-over balance began. LGUs remain the reporting units. Anyone could then see which LGUs approach the five-year limit, and which hold unspent QRF without a declared calamity, which is lawful. This removes our carry-over caveat only. We have not checked either JMC for later amendment. R2. Reward sustained execution and disclosure in the Seal of Good Local Governance without penalizing documented carry-over; the Seal's disaster criteria (RA 11292 Sec. 7(b)) cover plans and equipment, not fund execution. R3. COA could use rules such as Flags A and C to decide where to sample first; adoption is COA's decision, and the Department of Budget and Management (DBM) reform roadmap already lists follow-up of disaster-fund audit findings (DBM, n.d.). R4. DPWH would reconcile newly completed contracts against the registry, publish unreconciled counts and values by province and year, and first establish whether registry scope explains part of the gap; this covers works DPWH implements, while LGU-implemented works funded by the LDRRMF fall under R1. R5. We rejected withholding the National Tax Allotment of low spenders: it is constitutionally automatic, residents would bear the penalty, and the data cannot separate "will not" from "cannot", so technical support comes first. R6. DBM and DILG could ask the COMPASS Council to consider LDRRMF execution and works completion as disclosure fields. COMPASS (observed December 2026) shows transfers to LGUs but not what they then spend; EO 126 is cited as reported by DBM, official text not reviewed; we have not tested Parola on COMPASS data.

## 6. Implementation Roadmap

Months 0-3: publish the rules and data dictionary; brief COA, DILG, DBM, OCD and DPWH and name a reviewer in each; convene the NDRRMC working group (R1). Months 3-6: pilot in 5 to 10 volunteer provinces, flagged and unflagged, with reviewers checking flags against source records; publish the share confirmed, explained (lag, carry-over) or corrected, and the false-positive rate. Months 6-12: issue the R1 amendment, start the R4 reconciliation and add the Seal indicator (R2). Months 12-24: revise thresholds, extend to all provinces and use the rules in audit planning (R3). Timings are proposals. Risks: flags can be read as accusation, so the tool names no one; published rules can be gamed, which argues for rotating audit samples, not secrecy.

## 7. References

Bureau of Local Government Finance. (n.d.). LGU fiscal data (eSRE, LIFT System and ENRD Management Tool). Department of Finance. https://blgf.gov.ph/lgu-fiscal-data/

BetterGov.PH. (n.d.). Public infrastructure and open-budget data compiled from DPWH records [Data set; CC0 1.0 Universal]. https://bettergov.ph

Constitution of the Philippines, art. IX-D (1987).

Department of Budget and Management. (n.d.). Reform action plan: PFM reforms roadmap 2024-2028 midterm update, SFA 9 (Disaster risk reduction and management) and SFA 10 (PFM for local government units). https://www.dbm.gov.ph/index.php/ph-pfm-reforms-roadmap-2024-2028-midterm-update

Department of Budget and Management. (2026). COMPASS: Centralized Open Monitoring Platform for Appropriations and Spending Statistics [Web portal, observed December 2026]. https://compass.gov.ph

Executive Order No. 138, s. 2021. Full devolution of certain functions of the executive branch to local governments. Republic of the Philippines.

ICARE 2026 Organizing Committee. (2026). ICARE 2026 Policy Hackathon official dataset. https://github.com/ncpag-gritlabs-upd/ICARE-2026-Policy-Hackathon

National Disaster Risk Reduction and Management Council, DBM, & DILG. (2013). Joint Memorandum Circular No. 2013-1: Allocation and utilization of the LDRRMF.

National Disaster Risk Reduction and Management Council, DILG, DBM, & Civil Service Commission. (2014). Joint Memorandum Circular No. 2014-1: Implementing guidelines for the establishment of Local DRRM Offices.

Natural Earth. (n.d.). Land outline [Data set; public domain]. https://www.naturalearthdata.com

Republic Act No. 7160. (1991). Local Government Code of 1991. Republic of the Philippines.

Republic Act No. 10121. (2010). Philippine Disaster Risk Reduction and Management Act of 2010. Republic of the Philippines. https://faolex.fao.org/docs/pdf/phi136578.pdf

Republic Act No. 11292. (2019). Seal of Good Local Governance Act of 2019. Republic of the Philippines. https://legacy.senate.gov.ph/republic_acts/ra%2011292.pdf

Republic Act No. 12009. (2024). New Government Procurement Act. Republic of the Philippines.

Web portals observed 9 December 2026: flood-control.bettergov.ph; bettergov.ph/flood-control-projects; bisto.ph; transparency.dpwh.gov.ph
