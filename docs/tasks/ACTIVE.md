# Active Task

## D83 0.2B armour-band candidate registration - complete

Audit date: 2026-08-09<br>
Starting commit: `7a52cc60d3001f692470f61c9588b2a013b88493`<br>
Branch: `agent/0.2b-armour-band-candidate-registration`

## Scope and acceptance boundary

Register exactly the D82-selected immutable candidate
`component-impact-armour-band-replacement-v1` against the accepted V2
protocol. Do not execute it. Preserve the existing qualification registry
architecture, C1/C2/AB2 configuration bytes and checksums, C2 default, AB2
historical/ineligible status and all closed 0.2D contracts.

The exact model/configuration is `armour-band-component-impact`, factor `0.20`,
minimum impact `0`, bands exposed `0-9` at `17/20`, light `10-24` at `15/18`,
protected `25-49` at `13/15`, and heavy `50+` at `12/13`. The registered-source
checksum must independently recompute to `a5bc28b5d95e34c0`.

Bind the candidate to `component-lifecycle-development-v2`, version `2`,
checksum `f92aece1c65d9134`. The candidate must be deeply immutable, resolve
only by explicit ID and remain dormant by default. Update only qualification
ID/metadata allow-lists needed for future explicit S1 records while preserving
historical compatibility and fail-closed unknown IDs.

No simulator, reducer, damage, lifecycle, fixture, seed, protocol, runtime
default, benchmark, held-out/`all`, readiness, beta, opponent-suite, provider,
Stage 3 or 0.2E work is in scope.

## Work completed

Registered the exact D82-selected S1 candidate with model
`armour-band-component-impact`, checksum `a5bc28b5d95e34c0`, and V2 binding
`component-lifecycle-development-v2` version `2`, checksum
`f92aece1c65d9134`. Added only the necessary immutable registry entry and
qualification-ID/metadata allow-list support for match records and factual
reports. Added focused tests for the exact configuration, checksum, deep
immutability, band boundaries, registry identity/default behavior and schema
compatibility. C1/C2/AB2 configuration bytes and checksums remain unchanged;
C2 remains default and AB2 remains frozen/permanently ineligible. S1 was not
executed or evaluated.

## Verification

Passed focused registry/schema tests (4 files, 60 tests), the relevant
non-evaluation regression subset (15 files, 160 tests), `npm.cmd run check`,
`npm.cmd run lint`, targeted Prettier checks and `git diff --check`.
Independently recomputed the S1 checksum from the registered source object as
`a5bc28b5d95e34c0`. The full repository test suite was not run because it
contains prohibited benchmark/readiness/beta/opponent-suite evaluation
surfaces. No candidate, benchmark, held-out, `all`, readiness, beta,
opponent-suite or provider execution occurred.

## Remaining work and deviations

The exactly one next task is **perform Stage 1 semantic/unit verification of
the registered S1 candidate against V2, without development benchmark
execution**. Do not begin Stage 1 in this task. No deviations from the
registration boundary were made.
