# S03 evidence — hotfix suite (2026-12-16)

S03 is PASS_PENDING_FINAL_GATE once #298, #299 and #300 are merged (this closure PR merges last); its human review items are FHG-003 and FHG-005 in the Final Human Gate register (spec v1.6). Each hotfix is its own PR with a regression test that fails before the fix and
passes after. Merging deploys to the public site, so every PR below waits for maintainer approval.

| Item | PR | Status |
|---|---|---|
| P45-07 malformed URL recovers | #286 | Merged, verified live |
| P45-11 Explore deep links survive reload | #285 | Merged, verified live |
| P45-12 withheld score is null, not 0 | #288 | Merged (`a0a844d4`) |
| P45-13 Nairobi/Mombasa petrol on the shared EPRA cycle; proxies never ranked | #294 | Merged |
| P45-14 percentage, pp and KES formatting | #293 | Merged, served live |
| P45-15 tooltip hides on route change; one contrast toggle | #292 | Merged, served live |
| P45-16 benchmark label instead of raw source key | #291 | Merged |
| P45-17 + P45-05 slice: typed CountyIQ error, synthetic files retired | #298 | Ready to merge |
| P45-02 service-worker scope | #287 | Merged, verified live |
| P54-03 snapshot named for what it measures, inputs and weights shown | #299 | Ready to merge |
| P49-07 withheld values never plotted as zero | #300 | Ready to merge |

## P45-17 is not reachable on the live site

The spec's finding cites `assets/countyiq.js` lines 62–74 falling back to `assets/countyiq-sample.js`.
No HTML page or script loads either file; the live CountyIQ view is `assets/countyiq-view.js`, loaded by
`assets/lazy-integrations.js`. Its fallback (`FALLBACK`, line 15) is six hardcoded counties with source
references, not synthetic preview fields. The two dead files are still served as static assets and are
exercised by `scripts/countyiq/validate-runtime.mjs` (lines 24, 47, 67), so removing them means
rewriting that validator. Remaining work moves to P45-05: replace the six-county fallback with a typed
error, then retire the dead files and their validator in the same change.

## P17 publisher failure — root cause found

`p17-publish.yml` has failed on every run since 2026-09-09 with curl exit 22. The live smoke fetched
`county-dashboard.html`, which was deleted on 2026-08-30 (`5f54867a`), so it returns 404 even after all
release gates pass (confirmed on the run for `c98cd735`). Fixed in #295 by checking the published
CountyIQ mart (47 counties) instead. No conflict with #290.

## Firefox rankings flake — not yet resolved

`tests/p16/rankings-legibility.spec.mjs` line 56 intermittently fails in Firefox only: after pinning a
county and clicking the Indicator tab, `#v2-indicator-distribution` exists but stays hidden for 10 s,
which means the indicator panel was not shown. It passed 16 of 16 repeats in Chrome locally. Firefox is
not available in the working environment and the CI trace artifact could not be downloaded there, so
the next step is to open the trace from the failing P16 run (artifact `p16-release-audit`) and check
whether the tab click was swallowed by the hover card or the panel was hidden again after the click.
Until then, a Firefox failure on this one test alone is treated as known flake and rerun once.

## Closure — 2026-12-16

Live smoke on https://dansamuka.github.io/kenya-data-atlas/ at `256df871`:
- `#/data/%E0%A4%A` recovers to the Data view (P45-07).
- `#/explore/KEN-C001-CON001?indicator=IND-POPULATION` shows Changamwe Constituency before and after
  reload (P45-11).
- Narok's fiscal score and rank are both null in `data/results/county-results.json` (P45-12).
- `sw.js` uses `CACHE_PREFIX='kenya-data-atlas-'` and `v3-20261215-scoped` (P45-02).
- `formatDelta` and the `.kda-v2-tooltip[hidden]` rule are served (P45-14, P45-15).

Remaining S03 items, each with a regression test that fails on main and passes on its branch:
- **P45-17 / P45-05 (#298):** a mart failure shows a typed error (offline, http, invalid, incomplete,
  unavailable) with a retry, and no bundled counties are ranked; `assets/countyiq.js`,
  `assets/countyiq-sample.js` and `assets/countyiq.css` are deleted.
- **P54-03 (#299):** owner decision on 2026-12-16 to rename rather than withhold. The snapshot is published as the
  "Budget execution & living-conditions snapshot", with its five inputs, equal-domain weights (12.5% per
  absorption measure, 25% for each of the other three), direction and a minimum-coverage rule that
  requires every input. Scores, bands and ranks are unchanged.
- **P49-07 (#300):** the chart scripts no longer treat null as 0, so a withheld county is never drawn at
  score, rank or percentile 0. Published data has no ranked row without a value (checked across fiscal,
  indicator, snapshot and recognition tables).

Carried forward: the Firefox-only rankings tab issue (see above) goes to S06 with the rest of the
error-state and navigation work. The P17 publisher fix (#295) is confirmed on its next run.
