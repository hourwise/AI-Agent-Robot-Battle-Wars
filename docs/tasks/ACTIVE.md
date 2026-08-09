# Active Task

## D86 0.2B V2 harness correction and canonical execution freeze - complete

Audit date: 2026-08-09<br>
Starting commit: `45b96f6b1fbc62cda20fe43fcfd23e536ff3fa66`<br>
Branch: `agent/0.2b-v2-harness-correction`

## Scope and acceptance boundary

Correct the independently reviewed D85 V2 harness before any S1
development execution. Preserve D84 PASS, D85 historical source, the
accepted V2 contract, candidate constants, Stage 2/3 thresholds, fixture
bytes, seed data, simulator semantics, V1 behavior and all evidence
boundaries.

Correct the Stage 3 maximum-single-finish-method calculation, below-10
component-dominance classification and canonical development-seed
provenance. Add one canonical repository execution adapter/entry point that
validates before seed access and is capable of the later real V2 execution,
but do not invoke it against real development seeds in this task.

No S1 match, lifecycle suite, benchmark, held-out/`all`, readiness, beta,
opponent-suite or provider execution is permitted.

## Work completed

Corrected the D85 harness before execution. Stage 3 now reports the maximum
individual destruction/immobilisation/judges rate with a strict `<0.85`
comparison. Component dominance is a factual hard-member diagnostic using the
terminal-disable denominator: below 10 is `not-applicable`, at least 10 passes
only at maximum share `<=0.70`, and higher shares are `out-of-range`. These
diagnostics remain non-qualifying and do not alter the Stage 2 qualification
calculation.

The ordered 80-seed development sequence from
`data/seeds/benchmark-100-v1.json` is now committed as
`34bdc7c8a17efc3d`, bound to `prototype-0.2-baseline-v1`; the report exposes
the commitment and never includes held-out seeds. A canonical repository
adapter validates the request before seed access, verifies the exact V2 suite,
competitor/member identities, development-only seed sequence, explicit S1,
canonical five-member order and forward-then-swapped execution shape, then
uses the existing benchmark/audit primitives. The adapter was tested only with
mock execution dependencies and was not invoked against real development
seeds.

D84 remains PASS. D85 is preserved as historical source, but its pre-execution
freeze is superseded by this corrected D86 source pending independent review.
No S1 match, candidate result, lifecycle-suite run, benchmark, held-out/`all`,
readiness, beta, opponent-suite or provider execution occurred.

## Verification

The focused corrected harness/adapter suite, relevant ordinary non-evaluation
regressions, `npm.cmd run check`, `npm.cmd run lint`, targeted Prettier and
`git diff --check` were run. No prohibited evaluation surface was invoked.

## Remaining work and deviations

D84 remains PASS. D85 remains historical and is not accepted as the corrected
execution freeze. The corrected D86 source is proposed for freeze pending
independent review. After that review, the exactly one next task is the single
frozen V2 development evaluation of S1, without held-out execution.
