# Active Task

## D87 0.2B S1 V2 development evaluation - complete

Audit date: 2026-08-09<br>
Starting commit: `ec1dc50f457d8e33e7fe5853df7bfb14a72f62b3`<br>
Branch: `agent/0.2b-s1-v2-development-evaluation`

## Scope and acceptance boundary

Execute the single frozen V2 development evaluation of S1 under the accepted
protocol. No held-out execution, tuning, threshold change, fixture/seed/
protocol change, source change, or historical lifecycle CLI execution was
authorised.

## Work completed

The canonical adapter was invoked exactly once with the default frozen
request. The complete validated report is persisted byte-for-byte at
`docs/evidence/0.2b/s1-v2-development-report.json`; the human-readable render
is at `docs/evidence/0.2b/s1-v2-development-report.txt`.

Report checksum: `93ec18446d27a13f`. Contract and report integrity are valid.
The report records 480 simulations: 240 hard, 80 guarded, 80 unguarded, 80
representative-light, 80 Glass diagnostic, and 80 forward plus 80 swapped
asymmetric diagnostic simulations. Stage 2 is PASS. Stage 3 is reported as
diagnostic and does not alter qualification.

All Stage 2 member and suite gates passed. Hard metrics were: guarded 61
qualifying hits, 33 healthy-to-damaged transitions, 26 resisted transitions,
0.025 terminal-disable incidence; unguarded 60, 54, 0, 0.075 respectively;
representative-light 207, 151, 0 resisted transitions, 0.5875
terminal-disable incidence, and 0 first-round terminal disables. The hard-suite
damaged-to-disabled count was 64 and component-terminal dominance was 0.5
(32 mobility, 32 weapon, 0 utility).

Stage 3 hard-only diagnostics over 240 simulations were: draw rate
0.1208333333 (out-of-range), destruction rate 0.0208333333 (out-of-range),
immobilisation rate 0.125 (out-of-range), judges rate 0.8541666667
(out-of-range), any-finish-method rate 0.8541666667 (out-of-range), average
rounds 19.0458333333 (out-of-range), round-cap incidence 0.8666666667
(out-of-range), and component dominance 0.5 (pass). Final integrity was
finite: average A 105.4125, average B 105.7958333333, difference
-0.3833333333. Asymmetric coverage passed exactly at 80 forward and 80
swapped simulations.

Glass diagnostic facts: 80 simulations, outcome checksum
`b45c830a22c3b53a`, report checksum `64f0e226837fa6ed`, destruction 0.7125,
immobilisation 0.2375, judges 0.05, terminal-disable incidence 0.7125,
average rounds 7.925, 68 disabled transitions, and 36 mobility / 32 weapon /
0 utility disables. Asymmetric diagnostic facts: 160 simulations, outcome
checksum `49d658b194df3ef6`, report checksum `f54280d32b41ad58`, 79 fighter-A
wins, 81 fighter-B wins, 0 draws, destruction 0.7375, immobilisation 0.2375,
judges 0.025, terminal-disable incidence 0.74375, average rounds 8.95625,
133 disabled transitions, and 73 mobility / 60 weapon / 0 utility disables;
forward and swapped coverage both passed at 80.

Member outcome/report checksums: guarded
`959160d769826109` / `7840763ce58ed873`; unguarded
`605602a1b7b88fa1` / `882ea61e6fdb9368`; representative-light
`604a3a4741ea4c45` / `781ea466043fed0e`; Glass
`b45c830a22c3b53a` / `64f0e226837fa6ed`; asymmetric
`49d658b194df3ef6` / `f54280d32b41ad58`.

## Verification

The evaluation report was validated before serialization and rendering.
Post-run checks: `npm.cmd run check`, `npm.cmd run lint`, targeted Prettier on
the changed evidence/docs, and `git diff --check`. No held-out execution or
source change occurred after the result existed.

## Remaining work and deviations

D84 remains PASS. D87 records Stage 2 PASS but does not promote S1 to the
default. The exact next task is: perform the independent pre-held-out freeze
audit of S1, V2 and the accepted development report, and prepare the ADR-005
fresh held-out custody/commitment package without generating or accessing
held-out evidence.
