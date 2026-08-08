# Active Task

## Milestone 0.2B replacement-candidate feasibility audit - complete

Audit date: 2026-08-08
Starting commit: `f97df0f00f0f19a59f52165088738bdd1a1e4697`
Branch: `agent/0.2b-candidate-feasibility-audit`

## Scope and acceptance boundary

Perform the held-out-blind documentation/analysis audit required by D78.
Compare only the already-supported `linear-component-impact` and
`armour-band-component-impact` families against the frozen D76 protocol,
historical development-only C1/C2/AB2 evidence, pre-held-out analytical
impact distributions and existing source semantics.

Choose exactly one verdict A/B/C/D. Do not register or execute a candidate,
invent constants, run the simulator or benchmark, use D31 quantitative
held-out outcomes, use 0.2D/grid/readiness/operational/provider evidence,
change D76, begin 0.2E or reopen 0.2D.

Create `docs/0.2B-CANDIDATE-FEASIBILITY.md`, record D79, and update the source
of truth, index and this task record. If the verdict is B, C or D, recommend
exactly one smallest next governance/design task. No candidate proposal is
accepted runtime configuration in this audit.

## Audit verdict

**B — the armour-band family is Stage 2-feasible, but exact replacement
constants are underdetermined without prohibited search or new frozen
development execution.**

AB2's permitted development-only result demonstrates lifecycle feasibility for
the armour-band family, but AB2 is frozen and permanently ineligible. The
linear family has supported semantics but no defensible exact replacement
configuration in the permitted evidence. D26 analytically proves that
qualification-only changes cannot create destruction in the guarded fixture's
one-damage/150-integrity/20-round arithmetic; the allowed evidence does not
establish the complete pooled Stage 3 vector for an eligible candidate.

## Work completed

- Compared exactly the linear and armour-band families against D76 Stage 2
  and Stage 3, distinguishing analytic proof, static estimates and future-run
  uncertainty.
- Checked the D26/D27 historical separation against ADR-005 and the later D76
  Stage 3 contract; the unresolved issue is recorded as an authority/feasibility
  boundary, not silently resolved by changing D76.
- Created [`docs/0.2B-CANDIDATE-FEASIBILITY.md`](../0.2B-CANDIDATE-FEASIBILITY.md)
  and recorded D79.
- Registered or executed no candidate and selected no constants.

## Exactly one next task

**Accept one governance decision or ADR amendment resolving whether the D76
Stage 3 whole-combat rules are hard gates for qualification-only 0.2B
candidate acceptance, before any replacement candidate is registered or
executed.**

This must preserve D76, simulator semantics, fixture bytes and seed-bank
custody until accepted. It must not use the spent held-out partition, begin
0.2E or reopen 0.2D.

## Verification

`npm.cmd run check` passed. `npm.cmd run lint` was run twice (120-second and
300-second allowances) and timed out without diagnostics, so lint is recorded
as incomplete rather than passed. The changed-document Prettier check and
`git diff --check` passed. Repository-wide `npm.cmd run format:check` reports
only the pre-existing untouched `AGENTS.md` formatting issue; all changed
documents pass the targeted formatter check. No full tests or evaluation runs
are required because this audit changes documentation only and does not invoke
any evaluation surface.

## Remaining work outside this audit

- 0.2B qualification/balance acceptance remains unresolved; no candidate is
  registered for evaluation and no constants are selected.
- The spent held-out partition cannot validate another candidate; AB2 remains
  permanently ineligible and C2 remains the unchanged experimental default.
- General grid opponent-suite execution, later evaluation, ranking/public
  tournament work, operational beta expansion and 0.2E remain outside scope
  and unauthorised.

## Deviations and issues

No source, test, fixture, seed, simulator, runtime, protocol or package-command
changes were made. No candidate, benchmark, held-out, `all`, readiness, beta,
opponent-suite or provider execution was performed. The only unresolved check
is the repository-wide lint timeout; no lint diagnostic was emitted.
