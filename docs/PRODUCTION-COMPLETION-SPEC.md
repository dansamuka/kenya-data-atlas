# Kenya Data Atlas — Production Completion Specification

**Document ID:** KDA-SPEC-P43-P60  
**Version:** 1.6-draft — data-first, AI-native execution edition, autonomous execution to a single final human gate (16 December 2026)  
**Prepared:** 12 December 2026  
**Status:** Revised proposed implementation authority; user-requested planning changes incorporated; repository adoption, release scope and implementation remain subject to governance. Not evidence of completed work.  
**Repository:** https://github.com/dansamuka/kenya-data-atlas  
**Public application:** https://dansamuka.github.io/kenya-data-atlas/#/  
**Engineering standards:** https://github.com/dansamuka/Devrules  
**Recommended repository location:** `docs/PRODUCTION-COMPLETION-SPEC.md`

> **Revision 1.1 note.** Changes from 1.0 are tagged **[R-nn]** inline and listed in the revision log (section 15). They come from the 12 December 2026 status review, which ran `npm test`, each validator, a live-site walkthrough, a headless-browser and axe audit of a local copy of `61b9877`, and deep-link tests with CPU throttling. Findings verified there are classified VERIFIED_CODE or VERIFIED_RUNTIME below. Everything else in 1.0 is unchanged.

> **Revision 1.2 note.** Version 1.2 changes priorities, not standards. It treats the versioned, sourced, current data layer as the primary product, with the website and AI assistants as its two main consumers, and splits the programme into a stabilisation step and three release tiers (section 3.6). Changes are tagged **[R-20]** to **[R-28]** and listed in section 15.2. Every 1.1 ticket is kept; some move between P0, P1 and P2, and five tickets are added.

> **Revision 1.6 note.** Removes every interim human intervention. Sessions S01–S24 run to completion on automated gates and an independent-context QA agent; every decision that needs a person (approvals, merges, interviews, rights, disputed statistics, model promotion, privacy, ownership, reviewer sign-off) is recorded in one Final Human Gate register and resolved once, at S25/P60. Until then each such decision takes its pre-declared conservative default. See the controlling amendment at the end of this document.

> **Revision 1.4 note.** Removes every project timeline, time-box, dated milestone and effort estimate. Work on any session may start immediately when capacity is available; the session order is no longer a schedule. Technical prerequisites still gate only the integration that actually consumes a prerequisite's output, and every acceptance gate is unchanged. Hotfixes deploy publicly on passing automated gates (1.6: no maintainer approval step). Changes are tagged **[R-38]** to **[R-40]** and listed in section 15.4.

> **Revision 1.3 note.** Incorporates the AI implementation assessment and runbook into the specification itself. Adds 25 core and six conditional session packages, explicit primary-ticket ownership and prerequisite slices, acceptance gates, independent-context QA, machine-access tests and persistent handovers. All 174 original ticket IDs and historical statistical requirements remain. This edition supersedes the separate v1.2 execution runbook for scheduling.

## 1. Mandate

Complete Kenya Data Atlas (KDA) as an independent, source-auditable national statistical and geographical intelligence platform. It must enable citizens, researchers, journalists, investors and policymakers to understand Kenya from national to local level, compare places, inspect historical changes, assess county development and fiscal delivery, and trace every published result to its evidence.

The objective is not to maximise the appearance of completion. The objective is to maximise **defensible information, statistical integrity, usability, accessibility and sustainable operational reliability**. The finished product must be useful even where official evidence is incomplete.

**[R-20]** **Product priority.** The primary product is the data layer: every published value available as stable, versioned, machine-readable files with source, reference period, release date and evidence class, refreshed on its publisher's cycle. People increasingly reach statistics through AI assistants, which can only answer reliably from sources like this; the same assistants can generate charts and comparisons on request. KDA therefore competes on being correct, current, citable and complete at local level, and invests in interface features only where they serve a validated user need (P43-10). The website remains a core consumer of the data layer, built lean: fast place pages, a map, search and downloads.

This specification converts the preceding repository-informed audit into an executable successor programme. It does not supersede statistical policy, rewrite historical phase acceptance criteria, authorize speculative estimates or certify the current live application.

### 1.1 Non-negotiable principles

1. Never fabricate a value, substitute a parent geography's value, split totals arbitrarily, force a geographical match or present a proxy as the target measure.
2. Distinguish direct, derived, secondary and modelled evidence using the existing source-tier policy. Do not silently redefine existing tier codes.
3. Distinguish governance completeness, numerical coverage, applicability, official-observed coverage, historical depth and freshness.
4. Preserve reference period, release vintage, geography vintage, denominator, units, source lineage and uncertainty.
5. Prefer truthful absence over false precision; nevertheless exhaust feasible, permitted source and estimation methods before closing a gap.
6. Do not infer personal causal performance from county outcomes, political tenure or observational correlations.
7. Existing functionality, historical releases and evidence must not be lost during refactoring.
8. A phase closes only on independently reviewable evidence, not on a roadmap edit, generated status assertion or passing self-referential check.
9. Public data must be freely discoverable; restricted source data must remain restricted.
10. Keep the static public architecture unless a documented measured requirement justifies added infrastructure.

### 1.2 Scope boundaries

**Core production scope:** public data, geography, statistical engine, CountyIQ, maps, profiles, comparisons, search, series, provenance, exports, communications, accessibility, performance, security, maintenance and release verification.

**Conditionally scoped extensions:** external API, development-project integration, opportunity finder, additional indicator families, advanced forecasting, bilingual editorial expansion and enhanced exports. Each requires an explicit product decision, source-rights review and acceptance criteria. Lack of an optional extension must not be disguised as implementation failure of the core.

**Not authorized:** destructive repository cleanup, live deployment without release approval under the existing workflow, publication of restricted microdata, new paid infrastructure, removal of historical evidence, automatic lowering of statistical gates, or rewriting previous phase definitions.

**[R-15]** Reversible archival is not destructive cleanup: archiving one-off workflows and merged branches is allowed when each item is first preserved (tag, bundle or archive folder) and the action is recorded, following the P38/P39 precedent. Deleting evidence remains prohibited.

## 2. Baseline and audit evidence

### 2.1 Repository snapshot inspected during the preceding audit

| Item | Recorded baseline | Qualification |
|---|---|---|
| Main SHA | `61b9877b4d7f6d06ac35891c50f4c680fe985c2d` | Returned by GitHub branch endpoint; recheck before implementation |
| Commit date | 27 September 2026 | P42 published small-area estimate promotion commit |
| Latest status workflow returned | 27 November 2026, successful | Does not establish current deployment or operational health |
| Historical release | v1.0.0, P00–P17 documented closed | Historical release acceptance is not current production certification |
| P18–P35 | Existing governed completion programmes | Preserve their original denominator and acceptance semantics |
| P36–P40 | Marked complete in inspected successor ledger | Reconcile evidence where relevant; do not reopen by default |
| P41–P42 | Marked in progress | Evaluate against their own acceptance criteria before closure |
| Geography registry | 1 country, 47 counties, 290 constituencies, 1,450 wards; total 1,788 | Verify current registry and boundary vintages |
| Local-54 universe | 96,498 cells: 2,538 county, 15,660 constituency, 78,300 ward | 93,960 child-level cells; frozen contract |
| Local-54 numeric evidence | 7,762 cells (8.04%) | From inspected summary, not a new recomputation |
| Local-54 governed closures | 88,736 cells (91.96%) | Includes 12,180 not applicable; not numeric observations |
| Local-54 unclassified | 0 | Rebuild and independently validate |
| Historical numeric baseline | 6,007 cells (6.22% rounded) | Gain to inspected snapshot: 1,755 cells, about 1.82 percentage points |
| Legacy completeness | 20,115/20,115 governed slots resolved | Separate programme; not comparable to Local-54 denominator |
| Known evidence constraints | Mandera East/Lafey 10 withheld ward joins; Narok FY2024/25 fiscal score withheld; longitudinal composite withheld | Reverify current status; retain honest limitations until resolved |
| **[R-01]** Validation suite at baseline SHA | `npm test` exits 1 at `distribution:validate`: "manifest checksum drift for data/results/county-results.json" (manifest generated 23 Sep; file changed 27 Sep). Run individually, `p28`, `p38`, `p40`, `p41` and `p42` validators also fail. | VERIFIED_RUNTIME (status review, 12 Dec 2026). Because `npm test` chains with `&&`, P16/P17 checks no longer run end to end. |
| **[R-01]** Scheduled workflows | Last successful status run 27 Nov 2026, about 60 days after the last commit (27 Sep) | RISK/HYPOTHESIS: GitHub disables scheduled workflows in public repositories after 60 days without activity. Verify in P59-08. |
| **[R-01]** Local-54 numeric coverage by level | County 2,537/2,538 applicable cells; constituency 885/13,630 (6.5%); ward 4,340/68,150 (6.4%) | VERIFIED_ARTIFACT, recomputed from the slot ledger. Only land area, population and registered voters reach every ward. |
| **[R-01]** Freshness at baseline | CPI and USD/KES to July 2026; policy rate to 11 Aug 2026; Pulse T-bill card to Dec 2025; EPRA to 15 Aug–14 Sep 2026; fiscal layer FY2024/25; Opportunity Finder reviews overdue since 30 Sep 2026; `next_expected_release` empty for all 9,994 series | VERIFIED_ARTIFACT and VERIFIED_RUNTIME. See P44-11. |

### 2.2 Local-54 status breakdown

| Disposition | Cells |
|---|---:|
| Published direct | 3,643 |
| Published derived | 2,364 |
| Published modelled | 1,755 |
| Official unavailable | 38,281 |
| Governed unavailable | 38,265 |
| Not applicable | 12,180 |
| Boundary unresolved | 10 |
| **Total** | **96,498** |

Excluding the 12,180 not-applicable cells, numeric coverage is 7,762 / 84,318 = approximately 9.21%. This denominator does not imply that all remaining cells are realistically obtainable.

### 2.3 Documentation drift to resolve

| Metric | README historical baseline | Inspected distribution manifest |
|---|---:|---:|
| Indicators | 98 | 103 |
| Series | 3,370 | 9,994 |
| Observations | 6,864 | 13,778 |
| Datasets | 50 | 72 |
| Geographies | 1,788 | 1,788 |
| County evidence records | 247 | 247 |

These figures must be regenerated from the current canonical release, not manually reconciled. Keep historical release figures explicitly labelled and immutable. Current distribution manifest identified generation on 23 September 2026 and application version 1.0.0; verify whether a new release is needed under the existing versioning contract.

### 2.4 Evidence references

Read current versions and pin their SHAs before changing anything:

- `README.md`, `ROADMAP.md`, `package.json`, `index.html`, `sw.js`
- `data/project-roadmap.json`, `data/data-completion-roadmap.json`, `data/local-54-completion-roadmap.json`, `data/post-p35-closure-roadmap.json`
- `docs/POST-P35-CLOSURE-PLAN.md`, `docs/LOCAL-INDICATOR-CASCADE-CONTRACT.md`, `docs/USER-FACING-RESULTS.md`, `docs/releases/v1.0.0-unresolved.md`
- `data/completeness/summary.json`, `data/completeness/local-54-summary.json`, `data/completeness/local-54-slot-ledger.json`, `data/completeness/local-54-reason-catalogue.json`
- `data/distribution/manifest.json`, `data/p42/worldpop-population-candidate.json`, `data/p42/published-sae-constituency-candidate.json`, `data/p42/sae-pilot-readiness-report.json`
- `assets/data-loader.js`, `assets/router.js`, `assets/lazy-integrations.js`, existing tests and workflows.

Canonical links use `https://github.com/dansamuka/kenya-data-atlas/blob/main/<path>`; replace `main` with the audited SHA in the evidence register.

### 2.5 Evidence classification

Use the following status for every audit finding and implementation ticket:

- **VERIFIED_CODE:** directly observed source-code pattern at a pinned SHA; impact may still require reproduction.
- **VERIFIED_ARTIFACT:** directly inspected repository or release artifact; its correctness may require independent recomputation.
- **VERIFIED_RUNTIME:** reproduced against a pinned build or identified production release, with recorded steps and evidence.
- **DOCUMENTED:** historical claim or acceptance evidence not independently reexecuted.
- **RISK/HYPOTHESIS:** plausible problem requiring investigation; not a verified defect.
- **PROPOSED:** new requirement or optional enhancement; not an assertion that functionality is absent.
- **BLOCKED_EXTERNAL:** dependency on unavailable source, rights, authoritative geometry or permission, with reopening trigger. **[R-05]** "Source unreachable" from a restricted build or agent environment does not qualify until re-tested from an unrestricted network and recorded with date, method and result.

The preceding audit did not independently run the live browser suite, rebuild the current application, validate all observations against original sources, or refit statistical models. Do not claim that it did. Current live design, performance and deployed version must be confirmed in P43. Do not treat cached search-index content as proof of the current live interface.

**[R-02]** The 12 December 2026 status review partly closes this gap. It ran `npm test` and every validator on a clean clone, walked every live route at desktop and 375×812 widths, ran axe-core on all eight routes, measured payload and long tasks under 4× CPU slowdown, and reproduced deep-link and malformed-URL failures. It did not rebuild with `npm run build:data`, run the P16 Lighthouse suite, fingerprint the deployed assets against `main`, or validate observations against original sources; those remain in P43. Its evidence is pre-filled into P43-03 to P43-06 and the VERIFIED tickets in P45.

## 3. Development execution protocol

### 3.1 Read first

Before modifying KDA, consult the current `Devrules/DEVRULES.md`, `AGENTS.md` and relevant skills. Record their version and commit in the KDA implementation evidence. Inspect the local KDA `AGENTS.md` and existing policy documents; resolve conflicts explicitly. Do not assume that all Devrules requirements have already been audited.

### 3.2 Create the successor authority

Subject to repository conventions confirmed in P43, introduce:

- `docs/PRODUCTION-COMPLETION-SPEC.md` — this specification, approved version.
- `data/production-completion-roadmap.json` — machine-readable P43–P60 scope, dependencies and acceptance gates.
- `data/production-completion-execution.json` — ticket scheduling and owners, independent from phase definitions.
- `docs/production/` — evidence indexes, architectural decisions, runbooks and release reports.
- `data/quality/` — generated coverage, freshness and validation summaries where appropriate.

Do not create redundant authorities where an existing canonical artifact can be extended. Update README/ROADMAP to link to the successor programme without changing historical semantics. Maintain one canonical issue register and one canonical release-status report.

**[R-19]** The repository already holds four phase ledgers (P00–P17, P18–P26, P27–P35, P36–P42), 98 workflow files and 103 npm scripts, and one data promotion broke six validators. P43 must therefore prefer extending `data/post-p35-closure-roadmap.json` (or a single index over all ledgers) to adding new files, and every new artifact must be regenerated by the same command that rebuilds data products. Ticket YAML may be kept in the issue register rather than as one file per ticket.

### 3.3 Ticket contract

Each task is identified by its phase and ID below. Expand it into independently reviewable work items with the following fields:

```yaml
id: P45-01
phase: P45
priority: P0
status: planned
classification: VERIFIED_CODE
problem: Specific failure or unmet requirement
baseline_sha: <full SHA>
evidence: [<pinned source or reproduction>]
owner: <assigned owner>
dependencies: [P43]
implementation: <bounded change>
acceptance: [<observable assertion>, <negative test>]
validation_commands: [<exact executable command>]
artifacts: [<test report>, <before/after evidence>]
rollback: <recovery procedure>
reviewer: <independent reviewer or explicit limitation>
external_blocker: null
```

Priorities: P0 = core release blocker; P1 = important for approved production scope; P2 = conditional/enhancement. **[R-21]** From 1.2, a P0 blocks the release of the tier it belongs to (section 3.6), not the whole programme. P1 is completed in its assigned session before that tier is certified if required for approved scope; a P1 assigned to Tier 3 must have an explicit approved deferral, owner and revisit trigger at earlier release gates. P2 and conditional Tier 3 work start only with documented demand and approval. Existing safety obligations cannot be deferred by relabelling them as extensions. These priority codes are not phase numbers. Statuses: planned, investigating, in_progress, blocked, review, verified, complete, deferred. A deferred item needs an approved scope decision, reason, owner and revisit trigger.

### 3.4 Standard implementation loop

1. Capture the current SHA and clean baseline; inspect all relevant code and tests before editing.
2. Reproduce defects or map requirements to existing implementation. Close already-satisfied tickets with evidence rather than rebuilding working features.
3. Define tests and statistical gates before implementation, especially for model promotion.
4. Implement the smallest coherent change, preserving data contracts and accessibility.
5. Run focused positive and negative tests; run affected integration and full release gates.
6. Review generated-file changes, source rights, performance and security implications.
7. Submit a bounded PR with evidence and explicit remaining limitations.
8. Merge only when required checks and review pass under repository governance.
9. Deploy through the approved mechanism; verify exact commit and live smoke tests.
10. Update the status ledger from evidence. Do not mark a phase complete based on intent or planned changes.

### 3.5 Execution order and parallelism [R-29]

The original phase IDs and ticket acceptance requirements in section 4 remain the requirement authority. Sections 3.6–3.10 are the execution authority and supersede the v1.2 broad phase dependency table and tier ticket lists. Priorities retain their original meaning; a phase may span tiers. A session is a bounded work package, not a guarantee of one context window or fixed duration. Use Sxx-A/B continuations and source-family batches when needed; the parent session remains open until all required checks pass.

**[R-38]** There is no timeline. Session numbers S01–S25 identify work packages, not a schedule: any session, or any ticket within it, may start immediately when capacity (human or agent) is available, in parallel with other sessions on isolated branches. A prerequisite gates only the step that actually consumes its output — for example, a data promotion that relies on S08 source checks, or a consumer parity test that needs S15 products — and never the start of research, implementation, tests or independent fixes. Work that does not consume an unfinished prerequisite's output may be integrated as soon as its own acceptance gates pass. Where it does, either finish the prerequisite slice first or record the exact dependency and keep the dependent change staged. No time-boxes, target dates or effort estimates govern the programme; unresolved findings become explicit follow-ups and must not be fabricated or silently passed. **[R-39]** S03 and other hotfixes may be implemented immediately; each has its own PR, must pass the applicable restored gates, and deploys publicly once those gates and an independent-context QA review pass [1.6: no maintainer approval step before S25; human review is a Final Human Gate entry]. Hotfixes never wait for the deferred independent human review. External user interviews are tracked separately; independent human reviewer nomination is deferred to P60 and is not an intermediate session gate and may remain open while safe preparatory work proceeds. P41/P42 retain their own original closure rules.

### 3.6 Release tiers [R-21, R-29]

| Tier | Sessions | Release / exit |
|---|---|---|
| 0 — Stabilise | S01–S04 | Trusted baseline, green main validation, approved hotfixes deployed, demand decisions recorded, scheduled jobs and alerts proven. Not formal product certification. |
| 1 — Data release | S05–S18 | Current, sourced, versioned data, static API, crawlable pages, public freshness, independent statistical assurance and operations; technical P60 readiness checkpoint at S18, final certification at S25. |
| 2 — Lean site | S19–S25 | Fast accessible maps, search, profiles, series and CountyIQ; P60 certification at S25; Tier 1 gates remain green. |
| 3 — Extensions | S26–S31 | Only individually approved demand-led extensions; P60 repeats at S31 for each release candidate. Unapproved work is deferred, not complete. |

P60 repeats for every certified release. Under the owner decision of 2026-12-14, no interim certified Tier 1 release is planned; S18 is a technical checkpoint and S25 is the first planned certified core release. Tier 1 implementation does not wait for Tier 2: retain safe existing routes, but withhold unsupported scores, estimates and optional stale surfaces. P46-11 belongs to Tier 1. Earlier release scope may not silently delete historical evidence or break stable URLs. Any retained route must meet applicable safety and correctness requirements; defer only genuinely new Tier 2 UX work. Tier 3 P1/P2 items require documented demand or approved deferral; existing data/model safety is never optional. Hosting changes, paid services, statistical gate changes and live deployment require existing governance approval.

### 3.7 Session execution matrix [R-30]

The following table assigns each original ticket a primary session, except P60-01–08 which recur per release. All original ticket acceptance criteria apply in addition to the session tests. Primary ownership is not a claim of completion; required cross-session slices and final verification checkpoints are listed in section 3.8. Every session returns a reproducible artifact, gate evidence and handover. The "Required prior sessions" column lists technical integration dependencies, not start conditions (**[R-38]**): a session may start at once and integrate everything that does not consume an unfinished prerequisite's output. Where a prior package has an explicitly scheduled later cross-consumer verification (for example S13→S16), it may reach `READY_FOR_NEXT` only when all immediately required tests pass, the exact candidate and remaining checks are recorded, and the downstream dependency needs that verified intermediate artifact. The parent ticket/session remains open until the later check passes; this is neither a waiver nor a release pass. The machine-readable companion `KDA_AI_Execution_Plan_v1.3.json` is a proposed import/validation input for the existing execution authority, not a second status ledger.

| Session / tier | Primary tickets | Required prior sessions | Testable output | Acceptance / negative tests |
|---|---|---|---|---|
| S01 / T0 | P43-01, P43-02, P43-03, P43-04, P43-05, P43-06, P43-07, P43-08, P43-09 | None | Baseline report, issue register, commands and artifacts | Clean checkout captured; all scripts attempted with actual exit codes; deployment relation confirmed or blocker recorded; historical gates unchanged. Failing baseline tests are findings, not a green release. S01 baseline may pass as evidence capture with documented red tests; it does not certify the product. Actual interviews and final scope follow in S04. |
| S02 / T0 | P45-18 | S01 | Deterministic rebuild, regenerated checksums and full validator runner | Every validator executes; clean full suite green; deliberate checksum corruption fails; no validators disabled. |
| S03 / T0 | P45-07, P45-11, P45-12, P45-13, P45-14, P45-15, P45-16, P45-17 | S02 | Hotfix regression suite and candidate builds | Malformed link recovers; county/constituency/ward URLs survive reload; withheld Narok not ranked as zero; matched petrol period; correct precision/units; tooltip closes, one toggle; 208 template statements checked as applicable; no synthetic fallback. Each issue reproduced or proved already fixed. If a previously reported count changes, recompute rather than hardcoding 208. Unsupported composite withheld; source-period and typed-error prerequisites precede fixes. |
| S04 / T0 | P43-10, P59-08 | S01, S02, S03 | Actual demand report, workflow/alert evidence, stabilization status; default-off opportunity notice and scope decision | Scheduled run and alert delivery verified; hotfixes deployed on automated gates and smoke-tested; npm test green on main. [1.6] Demand interviews (≥5 named users across required groups, ten questions) and scope ratification are Final Human Gate entries resolved at S25; until then they stay pending, never invented, and the approved Tier 0–2 scope applies. No stale active opportunity claims. No dependent release if demand decision or operational evidence is missing; safe hotfixes and non-promoting preparation may proceed under existing approval. |
| S05 / T1 | P58-01, P58-02, P58-03, P58-04, P58-05 | S04 | Threat model, scans, fixtures, permissions inventory, storage/transfer budget | No release-blocking issues; malicious HTML/CSV, restricted data and corrupt imports rejected; build output measured against hosting limits; rights and permissions recorded. Critical current dependency/security defects contained before Tier 1. No telemetry before privacy approval. |
| S06 / T1 | P45-01, P45-02, P45-03, P45-04, P45-05, P45-09, P45-10 | S05 | Safe loader/cache and error-state regression pack | Offline JSON never HTML; sibling caches survive; optional/required retry semantics preserved; mixed releases rejected; rankings not silently mutated; 404/500/invalid JSON/rapid navigation recover. |
| S07 / T1 | P46-01, P46-02, P46-03, P46-04, P46-05, P46-06 | S06 | Canonical registry/schema, raw/staged/validated boundaries, release manifest | Unique IDs, valid references, zero/null/suppression distinction, revision history; two clean builds match apart from approved nondeterministic metadata; corrupt checksum and stronger-evidence replacement rejected. |
| S08 / T1 | P44-01, P44-04, P44-05, P44-06, P44-07, P44-09, P44-13 | S07 | Source registry, adapters, quarantine, freshness scheduler and normalized periods | Every active dataset maps to a source; malformed, duplicate, incomplete or changed-unit fixtures quarantined; totals reconciled; valid historical and overdue checks distinguished; discovery cannot auto-promote. |
| S09 / T1 | P44-02, P44-03, P44-10, P44-11, P44-12 | S08 | Reviewed acquisition batches, source receipts, freshness report | Verify actual latest at publisher; hash/page/table/reference/release date/rights retained; compare extracted totals and representative rows independently; re-test unreachable sources on unrestricted network; freshness metadata complete and overdue visible. No guessed source values. |
| S10 / T1 | P48-01, P48-02, P48-03, P48-04, P48-05, P48-08 | S07, S09 | Registry/crosswalk/topology and geography exports | Independent GEOS or equivalent topology and projection checks; codes and vintages match; ten withheld joins resolved authoritatively or remain held; no force match; licensed downloads valid. |
| S11 / T1 | P49-01, P49-02, P49-03, P49-04, P49-06, P49-09 | S07, S10 | Independent statistical golden fixtures and mutation tests | Reference implementation does not import production calculation; zero/negative/missing cases, percentage points, rates, comparability and uncertainty pass; corrupted public result detected; unsafe rankings withheld. Existing published models must pass their original independent gates or be quarantined/withheld; new model work is not authorized here. |
| S12 / T1 | P47-01, P47-02, P47-03, P47-04, P47-05, P47-09, P47-12 | S08, S09, S10, S11 | Local-54 reconciliation, P41/P42 evidence and candidate review | Exactly 96,498 cells and 93,960 child cells; zero unclassified; independent checks of 1,740 WorldPop and 15 SAE candidates (reconfirm current scope); no county inheritance/proxy/forced matches; P41/P42 original gates intact. |
| S13 / T1 | P47-06, P47-10, P47-11 | S12 | Verified local evidence batches and electoral data products, yield report | Duplicate/vintage/operational-status checks; source and rights verified; before/after yield by level and tier; no fixed coverage target; available official electoral data verified; future result ingestion fixture only. Map/profile/export parity; repeat per source as needed. Evaluate high-feasibility pathways, retain evidence for blocked paths; do not require a positive yield from an unavailable source. Full promotion-to-consumer parity is a required S16 checkpoint. |
| S14 / T1 | P54-04, P54-05 | S09, S11, S13 | Fiscal dataset, county source evidence and eligibility report | Fiscal periods/entities/denominators checked against official tables; missing Narok input withholds score; relative scale labelled; unsupported composite disabled; no rank/causal claim from missing inputs. |
| S15 / T1 | P46-07, P46-10, P46-11, P57-01, P57-02, P57-07 | S07, S10, S11, S13, S14 | Per-place/indicator JSON, static API, versioned archives, CSV/NDJSON, schemas | Every advertised endpoint returns schema-valid 200 on candidate host; full canonical equivalence; each latest place file ≤100 KB compressed excluding geometry; no formula execution in exports; website consumes partitioned data; host-size gate. Verify version pinning and immutable archives. Measure actual served bytes; if limits fail, stop publication and propose an approved architecture change. |
| S16 / T1 | P44-14, P55-01, P55-02, P55-05, P57-04, P57-05, P57-06, P57-08 | S15 | Crawlable place/method pages, catalogue, OpenAPI, llms.txt, citation URLs | Direct HTTP HTML/JSON fetch works without SPA JS; source/period/release/licence/evidence on every record; link crawl and sitemap clean; independent AI retrieval exercises cite exact source/value, abstain for gaps, pin versions. llms.txt alone is not discovery proof. Use held-out real questions, exact expected values and citations, changed-release and unavailable-data tests; distinguish direct retrieval from unsolicited discovery. A complete release test must cover all published paths; sampled AI tests do not prove all assistants index KDA. |
| S17 / T1 | P58-07, P58-08, P59-01, P59-02, P59-03, P59-04, P59-05, P59-06, P59-07, P59-09, P59-10, P59-11 | S05, S08, S16 | Monitoring, runbooks, backup, rollback, privacy review, usage plan, known limitations | Simulated failure triggers actual alert; fresh-environment restore and rollback pass; exact release probe; maintenance owner and budget; no stale opportunity active; approved minimal telemetry or explicit unresolved blocker; schedule quarterly review. Recheck P41/P42 gates and final threat model; quarterly review is scheduled, not falsely claimed before due. |
| S18 / T1 | P60-01, P60-02, P60-03, P60-04, P60-05, P60-06, P60-07, P60-08 | S17 | Technical Tier 1 release-readiness evidence pack and candidate manifest | All applicable Tier 1 technical gates pass: ≤5% P0-family series overdue; zero missing required freshness fields under ratified semantics; 100% provenance, zero unexplained drift; all advertised API paths pass; retained functions safe. Record deferred independent human review and certified deployment for S25; no interim certified release. S19 may proceed on verified technical evidence. |
| S19 / T2 | P50-01, P50-02, P50-04, P50-05, P50-07, P45-06, P45-08 | S18 | Lean shell/router, shared formatter and hardened parser | Route ownership documented; existing approved journeys preserved; CSV quoted multiline/BOM/CRLF roundtrip; legacy links redirect; back/forward, request races and error recovery pass. |
| S20 / T2 | P51-02, P51-03, P51-04, P51-05, P58-06, P58-09 | S19 | Accessible controls and responsive layouts, dependency hardening | All scoped routes: zero serious/critical axe findings; manual keyboard/screen reader; 320–1440 px layout checks; external D3 failure does not break non-map features; CSP/hosting limitations recorded. |
| S21 / T2 | P48-06, P48-07 | S10, S19, S20 | Reproducible spatial methods and multi-resolution geometry bundles | Independent point/raster/network fixtures, edge and duplicate policies; ward geometry only on drill-down; correct boundaries; transfer benchmarks. |
| S22 / T2 | P52-01, P52-02, P52-03, P52-04, P52-06, P52-08, P52-09 | S20, S21 | Map and basic series visualization suite | National→county→constituency→ward drill-down; selected place/legend/unit/source correct; zero vs missing vs estimate distinct; keyboard/table alternative; all scoped route transfers ≤1 MB compressed under agreed budget, no heavy-data exemption. |
| S23 / T2 | P53-01, P53-02, P53-03, P53-04, P53-06, P53-07, P53-09 | S22 | Home, profiles, search, series and state sharing | Enumerate all geography IDs, aliases and profiles; ambiguous names resolve with parent/level; search ≤150 ms agreed device; period/gap/revision accuracy, stable URL state, actual user acceptance. Preserve safe existing Compare links, defer enhancements. |
| S24 / T2 | P54-01, P54-08, P49-07 | S11, S23 | CountyIQ 47 profiles, reproducible ranking engine | 47/47 profiles, independent golden ranks/ties/eligibility/uncertainty; withheld cases never scored as zero; data/export parity; unsupported snapshot withheld. |
| S25 / T2 | P60-01, P60-02, P60-03, P60-04, P60-05, P60-06, P60-07, P60-08 | S24 | Independent UI release evidence, approved tag/deploy | All core journeys pass Chromium/Firefox/WebKit and documented device checks; zero unhandled errors; accessibility assessment and performance budgets (LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at field p75 or ratified lab proxy; mobile Lighthouse ≥90; first paint ≤500 KB and route ≤1 MB compressed); Tier 1 gates remain green; independent review and verified deployment. |
| S26 / T3 conditional | P47-07, P47-08, P49-05 | S25 | Authorized survey access, model cards and candidate packages | Pre-registered promotion thresholds; leakage/spatial holdouts/uncertainty; independent review; failed candidates rejected, no restricted data published. Gate approval precedes fitting, with independent human review of promotion. |
| S27 / T3 conditional | P49-08, P49-10, P53-05, P54-02, P54-03, P54-06, P54-07, P54-09 | S25 | Approved comparisons/composites or forecasting | Demand approved; matched periods, construct validity, sensitivity, no personal causality, forecasting beats approved baseline with out-of-sample evidence; otherwise withhold. |
| S28 / T3 conditional | P55-03, P55-04, P55-06, P55-07, P55-08 | S25 | Evidence-bound editorial/reporting workflows | Every numeric claim traces to approved observations; adversarial hallucination tests; human review; checked translations and rights. |
| S29 / T3 conditional | P56-01, P56-02, P56-03, P56-04, P56-05, P56-06, P53-08 | S25 | Optional project/opportunity integration and exploratory tool | Verified active records/expiry/owner; stable IDs, no duplicate conflicting records, privacy rights; no causal predictions or unverified personal eligibility. |
| S30 / T3 conditional | P44-08, P46-08, P46-09, P50-03, P50-06, P51-01, P51-06, P51-07, P52-05, P52-07, P57-03 | S25 | Demand-backed historical backfill, tooling, visual refinements, export formats | Measured benefit, compatibility, regression and rights gates; no needless framework migration; split by approved extension. Visual regression checks can start earlier as QA, even if full P51-07 is deferred. |
| S31 / T3 conditional | P60-01, P60-02, P60-03, P60-04, P60-05, P60-06, P60-07, P60-08 | S25 | Certified extension release or approved deferral | All approved extension-specific and prior core gates pass; independent sign-off, exact deployment and rollback; no demand means defer, not complete. Requires every approved extension session included in the candidate to pass; no need to implement unapproved extensions. |

### 3.8 Prerequisite slices and cross-session checks [R-31]

The table below is mandatory when the referenced surface or evidence is in scope. A slice is not closure of its parent ticket; the primary owner integrates evidence and confirms full criteria. A later check may require a continuation of the original session; do not report the parent ticket complete before all applicable tests pass. If a prerequisite is already satisfied, prove it against the pinned candidate instead of reimplementing it.

| Session | Ticket | Required bounded work or repeat check |
|---|---|---|
| S01 | P43-07 | Draft scope and source inventory; confirm demand-driven scope at S04. |
| S01 | P43-09 | Record owner-approved deferral of independent reviewer nomination to S25/P60; independent sign-off remains mandatory at P60. |
| S02 | P46-05 | Repair existing manifest generator only; canonical redesign belongs to S07. |
| S03 | P44-13 | Normalize petrol reference periods before fixing P45-13; full series normalization S08. |
| S03 | P45-05 | Implement typed error for P45-17 before removal of synthetic fallback; full error taxonomy S06. |
| S03 | P54-03 | Withhold unsupported snapshot/composite if still exposed; no new index. |
| S03 | P49-07 | Apply minimal existing ranking safety to withheld Narok and other unsafe cases. |
| S04 | P56-01 | Check existing opportunity surface; remove active stale claims. |
| S04 | P56-06 | Default-off with explanation; preserve historical URL and access to archival evidence. |
| S04 | P43-07 | Ratify scope using actual user evidence; unresolved scope stays open. |
| S05 | P59-09 | Measure current published tree and projected partitions before generating new products. |
| S05 | P58-08 | Privacy review before any telemetry. |
| S05 | P58-06 | Apply minimum security containment for existing routes; full scoped work S20. |
| S05 | P58-09 | Contain any release-blocking third-party dependency issue; full decoupling S20. |
| S09 | P44-14 | Generate freshness metadata; public display and full verification S16. |
| S09 | P47-03 | Stage candidate source evidence only; no unsupported promotion before S10–S12. |
| S10 | P48-06 | Validate any spatial method needed for Tier 1 before S13; full map-oriented scope S21. |
| S11 | P49-07 | Minimum independent ranking gate for retained Tier 1 rankings; withhold unsafe outputs. |
| S11 | P54-08 | Minimum ranking parity/eligibility checks for retained results. |
| S11 | P49-05 | Apply original model-specific gates to existing published estimates; do not invent retrospective thresholds; independent review or withhold. |
| S11 | P54-03 | Confirm unsupported composites withheld. |
| S12 | P47-12 | Evaluate P41/P42 under original criteria; re-evaluate after evidence promotions at S17/S18. |
| S13 | P49-09 | Test new evidence against independent canonical calculations; repeat all consumer parity after S15/S16. |
| S13 | P47-11 | Test retained consumers now; final parity evidence at S16; repeat after Tier 2. |
| S15 | P59-09 | Recheck full generated footprint before publication; block if insufficient. |
| S15 | P49-09 | Re-run distribution parity for every generated record. |
| S16 | P47-11 | Verify published surfaces and downloads for promoted data. |
| S16 | P49-09 | Final Tier 1 consumer parity; deliberate corruption detected. |
| S17 | P56-01 | Recheck default-off containment; no active unverified records. |
| S17 | P56-06 | Confirm notice, archived evidence and future ownership condition. |
| S17 | P47-12 | Recheck historical P41/P42 gates after source work. |
| S17 | P58-01 | Refresh threat model against final distribution. |
| S18 | P49-09 | Re-execute independent parity against exact candidate. |
| S18 | P43-07 | Verify approved Tier 1 scope and unresolved limitations. |
| S22 | P49-09 | Retest map and chart parity against canonical release. |
| S24 | P47-11 | Recheck all promoted values on final Tier 2 surfaces. |
| S24 | P49-09 | Repeat full consumer parity. |
| S25 | P59-09 | Recheck hosting and transfer budgets. |
| S25 | P58-01 | Review threat model for changed public surface. |
| S26 | P49-05 | Pre-register and approve model gates before P47-08 fitting; separate fitting and independent review. |
| S29 | P56-06 | Approve ownership, rights and refresh before enabling any optional surface. |

**Additional sequencing controls.** Within S08, define the source schema, quarantine and normalized periods before importer tests and automation. Within S13, do not promote spatial evidence before the relevant P48-06 method and P49 gates pass. Within S15, generate partitioned products before export parity tests and static API publication. Within S16, generate metadata and citations before retrieval testing. Within S17, approve privacy controls before P59-10 instrumentation; prove alert receipt, restore and rollback before S18. Within S26, P49-05 pre-registration precedes P47-08 fitting. S31 depends on S25 plus every approved extension included in that release; cross-extension dependencies are established at approval time (e.g. narratives using new models require those models to pass first).

### 3.9 AI agent operating model and session pass gates [R-32]

- **Implementation engineer (AI):** read pinned Devrules and local AGENTS.md, inspect existing code, reproduce or prove existing compliance, define independent expected results, implement bounded changes, run tests and prepare PR/evidence.
- **Independent-context QA agent (AI):** start in a fresh context with the approved requirements, baseline, diff and test environment; derive expected values independently, test negative and adversarial cases, and report findings with reproducible evidence. Do not simply re-run the implementer's assertions. The QA agent is not the independent human reviewer required by P43-09/P60-06.
- **Accountable human maintainer and independent reviewer:** approve scope, source rights, disputed statistical decisions, demand interviews, model promotions, exceptions and release certification. No fabricated identity, interview, approval, permission or external observation. If reviewer access is unavailable, retain an explicit blocker and restrict release claims; no independent certification without the required sign-off.

| Gate | Pass requirement | On failure |
|---|---|---|
| G1 — Scope/baseline | Pinned SHA, Devrules commit, approved tickets, prerequisites, baseline and positive/negative test plan | Stop affected work; resolve conflicting scope |
| G2 — Build/regression | Clean build where applicable, required validators all execute, no disabled checks, deterministic output, red-before/green-after or proof already satisfied | FAIL; record exact command and exit |
| G3 — Data integrity | Exact governed denominator, zero unclassified/prohibited inheritance, provenance and canonical parity for affected outputs | Quarantine; retain previous valid release |
| G4 — Evidence/statistics | Independent source/rights, period, geography, calculations and applicable uncertainty/promotion checks | BLOCKED or FAIL; no unsupported promotion |
| G5 — Runtime | Affected journeys, browser and negative/failure tests pass; no false data or mixed release | Reopen responsible ticket |
| G6 — Security | No unresolved release-blocking issues; malicious/restricted input fixtures fail safely | Block affected merge/release |
| G7 — Review | Reviewable PR and independent-context QA findings resolved. [1.6] Required human review is recorded in the Final Human Gate register and performed at S25; it does not block S01–S24 | Fix QA findings; never claim human review or certification before S25 |
| G8 — Release | For release sessions, approved immutable candidate/tag, exact deployed fingerprint, smoke tests and rollback evidence | Do not close release; recover/rollback under runbook |

Record each gate and each scoped ticket as `PASS`, `FAIL`, `BLOCKED`, `NOT_RUN`, or `NOT_APPLICABLE` (the last requires a written justification). A session is `PASS` only if its acceptance criteria and applicable gates pass, required reviews/merge status are verified, and a persistent handover exists. Otherwise remain `FAIL`, `BLOCKED`, `IN_PROGRESS` or the explicitly bounded `READY_FOR_NEXT` checkpoint defined in §3.7; `NOT_RUN` is not evidence. Baseline S01 may pass its evidence-capture objective while correctly reporting failing production checks; G2 records actual failures and those release blockers carry forward, without certifying main. For S01 only, the baseline-capture gate requires actual execution/recording rather than a green product suite; the recorded red product checks become mandatory S02 and later remediation work. Preparatory/slice evidence does not certify the parent ticket. G8 is not applicable to non-deployment packages, but their required PR review/merge gates remain. Separate a passing implementation candidate from approved deployment.

### 3.10 Handover and working-session instructions [R-33]

Use the existing canonical execution register and evidence location selected at P43. Do not create a parallel status authority. The following is the minimum session record (paths are proposals until repository conventions are checked):

```yaml
session_id: Sxx
continuation_id: null
status: IN_PROGRESS
primary_tickets: []
prerequisite_slices: []
base_sha: null
candidate_sha: null
devrules_sha: null
branch: null
pull_request: null
completed_tickets: []
remaining_tickets: []
changed_files: []
gates: {} # G1–G8: status, rationale, evidence
checks: [] # exact command, environment, UTC timestamp, exit code, count, artifact path/hash
before_after: {} # counts, applicable denominators, provenance, data/UX impact
source_evidence: []
qa_review: null
human_review: null
merge_status: null
deployment_status: null
rollback: null
external_blockers: [] # owner, evidence, next review/reopening trigger
next_session: null
next_bounded_action: null
```

**Reusable session prompt:** Implement only the next approved session and its prerequisite slices. Read this approved specification, current Devrules, local AGENTS.md, previous evidence and canonical issue register. Pin actual main SHA and deployment fingerprint if relevant. Map each scoped ticket to existing code and acceptance; reproduce defects and define positive, independent reference and negative tests before editing. Make the smallest coherent change, preserve historical evidence and data contracts, use bounded branches and PRs, and run focused, affected integration and full applicable release gates. Record real exit codes, artifacts, hashes and remaining blockers. Obtain separate-context QA and required human approval. Do not invent evidence, weaken gates, suppress failures, merge or deploy outside governance. Update the canonical register and return the handover above. If blocked or context is exhausted, leave a precise continuation rather than claiming completion.

## 4. Phase specifications

### P43 — Baseline, deployment and current-state certification

**Objective:** determine precisely what is running, what is implemented, and what actually fails.

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P43-01 | P0 | Capture repo SHA, branches, tags, current release manifest, dependency lockfiles, workflows, open PRs/issues and deployment metadata. Record UTC and Africa/Nairobi timestamps. Evidence is immutable and reproducible. |
| P43-02 | P0 | Fetch production release fingerprint, served manifest and asset hashes; match to GitHub Pages deployment and exact commit. If no fingerprint exists, report that limitation and add one via P46. Do not equate `main` with production. |
| P43-03 | P0 | Execute clean install, deterministic rebuild, `npm test`, `npm run geography:audit`, and current P16 browser/Lighthouse gates. Record environment, commands, exit codes, durations and artifacts; classify failures rather than suppressing them. |
| P43-04 | P0 | Inventory all routes, deep links, filters, maps, search, downloads, profiles, CountyIQ, opportunities, error/offline states. Record screenshots and console/network failures on representative desktop/mobile viewports. |
| P43-05 | P0 | Recompute registry counts, Local-54 and legacy denominators, status by tier/level/indicator and current data freshness. Compare README, live manifest, roadmap and public UI. |
| P43-06 | P0 | Reassess audit findings: reproduce technical risks; mark already-satisfied requirements with evidence; identify additional defects. Audit current Devrules compliance and third-party dependency risks. |
| P43-07 | P1 | Inventory data sources, source rights, ownership, update schedules, public users and critical journeys. Freeze approved core vs extension scope and acceptance targets. |
| P43-08 | P0 | Publish baseline report and prioritized issue register; add successor roadmap and execution authority without editing historical acceptance semantics. |
| P43-09 | P0 | **[R-18]** Name the independent reviewer(s) for P47/P49 model promotions and P60 certification (partner institution, peer or paid reviewer), or record an accepted limitation with its consequence for release claims. Without this decision P60 cannot close. |
| P43-10 | P0 | **[R-23]** Demand validation. Interview at least five named prospective users across journalists, county officials, researchers, investors and civil society. Record the ten questions they most need answered, where they currently get the answer (including AI assistants), and what would make them cite KDA. The result fixes Tier 2 scope and the order of Tier 3. Store as a short report, not a new ledger. |

**Exit:** exact deployment relation established or explicitly blocked with remediation; current build and live-test evidence captured; every audit finding triaged; approved scope and roadmap recorded. An unresolved blocking baseline problem prevents final release certification, even if subsequent work proceeds.

### P44 — Source freshness, acquisition and publication backlog

**Objective:** make source discovery and refresh a repeatable governed process.

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P44-01 | P0 | Maintain master source inventory: publisher, dataset, URLs, authoritative publication surface, format, cadence, licence/rights, expected latency, owner, last attempt, last successful check and next review. Every active dataset maps to a source record. |
| P44-02 | P0 | Review latest KNBS releases and historical reports; reconcile Economic Survey, Statistical Abstract, GCP, CPI, census and survey products where relevant. Verify reference periods and publication dates directly. No assumed latest release. |
| P44-03 | P0 | Review CBK, Treasury, Controller of Budget, Auditor-General, CRA, IEBC, CA, EPRA, NDMA, health, education, roads and county government source families. Refresh only eligible evidence. |
| P44-04 | P0 | Implement reusable adapters for CSV, XLSX, JSON/API, PDF and spatial inputs. Capture original file hash, retrieval time, HTTP metadata and extraction version; archive only with permission. |
| P44-05 | P0 | Stage and quarantine imports; detect schema drift, duplicated rows, missing tables, unit and footnote changes. Test damaged, changed and partial source fixtures. |
| P44-06 | P0 | Reconcile extracted totals, row counts, period definitions and geographic identifiers against source documents; require review of ambiguous tables and OCR/extraction results. |
| P44-07 | P0 | Build freshness states: current, historical-valid, due, overdue, publication-pending, access-failed, superseded, withdrawn. Separate reference age from source-check age. |
| P44-08 | P1 | Historical backfill plan by series: coverage, comparability, rights and extraction effort. Prefer high-value, reliable historical series over indiscriminate accumulation. |
| P44-09 | P0 | Automate scheduled source discovery, retry/backoff, failure alerts, source-link repair and release-change summaries. Do not auto-promote unreviewed changed data. **[R-22]** Priority P1→P0: freshness is the product's main advantage over an AI answer; automated discovery and alerts belong in Tier 1. |
| P44-10 | P0 | Review all open P41/P42 source barriers; log exact source checks, access attempts, date, result and reopening trigger. |
| P44-11 | P0 | **[R-04]** Seeded refresh backlog, each to be verified at source before loading: KNBS CPI November 2026 (7.6%, published 30 Nov); CBK policy rate 8.75% held on 9 Dec 2026; latest weekly 91-day T-bill auction (replace the Dec 2025 monthly-average card); CBK USD/KES; EPRA 15 Nov–14 Dec 2026 (Nairobi Super Petrol KSh 226.96) and later cycles; CoB FY2025/26 annual county implementation report; IEBC 2026 register (2,612,725 new registrations 29 Sep 2025–28 Apr 2026); KNBS Economic Survey 2026 national accounts (2025 GDP per capita US$2,549 vs WDI US$2,363 now shown); current KMHFL snapshot (site shows 1 Aug 2023); Opportunity Finder re-verification. |
| P44-12 | P0 | **[R-05]** Re-test every closure whose reason is source unreachable (for example the 2026-09-19 KMHFR ward closure for health-facility counts) from an unrestricted network; reopen those that resolve. Facility-list exports carry County, Constituency, Sub county and Ward fields. |
| P44-13 | P0 | **[R-04]** Fill `next_expected_release` and machine-readable `period_start`/`period_end` for every series (series `end_period` currently holds labels such as "2019 Census land area"). Normalise period labels so equivalent periods match across geographies. **[R-34]** For a genuinely unknown publisher release date, retain explicit publication-pending/unknown reason and dated next source review, separate from the expected release date. P43 must ratify how this is represented and tested against section 8; never invent an expected date or silently count unknown as current. |
| P44-14 | P0 | **[R-23]** Public freshness. Every series and place page shows reference period, source release date, last source check and next expected release; overdue series carry a visible badge. Freshness counts by family are published in the release manifest and checked against the section 8 budget at every release. |

**Exit:** all active source families have review policies, owners and current verification outcomes; high-priority stale releases have been adjudicated; importer tests and source reconciliation pass; blocked evidence is explicitly governed.

### P45 — Critical runtime defect remediation

The following source patterns were observed in the audit. Reproduce at the current SHA and confirm impact before refactoring. A later fix may already exist.

**[R-06]** Status-review verification at `61b9877`: P45-02 VERIFIED_CODE (`sw.js` line 8 deletes every Cache Storage key on the origin except its own; dansamuka.github.io is shared with other project sites). P45-04 VERIFIED_CODE (`assets/data-loader.js` lines 71–91 and 93–112 cache the promise before the outcome and resolve optional failures to `null`). P45-06 VERIFIED_CODE (`assets/countyiq.js` lines 10–11 and `assets/data-loader.js` line 117 split records on line breaks). P45-07 VERIFIED_RUNTIME (`assets/router.js` line 32 calls `decodeURIComponent` unguarded; opening `#/explore/%E0%A4%A` throws "URI malformed" and leaves `rendering` true from line 42, so every later navigation is ignored until reload). P45-09 VERIFIED_CODE (`assets/lazy-integrations.js` lines 20–21 mutate `eligible` and `peer_group` at runtime). P45-01 VERIFIED_CODE (`sw.js` line 17 returns `index.html` for any failed request; line 15 caches every successful response). P45-07 is promoted to the P45-H hotfix lane.

| Ticket | Priority | Required remediation and acceptance |
|---|---|---|
| P45-01 | P0 | `sw.js`: do not serve `index.html` for failed JSON, GeoJSON, JS, CSS or other non-navigation requests. Resource-specific fallback or typed failure. Test offline and missing assets. |
| P45-02 | P0 | Generate cache version from release identity; scope deletion to KDA-owned cache names. Test sibling application caches on same origin, atomic update and rollback. |
| P45-03 | P0 | Bound offline cache size and freshness; distinguish cached data release and network state. Never mix incompatible data contracts across releases; test interrupted update. |
| P45-04 | P0 | `assets/data-loader.js`: evict failed cached promises or implement controlled retry; optional failure must not defeat required-resource semantics. Test optional→required and required→optional order, duplicate requests and retry. |
| P45-05 | P0 | Implement typed errors for unavailable evidence, offline, timeout, network, HTTP, parsing, schema and release mismatch. A technical failure must never render as a statistical gap. |
| P45-06 | P1 | Replace or harden CSV parser for quoted multiline fields, escaped quotes, BOM, CRLF and empty cells; roundtrip fixtures against a reference parser. |
| P45-07 | P0 | `assets/router.js`: guard malformed percent encoding and unknown route/IDs; preserve history, query state and accessible focus; provide recoverable not-found state. Test invalid input without crash or stuck render flag. |
| P45-08 | P1 | Provide persistent methodology destination, canonical redirects from legacy hashes and stable links. Test existing shared URLs. |
| P45-09 | P0 | `assets/lazy-integrations.js`: investigate runtime mutation of CountyIQ ranking eligibility; enforce equivalent consistency in canonical build validation, make runtime failure explicit and avoid silent mutation. |
| P45-10 | P0 | Verify error-state resilience under throttled network, 404, 500, invalid JSON, offline, missing module and rapid navigation. No unhandled errors, false values or broken recovery. |
| P45-11 | P0 | **[R-06]** VERIFIED_RUNTIME. Explore discards the place in its URL: `parseHash()` in `assets/geo-explorer.js` line 52 reads only legacy `#map/<code>`; boot falls back to the country (line 146) and `updateHashInPlace()` (line 61) overwrites the URL. County, constituency and ward links were all rewritten to `#/explore/KEN?indicator=IND-POPULATION`. Accept `#/explore/<code>`, emit it from `hashFor()` (line 59), keep legacy redirects. Moved forward from P53-07. |
| P45-12 | P0 | **[R-06]** VERIFIED_RUNTIME. Rankings › Administration scorecards lists Narok first with rank "#" and score 0 although its score is withheld. Render a withheld state, sort it last, add a negative test. |
| P45-13 | P0 | **[R-06]** VERIFIED_RUNTIME. Compare › Direct shows "No published value" for Nairobi Super Petrol while series `KDA-FUEL-PETROL-KEN-C047` holds KSh 214.03 for 15 Aug–14 Sep 2026; the label format differs from other counties. Fix matching via P44-13 normalisation. |
| P45-14 | P0 | **[R-06]** VERIFIED_RUNTIME. Formatting hotfix ahead of P50-04: policy rate stored 8.75 displays "8.8%"; GDP and GDP-per-capita deltas print "↑ 15,543,741,028.989" and "↑ 229.399"; hero says "0.1%" where card says "0.1 pp"; hero unit chip stays "%" for GDP per capita; GCP shown as "KSh 771,775 mn" in Compare and "KES 771.8bn" in CountyIQ. |
| P45-15 | P0 | **[R-06]** VERIFIED_RUNTIME. Global tooltip `#kda-v2-tooltip` is fixed-position and never closed on route change or scroll (`assets/site-v2-route.js` lines 14–19); a tooltip opened on Rankings covered the home Pulse card. Two "High-contrast map" toggles are rendered (`assets/site-v2-route.js` line 21 and `assets/viz-enhancements.js` line 173). |
| P45-16 | P1 | **[R-06]** VERIFIED_ARTIFACT. Narrative template `scripts/p07/gap-calculator.mjs` line 164 prints the raw source key, producing "peer_group median" in 208 public statements. Use the benchmark label. |
| P45-17 | P0 | **[R-06]** VERIFIED_CODE. `assets/countyiq.js` lines 62–74 fall back to `assets/countyiq-sample.js`, whose own metadata says its preview fields are synthetic. Remove synthetic fields or the fallback; a fetch failure must show a typed error (P45-05). |
| P45-18 | P0 | **[R-06]** VERIFIED_RUNTIME. Restore the release gate: regenerate the distribution manifest and checksums, the P28A audit, the P38 inventory, the P40 portfolio and the P41/P42 baselines; make `npm test` run all validators and report every failure. |

**Exit:** all confirmed core defects fixed with regression tests and browser reproductions; existing routes and distribution contracts preserved. Any new architecture change requires a bounded PR and before/after evidence.

### P46 — Canonical statistical data platform and release contracts

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P46-01 | P0 | Inventory canonical registries and schemas; define one authoritative source for each value, identifier, source, geography, unit and methodology. Validate uniqueness and referential integrity. |
| P46-02 | P0 | Enforce observation contract described in section 5. Distinguish numeric and categorical observations, suppressed values, true zero and absence. Preserve original values and transformations. |
| P46-03 | P0 | Establish revision/supersession semantics, reference periods, release dates, boundary vintages, series definition changes and source precedence. Test corrections and historical retrieval. |
| P46-04 | P0 | Separate raw evidence, staging, validated canonical layer, analytical marts and public distributions. No manually edited generated outputs without governed source changes. |
| P46-05 | P0 | Generate release manifest, checksums, counts, public status and README current summary from canonical outputs. Retain historical baseline labels. |
| P46-06 | P0 | Publish immutable release ID, exact SHA/fingerprint, data-contract version, methodology versions and latest validated data periods. Serve a consistent release across assets. |
| P46-07 | P0 | Verify distribution files, subset bundles and UI all resolve to the same canonical observations. Test full registry-to-export parity and deterministic rebuild. |
| P46-08 | P1 | Consolidate duplicated build scripts into reusable tested modules and adapters while preserving historical evidence and existing public contracts. Benchmark build cost. |
| P46-09 | P1 | Evaluate DuckDB/Parquet as analytical storage and efficient distribution; adopt only where measured benefit justifies dependency and binary artifact management. |
| P46-10 | P0 | **[R-07]** VERIFIED_RUNTIME. Browser routes fetch whole registries: `observations.json` 20.7 MB, `series.json` 12.2 MB, `cross-level-eligibility.json` 6.4 MB and `countyiq/county-summary.json` 22.0 MB, so every page except Home parses 34–57 MB (Pulse transferred 4.3 MB compressed). The 47 county and 103 indicator bundles in `data/distribution/subsets/` are unused by the site. Serve route- and place-sized products with parity tests against the canonical registry. |
| P46-11 | P0 | **[R-23]** Per-place and per-indicator products are the unit of publication: one file per geography and one per indicator for the latest release, plus versioned archives. The website, the static API (P57-07), crawlable place pages (P57-04) and bulk downloads are all generated from them, with parity tests. |

**Exit:** reproducible canonical release with schema validation, checksum verification, zero unexplained drift and consistent public metadata.

### P47 — Local-54 best-available numeric maximisation

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P47-01 | P0 | Independently enumerate frozen 54 × 1,787 local geography cross-product; reconcile 96,498 cells, exact 93,960 child cells, dispositions and applicability. Report counts by indicator, geography, tier and status. |
| P47-02 | P0 | Reconcile P41 and P42 roadmap state with actual candidate, promotion, registry and distribution artifacts; preserve intermediate candidate status and add explicit promotion linkage where absent. |
| P47-03 | P0 | Rebuild opportunity portfolio from current closure reasons; rank by evidence feasibility, expected yield, rights, boundary fit, risk and effort. Exclude structural not-applicable cells from addressable yield. |
| P47-04 | P0 | Review all 54 indicators at every applicable level against permitted methods: official direct, official derived, verified secondary, administrative aggregation, spatial modelling and statistical SAE as governed. Record rejected methods and evidence. |
| P47-05 | P0 | Independently validate 1,740 WorldPop local population candidates and 15 published SAE candidates against their existing contracts, official controls, boundary compatibility and available holdouts. Do not treat county reconciliation as independent local accuracy. |
| P47-06 | P0 | Run executable source work for health facilities, schools, road networks, agriculture and other high-feasibility administrative/spatial sources. Test duplicate detection, operational status, vintage and parent aggregation. |
| P47-07 | P1 | Obtain controlled survey inputs only via authorized channels; keep raw restricted records out of public repository and distribution. Reassess stunting SAE preflight and document blockers. **[R-22]** Priority P0→P1: modelled local values follow the data release; direct and administrative evidence comes first. |
| P47-08 | P1 | Execute approved model candidates only after P49 publication gates are pre-registered. Publish only passing values; retain failed model evidence, uncertainty and reopening triggers. **[R-22]** Priority P0→P1: as P47-07. |
| P47-09 | P0 | Enforce zero prohibited inheritance, arbitrary allocation, force-matched boundaries, unsupported proxy substitution and silent estimate replacement of official observations. Add negative fixtures. |
| P47-10 | P0 | Report incremental numeric yield against both 6,007 baseline and current confirmed baseline; separately report direct, official-derived, secondary and modelled coverage, applicable denominators and uncertainty. |
| P47-11 | P0 | Ensure promoted values render correctly on profiles, maps, comparisons, series and downloads; provide official-only vs best-available controls where useful. |
| P47-12 | P0 | Evaluate original P41/P42 gates independently. Close only when satisfied; otherwise record explicit external blockers and retained successor work. |

**Exit:** all permitted feasible pathways evaluated, validated promotions reproducible, remaining gaps have auditable reasons and reopening triggers. No arbitrary target of 100% numeric coverage. A source-dependent blocker is not a reason to weaken a statistical gate.

### P48 — Geography and spatial intelligence assurance

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P48-01 | P0 | Verify geography identifiers, hierarchy, codes, aliases, boundary source and effective dates. Distinguish electoral and administrative geography; no automatic equivalence. |
| P48-02 | P0 | Maintain historical boundary versions and crosswalks, including splits/merges and many-to-many relationships. Validate match quality and applicability. |
| P48-03 | P0 | Independently audit topology using Shapely/GEOS or another independent implementation: invalid polygons, self-intersections, duplicates, overlaps, gaps, slivers, parent containment and coastline/water treatment. |
| P48-04 | P0 | Reinvestigate Mandera East/Lafey 10 withheld joins using authoritative evidence. If unresolved, retain statistical rows and explicit spatial hold; do not force placement. |
| P48-05 | P0 | Validate area, density and distance calculations using appropriate equal-area/geodesic or documented projections; test units and known reference geometries. |
| P48-06 | P0 | Establish reproducible point-in-polygon, raster zonal statistics and network intersection methods with boundary-edge and duplicate policies. |
| P48-07 | P0 | Produce multi-resolution geometries and geography-specific bundles; benchmark payload and rendering. Evaluate TopoJSON/vector tiles only as needed. **[R-08]** Raised to P0: geometry is raw GeoJSON (counties 7.9 MB, constituencies 21.0 MB, wards 42.3 MB); a place link loaded up to 63 MB and produced long tasks of 4.7–5.2 s under 4× CPU slowdown. Ward geometry loads only on drill-down. |
| P48-08 | P0 | Publish licensed GeoJSON, crosswalk CSV and optionally GeoPackage with vintage, projection and limitations. Ensure source attribution and rights. **[R-22]** Priority P1→P0: licensed geometry and crosswalks are part of the data release. |

**Exit:** independent geography audit passes for all published spatial joins; held joins explicitly represented; spatial calculations reproducible and downloadable where permitted.

### P49 — Independent statistical and model assurance

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P49-01 | P0 | Inventory all public analytical calculations and centralize mathematical rules in testable pure functions or deterministic build modules. |
| P49-02 | P0 | Enforce comparability: indicator definition, period, units, denominator, population universe, geography vintage, evidence quality, aggregation and currency/price basis. |
| P49-03 | P0 | Implement and independently verify absolute/percentage/percentage-point changes, CAGR, per-capita and density measures, weighted means, rates, ranks, ties and percentiles. Test zero, negative, missing and near-zero denominators. |
| P49-04 | P0 | Golden-data fixtures extracted from independent official source tables; include national, county and local records, fiscal metrics and difficult cases. Independent reference calculations must not import the same implementation being tested. |
| P49-05 | P1 | Establish model cards and pre-registered model-specific publication gates; record training/validation inputs, leakage prevention, spatial holdouts, bias, MAE/RMSE, urban/rural and small-area error, uncertainty and limitations. **[R-22]** Priority P0→P1: model cards are needed only when P47-08 resumes. |
| P49-06 | P0 | Distinguish sampling intervals, credible intervals, predictive intervals and model-structure sensitivity envelopes. No false statistical confidence or unsupported precision. |
| P49-07 | P0 | Test ranking eligibility and uncertainty, ties, denominator and coverage requirements. Show broad bands or observations instead of unsupported league tables. |
| P49-08 | P1 | Review composite weighting, normalization, correlation, missing-data rules and robustness. Retain withheld longitudinal composite until published stability criteria pass. **[R-22]** Priority P0→P1: composites move to Tier 3 with P54-03. |
| P49-09 | P0 | Prove numerical parity across canonical output, UI, chart, map, download and narrative. Add deliberate corruption fixtures and mutation tests. |
| P49-10 | P2 | Define optional forecasting standards: backtest against naive benchmarks, out-of-sample intervals, horizon limits, model drift and clear separation from observations. No forecasting feature until approved. **[R-22]** Priority P1→P2: no forecasting without demand. |

**Exit:** every public calculation has documented inputs and independent tests; model promotions have evidence packages; no unsupported comparisons, rankings or causal statements.

### P50 — Frontend architecture consolidation

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P50-01 | P0 | Inventory all frontend modules, CSS cascade, event handlers, route owners, globals and runtime DOM patches. Identify overlapping ownership with runtime evidence; preserve functional behaviour. |
| P50-02 | P0 | Establish one authoritative shell/router, route-state contract, shared data-access layer, component ownership and error state system. Add architecture decision record (ADR). |
| P50-03 | P2 | Consolidate overlapping `site-v2`, `ux-polish`, `public-cleanup`, `visual-clarity-cleanup`, search and mobile modules incrementally; remove only proven redundant files after regression testing. **[R-22]** Priority P1→P2: prefer removing modules outside Tier 2 scope over consolidating them. |
| P50-04 | P0 | Shared statistical value formatter, units, evidence labels, source drawer, loading/error components, charts and geographical controls. No duplicated or divergent calculations in rendering code. |
| P50-05 | P0 | Route-level lazy loading, cancellation of stale requests, controlled event listener lifecycle, deterministic state and back/forward handling. Test race conditions and rapid navigation. |
| P50-06 | P2 | Adopt typed interfaces or runtime schema checking for data boundaries; evaluate build tooling/framework change only if measured maintenance benefit justifies migration risk. **[R-22]** Priority P1→P2: framework and tooling change only on measured need. |
| P50-07 | P0 | Verify app shell, all routes and existing feature parity on supported browsers and mobile. Record before/after payload, performance, error and regression evidence. |

**Exit:** coherent module ownership; no conflicting runtime patch layers in critical routes; verified feature parity; reduced duplication documented. Do not rewrite the application simply to adopt a new framework.

### P51 — Design system, mobile and accessibility

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P51-01 | P2 | Establish design tokens for type, spacing, grid, colour, elevation, borders, chart palettes, focus, motion and breakpoints. Record component examples and contrast combinations. **[R-22]** Priority P1→P2: a full token system is not needed for the lean site; P51-02 to P51-04 cover the essentials. |
| P51-02 | P0 | Build accessible shared controls: buttons, search, selectors, tabs, dialogs, tables, tooltips, banners, pagination, loading, empty/error and source states. |
| P51-03 | P0 | Responsive layouts at 320, 360, 390, 768, 1024 and 1440 CSS px; test touch targets, orientation, long labels and no unintended horizontal page scrolling. Accessible scroll regions allowed for genuinely two-dimensional data. |
| P51-04 | P0 | WCAG 2.2 AA audit, including keyboard access, logical focus order, focus visibility, focus not obscured, semantic landmarks, accessible names, contrast, text resizing, reflow, reduced motion, status announcements and errors. **[R-10]** Baseline: the release gate fails only on critical axe findings on three routes (`tests/p16/release-audit.spec.mjs` lines 36–45). Status review found serious colour-contrast failures on seven routes (95 elements on Rankings at desktop), no `h1` on five routes, nested interactive controls on Series and CountyIQ, and 47–55 sub-24 px targets on Rankings and CountyIQ. Gate on serious and critical findings on every route. |
| P51-05 | P0 | Manual screen-reader tests (e.g. NVDA/Firefox or equivalent, VoiceOver/Safari, TalkBack/Chrome where available); provide text/table alternatives for interactive charts and maps. |
| P51-06 | P2 | Establish editorial visual identity: restrained Kenyan-inspired palette, readable typography, dense-but-legible tables, clearly different evidence states, no decorative chart clutter. Test light/dark mode only if offered. **[R-22]** Priority P1→P2: visual identity work follows demand. |
| P51-07 | P1 | Create visual regression baselines and component checks for mobile/desktop, keyboard, error, missing-data, estimate and long-content states. **[R-22]** Priority P0→P1: visual regression baselines follow the simplified frontend. |

**Exit:** documented WCAG 2.2 AA assessment of approved scope, no unresolved release-blocking accessibility violations, manual journey evidence and consistent visual design. Automated axe checks alone are insufficient.

### P52 — Maps and data visualisation

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P52-01 | P0 | Deliver national choropleth and county→constituency→ward drill-down; selected geography highlight, breadcrumb, search, zoom/pan/reset and fit-to-geography. Verify all valid routes and withheld joins. |
| P52-02 | P0 | Indicator/period selectors constrained by actual eligibility. Legends show units, scale, classification method, period and evidence coverage. Missing, suppressed, inapplicable and modelled values are unmistakable. |
| P52-03 | P0 | Use sequential magnitude scales, diverging benchmark scales, colour-vision-safe palettes and non-colour evidence indicators. Keep scales consistent for comparable maps; disclose scale changes. |
| P52-04 | P0 | Accessible pointer, touch and keyboard interaction; meaningful tooltip with value, geography, period, source and evidence class; equivalent accessible table. |
| P52-05 | P1 | Implement appropriate line/bar/scatter/distribution/stacked/interval visualisations, with correct units, axes, zero baselines where appropriate and no misleading smoothing or unsupported precision. **[R-22]** Priority P0→P1: assistants can generate bespoke charts from the data; KDA keeps a correct series chart (P52-06, P53-06). |
| P52-06 | P0 | Preserve missing periods as gaps; disclose uncertainty, sample size and eligibility where applicable. Do not connect incomparable series or confuse percentage and percentage-point changes. |
| P52-07 | P2 | Add side-by-side maps, historical playback, full-screen mode, optional layers, accessible controls and printable/exportable chart views only where data supports them. **[R-22]** Priority P1→P2: playback, side-by-side maps and layers only with demand. |
| P52-08 | P0 | Efficient geography payloads, table virtualisation, lazy chart rendering and worker processing where needed. Measure mobile performance and memory. **[R-08]** Raised to P0 with P48-07. |
| P52-09 | P0 | Verify chart/map values and legends against canonical data across indicators, geographies, periods and evidence tiers; regression-test null and boundary-hold cases. |

**Exit:** each published visualisation is accurate, accessible, traceable and responsive. Every analytical map has a data alternative and correct geography vintage.

### P53 — Public information architecture, profiles, comparison and discovery

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P53-01 | P1 | Homepage communicates purpose, independence, coverage and update state; prominent place/indicator search; curated National Pulse; clear route to Explore, Compare, CountyIQ, Trends and Data Library. Remove confirmed prototype copy and unsupported headlines. |
| P53-02 | P0 | National profile: macroeconomic, population, sector and historical evidence. County profiles: demography, economy, fiscal delivery, health, education, services, governance and evidence. |
| P53-03 | P0 | Constituency/ward profiles: appropriate electoral, population, facility, infrastructure and local evidence; relevant parent/child links and missingness explanations. No empty or misleading inherited metrics. |
| P53-04 | P0 | Search indexes all valid geography IDs and aliases, indicator synonyms, dataset titles and series. Handle ambiguous names with level and parent; keyboard navigation, typo tolerance and helpful empty state. |
| P53-05 | P1 | Comparison of two or more places with matched-period default, indicator eligibility, normalisation, appropriate benchmark and uncertainty. Cross-level comparisons only where allowed by policy. **[R-22]** Priority P0→P1: multi-place comparison is easy to generate from the data; ship after Tier 2. |
| P53-06 | P0 | Series explorer: time and unit selection, history, revisions, source notes and downloadable data. Distinguish missing periods and definitional changes. |
| P53-07 | P0 | URL encodes shareable geography, filters, period and comparison choices; browser navigation, direct opening and invalid routes work consistently. **[R-11]** The Explore deep-link defect moves to P45-11. Remaining here: Compare Direct-mode selections are not stored in the URL (only cross-level `x0`–`x2`), plus tabs and periods. |
| P53-08 | P2 | Maintain My Life Elsewhere as evidence-based exploratory comparison, not a prediction of an individual's causal outcomes. Optional local saved comparisons require no personal account. **[R-22]** Priority P1→P2: My Life Elsewhere is an extension. |
| P53-09 | P0 | User acceptance with citizens, researchers and/or representative testers; record task success, time, errors and qualitative feedback. Fix core journey failures. |

**Exit:** all core routes and valid geography profiles discoverable; comparison and series results obey canonical statistical rules; stable sharing, export and mobile usability verified.

### P54 — CountyIQ development and fiscal intelligence

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P54-01 | P0 | Reconcile CountyIQ mart and canonical data; all 47 county profiles render appropriate current evidence and explicit gaps. No divergent UI calculations. |
| P54-02 | P1 | Strengths/gaps, trends and peer context derived from comparable observations and meaningful benchmarks. Document peer construction, minimum coverage and eligibility. **[R-22]** Priority P0→P1: peer context follows comparable data in Tier 1. |
| P54-03 | P2 | Review development snapshot index, weighting, normalization, missing-data treatment, sensitivity and uncertainty. Report rank range or broad bands where appropriate. Do not release unsupported longitudinal composite. **[R-09]** Add a construct-validity gate: the current snapshot uses five inputs (overall and development budget absorption, rent burden, school attendance, labour-force participation) yet is labelled "development". Rename it to what it measures or withhold it until a pre-declared minimum domain coverage is met, and show inputs and weights on the chart. **[R-22]** Priority P0→P2: the snapshot index is withheld by default until its construct-validity gate passes. |
| P54-04 | P0 | Fiscal metrics: OSR, transfers, recurrent/development budgets and actuals, absorption, pending bills, wages, audit opinion and budget credibility. Use correct fiscal period, entity, denominator and source. **[R-09]** Explain relative scaling on the face of each pillar (0 = lowest among counties, not zero activity). Do not award recognition for own-source-revenue target attainment alone (Kisii 178%), since it rewards low targets; prefer growth or performance against assessed potential. |
| P54-05 | P0 | Reverify Narok pending-bills gap and current fiscal ranking eligibility; publish score only if required comparable evidence exists. Retain historical unscored status where relevant. |
| P54-06 | P1 | Administration-period scorecards describe observed changes without assigning individual governor causality. Separate budget expenditure, physical output and social outcome. **[R-22]** Priority P0→P1: scorecards follow the fiscal data in Tier 1. |
| P54-07 | P2 | County resilience, infrastructure and equity profiles with appropriate evidence coverage and uncertainty; separate exploratory proxies from official target indicators. **[R-22]** Priority P1→P2: resilience and equity profiles are extensions. |
| P54-08 | P0 | Ranking engine: ties, eligibility count, period, exclusions, direction, percentile, peer group, robustness and provenance. Independent golden checks and public table/export parity. |
| P54-09 | P2 | County intelligence reports with executive summary, evidence, changes, development gaps, fiscal performance and data quality. All narrative claims generated or reviewed against approved evidence. **[R-22]** Priority P1→P2: written county reports are what assistants can draft from the data; KDA keeps the evidence they cite. |

**Exit:** CountyIQ outputs independently reproducible; 47 county profiles available with honest gaps; unsupported league tables and personal causal claims prohibited.

### P55 — Communication, provenance and publishing

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P55-01 | P0 | Shared evidence inspector from every metric, map, chart, table and insight. Show original source, exact page/table/record where available, period, methodology, tier, uncertainty, rights and revision history. |
| P55-02 | P0 | Standard plain-language indicator definitions and interpretation. Explain denominator, relevant benchmark, important limitations and what the indicator does not mean. |
| P55-03 | P2 | Deterministic evidence-bound insight engine for changes, peer comparisons, highest/lowest eligible values, gaps, source releases and uncertainty. Each sentence retains claim→observation lineage. **[R-22]** Priority P0→P2: generated narrative is what AI assistants already do; KDA supplies the claim-ready data instead (P57-08). |
| P55-04 | P2 | If generative AI is used for editorial language, constrain to validated claim bundles, check every numeric assertion and prohibit unsupported causal explanations. Human review for material public claims. **[R-22]** Priority P0→P2: as P55-03. |
| P55-05 | P0 | Public About, methodology, independence, licensing, corrections and contact pages; clear distinction between KDA and official publishers. No implied endorsement. |
| P55-06 | P2 | Publish monthly economic pulse, quarterly fiscal/coverage updates, annual State of Kenya Data and event-driven releases as scope and maintenance capacity permit. Web-first, print/PDF and data links where supported. **[R-22]** Priority P1→P2: regular publications depend on maintenance capacity and demand. |
| P55-07 | P2 | Release notes, RSS/Atom, social-sharing cards, embeddable charts and opt-in subscriptions where implemented. Preserve source/date/estimate labels in exported communication. **[R-22]** Priority P1→P2: sharing cards, feeds and embeds follow demand. |
| P55-08 | P2 | English/Kiswahili glossary and translated priority public explanations reviewed for statistical accuracy and accessibility. Do not rely on unchecked machine translation. |

**Exit:** every public statistical claim traceable; release notes and corrections accessible; editorial policy and communication ownership established.

### P56 — Development projects and opportunity intelligence (conditional scope)

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P56-01 | P0 if offered | Reverify Opportunity Finder Beta records, dates, official eligibility and application links. Downgrade stale records, hide expired active claims and distinguish thematic relevance from personal eligibility. |
| P56-02 | P1 | Define shared project registry with Kenya Projects Report where appropriate; avoid duplicated conflicting data. Contract includes stable project ID, sector, geographies, coordinates, institution, contractor, cost, financing, milestones, evidence and verification. |
| P56-03 | P1 | Implement governed status taxonomy: announced, approved, funded, tendered, contracted, under construction, stalled, completed, operational, unknown. Require supporting evidence and date for every change. |
| P56-04 | P1 | Validate coordinates and geographical association, project identity, cost/units, scope changes and duplicate entries. Separate physical progress, financial progress, outputs and outcomes. |
| P56-05 | P1 | Public map/profile integration and verified project/opportunity search. Show evidence and limitations; no unsupported progress or eligibility claims. |
| P56-06 | P0 if offered | Establish refresh owner, expiry policy, moderation/corrections and rights/privacy rules. If maintenance unavailable, retain beta status or disable stale surface with explanation. **[R-22]** Default in 1.2: not offered. Reviews have been overdue since 30 September 2026, so hide the Opportunity Finder behind a clear notice until an owner and refresh cycle exist. |

**Exit:** core beta obligations verified if surface remains active; extensions either accepted with evidence or formally deferred. Do not block core statistical release solely on unapproved project features.

### P57 — Distribution, research access and discoverability

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P57-01 | P0 | Validate public CSV, JSON, NDJSON, checksums, schemas and query-sized bundles against canonical registry. Document version pinning, fields, units and null semantics. |
| P57-02 | P0 | Export currently filtered tables and chart data with exact value parity, geography, period, tier, source, release ID, methodology and licence. Protect spreadsheet-compatible exports against formula injection without altering canonical numeric values. |
| P57-03 | P2 | Provide SVG/PNG chart exports, print/PDF profiles, Excel/Parquet and GeoPackage where justified; test content, labels, rights and accessibility. **[R-22]** Priority P1→P2: extra export formats follow demand; CSV and JSON come first. |
| P57-04 | P0 | Generate crawlable static pages or appropriate prerendered content for priority geographies, indicators, datasets and methods. Maintain stable codes for ambiguous place names and legacy hash compatibility. |
| P57-05 | P0 | Unique titles, descriptions, canonical links, structured Dataset metadata where appropriate, sitemap, robots, social metadata, internal links and valid not-found handling. Verify deployed content rather than relying on search cache. **[R-12]** Baseline defects: `sitemap.xml` line 9 lists non-existent `county-dashboard.html`; no Open Graph, canonical, JSON-LD or favicon; footer "About" (`index.html` line 246) links to raw `README.md`. **[R-22]** Priority P1→P0: crawlable, well-described pages are how search engines and AI assistants find and cite KDA. |
| P57-06 | P0 | Research documentation, citation examples, sample queries, versioned schemas and release archives. Link source rights and data notice. **[R-22]** Priority P1→P0: citation guidance and versioned archives are what make the data citable. |
| P57-07 | P0 | Optional API only with approved demand and architecture: `/v1/geographies`, `/indicators`, `/series`, `/observations`, `/datasets`, `/rankings`, `/releases`, `/methodologies`. Filtering, pagination, version pinning, rate limits, caching, CORS, typed errors, OpenAPI and tests. Do not advertise absent endpoints. **[R-22]** Priority P2→P0: a static API is how tools and researchers query the data. In 1.2 this becomes a static API: pre-generated, versioned JSON at stable paths (for example `/api/v1/places/<code>.json`, `/api/v1/indicators/<id>.json`, `/api/v1/releases/<id>/manifest.json`), described by an OpenAPI document, served from the existing static host with no runtime service. Filtering and pagination are replaced by file partitioning. A hosted query service stays P2 under principle 10. |
| P57-08 | P0 | **[R-23]** Machine access for AI tools and researchers. Publish a dataset catalogue (DCAT and schema.org `Dataset` JSON-LD), an `llms.txt` index of the static API and methods pages, and per-value citation URLs that resolve to the value, its source, period and release. Every machine-readable record carries licence, as-of date and evidence class so a tool quoting it can cite it correctly. Test that a fresh fetch of each place and indicator file returns current values with provenance. **[R-35]** Also run the independent AI retrieval benchmark in section 9.5. Catalogue publication is not proof of assistant indexing or correct answers. |

**Exit:** core distribution and public discoverability validated; optional formats/API explicitly approved or deferred.

### P58 — Security, privacy, supply chain and resilience

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P58-01 | P0 | Threat model covering untrusted source content, generated HTML, dependency/supply-chain, workflows, public downloads, data corruption, restricted data and optional services. |
| P58-02 | P0 | Secret scanning, dependency audit, software inventory/SBOM as appropriate, SAST and review of DOM-based XSS risks. Sanitize untrusted text and URLs; test malicious fixtures. |
| P58-03 | P0 | Least-privilege CI permissions, pinned or verified actions/dependencies, branch protections, required checks, deployment controls and access review. Record evidence or permission limits. |
| P58-04 | P0 | Validate file types, size, schema and checksums; prevent malicious source changes, CSV injection, unsafe archives and uncontrolled network retrieval. |
| P58-05 | P0 | Prevent publication of restricted respondent/cluster data, personal records and secrets. Review data licensing, privacy and applicable Kenyan data-protection obligations. Obtain qualified legal review where needed. |
| P58-06 | P1 | Implement hosting-supported security headers/CSP or document GitHub Pages limitations and compensating controls. Avoid weakening security for external visualisation scripts. |
| P58-07 | P0 | Test offline and cache integrity, release rollback, backup restoration and incident response; restrict cache scope, prevent partial release publication. |
| P58-08 | P0 | Public security reporting mechanism, privacy notice, incident runbook, vulnerability triage and remediation evidence. Any user accounts, precise location or analytics require explicit privacy review. |
| P58-09 | P1 | **[R-13]** VERIFIED_CODE. Runtime third-party dependencies: D3 7.8.5 from cdnjs without an integrity hash (`assets/data-loader.js` line 211) and Google Fonts. When D3 fails, the indicator picker and ranking list fail with the map. Self-host or pin with SRI; decouple non-map features from map boot. |

**Exit:** no unresolved release-blocking security/privacy issues; verified controls or explicit accepted residual risks; recovery evidence and responsible disclosure process.

### P59 — Operational readiness and permanent maintenance

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P59-01 | P0 | Public uptime, deployment fingerprint, internal route and asset synthetic tests; alerts with actionable owner and severity. Validate by simulated outage. |
| P59-02 | P0 | Source freshness dashboard and scheduled review; detect overdue sources, access failures, publication changes, data revisions and opportunity expirations. Distinguish historical-valid observations from stale checks. |
| P59-03 | P0 | Monitor CI, deterministic builds, statistical/geography validation, browser errors and failed requests. Ensure status reports reflect actual run conclusions and current deployed SHA. |
| P59-04 | P0 | Operational runbook: source failure, broken release, data correction, security incident, cache poisoning, restore, rollback and publication approval. Test incident scenarios. |
| P59-05 | P0 | Reproducible backups of canonical data, configuration, source references and immutable releases. Respect third-party licensing and access controls. Test restore on independent environment. |
| P59-06 | P1 | Define maintenance owner, cost budget, storage limits, dependency updates and sustainable release cadence. Review infrastructure only against measured needs. |
| P59-07 | P0 | Establish correction SLA, public status/known-limitations page, incident log and governance review. Record each correction as a new revision; do not overwrite immutable evidence. |
| P59-08 | P0 | Verify scheduled jobs actually execute and alerts reach an accountable owner. Investigate apparent workflow evidence gap from the audit; never infer operational success from stale status reports. **[R-14]** Check specifically whether the daily `kda-status` and quarterly World Bank schedules were auto-disabled for inactivity around 26–27 Nov 2026; add an alert for disabled schedules. |
| P59-09 | P0 | **[R-14]** Hosting headroom: GitHub Pages caps a published site at 1 GB with a soft 100 GB/month bandwidth limit. Baseline tree 537 MB; `data/completeness/local-54-slot-ledger.json` is 65.7 MB (above Git's 50 MiB warning). At 4.3 MB per Pulse visit, 100 GB covers about 23,000 page views. Measure actual current and projected served bytes, compressed request budgets and archive growth before generating partitions. Prefer excluding internal bulk ledgers from the served tree while preserving evidence and lawful downloads; any CDN/hosting change requires explicit measured justification and approval. Do not assume an uncapped CDN exists. **[R-22]** Priority P1→P0: publishing per-place and per-indicator products needs hosting headroom first. |
| P59-10 | P0 | **[R-14]** Usage evidence: no analytics or client error reporting exists. Add privacy-respecting page/place/search analytics and error reporting after the P58-08 privacy review. **[R-36]** Verify available host instrumentation, minimize collection and record unavailable metrics. No identifiers or tracking without review; no paid infrastructure without approval. **[R-22]** Priority P1→P0: usage evidence decides Tier 3 scope and whether Tier 2 features are used. |
| P59-11 | P0 | **[R-23]** Usage review each quarter: page, place, search, download and API-file requests, plus referrals from AI assistants where identifiable. Retire or simplify surfaces with negligible use only after scope approval, preserving stable links and historical evidence; record the decision. **[R-36]** Schedule the first actual quarterly review when due; do not fabricate historical metrics or require unavailable referrer granularity without an approved alternative. |

**Exit:** monitored, reproducible and recoverable production service with owned freshness and maintenance obligations, tested failure handling and documented escalation.

### P60 — Independent final production certification

| Ticket | Priority | Implementation and acceptance |
|---|---|---|
| P60-01 | P0 | Freeze approved core scope and release candidate SHA. Confirm all P0 requirements complete or genuinely external limitations handled without false claims; unresolved core defects block release. |
| P60-02 | P0 | Independent clean rebuild, schema/registry parity, golden-data checks, model gate review and geospatial audit; record evidence and reproducibility instructions. |
| P60-03 | P0 | Full browser/device/accessibility/performance/security suite with exact release candidate. Manual acceptance journeys and documented residual risk. |
| P60-04 | P0 | Verify public narratives, rankings, map legends, source links, exports, versioning, rights and corrections against approved data. |
| P60-05 | P0 | Validate restore/rollback, operational monitoring, freshness schedules and incident contacts. |
| P60-06 | P0 | Independent reviewer signs release checklist; publish unresolved-limitations register, release notes, immutable manifest/checksums/tag under approved version policy. **[R-18]** Reviewer identity comes from P43-09. |
| P60-07 | P0 | Deploy approved artifact through existing mechanism; confirm exact deployed release, post-deploy smoke tests, source/asset consistency and recovery readiness. |
| P60-08 | P0 | Mark successor phases and product status complete only after evidence and sign-off. If gate fails, retain release candidate and reopen responsible task. |

**Exit:** release certification evidence is publicly or internally discoverable as appropriate, immutable, tied to exact SHA, and supported by independent verification. Known external data limitations remain disclosed and governed.

## 5. Cross-cutting data contract

The following is a semantic contract, not a mandatory breaking schema migration. Map to existing fields first; introduce a versioned migration only when necessary.

| Group | Required semantics |
|---|---|
| Identity | Stable observation, series, indicator, geography, dataset and release IDs |
| Measurement | Original value, canonical value, numeric/categorical type, unit, scale, precision, denominator, population universe |
| Time | Reference start/end, frequency, publication date, retrieval date, revision and release version |
| Geography | Code, type, parent where applicable, source geography, boundary vintage, crosswalk ID and match status |
| Evidence | Publisher, source URI, file checksum where lawful, table/page/record reference, source tier and licence |
| Method | Direct/derived/modelled/secondary under existing policy, transformation formula, inputs, method version, reproducibility reference |
| Uncertainty | Interval type, bounds, confidence/credible level where justified, sample size or model sensitivity where available |
| Status | Observed, derived, estimated, suppressed, missing, not applicable, boundary unresolved or superseded under canonical vocabulary |
| Governance | Validation state, reviewer, publication gate, revision history, limitations, reopening trigger |

### 5.1 Publication checks

- Unique canonical key per series/geography/period/revision according to existing contract.
- No NaN, Infinity, unexpected strings, impossible rates, negative counts or invalid dates.
- Null is not zero. Technical retrieval error is not evidence absence.
- Every active observation has valid reference, source, geography and unit identifiers.
- Every derived value has reproducible inputs and calculation; sum only additive measures; rate aggregation uses compatible numerators and denominators.
- Official direct and derived observations take precedence according to governed policy. Estimates do not silently supersede stronger evidence.
- Numeric result coverage, official-only coverage, all governed closure counts and applicability denominator reconcile exactly.
- Schema changes use versioned compatibility tests and migration instructions.

### 5.2 Statistical modelling protocol

1. Define estimand, reference period, geography and evidence tier before fitting.
2. Document permitted treatment class, input rights and candidate source compatibility.
3. Pre-register promotion thresholds, baseline model, test metrics and uncertainty requirements. Do not revise threshold after inspecting results without a documented new evaluation and independent review.
4. Validate against independently available local observations or clearly state where none exist; county/national reconciliation tests consistency, not local predictive accuracy.
5. Assess spatial holdouts, leakage, settlement-type error, bias, MAE/RMSE, stability and boundary sensitivity. Appropriate metrics depend on the estimand.
6. Distinguish survey sampling uncertainty from model structure envelopes; a range of two raster variants is not a confidence interval.
7. Record model failures, unavailable controlled inputs and rights restrictions. Maintain controlled raw data outside public distributions.
8. Require a promotion ledger linking candidate ID, method version, evidence, approval, canonical observation and supersession/reopening rules.
9. Verify UI, exports, charts and narratives explicitly label estimates and uncertainty. Never use unsupported exactness in presentation.

## 6. Indicator universe and acquisition priorities

The 54-indicator Local-54 denominator remains frozen. Additional indicators belong to a separate versioned expansion register with applicability, definitions, sources, methods, costs and priority. Do not expand the denominator silently to inflate or deflate completion.

| Domain | Candidate coverage | Priority / typical source |
|---|---|---|
| Demography | Population, households, age/sex, dependency, migration, urbanization | P0; KNBS census, official projections, governed WorldPop |
| Economy | GDP/GCP, growth, sector composition, per-capita output, enterprise activity | P0; KNBS, CBK; local proxies separately labelled |
| Welfare | Poverty, consumption, inequality, household assets, multidimensional deprivation | P0; KNBS surveys; validated SAE where permitted |
| Employment | Participation, employment, unemployment, youth, informal work and earnings | P1; KNBS, ILO |
| Prices | CPI, inflation, fuel, market baskets, housing cost | P0; KNBS, EPRA, verified price sources |
| Health/nutrition | Mortality, maternal health, HIV, malaria, immunization, insurance, stunting/wasting | P0; KDHS, KNBS, Ministry of Health; uncertainty rules |
| Health facilities | Counts, service level, beds, operational status, accessibility | P0; authoritative health registry; geocoded aggregation |
| Education | Literacy, enrolment, completion, schools, teachers, pupil ratios | P0; KNBS, MoE, verified school census/admin data |
| Agriculture | Crop area/output/yield, livestock, irrigation, market prices | P1; agriculture ministry, KNBS, validated remote sensing |
| Water/sanitation | Access, piped water, sanitation, reliability | P1; KNBS, sector authorities, surveyed evidence |
| Energy | Electricity, clean cooking, grid/renewables infrastructure | P1; KNBS, EPRA, ministry, verified spatial layers |
| Transport | Road class/length/condition, density, travel accessibility, rail | P1; KRB and transport authorities |
| Digital/financial inclusion | Coverage, internet, payments, bank/SACCO access, credit, savings | P1; CA, CBK, financial surveys |
| Fiscal | Revenue, expenditure, absorption, arrears, wages, grants, allocations and audits | P0; Treasury, CoB, OAG, CRA |
| Projects/governance | Plans, budgets, public projects and implementation milestones | P1; official entities and governed project registry |
| Electoral | Registered voters, turnout, results, representation, boundary history | P0; IEBC and official gazettes |
| Climate/environment | Rainfall, drought, floods, temperature, land/forest cover, protected areas | P1; NDMA, official environmental and validated gridded sources |
| Housing | Tenure, materials, overcrowding and affordability | P1; KNBS surveys/census |
| Social protection/inclusion | Programme coverage, vulnerability, disability and gender gaps | P1; KNBS, relevant ministries |
| Macro/trade/industry | Rates, FX, debt, reserves, imports/exports, manufacturing | P1; CBK, KNBS, Treasury |
| Tourism/security/SDGs | Publicly valid tourism, safety, emergency and development-target indicators | P2; relevant authorities and harmonised international sources |

For each proposed indicator, decide relevance, source authority, definition, geography, reference period, historical availability, comparability, uncertainty, access rights, feasibility and value to users. No requirement that every indicator applies to every level.

### 6.1 Source refresh policy (proposed cadence)

| Family | Review cadence |
|---|---|
| FX / selected fast-changing macro series | Daily if offered |
| CPI and fuel | Monthly / official publication cycle |
| Monetary policy | Event-driven |
| Drought / food security | Official bulletin cycle, usually monthly |
| Fiscal implementation | Quarterly and on release |
| GDP / GCP | Official quarterly/annual cycle |
| County budgets and projects | Annual plus material updates; project review monthly/quarterly |
| Census and surveys | On publication/revision; periodic source discovery |
| Elections and elected officials | Event-driven plus periodic verification |
| Boundaries | Event-driven authoritative review |
| Opportunity Finder | Weekly status check if active; expiry enforced automatically |
| Source link health | Weekly |

Final cadence must match the actual publisher's schedule and resources. A valid historical reference period is not stale solely because it is old. Source checks must not update a value's reference period.

## 7. Public product contract

### 7.1 Navigation and route coverage

Primary navigation: Home/National Pulse, Explore, Compare, CountyIQ/Rankings, Trends/Series, Data Library. Secondary: methodology, sources, corrections, releases, developer docs, independence and contact. Preserve existing URLs via canonical mappings. Do not expose internal phase codes or engineering status in primary public UI unless relevant to a dedicated technical/status page.

For each geography: heading, stable code, parent/child navigation, geography level and vintage, evidence-backed headline indicators, coverage/status, maps where valid, thematic sections, source inspector, downloadable view and shareable URL. Do not show an unsupported thematic section as if complete.

### 7.2 Visual and interaction rules

- Every metric shows unit, reference period, meaningful precision, evidence class and source access.
- Every chart has title, axes, units, scale, source, legend, coverage/uncertainty and accessible table where relevant.
- Magnitude and desirability are distinct; a high poverty value is not automatically green or favourable.
- Map no-data state differs from zero; modelled and official values remain distinguishable in mixed views.
- Use a matched period by default for comparisons; clearly explain exclusions, alternative periods and denominators.
- Loading, empty, unavailable, stale, offline, error and retry states are distinct.
- All filters, interactions, exports and narratives reflect the same canonical state.
- Provide accessible keyboard/touch equivalents to hover and drag. Preserve focus after navigation and dialog close.
- No hardcoded illustrative data in production routes; example views clearly labelled and isolated.

### 7.3 Editorial claim contract

Each public analytical claim must have `claim_id`, observation/series references, applicable calculation, reference periods, comparison eligibility, uncertainty/limitations, source and publication/review state. No causal explanation without separate supporting research. Maintain corrections and revisions. Keep source attribution in exported charts and public reports.

## 8. Engineering acceptance budgets

These are proposed targets to ratify during P43, not current measured results. Document test device, CPU/network profile, browser, route, cache state and sample count. Do not relax a failing budget without documented scope decision and rationale.

| Metric | Proposed target |
|---|---|
| Largest Contentful Paint | ≤ 2.5 seconds at p75 in eligible field data; use defined lab proxy until sufficient field samples |
| Interaction to Next Paint | ≤ 200 ms at p75 in eligible field data; measure representative scripted interactions in lab |
| Cumulative Layout Shift | ≤ 0.1 at p75 |
| Mobile Lighthouse performance | ≥ 90 on agreed core-route lab configuration; record individual metrics |
| Initial compressed JS | ≤ 200 KB where feasible; route-specific exceptions justified |
| Initial transfer | **[R-17]** ≤ 500 KB compressed for first paint, and ≤ 1 MB compressed per route including its data; only user-initiated bulk downloads are exempt. Ward geometry loads only on drill-down. Report complete transfer. |
| Indexed search | ≤ 150 ms on agreed representative device |
| Internal failed requests and unhandled JS errors | Zero in normal supported acceptance journeys |
| Duplicate unnecessary data downloads | Zero in defined journey fixtures |
| Accessibility | WCAG 2.2 AA for approved core scope, including manual evidence |
| Deterministic build | Zero unexplained generated-output drift |
| Data export parity | 100% of tested values; automated canonical equivalence across all generated exports |
| Unclassified governed cells | 0 |
| Prohibited inheritance / unsupported promotions | 0 |
| Published observation provenance | 100% canonical linkage |
| **[R-24]** Freshness | At each release, ≤ 5% of P0-family series overdue against their publisher's cycle; zero series without `next_expected_release` or machine-readable period, subject only to an explicitly ratified unknown-publication convention under P44-13; report unknown counts separately, with dated next review, and do not treat them as current by default |
| **[R-24]** Per-place data product | ≤ 100 KB compressed for a geography's latest-release file (geometry excluded) |
| **[R-24]** Static API | Every advertised path returns 200 with valid schema; zero dead paths in the OpenAPI document or `llms.txt` |

## 9. Testing matrix and final acceptance

### 9.1 Test architecture

Retain and run existing commands (confirm current scripts in `package.json`):

```sh
npm ci
npm run build:data
npm test
npm run geography:audit
npm run p16:browser
npm run p16:lighthouse
```

Add focused tests using repository conventions. Test suites should cover unit, schema, referential integrity, deterministic rebuild, golden official values, statistical invariants, mutation/corruption, geography topology, ingestion integration, browser, mobile, accessibility, performance, security, offline/cache, exact deployment and restoration. Independent reference tests must not compute expected results using the implementation under test.

### 9.2 Required negative tests

| Test | Expected result |
|---|---|
| Missing source row or null | No zero substitution; correct governed reason |
| County value supplied to a ward | Rejected unless a separately permitted, labelled and validated method creates a new observation |
| Incorrect geographic vintage | Rejected or explicit governed mismatch |
| Invalid geometry or forced name match | Quarantined; no published spatial association |
| Incompatible denominators or periods | Comparison/ranking blocked or qualified according to policy |
| Divide by zero or invalid growth base | Undefined result handled without Infinity/NaN |
| Percentage-point vs percentage change | Correct calculation and label |
| Uncertainty-free unsupported model | Promotion rejected |
| Missing required fiscal input | Composite withheld; individual valid inputs retained |
| Stale opportunity | Downgraded/expired; never active silently |
| Network failure | Technical retry/error, not statistical unavailability |
| Optional fetch followed by required fetch | Required semantics preserved |
| Offline JSON request | Correct cached JSON or typed offline error, never HTML |
| Invalid encoded URL | Recoverable route error, no stuck rendering |
| Modified data file/checksum | Release rejected |
| Restricted personal or respondent data | Blocked from public build and archives |
| Malicious text/CSV formula | Safe rendering/export, no execution |
| Mixed release assets | Detected and recovered without rendering false results |

### 9.3 User acceptance checklist

- [ ] Homepage loads on agreed slow mobile network and clearly explains product, data scope and independent status.
- [ ] Search opens any valid county, constituency or ward; aliases and ambiguous names handled.
- [ ] Deep links, refresh, back/forward and sharing preserve relevant state.
- [ ] Map drill-down, period and indicator changes, legends and selected geography are accurate.
- [ ] All geography profiles show appropriate evidence, not parent-inherited statistics.
- [ ] Official, derived, secondary and estimated values distinguishable in all surfaces.
- [ ] Compare at least two counties; matched periods, normalisation and exclusions correct.
- [ ] Series explorer handles history, gaps, revisions and methodology changes.
- [ ] CountyIQ fiscal/development rankings explain source, period, eligibility and uncertainty.
- [ ] Withheld Mandera joins, Narok fiscal score and unavailable indicators correctly explained if still applicable.
- [ ] Trace a stratified sample of displayed numbers to original evidence; record exact references.
- [ ] Download filtered data and compare exact values, units and metadata.
- [ ] Browse opportunity records; expired/unknown state correctly represented if feature offered.
- [ ] Failed data requests recover; offline cached release visibly dated; update/rollback tested.
- [ ] All essential tasks work with keyboard only and representative screen readers.
- [ ] Mobile layouts, long names, text zoom, landscape and constrained devices validated.
- [ ] No unhandled console errors or unexplained request failures during core journeys.
- [ ] Deployed fingerprint matches approved immutable release; post-deploy tests pass.

### 9.4 Required browser/device evidence

Use Chromium, Firefox and WebKit on supported versions; representative Android and iOS touch testing where available. Include viewport widths 320–1440 CSS px, text zoom, keyboard, reduced motion, constrained CPU/network, cold/warm cache, offline and failure states. Record unavailable physical devices as limitations; do not mislabel emulation as physical-device verification.

### 9.5 Independent AI-access acceptance benchmark [R-35]

In S16, use at least the ten real demand questions from P43-10 as a held-out benchmark, with independently verified expected answers or explicit unavailable status. Include cases covering a current macro value, county fiscal measure, ward-level direct evidence, modelled value and its uncertainty, incompatible periods, missing/withheld data, revision/version pinning and ambiguous place names. Where the demand set does not cover these cases, add fixtures; never manufacture demand interview results.

1. A fresh QA context fetches the documented public/candidate catalogue, static API and citation URLs using ordinary HTTP without private repository access or SPA JavaScript. Test every advertised path for 200/schema/parity and all generated citation references for resolution; invalid IDs must not masquerade as valid data.
2. Compare answers to independently derived official-source/canonical expected values. Record value, unit, geography, period, evidence class, release, exact citation and abstention when evidence is missing. Every benchmark answer must match the approved expectation or explicitly abstain where unavailable; any incorrect numeric claim or fabricated citation fails the benchmark.
3. Test a revised release versus an immutable prior release, malformed inputs, ambiguous names, stale records, withheld values and source outages. Verify correct version and truthful missingness. Record assistant/tool/version, prompt, retrieval method and transcript or reproducible fixture.
4. Record unsolicited search/assistant discovery separately where testable. Do not promise that third-party assistants will crawl, index or cite KDA. Direct retrieval correctness is the mandatory acceptance gate; discovery limitations are disclosed.

## 10. Operational service model

| Control | Proposed schedule / trigger | Evidence |
|---|---|---|
| Uptime probe | 5–15 minutes | Timestamped response and release ID |
| Synthetic critical journeys | Hourly and after deployment | Browser results and failed route |
| Freshness | Per source registry | Last check, result, next review |
| Link health | Weekly | Broken/blocked/relocated link status |
| Statistical/geography validation | Every release | Test reports and reconciliation |
| Dependency/security scans | On change and scheduled | Findings, severity and remediation |
| Backup verification | Monthly | Checksum and restore test |
| Recovery exercise | Quarterly | Recovery and rollback record |
| Corrections | On verified issue | Public revision and impact assessment |
| Methodology review | On material change and annually | Independent review |
| Accessibility/performance | Every material UI release | Automated + manual evidence |

### 10.1 Incident severity and handling

- **Critical:** false published statistics, invalid release, sensitive data exposure, widespread outage or security compromise. Stop promotion, withdraw affected claims or roll back, notify owner, preserve evidence and document correction.
- **High:** material data freshness failure, broken core journey, systematic accessibility defect or incorrect visualisation. Triage urgently, communicate affected scope and fix with regression tests.
- **Medium/low:** non-critical defects, isolated link changes and cosmetic issues. Track, prioritize and resolve under maintenance cadence.

Do not silently edit historical published releases. Issue a new correction/revision with date, affected observations, reason, impact and supersession linkage. Maintain an accountable owner and tested escalation procedure for each recurring obligation.

## 11. Evidence and closure templates

### 11.1 Phase closure report

```markdown
# Phase PXX closure report
- Approved scope and dependencies:
- Baseline SHA / release:
- Candidate SHA / release:
- Tasks completed (IDs + evidence links):
- Existing requirements already satisfied (evidence):
- Deferred/blocked tasks (reason, owner, trigger, scope approval):
- Statistical/data effects (before/after counts, applicability, tiers):
- Tests executed (commands, environment, pass/fail, artifacts):
- Independent validation and reviewer:
- Browser/accessibility/performance evidence:
- Security, source rights and privacy review:
- Migration and backward compatibility:
- Rollback procedure and test:
- Deployment fingerprint and post-deploy checks (if applicable):
- Acceptance gates: pass/fail per criterion:
- Decision: complete / in progress / blocked
```

### 11.2 Data promotion evidence

```yaml
candidate_id: <id>
indicator_id: <id>
geography_id: <id>
reference_period: <period>
source_release: <id>
source_tier: <existing governed code>
methodology_version: <version>
input_hashes: []
boundary_vintage: <version>
validation_contract: <reference>
validation_results: <artifact>
uncertainty_type: <type or justified null>
limitations: []
reviewer: <reviewer>
decision: promote | reject | blocked
canonical_observation_id: <id or null>
supersession_rule: <rule>
reopening_trigger: <trigger>
```

### 11.3 Release evidence index

At minimum: exact source commit, immutable release/tag, manifest and checksums, canonical coverage/freshness summary, tests and independent audit artifacts, browser and accessibility report, performance report, security findings, rights review, known limitations, user acceptance, deployment evidence and tested rollback. Include timestamp and reviewer. Generated statuses must link to the underlying evidence rather than claim success without it.

## 12. Permanent definition of done

The following gates apply to the approved core release. **[R-27]** They are applied per tier: Tier 1 certification covers the data, provenance, distribution, freshness, security and operations gates; Tier 2 adds the interface, accessibility and performance gates. External source limitations are acceptable only when explicitly governed and disclosed; a broken function, incorrect number or unresolved release-blocking security issue is not an external data limitation.

- [ ] All published observations resolve to canonical evidence and valid statistical definitions.
- [ ] Numerical, official-only, applicability and governed coverage independently reconcile; no unexplained blank or prohibited inheritance.
- [ ] Every feasible approved local evidence pathway has been evaluated; rejected/blocked pathways have reason, evidence and reopening trigger.
- [ ] All published geographical joins and calculations independently validated; unresolved associations withheld honestly.
- [ ] Statistical calculations, comparisons, rankings and models independently verified; uncertainty and evidence classes accurately presented.
- [ ] Active sources have review ownership, freshness policies and truthful current status.
- [ ] **[R-27]** Freshness budget (section 8) met at release; every value is reachable through a stable machine-readable path with source and as-of date.
- [ ] Public charts, maps, profiles, comparisons and narratives agree with canonical data.
- [ ] Core user journeys pass desktop/mobile browser acceptance and accessible alternatives.
- [ ] WCAG 2.2 AA assessment, performance budgets and failure-recovery gates accepted.
- [ ] No unresolved release-blocking security/privacy/licensing defects.
- [ ] Exports, schemas, checksums and versioned releases reproducible.
- [ ] Public documentation, roadmap, source records and release counts consistent.
- [ ] Exact deployed immutable release verified and post-deploy tests pass.
- [ ] Monitoring, source refresh, corrections, backup and rollback operational and tested.
- [ ] Independent reviewer signs the release evidence; remaining external limitations public and explicit.

## 13. Immediate execution sequence

1. Start **P43**, not a broad rewrite. Pin and verify current repo/deployment, run baseline checks and compare live evidence to this spec.
2. Create machine-readable successor roadmap and issue register after reviewing repository conventions; map each task to existing implementation and classify actual gaps.
3. Start P44 official source review and P45 reproducible runtime fixes in parallel after baseline capture. Prioritize KNBS and other high-value sources, but verify actual latest publications and rights.
4. Reconcile P41/P42 status and published promotions before new local models. Keep original acceptance rules intact.
5. **[R-26]** Ship Tier 1, the data release: canonical contract, per-place and per-indicator products, static API, methods and provenance pages, crawlable place pages and public freshness. Certify it through P60 as its own release.
6. **[R-26]** Then ship Tier 2, the lean site, by simplifying the frontend to the routes Tier 2 lists. Start Tier 3 items only with recorded demand from P43-10 or P59-10/P59-11.
7. Maintain security, accessibility and operations controls continuously; do not defer all testing until P60.
8. Certify only after the complete approved scope has independent release evidence.

**[R-16]** **External anchor.** The general election is on 10 August 2027. IEBC has deferred any constituency or ward boundary review until after it, so 2012 boundaries remain valid for 2027 and a post-election delimitation is likely. Plan verified available electoral content (2026 register by ward where officially available, 2022 results) and tested 2027 results ingestion readiness as part of Tier 1 **[R-26, R-37]**; no target date applies (**[R-38]**). Future election results cannot be published before official evidence exists; test the pipeline with isolated labelled fixtures, not public observations. Verify official dates, boundary arrangements and availability during P44 acquisition; keep P48-02 crosswalk readiness for new boundaries. Readiness is never permission to fabricate unavailable ward data.

### 13.1 Capacity-driven execution [R-38]

No effort estimate, schedule or target date is part of this specification. Start any unblocked ticket as soon as capacity is available and run independent sessions in parallel. Do not promise closure dates for third-party publications or permission-dependent data.

## 14. Instructions for the implementing development agent

Treat this specification as a **proposed completion programme**, not authorization to declare existing work incomplete or to implement every optional extension indiscriminately. Read the current repository and Devrules policy. Verify each ticket against live code and evidence, preserve successful implementations, make bounded changes, create tests that fail when defects are present, and update only evidence-supported status.

Never bypass failing tests, invent data, change a denominator to improve completion metrics, weaken a statistical gate after observing results, conflate model sensitivity with statistical confidence, claim independent validation from internal self-consistency, or assert deployment success without exact-commit confirmation.

For each work session, report: completed tickets, evidence links, tests actually run, exact failures and blockers, relevant numeric changes, remaining tasks, and recommended next bounded action. Do not claim a full audit, release or merge has occurred unless verified. Keep the public product politically neutral, accessible, scientifically defensible and maintainable.

**First deliverable:** S01 / P43 baseline report, proposed canonical execution register and prioritized evidence-linked issue register with all ticket/session assignments, dependency slices, test commands and reviewer decision. S04 adds the actual P43-10 demand report and ratifies scope; missing human inputs remain blockers. Do not start mass refactoring before baseline capture. **[R-28, R-33]**

---

**Provenance and limitations:** This specification is based on the preceding repository-informed audit and observed repository artifacts as of the recorded inspection. It is a proposed implementation plan, not a new live-site audit, a verified full Devrules compliance assessment, an executed statistical review or a completed release certification. No repository modifications, live verification, source refresh, tests of the KDA application or approvals were performed in preparing this revised Markdown file; only the specification and its proposed execution-plan input were updated. The original baseline is historical, not newly verified. Proposed architecture, budgets, priorities, phase numbers and optional scope require confirmation against current code and project governance.


## 15. Revision log

### 15.1 Version 1.0 → 1.1

| ID | Change | Where |
|---|---|---|
| R-01 | Baseline rows for failing validators, schedule risk, coverage by level and freshness | §2.1 |
| R-02 | Records what the 12 Dec status review verified and what remains for P43 | §2.5 |
| R-03 | P45-H hotfix lane alongside P43; P43 time-boxed to five working days | §3.5 |
| R-04 | Seeded refresh backlog; release calendar and period normalisation | P44-11, P44-13 |
| R-05 | "Source unreachable" must be re-tested from an open network before counting as external | §2.5, P44-12 |
| R-06 | Verification of P45-01/02/04/06/07/09; eight verified defects added | P45, P45-11 to P45-18 |
| R-07 | Partitioned browser data products | P46-10 |
| R-08 | Geometry and payload work raised from P1 to P0 | P48-07, P52-08 |
| R-09 | Construct-validity gate for the snapshot; fiscal scaling and recognition rules | P54-03, P54-04 |
| R-10 | Accessibility baseline and stricter gate | P51-04 |
| R-11 | Deep-link defect moved forward; Compare URL state retained | P53-07 |
| R-12 | SEO and sharing baseline defects | P57-05 |
| R-13 | Runtime third-party dependencies | P58-09 |
| R-14 | Schedule auto-disable check; hosting headroom; usage evidence | P59-08 to P59-10 |
| R-15 | Reversible archival allowed | §1.2 |
| R-16 | Election date as external anchor; boundary deferral | §13 |
| R-17 | Per-route transfer budget closes the heavy-data exemption | §8 |
| R-18 | Owner-approved reviewer nomination and consolidated review deferred to S25/P60 | P43-09, P60-06 |
| R-19 | Limit new governance artifacts | §3.2 |

### 15.2 Version 1.1 → 1.2

| ID | Change | Where |
|---|---|---|
| R-20 | Data layer named as the primary product; website and AI assistants as its consumers | Header, §1 |
| R-21 | Stabilisation step plus three release tiers; P0 now blocks its own tier | §3.3, §3.6 |
| R-22 | 31 priority changes: 7 raised, 24 lowered (list below); static API replaces optional hosted API; Opportunity Finder hidden by default | P44–P59 |
| R-23 | New tickets: demand validation, public freshness, per-place products, machine access for AI tools, quarterly usage review | P43-10, P44-14, P46-11, P57-08, P59-11 |
| R-24 | Freshness, per-place product and static API budgets | §8 |
| R-25 | Tier order overrides the dependency table where they conflict | §3.5 |
| R-26 | Immediate sequence rewritten around Tier 1 then Tier 2; electoral content in Tier 1 | §13 |
| R-27 | Definition of done applied per tier; freshness gate added | §12 |
| R-28 | First deliverable includes demand report and tier assignment | §14 |

**Priority changes [R-22].** Raised to P0: P44-09, P48-08, P57-05, P57-06, P57-07, P59-09, P59-10. Lowered to P1: P47-07, P47-08, P49-05, P49-08, P51-07, P52-05, P53-05, P54-02, P54-06. Lowered to P2: P49-10, P50-03, P50-06, P51-01, P51-06, P52-07, P53-08, P54-03, P54-07, P54-09, P55-03, P55-04, P55-06, P55-07, P57-03.


### 15.3 Version 1.2 → 1.3

| ID | Change | Where |
|---|---|---|
| R-29 | Replace conflicting broad execution order with explicit tier and session authority; preserve original priorities and conditional deferral rules | §3.3, §3.5–3.6 |
| R-30 | 31 bounded packages (25 core, six conditional), complete primary mapping of 174 original ticket IDs and repeatable P60 | §3.7 |
| R-31 | Early prerequisite slices and later parity checkpoints; existing models/rankings safeguarded, opportunity/composite containment, capacity gate | §3.8 |
| R-32 | Separate implementation and fresh-context QA from accountable human/independent certification; eight evidence gates | §3.9 |
| R-33 | Persistent structured handover and reusable agent prompt; first deliverables | §3.10, §14 |
| R-34 | Truthful unknown release-date semantics subject to ratification | P44-13, §8 |
| R-35 | Independent AI retrieval benchmark and explicit indexing limitation | P57-08, §9.5 |
| R-36 | Measured hosting/telemetry limits, privacy approval, real quarterly review and approved retirement | P59-09–11 |
| R-37 | May 2027 electoral milestone separates available verified data from future results ingestion readiness | §13 |

**Document validation:** all 174 original ticket IDs retained exactly once in section 4; each has one primary session except eight P60 tickets intentionally repeated at S18/S25/S31. Session prerequisite references are acyclic. This is a document-level consistency check, not verification that repository work or tests have been performed.


### Owner governance amendment — 2026-12-13

The owner approved v1.3 and S01–S25, deferred S26–S31, authorized isolated original-baseline testing and accepted documented baseline limitations where permitted. Independent human reviewer nomination and review are not S01 or intermediate session completion gates; nomination and independent final certification remain mandatory at P60. This does not waive model-specific publication approvals, applicable PR protections, technical tests, independent-context QA, or production release gates. Original baseline execution receipts remain required.


### Owner scheduling amendment — 2026-12-14 (controlling)

Owner decision 2026-12-14: consolidate independent human reviewer nomination, independent human review of all accumulated core evidence and final sign-off at S25/P60, after S01–S24 technical implementation. S18 is a technical Tier 1 readiness checkpoint, not a certified or public release. S19–S24 may proceed on a technically passing S18 candidate without independent human sign-off. Preserve independent reference calculations, separate-context automated QA, negative tests, source verification, required PR protections and other accountable maintainer approvals at their existing gates. Do not promote or publish any model/data that requires an outstanding independent human approval; stage it or withhold it until the final review. Use non-public staging for early deployment smoke checks where public release would require deferred review; record public deployment NOT_RUN, not PASS. At S25 obtain reviewer nomination, review and sign-off over all accumulated evidence, repeat all applicable P60 gates on the exact final candidate, then authorized deployment and verification. S26–S31 remain deferred; if separately approved, their original approval and release gates remain applicable.

This amendment controls conflicting earlier wording about interim human independent review, S18 certification, S04 reviewer decision and reviewer-dependent public deployment. It changes timing, not the underlying 174 ticket requirements, evidence standards or final certification threshold. Preserve previous version and receipts in Git history.


### 15.4 Version 1.3 → 1.4

| ID | Change | Where |
|---|---|---|
| R-38 | All project timelines, time-boxes, dated milestones and effort estimates removed; any session may start immediately when capacity is available; prerequisites gate only integration that consumes their output | Header, §3.5, §3.7, §13, §13.1 |
| R-39 | Maintainer-approved hotfixes deploy publicly without waiting for the deferred independent human review | §3.5, owner amendment 2026-12-15 |
| R-40 | S01 closure evidence recorded (deployment relation, geometry-audit exit cause, audit-tool advisory) | `docs/production/S01-BASELINE.md` |
| R-41 | No interim human intervention: S01–S24 integrate on automated gates and independent-context QA; every human decision goes to the Final Human Gate register (conservative defaults meanwhile) and is resolved at S25/P60; new status PASS_PENDING_FINAL_GATE | §3.5, §3.7 (S04), §3.9 (G7), owner amendment 2026-12-16 |

Operational cadences (source refresh cycles, recovery exercises, usage reviews) are service requirements, not project timelines, and are unchanged.

### Owner execution amendment — 2026-12-15 (controlling)

Owner decision 2026-12-15: remove all timelines from this programme and allow immediate implementation whenever capacity is available. Sessions S01–S25 may start in any order and run in parallel; the session numbers and "Required prior sessions" are technical integration dependencies, not a schedule. A dependent change that consumes an unfinished prerequisite's output stays staged until that output passes its gates; everything else integrates on its own passing gates. The 2026-12-14 amendment's consolidation of independent human reviewer nomination, review and sign-off at S25/P60 stands, but its sequencing language ("after S01–S24", "S19–S24 may proceed on a technically passing S18 candidate") no longer restricts when work starts. Maintainer-approved hotfixes and other changes that need no outstanding independent human approval deploy publicly when merged; non-public staging applies only to models or data that still require that approval. All acceptance criteria, evidence standards, statistical gates and the final P60 certification threshold are unchanged. S26–S31 remain deferred pending separate approval.

### Owner decision — 2026-12-16: staged public artifact browser certification

Full browser compatibility testing against the staged public artifact is consolidated at S25/P60 final certification. It is not an S01–S24 integration blocker. Retain scoped browser regressions, existing mandatory CI and Lighthouse checks, allowlist exclusion and staging tests, exact-SHA validation, and all applicable non-review approvals. At S25 run the complete applicable cross-browser and Lighthouse certification against the exact staged release candidate before authorized publication. Required independent human reviewer configuration is also deferred to S25. No production deployment is authorized by this amendment.

### Owner execution amendment — 2026-12-16: autonomous execution to a single final human gate (controlling)

Owner decision 2026-12-16: remove all human interventions until the very end. This amendment controls where it conflicts with any earlier section, including §3.5, §3.7, §3.9 (G7) and the 2026-12-15 amendment. No evidence standard is weakened, and nothing that needs a person is invented: every such item is deferred, not skipped.

**1. No interim human step.** Sessions S01–S24 never wait for a person. The implementation agent implements, tests, opens PRs and integrates them once G1–G6 and G8 (where applicable) pass and an independent-context QA agent (§3.9) has reviewed the diff. Maintainer approval of individual merges, hotfix deploys and Pages reviewer configuration is replaced by these automated gates. G7 passes on documented QA-agent review; the human part of G7 moves to S25.

**2. Final Human Gate register.** Every decision §3.9 assigns to the accountable maintainer or independent reviewer is recorded, when it arises, in `data/final-human-gate.json` (and summarised in `docs/production/FINAL-HUMAN-GATE.md`) with: id, session and ticket, the decision needed, the conservative default applied meanwhile, the evidence, and what changes if the human decides otherwise. S25/P60 resolves the whole register at once. No interim public claim of human review, user validation or independent certification is made.

**3. Conservative defaults while a decision is pending.**

| Decision needing a person | Default applied until S25 |
|---|---|
| Demand interviews and scope ratification (P43-10, P43-07) | Proceed on the approved Tier 0–2 scope in this specification; Tier 3 (S26–S31) stays deferred; interview slots stay pending, never invented |
| Source rights or licence uncertainty | Publish only official public or openly licensed sources; anything uncertain is withheld from public outputs and listed |
| Disputed statistical or methodological choice | Take the more conservative option (withhold, broaden bands, show uncertainty); record the alternative |
| Model, composite or estimate promotion (P49, P54, P47) | Build, test and stage only; no new public promotion beyond what is already published |
| Privacy approval (P58-08) | No telemetry |
| Named owner for a maintained surface (e.g. P56-06 Opportunity Finder) | Surface stays default-off with explanation |
| Exceptions to an acceptance gate | Not granted; the item stays FAIL or BLOCKED and is listed |
| Release tagging, certification and independent sign-off (P60) | Not claimed; S25 performs them |

**4. Session status.** A session whose automated acceptance criteria and gates all pass, and whose only open items are Final Human Gate entries, is recorded as `PASS_PENDING_FINAL_GATE` and does not block dependent sessions. It becomes `PASS` only when S25 resolves its entries. A session with any failing automated criterion stays `IN_PROGRESS`, `FAIL` or `BLOCKED`.

**5. Final gate (S25/P60).** S25 adds one step before certification: the accountable maintainer and independent reviewer work through the Final Human Gate register. Each entry is accepted, reversed (with the change implemented and re-gated) or escalated; demand interviews are conducted or explicitly waived by the owner; certification follows only when the register is empty.

**6. Publication reconciliation.** The staged public artifact browser-certification decision remains in force: retain allowlist exclusion and staging tests, exact-SHA validation, mandatory CI and scoped regressions; complete full staged-artifact certification and configure required reviewers at S25. This amendment does not itself activate or authorize a change to the Pages deployment configuration or certify a production release. Routine hotfixes already permitted under R-39 may integrate on passing gates; review-dependent model or data promotions remain withheld until the final gate.
