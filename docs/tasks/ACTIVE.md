# Active Task

## D88 0.2B S1 pre-held-out freeze audit and custody handoff package - complete

Audit date: 2026-08-09<br>
Starting commit: `77090e130f549022d52268b55bcc1218c0c75b01`<br>
Branch: `agent/0.2b-pre-heldout-freeze-audit`

## Scope and acceptance boundary

Perform the governance-only pre-held-out freeze audit for S1 and determine
whether the ADR-005 fresh-held-out custody/commitment handoff is eligible. Do
not generate, request, access, infer, reconstruct or execute fresh held-out
evidence. Do not invoke an evaluator, benchmark, lifecycle suite, held-out or
`all` path, readiness, beta, opponent suite, provider/grid evaluation or 0.2E.
Do not edit production source, tests, fixtures, seeds, candidate code,
thresholds or protocol implementation.

## Work completed

The committed D87 machine report was read directly and revalidated through
`validateV2DevelopmentReport()` with status `valid` and no errors. The JSON is
1,421,301 bytes with SHA-256
`0fef37b75708c9fb204b4557ad6d93962002b4b0c95d22edb71efb109f9951ef`; its
deterministic report checksum is `93ec18446d27a13f`. The committed 918-byte
human-readable report has SHA-256
`399832d4d1810afd4929c1ef917c9ef4c1311deca4cffea2b1e6ca1b22cec2d9` and is
byte-identical to pure renderer output.

Frozen identities are candidate
`component-impact-armour-band-replacement-v1` / `a5bc28b5d95e34c0`, model
`armour-band-component-impact`, armour factor `0.20`, minimum impact `0`,
bands `17/20`, `15/18`, `13/15`, `12/13`; protocol
`component-lifecycle-development-v2` v2 / `f92aece1c65d9134`; suite
`component-lifecycle-v1` / `ffc11deb47e6049f`; simulator `0.2.0`; ruleset
`0.2.0`; catalogue `1`; seed commitment `34bdc7c8a17efc3d`; and D87 commit
`77090e130f549022d52268b55bcc1218c0c75b01`.

D87 contains 480 total and 240 hard simulations. All five member identities,
canonical order, expected/actual counts and outcome/report checksums match.
Contract/report integrity is valid. Every Stage 2 member and suite gate is
PASS; D87 Stage 2 remains PASS.

Stage 3 facts are frozen without reinterpretation: draw
`0.12083333333333333`, destruction `0.020833333333333332`, immobilisation
`0.125`, judges `0.8541666666666666`, maximum single finish method
`0.8541666666666666`, average rounds `19.045833333333334`, and round-cap
incidence `0.8666666666666667` are out-of-range; component dominance is `0.5`
and pass. Final integrity is finite: A `105.4125`, B `105.79583333333333`,
difference `-0.38333333333333997`. Asymmetric coverage is 80 forward and 80
swapped and pass. Under D81/V2 these are required diagnostics/objectives, not
Stage 2 gates; they do not reverse D87 PASS and remain later whole-combat/
balance blockers. No tuning recommendation is made.

## D88 outcome

**BLOCKED.** ADR-005/D75 and D81/V2 freeze the candidate, development gates,
Stage 3 categories/threshold comparisons, custody firewall, one-time/spent
semantics and release principles, but do not freeze the fresh-held-out
confirmation contract's sample size, member/role coverage, held-out
denominators, exact pass/fail/indeterminate gate set/application, or complete
released aggregate report schema. The development counts cannot be silently
reused as held-out criteria. This is a material ambiguity, so no custody
package or held-out bank was created.

Custodian fields remain
`UNASSIGNED_BY_INDEPENDENT_CUSTODIAN`: opaque bank ID, partition schema
version, generation-protocol version, partition counts and role/member
identities, ordered-payload HMAC-SHA-256 commitment, and custodian attestation.

## Verification

The existing D87 report was validated and hashed without execution. Required
post-run checks: `npm.cmd run check`, `npm.cmd run lint`, targeted Prettier and
`git diff --check`.

## Remaining work and deviations

No fresh-held-out custody package exists because D88 is BLOCKED. The exact one
corrective governance task is: **define and accept the missing fresh-held-out
confirmation contract—sample size, member/role coverage, denominators, exact
pass/fail/indeterminate gates and released aggregate report schema—under
ADR-005/D81 authority, without generating or accessing held-out material.**
