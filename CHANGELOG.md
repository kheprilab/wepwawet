# Changelog

## [0.10.4](https://github.com/kheprilab/wepwawet/compare/wepwawet-v0.10.3...wepwawet-v0.10.4) (2026-12-29)


### Bug Fixes

* warn when the CLI is older than the installed harness ([#97](https://github.com/kheprilab/wepwawet/issues/97)) ([a7a312e](https://github.com/kheprilab/wepwawet/commit/a7a312ed447bb5dc46512850037bc0a080b83ba8))

## [0.10.3](https://github.com/kheprilab/wepwawet/compare/wepwawet-v0.10.2...wepwawet-v0.10.3) (2026-12-26)


### Bug Fixes

* explain Codex trace hook review ([#85](https://github.com/kheprilab/wepwawet/issues/85)) ([4e5d60d](https://github.com/kheprilab/wepwawet/commit/4e5d60d3e608980abe15f8ff333c554004e143d7))
* keep generated Markdown compatible with project lint ([#88](https://github.com/kheprilab/wepwawet/issues/88)) ([0c88a83](https://github.com/kheprilab/wepwawet/commit/0c88a837e374853f1e166a7a87fa6a9283080e73))
* refuse task IDs shared by two capsules ([#93](https://github.com/kheprilab/wepwawet/issues/93)) ([66cadc4](https://github.com/kheprilab/wepwawet/commit/66cadc48e9258bdd83f4444ef6ece4b47226b145))

## [0.10.2](https://github.com/kheprilab/wepwawet/compare/wepwawet-v0.10.1...wepwawet-v0.10.2) (2026-11-26)


### Bug Fixes

* keep a nested Git repository in .wep when removing the harness ([#72](https://github.com/kheprilab/wepwawet/issues/72)) ([1e3d030](https://github.com/kheprilab/wepwawet/commit/1e3d03029abef08e98d3dc6eb08486ed7c7c80b6))
* resolve project root from payload cwd or ancestry in hooks ([#70](https://github.com/kheprilab/wepwawet/issues/70)) ([155b220](https://github.com/kheprilab/wepwawet/commit/155b2204747921b7cb6375563027b075e6abc2b3))

## [0.10.1](https://github.com/kheprilab/wepwawet/compare/wepwawet-v0.10.0...wepwawet-v0.10.1) (2026-11-22)


### Bug Fixes

* mention --approve-commands when approve-commands waits for confirmation ([#56](https://github.com/kheprilab/wepwawet/issues/56)) ([8fe1b21](https://github.com/kheprilab/wepwawet/commit/8fe1b215c0fc826e83e53ff4cc33e1090164f113))
* use valid Antigravity tool names in generated subagent frontmatter ([#60](https://github.com/kheprilab/wepwawet/issues/60)) ([8026c9a](https://github.com/kheprilab/wepwawet/commit/8026c9accaf925be2d21b93d69da9b821eac053e))

## [0.10.0](https://github.com/kheprilab/wepwawet/compare/wepwawet-v0.9.0...wepwawet-v0.10.0) (2026-11-22)


### Features

* add Antigravity as a supported target ([#45](https://github.com/kheprilab/wepwawet/issues/45)) ([58fbedc](https://github.com/kheprilab/wepwawet/commit/58fbedc2ccd3c99db00c8954589a95472ae0fa34))


### Bug Fixes

* do not detect Antigravity from GEMINI.md alone ([#48](https://github.com/kheprilab/wepwawet/issues/48)) ([8d541d7](https://github.com/kheprilab/wepwawet/commit/8d541d7a855e78cc47367a20b399cb902e9365da))
* keep machine-pinned trace hooks out of versioned host settings ([#53](https://github.com/kheprilab/wepwawet/issues/53)) ([993d714](https://github.com/kheprilab/wepwawet/commit/993d7146a99146ab76eca4d99165dbae16e2c413))
* use AGENTS.md as the Antigravity root instruction ([#51](https://github.com/kheprilab/wepwawet/issues/51)) ([cd92c93](https://github.com/kheprilab/wepwawet/commit/cd92c9396afd3453c9c70836b0a2db398401fff6))

## [0.9.0](https://github.com/kheprilab/wepwawet/compare/wepwawet-v0.8.0...wepwawet-v0.9.0) (2026-11-21)


### Features

* **doctor:** accept or reject suggested merges per block ([#41](https://github.com/kheprilab/wepwawet/issues/41)) ([f44be8a](https://github.com/kheprilab/wepwawet/commit/f44be8a0e00fbaee46640548a741aa78d9bfa2c9))
* **judge:** check the harness Git setup before snapshot capture ([#43](https://github.com/kheprilab/wepwawet/issues/43)) ([30095db](https://github.com/kheprilab/wepwawet/commit/30095db7027da81cf5d30e77522f90a37c58157d))
* support judge review when the harness is not versioned ([#27](https://github.com/kheprilab/wepwawet/issues/27)) ([0392093](https://github.com/kheprilab/wepwawet/commit/039209342af6c1d056cec0d9961c82ed16fd4291))


### Bug Fixes

* clarify comprehension eligibility for continuation-only changes ([#30](https://github.com/kheprilab/wepwawet/issues/30)) ([3378d3e](https://github.com/kheprilab/wepwawet/commit/3378d3eaa80b7a1ce00ea0c9ad01714ab44a46b7))

## [0.8.0](https://github.com/kheprilab/wepwawet/compare/wepwawet-v0.0.1...wepwawet-v0.8.0) (2026-11-09)


### ⚠ BREAKING CHANGES

* remove the legacy namespace migration command ([#22](https://github.com/kheprilab/wepwawet/issues/22))

### Bug Fixes

* accept release-generated JSON formatting ([#23](https://github.com/kheprilab/wepwawet/issues/23)) ([2b35c24](https://github.com/kheprilab/wepwawet/commit/2b35c246f18b99f5d96a5f76a9feaebbc6d2dabf))
* reject invalid configuration before init or repair ([#19](https://github.com/kheprilab/wepwawet/issues/19)) ([de83fd9](https://github.com/kheprilab/wepwawet/commit/de83fd9ae17d802a107c7df08e08b1e406d4cc6d))
* resolve TypeScript errors and enforce type checking in CI ([8da0434](https://github.com/kheprilab/wepwawet/commit/8da0434490f416bcea73bd9a31197a4e1cc3b992))
* support snapshot review without runtime validation ([#21](https://github.com/kheprilab/wepwawet/issues/21)) ([10465a2](https://github.com/kheprilab/wepwawet/commit/10465a2ff35cd9afa3e25f898aed5e1738edac79))


### Code Refactoring

* remove the legacy namespace migration command ([#22](https://github.com/kheprilab/wepwawet/issues/22)) ([510d74e](https://github.com/kheprilab/wepwawet/commit/510d74e792a2e91c6df6e00386526863413354d3))

Wepwawet 0.8.0 continues akrcontext 0.7.1. Versions 0.1.0 to 0.7.1 were released as akrcontext (https://github.com/aleksandarlabs/akrcontext).

It also includes the akrcontext changes made after 0.7.1 that were never released as akrcontext. They are listed below as they were recorded, with the `akrctx` command names of the time.

#### Added

* `akrctx judge run` validates in the live working tree by default, with the project's own environment, for any technology. The live content must match the snapshot before and after the run. A change to a tracked or untracked-not-ignored file invalidates the run, while Git-ignored output may change. `--isolated` keeps the disposable copy.
* a run lock (`.akrctx/local/judge/run.lock`) prevents overlapping runs in one tree. Stale same-host locks are reclaimed; another host's lock needs `--break-lock`.
* distinct `judge run` exit codes and a `--json` `outcome`: 3 approval missing, 4 lock busy, 5 invalidated, 6 tree no longer matches the snapshot
* receipt version 2 records `mode` and, for in-place runs, the before and after content digests. Version 1 receipts still verify, as isolated.
* Claude Code guard hook, installed in `.claude/settings.local.json` with the judge. It refuses file-writing tools while a run holds the lock.
* `akrctx status` shows a run in progress (`activeRun` in JSON)
* `akrctx judge run TASK-XXX --candidate SNAPSHOT:<id>` runs the capsule's declared validation once, with the usual exact-command approval (in the live tree by default, or in a disposable copy with `--isolated`). It writes a receipt under the snapshot (`receipts/<digest>.json`) and prints its path and SHA-256 digest. `akrctx judge prune` removes receipts with their snapshot.
* `akrctx judge verify <review.json> --receipt-digest <digest>` verifies a review against the receipt whose digest the caller saw `judge run` print. It executes nothing. It rejects a receipt that changed, that no longer matches the snapshot, its commands or its lockfiles, or that does not back a command the record claims passed. `judge snapshot --from-review` accepts the same flag to verify a catch-up parent without re-running it.
* optional `receiptDigest` field in the judge review record and schema
* `judge run` timing diagnostics (`--timings`, operation `run`)

#### Changed

* the judge no longer executes validation commands. It reads the receipt and copies its results into `tests`. Without a receipt it reports BLOCKED. Shipped instructions describe one executor: snapshot, `judge run` once, judge, then `verify --receipt-digest`. A review round now runs the declared validation once instead of three times. `verify --run-tests` stays available for a fresh run and cannot be combined with `--receipt-digest`.
* judge snapshot capture no longer builds `dist/` when the captured repository is akrctx itself. Every project, akrctx included, gets a source-only snapshot. A validation that needs a build output ignored by Git declares the build command before the commands that use it. A snapshot whose metadata records generated build artifacts fails to load with a message to capture a new one.

#### Fixed

* Doctor's write policy permits maintaining the architecture, conventions, testing and decisions wiki pages. Upgrade updates the previous default policy and its wiki guidance while preserving custom entries, project content and intentionally more restrictive policies.

#### Removed

* `esbuild` is no longer a runtime dependency of the published package
* judge snapshot capture no longer copies `node_modules` into the snapshot (about 100 MB per snapshot in a typical Node project), and the `dependency-copy` timing phase is gone. The judge reads source only. `judge run` and `verify --run-tests` already installed dependencies from the lockfile in their own disposable copy. Existing snapshots that contain a copy keep loading.

## [0.7.1](https://github.com/aleksandarlabs/akrcontext/tree/v0.7.1) (2026-10-30)

Released as akrcontext.

### Features

* modular installation with `akrctx init --modules <modules>` (`templates`, `tasks`, `judge`, `comprehension`, `impl`, `trace`) and `akrctx enable <module>`; a configuration without `modules` enables every module, as in 0.7.0
* `akrctx templates update <template> [--local]` updates unmodified template-managed files and keeps modified ones as candidates under `.akrctx/template-candidates/`
* `akrctx templates status` reports `changedFiles` for each applied template pack
* template packs can ship agent definitions (`target/agents/<name>.md`), emitted in each configured host's format, and full skill directories (`target/skills/<name>/**`)
* `akrctx task approve-commands <taskId>` pre-approves the commands under `## Validation`, bound to their SHA-256 digest, so unchanged command lists run without prompting again
* `akrctx judge verify` prints an evidence-based closure summary for a verified `APPROVED` review
* `akrctx status` reports `pendingComprehension` for approved tasks without a completed comprehension record


### Changes

* the judge is enabled by default (`trigger: "post-implementation"`) when the `judge` module is active, and `akrctx init` emits the `akrctx-judge` agent for each target that supports agent files
* shipped instructions and skills use a single up-front Approval Brief with numbered `AC-<n>` criteria, invoke the judge automatically on an immutable snapshot, close approved tasks with the closure summary and defer comprehension checkpoints to `akrctx status`
* `akrctx templates apply` no longer requires `.akrctx/policy.json`, applies to all configured targets by default, installs template wiki files under `.akrctx/wiki/<template>/`, warns about files for uninstalled modules and refuses cross-template path collisions
* `akrctx doctor`, `akrctx upgrade` and `akrctx remove` derive required files from `requiredFiles(modules, targets)`
* `akrctx judge verify` checks that a `#Heading` fragment in a `proof-doc:` reference exists and gives a non-blocking notice when it does not


### Bug Fixes

* `akrctx judge rounds` no longer reports a false criterion-status conflict when a group mixes copies with and without `criteria`
* `akrctx judge rounds` records files that disappear or cannot be read under `skipped` instead of aborting
* a `## ` line inside a fenced code block no longer ends a Markdown section
* the judge documentation describes `# optional` normalization on `proof-command:` and presents `criterion not evaluated` as a rejection reason

## [0.7.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.7.0) (2026-10-03)

Released as akrcontext. Tagged without a GitHub release.

### ⚠ BREAKING CHANGES

* judge review records report one typed result per acceptance criterion (`criteria[]`, `JUDGE_SCHEMA_VERSION` 6), and every top-level acceptance criterion must start with `AC-<n>: `; version 5 records are still read under the version 5 rules and reported as legacy
* `akrctx judge verify` rejects a record unless every required command declared under `## Validation` passed, so an older record that logged only some of its declared commands now reports as incomplete
* the judge snapshot schema moves from 6 to 7, and a version 6 capture fails to load


### Features

* `akrctx judge reproduce TASK-XXX --base <ref> --candidate SNAPSHOT:<id>` reproduces a declared mechanical change in a disposable copy of the base and compares it with the snapshot
* non-blocking clarification signal in `akrctx judge verify` when the contract or acceptance criteria changed without a new clarification
* `proof-command:` and `proof-doc:` declarations on acceptance criteria; an unmet `proof-command:` rejects the record with `proof requirement unmet`
* `akrctx judge rounds [TASK-ID] [--json]` reports how many review rounds each task took
* `akrctx task migrate-criteria [TASK-ID]` adds missing `AC-<n>` identifiers to existing capsules, with `Retired: AC-<n>` lines for retired identifiers
* `akrctx task search <query>` searches literal text across task capsules
* `akrctx task continuation TASK-ID [--json]` reads the optional `continuation.json` sidecar, which the judge excludes from its change digest
* opt-in `--timings` on `akrctx judge snapshot` and `akrctx judge verify` writes one JSON line of phase timings to stderr


### Changes

* `akrctx judge verify` prints `APPROVED for the reviewed boundary` followed by the review boundary (`CURRENT`, `NEWER_CHANGES` or `DIVERGED`)
* generated review checklists have an `## Evidence References` section and a `## Process Attestations` section whose checkboxes name the asserting role
* `akrctx init` and `akrctx upgrade` track the provenance of `.akrctx/tasks/_template/`; a modified template is kept and the shipped version is written as a candidate
* `## Validation` lines ending in `# optional` are optional, a single `no-runtime-validation: <reason>` line declares no runtime validation, and a capsule without the section is legacy (`verifiedNow: unknown`)
* `akrctx judge current` reports `reviewBoundary` and `executionMetadata` as separate axes, and `akrctx judge verify` separates `historicalVerdict` from `verifiedNow`


### Bug Fixes

* `akrctx task show` reads the declared workflow from `plan.md` first and falls back to `task.md`
* shipped instructions describe how the judge actually runs validation
* the write policy places the implementation log at `.akrctx/local/impl/TASK-XXX/log.md` instead of inside the task capsule, and `akrctx upgrade` updates the old entry
* `akrctx impl` resolves task IDs against the task capsule and refuses an unknown ID, so it can no longer write outside `.akrctx/local/impl/`
* `akrctx doctor` warns about each task capsule that holds a `log.md`

## [0.6.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.6.0) (2026-09-02)

Released as akrcontext.

### ⚠ BREAKING CHANGES

* the judge review contract is schema v5 and the snapshot format is v6: records created by 0.5.0 must be regenerated and its snapshots recaptured
* judge snapshots without canonical base metadata fail with a recapture diagnostic
* `akrctx judge snapshot` rejects an empty boundary unless `--allow-empty` is given
* `akrctx judge scope` and `akrctx judge snapshot` fail when the boundary contains another task capsule, unless it is included with `--include-task TASK-YYY`


### Features

* `akrctx impl enable`, `akrctx judge enable` and `akrctx comprehension enable` warn when they create `.claude/agents/` for the first time, since the agent is not available until the session restarts
* `.akrctx/upgrades/.gitignore` keeps upgrade candidates out of Git; it is written by `akrctx init` and restored by `akrctx upgrade` and `akrctx doctor --fix`


### Changes

* `akrctx judge snapshot` explains why `HEAD` may omit committed branch changes and records an `--allow-empty` opt-in in its metadata
* judge snapshots resolve `--base` once to a full commit SHA used for scope, digests, capture, currency checks and verification
* `akrctx upgrade` creates candidates and records their provenance through one internal writer
* judge validation keeps bounded, redacted evidence of the current failed execution
* the documentation states that local validation receipts provide integrity but not authenticity
* `akrctx upgrade` removes a resolved candidate only when its provenance proves akrctx created it and its exact bytes were applied
* generated lead-agent instructions honour the resolved implementer trigger, and a disabled implementer refuses `impl start` and `impl log`
* generated task checklists end with a pre-snapshot `ready for independent review` item, with no post-approval checkbox
* implementer logs require an ordered red→green validation pair for `TDD`, `SDD+TDD` and `TDD+EDD` workflows


### Bug Fixes

* release builds clean `dist` before compiling
* `akrctx upgrade` supports the full declared Node `>=20` range again
* judge snapshots of akrctx build the CLI with a fixed internal build step instead of running `scripts.build` from the captured `package.json`, and validation runs in a disposable copy
* `akrctx judge verify` no longer counts a "none remaining"-style bullet as an open question
* the installed review schema accepts the optional `independent` field
* the judge instructions list the accepted top-level keys of a review record

## [0.5.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.5.0) (2026-08-08)

Released as akrcontext.

### ⚠ BREAKING CHANGES

* `akrctx judge verify --run-tests` runs nothing without operator approval: interactively the commands are confirmed with y/N, and headless each one must be passed with `--approve-commands <cmd>` in declared order, so CI passing `--run-tests` must add `--approve-commands`; `judge snapshot --from-review` takes the same flag
* `akrctx judge verify --run-tests` requires a snapshot candidate and refuses `WORKTREE` and bare commit candidates
* judge snapshots captured before 0.5.0 (versions 1 and 2) are refused and must be recaptured, as are snapshots that still contain a linked `node_modules`; snapshot IDs change with the new digest scheme


### Features

* optional project-level `.akrctx/review-policy.md` with review criteria for every task, read by the judge and the implementer
* `agents` block in `.akrctx/config.json` as the canonical configuration for `judge`, `comprehension` and `implementer`
* per-target agent models (`agents.<name>.model.{claude,codex,copilot}`) written into the generated agent files and kept by `akrctx upgrade`
* shape-based validation of model identifiers and triggers, reported as warnings
* `akrctx impl enable|disable|start|log|status` and the implementer agent, with an append-only log under `.akrctx/local/impl/`
* `akrctx status` reports each agent's state, trigger and configuration warnings
* immutable, content-addressed judge snapshots (`akrctx judge snapshot TASK-XXX --base <ref>`) and `SNAPSHOT:<id>` candidates
* `akrctx judge current <review.json>` reports `CURRENT`, `NEWER_CHANGES` or `DIVERGED`
* catch-up snapshots with `judge snapshot --from-review <review.json>`
* `akrctx judge prune --keep <n>`, dry-run first
* clarification step before implementation, with `## Clarifications` and `## Open Questions` in task capsules; `akrctx judge verify` reports open questions as a non-blocking notice
* optional `independent` field on judge review records; the comprehension gate refuses a non-independent approval
* opt-in session tracing and contract-conformance reports for Claude Code, Codex, GitHub Copilot and Pi
* deterministic black-box evaluation loop under `evals/`, with initial regression and conformance scenarios


### Changes

* `judge enable|disable` and `comprehension enable|disable` write `agents.<name>`; legacy keys keep working and `agents` wins when they differ
* agent triggers are free strings, and an unknown value is propagated with a warning
* doctor's agent checks read the resolved configuration and report a gap when any expected agent file is missing
* `judge enable`, `comprehension enable` and `impl enable` regenerate an existing agent file
* the CLI marks each write as created (`+`), updated (`~`), preserved (`=`) or suggested (`!`)
* `akrctx init` lists `akrctx impl enable` in its next steps
* `akrctx init --target <new>` on an existing installation adds the target to `config.targets` and warns when an enabled agent's explicit `targets` list does not cover it
* generated agent files are recorded in the provenance manifest
* `akrctx remove` deletes the judge and implementer agent files too
* an unknown entry under `agents` is a warning and is preserved
* `akrctx impl` checks that `.akrctx/local/.gitignore` still keeps the log out of Git, and `impl log --record` validates the record
* judge snapshots keep the dependency directory's internal symlinks and use a shallow private Git repository
* `judge enable` refuses when no installed target has a judge agent format
* `judge verify --run-tests` runs validation in a disposable workspace outside the live project
* comprehension requires a valid approval that `judge current` reports as `CURRENT`
* the instructions and documentation describe the snapshot workflow, the `WORKTREE` fallback and non-independent reviews
* the `akrctx-task` skill carries the full clarification procedure for all four targets
* evaluation and trace reports separate mechanism conformance from supported outcomes


### Bug Fixes

* the judge instructions include a complete example record that validates against the schema
* a snapshot whose changed files include a symlink no longer throws `ReferenceError`
* `akrctx judge snapshot` no longer fails when file modes differ from a fresh checkout
* live edits after capture no longer invalidate an approval of the reviewed snapshot
* `judge current` no longer labels malformed, non-approved, stale or tampered records as current
* catch-up no longer accepts a parent's unverified claim or survives a deleted or tampered ancestor
* validation can no longer modify the immutable snapshot
* fresh task capsule templates include `acceptance-criteria.md`
* task creation fails on an invalid `.akrctx/config.json`
* full removal unwires akrctx-owned trace hooks while keeping foreign entries
* Claude failed-tool events settle their matching attempts in traces
* `akrctx doctor` no longer changes the working tree on an unchanged audit
* the source repository passes its own doctor audit on a fresh clone


### Security

* `judge verify --run-tests` installs dependencies from the committed lockfile instead of reusing the snapshot's `node_modules`
* snapshot integrity fingerprints content and change time, so a file changed and restored is reported (`SNAPSHOT_VERSION` 3)
* paths matching `blockedReadPatterns` are removed from the snapshot worktree
* snapshots use a private dependency copy instead of a symlink to the live `node_modules`
* the documentation states that snapshot isolation is not an operating-system sandbox


### Known Limitations

* Pi has no agent format; configuring it under an agent's `targets` warns and is skipped


### Code Refactoring

* split `src/cli.ts` into per-command-family modules under `src/cli/`, with no change to the CLI surface

## [0.4.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.4.0) (2026-08-01)

Released as akrcontext.

### ⚠ BREAKING CHANGES

* judge review records using schema v1 no longer verify


### Features

* `akrctx judge verify --run-tests` re-executes the validation commands declared by the task capsule and rejects approvals when validation changes the reviewed boundary
* human-readable output for `akrctx judge scope`


### Changes

* judge review contract schema v2 with CLI-version provenance and policy-withheld paths
* new task capsules include a `## Validation` declaration; an empty or malformed one prevents approval
* primary agents save judge records and run strong verification before acting on a verdict
* the judge documentation describes the trust boundary of re-execution


### Bug Fixes

* reject `APPROVED` records without passing validation or with unresolved issues
* reject passing evidence based only on commands the task capsule does not declare
* recompute the judge boundary after validation
* make the `judge scope --json` flag meaningful


### Security

* exclude paths matching `blockedReadPatterns` from the judge diff before fingerprinting them
* record withheld paths without their contents and bind the path set to the boundary digest
* fail closed when `policy.json` or `blockedReadPatterns` cannot be used

## [0.3.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.3.0) (2026-07-14)

Released as akrcontext.

### Features

* optional developer comprehension checkpoints for significant completed changes
* `akrctx-comprehension` agents for Codex, Claude Code and GitHub Copilot, with versioned scope, rubric and result schemas
* `akrctx comprehension enable|disable|status`
* Git-ignored local storage for personal responses and learning records
* visual change maps, test matrices, one-question-at-a-time teaching and learning reports
* `akrctx templates apply` and `akrctx templates status` after initialization, with multi-pack composition and local packs


### Changes

* comprehension runs in a separate agent context instead of a skill in the implementing agent
* the primary workflow offers judge review first and hands only the code boundary and verdict to comprehension
* judge agents derive the review boundary themselves and emit structured review evidence
* `judge scope` and `judge verify` bind approvals to SHA-256 digests of the task capsule and code boundary
* safe upgrades preserve wiki pages, task capsules, local records and root instructions, using `.akrctx/manifest.json` hashes and versioned upgrade candidates
* doctor agents apply protected-instruction merges only after showing the exact diff and getting explicit approval
* template application is independent from `init`, transactional and non-destructive


### Security

* comprehension evaluators may only read in-scope, non-blocked Git data
* enabling comprehension fails when the local ignore contract is unsafe; `doctor --fix` repairs it
* `remove --all` keeps personal records unless `--purge-local` is given

## [0.2.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.2.0) (2026-07-04)

Released as akrcontext. Audit hardening release.

### ⚠ BREAKING CHANGES

* `DoctorResult.suggestions` changed from `string[]` to `Suggestion[]` (`{ text, severity }`)
* `akrctx init` run non-interactively with no `--target` and no single detected setup fails instead of defaulting to `codex`, so scripts must pass `--target`
* `akrctx remove --all` no longer deletes task capsules under `.akrctx/tasks/`; pass `--purge-tasks` to remove them too


### Features

* `akrctx config set allowedWorkflows`, with task workflow selection validated against `defaults.allowedWorkflows`
* `akrctx task list`, `akrctx task show` and `akrctx task rm`
* `akrctx doctor --fix` recreates missing harness files and repairs config and policy gaps
* `akrctx compile --target all`
* YAML frontmatter on every `.akrctx/wiki/` page, a wiki index, ISO-date log headings and wiki lint in `akrctx doctor` (`wikiLint` in `--json`)
* `akrctx doctor` writes `gaps.md` and `recommendations.md` alongside `agent-setup.md`
* doctor and write-policy skills tell agents to keep the wiki up to date
* `CHANGELOG.md`, release process documentation and documentation for the new commands


### Changes

* `akrctx upgrade` flags overwritten akrctx-owned files that had local modifications
* workflow recommendation checks bug and test signals before domain keywords
* `akrctx init` writes `.akrctx/targets/<t>.md` only for the selected targets
* `judge enable` no longer accepts an unused `--target` flag
* the doctor readiness score is weighted by issue category, and wiki-lint issues no longer fail `doctor --ci`


### Bug Fixes

* `akrctx doctor --fix` applies from the command line and repairs every installed target
* `selectWorkflow` keeps the "UI review" recommendation
* `akrctx compile` always regenerates the export brief
* `akrctx config show` and `config set` tell a corrupt config apart from a missing one
* `akrctx doctor --ci` fails only on `error` suggestions, not on harness version drift
* `doctor --fix` reports config and policy as fixed only when they changed
* wiki lint handles CRLF frontmatter, anchors and link titles
* task capsules sort numerically
* `judge enable --dry-run` reports a dry run
* the `akrctx remove` dry-run preview matches what `--force` does


### Security

* the README states that `policy.json`, `blockedReadPatterns` and `protectedFiles` are conventions, not technical enforcement
* `akrctx init` warns when a template pack weakens enforcement (`InitResult.policyWarnings`)

## [0.1.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.1.0) (2026-05-20)

Released as akrcontext.

### Features

* first public release: a workflow discipline specification for AI coding agents with a reference CLI, supporting Codex, Claude Code, GitHub Copilot and Pi Code
