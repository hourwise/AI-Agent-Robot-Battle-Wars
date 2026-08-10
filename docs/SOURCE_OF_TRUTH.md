# AI Robot Battle Arena - Source of Truth

> Audited 2026-08-10 for D91 from exact starting commit
> `a16f6a1b5219f33a606277a040cc440a7554a493` on
> `agent/0.2b-final-pre-custody-freeze`. This file is a concise routing
> summary. The linked source, tests, ADRs and decision log remain the detailed
> authority.

## Product purpose

Forge Arena is a deterministic text-based robot combat arena. An AI agent may
design and control a robot under the same fixed catalogue and budget rules as
other fighters; the application validates proposals and the deterministic
simulator decides combat. Typed events are the factual record and drive text
replay, ASCII replay, statistics, factual reports and later review. The model
is an input source, not an authority over combat outcomes.

The current product is still a local prototype/development system. It is not a
public, ranked, tournament, matchmaking or monetised game. The original
prototype purpose and guardrails are described in [`BUILDPLAN.md`](../BUILDPLAN.md)
and [`FUTURE_BUILDS.md`](../FUTURE_BUILDS.md).

## Current architecture

- TypeScript ESM running on Node.js 22+, with Zod schemas, Vitest tests and
  atomic JSON repositories. The executable command and dependency boundary is
  [`package.json`](../package.json).
- The simulator is authoritative and seeded. The normal legacy runtime is
  `runMatch` with identity `0.2.0 / legacy-five-zone-v1`, five-zone positions,
  global ruleset `0.2.0`, catalogue `1`, and schema-v2 match persistence.
  Normal `match` and `series` paths remain on this runtime.
- The additive grid runtime is entered only through explicit grid paths. Its
  identity is `0.3.0 / grid-3x3-v1 / ruleset 0.2.0 / catalogue 1`; it supports
  grid movement, flank/lateral policy behaviour, grid schema-v3 records,
  version-aware replay and factual reports. The core entry point is
  [`src/simulator/grid-runtime.ts`](../src/simulator/grid-runtime.ts).
- Provider-neutral agents live under [`src/agents/`](../src/agents/). DeepSeek
  is an adapter behind the agent interface; model output is schema-validated,
  bounded and fallible. Scripted and development-only paths do not need a
  provider.
- Events, persistence, replay and reporting are separate layers. Important
  boundaries are documented in [`docs/ARCHITECTURE.md`](ARCHITECTURE.md) and
  implemented under `src/events/`, `src/persistence/`, `src/replay/` and
  `src/reports/`.
- Opponents are now fixed, versioned local fixtures. The fixed-root loader and
  canonical suite are under [`src/opponents/`](../src/opponents/); canonical
  v1 fixture bytes are tracked under [`data/opponents/`](../data/opponents/).

## Implemented state

### Legacy prototype and AI loop

The original catalogue/build validation, seeded five-zone simulator, typed
events, text/ASCII replay, deterministic reports, DeepSeek design/policy/review
adapter, fallback behaviour, Bulwark scripted opponent, best-of-five series,
usage tracking and atomic match/series persistence are implemented. Begin at
[`src/app/run-match.ts`](../src/app/run-match.ts),
[`src/app/run-series.ts`](../src/app/run-series.ts),
[`src/simulator/`](../src/simulator/), and the relevant tests.

The component lifecycle mechanism and qualification registry are implemented,
but its balance/acceptance milestone is not closed. C2
(`component-impact-c2`) is the experimental default; AB2 is retained for
historical reproducibility and is permanently ineligible for default
promotion. See [`docs/ADR-002-component-damage-lifecycle.md`](ADR-002-component-damage-lifecycle.md),
the amendment, and [`src/simulator/component-qualification-registry.ts`](../src/simulator/component-qualification-registry.ts).

### Grid progression and bounded beta

The accepted 0.2C progression is implemented through the bounded beta surface:

- grid geometry, schema-v3 persistence/replay, runtime hardening, lateral/flank
  behaviour, version-aware reports/series contracts, single-match and adaptive
  series canaries, readiness evaluation, grapple coverage, governance and
  provenance hardening are present in source and tests;
- `match:grid:beta` is an explicit, acknowledged, local scripted single-match
  beta with fixed roots, immutable ten-file bundles, a suspension/kill-switch
  boundary and read-only replay via `replay:grid:beta`;
- GRID-BETA-001 and observation window A are present as controlled operational
  evidence. They are explicitly not balance, readiness, held-out, adaptation or
  public-play evidence.

The legacy default remains unchanged. No normal command silently selects grid,
there is no mixed-runtime series, and default grid activation has not occurred.
The latest current decision entries are D52-D60 in
[`docs/DECISIONS.md`](DECISIONS.md); the detailed implementation map is in
[`docs/ARCHITECTURE.md`](ARCHITECTURE.md).

### Milestone 0.2D opponent fixtures, runner and report — complete

Milestone 0.2D is complete through the accepted Phase 0–5 endpoints:

- **Phase 0 (D61):** ADR-004 governance is accepted for immutable,
  versioned, runtime-neutral fixtures and explicitly bounded local execution;
  the six conceptual archetypes are descriptive identities, not performance
  claims.
- **Phase 1 (D62-D63):** the strict v1 fixture schema, complete canonical
  checksum/serialization, nested exact-key hardening, deep immutability and
  secure fixed-root loader are implemented and tested.
- **Phase 2 (D64-D65):** the human-selected six fixture identities and exact
  canonical bytes/checksums are frozen and tracked for `bulwark`, `skirmisher`,
  `crusher`, `spinner`, `controller` and `generalist`. Legacy compatibility is
  supported for four and explicitly incompatible for `skirmisher` and
  `controller`.
- **Phase 3 (D66-D69):** normal legacy Bulwark input loads only through the
  canonical `bulwark.v1` fixture and migration equivalence is tested. The
  successor-v2 source baseline and dual-authority preflight preserve the
  legacy/default boundary, canonical Bulwark bytes and explicit grid-beta
  governance.
- **Phase 4 (D70-D71):** the development runner is legacy-only, loads all six
  fixtures, exposes the two incompatible members without execution, executes
  the four compatible fixtures in twelve ordered role-aware matchups, and
  repeats each matchup with independent complete execution graphs. It makes no
  provider calls, persists no report, accesses no evaluation evidence and has
  no package command.
- **Phase 5 (D72):** the immutable/versioned `OpponentSuiteReportV1` preserves
  and validates the complete run provenance and exact match records, emits
  canonical-order factual W/L/D aggregates, keeps incompatible fixtures
  explicit and non-executed, and provides deterministic machine/text output.

The accepted Phase 0–5 implementation is covered by the relevant fixture,
migration, successor-governance, opponent-suite and report tests. No later
0.2D phase is pending.

## 0.2B development protocol contract

D75/ADR-005 established the replacement-evidence governance boundary, and D76
accepted the historical versioned development contract
[`docs/PROTOCOL-0.2B-DEVELOPMENT-V1.md`](PROTOCOL-0.2B-DEVELOPMENT-V1.md).
It binds contract `component-lifecycle-development-v1` version `1`, checksum
`a3fd0afdd8c35350`, to the existing `component-lifecycle-v1` suite,
checksum `ffc11deb47e6049f`. The suite contains five members in canonical
order: three hard acceptance mirrors (guarded Bulwark, unguarded Bulwark and
representative light) and two required diagnostics (Glass Cannon mirror and
role-swapped Bulwark-versus-Glass Cannon). It uses the development partition
of `prototype-0.2-baseline-v1`, 80 seeds, forward-then-swapped role execution
for the asymmetric member and 480 simulations total.

The historical v1 contract freezes exact member/build/policy identities and
checksums, complete provenance and report bindings, fail-closed input/report
validation, the Stage 2 lifecycle gates and the Stage 3 whole-combat rules.
Stage 3 pools only the three hard members over 240 simulations. Diagnostics
remain factual coverage and contribute to no hard denominator or candidate
pass/fail. Final integrity is required and reported but has no accepted
numeric threshold.
No candidate is registered or executed by D76, and no fixture bytes or
simulator behavior changed.

D77 historically registered `component-impact-replacement-v1`, but D78
supersedes that acceptance claim after independent pre-execution review. The
candidate's `13/17` linear thresholds cannot change the guarded Bulwark's
critical-only impact-13 qualification from C2, so the candidate is known to
produce zero healthy-to-damaged transitions in that hard fixture and fails the
frozen Stage 2 gate before execution.

The candidate never executed and no persisted evidence depends on it. The
executable registry, match/report schema allow-lists and registration tests
are restored to the D76 C1/C2/AB2 surface exactly. The candidate is no longer
executable or accepted for protocol evaluation. C2 remains the default, C1 and
C2 checksums remain unchanged, and AB2 remains frozen and permanently
ineligible.

### 0.2B status and remaining authority gap

The healthy-to-damaged-to-disabled mechanism, versioned records, lifecycle
reports and qualification registry are implemented. C2
(`component-impact-c2`) remains the unchanged experimental runtime default and
is not an accepted final balance solution. AB2
(`component-impact-ab2`) passed its development lifecycle gates, but its one-
time held-out confirmation failed the strict representative-light terminal gate
at exactly `0.85`; D32 permanently sealed that result and made AB2 ineligible
for default promotion. The original held-out partition cannot validate another
candidate, and current source rejects held-out and `all` execution before seed
selection. The current development lifecycle suite remains an auditable
development contract whose selected C2 result is not a 0.2B acceptance.

Useful work remains possible without violating the evidence restrictions. D82
selected one bounded armour-band configuration for registration against the
accepted v2 protocol. D83 registered it, D84 records that it passes Stage 1
semantic/unit verification, and D85/D86 froze the corrected pre-execution V2
evaluation/report harness. D87 then executed the single frozen development
evaluation: S1 is `component-impact-armour-band-replacement-v1` /
`a5bc28b5d95e34c0`, Stage 1 is PASS, Stage 2 is PASS, and the complete report
has checksum `93ec18446d27a13f`. S1 remains dormant and is not promoted or
made the default. Stage 3 diagnostics remain frozen later whole-combat/balance
objectives and blockers. D88 historically identified the missing fresh-held-
out confirmation-contract blocker. D89 created
`component-lifecycle-fresh-heldout-v1`; D89.1 and D89.2 corrected it. The
current accepted contract is version `1`, checksum `c794b5072682ee4d`, with
full canonical-input SHA-256
`c794b5072682ee4d5db9ae19ad79c1cb5da4210f7fd7e43002b543efcdce08bd`.
The confirmation-contract governance blocker is resolved. No fresh held-out
bank, commitment or seed exists yet, and confirmation execution remains
unauthorised. The spent partition, AB2 result, grid-beta outcomes and 0.2D
factual reports cannot supply that evidence. D90 completed the initial
synthetic/mock-only executor implementation, but independent review found
four pre-custody gaps: a combined public/private API, false mid-member
progress, insufficient independent semantic validation and insufficient
focused-test coverage. D90.1 corrects those gaps; the executor manifest
checksum remains `b16c8a2955c57718`, and independent final pre-custody
acceptance is still pending in that historical D90.1 snapshot. D91 then
independently accepted the public pre-custody freeze and prepared the public
freeze, custodian handoff and non-executable preflight template. No fresh bank,
bank ID, commitment, attestation or seed exists; external custodian action is
the only next step and no private release or confirmation execution is
authorised.

ADR-005 and D81/v2 now govern the future replacement cycle. Together they
accept the four-stage evidence model (semantic/unit, development qualification,
required whole-combat factual reporting/objectives and one-time fresh held-out
confirmation), immutable candidate authority, bounded versioned multi-fixture
development evidence, predeclared metric categories and independent fresh
held-out custody. D76/v1 remains historical authority for its period; D81/v2
supersedes it for future candidates only as to Stage 3 authority
classification. D83 registered the D82-selected S1 identity and D84 verified
its Stage 1 semantics before development evaluation; those historical records
did not calculate or claim a Stage 2 result. D85/D86 then froze the V2
preflight/report boundary, and D87 supplied the accepted Stage 2 PASS and
complete development report without changing fixture or simulator behavior.
D88 historically identified the missing fresh-held-out confirmation-contract
blocker; D89 created the contract, and D89.1/D89.2 corrected it. The
confirmation-contract governance blocker is now resolved. No fresh held-out
bank, commitment or seed exists yet, and confirmation execution remains
unauthorised. D90 recorded the synthetic/mock-only executor implementation.
D90.1 removes the combined public/private API, makes callback progress
truthful, strengthens independent aggregate/Stage 2/Stage 3 semantic
validation and expands focused tests; the executor manifest checksum remains
`b16c8a2955c57718`. D91 independently accepted the public pre-custody freeze
and prepared the public handoff package without creating a bank or private
material. The exact next action is:

**Hand the independently accepted D91 public freeze/handoff package to an
independent custodian. The custodian privately creates and commits the fresh
80-seed bank under D89.2, retaining all seeds, ordering, entropy and HMAC
secret, and returns only the permitted public custody envelope and attestation.
No private seed material is released and no confirmation execution begins.**

D79 records the held-out-blind feasibility audit required by D78 in
[`docs/0.2B-CANDIDATE-FEASIBILITY.md`](0.2B-CANDIDATE-FEASIBILITY.md). The
armour-band family is Stage 2-feasible in permitted development evidence, but
AB2 is frozen/permanently ineligible and no exact replacement constants are
supported. The linear family is also not a defensible exact candidate from the
allowed evidence. Verdict B leaves exact constants underdetermined without
prohibited search or new frozen development execution. D26's guarded-fixture
integrity arithmetic also shows that qualification-only changes cannot create
destruction in that fixture; the pooled D76 Stage 3 vector for an eligible
candidate remains unestablished. D80 clarifies that historical development-only
C1/C2/AB2 benchmark results were permitted evidence; no new benchmark was run,
and no D31 quantitative held-out, spent held-out/`all`, 0.2D, grid
readiness/beta, operational or provider evidence was used for candidate tuning
or qualification conclusions. No candidate was proposed or executed.

### Current 0.2B authority: D81/v2 and the D82-D90 candidate cycle

D81 resolves the D26-D27 and D76 conflict by selecting model B. Milestone
0.2B is qualification/lifecycle acceptance, not general whole-combat balance
acceptance. Stage 2 remains the hard candidate-qualification boundary with all
D76 lifecycle, resistance, first-round, terminal-incidence, transition,
selection, mobility and component-dominance gates unchanged.

The successor
[`docs/PROTOCOL-0.2B-DEVELOPMENT-V2.md`](PROTOCOL-0.2B-DEVELOPMENT-V2.md) is
the future-candidate contract: `component-lifecycle-development-v2`, version
`2`, checksum `f92aece1c65d9134`. It inherits the exact D76 suite
`component-lifecycle-v1` checksum `ffc11deb47e6049f`, development execution and
provenance, and unchanged Stage 2 definitions. D76/v1 remains historical
authority for its period and is superseded only for future candidates and only
as to Stage 3 authority classification.

Stage 3 still computes and reports all unchanged pooled whole-combat metrics
over the 240 hard-member simulations, including their thresholds and factual
integrity/component categories. Under v2 those thresholds are required
diagnostics and whole-combat objectives, not independent qualification gates;
they may block a later broader combat/balance milestone. A complete factual,
provenance-valid Stage 3 report remains required before fresh held-out
confirmation, but an out-of-range Stage 3 objective alone does not reject an
otherwise Stage-2-passing qualification candidate.

Before fresh held-out confirmation, the candidate identity/configuration and
checksum, v2 identity/checksum, Stage 2 gates, Stage 3 report categories and
unchanged threshold comparisons, and ADR-005 independent held-out custody
rules must be frozen. C2 remains the experimental default and AB2 remains
frozen and permanently ineligible.

D82 records the bounded, held-out-blind selection in
[`docs/0.2B-ARMOUR-BAND-REPLACEMENT-SELECTION.md`](0.2B-ARMOUR-BAND-REPLACEMENT-SELECTION.md).
The selected proposal is
`component-impact-armour-band-replacement-v1`, model
`armour-band-component-impact`, checksum `a5bc28b5d95e34c0`, bound to V2
`component-lifecycle-development-v2` version `2`, checksum
`f92aece1c65d9134`. Its bands are exposed `17/20`, light `15/18`, protected
`13/15`, heavy `12/13`. It is materially distinct from AB2 on the encountered
heavy band and does not reproduce C2's guarded heavy predicate collapse, but
no Stage 2 gate was claimed to pass before execution. D83 registered it and D84
passed Stage 1 semantic/unit verification. D87 then recorded the single frozen
V2 development evaluation: Stage 2 PASS, 480 total simulations and 240 hard
simulations, with the complete report and diagnostics committed under
`docs/evidence/0.2b/`. S1 remains dormant and is not the default.

D83 registers `component-impact-armour-band-replacement-v1` with model
`armour-band-component-impact`, checksum `a5bc28b5d95e34c0`, and bands exposed
`17/20`, light `15/18`, protected `13/15`, heavy `12/13`. It binds the exact
V2 contract `component-lifecycle-development-v2`, version `2`, checksum
`f92aece1c65d9134`. C2 remains the explicit default, C1/C2/AB2 checksums are
unchanged, AB2 remains frozen/permanently ineligible, and unknown IDs still
fail closed. No benchmark, held-out, Stage 1 candidate evaluation, readiness,
beta, opponent-suite or provider execution occurred.

D84 records a PASS for Stage 1 semantic/unit verification of the registered
S1 identity against the exact V2 binding. Pure and isolated tests verify the
exact configuration and checksum, deep immutability, inclusive band
boundaries, all S1 critical/high threshold boundaries and precedence, the
frozen impact formula, qualification-before-selection, healthy-to-damaged-to-
disabled lifecycle, reinforced-drive guard behavior, complete reducer event
facts, match-record/factual-report schema acceptance, and replay consumption
of persisted facts. C1/C2/AB2 identities and checksums remain unchanged, C2
remains the explicit default, and unknown IDs fail closed. D87 is the accepted
development evaluation record; S1 remains dormant and is not the default.

D85 freezes the pre-execution V2 development evaluation/report harness. It
binds the exact V2 contract `component-lifecycle-development-v2`, version
`2`, checksum `f92aece1c65d9134`, the D81 suite/member identities and
checksums, development seed-bank identity/partition and exact simulation
totals, and explicit S1 identity/configuration/checksum. Invalid provenance,
partition, ordering, role, count and checksum input is rejected before the
executor; there is no C2 fallback and no held-out/`all` access.

The report is schema-versioned, deterministic, deeply immutable and
fail-closed, preserving exact per-member match records, factual audits,
provenance, member checksums and separate contract/report integrity statuses.
Stage 2 is computed only from the three hard members. Glass Cannon and the
asymmetric member remain factual diagnostics and cannot affect Stage 2
qualification. Required pooled 240-simulation Stage 3 comparisons, finite
integrity facts and exact 80-forward/80-swapped asymmetric coverage are
reported separately as non-qualifying diagnostics. The historical V1 runner
and report behaviour remains unchanged. No S1 match, development benchmark,
held-out/`all`, readiness, beta, opponent-suite or provider execution
occurred.

D86 records the independent pre-execution correction of that historical D85
source before any S1 evaluation. The corrected Stage 3 `anyFinishMethodRate`
uses the maximum individual destruction, immobilisation or judges rate and a
strict `<0.85` comparison. Component dominance is a hard-member factual
diagnostic over terminal disables: below 10 is `not-applicable`, at least 10
passes only at maximum category share `<=0.70`, and higher shares are
`out-of-range`; it remains non-qualifying and does not alter Stage 2.

D86 binds the exact ordered development seed sequence from
`data/seeds/benchmark-100-v1.json` to commitment `34bdc7c8a17efc3d`, bank
`prototype-0.2-baseline-v1`, and excludes held-out seeds from the report. It
also provides one canonical repository adapter that validates the exact V2
request, suite/checksum and competitor/member identities before seed access,
then uses only the development partition, explicit S1, canonical member order,
forward-then-swapped execution and existing benchmark/audit primitives. Mock
dependencies cover the adapter boundary; no real execution occurred. D85's
historical text is not rewritten. D87 is the accepted development evidence
record bound to this corrected harness.

D87's committed report revalidates with report checksum
`93ec18446d27a13f` and JSON file SHA-256
`0fef37b75708c9fb204b4557ad6d93962002b4b0c95d22edb71efb109f9951ef`.
It binds candidate `component-impact-armour-band-replacement-v1` /
`a5bc28b5d95e34c0`, protocol `component-lifecycle-development-v2` v2 /
`f92aece1c65d9134`, suite `component-lifecycle-v1` /
`ffc11deb47e6049f`, seed commitment `34bdc7c8a17efc3d`, and D87 commit
`77090e130f549022d52268b55bcc1218c0c75b01`. Contract/report integrity and all
Stage 2 gates are valid/pass. Stage 3 is diagnostic only: draw
`0.12083333333333333`, destruction `0.020833333333333332`, immobilisation
`0.125`, judges `0.8541666666666666`, any-finish-method
`0.8541666666666666`, average rounds `19.045833333333334`, and round-cap
incidence `0.8666666666666667` are out-of-range; component dominance is `0.5`
and pass. Final integrity is finite (A `105.4125`, B `105.79583333333333`,
difference `-0.38333333333333997`) and asymmetric coverage is 80 forward/80
swapped and pass. These remain authoritative whole-combat objectives and later
milestone blockers; they do not reverse Stage 2 PASS and are not tuning inputs.

D88 recorded the earlier fresh-held-out governance blocker. D89 accepted
`component-lifecycle-fresh-heldout-v1` version `1`; D89.1 corrected the Stage 2
and preflight/result semantics to checksum `f374481f64b99f01`; and D89.2
corrected the remaining incomplete-run contradiction to checksum
`c794b5072682ee4d`, full canonical-input SHA-256
`c794b5072682ee4d5db9ae19ad79c1cb5da4210f7fd7e43002b543efcdce08bd`.
D89.2 freezes separate complete and indeterminate public result variants:
complete PASS/FAIL retains exact 480/240 execution and complete aggregate
evidence, while post-begin INDETERMINATE exposes only bounded execution
progress and no partial combat aggregates. It also freezes exact nullable
progress rules, exact member/identity constants, variant integrity enums and
the per-variant report checksum rule. No held-out bank, bank ID, commitment or
seed exists; D89.2 creates no held-out material and does not authorize
confirmation execution.

D90 then recorded the implementation boundary in
[`src/bench/fresh-heldout-v1.ts`](../src/bench/fresh-heldout-v1.ts) and
[`src/bench/run-fresh-heldout-v1.ts`](../src/bench/run-fresh-heldout-v1.ts):
executor `component-lifecycle-fresh-heldout-executor-v1`, version `1`,
manifest checksum `b16c8a2955c57718`, exact public preflight, one-shot spent
session, complete/indeterminate aggregate builders and validators. D90.1
removes the combined public/private API, makes callback progress truthful,
strengthens independent aggregate/Stage 2/Stage 3 semantic validation and
expands focused tests; the manifest checksum remains unchanged. D90 tests and
D90.1 corrections use synthetic/mock member results and injected callbacks
only. No fresh bank, bank identity, commitment, attestation or fresh/historical
seed material, held-out material or confirmation execution exists or is
authorised, and S1 remains dormant/non-default. D91 later independently
accepted the public pre-custody freeze and prepared the public handoff package;
the exact next action is:

**Hand the independently accepted D91 public freeze/handoff package to an
independent custodian. The custodian privately creates and commits the fresh
80-seed bank under D89.2, retaining all seeds, ordering, entropy and HMAC
secret, and returns only the permitted public custody envelope and attestation.
No private seed material is released and no confirmation execution begins.**

### 0.2E status and current definition

The historical plan defines 0.2E as baseline-versus-redesign adaptation
evaluation with held-out confirmation, overfitting detection and confidence
reporting. D61, D73, D75-D82 leave it not started; the historical dependency
from 0.2D does not automatically authorize it, and the plan is not a
sufficient current implementation contract.

A concise current definition would be: a separately governed deterministic
evaluation that compares explicitly versioned baseline and redesign inputs,
uses development evidence only for development decisions, protects a fresh
held-out partition from the AI review context, detects development/held-out
regression and emits factual confidence/overfitting results. Its value is safe,
reproducible agent iteration, not ranking, public play or an automatic balance
verdict.

Prerequisites are a current component-qualification/baseline decision,
ADR-003-compatible fresh seed-bank custody and one-time held-out protocol,
explicit adaptation and confidence metrics, versioned baseline/redesign
identities, and a reviewed report/review boundary. D76 does not authorize 0.2E
implementation or evaluation; those require a separate 0.2E governance
decision and must preserve the 0.2B evidence boundary. Likely phases are
governance and metrics;
immutable baseline/redesign protocol; development-only comparison; fresh
held-out confirmation; and deterministic confidence/overfitting reporting.
Non-goals are gameplay or fixture changes, unreviewed provider/adaptation
calls, held-out exposure to an AI reviewer, grid opponent-suite execution,
balance/ranking conclusions, public tournament work and operational beta
expansion.

### Recommended ordering

0.2B remains unresolved at the candidate development-qualification and
evidence boundary. D83 registered the D82-selected S1 proposal, D84 passed
Stage 1 semantic/unit verification, D85/D86 froze the corrected V2
evaluation/report harness, D87 recorded accepted development evidence with
Stage 2 PASS, D88 recorded the governance blocker, D89-D89.2 accepted and
corrected the fresh-held-out confirmation contract v1, D90 recorded the
synthetic/mock-only executor implementation, and D90.1 corrected the review
gaps without changing the contract or manifest checksum. D91 independently
accepted the public pre-custody freeze and prepared the public handoff package.
No held-out bank, bank ID, commitment, attestation or seed exists, and no
private release or confirmation execution is authorised. The exactly one next
action is **hand the independently accepted D91 public freeze/handoff package
to an independent custodian. The custodian privately creates and commits the
fresh 80-seed bank under D89.2, retaining all seeds, ordering, entropy and HMAC
secret, and returns only the permitted public custody envelope and attestation.
No private seed material is released and no confirmation execution begins**.

Milestone 0.2D is closed. Any later opponent evaluation, adaptation or broader
runtime work requires a separately authorised task and must not be inferred
from the factual fixture, runner or report endpoints. General grid
opponent-suite execution is not authorised; grid combat balance, fairness, slot
advantage, performance and general opponent-suite behaviour are not established
by existing beta or legacy runner evidence. Ranking/public tournament work,
operational beta expansion and later milestones remain outside the current
authorization.

## Accepted future plans

- Preserve the closed 0.2D fixture, runner and report contracts. Any future
  evaluation or runtime expansion requires a new reviewed decision; the
  accepted 0.2D boundaries are in ADR-004, the frozen selection document and
  decisions D61-D84.
- Keep the grid beta explicitly selected and internal while gathering only
  governed evidence. Any broader grid use, default migration or public play
  requires a new review/decision; the existing beta approval is not such
  permission.
- Preserve versioned replay/persistence and the legacy path while later work
  considers adaptation, public replay, online competition and additional game
  formats. Those are roadmap items in [`FUTURE_BUILDS.md`](../FUTURE_BUILDS.md),
  not implementation authorization.

## Explicitly deferred or prohibited

- No default grid activation, silent runtime selection, automatic migration of
  legacy records, mixed-runtime series, public/ranked/tournament play,
  matchmaking, prizes or monetisation.
- No general grid cross-opponent matrix runner is authorized by ADR-004; the
  current 0.2D runner is legacy-only. The bounded grid beta is not a substitute
  for that runner.
- No provider calls, adaptation, learning between matches or new benchmark
  execution; no held-out/`all` access, AB2 optimization, or use of
  GRID-BETA-001-005 outcomes for fixture tuning or balance claims.
- The older public-roadmap features in `FUTURE_BUILDS.md` remain deferred until
  the deterministic local loop and its governance justify them.

## Important constraints

- Preserve the authoritative simulator/event log boundary: model prose,
  reviews, reports and renderers cannot alter combat facts.
- Keep user AI credentials outside project custody. `DEEPSEEK_API_KEY` is read
  from environment configuration only; secrets must not enter source, data,
  prompts, logs or commits. See [`docs/SECURITY.md`](SECURITY.md).
- Preserve explicit runtime identities, schema versions, immutable canonical
  fixtures, fixed filesystem roots, atomic publication and fail-closed
  validation. Source-governance changes require the reviewed successor
  baseline process described in decisions D66-D69.
- Do not tune from forbidden evidence or change a frozen fixture in place;
  semantic fixture changes require a new fixture version.
- Prefer the current source/tests over stale summaries. In particular, the
  latest D61-D82 decision entries and the code supersede older phase snapshots.

## Confirmed documentation discrepancies

These are recorded rather than silently reconciled:

- The top of [`README.md`](../README.md) still labels the project Prototype 0.1
  and says 0.2 is planned. Its body documents work through the earlier 0.2C
  governance stage, but not the current 0.2D D61-D81 work. The source and latest
  decision entries establish the newer implementation state.
- The 0.2D section in [`docs/PROTOTYPE-0.2-EXPERIMENTAL-PLAN.md`](PROTOTYPE-0.2-EXPERIMENTAL-PLAN.md)
  still describes only Phase 0/Phase 1 and says fixtures/runner are absent;
  D64-D81 and the source show six fixtures, Bulwark migration, successor v2,
  the Phase 4 runner and the Phase 5 report are present.
- [`docs/RULESET.md`](RULESET.md) retains the earlier v1 prose, including the
  old critical/component wording and binary component description. The running
  simulator and ADR-002 lifecycle/qualification documents are the more current
  implementation evidence.
- [`docs/RELEASE-CHECKLIST.md`](RELEASE-CHECKLIST.md) is a historical Prototype
  0.1 release checklist with old version/test-count claims; it is not a current
  release gate.
- `docs/tasks/ACTIVE.md` was missing at audit start. The existing
  [`docs/ACTIVE.md`](ACTIVE.md) is a legacy duplicate, so the requested
  `docs/tasks/ACTIVE.md` is now the canonical active-task file.
- `package.json` remains version `0.1.0` and intentionally has no package
  script for the Phase 4 opponent-suite CLI; this matches the current runner
  design but differs from the broader maturity implied by the roadmap.

## Audit verification

- D78 correction audit: AGENTS.md, docs/INDEX.md, D75-D77, ADR-005, the frozen
  D76 development protocol, relevant registry/schema source and focused tests
  were inspected without candidate, benchmark, held-out, `all`, readiness,
  beta, provider or opponent-suite execution. No fixture-byte, seed-bank or
  simulator-semantic files changed.
- D78 verification: focused registry/schema tests, `npm.cmd run check`,
  `npm.cmd run lint`, targeted documentation and source formatting, and
  `git diff --check` passed. The full Vitest suite was not run because it
  includes prohibited benchmark, readiness, beta and opponent-suite
  evaluation surfaces.
- D79 verification: the documentation/context review, `npm.cmd run check`,
  changed-document Prettier check and `git diff --check` passed. The required
  repository-wide lint command was run with 120-second and 300-second
  allowances but timed out without diagnostics. Repository-wide
  `format:check` reports only the pre-existing untouched `AGENTS.md` issue;
  all changed documents pass the targeted formatter check. No full tests or
  evaluation surface was invoked.
- D80 verification: `npm.cmd run check`, `npm.cmd run lint`, the changed-
  document Prettier check and `git diff --check` passed. No tests or evaluation
  surface was invoked.
- D81 verification: the focused authority review, v2 canonical checksum
  recomputation (`f92aece1c65d9134`), `npm.cmd run check`, `npm.cmd run lint`,
  changed-document Prettier check and `git diff --check` passed. No tests or
  evaluation surface was invoked.
- D82 verification: the bounded selection review and independent proposed
  configuration checksum recomputation (`a5bc28b5d95e34c0`) were completed;
  `npm.cmd run check`, `npm.cmd run lint`, changed-document Prettier check and
  `git diff --check` passed. Repository-wide `format:check` reports only the
  pre-existing untouched `AGENTS.md` issue. No candidate, benchmark,
  held-out, `all`, readiness, beta, opponent-suite or provider surface was
  invoked.
- D83 verification: focused registry/schema tests (4 files, 60 tests), the
  relevant non-evaluation regression subset (15 files, 160 tests),
  `npm.cmd run check`, `npm.cmd run lint`, targeted Prettier checks and
  `git diff --check` passed. The registered source object independently
  recomputes to `a5bc28b5d95e34c0`. No S1 execution, benchmark, held-out,
  `all`, readiness, beta, opponent-suite or provider surface was invoked.
- D84 verification: Stage 1 semantic/unit tests (42 tests) and the relevant
  non-evaluation regression subset (18 files, 283 tests, no type errors),
  `npm.cmd run check`, `npm.cmd run lint`, targeted Prettier checks and
  `git diff --check` passed. The registered source object independently
  recomputes to `a5bc28b5d95e34c0`. No S1 match, development benchmark,
  held-out, `all`, readiness, beta, opponent-suite or provider surface was
  invoked; no Stage 2 result was calculated or claimed.
- D86 verification: the corrected V2 harness/adapter and relevant ordinary
  non-evaluation regression subset passed 4 files and 86 tests with no type
  errors. `npm.cmd run check`, `npm.cmd run lint`, targeted Prettier checks and
  `git diff --check` passed. The development-only seed commitment independently
  recomputed to `34bdc7c8a17efc3d`; no S1 match, lifecycle-suite run,
  benchmark, held-out, `all`, readiness, beta, opponent-suite or provider
  surface was invoked.
- The earlier D76 documentation-only audit did not require the full test suite;
  its accepted 0.2D closure regression evidence remains historical
  implementation evidence.
- Closure audit relevant Phase 0-5 regression suite: 16 files, 158 tests
  passed, no type errors. The sandbox supplied a repository-local Git safety
  configuration to the test process so successor source-object checks could
  read the committed historical baseline; no source or test files changed.
- Previous Phase 5 full verification at the unchanged starting commit:
  177 files, 2,064 tests passed, no type errors; `npm.cmd run check` and
  `npm.cmd run lint` passed.
- Closure audit documentation formatting and context checks pass for changed
  files. Repository-wide `format:check` remains limited by the pre-existing
  untouched `AGENTS.md` style issue.
