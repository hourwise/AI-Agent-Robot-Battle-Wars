# Active Task

## D85 0.2B V2 development evaluation/report harness - complete

Audit date: 2026-08-09<br>
Starting commit: `14893788b16811c31767f594e90dca22e56ab63c`<br>
Branch: `agent/0.2b-v2-evaluation-harness`

## Scope and acceptance boundary

Prepare and freeze the V2 development evaluation/report harness required to
execute the explicitly selected candidate
`component-impact-armour-band-replacement-v1` under D81, without executing
the candidate or any development benchmark. Preserve V1 historical behaviour
and all closed 0.2D contracts.

The harness must bind the exact V2 protocol, suite, candidate, seed-bank
partition and expected simulation/member identities before execution; reject
invalid identity, provenance, ordering, partition or count input before seed
access; model Stage 2 from hard acceptance fixtures only; keep Glass Cannon
and asymmetric comparisons as separate factual Stage 3 diagnostics; and emit
a deterministic, immutable, fail-closed report with distinct contract/report
integrity, Stage 2 qualification and Stage 3 diagnostic statuses.

No candidate configuration, default, simulator semantics, fixture, seed,
protocol, benchmark, held-out/`all`, readiness, beta, opponent-suite,
provider, ranking, tuning, fairness or 0.2E work is in scope.

## Work completed

Added the V2-only `src/bench/lifecycle-v2-harness.ts` and public bench exports.
The frozen request binds the exact D81 contract, suite/member identities and
checksums, development seed-bank identity/partition, 80 seeds, 480 expected
simulations and explicit S1 configuration/checksum. Preflight rejects
malformed identity, provenance, candidate, partition, order, role, count and
checksum input before the injected executor; it rejects held-out/`all` before
seed selection and has no C2 fallback.

The immutable `schemaVersion: "2"` report preserves runtime, candidate,
member classifications, exact per-match records, audits, factual metrics and
per-member/final checksums. Stage 2 uses only the three hard members,
including hard-only component dominance; Glass Cannon and asymmetric
execution remain diagnostics. Stage 3 reports the required pooled 240-hard-
simulation objective comparisons, finite integrity facts and exact
80-forward/80-swapped coverage without qualification, ranking, tuning,
fairness or balance interpretation. The historical V1 runner/report remains
unchanged. Added eight synthetic, non-evaluation harness tests covering
identity/provenance fail-closed behavior, hard-only aggregation, diagnostic
separation, deterministic output, deep immutability and forbidden-surface
boundaries.

## Verification

Passed the focused V2 harness suite (8 tests), the relevant ordinary
non-evaluation regression subset (6 files, 123 tests), `npm.cmd run check`,
`npm.cmd run lint`, targeted Prettier checks and `git diff --check`. The full
repository suite was not run because it includes prohibited benchmark,
readiness, beta and opponent-suite evaluation surfaces. No S1 match,
development benchmark, held-out/`all`, readiness, beta, opponent-suite or
provider execution occurred.

## Remaining work and deviations

The exactly one next task is **execute the single frozen V2 development
evaluation of S1, assess all Stage 2 hard gates, and emit all required Stage 3
factual diagnostics, with no held-out execution**. No evaluation result exists
in this task. Do not begin that evaluation or 0.2E here.
