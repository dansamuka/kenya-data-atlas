# KDA production testing policy — P43–P60

Status: implementation candidate, pending CI and review. This supplements the production specification; it does not waive its acceptance criteria or P60 certification. Existing phase-specific statistical thresholds and historical evidence remain authoritative.

## Levels

| Level | Trigger | Required evidence |
|---|---|---|
| L1 Session | Each implementation package | Focused positive, negative and regression tests; real commands and exit codes |
| L2 Integration | Substantive PR | Canonical rebuild, zero drift, all existing deterministic validators, affected security/API/model tests, geometry audit; affected browser/runtime checks |
| L3 Milestone | S04, S07, S14, S16, S24 | Full applicable integration suite, independent parity and risk-specific tests |
| L4 Release | S18, S25, S31 if approved | Full P60 gates on exact candidate, all browser/accessibility/performance/security checks, independent review, deployment and rollback evidence |

Milestone choices follow the existing 31-session execution register. A milestone does not authorize a release. S01 remains evidence capture; S02 must restore deterministic gates.

## Scheduling rules

- Full deterministic validation stays on main and PRs, including all P38/P39 checks; the new diagnostic runner executes all top-level test scripts instead of stopping at the first red script. No original npm test constituent is removed. Nested scripts still retain their own existing fail-fast semantics.
- Browser/Lighthouse audit: pull requests run Chromium only; main and manual release candidates run Chromium, Firefox and WebKit (`KDA_BROWSERS`, set by `release-audit.yml`). Documentation-only PRs run static checks.
- Checkouts are shallow; workflows that need history fetch only the commits they read.
- Jobs that depend on external sites (IEBC Form 34B downloads) run only when their own scripts or contracts change, on push or by hand, never on every data PR.
- Historical v1.0 terminal rehearsal runs for release orchestration/metadata changes and manual release candidates. It must run before certification.
- Historical P23 Cycle 2 audits run for affected evidence, scripts, geography, registries, completeness or package changes and manual dispatch; unrelated PRs record explicit deferral. The 109-packet and 55+54 cohort workflows retain every original assertion, but run deterministic packet checks in bounded jobs, not one VM per packet. These checks are not independent human source review.
- P22 source/eligibility, Pulse history, completion governance and scheduled monitoring remain intact.
- Historical branch inventory refresh is manual before repository cleanup. Keep frozen archival evidence and never execute cleanup as an ordinary CI test.
- World Bank refresh is a reviewed data candidate, not a direct production write.
- External link availability is advisory, not proof of source correctness. Source rights, dates and hashes still gate publication.
- Any deferred check is NOT_RUN or NOT_APPLICABLE with a reason; it never implies PASS for that check.
- Keep current workflow/job identities wherever possible. Required-check settings could not be inspected; merge once applicable required checks and independent-context QA pass (spec 1.6: no interim human approval; human decisions go to the Final Human Gate register, `docs/production/FINAL-HUMAN-GATE.md`, resolved at S25/P60). Under the owner governance amendment of 2026-12-13, independent human reviewer nomination and review are not S01 or intermediate session completion gates; independent human certification remains mandatory at P60 (including applicable L4 certification milestones). Model-specific publication approvals and all other release gates remain unchanged.

## Consolidation roadmap

Functional groups: (1) deterministic build/data contract, (2) source ingestion, (3) provenance/freshness, (4) geography/model assurance, (5) API/distribution, (6) runtime/browser accessibility, (7) performance, (8) security, (9) monitoring, (10) release/recovery. Keep specialised workflows where necessary. Do not delete 49 historical workflow files, change their recorded P39 archival status, or remove required checks without a reviewed migration. Consolidate remaining overlapping workflows after baseline evidence and required-check inventory are verified.

## Evidence and rollback

Record exact SHA, scope, commands, outputs, exit codes, artifacts and explicit deferred gates. Full suite failure blocks integration/release. Restore prior workflow files via reviewed revert if orchestration fails; no data migration or production deploy is part of this change.

## Owner scheduling amendment — 2026-12-14
S18 retains full applicable technical Tier 1 readiness tests but is not a certified release. Consolidate all independent human reviewer appointment, review and sign-off at S25/P60. Preserve session-level independent reference tests, automated QA, required PR protections and non-review approvals. No publication requiring deferred approval; staged evidence only. S25 re-runs complete applicable P60 certification before authorized release. S31 remains conditional.

## Owner execution amendment — 2026-12-15
No timelines apply. Any level of testing may run whenever capacity is available; milestone levels describe evidence scope, not dates. The validation drift check covers all of `data/`, and `npm run build:data` must be byte-stable. Hotfixes that pass L2 deploy publicly on maintainer approval.

## Test retention rule (2026-12-16)

Keep a test only if it guards a behaviour no other test or validator already covers. Each hotfix keeps one regression test that fails before the fix and passes after; when a case is fully covered elsewhere, drop the duplicate (e.g. the browser copy of the P45-02 cache test). Prefer a fast Node or validator check over a browser test when the behaviour is not visual.

