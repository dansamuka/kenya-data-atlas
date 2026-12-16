# KDA release threat model

Baseline ba1a8bca · 16 December 2026 · P58-01 · Pre-release review

The release must preserve source integrity, prevent disclosure of restricted material and let readers distinguish missing observations from measured values. Keep new data promotions and optional services off until their checks pass.

| Boundary | Failure and consequence | Control and evidence needed |
|---|---|---|
| External source to staging | Corrupt, oversized or substituted files alter figures or exhaust build storage | Record origin, retrieval time, digest, media type and licence. Bound downloads and archive expansion. Reject mismatched schemas and quarantine unexpected changes before ingestion. |
| Staging to registry | Duplicate keys, changed units or suppressed cells produce plausible false totals | Reconcile geography, period, denominator and units. Test missing versus zero and reject duplicate keys. Retain the prior release on mismatch. |
| Registry to HTML | Untrusted labels, URLs and diagnostic text reach readers | Use text nodes and validated link schemes. Review HTML insertion points in CountyIQ and generated pages. Test inert rendering and invalid links across browsers. |
| Registry to downloads | CSV formulas or restricted respondent and cluster fields reach users | Apply field-level release schemas, rights review and disclosure checks before packaging. Test formula-like text separately from numeric negatives. Withhold unresolved products. |
| Dependencies and CI | A changed build tool or excessive token privileges alter the release | Review lockfile changes, inventory dependencies and action revisions, scan secrets and dependencies, isolate write jobs from untrusted code. Record unresolved findings before promotion. |
| Artifact to Pages | Unreviewed repository files bypass staging | scripts/p17/build-public-artifact.mjs checks tracked paths and regular files. Verify actual Pages source, deployed inventory and commit fingerprint independently. A successful legacy Pages build alone cannot establish these controls. |
| Cache and optional services | Mixed releases, stale claims or unsolicited telemetry | Test offline JSON and release transitions. Keep Opportunity Finder paused and telemetry off pending ownership and privacy decisions. |
| Scheduled refresh to alert | Missing refresh appears current | Retain last verified snapshot and visible age. Confirm recovery through a successful scheduled run and alert review. Track World Bank issue #307. |

## Permissions observed

World Bank integration declares contents read. KDA status declares contents, actions and pull requests read plus issues write. The dedicated Pages workflow declares contents and actions read plus Pages and identity-token write. Scope write permissions to the publishing jobs during hardening. Repository settings, other workflows, action pins and effective environment restrictions remain unverified.

## Evidence for closure

Capture PUBLIC_ARTIFACT_FOOTPRINT from a clean release build. Compare total staged bytes to the hosting limit and estimate transfer using measured page and download sizes with documented traffic assumptions. Staged bytes alone do not measure traffic. Attach scan results, fixture outcomes, rights inventory, restore evidence and live artifact comparison. Revisit this model at S25 after any public surface changes.
