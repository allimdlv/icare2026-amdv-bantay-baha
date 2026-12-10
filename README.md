# 1. Project Title and Overview

# Parola: Disaster Funds Review Guide

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="public/brand/parola-mark.svg"><img src="public/brand/parola-mark-dark-ink.svg" alt="Parola logo: a lighthouse casting a beam onto a marked location" width="160"></picture></p>

> *Parola* is the Filipino word for lighthouse. A lighthouse does not steer the ship; it shows where to look, and the captain decides. This tool does the same for flood-control money: it does not decide anything, it shows reviewers where to look first, and a person decides. The state cannot be held accountable for money it does not spend, or for projects it does not record.
>
> *Formerly Bantay-Baha, the name used for the Stage 1 submission and video. The repository was renamed to icare2026-amdv-parola; the old address redirects.*

**ICARE 2026 Policy Hackathon, Professional Track.** Theme: *Debugging the Bureaucracy: Decision Support Systems for Enhancing Public Sector Accountability.*

**Install first if `node -v` or `git --version` is not recognized:** Node.js LTS from https://nodejs.org and Git from https://git-scm.com, then close PowerShell and open a new window so it sees them.

**Run it (Windows PowerShell; needs Node.js 20 or newer, and internet once for `npm install`):**

```powershell
node -v                      # should print v20 or higher
cd path\to\icare2026-amdv-parola
npm install                  # needs internet ONCE
npm run build
npm run start                # then open http://localhost:3000
```

Details, the offline notes and the optional data pipeline are in [section 7](#7-setup-and-installation-guide) and `docs/SETUP-WINDOWS.md`. The Policy Note is in [`policy_note/`](policy_note/POLICY_NOTE.md).

Parola is an offline decision support system (DSS) that triages 73 Philippine provinces on three published, auditable indicators about flood-related public money:

| Flag | Question it asks | Rule (worst quartile of the 73 scored provinces) |
|---|---|---|
| **A. Registry gap** | How much completed flood-control work that the DPWH portal lists as awarded and completed is missing from the public flood-control registry? | Gap of 20.7% or more of completed contract value, FY2022-24 |
| **B. Contractor concentration** | How concentrated is flood-control contract value among contractors in the province? | Herfindahl-Hirschman Index (HHI) of about 1,175 or higher, FY2021-25 |
| **C. Unspent LDRRMF** | How much of the Local Disaster Risk Reduction and Management Fund (LDRRMF) that LGUs appropriated was reported as spent? | Spend rate of 44.4% or lower, FY2021-25 |

It is built for reviewers at COA, DILG and DPWH who must decide where to look first; a person decides and the tool only points. The dashboard also includes a map of 20,577 flood-control contracts (FY2021-25), plotted from the DPWH contracts file, and an English and Filipino toggle. (The public flood-control registry lists 9,855 records from an earlier snapshot; the difference between the two is the registry-gap check, explained in 3.5.) From any province's audit trail a reviewer can open a printable one-page review case file, with a box for the province's own context (for example a declared calamity or documented carry-over); nothing typed is saved or sent. For the provinces that carry the registry-gap flag, a second page lists the completed FY2022-24 contracts the DPWH portal shows that do not appear in the registry (contract ID, work type, fiscal year and value only, under the header "Not a finding of wrongdoing"; no contractor, official, payment status or free-text title). That list exists only inside the reviewer's file, after the province is flagged; the public map and the dots stay unflagged. The map covers every location with valid coordinates, while the flags score only the 73 provinces that meet the minimum sample rules.

A four-page, executive-ready Policy Note following the ICARE template is in [`POLICY_NOTE.md`](policy_note/POLICY_NOTE.md) (also as `POLICY_NOTE.docx` and, as the organisers' guidelines ask, `POLICY_NOTE.pdf`), with numbered, captioned figures in `policy_note/figures/`. The note condenses the seven recommendations in section 6.3 into six: its R5 combines R5 and R6 here, and its R6 is R7 here (the COMPASS point). Material cut from the Note for length is kept here: the Mandanas-Garcia context and statutory detail (3.3), the full comparison with existing portals and the count reconciliation (3.5), the longer caveats (5.6) and the COMPASS integration table (6.7). This README is the authoritative submission text; if the two ever differ, this README wins.

**The two findings that lead the story** (73 scored provinces; all figures computed from the official ICARE dataset):

- **PHP 115.6 billion** of LDRRMF money appropriated in FY2021-25 is not reported as spent.
- **PHP 77.4 billion** of flood-control contracts that the DPWH portal lists as awarded and completed in FY2022-24 are missing from the public flood-control registry.

These are **transparency and data-integrity findings, not allegations**. A province with a flag is a *review priority*, not a finding of wrongdoing. Nothing in this project names a contractor, official, LGU or school as a wrongdoer, and it contains no personal data.

**Why a cybersecurity background matters here.** The tool applies the logic of anomaly triage to public financial records: define simple detection rules in advance, publish them, show the evidence behind every flag, and send scarce reviewers to the places where the rules fire. Every threshold is stored in `methodology.json` and displayed in the app. It is not security software and makes no such claim. It borrows the discipline of auditable detection rules, which is exactly what public-sector oversight needs.

---

# 2. Team Members

| Name | Role | Contact |
|---|---|---|
| Allianne Matthew Dela Vega | Sole entrant: policy research, data analysis, pipeline, application, documentation, video | GitHub: [@allimdlv](https://github.com/allimdlv) |

**Team name: AMDV.** One member, entered in the Professional Track. Background: cybersecurity.

---

# 3. Policy Overview

## 3.1 The governance gap

Two kinds of public-finance failure are invisible to ordinary oversight because they leave no paper trail:

1. **Money appropriated but not reported as spent.** Under Republic Act No. 10121 (the Philippine Disaster Risk Reduction and Management Act of 2010), every LGU sets aside at least 5% of estimated revenue from regular sources as its LDRRM Fund, 30% of which is the Quick Response Fund (QRF) for immediate relief. Nationally, LGUs appropriated PHP 60.1 billion for LDRRMF in FY2025 and reported spending PHP 30.1 billion (50%). Across FY2018-25, PHP 182.7 billion of appropriated LDRRMF was not reported as spent. Unspent balances are not necessarily lost, since the law carries them forward (see 3.3), but a fund that is appropriated and not used is preparedness that did not happen, or spending that was not reported. Part of it is by design: the 30% QRF can be used only after a declared state of calamity (JMC 2013-1 Sec. 6.3). Nationally (all LGUs, FY2021-25) the QRF was 29% of appropriations and 35% of the amount not spent, while the other 70% of the fund was itself spent at only 52%, so the QRF explains part of the gap, not all of it.
2. **Projects that are never recorded.** DPWH publishes a flood-control project registry so that the public can see what is being built where. For completed flood-control contracts in FY2022-24, the registry covers 90%, 89% and 70% of contract value by year. The rest are listed by the DPWH contracts portal as awarded and completed, but are missing from the registry.

The thesis is deliberately narrow: **accountability starts with a complete public record.** Neither failure requires anyone to have stolen anything. Both stop auditors, legislators and citizens from asking the next question.

## 3.2 Who acts (target agencies and LGUs)

| Body | Relevant mandate | What Parola offers them |
|---|---|---|
| **Commission on Audit (COA)** | Constitutional audit mandate over all government funds (1987 Constitution, Art. IX-D); Government Auditing Code (PD 1445) | A rule-based, published list for risk-based audit sampling of LDRRMF balances and flood-control records |
| **DILG** | General supervision over LGUs (Local Government Code, RA 7160); Seal of Good Local Governance (RA 11292); Full Disclosure Policy (FDP) portal | An LDRRMF utilization indicator for SGLG and FDP review |
| **DBM and BLGF** | Local budget circulars; LGU Statements of Receipts and Expenditures (SRE) | Reporting-format changes so that LDRRMF execution is comparable across LGUs and years |
| **NDRRMC and OCD** | RA 10121 implementation; LDRRMF utilization guidelines | A view of where appropriated preparedness funds are not reported as spent |
| **DPWH** | Flood-control program; project and contracts transparency | A reconciliation target between its contracts data and its public registry |
| **Provincial boards and civil society** | Local legislative oversight; Open Government Partnership commitments | A public, reproducible evidence board |

## 3.3 Statutory and governance relevance

**The statutory hook: RA 10121 already set a five-year clock on unspent disaster money.**

- **RA 10121, Sec. 21 (LDRRM Fund).** "Not less than five percent (5%) of the estimated revenue from regular sources shall be set aside as the LDRRMF." Of the amount appropriated, "thirty percent (30%) shall be allocated as Quick Response Fund (QRF)," a standby fund for relief and recovery. Unexpended LDRRMF accrues to a special trust fund that the LDRRM Council may use for DRRM activities for the next five years, and "any such amount still not fully utilized after five (5) years shall revert back to the general fund," where the local sanggunian may use it for other social services.
- **What exists, and what we found no sign of.** LGUs already report on the fund. NDRRMC-DBM-DILG Joint Memorandum Circular (JMC) 2013-1 of 25 March 2013, which we read in full, requires in Sec. 7.1 a monthly and annual LDRRMF utilization report through the OCD regional office to the Regional DRRM Council, copied to DILG and DBM regional offices, JMC 2014-1 (NDRRMC-DILG-DBM-CSC, April 2014, also read in full) has the local DRRM office report LDRRMF utilization, through the LDRRMC and the local development council, to the local COA, copied to the OCD regional director and DILG (Sec. 7.1.10), and DILG's Full Disclosure Policy requires quarterly posting. What we found no sign of, in the data available to us, is a consolidated, comparable public series across LGUs showing which are running the five-year clock down; we have not verified whether OCD holds one. DBM's own Roadmap names the cause for local reports: no standardized coding structure across LGUs, which makes them hard to analyse (DBM, n.d., SFA 10). That is the gap Parola fills. The tool does not ask for a new law. It treats "unspent" as a *readiness and reporting* question and not a violation, since carry-over is lawful.
- **JMC 2013-1 (read in full).** Sec. 4: the 5% set-aside and the 30% QRF and 70% split. Sec. 6.3: the QRF is released and used only on a sanggunian resolution declaring a state of calamity, or a Presidential declaration on NDRRMC recommendation. Sec. 6.4: unexpended LDRRMF accrues to a special trust fund for the next five years. Sec. 6.5: unexpended balances may be used for new items on a revised Annual Investment Program approved by the sanggunian and the local chief executive. Sec. 5.1.7: constructing dams or embankments that reduce flood risk is an eligible use. Sec. 7.1: the reporting above. Sec. 8.0: later issuances on LDRRMF utilization are to refer to this JMC. We found it still cited as current in DBM Local Budget Circular No. 130 (2020) and found no amendment, but we have not checked exhaustively. **RA 10121 Sec. 6(i)** (text checked) gives the NDRRMC the power to monitor and provide guidelines and procedures on LDRRMF releases, utilization, accounting and auditing.
- **Mandanas-Garcia ruling (G.R. Nos. 199802 and 208488, 2018) and Executive Order No. 138 (2021):** from FY2022, LGU shares were computed on all national taxes and renamed the National Tax Allotment (NTA), replacing the Internal Revenue Allotment (IRA). LGU revenue jumped, which raises both the 5% LDRRMF base and the capacity burden of spending it. The data has a structural break at 2022, so we analyze FY2021-25 as a window and do not compare across the break without caution.
- **COA's audit and disclosure mandate** gives it authority to examine LDRRMF special-trust-fund balances, including how long they have been held, and project records in its annual audit of each LGU and of DPWH.
- **DBM COMPASS (observed December 2026) and Executive Order No. 126 (2026), as reported by DBM.** COMPASS (https://compass.gov.ph), launched in June 2026, is DBM's public budget portal. As observed in December 2026 it shows the national money trail (appropriations, allotments, obligations, disbursements) and, in its Local Governments section, the transfers each LGU receives (National Tax Allotment down to barangay level, Local Government Support Fund releases, special shares), and it documents a REST API. As presented there, it does not show what an LGU then spent, LDRRMF execution, or flood-control works, and none of its 25 documented endpoints names them. That is the layer Parola occupies. Separately, DBM reports that EO 126 institutionalizes COMPASS, extends it to project implementation and procurement information, requires national agencies to submit data and only encourages LGUs to participate, with DILG on the COMPASS Council, which DBM reports will issue implementing guidelines within 60 days of the order taking effect (14 October 2026). We have not read the order's official text or any guidelines, and we have not tested Parola on COMPASS data. The portal will keep changing, so these observations are dated. See R7 below.
- **Republic Act No. 12009 (New Government Procurement Act, 2024)** and its implementing rules strengthen procurement transparency and monitoring obligations, which gives DPWH and the procurement policy body a basis for registry completeness and concentration monitoring.

## 3.4 Policy recommendations at a glance

Full reasoning, with evidence, is in section 6.3. The Policy Note groups these seven into six steps (its R5 combines items 5 and 6 here, and its R6 is item 7). Each of these uses an existing mandate. We expect none to need new legislation, subject to confirming each mechanism with the agency concerned.

1. **OCD (as NDRRMC Secretariat), with DBM, DILG and COA; LGUs remain the reporting units (lead recommendation):** consolidate and publish what LGUs already report on the LDRRMF, with QRF and mitigation appropriation, obligation, expenditure, unexpended balance and the year each balance was first carried over, in one open machine-readable file, so carried-over balances and their age become visible across LGUs against the RA 10121 five-year limit. This prototype measures the five-year spend rate, not balance age; balance age is the first thing a pilot would measure. Proposed vehicle: an NDRRMC Technical Working Group to amend JMC 2013-1 Sec. 7.
2. **DILG:** add an LDRRMF utilization and disclosure criterion to the Seal of Good Local Governance disaster-preparedness assessment.
3. **COA:** use published, rule-based indicators like these to prioritize audit sampling of LDRRMF balances and flood-control records, and report special-trust-fund balances in a standard table.
4. **DPWH:** adopt a standing reconciliation duty between its contracts data and the public flood-control registry, publish the reconciliation result, and fix the registry's unusable coordinates.
5. **DBM and NDRRMC:** when an LGU seeks discretionary national disaster support, ask it to show its own LDRRMF and trust-fund position first.
6. **DILG and the League of Provinces:** pair review priorities with technical assistance for LGUs whose low execution reflects capacity limits after Mandanas-Garcia, not neglect.
7. **DBM and DILG, through the COMPASS Council:** ask the Council to consider LDRRMF execution and works-completion reconciliation as standard disclosure fields, since COMPASS, as observed in December 2026, shows transfers to LGUs but not what they then spent. A proposal.

## 3.5 Relation to existing public portals

The DPWH Transparency Portal, BetterGov.ph's Flood Watch and flood-control dashboard, and the citizen-reporting tool Bisto Proyekto already let people browse flood-control projects (observed 9 December 2026). Parola does not replace them and does not compete on the map, where Flood Watch has real basemaps, terrain and a hazard layer that we do not. It adds a province-level review-priority layer on two questions those portals, as publicly presented, do not address: whether appropriated disaster funds were spent, and whether works recorded as awarded and completed appear in the public registry.

**Why the counts differ.** The map's 20,577 are DPWH flood-control contracts in the ICARE contracts file for FY2021-25 with an awarded status and valid coordinates (35,966 flood-control contracts in all years, 21,646 in FY2021-25, 20,618 once not-yet-awarded contracts are dropped, 20,577 with valid coordinates). The registry file has 9,855 rows, from a 4 August 2025 snapshot. By count, the registry holds 9,654 of the 21,646 FY2021-25 contracts (44.6%) and 9,651 of the 13,949 completed ones (69.2%). Neither figure is wrong; comparing the two is the registry-gap check, measured by contract value for FY2022-24 only.

**Design choices.** Contractor names are public on other portals; we chose not to show them, because our unit of analysis is the province and flags exist only there. **Proposals, not integrations, and untested:** overlaying hazard data such as Project NOAH flood maps could test whether unspent funds concentrate in high-exposure provinces, and field checks from citizen channels such as Bisto Proyekto could validate flags in a pilot. Both would need those operators' agreement.

---

# 4. Technology Stack

| Layer | Tool | Why |
|---|---|---|
| Data processing | Python 3.10+, pandas, numpy, pyarrow (`pipeline/requirements.txt`) | Reads the official Parquet files and writes small JSON files |
| Application | Next.js 16.5 with React 19 and TypeScript | Single-page app, no server-side secrets |
| Styling and components | Tailwind CSS 3.4 and shadcn/ui-style components (card, badge, button, written by hand) | Accessible, consistent, minimal dependencies |
| Map | Plain HTML canvas drawing of plotted coordinates | **No map library, no basemap tiles, no province boundary file.** The only third-party geometry is one decorative, public-domain land outline (Natural Earth), credited in section 8 |
| Fonts and charts | System fonts, no chart library | Nothing is fetched from outside the app |
| Data delivery | Pre-computed JSON committed to the repository: `app_data/` for the province board and `public/data/projects.json` (about 2.2 MB) for the map | **No database, no API keys, no calls to any external service at runtime.** The browser loads the JSON files from the app's own local server, so the demo works with Wi-Fi off once installed and built |
| Runtime | Node.js 20 or newer (tested on 22) | |
| Language | English and Filipino toggle in the page header | See below |
| Version control | Git and GitHub, MIT licensed | |

**Why offline, and what it means here.** Running with no network is our own design choice, not something the hackathon asked for. It removes any dependence on venue connectivity, accounts or keys, and it means a provincial office could run the tool on its own laptop. At runtime, nothing is sent to any external service: no CDN, no map tiles, no remote fonts, no analytics. The only request the running app makes is for its own data file from its own local server. Installing is different: `npm install` needs internet once, to fetch packages from the npm registry. Next.js also sends build telemetry by default, which is disabled in `next.config.mjs` (the repository contains no `.env` file). In testing, `npm run build` made 16 telemetry requests without that setting and none with it, and `npm run start` made none either way. The built app was also run with non-localhost DNS blocked, with no console errors, and `npm audit` reported no vulnerabilities.

**English and Filipino.** The interface can be switched between English and Filipino. This is part of the policy design and not only a feature: the intended readers include provincial board members, local journalists and citizens, and a transparency tool that only speaks one language is a weaker transparency tool.

**What the page contains** (one page):

1. A hero with the two headline figures, a line naming the intended users (COA, DILG and DPWH reviewers; a person decides and the tool only points) and the language toggle.
2. A "Provinces to review first" list of the 11 provinces with two or more flags (5 with both lead findings, 6 with one lead finding plus contractor concentration), shown alphabetically and not ranked, with an "Audit trail" and a "Review case file" button on each row. The review case file is a one-page printable sheet: the province's rules against their published thresholds, a box for context from the province (state of calamity declared, carry-over documented, registry lag, free text), the four human review steps and a reviewer block to complete by hand. It runs offline through the browser's print dialog, is English only, and nothing typed is saved or sent.
3. A map of 20,577 flood-control contracts (FY2021-25), plotted from the contracts file's coordinates. Province markers carry the number of flags.
4. A rules and thresholds panel read from `methodology.json`.
5. A sortable and filterable province table, and a province audit-trail panel that opens when you click a row. For each flag the panel shows the province's value, the published threshold, a TRUE or FALSE result and a bar with the threshold marked, with the peso figures behind a "Show figures" link. A "human review step" block below the rules states that the tool finds and decides nothing. The audit trail also shows the province's LDRRMF spend rate across FY2021-25 with an Improving, No clear change or Deteriorating label (see 5.7), shown beside the national rate.
5b. A printable review case file, opened from the audit trail: rules against thresholds, a box for the province's own context, the four human-review steps, a reviewer and decision block, and, for provinces with the registry-gap flag, a second page listing the completed contracts missing from the registry.
5a. An "Insights" tab, linked from the header, with three charts: a scatter of spend rate against registry gap for all 73 provinces with both cutoffs drawn, the distributions of the three indicators with the cutoffs marked, and the by-year spend rate and registry coverage. It shows where the cutoffs fall; it does not rank provinces.
6. A "how to read this" section with the caveats (registry lag and scope, "unspent is not lost", the Quick Response Fund usable only after a declared calamity, spent means expenditure, no payment data).
7. A nine-term bilingual (English and Filipino) glossary (LDRRMF, Quick Response Fund, spend rate, registry, registry gap, HHI, review-priority flag, audit trail, fiscal year), so a non-technical reader can follow every term on screen.
8. A footer with the data sources, the MIT licence and version, a status line that data is bundled with the app and nothing is sent to any external service, and this disclaimer: "Independent prototype. Not affiliated with, or endorsed by, any government agency." The disclaimer is deliberate: the tool is an independent prototype and does not present itself as official.

**Human oversight workflow.** The tool triages for review and decides nothing. Its intended use has four named steps:

1. **Triage.** The tool sorts provinces for review and shows which flags fire, with the rule and the underlying values. It finds and decides nothing. Each province audit trail opens with a "human review step" block saying so.
2. **Verify.** A designated review office (for example COA, DILG or DPWH) opens the audit trail and checks each flag against the source records.
3. **Ask the province for context first.** Before anything becomes a finding, the office asks the province about the known confounders: disaster events, funds lawfully carried over, or a registry that has not caught up. Only the office's own review can produce a finding.
4. **Decide and record.** A named officer chooses a proportionate response, such as a clarification request, an audit sample, technical assistance or a record correction. The outcome is logged in the agency's own system, and the thresholds are reviewed in public each year.

Flags and audit trails exist only at province level. No flag is ever attached to a single project, contractor or person.

**Privacy and PII safeguards.** Every committed file is aggregate, or public-record fields reduced to work type, place, fiscal year, status and value. No committed file contains contractor names, official names or any personal data. Free-text project titles were deliberately dropped from the map layer because some name people. The pipeline is open, so every number can be regenerated from the official dataset.

**Repository layout**

```
app/                 page and layout
components/          hero, map-explorer, board, context, app, and ui/ (card, badge, button)
lib/                 data.ts (loads the JSON), i18n.ts (English and Filipino text), utils.ts
app_data/            province board, methodology, registry coverage, two LDRRMF files (province and year level), province_geo
public/data/         projects.json (map layer), province_geo.json
pipeline/            01_ldrrmf.py, 02_flood_board.py, 03_project_map.py, 04_registry_vintage.py, 05_outline.py, 06_registry_missing.py, requirements.txt
docs/                SETUP-WINDOWS.md, screenshots
LICENSE.md
```

---

# 5. Methodology

## 5.1 Data and joins

| Join | Key | Result |
|---|---|---|
| DPWH contracts to flood-control registry | `contract_id` | All registry IDs exist in the contracts file. Registry cost versus contract budget agree on matched contracts (PHP 538.0 billion versus PHP 542.6 billion) |
| LDRRMF to SRE (LGU income) | Normalized province and LGU name, per fiscal year | 97.4% match overall, 100% in FY2022-23 |
| Contracts and LDRRMF to provinces | Province name through a crosswalk of about 10 rows | Handles renamed and split provinces (for example Davao de Oro, Cotabato, Mindoro Occidental and Oriental, Samar, Kalinga) |

**Scope of scored provinces.** NCR districts, highly urbanized and independent cities, and DPWH regional or cluster offices are excluded because their records are not comparable at province level. To be scored, a province needs at least 15 completed flood-control contracts, at least 20 flood-control contracts, and at least 3 LGUs with LDRRMF data. 73 provinces qualify.

Flood-control contracts are those with sector "Flood Control & Drainage", fiscal years 2021-25, with a named contractor, status Completed, On-Going or Terminated, and a budget above zero.

**How project records are attributed to provinces and places.** The flood-control registry's own coordinates are unusable (`has_valid_coords` is 0 on every row), so every project dot on the map uses the **DPWH contracts file's** latitude and longitude instead, restricted to valid coordinates inside the Philippines (about 99% of rows). Province attribution uses the contracts file's province field and the same crosswalk as the flags. A dot shows only the type of work, the place, the fiscal year, the status and the contract value. Work type is read from the contract description, and the place is the trailing location text; free-text titles are not copied, because some name roads after officials.

**The land outline is decorative only.** The map draws a national land outline behind the data. It takes no clicks, carries no labels or fields, and plays no part in attributing a project to a province, which is still done from the contracts-file coordinates described above. The outline is land only, with no internal province borders, on purpose: the available province geometry is out of date against our 73 scored provinces (it is missing Davao Occidental and still names Compostela Valley), so drawing those borders would have put a wrong line under the very province our worked example uses.

**A deliberate split: flags and audit trails exist only at province level.** Map dots carry no flags, no contractor names and no payment status. Aggregate statistics support a judgement about a province; an individual record does not support a judgement about anyone, and a map of single projects with risk labels would turn a triage tool into an accusation tool. The map exists so that citizens and reviewers can *see where* recorded flood-control work is, which is itself the transparency goal.

## 5.2 The three flags

**Flag A, registry gap.** For completed contracts in FY2022-24:

`registry_gap = 1 - (value of completed contracts present in the registry) / (value of all completed contracts)`

Flag A fires at a gap of 20.7% or more (the 75th percentile of the 73 provinces).

**Flag B, contractor concentration.** For all flood-control contracts in FY2021-25, `HHI = 10,000 x sum(share_i^2)`, where `share_i` is contractor *i*'s share of the province's flood-control contract value. Flag B fires at an HHI of about 1,175 or more (the 75th percentile). Conventional bands are under 1,000 (low), 1,000-1,800 (moderate) and over 1,800 (high). The app shows only statistics (HHI, top-contractor share, joint-venture share). **It never shows contractor names.** This flag is intentionally the third and supporting flag: concentration can reflect small local markets and is not evidence of improper conduct.

**Flag C, unspent LDRRMF.** For FY2021-25, `exec_rate = (reported LDRRMF expenditure) / (LDRRMF appropriation)` summed over the province's LGUs. Flag C fires at an execution rate of 44.4% or lower (the 25th percentile).

All thresholds are stored in `app_data/methodology.json` and shown in the app. `n_flags` is simply the count of flags that fire (0 to 3).

### 5.2.1 Why these numbers: where the cutoffs come from, and what happens if they move

**Short answer.** 20.73% and 44.45% are not standards. They are the 75th and 25th percentiles of the 73 scored provinces on each indicator, computed by `pipeline/02_flood_board.py` and stored in `app_data/methodology.json`. No law or circular sets a numeric benchmark for either measure: RA 10121 Sec. 21 sets a floor for how much to set aside (5% of regular-source revenue), not for how much must be spent. So a fixed legal line was not available, and we did not invent one. A relative cutoff answers the question a reviewer with limited capacity actually has: *of these 73 provinces, which should I look at first?*

**What each number means in plain terms.**

| Flag | Formula | Window | Cutoff | Reads as |
|---|---|---|---|---|
| A. Registry gap | 1 - (completed contract value present in the registry / all completed contract value) | FY2022-24 (FY2025 excluded: registry lag, see 5.6) | 20.73% (75th percentile) | In a province at the cutoff, about one peso in five of completed flood-control value is not in the public registry. |
| C. Spend rate | LDRRMF expenditure reported to BLGF / LDRRMF appropriation, summed over the province's LGUs | FY2021-25 | 44.45% (25th percentile) | A province at the cutoff reported spending a little under 45 centavos of each appropriated peso over five years. |
| B. Concentration (supporting) | HHI = 10,000 x sum of squared contractor value shares | FY2021-25, awarded and ongoing contracts | 1,175 (75th percentile) | The cutoff sits just above the conventional 1,000 "moderate" line; it is a supporting flag only. |

To be scored, a province needs at least 15 completed flood-control contracts, at least 20 contracts and at least 3 LGUs with LDRRMF data (5.1). These minimums stop a handful of contracts from producing an extreme percentage.

**Why percentiles and not a fixed line.** (1) No statutory numeric line exists, as above. (2) The unit of use is triage: a reviewer office can look at only so many provinces, so the tool sorts and the cutoff marks where the top of the queue ends. (3) Percentiles are published and reproducible: anyone can recompute them from the committed data. (4) The cost is stated plainly: about a quarter of provinces are flagged on each rule **by construction**, even if every province were doing well. A flag means "worst among comparable provinces in this dataset", not "failed a standard". It cannot show that any province did wrong, and nothing in this project validates the flags against ground truth; the pilot is where that would be tested.

**Sensitivity check (run Dec 9 on the committed `province_board.json`; all three cutoffs moved together).** Does the review list depend on choosing the quartile? We re-ran the flags at the worst fifth and the worst third and compared the provinces with two or more flags.

| Cutoff | Flag C at or below | Flag A at or above | Flag B at or above | Provinces with 2+ flags | Of today's 11 review-first provinces still listed | Tarlac (worked example) |
|---|---|---|---|---|---|---|
| Worst fifth (stricter) | 42.73% | 23.13% | 1,330 | 8 | 8 of 11 | Listed (spend rate 40.8%, gap 26.2%) |
| **Worst quartile (published)** | **44.45%** | **20.73%** | **1,175** | **11** | **11 of 11** | **Listed** |
| Worst third (looser) | 46.97% | 19.11% | 1,006 | 22 | 11 of 11 | Listed |

What this shows, without smoothing it over: the list is **nested**, not random. Loosening the cutoff to a third keeps all 11 provinces and adds 11 more, so no province drops out. Tightening it to a fifth keeps 8 of the 11 (Camiguin, Ifugao, Misamis Occidental, Negros Oriental, Nueva Vizcaya, Tarlac, Zambales and Zamboanga del Sur) and loses three (Apayao, Cotabato, Davao del Sur) that sit close to the line. Those 8 are flagged at all three cutoffs and are the most stable part of the list. **Tarlac, the worked example in the Policy Note and the demo, is one of the 8**: it fires the spend-rate flag (40.8% against 44.45%) and the registry-gap flag (26.2% against 20.73%) and still does so at the strictest cutoff tested, so the example does not depend on where the line is drawn. (An earlier draft used Davao del Sur, which is borderline: its gap of 23.08% falls just under the worst-fifth cutoff of 23.13%.) The exact quartile is still a judgement about reviewer capacity, not a precise boundary; a pilot office with more or less capacity should set its own cutoff, and the thresholds are in one JSON file so it can. We tested only these three cutoffs on province-level values; we have not tested other windows or other scoring minimums.


## 5.3 LGU-level analysis: run, but deliberately not published

We also ran two LGU-level rules to understand where unspent money concentrates, and report only the **aggregate counts**:

- **Persistent low spender:** spent under 25% of appropriation in 3 or more of the 5 years FY2021-25. 159 of 1,766 LGUs.
- **Below floor:** median LDRRMF appropriation is under 4% of total current operating income. 146 LGUs. The 5% legal floor is applied to *estimated* revenue, while our denominator is *actual* income, so a tolerance of 4% avoids flagging LGUs that fall under 5% only as an artifact of the denominator.

The per-LGU results are **not shipped** in the repository or the app, which has no LGU-level output at all. A list of named LGUs with flags against them would characterize individual local governments on an exploratory indicator, which is outside this project's ethics rules. The province-level shares derived from these rules feed the province audit trail only as aggregates.

## 5.4 Why three flags and not one score

The three pillars are essentially uncorrelated (Spearman rho between -0.09 and 0.08). A single weighted index would blend unrelated things and imply a hidden "risk" factor the data does not show. In testing, a prototype index was also only moderately stable: across 1,000 random weight draws, the median rank correlation with the baseline was 0.92 (5th percentile 0.73), and the median overlap of the top 15 was 11 of 15. We therefore report three separate flags with a "why flagged" panel for each, and no blended score.

## 5.5 Validation and data traps handled

- Registry-to-contracts joins were checked for ID integrity and cost agreement (5.1).
- LDRRMF and SRE units: SRE values from FY2018 onward are already in pesos despite an "In Php Million" header. Multiplying by 10^6 produced absurd incomes (median about 10^14), so values are treated as pesos.
- SRE column labels in the modern era are scrambled; the total current operating income column was identified by its full header path.
- LDRRMF duplicates: 42 duplicate year-LGU rows were removed, and column order shifts across 2020-2022 were handled.
- LDRRMF-to-income ratios above 25% (outliers up to 8,805% in FY2022 and FY2025, likely unit or entry errors) were excluded.
- The flood registry's own coordinates are unusable (`has_valid_coords` is 0 on every row, with latitudes such as 84 degrees), so contract-file coordinates (99% valid) are used wherever location is needed.
- DPWH contract data: 148 contracts with a budget of zero or less were dropped; "For Procurement" contracts have no contractor; 5.9% of non-completed contracts report 100% progress.
- **The 2022 IRA-to-NTA transition is a structural break** in LGU finances. We do not pool across it without noting this.

## 5.6 Limitations (please read before relying on any flag)

1. **Registry lag, not failure, in FY2025.** Registry coverage of completed flood-control value is 90% (FY2022), 89% (FY2023), 70% (FY2024) and only 5% (FY2025). Flag A therefore uses FY2022-24 only. The FY2025 gap reflects registry lag and must not be read as a failure. **Data vintage explains part of it.** The registry is a snapshot dated 4 August 2025 (`creation_date` on all 9,855 rows, per its data dictionary), about four months before the contracts snapshot of 29 November 2025 (per the contracts data dictionary). Works completed in between cannot appear in the registry: by contract completion date, about 32% of FY2025 completed contract value falls after 4 August 2025. That explains part of the FY2025 gap, not all of it, because FY2025 contracts completed on or before the registry date still show only about 8% coverage (260 contracts). **It does not explain FY2022-24:** only 20 of the 1,387 completed contracts missing from the registry in those years (about PHP 1.5 billion of the PHP 77.4 billion) carry a completion date after the registry snapshot. That is why Flag A uses FY2022-24, and the PHP 77.4 billion figure is essentially unaffected. These figures are for the 73 scored provinces, use the contracts file's `completion_date` field, and are reproduced by `pipeline/04_registry_vintage.py` (output committed as `app_data/registry_vintage.json`). Run nationally, the missing total is about PHP 121 billion; roughly PHP 43 billion of that sits in NCR, cities and regional or cluster offices, which the 73-province scoring excludes, and about PHP 0.3 billion in provinces below the minimum-sample rules. Even FY2024 may partly be lag.
2. **Payment status is unknowable.** The DPWH feed reports zero amount paid on every row. We therefore make no statement about whether any project was paid for. Flag A means only that the DPWH portal lists works as awarded and completed that are missing from the public registry.
3. **No hazard, damage or outcome data.** The dataset contains no typhoon, flood or damage records, so unspent Quick Response Fund money cannot be told apart from a province that simply had no disaster. For the same reason we show unspent money, **not worse disaster outcomes**: the data cannot show that unspent LDRRMF caused any harm. Unspent QRF is a readiness question, not non-compliance.
4. **Quartile thresholds are relative.** By construction about a quarter of provinces fall into the worst quartile on each flag. A flag means "worst among comparable provinces in this dataset", not "failed an absolute standard". We chose relative thresholds on purpose: the law sets no numeric execution standard to test against (carry-over is lawful), so any absolute cut-off would be invented. For a triage tool, whose job is to say where a limited number of reviewers should look first, ranking against peers is the appropriate question. If agencies later adopt absolute standards, the rule file can be changed and the board regenerated.
5. **"Unspent" means "appropriated but not reported as spent" in the SRE, and "spent" means expenditure, not obligation.** Obligated but unpaid amounts, trust-fund carry-over and reporting errors may all sit inside the unspent amount, and the data do not show obligations. The law carries unexpended balances forward. **The QRF is by design usable only after a declared calamity** (JMC 2013-1 Sec. 6.3), so a province with no declaration cannot spend it. The flags rank provinces against each other and do not say money was wasted or unneeded. We have not re-run Flag C on the 70% component alone at province level. At national level (all LGUs, FY2021-25) the 70% component was spent at 52%, so excluding the QRF does not remove the gap.
6. **The flags are uncorrelated and not a ranking.** Only five provinces carry both the registry-gap and the unspent flags. One province carries all three, which is a coincidence of three independent tails and not a combined verdict.
7. **Registry scope is undocumented.** The data-vintage check in item 1 explains part of the most recent year but says nothing about scope. We assume the public flood-control registry is meant to cover every completed flood-control contract, but the dataset does not document its scope. Part of the Flag A gap may therefore be a difference in scope rather than omission, which is one more reason Flag A is a prompt to ask DPWH, not a finding.
8. **Exploratory, one snapshot.** Province aggregation can hide variation among LGUs and contracts, small provinces are noisy, and nothing here is causal.
9. **Dependence on national transfers does not explain low spending in these data.** We tested the hypothesis that LGUs leaning more on national transfers spend less of the fund. Across 1,700 LGUs the relation is slightly positive (Spearman rho +0.20, p < 0.001), there is no effect within LGUs over time (r = +0.008, p = 0.47), and among the 73 provinces it is not significant (rho +0.16, p = 0.19). The data have no variable for assistance actually received, so this is an indirect test. We make no claim about why any province spends little, and the human review step asks the province first.

## 5.7 Direction of travel of the spend rate (context, not a flag)

Each province's audit trail also shows how its LDRRMF spend rate moved across FY2021-25. The rule is published on the page and in `methodology.json` next to the three flag thresholds: compare the province's mean spend rate in FY2024-25 with its mean in FY2022-23. A rise of at least 10 percentage points is **Improving**, a fall of at least 10 is **Deteriorating**, and anything in between is **No clear change**. Ten points was chosen because the median year-to-year swing in a province's spend rate is about 8 points, so smaller changes are within normal noise.

The panel also shows the province's change minus the national change (for example, "Compared with the national change: +0.6 pp"). **That relative figure is supporting information only and is not used for the Improving, Deteriorating or No clear change label**, which comes from the ten-point rule alone. It helps a reader see that a province that moved 8.9 points against a national 8.4 has essentially tracked the country. Each bar in the chart is marked as context (FY2021), baseline (FY2022-23) or recent (FY2024-25), so the excluded year cannot be mistaken for part of the comparison, and the caution that improving means spending more, not spending well, sits directly under the verdict.

Four cautions travel with it wherever it appears:
1. **FY2021 is drawn but not used in the comparison**, because the 2022 Mandanas-Garcia ruling changed the revenue base and the years are not like-for-like.
2. **The national rate moved too.** Over the same comparison the national spend rate rose 8.4 points, from 42.7% to 51.0%, and it is shown beside every province. Much apparent improvement is the whole country moving, not one province acting.
3. **It is a direction of travel over five annual observations, not a forecast**, and it is not a flag. No trend is computed for the registry gap, because registry coverage lags in recent years.
4. **"Improving" means a province is spending more of its fund, not that it is spending it well.** The data cannot tell us about quality.

Across the 73 scored provinces: 20 improving, 49 no clear change, 4 deteriorating. The data is annual and the latest full year is FY2025, so the tool is **not real-time**.

---

# 6. Insights and Analyses

## 6.1 Findings

**Finding 1. Disaster money goes unspent, and the problem is persistent.**
- Nationally, LGUs appropriated PHP 60.1 billion for LDRRMF in FY2025 and reported spending PHP 30.1 billion (50%). QRF execution was 35% (PHP 6.3 billion of PHP 18.0 billion).
- Weighted national spend rates for FY2018-25 were 39%, 45%, 64%, 53%, 41%, 44%, 52% and 50%. Unspent amounts were PHP 14.7, 15.8, 15.4, 17.1, 34.9, 27.7, 27.3 and 29.9 billion, for PHP 182.7 billion in total.
- The jump in unspent peso value after 2021 coincides with the larger appropriations that followed the Mandanas-Garcia transition (appropriations rose from PHP 36.6 billion in FY2021 to PHP 59.2 billion in FY2022).
- Across the 73 scored provinces, PHP 115.6 billion of FY2021-25 LDRRMF appropriations (of PHP 214.3 billion) is not reported as spent, an aggregate spend rate of 46%.
- Persistence matters more than any one year: 159 LGUs spent under 25% of their appropriation in at least 3 of the 5 years FY2021-25. In an earlier FY2018-25 pass over 1,462 LGUs, 298 LGUs (20%) spent under 25% in at least 3 of 8 years and held about 53% of the unspent amount.

**Finding 2. A meaningful share of completed flood-control work is missing from the public registry.**
- In the 73 provinces, PHP 77.4 billion of the PHP 437.6 billion of flood-control contract value completed in FY2022-24 (17.7%) is listed by the DPWH portal as awarded and completed, but is missing from the public flood-control registry.
- Registry coverage of completed national value: 90% (FY2022), 89% (FY2023), 70% (FY2024), 5% (FY2025, lag). The weak spot is not a few provinces but a declining *trend* in how promptly the registry is updated.

**Finding 3. The flags are independent, and most provinces are not flagged on multiple dimensions.**
- Provinces by number of flags: 28 with none, 34 with one, 10 with two, 1 with all three.
- Five provinces carry both the registry-gap flag and the unspent flag.
- Because the three dimensions are uncorrelated, a province's registry record says nothing about its LDRRMF execution. Review should look at each dimension separately.

**Finding 4a. Few provinces are changing direction, and most apparent improvement is the whole country moving.**
- Across the 73 scored provinces, 20 are Improving, 49 show No clear change and 4 are Deteriorating on the spend-rate rule in 5.7.
- The national spend rate rose from 42.7% (FY2022-23 mean) to 51.0% (FY2024-25 mean), a move of 8.4 points, so most of the apparent improvement is a national shift. "Improving" means spending more of the fund, not spending it well.

**Finding 4. Concentration is real at office level but modest nationally (supporting).**
- Nationally, the top 10 contractors hold about 9.4% of PHP 3.94 trillion of DPWH contract value for FY2021-25. At DEO level, among 203 offices with 15 or more flood-control contracts, the median HHI is 1,092, the 75th percentile 1,628 and the maximum 9,482. This is a context statistic and a reason to publish HHI as structure, not a claim about any firm.

## 6.2 How to read a flag

A flag means: *this province is in the worst quartile of the 73 on this indicator, so a reviewer should look at the supporting records first.* The app shows the underlying values (peso amounts, counts, rates) and the rule that fired. It never produces a verdict, and it never names an individual or firm.

## 6.3 Recommendations: who acts, under what authority, and how

Statutes and constitutional provisions are cited as the legal basis. Where a specific circular, order or guideline would carry the change, it is described as a *proposed mechanism to be confirmed with the agency*, because we did not verify the current text of those instruments.

**R1 (lead). Consolidate and publish what LGUs already report on the LDRRMF, with balances and their age (OCD as NDRRMC Secretariat, with DBM, DILG and COA; LGUs report).**
- *Action:* Under the NDRRMC's power to monitor LDRRMF releases and utilization (RA 10121 Sec. 6(i)), form an NDRRMC Technical Working Group, with OCD as secretariat and lead for consolidation and DBM, DILG and COA as members, to amend JMC 2013-1 Sec. 7 so the monthly and annual LGU reports (and the quarterly Full Disclosure Policy form on LDRRMF utilization, FDP Form 8) are consolidated in one open, machine-readable file showing, for the QRF and the rest of the fund, appropriation, obligation, expenditure, unexpended balance and the year of origin of each carried-over balance. LGUs remain the reporting units: asking the audited party to lead its own transparency reform would weaken the ask. Anyone could then see which LGUs hold balances approaching the five-year reversion in RA 10121 Sec. 21, and which hold unspent QRF with no declared calamity, which is lawful.
- *Authority:* RA 10121 Sec. 21 supplies the clock and Sec. 6(i) the NDRRMC's monitoring role. JMC 2013-1 Sec. 7.1 and JMC 2014-1 Sec. 7.1.10 already require the reporting, to different recipients (the Regional DRRM Council through the OCD regional office with DILG and DBM copies, and the local COA with OCD regional and DILG copies), so the amendment should join them into one filing that OCD consolidates. JMC 2013-1 Sec. 8.0 makes that circular the document to amend. This changes what is consolidated and published, not who must report. We have not checked whether OCD already consolidates these reports, and we have not exhaustively checked whether either JMC has been amended. JMC 2014-1 Sec. 9.0 supersedes only earlier issuances on establishing local DRRM offices, so it does not displace the LDRRMF reporting in JMC 2013-1.
- *Why the data points here:* FDP Form 8 has lines for continuing appropriations and for prior-year balances held in the special trust fund, by year (we reviewed one completed form, so we cannot say how consistently LGUs fill it). On the national side, agencies already report unobligated allotments and unpaid obligations, with ageing of unpaid obligations, under COA-DBM Joint Circular No. 2019-1; that circular does not cover LGUs. Much of our uncertainty (obligated versus unspent, carry-over versus slow execution) comes from not being able to see these fields together across LGUs. The recommendation would remove our carry-over caveat; it would not remove our other limits (registry scope, no outcome data).

**R2. Add an LDRRMF utilization and disclosure criterion to the Seal of Good Local Governance (DILG).**
- *Action:* Use the SGLG's existing disaster-preparedness area. Add a utilization-rate and balance-disclosure indicator that rewards LGUs with sustained execution and public disclosure, and does not penalize LGUs that hold carry-over balances with a documented plan.
- *Authority:* SGLG is administered by DILG under RA 11292, and its assessment criteria are set by DILG. We have not checked the current cycle's issuance, so adding the indicator is a proposal to confirm with DILG.
- *Why:* it needs no new money or law and fits an incentive DILG already runs. The Disaster Preparedness criteria in the Seal law (RA 11292, Sec. 7(b), text checked) cover plans, structures, early-warning and evacuation systems and equipment, not fund execution, so an execution and disclosure indicator would fill a gap. The PFM Roadmap rates its SGLG-linked reward for LGU PFM performance as low priority (DBM, n.d., SFA 10), so this is a small change to an existing programme, not a new reward. Our aggregate LGU-level analysis (persistent low spenders: 159 LGUs) shows that a transparent utilization indicator is computable from data BLGF already holds.

**R3. Risk-based audit targeting and a standard trust-fund table (COA).**
- *Action:* Use published, rule-based indicators such as Flags A and C to choose where to sample LDRRMF balances and flood-control records first, and require a standard table of LDRRMF and special-trust-fund balances in annual audit reports of LGUs.
- *Authority:* COA's constitutional audit mandate and PD 1445. Whether and how COA adopts such indicators in its audit planning is for COA to decide; we propose it as a mechanism, not as an existing practice.
- *Why:* audit capacity is finite; a transparent rule list beats ad-hoc selection and can be challenged and improved in public. The PFM Reforms Roadmap already lists a strategic initiative to follow up systematically on audit findings related to disaster risk reduction and management (DBM, n.d., SFA 9); our rules would add an earlier step, where to sample first.

**R4. A standing registry-reconciliation duty, with a public result (DPWH).**
- *Action:* Reconcile completed contracts against the public flood-control registry on a fixed schedule (for example monthly for newly completed contracts), publish the number of unreconciled contracts and their value by province and year, and repair the registry's coordinate fields. This applies to works DPWH implements; flood works that LGUs implement themselves with the LDRRMF (JMC 2013-1 Sec. 5.1.7) fall outside the DPWH registry and are covered by R1.
- *Authority:* DPWH's responsibility for its own project data systems. The vehicle (for example a department order or equivalent internal issuance) is a *proposed mechanism to be confirmed with DPWH*, and the duty is consistent with the procurement transparency aims of RA 12009 and its implementing rules.
- *Why:* the gap is a data-pipeline failure that DPWH can close. Coverage fell from about 90% to 70% between FY2022 and FY2024, and 0% of registry rows carry valid coordinates.

**R5. Ask for a funding-position statement before discretionary national disaster support (DBM, NDRRMC, OCD).**
- *Action:* When an LGU seeks discretionary national disaster assistance, ask it to show its own LDRRMF, QRF and special-trust-fund position first.
- *Authority:* a *proposed* condition for DBM and NDRRMC to add to the guidelines for discretionary calamity support and QRF replenishment. We have not verified the current text of those guidelines, so the fit must be confirmed.
- *Option considered and rejected:* withholding or reducing the NTA of low spenders. The LGU share of national taxes is constitutionally automatic and a penalty on aggregate transfers would hit residents, so the recommendation stays with discretionary support only.

**R6. Pair review with technical assistance, not only penalties (DILG, League of Provinces).**
- *Action:* Where low execution is persistent, offer procurement and budget-execution support first, because after Mandanas-Garcia many LGUs received larger shares without matching staff.
- *Authority:* DILG's capacity-development role and the devolution transition plan under EO 138.
- *Why:* the data cannot separate "will not" from "cannot", and a policy should not assume the first. JMC 2014-1 (Secs. 4.1-4.3) makes the local DRRM office mandatory, with four mandatory positions funded from the LGU's General Fund; it shows the capacity the law expects, not the capacity LGUs have, and we have no staffing data.

**R7. Put LGU execution on the COMPASS agenda (DBM and DILG, through the COMPASS Council).**
- *Action:* Ask the Council, when it prepares its implementing guidelines, to consider LDRRMF execution (appropriation, obligation, expenditure, unexpended balance and its age) and reconciliation of completed works against the public registry as standard disclosure fields. Ask DILG to consider COMPASS disclosure within the Seal of Good Local Governance, which DBM reports it may do.
- *Authority:* EO 126 as reported by DBM (official text not reviewed), with the Council's pending guidelines as the vehicle. This is a proposal, and the guidelines may already say something different.
- *Why:* as observed in December 2026, COMPASS follows money to the LGU (transfers) but not what the LGU does with it. Parola asks that next question, and is a prototype of an oversight layer that could run on COMPASS-style data, not a competitor to it.

## 6.4 Feasibility and risks

- **Feasible now:** R1, R2, R3 and R4 are, we expect, administrative changes inside existing mandates that need no legislation, subject to confirming each mechanism with the agency.
- **Needs coordination:** R1 requires an NDRRMC Technical Working Group with OCD, DBM, DILG and COA to amend JMC 2013-1, and R5 requires agreement across DBM, DILG and NDRRMC, which already coordinate on LDRRMF through joint circulars. R7 depends on the COMPASS Council's guidelines, which we have not seen.
- **Risks:** (a) publishing flags can be read as accusation, which is why this project reports review priorities, shows evidence and publishes rules; (b) quartile cut-offs will always flag about a quarter of provinces, so agencies should adopt absolute standards once baseline data exist; (c) indicators can be gamed once published, which is an argument for rotating audit samples and for validating against source records, not for secrecy.

## 6.5 What the board does *not* tell you

It does not tell you who is responsible, whether any project was paid for, whether any project was built properly, or whether unspent money was needed. It tells a reviewer where to look first.

## 6.6 Implementation roadmap

Each step uses an existing mandate and produces a public output. The pilot is voluntary and uses published rules, so no province is singled out. Timings and targets are proposals for discussion, not commitments by any agency.

| Phase | Step | Owner | Output and success measure |
|---|---|---|---|
| Months 0-3 | Publish the rule file and data dictionary; brief COA, DILG, DBM, DPWH and NDRRMC; agree on the review workflow; convene the NDRRMC Technical Working Group and draft the amendment to JMC 2013-1 Sec. 7 (R1); put R7 to the COMPASS Council | Parola author with agency focal points and DILG | Rules adopted for the pilot; a named reviewer in each agency |
| Months 3-6 | Pilot in 5 to 10 volunteer provinces, mixing flagged and unflagged; reviewers verify flags against source records | DILG regional offices, COA audit teams, provincial boards | Share of flags confirmed, explained (lag, carry-over) or corrected; false-positive rate published |
| Months 6-9 | Issue the R1 amendment to JMC 2013-1 Sec. 7; DPWH starts the R4 reconciliation and publishes the first report | DBM, DILG, BLGF; DPWH | Trust-fund balance and age fields in reports; first public reconciliation |
| Months 9-12 | Add the LDRRMF indicator to the next Seal of Good Local Governance cycle (R2); COA uses the rules in audit planning (R3) | DILG; COA | Indicator in the assessment; audit sample drawn using published rules |
| Months 12-24 | Review thresholds against pilot results; consider absolute standards; extend to all provinces and cities; scale technical assistance (R6); if the Council adds the fields, test the 6.7 design on COMPASS data | All agencies; League of Provinces; DBM | Revised public thresholds; a proposed registry-coverage target (our suggestion, with no basis in current regulation); a tested or rejected COMPASS mapping |

---

## 6.7 COMPASS integration design (a roadmap item, not work done)

The table shows which COMPASS module could feed each Parola input. **We have not used the COMPASS API or run anything on COMPASS data.** The strongest fit is identity: our province matching relies on a crosswalk of about ten manual rows because the files we join are linked by normalized names, whereas COMPASS's National Tax Allotment data is documented as carrying PSGC codes down to barangay level, which would make the join exact.

| Parola input | Source used now | COMPASS module (observed December 2026) | Status |
|---|---|---|---|
| Province and LGU identity | Name matching with a crosswalk of about 10 rows | National Tax Allotment data with PSGC codes | Exists today; would replace name matching; untested |
| LGU revenue base for the 5% floor check | BLGF Statement of Receipts and Expenditures | National Tax Allotment and Local Government Support Fund transfers | Exists today, but covers transfers only, so partial |
| LDRRMF and QRF appropriation, obligation, expenditure, unexpended balance and its age | BLGF LDRRMF panel (no obligation or balance age) | None of the 25 documented endpoints names it | Requested (R1, R7) |
| Completed flood-control works and registry completeness | DPWH contracts file and public registry (BetterGov.PH) | None named; DBM reports EO 126 points to project and completion data for national agencies | Requested (R4, R7) |
| Province flags and audit trail | Parola published rules | Not a COMPASS function; an analytical layer reading the documented API (key required) | Design only; not built or tested |

Status reflects the COMPASS portal and API documentation as observed in December 2026, and may change. "Requested" rows are what we ask the COMPASS Council to consider; as far as we could see, nothing in them exists today.

---

# 7. Setup and Installation Guide

Commands are for **Windows PowerShell**. Requirements: Node.js 20 or newer (LTS from https://nodejs.org) and Git (https://git-scm.com). After installing either, close PowerShell and open a new window. No database and no API keys.

## 7.1 Run the dashboard

```powershell
node -v                      # should print v20 or higher
git clone https://github.com/allimdlv/icare2026-amdv-parola.git
cd icare2026-amdv-parola
npm install                  # needs internet ONCE
npm run build
npm run start                # then open http://localhost:3000
```

> **Do the install and build BEFORE you go anywhere without reliable internet.** `npm install` needs internet once (it downloads packages from the npm registry). After `npm install` and `npm run build` have succeeded, `npm run start` needs no network at all, and Next.js build telemetry is disabled in `next.config.mjs`.

**Offline use:** run `npm install` and `npm run build` once while online. After that, `npm run start` needs no internet.

If port 3000 is busy: `$env:PORT=3100; npm run start`, then open http://localhost:3100.

For development with hot reload, use `npm run dev` instead of build and start.

## 7.2 (Optional) Regenerate the data from the official dataset

Not needed for the demo: the committed JSON is what the app uses. Requires Python 3.10+, `pandas`, `numpy` and `pyarrow` (all in `pipeline/requirements.txt`), and Git LFS, because the official data repository stores Parquet files in Git LFS (a large download).

```powershell
git lfs install
git clone https://github.com/ncpag-gritlabs-upd/ICARE-2026-Policy-Hackathon C:\path\to\ICARE-2026-Policy-Hackathon
cd pipeline
pip install -r requirements.txt
python 01_ldrrmf.py C:\path\to\ICARE-2026-Policy-Hackathon ..\app_data
python 02_flood_board.py C:\path\to\ICARE-2026-Policy-Hackathon ..\app_data
python 03_project_map.py C:\path\to\ICARE-2026-Policy-Hackathon ..\public\data ..\app_data
# optional: reproduce the registry data-vintage check (run after 02; reads province_board.json)
python 04_registry_vintage.py C:\path\to\ICARE-2026-Policy-Hackathon ..\app_data
# optional: rebuild the decorative land outline from the Natural Earth file (pip install shapely first)
python 05_outline.py C:\path\to\ne_10m_admin_1_states_provinces.geojson ..\app_data
# the case file's list of completed contracts missing from the registry (run after 02; writes app_data/registry_missing.json)
python 06_registry_missing.py C:\path\to\ICARE-2026-Policy-Hackathon ..\app_data
```

Run the scripts in this order, because `02_flood_board.py` reads the output of `01_ldrrmf.py`. They overwrite the committed JSON. After regenerating, rebuild the app with `npm run build`.

A shorter copy of these steps is in `docs/SETUP-WINDOWS.md`.

---

# 8. Data Source(s)

All data comes from the official ICARE 2026 Policy Hackathon data repository: **ncpag-gritlabs-upd, ICARE-2026-Policy-Hackathon**, https://github.com/ncpag-gritlabs-upd/ICARE-2026-Policy-Hackathon (accessed December 2026). **Data vintage:** DPWH contract status is as of 29 November 2025 per the contracts data dictionary; the flood-control registry is a snapshot dated 4 August 2025 (`creation_date` on all 9,855 rows); LDRRMF covers FY2018-25, and FY2025 figures are preliminary. **One supplemental dataset is used, declared here:** the Natural Earth 1:10m Admin 1 land outline (public domain, naturalearthdata.com), drawn only as a decorative backdrop to the map. It is not used in any score, flag or figure. Every analytical number comes from the official ICARE 2026 dataset. COMPASS and other portals are cited for context only, and no data was taken from them. No scraping was done. No personal data is used or published.

| Dataset | Provider (as documented in the official repository) | Used for |
|---|---|---|
| LDRRMF by LGU, FY2018-25 (`data/LGF/LDRRMF/lgu_ldrrmf_2018_2025.parquet`) | Bureau of Local Government Finance (BLGF), via its eSRE, LIFT System and ENRD Management Tool (https://blgf.gov.ph/lgu-fiscal-data/) | Flag C and LGU rules: appropriation and expenditure by LGU, 70% and 30% (QRF) components |
| Statement of Receipts and Expenditures (SRE) (`data/LGF/SRE/lgu_finance_1992_2025.parquet`) | BLGF | Total current operating income for the 5%-floor proxy |
| DPWH contracts, 2016-2026 (`data/BetterGov/DPWH_Projects/dpwh_contracts_2016_2026.parquet`) | BetterGov.PH (https://bettergov.ph, CC0 1.0), compiled from DPWH records | Flags A and B: contract value, status, contractor, province |
| Flood-control projects registry (`data/BetterGov/Flood_Control/bettergov_flood_control_projects.parquet`) | BetterGov.PH (https://bettergov.ph, CC0 1.0) | Flag A: the public registry used for the completeness check |

Statutes and issuances cited: Republic Act No. 10121 (2010; text of Secs. 6(i) and 21 checked against https://faolex.fao.org/docs/pdf/phi136578.pdf); NDRRMC-DBM-DILG Joint Memorandum Circular No. 2013-1 (25 March 2013, read in full); NDRRMC-DILG-DBM-CSC Joint Memorandum Circular No. 2014-1 (April 2014, read in full; Secs. 4.1-4.4 and 7.1.10 used); DBM Local Budget Circular No. 130 (2020), used only to see that JMC 2013-1 is still cited; COA-DBM Joint Circular No. 2019-1 (1 January 2019, national agencies only); DBM, PFM Reforms Roadmap 2024-2028 Midterm Update, Reform Action Plans for SFA 9 and SFA 10 (https://www.dbm.gov.ph/index.php/ph-pfm-reforms-roadmap-2024-2028-midterm-update); Republic Act No. 7160 (Local Government Code, 1991); Republic Act No. 11292 (Seal of Good Local Governance Act, 2019; Sec. 7(b) checked against the Senate text); Republic Act No. 12009 (New Government Procurement Act, 2024); Presidential Decree No. 1445 (Government Auditing Code, 1978); 1987 Constitution, Art. IX-D; *Mandanas v. Ochoa* and *Garcia v. Ochoa*, G.R. Nos. 199802 and 208488 (2018); Executive Order No. 138 (2021); Executive Order No. 126 (2026), cited as reported in DBM press releases (https://www.dbm.gov.ph/index.php/management-2/4275-follow-every-peso-pbbm-orders-gov-t-wide-disclosure-of-budget-procurement-project-data-through-dbm-compass), not from the official text. Those press releases, the COMPASS portal (https://compass.gov.ph, observed December 2026), and the DPWH Transparency Portal (https://transparency.dpwh.gov.ph), BetterGov.ph's Flood Watch (https://flood-control.bettergov.ph) and flood-control dashboard (https://bettergov.ph/flood-control-projects) and Bisto Proyekto (https://bisto.ph), all observed 9 December 2026, are cited for context only; no data was taken from any of them and no COMPASS data is used in any analysis.

Land outline: Made with Natural Earth (public domain), naturalearthdata.com. Natural Earth is public domain and requires no attribution; it is credited here by choice. Apart from this decorative outline, the map uses only the contracts file above, with no basemap or tile service.

Data caveat from the provider: FY2025 BLGF figures are preliminary and subject to BLGF audit. The BetterGov.PH suite is released under CC0 1.0 Universal and compiles public records from the DPWH, among other sources.

Ethical-use statement: this project follows the hackathon's ethical-use rules. Findings are structural and exploratory. They are published with their rules and limitations so that anyone can check them.

---

# 9. Video Pitch Presentation Link

Parola preview (finals): https://youtu.be/0Jgn1td-Ut4

Stage 1 submission (as Bantay-Baha): https://youtu.be/-xJCmiTeIAw

---

*Disclaimer: Parola provides review priorities for public-sector oversight. It does not allege or imply corruption, fraud or wrongdoing by any person, office, contractor or LGU.*
