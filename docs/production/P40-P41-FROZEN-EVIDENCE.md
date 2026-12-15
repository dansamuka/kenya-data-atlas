# P40/P41 historical evidence boundary

P40 and P41 were evaluated on 22 September 2026 with 6,007 numeric cells and 87 addressable reason groups. P42 subsequently promoted governed population and SAE estimates. The historical portfolio and zero-yield P41 result are not current coverage reports. Rebuilding them against today's ledger would overwrite the original decision and misattribute later promotions.

The two frozen inputs are byte-for-byte copies obtained from GitHub commit c1994b049ebdf21444cba942e6f7c633a8cffe1d:

- data/p40/frozen-local-54-summary.json ← data/completeness/local-54-summary.json (Git blob 463806ff7adfc5078735c8448a58e2199fb58fbf)
- data/p40/frozen-local-54-reaudit-queue.json ← data/audit/local-54-reaudit-queue.json (Git blob f949fad50d54157b600c316f0811a32b9915abda)

The P41 report commit 6113760142b8e8c69a36551df6ad84a57d8d4e7c carries the same summary blob. P40/P41 validators reconcile the original decisions against these source snapshots. P29/P35 remain live ledger gates, and P42 remains a current matrix gate. No historical yield, classification or canonical data is rewritten. The historic builders must not be run to replace the original tranche; future portfolios belong to the successor implementation.
