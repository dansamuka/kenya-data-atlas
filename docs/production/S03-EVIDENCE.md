# S03 evidence — hotfix suite (2026-12-16)

S03 stays IN_PROGRESS. Each hotfix is its own PR with a regression test that fails before the fix and
passes after. Merging deploys to the public site, so every PR below waits for maintainer approval.

| Item | PR | Status |
|---|---|---|
| P45-07 malformed URL recovers | #286 | Open, CI green |
| P45-11 Explore deep links survive reload | #285 | Open, CI green |
| P45-12 withheld score is null, not 0 | #288 | Merged (`a0a844d4`) |
| P45-13 Nairobi/Mombasa petrol on the shared EPRA cycle; proxies never ranked | #294 | Open |
| P45-14 percentage, pp and KES formatting | #293 | Open |
| P45-15 tooltip hides on route change; one contrast toggle | #292 | Open |
| P45-16 benchmark label instead of raw source key | #291 | Open |
| P45-17 synthetic CountyIQ fallback | — | Not live; see below |
| P45-02 service-worker scope | #287 | Open, CI green |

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
