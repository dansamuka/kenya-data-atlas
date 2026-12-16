# Final Human Gate register

Every decision that needs a person is deferred here and resolved once, at S25/P60 (owner amendment 2026-12-16). Until then the default shown applies. Source of truth: `data/final-human-gate.json`.

| ID | Session | Decision needed | Default meanwhile | If reversed |
|---|---|---|---|---|
| FHG-001 | S04 (P43-10) | Conduct and record at least five named user interviews (journalist, county official, researcher, investor, civil society), or explicitly waive them. | Proceed on the approved Tier 0-2 scope; Tier 3 stays deferred; interview slots remain pending in docs/production/S04-DEMAND-REPORT.md. | Interview findings may reorder Tier 2 work and Tier 3; affected sessions are re-gated. |
| FHG-002 | S04 (P43-07) | Ratify core vs extension scope against the demand evidence. | Specification scope stands; unresolved scope stays open and nothing is added. | Scope changes are implemented and re-gated before certification. |
| FHG-003 | S03 (P54-03, R-09, R-22) | Independent statistical review of the snapshot index: confirm the owner's 2026-12-16 choice to rename it ('Budget execution & living-conditions snapshot') with inputs and weights shown, rather than withhold it. | Published under the new name with inputs, equal-domain weights, direction and an all-inputs minimum-coverage rule; scores and ranks unchanged. | Withhold the snapshot from Rankings and CountyIQ until a construct-validity gate passes. |
| FHG-004 | S04 (P56-06, P56-01) | Name a refresh owner and cycle for the Opportunity Finder and reverify its nine programmes, or retire it. | Finder paused with explanation and archive download; programmes removed from search. | Set offering.offered=true with owner and cycle after reverification; validator enforces current records. |
| FHG-005 | S03 (P45-02, P45-07, P45-11…) | Independent human review of the S03 hotfixes deployed on automated gates (R-39). | Deployed with per-fix regression tests, CI and live smoke; no certification claimed. | Any rejected fix is reworked and re-gated. |
| FHG-006 | S04 (P59-08) | Confirm that schedule alerts (issue label ops-alert, assigned to the repository owner) actually reach the accountable owner. | Alert issue opened and assigned automatically; receipt not yet confirmed by a person. | Route alerts to another channel or owner. |
| FHG-007 | S25 (P60-06) | Nominate the independent reviewer and configure the GitHub Pages environment reviewer (see PR #290). | No reviewer gate on deploys; no independent certification claimed. | n/a — required for certification. |

## How S25 resolves it

For each entry the maintainer or independent reviewer records `accepted`, `reversed` (the change is implemented and re-gated) or `escalated`, with date and name. Certification proceeds only when no entry is `pending` or `escalated`.
