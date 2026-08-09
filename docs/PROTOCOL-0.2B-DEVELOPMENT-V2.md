# 0.2B Development Fixture and Protocol Contract v2

**Status:** Accepted by D81  
**Contract ID:** `component-lifecycle-development-v2`  
**Contract version:** `2`  
**Contract checksum:** `f92aece1c65d9134`  
**Supersedes for future candidates:** `component-lifecycle-development-v1`
version `1`, checksum `a3fd0afdd8c35350`

## Purpose and scope

This is the successor documentation contract for the qualification-only
0.2B replacement cycle. It resolves the D26-D27 and D76 authority conflict by
assigning different authority to the two development stages:

1. **Stage 2 is qualification acceptance.** Its lifecycle hard gates determine
   whether a candidate has acceptable component qualification and lifecycle
   behavior for the named development suite.
2. **Stage 3 is required factual reporting and whole-combat objective
   evidence.** Its metric categories, denominators and thresholds are
   unchanged from D76, must be computed and reported, and remain available to
   block a later whole-combat/balance milestone. They do not independently
   reject an otherwise Stage-2-passing qualification candidate.

This contract does not register a candidate, select constants, create fixture
bytes, change seeds, alter simulator semantics, execute a benchmark, open a
held-out or `all` partition, or begin 0.2E. It does not reinterpret historical
D76/v1 runs or promote C2 or AB2.

The distinction follows causal responsibility. Component qualification can
control qualification events and component lifecycle transitions. It cannot
repair raw integrity damage, armour absorption, judge scoring or the engine's
round cap without expanding 0.2B beyond qualification-only scope. No Stage 3
threshold is discarded, relaxed, tightened or silently rewritten by this
contract.

## Authority relationship

D76/v1 remains the historical authority for any run conducted under
`component-lifecycle-development-v1`. Its reports and decisions remain
historical records and are not migrated or reclassified retroactively.

D81 accepts this v2 classification for future candidates. V2 inherits the
exact D76 suite, fixture/member identities, development partition, execution
order, provenance requirements and Stage 2 definitions. Only the authority
classification of the unchanged Stage 3 outcome rules changes: they are
required factual diagnostics and whole-combat objectives rather than
qualification pass/fail gates.

ADR-005/D75 remains the governing evidence protocol. V2 supplies the frozen
development contract required by that ADR; it does not open held-out custody,
replace the independent custodian, or authorize confirmation. Stage 4 remains
a one-time fresh held-out confirmation of a candidate and the already-frozen
applicable gates.

## Fixed suite and execution inheritance

The exact suite authority remains the committed
`data/bench-fixtures/component-lifecycle-v1/suite.json` with:

| Field                    | Frozen value                |
| ------------------------ | --------------------------- |
| `suiteId`                | `component-lifecycle-v1`    |
| suite schema version     | `1`                         |
| simulator version        | `0.2.0`                     |
| ruleset version          | `0.2.0`                     |
| catalogue version        | `1`                         |
| seed bank                | `prototype-0.2-baseline-v1` |
| seed partition           | `development`               |
| development seed count   | `80`                        |
| canonical suite checksum | `ffc11deb47e6049f`          |

The suite contains exactly the five D76 members in this order:

| Order | Member identity                                      | Classification  | Roles | Simulations | Member checksum    |
| ----: | ---------------------------------------------------- | --------------- | ----: | ----------: | ------------------ |
|     1 | `component-lifecycle-v1/bulwark-guarded-mirror`      | hard acceptance |     1 |          80 | `a713b1e15f5730eb` |
|     2 | `component-lifecycle-v1/bulwark-unguarded-mirror`    | hard acceptance |     1 |          80 | `2ad826660516ea92` |
|     3 | `component-lifecycle-v1/representative-light-mirror` | hard acceptance |     1 |          80 | `969b24090087c25b` |
|     4 | `component-lifecycle-v1/glass-cannon-mirror`         | diagnostic      |     1 |          80 | `fbb565ffd1008562` |
|     5 | `component-lifecycle-v1/bulwark-vs-glass-cannon`     | diagnostic      |     2 |         160 | `0290f77353a407f4` |

The exact competitor/build/policy checksums are inherited without change:

| Competitor             | Build checksum     | Policy checksum    | Competitor checksum |
| ---------------------- | ------------------ | ------------------ | ------------------- |
| `bulwark-guarded`      | `a53ba7f9351c3c92` | `b4c070a419938243` | `c3b13789a04a967d`  |
| `bulwark-unguarded`    | `931a60b28c779017` | `b4c070a419938243` | `d20dc18ebad067bf`  |
| `representative-light` | `d8f391151c42d530` | `5adca6cc0409793d` | `8b61bb6fec24703c`  |
| `glass-cannon`         | `f35a3f8ba23a5d17` | `10dc5a23ea49a7d6` | `744f0e6544a6efa6`  |

The four mirror members execute once per development seed. The asymmetric
member executes all forward assignments, then all swapped assignments, once
per seed, for 480 simulations total. Report construction preserves the exact
member order, seed order and forward-before-swapped ordering. Every run binds
the v2 contract ID/version/checksum, suite identity/checksum, simulator/
ruleset/catalogue versions, development bank/partition, candidate identity and
complete configuration checksum, role assignments, expected counts, exact
match facts, report/gate facts and final checksums.

Reject before simulation any mismatch in contract, suite, member, candidate,
partition, role assignment, execution order, count or checksum. A semantic,
provenance, validation or report-integrity error fails the run; no partial or
fabricated result is accepted. V2 never accepts held-out or `all`.

## Canonical v2 identity and checksum

The following object is the complete checksum input. It is serialized by the
repository's recursive sorted-key canonical JSON function, preserving array
order, and hashed with SHA-256. The first 16 hexadecimal characters are the
v2 contract checksum `f92aece1c65d9134`. The checksum is not included in its
own input.

```json
{
  "contractId": "component-lifecycle-development-v2",
  "contractVersion": "2",
  "supersedes": {
    "contractId": "component-lifecycle-development-v1",
    "contractVersion": "1",
    "contractChecksum": "a3fd0afdd8c35350"
  },
  "suite": {
    "suiteId": "component-lifecycle-v1",
    "suiteSchemaVersion": "1",
    "suiteChecksum": "ffc11deb47e6049f",
    "simulatorVersion": "0.2.0",
    "rulesetVersion": "0.2.0",
    "catalogueVersion": "1",
    "seedPartition": "development"
  },
  "competitors": {
    "bulwark-guarded": {
      "buildChecksum": "a53ba7f9351c3c92",
      "policyChecksum": "b4c070a419938243",
      "competitorChecksum": "c3b13789a04a967d"
    },
    "bulwark-unguarded": {
      "buildChecksum": "931a60b28c779017",
      "policyChecksum": "b4c070a419938243",
      "competitorChecksum": "d20dc18ebad067bf"
    },
    "representative-light": {
      "buildChecksum": "d8f391151c42d530",
      "policyChecksum": "5adca6cc0409793d",
      "competitorChecksum": "8b61bb6fec24703c"
    },
    "glass-cannon": {
      "buildChecksum": "f35a3f8ba23a5d17",
      "policyChecksum": "10dc5a23ea49a7d6",
      "competitorChecksum": "744f0e6544a6efa6"
    }
  },
  "members": [
    {
      "memberId": "bulwark-guarded-mirror",
      "memberVersion": "1",
      "memberSpecChecksum": "a713b1e15f5730eb",
      "classification": "hard-acceptance",
      "sourceClassification": "hard",
      "roleAssignments": 1,
      "simulations": 80
    },
    {
      "memberId": "bulwark-unguarded-mirror",
      "memberVersion": "1",
      "memberSpecChecksum": "2ad826660516ea92",
      "classification": "hard-acceptance",
      "sourceClassification": "hard",
      "roleAssignments": 1,
      "simulations": 80
    },
    {
      "memberId": "representative-light-mirror",
      "memberVersion": "1",
      "memberSpecChecksum": "969b24090087c25b",
      "classification": "hard-acceptance",
      "sourceClassification": "hard",
      "roleAssignments": 1,
      "simulations": 80
    },
    {
      "memberId": "glass-cannon-mirror",
      "memberVersion": "1",
      "memberSpecChecksum": "fbb565ffd1008562",
      "classification": "diagnostic",
      "sourceClassification": "diagnostic-extreme",
      "roleAssignments": 1,
      "simulations": 80
    },
    {
      "memberId": "bulwark-vs-glass-cannon",
      "memberVersion": "1",
      "memberSpecChecksum": "0290f77353a407f4",
      "classification": "diagnostic",
      "sourceClassification": "diagnostic",
      "roleAssignments": 2,
      "simulations": 160
    }
  ],
  "development": {
    "seedBankId": "prototype-0.2-baseline-v1",
    "partition": "development",
    "seedCount": 80,
    "executionOrder": [
      "bulwark-guarded-mirror",
      "bulwark-unguarded-mirror",
      "representative-light-mirror",
      "glass-cannon-mirror",
      "bulwark-vs-glass-cannon"
    ],
    "totalSimulations": 480,
    "roleSwap": "forward-all-seeds-then-swapped-all-seeds"
  },
  "qualificationBinding": "registered-candidate-id-and-complete-configuration-checksum",
  "stage2": {
    "rateDenominator": "member.totalSimulations",
    "hardGates": {
      "qualifying-hits-positive": ">0 totalQualifyingHits",
      "healthy-to-damaged-positive": ">0 totalDamagedTransitions",
      "first-round-immobilisation": "<0.132 firstRoundImmobilisationRate",
      "terminal-disable-incidence": "<0.85 matchesWithAnyDisable",
      "valid-lifecycle-transitions": "0 invalid transition audit errors",
      "qualification-factual-completeness": "0 missing selected-qualification facts",
      "guard-event-semantics": "0 invalid guard transition errors",
      "non-qualifying-selection": "0 component selections linked to non-qualifying hits",
      "damaged-mobility-does-not-end": "0 immobilisations without disabled mobility",
      "disabled-mobility-ends": "every mobility disable occurs in ending round"
    },
    "specialGates": {
      "bulwark-guarded-mirror": ">0 resisted transitions",
      "bulwark-unguarded-mirror": "=0 resisted transitions",
      "representative-light-mirror": "<0.25 firstRoundTerminalDisableRate"
    },
    "suiteGates": {
      "damaged-to-disabled-positive": ">0 damaged-to-disabled transitions across hard members",
      "component-terminal-dominance": "hard-only denominator >=10 and max category share <=0.70; below 10 investigate/not-applicable"
    }
  },
  "stage3": {
    "aggregateScope": "hard-members-only",
    "hardSimulationDenominator": 240,
    "diagnosticsExcluded": true,
    "classification": {
      "qualificationAcceptance": "stage2-only",
      "stage3CandidateGate": false,
      "reporting": "required-factual-diagnostics",
      "laterMilestoneUse": "whole-combat-balance-objective-and-later-milestone-blocker"
    },
    "rules": {
      "drawRate": "<=0.10 pooled hard-member rate",
      "destructionRate": ">=0.10 pooled hard-member rate",
      "immobilisationRate": ">=0.40 and <=0.75 pooled hard-member rate",
      "judgesRate": "<0.45 pooled hard-member rate",
      "anyFinishMethodRate": "<0.85 pooled hard-member rate",
      "averageRounds": ">=4.0 and <=12.0 pooled hard-member mean",
      "roundCapIncidence": "<=0.10 pooled hard-member rate",
      "componentDominance": "denominator >=10 and max category share <=0.70; below 10 investigate/not-applicable"
    },
    "finalIntegrity": "finite factual values required; diagnostic-only; no numeric acceptance threshold",
    "asymmetricDiagnostic": "160 simulations; both role assignments; factual outcomes/checksums required; excluded from hard aggregates"
  }
}
```

## Stage 2 qualification acceptance

Stage 2 is unchanged from D76/v1. Every hard member must satisfy:

- positive `totalQualifyingHits`;
- positive `totalDamagedTransitions`;
- `firstRoundImmobilisationRate < 0.132`;
- `matchesWithAnyDisable < 0.85`;
- zero invalid lifecycle transitions, including zero healthy-to-disabled;
- zero missing qualification facts;
- zero invalid guard transition errors;
- zero component selections linked to non-qualifying hits;
- zero immobilisations without disabled mobility; and
- every mobility disable occurs in the ending round.

The guarded Bulwark mirror must have positive resisted transitions, the
unguarded mirror must have exactly zero resisted transitions, and the
representative-light mirror must have
`firstRoundTerminalDisableRate < 0.25`.

Across hard members, damaged-to-disabled transitions must be positive and the
component-terminal dominance rule remains exactly as specified above. These
are qualification/lifecycle gates, not general balance claims.

An otherwise Stage-2-passing candidate may not advance toward fresh held-out
confirmation without passing ordinary Stage 1 semantic/unit verification and
without a complete, valid v2 development report with all required provenance,
replay, factual and Stage 3 metric records. Report-integrity failures remain
blocking contract failures. A Stage 3 outcome threshold being outside its
unchanged objective range is not, by itself, a Stage 2 or v2 qualification
failure.

## Stage 3 required diagnostics and objectives

Stage 3 still computes and reports the three hard-member pooled facts over 240
simulations and preserves each member's report. The unchanged thresholds are
reported as factual comparisons:

| Metric                 | Unchanged D76 threshold                  | V2 authority                                            |
| ---------------------- | ---------------------------------------- | ------------------------------------------------------- |
| Draw rate              | `<=0.10`                                 | required diagnostic/objective; not a qualification gate |
| Destruction rate       | `>=0.10`                                 | required diagnostic/objective; not a qualification gate |
| Immobilisation rate    | `>=0.40` and `<=0.75`                    | required diagnostic/objective; not a qualification gate |
| Judges rate            | `<0.45`                                  | required diagnostic/objective; not a qualification gate |
| Any finish method rate | `<0.85`                                  | required diagnostic/objective; not a qualification gate |
| Average rounds         | `>=4.0` and `<=12.0`                     | required diagnostic/objective; not a qualification gate |
| Round-cap incidence    | `<=0.10`                                 | required diagnostic/objective; not a qualification gate |
| Component dominance    | `<=0.70` when denominator is at least 10 | required diagnostic/objective; not a qualification gate |

Final integrity values remain required finite facts with no numeric acceptance
threshold. Transition counts, resisted transitions, terminal-disable mix,
damaged-state persistence, qualification incidence, resistance rate,
critical-hit rate and other existing metrics remain factual diagnostics.
The Glass Cannon and role-swapped asymmetric members remain required
diagnostics and contribute to no hard denominator. Missing, malformed or
non-replayable factual output remains a contract/report-integrity failure.

Stage 3 output may block a later whole-combat balance or broader combat
milestone. It may not be converted into a qualification rejection, a tuning
recommendation, a ranking, a fairness inference or a strongest/best claim.

## Held-out preconditions

Before any fresh held-out confirmation, the candidate must have passed Stage 1
semantic/unit verification, all Stage 2 hard gates and v2 report-integrity
requirements. All of the following must also be frozen:

1. the new immutable candidate ID, complete qualification configuration and
   configuration checksum;
2. v2 contract ID `component-lifecycle-development-v2`, version `2` and
   checksum `f92aece1c65d9134`;
3. the unchanged Stage 2 hard-gate set and Stage 2 report-integrity rules;
4. every required Stage 3 metric category, denominator, unchanged threshold,
   factual report field and diagnostic/objective classification; and
5. the ADR-005 fresh held-out custody identity, commitment, independent
   executor and one-time release rules.

The held-out partition remains outside repository-visible candidate-design
inputs. No seed, generation input or held-out result is generated, accessed,
or released by this contract.

## Candidate and default status

C2 (`component-impact-c2`) remains the unchanged experimental default. AB2
(`component-impact-ab2`) remains frozen and permanently ineligible for default
promotion. V2 selects no candidate constants and does not register a
candidate.

## Exactly one next task

**Perform a bounded held-out-blind armour-band replacement-candidate
design/selection against this accepted v2 protocol, without registration or
execution.**

That task may use only permitted development/analytical evidence, must propose
no candidate registration or execution, and must not access the spent
held-out/`all` partition or begin 0.2E.
