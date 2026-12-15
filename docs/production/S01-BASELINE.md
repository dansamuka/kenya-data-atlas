# S01 / P43 baseline evidence and handover — 2026-12-12

**Status: BLOCKED (partial evidence capture; not release certification).** No application/data changes, deployment, phase closure, or independent approval claimed.

## Pinned evidence
- KDA main: [61b9877b4d7f6d06ac35891c50f4c680fe985c2d](https://github.com/dansamuka/kenya-data-atlas/commit/61b9877b4d7f6d06ac35891c50f4c680fe985c2d), committed 2026-09-27 13:17 UTC; tree 005271ac8e1e9c8209a2d389455e0532165cbb24.
- Devrules v1.1.0 at e6250e6b7b60f198fadf6295b13d083a6dfa613d: policy, AGENTS, orchestration, audit, runtime QA, release delivery and project knowledge skills inspected. No root KDA AGENTS.md at pinned SHA (404); root inventory also shows none. Further local policy and dependency risk review pending.
- GitHub metadata: public, main default; 98 workflow files; package and lockfile blobs 65a1ce3d06a6794a54d91022fe9bfeb542494a69 and a8a88262666218faebaecb43da1de3d58aa07a88. Two branch pages captured (200 names; pagination not exhausted). Release listing shows v1.0.0; tag endpoint denied. Existing open [PR 283](https://github.com/dansamuka/kenya-data-atlas/pull/283) and [status issue 245](https://github.com/dansamuka/kenya-data-atlas/issues/245) remain untouched.
- Most recent returned Actions run: [46010863659](https://github.com/dansamuka/kenya-data-atlas/actions/runs/46010863659), status workflow succeeded 2026-11-27 13:52 UTC on pinned SHA. This is not a release test; scheduled workflow inactivity is a hypothesis, P59-08.
- [Manifest](https://github.com/dansamuka/kenya-data-atlas/blob/61b9877b4d7f6d06ac35891c50f4c680fe985c2d/data/distribution/manifest.json) generated 2026-09-23: 103 indicators, 9,994 series, 13,778 observations, 72 datasets, 1,788 geographies, 247 evidence records. README claims 98 indicators, 3,370 series, 6,864 observations and 50 datasets; confirmed documentation drift, not a new registry recomputation.
- [Local-54 summary](https://github.com/dansamuka/kenya-data-atlas/blob/61b9877b4d7f6d06ac35891c50f4c680fe985c2d/data/completeness/local-54-summary.json): 96,498 total, 93,960 children, 7,762 numeric, 88,736 closures, 0 unclassified, 12,180 N/A, 10 boundary holds. Independent arithmetic on summary: 54*(47+290+1450)=96,498; 54*(290+1450)=93,960; 3,643+2,364+1,755=7,762; 7,762/(96,498-12,180)=9.2056%. Full slot-ledger recomputation NOT_RUN. Legacy summary 20,115 resolved is separate.
- Existing CI [validate.yml](https://github.com/dansamuka/kenya-data-atlas/blob/61b9877b4d7f6d06ac35891c50f4c680fe985c2d/.github/workflows/validate.yml) and [release-audit.yml](https://github.com/dansamuka/kenya-data-atlas/blob/61b9877b4d7f6d06ac35891c50f4c680fe985c2d/.github/workflows/release-audit.yml) trigger on PR to main, but fail fast; validation rebuilds before npm test, so PR CI alone is not raw baseline test evidence.

## Prioritized findings / issue register (initial triage)
| Ticket | Classification | Finding / next verification |
|---|---|---|
| P45-18 | DOCUMENTED | Prior v1.2 audit reported checksum drift and six validators failing; not independently rerun here. S02 must restore all gates. |
| P45-01/02/03 | VERIFIED_CODE | sw.js lines 2,8,15–17: static cache, deletes every other origin cache; HTML fallback for arbitrary failed requests. Runtime offline/sibling-cache tests pending. |
| P45-07 | VERIFIED_CODE | assets/router.js lines 30–43: unguarded decodeURIComponent and rendering flag set before parse; malformed URL risk. Runtime reproduction pending. |
| P45-11–17 | DOCUMENTED | Prior audit defects retained; reproduce before fix, preserve individual PR and regression gates. |
| P46-05 | VERIFIED_ARTIFACT | README versus distribution manifest counts differ; regenerate from canonical products, preserve historical claims. |
| P44-11/13/14 | DOCUMENTED | Prior freshness findings; verify actual source releases and schedules, no speculative values. |
| P59-08 | RISK/HYPOTHESIS | Last status run 27 Nov; confirm schedule enabled and actual delivery. |
| P47/P49 | DOCUMENTED | Existing model and ranking assurance mandatory; retain unresolved spatial/fiscal gaps. |
All remaining v1.3 tickets are in the execution plan; classifications in the source spec remain evidence-qualified. No historical ledgers edited. Source inventory initial families: KNBS, CBK, Treasury, CoB, Auditor-General, CRA, IEBC, CA, EPRA, NDMA, health, education, roads and counties. Exact rights, owners, cadence and current checks pending P44/P43-07. No interview or reviewer identity invented.

## Actual check receipt
| Command/check | Result | Evidence |
|---|---|---|
| git ls-remote https://github.com/dansamuka/kenya-data-atlas.git HEAD | FAIL (environment) | fatal: unable to access; Could not resolve host: github.com |
| GitHub API main and tree | PASS | pinned above |
| git hash-object uploaded spec and original execution plan | PASS | spec 7e51f44f8dbe7f2b2ba8a9d350f0b75fb032b0fc; original plan 1a313690ba7cdb6df53a2b045b0d94200e5813c7; GitHub blob creation matches both |
| SHA-256 cross-reference | FAIL then corrected | uploaded plan contained stale a512568b...; actual spec SHA-256 34ea03af81705bde61687bc2cce7775dcbdd2eafeaa17870e6f2ab1a33a528dd; corrected plan blob 6f64180064119513cb329672226f9c9e044ba6ba. No scope/ticket edits. |
| npm ci; npm test; npm run build:data; npm run geography:audit; npm run p16:static; npm run p16:browser; npm run p16:lighthouse | NOT_RUN | no local checkout due DNS failure; existing PR workflows may execute but results must be retrieved, not assumed |
| Live fingerprint and browser walkthrough | NOT_RUN | exact deployed SHA, hashes, screenshots and network errors remain unverified |
| Independent reviewer / named interviews | BLOCKED | human decision; no independent sign-off |

## Gate and ticket status
G1 BLOCKED (pinned revision captured; clean checkout/full inventory pending); G2 NOT_RUN; G3 BLOCKED (summary arithmetic only); G4 BLOCKED (full independent source/ledger verification pending); G5 NOT_RUN; G6 NOT_RUN; G7 BLOCKED (review pending); G8 NOT_APPLICABLE (docs-only candidate; no deployment authorized).
P43-01 partial; P43-02 blocked; P43-03 not run; P43-04 not run; P43-05 partial; P43-06 partial; P43-07 partial; P43-08 candidate; P43-09 blocked. P43-10 assigned S04. No PASS assigned to any complete ticket.
The new execution plan is the proposed sole successor scheduling authority for P43–P60; P00–P42 ledgers and existing status issue remain unchanged. Maintain session status only in this plan's successor status mechanism after review, with immutable evidence links. S01 status remains blocked until raw baseline checks attempted and actual exit codes captured; S02 preparations only, no dependent merge/certification.

## Next bounded action
From a networked runner, clone the pinned commit, verify clean status, run the baseline commands below independently (raw npm test before build; also execute each npm test constituent separately without short-circuiting), capture exit codes and artifacts, then rebuild and compare diffs in a disposable checkout. Inspect every route on desktop/mobile, compare deployed hashes against GitHub Pages deployment metadata, recompute full registries and Local-54, inventory source rights and obtain reviewer decision. Do not regenerate or publish data as part of S01. Record actual findings and independent review before updating S01.

```bash
git clone https://github.com/dansamuka/kenya-data-atlas.git
cd kenya-data-atlas
git checkout --detach 61b9877b4d7f6d06ac35891c50f4c680fe985c2d
git status --porcelain
npm ci
npm test
npm run geography:audit
npm run p16:static
npm run p16:browser
npm run p16:lighthouse
npm run build:data
git diff --stat
git diff --exit-code
```
Use existing workflow Node 22, Python 3.12, Shapely, pinned P16 browser tool versions and browser installation instructions. Record exact environment and all failures. Do not suppress failures.

Rollback: close unmerged documentation PR; if later merged, revert its commit(s) via reviewed PR. No production data or source changes.

## CI remediation candidate — 2026-12-12
PR 284 CI on head 37ff493a: npm ci and canonical rebuild/zero drift passed; validation and terminal rehearsal stopped at P38 because three P42 workflow files were absent from the 95-entry inventory (98 live files). P16 stopped before browser tests because ubuntu-latest resolved to Ubuntu 26.04, unsupported by pinned Playwright 1.55.0. The October World Bank refresh failed on the obsolete eager CSS insertion marker; the route-aware loader already owns these assets. Evidence: runs 49014236066, 49014236055, 49014236089, 36868289968. No product correctness verdict is inferred from skipped checks.

Candidate changes: retain all npm test and geometry gates; repair the P38 inventory without changing historical branch or archive evidence; pin browser runner/cache to Ubuntu 24.04; defer browser/Lighthouse only for documentation-only PRs (static audit remains), and terminal rehearsal for unrelated PRs (orchestration contract remains). Full browser checks still run on main and manual dispatch; terminal rehearsal remains required before final release. World Bank refresh now uses canonical rebuild and full validation and uploads a reviewable patch, rather than directly pushing generated data to a branch. This changes the refresh publication handoff intentionally: review a PR against the recorded base SHA before publishing; no production mutation authorized by this remediation.

Branch protection could not be read (403); workflow/job names and unconditional PR triggers retained. The candidate must pass CI on its actual revision; skipped expensive checks are explicitly reported as deferred, not certified. P38/P39 historical records remain intact. Audit dependency installation reported two high-severity vulnerabilities; investigate exact packages before release (not remediated here). S01 baseline certification remains open.

## Proportionate CI follow-up
See [CI testing policy](CI-TESTING-POLICY.md). Two historical P23 workflows previously provisioned 218 packet-worker VMs per applicable pair of runs; deterministic per-packet assertions are retained in bounded jobs and unrelated PRs explicitly defer them. Existing full deterministic validators remain mandatory; the new all-constituent diagnostic runner records all top-level failures. No independent sign-off or phase closure claimed. Review the exact candidate CI and branch protection before merge.

## Historical validator drift follow-up
Run 49015412334 confirmed the P38 fix advanced CI to P40, which failed because the September portfolio is compared with the later P42 queue. P40/P41 historical checks now use pinned original source snapshots, with Git object verification in CI; current P29/P35 checks are unchanged. See [evidence boundary](P40-P41-FROZEN-EVIDENCE.md). P42 current matrix and any remaining errors require further diagnostic results. Browser installation and static audit passed on run 49015412198; browser test conclusion not yet verified.

## Candidate verification checkpoint — 2026-12-13
Candidate dff5fa06faf2658ec3f6084cf6423ed5f4c80f32: [validation](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49018082875) PASS; [release rehearsal](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49018082776) PASS; 9/10 workflows PASS. [P16 audit](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49018082705) FAIL: Firefox rankings indicator pin URL remained #/rankings?tab=indicator on first attempt and retry; Lighthouse and external links NOT_RUN. Core npm install reported zero vulnerabilities; temporary audit tools reported two high severity (exact advisories not established). Original main baseline raw checks and independent reviewer remain outstanding. S01 and S02 not certified.
This follow-up adds regression tests for renumbered/ambiguous/unreviewed reason identity, model classification and a real distribution-validator checksum mutation test with exact-byte restoration and a positive/negative/restored exit-code artifact. All new tests are NOT_RUN until CI reports on the new candidate. No data or browser behavior modified. Conditional sessions S26–S31 remain deferred pending approval.

## Consolidated acceptance receipt — 2026-12-13
Exact candidate 50a2fae826386bf79abd7a97de4b9fe59d9d3bcf, PR 284 open, main 61b9877b4d7f6d06ac35891c50f4c680fe985c2d unchanged. Eleven PR workflows successful. [Validation](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49060104873), job 150909424587: rebuild PASS, zero drift PASS, historical hashes PASS, 49/49 top-level validators exit 0, geometry PASS. Real checksum mutation receipt: original exit 0, mutated exit 1 with expected manifest checksum drift for units.json, restored exit 0. [Browser](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49060104802), job 150909424471: 97 passed; Lighthouse home/compare/countyiq all PASS; external links step successful (advisory); previous Firefox failure did not recur, root cause unresolved. Core install zero reported vulnerabilities; audit tools two high severity, unresolved. [Rehearsal](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49060104765), job 150909424820: full local simulation PASS. S02 technical acceptance PASS on this candidate, formal session closure pending S01 and review/merge. No repeat of unchanged candidate CI needed solely for status.

S01 is evidence capture, not release certification. Original main clean raw-test receipts remain incomplete; deployment relationship BLOCKED (no exact live fingerprint established); reviewer identity/accepted limitation BLOCKED pending accountable human decision. Do not represent candidate tests as original baseline tests. Prior route audit described in spec R-02 remains evidence-qualified. S01 IN_PROGRESS, not READY_FOR_NEXT because immediate capture and review criteria remain incomplete. Safe isolated S03 preparation may proceed under spec; no dependent integration or deployment. Conditional S26–S31 explicitly deferred. The candidate register now records actual evidence instead of planned placeholders. Next: baseline original-SHA receipts and independent reviewer decision; prepare malformed-route fix separately.

## 2026-12-13 audit dependency diagnostic
Exact candidate 4fe4f931a100f4958951386811a848a5271f51f3: validation run 49065769314 job 150927602015 PASS including mutation exits 0/1/0; browser run 49065769251 job 150927602068 PASS, 97 browser tests and all three Lighthouse budgets. Core install zero vulnerabilities; temporary audit install two high severity. Added explicit npm audit JSON and exit-code capture to existing browser workflow, with registry/report failure surfaced; findings remain unresolved and block security acceptance. New diagnostic NOT_RUN until candidate CI. No dependency upgrade, data change or release approval. Original main baseline and reviewer decision remain BLOCKED.


## Owner decision — 2026-12-13

Owner approved v1.3 and S01–S25; S26–S31 deferred. Isolated original baseline testing authorized. Documented baseline limitations accepted where permitted, including unresolved deployment fingerprint. Independent human reviewer nomination deferred to P60; supersedes earlier reviewer-related S01 blockers above. No independent certification claimed. Original clean baseline test receipts and independent ledger reconciliation remain NOT_RUN in this iteration; S01 remains IN_PROGRESS. Governance amendment: 3307af2292516fdd7cc17f08670738a1ccf6b8de.


### Original diagnostic receipts — 2026-12-13

Pinned original main: `61b9877b4d7f6d06ac35891c50f4c680fe985c2d`. Diagnostic workflow commit `5bb797b74c638112350a375ec5fdb5a179019546`, [run 49090576273](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49090576273), job 151005910616: checkout, setup, capture and artifact upload PASS. Artifact ZIP SHA256 32fd46f561359ef464e495d62142c53d111f120c09e21f0d581624a5e3864b1b. Diagnostic success means receipts captured, not green baseline.

Observed exits: npm ci 0; raw npm test 1; distribution, P28, P38, P40, P41, P42 validators 1 each; other 43 top-level validators 0; separate P29 ledger 0; P16 static 0; geography audit 1 (cause not established from console receipts); build:data 0. Original browser/Lighthouse NOT_RUN. Full artifact contents not independently retrieved. P29 validator recomputes canonical ledger and checks row uniqueness, statuses, provenance and deterministic parity; original P29 exit 0. Candidate job 151005910270 explicitly reports 96,498 total, 93,960 children, 7,762 numeric, 88,736 closures, zero unclassified. Separate independent implementation of ledger reconciliation remains NOT_RUN.

Candidate 5bb797b: validation run 49090576197 and rehearsal 49090576261 FAIL solely on P38 inventory 98 versus 99 workflow files; 48/49 validators pass. Frozen P40/P41 Git-object check, rebuild parity and Shapely audit PASS. Checksum mutation SKIPPED on this candidate. Browser run 49090576206 job 151005910456: 97 tests PASS, Lighthouse and external link inventory PASS. Temporary audit-tool installation reported two high vulnerabilities; subsequent npm audit exit 0, discrepancy unresolved. No security clearance inferred.

Inventory-only correction `1be3f2817cdfa3719c4b54a2cf433610a8ec116d`: P38 workflow 49098131233 PASS; [validation 49098131298](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49098131298), [rehearsal 49098131335](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49098131335), [browser 49098131265](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49098131265) in progress at inspection. S01/S02 closure not claimed; no merge or deployment. Next: inspect exact candidate receipts, original browser evidence, independent ledger check and audit discrepancy; update register only with verified statuses.

### Owner decision — 2026-12-14
Owner decision 2026-12-14: consolidate independent human reviewer nomination, independent human review of all accumulated core evidence and final sign-off at S25/P60, after S01–S24 technical implementation. S18 is a technical Tier 1 readiness checkpoint, not a certified or public release. S19–S24 may proceed on a technically passing S18 candidate without independent human sign-off. Preserve independent reference calculations, separate-context automated QA, negative tests, source verification, required PR protections and other accountable maintainer approvals at their existing gates. Do not promote or publish any model/data that requires an outstanding independent human approval; stage it or withhold it until the final review. Use non-public staging for early deployment smoke checks where public release would require deferred review; record public deployment NOT_RUN, not PASS. At S25 obtain reviewer nomination, review and sign-off over all accumulated evidence, repeat all applicable P60 gates on the exact final candidate, then authorized deployment and verification. S26–S31 remain deferred; if separately approved, their original approval and release gates remain applicable.
Reviewer absence no longer blocks S01 or intermediate technical sessions. All remaining non-review baseline receipts remain outstanding unless independently evidenced. No new CI or phase closure claimed by this amendment.


## S01 closure evidence — 2026-12-15

All checks below were run on 15 December 2026 (Africa/Nairobi) from a networked environment against pinned SHAs. No application or public data was changed to obtain them.

**Original-baseline reproduction (`61b9877b`).** Clean clone, `npm ci`, every `npm test` constituent run without short-circuiting: 43/49 PASS; FAIL `distribution:validate`, `p28:validate`, `p38:validate`, `p40:validate`, `p41:validate`, `p42:validate` — the same set as run 49090576273. Root causes (all stale derived artifacts after the late-September P42 promotions, none a data-value error):

| Validator | Cause |
|---|---|
| distribution | `data/results/county-results.json` committed with a different metric order and older `generated_at`; all 659 county×indicator metrics are value-identical to the rebuilt file |
| p28 | P28A legacy-source audit not regenerated: 3,781 closure cells recorded vs 2,041 live; the 1,740 difference equals the promoted WorldPop cells |
| p38 | three P42 workflow files missing from the inventory (95 vs 98) |
| p40 / p41 / p42 | historical portfolio/yield baselines compared with the post-P42 ledger (addressed by the frozen-evidence boundary) |

Also stale: `data/policy/indicator-policy.json` lacked 1,755 series (1,740 WorldPop + 15 SAE).

**Geometry audit (`geography:audit` exit 1 in run 49090576273).** Environment artefact: the diagnostic workflow did not install Shapely and `scripts/geography/audit-geometry.py` lines 29–34 exit 1 on `ImportError`. With Shapely 2.2.0 the original SHA reports `0 critical, 0 warnings`. The workflow now installs Shapely.

**Deployment relation (P43-02).** GitHub deployment 6692692710 (`github-pages`) records `61b9877b` deployed successfully at 2026-09-27 13:21 UTC, with no later deployment. Live check of https://dansamuka.github.io/kenya-data-atlas/: `index.html`, `sw.js`, `assets/router.js`, `assets/geo-explorer.js`, `assets/data-loader.js` byte-identical to `61b9877b` (SHA-256 prefixes c2f6da29c034b17e, 3aed8f42a98a3044, 979c012351f95532, 25ca7e3cd65a7020, bc3f3dd928a47ac9). Served JSON arrived whitespace-stripped, so byte hashes differ; canonical (sorted-key) content hashes of `local-54-summary.json`, `distribution/manifest.json`, `results/county-results.json` and `release/v1.0.0.json` match the commit exactly. Pages deploys every push to `main` (branch source), so merge currently equals public deployment. Status: VERIFIED_RUNTIME.

**Live runtime reproductions.** P45-11 VERIFIED_RUNTIME: `#/explore/KEN-C047?indicator=IND-POPULATION` loads Kenya and rewrites the URL to `#/explore/KEN?...`. P45-07 VERIFIED_RUNTIME: `#/explore/%E0%A4%A` throws `URIError: URI malformed`; a following navigation to `#/compare` leaves Rankings displayed until reload.

**Audit-tool advisory (resolves the "two high vs npm audit 0" discrepancy).** One advisory counted twice (`playwright` and its dependant `@playwright/test`): GHSA-7mvr-c777-76hp, Playwright < 1.55.1 downloads browsers without verifying TLS certificates. `npm audit` reads the root lockfile, which never contains the `--no-save --package-lock=false` tools, so it reported 0. Scope: CI runner supply chain only; not shipped to site visitors. Remediation in this PR: tools pinned in `tools/p16-audit/package.json` (Playwright 1.55.1, lockfile audits 0 vulnerabilities), installed from that file and audited with `npm audit --prefix tools/p16-audit`.

**Scheduled workflows (P59-08).** `kda-status.yml` state `disabled_inactivity` (GitHub 60-day rule; last run 2026-11-27). `worldbank-national-integration.yml` active but failed on every run since 2026-08-29; the fix in this PR must be on `main` before the 2027-01-01 quarterly run. Status: VERIFIED_RUNTIME.

**Original-SHA browser evidence.** The S01 diagnostic workflow now also runs `p16:static`, `p16:browser` and `p16:lighthouse` against `61b9877b` (Playwright 1.55.1). [Run 49489675746](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49489675746): install 0, raw `npm test` 1 (same six validators), geography audit 0, p16 static 0, browser install 0, p16 browser 0, Lighthouse 0, rebuild 0.

**S01 status: PASS (evidence capture).** Every P43 baseline item is captured with actual exit codes, the deployment relation is established, and the red original-baseline checks are recorded and remediated in S02. Independent reviewer nomination remains at S25/P60 by owner decision; full independent slot-ledger recomputation is carried by P47-01. This is not product certification.

**S02 status: PASS on candidate b8d013ed.** [Validation 49489675654](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49489675654): rebuild, full `data/` drift check, 49/49 validators, checksum mutation 0/1/0, geometry audit. [Browser 49489675706](https://github.com/dansamuka/kenya-data-atlas/actions/runs/49489675706): tool audit 0 vulnerabilities, 97 browser tests, Lighthouse budgets. All 14 PR workflows green.

## S02 completion — 2026-12-15

- Committed the rebuilt outputs (P28A audit, indicator policy, county results).
- Geography reports keep their `generated_at` when content is unchanged (`scripts/geography/stable-report.mjs`), so `npm run build:data` is byte-stable: a second rebuild produces zero diff.
- `npm run build:data` refreshes the P38 workflow inventory offline (`scripts/p38/refresh-workflow-inventory.mjs`); existing P38/P39 evidence entries are never rewritten, new one-off workflows are recorded as retained, not archived.
- CI drift check now covers every file under `data/`, including untracked files.
- Raw `npm test` constituents on the committed tree, no rebuild first: 49/49 PASS; checksum mutation 0/1/0; geometry audit 0 critical, 0 warnings.
