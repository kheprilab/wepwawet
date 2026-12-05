# Changelog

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

## [0.7.1](https://github.com/aleksandarlabs/akrcontext/tree/v0.7.1) (2026-10-30)

Released as akrcontext.

### Features

* modular installation with `akrctx init --modules` and `akrctx enable <module>`
* `akrctx templates update`, plus agent definitions and full skill directories in template packs
* `akrctx task approve-commands` to pre-approve the validation commands of a task capsule
* closure summary after a verified `APPROVED` review, and pending comprehension in `akrctx status`
* enable the judge by default and present an up-front Approval Brief in the shipped instructions


### Bug Fixes

* stop `akrctx judge rounds` from reporting false conflicts or aborting on unreadable files
* keep a `## ` line inside a fenced code block from ending a Markdown section

## [0.7.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.7.0) (2026-10-03)

Released as akrcontext. Tagged without a GitHub release.

### Features

* `akrctx judge reproduce` to check a declared mechanical change against a snapshot
* `proof-command:` and `proof-doc:` declarations on acceptance criteria
* `akrctx judge rounds`, `akrctx task migrate-criteria`, `akrctx task search` and `akrctx task continuation`
* non-blocking clarification signal in `akrctx judge verify`
* opt-in `--timings` on `akrctx judge snapshot` and `akrctx judge verify`
* judge records report one typed result per `AC-<n>` criterion (judge schema version 6)
* `akrctx judge verify` requires every declared validation command to pass
* track the provenance of the shipped task capsule template


### Bug Fixes

* read the declared workflow from `plan.md` in `akrctx task show`
* keep the implementation log out of the task capsule
* resolve `akrctx impl` task IDs against the task capsule and refuse unknown IDs
* align the shipped instructions with how the judge runs validation

## [0.6.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.6.0) (2026-09-02)

Released as akrcontext.

### Features

* warn when an enable command creates `.claude/agents/` for the first time
* ignore upgrade candidates in Git with `.akrctx/upgrades/.gitignore`
* reject empty judge snapshot boundaries unless `--allow-empty` is given
* resolve the judge `--base` to a full commit SHA
* keep bounded, redacted evidence of failed validation runs


### Bug Fixes

* clean `dist` before release builds
* support the full declared Node `>=20` range in `akrctx upgrade`
* stop counting a "no questions" bullet as an open question
* fail closed in `akrctx judge scope` and `akrctx judge snapshot` when the changed boundary cannot be read

## [0.5.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.5.0) (2026-08-08)

Released as akrcontext.

### ⚠ BREAKING CHANGES

* `akrctx judge verify --run-tests` requires operator approval and a snapshot candidate


### Features

* project-level `.akrctx/review-policy.md`
* `agents` block in `.akrctx/config.json` with per-target agent models
* `akrctx impl` commands and the implementer agent
* immutable, content-addressed judge snapshots, `akrctx judge current`, catch-up snapshots and `akrctx judge prune`
* clarification step before implementation, with `## Clarifications` and `## Open Questions` in task capsules
* opt-in session tracing and a black-box evaluation loop under `evals/`


### Bug Fixes

* keep a live edit after capture from invalidating an approval of the reviewed snapshot
* stop validation from writing into the immutable snapshot
* fail task creation on an invalid `.akrctx/config.json`
* stop `akrctx doctor` from changing the working tree on an unchanged audit

## [0.4.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.4.0) (2026-08-01)

Released as akrcontext.

### Features

* `akrctx judge verify --run-tests` re-executes the validation commands declared by the task capsule
* `## Validation` declaration in new task capsules
* judge review contract schema v2


### Bug Fixes

* reject `APPROVED` records without passing validation or with unresolved issues
* recompute the judge boundary after validation
* withhold paths matching `blockedReadPatterns` from the judge diff and fail closed when the policy cannot be read

## [0.3.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.3.0) (2026-07-14)

Released as akrcontext.

### Features

* optional developer comprehension checkpoints run by a separate `akrctx-comprehension` agent
* `akrctx comprehension enable|disable|status`
* `akrctx templates apply` and `akrctx templates status` after initialization
* `akrctx judge scope` and `akrctx judge verify` bind approvals to SHA-256 digests
* safe upgrades driven by `.akrctx/manifest.json`

## [0.2.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.2.0) (2026-07-04)

Released as akrcontext.

### Features

* `allowedWorkflows` configuration
* `akrctx task list`, `akrctx task show` and `akrctx task rm`
* `akrctx doctor --fix` and `akrctx compile --target all`
* wiki frontmatter, index and lint in `akrctx doctor`


### Bug Fixes

* make `akrctx doctor --fix` repair every installed target
* keep the "UI review" recommendation in workflow selection
* always regenerate the brief in `akrctx compile`
* keep task capsules when running `akrctx remove --all`

## [0.1.0](https://github.com/aleksandarlabs/akrcontext/tree/v0.1.0) (2026-05-20)

Released as akrcontext.

### Features

* first public release: a workflow discipline specification for AI coding agents with a reference CLI for Codex, Claude Code, GitHub Copilot and Pi

## Changelog
