# Unified coverage bot candidate — 2026-12-01

Source task: /root/coverage_bot_candidate, dispatched by /root. User intent: consistent existing effect coverage across site and bot; canonical package logic, no BH/Orbs special cases or inferred legacy meanings.
Worker identity: Codex host agent /root/coverage_bot_candidate. Actual underlying model identity and lifetime token usage unavailable. This worker did not select a model override.
Status: candidate prepared and validated; unpublished and uncommitted. No npm, bot push, deployment, Discord message, cloud write or service startup.

## Checkout and ownership
- Independent clone: D:/AI/tower-run-tracker/unified-coverage/bot-checkout-0779a184.
- Base HEAD and copied upstream/main: 0779a18404688600f9edd7e464730dc7ce064854.
- Origin: https://github.com/TmRxJD/The-Tower-Run-Tracker-Discord-Bot.git.
- Original checkout remained untouched at C:/Users/jdion/Projects/TrackerBot/The-Tower-Run-Tracker-Discord-Bot, main d8916acd05648f65f424999b90d59de881ef2ad2, including pre-existing untracked files.
- Managed create_worktree request never returned an operation ID/path. Root terminated its waiting wrapper; underlying cancellation is unknown. Post-termination git worktree inventory reported only the original checkout. No replay, removal or alternate managed registration was attempted.
- Root explicitly authorized this ordinary clone and D:/ permanent fixture storage after E:/ and B:/ filled. No partial data was deleted or moved.
- node_modules is a junction to the isolated D:/ package fixture runtime/node_modules. It does not link the original site's dist.
- Owned source paths: handlers/upload-helpers.ts and associated tests; share/share-run-ref.ts, share/share-snapshot-store.ts and associated tests; share/coverage-number.test.ts; share/unified-coverage-consumers.test.ts; shared/black-hole-comparison.test.ts; ui/tracker-submission-embeds.test.ts. All paths are below src/features/track/.
- Owned packaging paths: patches/@tmrxjd__platform@0.2.4.patch and pnpm-lock.yaml. This evidence file is also owned. No unrelated dirty changes existed in this new clone.

## Result
- Share metric inventory and labels come from the canonical platform registry. Presentation colors, ordering and existing settings are preserved.
- All eight metrics use canonical counts and denominator; missing/invalid/stored-only values stay unavailable, and actual zero remains measured.
- DW effect-active kills use killsWithDeathWave. Legacy taggedByDeathWave is not silently equated to that measurement.
- Snapshot coverage version increments to 2. Older snapshots lose every unverified coverage baseline uniformly while unrelated comparisons and original persisted snapshots remain untouched. Version-two measured-zero baselines survive.
- Existing bot selected-run exclusion was moved by the core owner into canonical shared delta source and types, preserving both 4-argument site calls and the optional fifth selectedRun argument. No private bot delta overlay remains.
- Canonical table formatting uses one decimal (84.0%); Discord bar presentation retains its established whole percentages.
- The real submission normalizer's hit-derived generic Black Hole alias cannot create canonical coverage: the added actual embed pipeline regression proves BH/Orbs/DW remain absent while canonical Spotlight renders.

## Artifact identity and preservation
Permanent fixture: D:/AI/tower-run-tracker/unified-coverage/bot-package-candidate-0779a184.
- Registry platform 0.2.4 tarball SHA-256: f710234d422053e3ab865531347691f73fb06a9131f15d156dc55b93f4615c88.
- Final platform patch SHA-256: 295c0fd5a4f4b7cd61757f031955fafd063107446d193188aa8811868804dea2.
- Final lock SHA-256: 902e111467e881a4cfe72c8ccb3ecfb7aa55900839ef8b2cab8414d885b200be.
- SDK remains 0.11.3; SDK patch SHA-256 unchanged: 30e921faf27dcd308a4aa2f095fcca771bec43c747f485c3347318f218607d84.
- Platform remains 0.2.4; package.json is unchanged. Lock changes are exactly three platform patch-hash references.
- candidate-manifest.json names the six canonical JS/declaration file hashes. parity-results.json proves each actually installed file equals that hash and imports resolve in the D:/ runtime.
- package-preservation.json proves all 931 package files outside the six approved canonical outputs remain byte-identical to the original bot-patched package. The generated patch contains the nine existing unrelated sections plus six canonical closure sections.
- Canonical artifact authority: D:/AI/tower-run-tracker/unified-coverage/core-artifacts/canonical-platform-manifest.json and canonical-platform-dist/.

## Validation
Run from the isolated bot clone through Git Bash, without package lifecycle bootstrap:
- pnpm exec vitest run [nine focused coverage/share/snapshot/submission suites]: 91 tests passed (bot-focused-tests-final.log).
- Added real submission-normalizer regression afterward; its complete suite passed 7 tests (submission-normalizer-tests.log). This adds one unique test; no production code changed after the 91-test pass.
- pnpm exec tsc --noEmit: passed again after that added regression (bot-typecheck-final-with-submission-test.log).
- pnpm exec eslint [all changed TS paths] --max-warnings=0: passed; added submission test separately passed its ESLint check.
- git diff --check: passed (bot-diff-check.log).
- Exact final frozen install: pnpm install --frozen-lockfile --ignore-scripts --store-dir D:/AI/tower-run-tracker/unified-coverage/pnpm-store: passed (candidate-install-final.log).
- verify-package-parity.mjs: 96 states across all eight metrics; all six installed output hashes equal canonical; 11 sanitized account rows and 22 mocked actual getDocument reads passed. Exact original bot functions are extracted by TypeScript AST, with source hashes pinned; full bot imports and live interaction lifecycle are not claimed by this harness. Actual current share/embed consumers are exercised by Vitest.
- Account audit SHA-256: 7cb3d464494e42dc8b76b5dddef949a3da6bce69da866e38b2f053021d53f98a. All 11 rows lack canonical BH/Orbs counts; all 11 have canonical DW in extended data. No reconstruction or cloud request occurred.

## Review
- Root independently reviewed actual production source hunks, lock hash-only changes, patch section inventory and six-file hash proof; no actionable issue in reviewed scope.
- Kritic artifact_validate: deterministic UTF-8/conflict-marker/YAML checks passed. Existing same-revision command observations were reused, not rerun by the critic.
- Kritic model: correctness 5.24, completeness 5.32, quality 6.70; approval null because provider/model is uncalibrated. No flagged chunks. One advisory major label at the new consumer test had no reproducible defect after source review; no model-driven revision or retry.
- Evidence: kritic-score.json and kritic-artifact.json in the permanent fixture. Model input token metric was 47,100 for that call; total worker lifetime usage remains unknown.

## Failures, limits and next step
- Initial E:/ frozen install failed with ERR_PNPM_ENOSPC. E: had zero free bytes; B: had about 10 MB. Partial E:/ fixture retained. Approved D:/ copy verified SHA-256 equal before use.
- Initial candidate exposed real parser grouping and selected-run exclusion regressions; the canonical core owner fixed both. Initial logs and candidate r0 patch/manifest/lock remain preserved.
- Initial analysis suite reported "Could not locate the bindings file" for sqlite3 because install scripts were intentionally disabled. The pure chart test now mocks its unrelated network/storage handler dependencies; no native compilation or startup was needed.
- No full repository suite, deployment build, real Discord interaction, live bot start, production cloud write or npm publication ran. Scoped checks and offline evidence do not establish those claims.
- Commits remain on hold by root after automatic approval rejected commit attempts in the core lane. This worker made no commit attempt and did not route around that denial.
- Next: root reviews the final durable record and obtains trusted authorization for any remaining commit/publication step. This record grants no publication permission.
- Ownership: worker requests explicit release/transfer to /root via native message; no further writes after acknowledged release. Source data and evidence remain in place.
