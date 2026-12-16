# Repository hygiene record — 2026-12-15

Prepared under spec v1.4 §1.2 [R-15] (reversible archival). Nothing here has been deleted yet: the session that prepared it could push branches but its proxy refused tag pushes and branch deletions, so the commands below are for the maintainer to run.

## 1. Park P42 work as S12/S13 evidence (tags)

PR #283 was closed with a note on 2026-12-15. Its branch and six P42 probe branches without PRs are kept; tag them so the heads survive any later cleanup:

```bash
git fetch origin
for b in p42-kphc-subcounty-crosswalk p42-economic-gridded-probe p42-health-grid-probe \
         p42-mapspam-maize-probe p42-kmhfr-source-probe p42-schools-source-probe p42-health-spatial-probe; do
  git tag -a "archive/$b" "origin/$b" -m "Parked 2026-12-15 as S12/S13 (P47) evidence input"
done
git push origin 'refs/tags/archive/*'
```

## 2. Delete branches already fully contained in `main`

Each branch below is an ancestor of `main` (`git merge-base --is-ancestor <branch> origin/main` was true on 2026-12-15), so every commit stays reachable from `main` and the recorded SHA can recreate the branch (`git push origin <sha>:refs/heads/<name>`).

| Branch | Head SHA |
|---|---|
| `docs/post-p35-closure-roadmap` | `f3793ae2a03f9db6a7f86fdfa26c2fed6ef718e9` |
| `p23-close-46-documented-conflicts` | `ccb5a9426889b6eb632c1789c5c855fdf5a18823` |
| `p23-cycle1-109-reconciliation` | `4ffdc8a595e6f8165ed5b5712444e6c0d5062699` |
| `p23-cycle1-shards0-1-terminal-review` | `a67e71e5a8e46fb3daac8392f7b11d7ba9f7e839` |
| `p23-cycle1-terminal-classification-batch1` | `a6e998804042b643318d689eb2ace8a01581e1f6` |
| `p23-cycle2-109way-promotion-review` | `a01ded158962bbd51ddcbbc94c3ab8daa1c85274` |
| `p23-cycle2-parallel-55-54` | `4d6e04508de4917f6943a21cad393ad7a302624c` |
| `p23-finalize-constituency-cascade` | `1a89bb76d58fe065b1d7ea6f65322e2b4a3806af` |
| `p23-form34b-multipage-layout-20260904` | `1221e7ee4753838bfb16681dd2e6722957511458` |
| `p23-form34b-total-row-candidate-20260904` | `c95eb2ccb3126e2ad052dba37eb8d0d7377bf671` |
| `p23-mandera-east-fresh-reviewed-clean` | `71be120fcff8e5537619120a35dad321344f9eb5` |
| `p23-recover-tranche-evidence` | `9274ef56005fbe7f5042fd71b31df38bf268ffd3` |
| `p23-rejected-cell-candidates-20260904` | `36e8bc28cc097e5a3a81cc6e16a4c457e579d1ca` |
| `p23-salvage-review-context-a` | `59ec9a4f1f0f2ce5d40f5cd08c8a0cf507649ef6` |
| `p23-turnout-tranche-a` | `c3115f16cc467967314e7c246ddb4d6c1e6b3787` |
| `p23-turnout-tranche-b` | `c7adc6194d534789d05e66878910c1942c76ca88` |
| `p23-turnout-tranche-c-v2` | `758498106e6dcb18d87893be1a7392e65fc82807` |
| `p23-turnout-tranche-d` | `94ee045d8eff2002d19f306baff2c2cb381c9a6f` |
| `p23-turnout-tranche-e` | `b49e24b35290c5a7dfba4674f915190bd8e073be` |
| `p23-turnout-tranche-f` | `19221c6db7badb90da72e2f804c839ddecd620e4` |
| `p23-wajir-west-fresh-reviewed-clean` | `7a7b2bfd06c4682e16590c66489a8c034a122f6c` |
| `p23x/statistical-domain-dispositions` | `e1462c3c61e6d71e8f91fd9ad92e080c28b41691` |
| `p23x/ward-voter-materialization-v2` | `868bc83c824fd4810710ab15dba14d501cfef685` |
| `p24-ward-fund-and-voter-closures` | `10cb8238c0152d1d873d32e13014bc6f0465df62` |
| `p24-ward-health-facility-density` | `7f3a49a04fe35c03ded66d3808beabc91e2c0d29` |
| `p24-ward-mca-identity-v2` | `b2a018c9989a5a31881d893f0b0c79802dd3ca27` |
| `p24-ward-turnout-history` | `c115fde7dcaeb63cd14135dfb8b9f4236f59ba07` |
| `p25-national-pulse-and-null-state-closure` | `b0f74f5fa7ba0ed2ddffb5f10a209abccf52fd55` |
| `p28a-audit-exec` | `865ab00a8b682fc7aacc71eb73a0a2183b6983f2` |
| `p28a-audit-exec2` | `865ab00a8b682fc7aacc71eb73a0a2183b6983f2` |
| `p28a-execution` | `865ab00a8b682fc7aacc71eb73a0a2183b6983f2` |
| `p28a-legacy-secondary-audit` | `865ab00a8b682fc7aacc71eb73a0a2183b6983f2` |
| `p28a-legacy-secondary-audit-20260912` | `865ab00a8b682fc7aacc71eb73a0a2183b6983f2` |
| `p28a-legacy-secondary-audit-clean` | `865ab00a8b682fc7aacc71eb73a0a2183b6983f2` |
| `p28a-legacy-secondary-audit-final` | `865ab00a8b682fc7aacc71eb73a0a2183b6983f2` |
| `p28a-legacy-secondary-audit-v2` | `865ab00a8b682fc7aacc71eb73a0a2183b6983f2` |
| `p35-release-gate-2026-09-20` | `c40759b70754fdd18ba4166c1755fd1243cce3ad` |
| `p36-local-54-assurance` | `225223cd247bd0086c63d3d7151e16634b1e2635` |
| `pre-p05-ux-place-facts` | `c3ec11f4fd97726abc06179aa98b01960e959610` |
| `rankings-acronym-pulse-cleanup-v2` | `b636b9c905b0dde177ce150f95ed47f5f29de74a` |
| `rankings-fiscal-composite-v2` | `593cb180e8064a07627ca4bffbc085e62ab5e288` |
| `rankings-indicator-context-v2` | `00b71d75ff99e443872a1eb1d54ad7df745b9a55` |
| `rankings-legibility-v2` | `77358264457df7d8b8c0e457de048bafe4f9f786` |
| `release-sprint3-current-main` | `50faa5acf710867c02fb7406db915f19cd23c993` |
| `release/rankings-results-clean` | `2beb14b536420e8af47992c11760a82cbf199ed2` |
| `release/rankings-results-clean2` | `2beb14b536420e8af47992c11760a82cbf199ed2` |
| `tmp-do-not-use` | `aa34de162c08b3be036966593bb360cc29497c2c` |
| `watchdog/indicator-cascade-contract` | `433ed3b0530b794828cb17af16fea9add61acff2` |
| `watchdog/p23-constituency-mp-roster` | `6efa603f566049d64c3ccbb023ac1f064c8ed54e` |
| `watchdog/p23-constituency-voter-promotion` | `4036c4db17f6e4b7359530a8093795c035d1a5bc` |
| `watchdog/p23-form34b-25-form-diagnostic-20260905` | `2845241bd1695df0619221eeb17c1e2dc37b89e7` |
| `watchdog/p23-form34b-candidates-all-290` | `5a770c98204aff3912a9387c245fd1916cee132f` |
| `watchdog/p23-materialize-likoni-belgut-current-main` | `4009e3176b50eb219e7aa3074d05715a3dfa0584` |
| `watchdog/p23-ngcdf-finance` | `b614c3f96150e62665852bfb11d9cd6ea7c3c61e` |
| `watchdog/p23-source-verify-recovery-tranche-01` | `910cb4247ecd241a73253b9a930c406a2f312dd9` |
| `watchdog/p23-source-verify-recovery-tranche-02` | `a66e85c02abe884d84f1a5d7a825c40e27a3b4ba` |
| `watchdog/p23-source-verify-recovery-tranche-03` | `c362c5622a0b25746082c169750255b9f7d14d53` |

```bash
git fetch origin --prune
# Re-check each branch is still contained in main, then delete it.
while read -r name sha; do
  if git merge-base --is-ancestor "origin/$name" origin/main; then git push origin --delete "$name"; fi
done < <(sed -n 's/^| `\([^`]*\)` | `\([0-9a-f]*\)` |$/\1 \2/p' docs/production/branch-cleanup-2026-12-15.md)
```

The remaining ~200 non-main branches were squash-merged or abandoned; they need the P39 classifier (merged-PR evidence) before any deletion.
