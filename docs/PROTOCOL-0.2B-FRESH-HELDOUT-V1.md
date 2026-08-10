# 0.2B Fresh Held-Out Confirmation Contract v1

**Status:** Accepted by D89<br>
**Contract ID:** `component-lifecycle-fresh-heldout-v1`<br>
**Contract version:** `1`<br>
**Contract checksum:** `4341c50bb8e6e75f`

## Purpose and authority

This document resolves the D88 governance blocker by freezing the fresh
held-out confirmation contract for the already accepted S1 candidate. It is a
governance contract only. It does not generate a bank, assign a bank ID,
create a custody commitment, implement an executor, or authorize execution in
this task.

ADR-005/D75 remains the governing evidence protocol and D81 remains the
authority for the Stage 2 qualification boundary and the Stage 3
diagnostic/objective classification. ADR-003 is historical context only. Its
deterministic `80 development / 20 held-out` bank is spent and cannot define or
supply this fresh replacement partition.

The confirmation is one-time, externally controlled and aggregate-only. It
does not promote S1 to the runtime default, establish general combat balance,
erase D87 Stage 3 observations, establish fairness/ranking/public readiness,
or begin 0.2E.

## Frozen candidate and development evidence

The confirmation binds exactly:

| Field                         | Frozen value                                                       |
| ----------------------------- | ------------------------------------------------------------------ |
| Candidate ID                  | `component-impact-armour-band-replacement-v1`                      |
| Candidate checksum            | `a5bc28b5d95e34c0`                                                 |
| Model                         | `armour-band-component-impact`                                     |
| Armour factor                 | `0.20`                                                             |
| Minimum impact                | `0`                                                                |
| Exposed `0-9`                 | critical `17`, high `20`                                           |
| Light `10-24`                 | critical `15`, high `18`                                           |
| Protected `25-49`             | critical `13`, high `15`                                           |
| Heavy `50+`                   | critical `12`, high `13`                                           |
| Development authority         | `component-lifecycle-development-v2` v2                            |
| Development protocol checksum | `f92aece1c65d9134`                                                 |
| D87 commit                    | `77090e130f549022d52268b55bcc1218c0c75b01`                         |
| D87 report checksum           | `93ec18446d27a13f`                                                 |
| D87 JSON SHA-256              | `0fef37b75708c9fb204b4557ad6d93962002b4b0c95d22edb71efb109f9951ef` |
| Stage 1                       | PASS                                                               |
| Stage 2                       | PASS                                                               |
| S1 status                     | dormant; not the default                                           |
| C2 status                     | experimental runtime default                                       |
| AB2 status                    | frozen and ineligible                                              |

The D87 Stage 3 observations remain frozen factual development observations.
They are not replaced or cured by confirmation. Their V2 authority remains
diagnostic/objective and later whole-combat/balance blocking, not Stage 2
qualification gating.

## Frozen fixture and member definition

The confirmation reuses the exact fixture/member/build/policy definitions
identified by `component-lifecycle-v1`, definition checksum
`ffc11deb47e6049f`, with simulator `0.2.0`, ruleset `0.2.0` and catalogue `1`.
The existing suite's `seedPartition=development` is a development-reference
identity only; this contract supplies a separate externally controlled fresh
seed source and does not relabel the development suite as held-out.

The canonical member order is:

| Order | Member                        | Member checksum    | Classification  | Roles |
| ----: | ----------------------------- | ------------------ | --------------- | ----: |
|     1 | `bulwark-guarded-mirror`      | `a713b1e15f5730eb` | hard acceptance |     1 |
|     2 | `bulwark-unguarded-mirror`    | `2ad826660516ea92` | hard acceptance |     1 |
|     3 | `representative-light-mirror` | `969b24090087c25b` | hard acceptance |     1 |
|     4 | `glass-cannon-mirror`         | `fbb565ffd1008562` | diagnostic      |     1 |
|     5 | `bulwark-vs-glass-cannon`     | `0290f77353a407f4` | diagnostic      |     2 |

The referenced competitor identities remain unchanged:

| Competitor             | Build checksum     | Policy checksum    | Competitor checksum |
| ---------------------- | ------------------ | ------------------ | ------------------- |
| `bulwark-guarded`      | `a53ba7f9351c3c92` | `b4c070a419938243` | `c3b13789a04a967d`  |
| `bulwark-unguarded`    | `931a60b28c779017` | `b4c070a419938243` | `d20dc18ebad067bf`  |
| `representative-light` | `d8f391151c42d530` | `5adca6cc0409793d` | `8b61bb6fec24703c`  |
| `glass-cannon`         | `f35a3f8ba23a5d17` | `10dc5a23ea49a7d6` | `744f0e6544a6efa6`  |

## Fresh partition and execution topology

The independent custodian must eventually generate exactly **80 genuinely
fresh held-out seeds**. These are not the historical ADR-003 held-out seeds.
The sample size is structural: it gives every member the same 80-simulation
denominator as development, applies the already frozen Stage 2 rate
thresholds directly, preserves identical fixture/member coverage, introduces
no outcome-derived statistical threshold, and is not selected from D87 metric
values.

The same ordered private seed sequence is used across every member:

| Member                        |             Simulations |
| ----------------------------- | ----------------------: |
| `bulwark-guarded-mirror`      |                      80 |
| `bulwark-unguarded-mirror`    |                      80 |
| `representative-light-mirror` |                      80 |
| `glass-cannon-mirror`         |                      80 |
| `bulwark-vs-glass-cannon`     | 80 forward + 80 swapped |

Total simulations are `480`; the hard pooled denominator is `240`. The
asymmetric swapped half uses the exact same 80 seed identities as the forward
half, preserving seed alignment. Glass and asymmetric members are diagnostics
and contribute to no hard denominator.

## Fresh seed and custody requirements

The independent custodian is outside the candidate-design AI context, Codex/
Luna, ordinary repository tooling and this development environment. The
custodian must:

- generate exactly 80 unique simulator-valid seed integers;
- use private high-entropy cryptographically secure randomness;
- generate only after this contract, the later execution implementation and
  the final pre-custody freeze are independently accepted;
- use no deterministic public master seed;
- keep the ordered canonical seed payload in private access-controlled custody;
- expose no individual seed, ordering, generator input or reconstructible
  generation material;
- provide a new opaque bank ID and declare its private bank schema and
  generation-protocol versions; and
- attest that candidate-design AI and ordinary repository tooling received no
  seed or generation material.

No bank ID, private schema version, generation-protocol version, HMAC secret,
commitment or attestation reference is assigned here. Any placeholder value in
this contract is exactly:

`UNASSIGNED_BY_INDEPENDENT_CUSTODIAN`

The historical `prototype-0.2-baseline-v1` held-out partition is spent and
prohibited. It is not an input to this contract.

## HMAC commitment contract

The commitment algorithm is **HMAC-SHA-256**, using a secret retained only by
the independent custodian. The secret is never returned to the repository,
Codex/Luna or the candidate-design AI. The HMAC result is the only commitment
value later released.

The canonical private payload schema is versioned as a field schema in this
contract. Its eventual private payload binds, at minimum:

```json
{
  "privateBankSchemaVersion": "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN",
  "bankId": "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN",
  "generationProtocolVersion": "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN",
  "seedCount": 80,
  "simulatorVersion": "0.2.0",
  "rulesetVersion": "0.2.0",
  "catalogueVersion": "1",
  "confirmationContract": {
    "contractId": "component-lifecycle-fresh-heldout-v1",
    "contractVersion": "1",
    "contractChecksum": "the accepted D89 checksum"
  },
  "orderedPrivateSeeds": "private ordered array of exactly 80 simulator-valid seed integers"
}
```

The ordered seed array remains private. The example contains no seed value and
is not a commitment or bank record.

## Confirmation Stage 2 qualification gates

Fresh confirmation PASS/FAIL is the D81 qualification/lifecycle boundary. The
following V2 Stage 2 gates are applied exactly, with no added, removed,
relaxed or tightened threshold.

Every hard member must satisfy:

1. `totalQualifyingHits > 0`;
2. `totalDamagedTransitions > 0`;
3. `firstRoundImmobilisationRate < 0.132`;
4. `matchesWithAnyDisable < 0.85`;
5. zero invalid lifecycle transitions, including healthy-to-disabled;
6. zero missing selected-qualification facts;
7. zero invalid guard transition errors;
8. zero selections linked to non-qualifying hits;
9. zero immobilisations without disabled mobility; and
10. every mobility disable occurs in the ending round.

Special gates are: guarded resisted transitions `>0`; unguarded resisted
transitions `=0`; and representative-light first-round terminal-disable rate
`<0.25`.

Hard-suite gates are:

- damaged-to-disabled transitions `>0`; and
- component terminal dominance: denominator `<10` is `not-applicable`; at
  least `10` with maximum category share `<=0.70` is `pass`; at least `10`
  with maximum category share `>0.70` is `fail`.

Each hard-member rate uses that member's 80 simulations. Hard pooled rates use
the 240-simulation denominator where applicable. No D87 result is substituted
for a fresh result.

## Stage 3 factual diagnostics

The fresh run also calculates the frozen Stage 3 categories over the 240 hard
simulations:

| Diagnostic                            | Frozen comparison                                            | Authority                 |
| ------------------------------------- | ------------------------------------------------------------ | ------------------------- |
| Draw rate                             | `<=0.10`                                                     | diagnostic/objective only |
| Destruction rate                      | `>=0.10`                                                     | diagnostic/objective only |
| Immobilisation rate                   | `>=0.40` and `<=0.75`                                        | diagnostic/objective only |
| Judges rate                           | `<0.45`                                                      | diagnostic/objective only |
| Maximum individual finish-method rate | `<0.85`                                                      | diagnostic/objective only |
| Average rounds                        | `>=4.0` and `<=12.0` inclusive                               | diagnostic/objective only |
| Round-cap incidence                   | `<=0.10`                                                     | diagnostic/objective only |
| Component dominance                   | `<=0.70` when denominator `>=10`, otherwise `not-applicable` | diagnostic/objective only |
| Final integrity                       | finite factual values required                               | diagnostic/objective only |

Glass Cannon and asymmetric members remain diagnostics and contribute to no
hard denominator. Asymmetric coverage must be exactly 80 forward and 80
swapped. Stage 3 threshold statuses do not determine fresh 0.2B
confirmation PASS/FAIL. Missing or malformed Stage 3 output is a report-
integrity/indeterminate condition, but an out-of-range Stage 3 value does not
convert a Stage 2 PASS into FAIL. D87 Stage 3 observations remain frozen and
are not cured, deleted or reinterpreted by confirmation.

## Confirmation result semantics

Exactly three result classes exist.

### PASS

PASS requires exact candidate/configuration, contract/protocol/runtime/fixture
identity, custodian metadata and commitment bindings, all expected 480
simulations, exactly 240 hard simulations, exact role/member coverage, every
applicable Stage 2 gate passing, complete Stage 3 factual output and valid
contract/report integrity.

PASS means only:

**S1 passed the one-time fresh confirmation of the frozen 0.2B
qualification/lifecycle protocol.**

It does not make S1 the default, establish general combat balance, erase
Stage 3 development blockers, establish fairness/ranking/public readiness or
begin 0.2E.

### FAIL

FAIL requires complete, valid execution/provenance/report integrity and one
or more applicable frozen Stage 2 qualification gates failing. Only failed
gate IDs and permitted aggregate observed facts may be released. Per-seed and
per-match evidence remain private.

### INDETERMINATE

INDETERMINATE is required when a trustworthy PASS/FAIL cannot be produced due
to incomplete execution, infrastructure/runtime failure after confirmation
begins, identity/provenance mismatch, commitment/custody verification failure,
missing aggregate facts, malformed report, report-integrity failure or any
count/coverage/order failure. It is not candidate FAIL.

## Confirmation-begin and spent boundary

The independent executor must complete all possible public preflight checks
against the frozen candidate, contract and executor bundle before private seed
release.

**Confirmation begins at the moment the independent custodian first releases
access to any private fresh-partition seed material to the authorised executor
after successful public preflight.**

At that instant the bank becomes `SPENT`, regardless of PASS, FAIL,
INDETERMINATE, crash, partial execution, infrastructure error or report
failure. There is no second execution, retry or reuse for another candidate.
If infrastructure fails before any private seed material is released,
confirmation has not begun and the bank is not spent. Any later attempt after
a spent/indeterminate run requires new governance and a newly generated
independent bank; D89 does not authorize it automatically.

## Aggregate-only public release schema

The public confirmation result uses result schema version `1` and contains no
per-seed or per-match information.

Required top-level fields:

- result schema version;
- confirmation contract ID/version/checksum;
- candidate ID/checksum;
- development protocol ID/version/checksum;
- D87 commit, report checksum and JSON SHA-256;
- fixture-definition ID/checksum;
- simulator/ruleset/catalogue identities;
- opaque bank ID;
- private bank schema version and generation-protocol version;
- seed count and commitment algorithm;
- ordered-payload HMAC commitment;
- custodian attestation reference/status;
- expected/actual total simulations and hard simulations;
- confirmation result `PASS` / `FAIL` / `INDETERMINATE`;
- failed Stage 2 gate IDs where applicable;
- indeterminate reason codes where applicable;
- contract integrity and report integrity; and
- deterministic public report checksum.

Each member release may contain only the required aggregates:

- member identity/checksum/classification;
- expected/actual simulation count and role coverage;
- aggregate W/L/D and finish-method counts/rates;
- aggregate lifecycle-transition and qualification counts;
- resisted-transition count;
- first-round rates;
- terminal-disable incidence;
- aggregate component-disable counts;
- all relevant gate observed values, thresholds and statuses; and
- aggregate outcome/report checksum if defined by the result schema.

The Stage 2 section contains every hard-member gate, every special gate, the
suite damaged-to-disabled count, component counts/denominator/shares/maximum
share and the Stage 2 qualification result.

The Stage 3 section contains all frozen hard metrics, denominators and
comparison statuses, finite final-integrity aggregates, diagnostic member
aggregates and exact asymmetric forward/swapped coverage.

The public release must not contain individual seeds, seed order, seed indexes
mapped to results, generation entropy/input, the HMAC secret, per-seed results,
per-match records, replay records, detailed event streams, seed/result pairing
material or an optional hidden debug appendix.

## Deterministic public report checksum

The public report checksum is calculated over canonical aggregate result
content excluding its own checksum field. It uses recursive sorted-key
canonical JSON, preserves array order, and uses SHA-256 with the first 16
lowercase hexadecimal characters. Operator timestamps and machine-local paths
must not affect the result checksum.

## Custodian attestation

The later custodian attestation must state, without exposing secrets, that:

- the bank was generated after the accepted pre-custody freeze;
- exactly 80 unique fresh seeds exist;
- private randomness was used;
- no historical or spent bank was reused;
- the ordered payload is bound to the released HMAC commitment;
- the secret remains custodian-held;
- candidate-design AI received no seeds or generation inputs;
- ordinary repository tooling received no seeds;
- the executor received the sealed partition only after successful public
  preflight;
- the release/spent time boundary is recorded privately; and
- only contract-authorized aggregates will be released.

D89 itself does not produce this attestation.

## Statistical and implementation boundaries

This contract introduces no p-values, new confidence thresholds, Bayesian
criteria, tolerance bands, equivalence margins or outcome-dependent acceptance
rules. It confirms the already-frozen deterministic Stage 2 gates under a
fresh independent sample.

This document does not create an execution command or implement a runner. The
next task is the synthetic/mock-only implementation and freeze of the
confirmation executor, preflight, aggregate-only report builder and validator,
with no fresh bank, held-out material or execution.

## Canonical checksum input

The following complete object is the checksum input. The checksum is excluded
from its own input. It is serialized with the repository's recursive
sorted-key canonical JSON function, preserving array order, hashed with
SHA-256, and truncated to the first 16 lowercase hexadecimal characters.

```json
{
  "contractId": "component-lifecycle-fresh-heldout-v1",
  "contractVersion": "1",
  "authority": {
    "adr": "ADR-005",
    "decision": "D75",
    "stage3AuthorityDecision": "D81",
    "developmentProtocolId": "component-lifecycle-development-v2",
    "developmentProtocolVersion": "2",
    "developmentProtocolChecksum": "f92aece1c65d9134"
  },
  "candidate": {
    "id": "component-impact-armour-band-replacement-v1",
    "model": "armour-band-component-impact",
    "configChecksum": "a5bc28b5d95e34c0",
    "configuration": {
      "schemaVersion": "1",
      "id": "component-impact-armour-band-replacement-v1",
      "model": "armour-band-component-impact",
      "armourFactor": 0.2,
      "minimumImpact": 0,
      "bands": [
        {
          "id": "exposed",
          "minArmourInclusive": 0,
          "maxArmourInclusive": 9,
          "criticalThreshold": 17,
          "highImpactThreshold": 20
        },
        {
          "id": "light",
          "minArmourInclusive": 10,
          "maxArmourInclusive": 24,
          "criticalThreshold": 15,
          "highImpactThreshold": 18
        },
        {
          "id": "protected",
          "minArmourInclusive": 25,
          "maxArmourInclusive": 49,
          "criticalThreshold": 13,
          "highImpactThreshold": 15
        },
        {
          "id": "heavy",
          "minArmourInclusive": 50,
          "maxArmourInclusive": null,
          "criticalThreshold": 12,
          "highImpactThreshold": 13
        }
      ]
    },
    "status": "frozen-dormant-non-default"
  },
  "developmentEvidence": {
    "sourceCommit": "77090e130f549022d52268b55bcc1218c0c75b01",
    "reportPath": "docs/evidence/0.2b/s1-v2-development-report.json",
    "reportChecksum": "93ec18446d27a13f",
    "reportSha256": "0fef37b75708c9fb204b4557ad6d93962002b4b0c95d22edb71efb109f9951ef",
    "stage1": "pass",
    "stage2": "pass",
    "stage3": "required-factual-diagnostics-frozen",
    "candidateRemainsDormant": true,
    "c2RemainsExperimentalDefault": true,
    "ab2RemainsFrozenIneligible": true
  },
  "fixtureDefinition": {
    "suiteId": "component-lifecycle-v1",
    "suiteChecksum": "ffc11deb47e6049f",
    "suiteSchemaVersion": "1",
    "simulatorVersion": "0.2.0",
    "rulesetVersion": "0.2.0",
    "catalogueVersion": "1",
    "seedPartitionReference": "development-reference-only",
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
    ]
  },
  "freshPartition": {
    "kind": "fresh-heldout",
    "historicalBankId": "prototype-0.2-baseline-v1",
    "historicalBankStatus": "spent-prohibited",
    "seedCount": 80,
    "totalSimulations": 480,
    "hardSimulationDenominator": 240,
    "perMemberSeedDenominator": 80,
    "sameOrderedPrivateSequenceAcrossMembers": true,
    "asymmetricTopology": "80-forward-then-the-same-80-swapped",
    "sampleSizeRationale": "structural-identical-member-denominator-and-frozen-rate-application",
    "outcomeDerivedSampleSelection": false
  },
  "custody": {
    "custodian": "independent-external-custodian",
    "candidateDesignAiAccess": "none",
    "repositoryToolingAccess": "none",
    "generation": {
      "seedCount": 80,
      "uniqueSeeds": true,
      "simulatorValidSeedIntegers": true,
      "randomness": "private-high-entropy-cryptographically-secure",
      "generationTiming": "after-contract-execution-implementation-and-final-pre-custody-freeze-acceptance",
      "publicMasterSeed": false,
      "returnedGeneratorInput": false,
      "returnedIndividualSeeds": false,
      "returnedOrdering": false,
      "returnedReconstructibleMaterial": false
    },
    "unassigned": "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN",
    "publicPlaceholders": {
      "bankId": "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN",
      "privateBankSchemaVersion": "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN",
      "generationProtocolVersion": "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN",
      "hmacCommitment": "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN",
      "attestationReference": "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN"
    },
    "commitment": {
      "algorithm": "HMAC-SHA-256",
      "secretCustody": "custodian-held-never-released",
      "payloadSchemaVersion": "1",
      "payloadFields": [
        "privateBankSchemaVersion",
        "bankId",
        "generationProtocolVersion",
        "seedCount",
        "simulatorVersion",
        "rulesetVersion",
        "catalogueVersion",
        "confirmationContractIdVersionChecksum",
        "orderedPrivateSeeds"
      ],
      "orderedSeedsPrivate": true
    }
  },
  "stage2": {
    "authority": "qualification-lifecycle-boundary",
    "perMemberRateDenominator": 80,
    "hardPooledDenominator": 240,
    "perHardMemberGates": [
      { "gateId": "qualifying-hits-positive", "rule": ">0 totalQualifyingHits" },
      { "gateId": "healthy-to-damaged-positive", "rule": ">0 totalDamagedTransitions" },
      {
        "gateId": "first-round-immobilisation",
        "rule": "<0.132 firstRoundImmobilisationRate"
      },
      { "gateId": "terminal-disable-incidence", "rule": "<0.85 matchesWithAnyDisable" },
      {
        "gateId": "valid-lifecycle-transitions",
        "rule": "0 invalid lifecycle transitions including healthy-to-disabled"
      },
      {
        "gateId": "qualification-factual-completeness",
        "rule": "0 missing selected-qualification facts"
      },
      { "gateId": "guard-event-semantics", "rule": "0 invalid guard transition errors" },
      {
        "gateId": "non-qualifying-selection",
        "rule": "0 selections linked to non-qualifying hits"
      },
      {
        "gateId": "damaged-mobility-does-not-end",
        "rule": "0 immobilisations without disabled mobility"
      },
      {
        "gateId": "disabled-mobility-ends",
        "rule": "every mobility disable occurs in the ending round"
      }
    ],
    "specialGates": [
      {
        "memberId": "bulwark-guarded-mirror",
        "gateId": "guarded-resistance-observable",
        "rule": ">0 resisted transitions"
      },
      {
        "memberId": "bulwark-unguarded-mirror",
        "gateId": "unguarded-resistance-absent",
        "rule": "=0 resisted transitions"
      },
      {
        "memberId": "representative-light-mirror",
        "gateId": "representative-light-first-round-terminal-disable",
        "rule": "<0.25 firstRoundTerminalDisableRate"
      }
    ],
    "suiteGates": [
      {
        "gateId": "damaged-to-disabled-positive",
        "rule": ">0 damaged-to-disabled transitions across hard members"
      },
      {
        "gateId": "component-terminal-dominance",
        "rule": "denominator <10 not-applicable; denominator >=10 and max category share <=0.70 pass; otherwise fail"
      }
    ],
    "developmentResultSubstitution": false
  },
  "stage3": {
    "scope": "hard-members-only",
    "hardSimulationDenominator": 240,
    "diagnosticsExcludedMembers": ["glass-cannon-mirror", "bulwark-vs-glass-cannon"],
    "qualificationGate": false,
    "comparisons": [
      { "metricId": "drawRate", "rule": "<=0.10" },
      { "metricId": "destructionRate", "rule": ">=0.10" },
      { "metricId": "immobilisationRate", "rule": ">=0.40 and <=0.75" },
      { "metricId": "judgesRate", "rule": "<0.45" },
      {
        "metricId": "anyFinishMethodRate",
        "rule": "<0.85 maximum individual destruction/immobilisation/judges rate"
      },
      { "metricId": "averageRounds", "rule": ">=4.0 and <=12.0 inclusive" },
      { "metricId": "roundCapIncidence", "rule": "<=0.10" },
      {
        "metricId": "componentDominance",
        "rule": "<=0.70 when terminal-disable denominator >=10; otherwise not-applicable"
      }
    ],
    "finiteFinalIntegrityRequired": true,
    "asymmetricCoverage": { "forward": 80, "swapped": 80 },
    "outOfRangeDoesNotFailConfirmation": true,
    "missingOrMalformedIsIndeterminate": true,
    "d87ObservationsRemainFrozen": true
  },
  "resultSemantics": {
    "classes": ["PASS", "FAIL", "INDETERMINATE"],
    "passRequires": [
      "exact identities and bindings",
      "custodian metadata and commitment exact",
      "480 total simulations",
      "240 hard simulations",
      "exact coverage",
      "all applicable Stage 2 gates pass",
      "complete Stage 3 factual output",
      "valid contract integrity",
      "valid report integrity"
    ],
    "failRequires": [
      "complete valid execution/provenance/report integrity",
      "one or more applicable Stage 2 gates fail"
    ],
    "indeterminateReasons": [
      "incomplete execution",
      "infrastructure/runtime failure after confirmation begins",
      "identity/provenance mismatch",
      "commitment/custody verification failure",
      "missing aggregate facts",
      "malformed report",
      "report-integrity failure",
      "count/coverage/order failure"
    ],
    "stage3DeterminesConfirmation": false,
    "passDoesNotPromoteDefault": true,
    "passDoesNotBegin02E": true
  },
  "spentBoundary": {
    "confirmationBegins": "first release of access to any private fresh-partition seed material by the independent custodian to the authorised executor after successful public preflight",
    "stateAtBegin": "SPENT",
    "spentRegardlessOf": [
      "PASS",
      "FAIL",
      "INDETERMINATE",
      "crash",
      "partial execution",
      "infrastructure error",
      "report failure"
    ],
    "preReleaseInfrastructureFailure": "confirmation-not-begun-and-bank-not-spent",
    "retry": false,
    "reuseForAnotherCandidate": false,
    "newGovernanceAndNewBankAfterSpent": true
  },
  "releaseSchema": {
    "resultSchemaVersion": "1",
    "topLevelFields": [
      "resultSchemaVersion",
      "confirmationContractIdVersionChecksum",
      "candidateIdChecksum",
      "developmentProtocolIdVersionChecksum",
      "d87CommitReportChecksumJsonSha256",
      "fixtureDefinitionIdChecksum",
      "simulatorRulesetCatalogue",
      "opaqueBankId",
      "privateBankSchemaVersion",
      "generationProtocolVersion",
      "seedCount",
      "commitmentAlgorithm",
      "orderedPayloadHmacCommitment",
      "custodianAttestationReferenceStatus",
      "expectedActualTotalSimulations",
      "expectedActualHardSimulations",
      "confirmationResult",
      "failedStage2GateIds",
      "indeterminateReasonCodes",
      "contractIntegrity",
      "reportIntegrity",
      "deterministicPublicReportChecksum"
    ],
    "memberAggregateFields": [
      "memberIdentityChecksumClassification",
      "expectedActualSimulationCount",
      "roleCoverage",
      "aggregateWldAndFinishMethodCountsRates",
      "aggregateLifecycleTransitionCounts",
      "aggregateQualificationCounts",
      "resistedTransitionCount",
      "firstRoundRates",
      "terminalDisableIncidence",
      "aggregateComponentDisableCounts",
      "gateObservedValuesThresholdsStatuses",
      "aggregateOutcomeReportChecksumIfDefined"
    ],
    "stage2Fields": [
      "everyHardMemberGate",
      "everySpecialGate",
      "suiteDamagedToDisabledCount",
      "componentCountsDenominatorSharesMaxShare",
      "stage2QualificationResult"
    ],
    "stage3Fields": [
      "allFrozenHardMetricsDenominatorsComparisonStatuses",
      "finiteFinalIntegrityAggregates",
      "diagnosticMemberAggregates",
      "exactAsymmetricForwardSwappedCoverage"
    ],
    "forbiddenFields": [
      "individualSeeds",
      "seedOrder",
      "seedIndexesMappedToResults",
      "generationEntropyOrInput",
      "hmacSecret",
      "perSeedResults",
      "perMatchRecords",
      "replayRecords",
      "detailedEventStreams",
      "seedResultPairing",
      "hiddenDebugAppendix"
    ]
  },
  "reportChecksum": {
    "algorithm": "recursive-sorted-key-canonical-json-sha256-first-16-lowercase-hex",
    "excludeOwnChecksum": true,
    "preserveArrayOrder": true,
    "excludeOperatorTimestamps": true,
    "excludeMachineLocalPaths": true
  },
  "attestation": {
    "requiredClaims": [
      "generated-after-accepted-pre-custody-freeze",
      "exactly-80-unique-fresh-seeds",
      "private-randomness-used",
      "no-historical-or-spent-bank-reused",
      "ordered-payload-bound-to-released-hmac",
      "secret-custodian-held",
      "candidate-design-ai-received-no-seeds-or-generation-inputs",
      "repository-tooling-received-no-seeds",
      "executor-received-sealed-partition-after-public-preflight",
      "private-release-spent-boundary-recorded",
      "only-authorised-aggregates-released"
    ],
    "producedByD89": false
  },
  "statisticalBoundary": {
    "newPValues": false,
    "newConfidenceThresholds": false,
    "bayesianCriteria": false,
    "toleranceBands": false,
    "equivalenceMargins": false,
    "outcomeDependentAcceptance": false
  }
}
```

The recorded checksum is `4341c50bb8e6e75f`. No bank ID, HMAC secret,
commitment, seed or attestation is created by D89.
