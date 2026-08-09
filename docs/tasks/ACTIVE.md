# Active Task

## D82 0.2B armour-band replacement-candidate design/selection - complete

Audit date: 2026-08-09<br>
Starting commit: `dd6d9ae58fe5f1e063aa27114332f2a565343fda`<br>
Branch: `agent/0.2b-armour-band-candidate-selection`

## Scope and acceptance boundary

Perform the bounded, held-out-blind armour-band replacement-candidate
design/selection required by D81. A candidate may be selected and documented,
but it must not be registered or executed.

Use only historical development-only C1/C2/AB2 evidence, pre-held-out
analytical impact distributions, accepted armour-band design ranges and the
existing qualification semantics/source. D31/D32 may establish only that AB2
is rejected, frozen and permanently ineligible and that the original held-out
partition is spent. Do not run a simulator or benchmark and do not use
quantitative held-out, 0.2D, readiness/beta, operational or provider evidence.

Use only the existing `armour-band-component-impact` model with factor `0.20`,
minimum impact `0`, exposed `0-9`, light `10-24`, protected `25-49` and heavy
`50+` bands. Preserve qualification-before-selection, critical-first reason
precedence and existing lifecycle/guard semantics.

Declare at most three exact configurations. Explain each design rationale
before comparing it analytically against the three V2 hard fixtures. Treat
static reclassification as analysis, not simulator evidence; do not predict
changed stateful outcomes. Reject AB2 laundering, semantic equivalents and
any option already known to fail a V2 Stage 2 gate.

Choose exactly one outcome: select one defensible candidate for later
registration, or document the smallest blocker if none is defensibly
selectable. Do not begin registration, execution, 0.2E, or any later task.

## Work completed

Recorded D82 Decision A after declaring three exact in-envelope configurations
before comparison. Selected S1 for later registration only:
`component-impact-armour-band-replacement-v1`,
`armour-band-component-impact`, bands `17/20`, `15/18`, `13/15`, `12/13` in
exposed/light/protected/heavy order, configuration checksum
`a5bc28b5d95e34c0`, bound to V2 `component-lifecycle-development-v2` version
`2`, checksum `f92aece1c65d9134`.

The selection is materially distinct from AB2 on the encountered heavy band
and does not reproduce C2's guarded heavy predicate collapse. It is not
registered, accepted, passed, defaulted or executable. C2 remains default and
AB2 remains frozen/permanently ineligible. Added
`docs/0.2B-ARMOUR-BAND-REPLACEMENT-SELECTION.md` and updated the decision,
source-of-truth and index routing documents without changing source, tests,
fixtures, seeds, protocol implementation, registry or schemas.

## Verification

Passed `npm.cmd run check` and `npm.cmd run lint`. Changed-document Prettier
check and `git diff --check` passed. Repository-wide `npm.cmd run
format:check` was also run; it reports only the pre-existing untouched
`AGENTS.md` formatting issue, while all changed documents pass Prettier. No
tests, benchmark, held-out, `all`, readiness, beta, opponent-suite or provider
surface was invoked.

## Remaining work and deviations

The exactly one next task is **register the selected immutable candidate
against V2 without benchmark execution**. Do not begin registration in this
task. Preserve D81/V2 authority, closed 0.2D, C2 default and AB2 permanent
ineligibility. No candidate execution, benchmark, held-out/`all`, readiness,
beta, opponent-suite, provider or 0.2E work is authorized.
