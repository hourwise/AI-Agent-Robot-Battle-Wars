# 0.2B Fresh Held-Out Confirmation Contract v1

**Status:** Accepted by D89 and clarified by D89.1<br>
**Contract ID:** `component-lifecycle-fresh-heldout-v1`<br>
**Contract version:** `1`<br>
**Contract checksum:** `f374481f64b99f01`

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
Codex/Luna, the candidate-design AI or the executor. The HMAC result is the
only commitment value later released.

The executor never receives the HMAC secret and never recomputes the HMAC. It
may validate the public commitment metadata and the custodian-authenticated,
sealed-bank envelope. HMAC recomputation and verification of the ordered
private payload are custodian responsibilities unless a separately authorised
future verification oracle is added by governance. There is no secret sharing,
secret-derived public value, or reconstructible payload in the executor
boundary.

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
    "contractChecksum": "f374481f64b99f01"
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

`not-applicable` is a factual, non-passing gate status. It is not an
indeterminate result and it is not reinterpreted as a threshold failure. The
component-dominance gate therefore has exactly this qualification rule:

- denominator `<10` -> status `not-applicable`, non-passing;
- denominator `>=10` and maximum category share `<=0.70` -> status `pass`;
- denominator `>=10` and maximum category share `>0.70` -> status `fail`.

For a complete, integrity-valid run, overall Stage 2 qualification is
`pass` if and only if every hard-member, special and hard-suite gate has
status exactly `pass`. Any `fail` or `not-applicable` status makes overall
Stage 2 qualification `fail`. This aggregation rule does not add or change a
threshold.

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

## Public preflight and confirmation result semantics

The lifecycle has two distinct result phases. Public preflight occurs before
private seed access. It validates every public identity, checksum, fixture and
runtime binding, executor freeze, custodian metadata, commitment metadata,
attestation acceptance and topology binding that can be checked without
private seed material. A preflight response has exactly these keys and no
others:

```json
{
  "schemaVersion": "1",
  "status": "READY_FOR_PRIVATE_RELEASE",
  "reasonCodes": []
}
```

The only public preflight statuses are `READY_FOR_PRIVATE_RELEASE` and
`REJECTED_BEFORE_CONFIRMATION`. A rejected response is neither PASS, FAIL nor
INDETERMINATE, does not spend the bank and is not a confirmation result. Its
`reasonCodes` are a non-empty, deterministic array drawn only from this closed
enum:

```text
CONTRACT_IDENTITY_MISMATCH
CANDIDATE_IDENTITY_MISMATCH
DEVELOPMENT_EVIDENCE_MISMATCH
FIXTURE_RUNTIME_MISMATCH
EXECUTOR_FREEZE_MISMATCH
CUSTODIAN_METADATA_INVALID
COMMITMENT_METADATA_INVALID
ATTESTATION_NOT_ACCEPTED
TOPOLOGY_BINDING_MISMATCH
SCHEMA_VERSION_UNSUPPORTED
```

The final public confirmation report records a successful preflight as
`preflight.status = READY_FOR_PRIVATE_RELEASE` with an empty reason-code
array. No rejected preflight is a confirmation report.

Exactly three confirmation result classes exist.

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
or more Stage 2 gates not having status `pass`. This includes a factual
`not-applicable` gate status; it is non-passing but is not relabelled as an
indeterminate or threshold-failure reason. Only failed/non-passing gate IDs
and permitted aggregate observed facts may be released. Per-seed and
per-match evidence remain private.

### INDETERMINATE

INDETERMINATE is required when a trustworthy PASS/FAIL cannot be produced due
to a defect after confirmation begins. Its reason codes are a closed,
deterministically ordered enum:

```text
INCOMPLETE_EXECUTION
INFRASTRUCTURE_RUNTIME_FAILURE
POST_BEGIN_IDENTITY_PROVENANCE_MISMATCH
CUSTODY_COMMITMENT_ENVELOPE_VERIFICATION_FAILURE
MISSING_REQUIRED_AGGREGATE_FACTS
MALFORMED_AGGREGATE_RESULT
REPORT_INTEGRITY_FAILURE
COUNT_COVERAGE_ORDER_FAILURE
```

The same code names are used for the corresponding failure class wherever it
occurs. A post-begin defect yields INDETERMINATE and the bank is spent. A
preflight rejection uses only the separate preflight enum above and is never
relabelled INDETERMINATE. INDETERMINATE is not candidate FAIL.

## Confirmation-begin and spent boundary

The independent executor must complete all possible public preflight checks
against the frozen candidate, contract and executor bundle before private seed
release. A public preflight rejection is final for that attempted confirmation;
there is no spend and no PASS/FAIL/INDETERMINATE result.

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

The public confirmation result uses schema version `1` and is one exact JSON
object. The complete concrete schema is the
`releaseSchema.publicConfirmationResult` object in the canonical checksum input
below. It freezes every property name, nesting level, array order, required key,
primitive type, enum, nullability rule, array length and `additionalProperties:
false` rule. The validator must reject a missing key, extra key, wrong type,
wrong enum, wrong member/gate order, duplicate member ID, duplicate gate ID,
inconsistent count or any forbidden private field at any nesting level.

The top-level object has exactly these keys, in this canonical array order for
the shape declaration (JSON object key order is canonicalized for hashing):

```text
schemaVersion, preflight, confirmationContract, candidate,
developmentProtocol, d87, fixtureDefinition, runtime, custody, execution,
members, stage2, stage3, result, nonPassingStage2GateIds,
indeterminateReasonCodes, contractIntegrity, reportIntegrity, reportChecksum
```

`members` is exactly five aggregate objects in this order: guarded mirror,
unguarded mirror, representative-light mirror, Glass Cannon mirror and the
asymmetric role-swapped member. The execution section separately freezes
expected/actual total and hard counts, each member's expected/actual count and
role coverage, and exactly 80 forward plus 80 swapped asymmetric coverage.
Each member object has typed W/L/D, finish-method counts/rates, lifecycle
counts, qualification counts, resisted count, first-round rates,
terminal-disable incidence, mobility/weapon/utility counts and applicable
Stage 2 gate results. No match, seed, replay, event or pairing record is in the
schema.

The Stage 2 section contains the qualification result and all hard-member,
special and suite gate results. Each gate result has exactly `gateId`, `scope`,
`memberId`, `observed`, `expectedRule`, `denominator` and `status`; `observed`
is a numeric aggregate, `memberId` is a string for member/special gates and
JSON `null` for suite gates, and status is exactly `pass`, `fail` or
`not-applicable`. The top-level `nonPassingStage2GateIds` array is the
deterministic concatenation of non-passing gate IDs in hard-member, special,
then suite array order; `not-applicable` IDs are included.

The Stage 3 section contains all eight frozen hard diagnostics with observed
value, denominator, expected rule and status (`pass`, `out-of-range` or
`not-applicable`), hard denominator, component counts/shares, finite final
integrity aggregates, complete Glass diagnostic aggregates and asymmetric
forward/swapped diagnostic aggregates. Stage 3 status never controls the
confirmation result. `contractIntegrity` and `reportIntegrity` each have only
`status` (`valid` or `invalid`) and a bounded public `errorCodes` enum array;
they contain no private diagnostic text.

The only confirmation result values are `PASS`, `FAIL` and `INDETERMINATE`.
The public release must not contain individual seeds, seed order, seed indexes
mapped to results, generation entropy/input, the HMAC secret, per-seed results,
per-match records, replay records, detailed event streams, seed/result pairing
material, private diagnostic text or an optional hidden debug appendix. The
closed forbidden-field list and the exact recursive validator rules are also
part of the canonical checksum input below.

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
confirmation executor, public preflight, aggregate-only report builder and validator,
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
    "developmentResultSubstitution": false,
    "componentDominanceQualification": {
      "denominatorLessThan10": "not-applicable",
      "denominatorAtLeast10AndMaximumShareAtMost070": "pass",
      "denominatorAtLeast10AndMaximumShareAbove070": "fail",
      "notApplicableIsNonPassing": true,
      "notApplicableIsNotIndeterminate": true
    },
    "overallQualification": "pass if and only if every hard-member, special and suite gate status is exactly pass; fail if any status is fail or not-applicable",
    "gateStatusEnum": ["pass", "fail", "not-applicable"],
    "gateResultKeys": [
      "gateId",
      "scope",
      "memberId",
      "observed",
      "expectedRule",
      "denominator",
      "status"
    ],
    "nonPassingStage2GateIds": "hardMemberGates then specialGates then suiteGates, retaining canonical order and including not-applicable"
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
    "publicPreflight": {
      "statuses": ["READY_FOR_PRIVATE_RELEASE", "REJECTED_BEFORE_CONFIRMATION"],
      "rejectionIsConfirmationResult": false,
      "rejectionSpendsBank": false,
      "rejectionReasonCodes": [
        "CONTRACT_IDENTITY_MISMATCH",
        "CANDIDATE_IDENTITY_MISMATCH",
        "DEVELOPMENT_EVIDENCE_MISMATCH",
        "FIXTURE_RUNTIME_MISMATCH",
        "EXECUTOR_FREEZE_MISMATCH",
        "CUSTODIAN_METADATA_INVALID",
        "COMMITMENT_METADATA_INVALID",
        "ATTESTATION_NOT_ACCEPTED",
        "TOPOLOGY_BINDING_MISMATCH",
        "SCHEMA_VERSION_UNSUPPORTED"
      ]
    },
    "passRequires": [
      "exact identities and bindings",
      "custodian metadata and commitment exact",
      "480 total simulations",
      "240 hard simulations",
      "exact coverage",
      "every Stage 2 gate status is exactly pass",
      "complete Stage 3 factual output",
      "valid contract integrity",
      "valid report integrity"
    ],
    "failRequires": [
      "complete valid execution/provenance/report integrity",
      "one or more Stage 2 gates have status fail or not-applicable"
    ],
    "indeterminateReasonCodes": [
      "INCOMPLETE_EXECUTION",
      "INFRASTRUCTURE_RUNTIME_FAILURE",
      "POST_BEGIN_IDENTITY_PROVENANCE_MISMATCH",
      "CUSTODY_COMMITMENT_ENVELOPE_VERIFICATION_FAILURE",
      "MISSING_REQUIRED_AGGREGATE_FACTS",
      "MALFORMED_AGGREGATE_RESULT",
      "REPORT_INTEGRITY_FAILURE",
      "COUNT_COVERAGE_ORDER_FAILURE"
    ],
    "indeterminateRequiresConfirmationBegan": true,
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
    "publicConfirmationResult": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "schemaVersion",
        "preflight",
        "confirmationContract",
        "candidate",
        "developmentProtocol",
        "d87",
        "fixtureDefinition",
        "runtime",
        "custody",
        "execution",
        "members",
        "stage2",
        "stage3",
        "result",
        "nonPassingStage2GateIds",
        "indeterminateReasonCodes",
        "contractIntegrity",
        "reportIntegrity",
        "reportChecksum"
      ],
      "properties": {
        "schemaVersion": { "type": "string", "const": "1" },
        "preflight": { "$ref": "#/$defs/successfulPreflight" },
        "confirmationContract": { "$ref": "#/$defs/contractIdentity" },
        "candidate": { "$ref": "#/$defs/candidateIdentity" },
        "developmentProtocol": { "$ref": "#/$defs/protocolIdentity" },
        "d87": { "$ref": "#/$defs/d87Identity" },
        "fixtureDefinition": { "$ref": "#/$defs/fixtureIdentity" },
        "runtime": { "$ref": "#/$defs/runtimeIdentity" },
        "custody": { "$ref": "#/$defs/custodyAggregate" },
        "execution": { "$ref": "#/$defs/executionAggregate" },
        "members": {
          "type": "array",
          "minItems": 5,
          "maxItems": 5,
          "items": { "$ref": "#/$defs/memberAggregate" }
        },
        "stage2": { "$ref": "#/$defs/stage2Aggregate" },
        "stage3": { "$ref": "#/$defs/stage3Aggregate" },
        "result": {
          "type": "string",
          "enum": ["PASS", "FAIL", "INDETERMINATE"]
        },
        "nonPassingStage2GateIds": {
          "type": "array",
          "items": { "type": "string", "minLength": 1 },
          "uniqueItems": true
        },
        "indeterminateReasonCodes": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "INCOMPLETE_EXECUTION",
              "INFRASTRUCTURE_RUNTIME_FAILURE",
              "POST_BEGIN_IDENTITY_PROVENANCE_MISMATCH",
              "CUSTODY_COMMITMENT_ENVELOPE_VERIFICATION_FAILURE",
              "MISSING_REQUIRED_AGGREGATE_FACTS",
              "MALFORMED_AGGREGATE_RESULT",
              "REPORT_INTEGRITY_FAILURE",
              "COUNT_COVERAGE_ORDER_FAILURE"
            ]
          },
          "uniqueItems": true
        },
        "contractIntegrity": { "$ref": "#/$defs/integrity" },
        "reportIntegrity": { "$ref": "#/$defs/integrity" },
        "reportChecksum": {
          "type": "string",
          "pattern": "^[0-9a-f]{16}$"
        }
      },
      "$defs": {
        "contractIdentity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["id", "version", "checksum"],
          "properties": {
            "id": { "type": "string", "const": "component-lifecycle-fresh-heldout-v1" },
            "version": { "type": "string", "const": "1" },
            "checksum": { "type": "string", "pattern": "^[0-9a-f]{16}$" }
          }
        },
        "candidateIdentity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["id", "checksum"],
          "properties": {
            "id": {
              "type": "string",
              "const": "component-impact-armour-band-replacement-v1"
            },
            "checksum": { "type": "string", "const": "a5bc28b5d95e34c0" }
          }
        },
        "protocolIdentity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["id", "version", "checksum"],
          "properties": {
            "id": { "type": "string", "const": "component-lifecycle-development-v2" },
            "version": { "type": "string", "const": "2" },
            "checksum": { "type": "string", "const": "f92aece1c65d9134" }
          }
        },
        "d87Identity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["commit", "reportChecksum", "jsonSha256"],
          "properties": {
            "commit": { "type": "string", "pattern": "^[0-9a-f]{40}$" },
            "reportChecksum": { "type": "string", "const": "93ec18446d27a13f" },
            "jsonSha256": { "type": "string", "pattern": "^[0-9a-f]{64}$" }
          }
        },
        "fixtureIdentity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["id", "checksum"],
          "properties": {
            "id": { "type": "string", "const": "component-lifecycle-v1" },
            "checksum": { "type": "string", "const": "ffc11deb47e6049f" }
          }
        },
        "runtimeIdentity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["simulatorVersion", "rulesetVersion", "catalogueVersion"],
          "properties": {
            "simulatorVersion": { "type": "string", "const": "0.2.0" },
            "rulesetVersion": { "type": "string", "const": "0.2.0" },
            "catalogueVersion": { "type": "string", "const": "1" }
          }
        },
        "successfulPreflight": {
          "type": "object",
          "additionalProperties": false,
          "required": ["status", "reasonCodes"],
          "properties": {
            "status": { "type": "string", "const": "READY_FOR_PRIVATE_RELEASE" },
            "reasonCodes": {
              "type": "array",
              "minItems": 0,
              "maxItems": 0,
              "items": { "type": "string" }
            }
          }
        },
        "custodyAggregate": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "bankId",
            "privateBankSchemaVersion",
            "generationProtocolVersion",
            "seedCount",
            "commitmentAlgorithm",
            "orderedPayloadCommitment",
            "custodianAttestationReference",
            "custodianAttestationStatus"
          ],
          "properties": {
            "bankId": { "type": "string", "minLength": 1 },
            "privateBankSchemaVersion": { "type": "string", "minLength": 1 },
            "generationProtocolVersion": { "type": "string", "minLength": 1 },
            "seedCount": { "type": "integer", "const": 80 },
            "commitmentAlgorithm": { "type": "string", "const": "HMAC-SHA-256" },
            "orderedPayloadCommitment": { "type": "string", "pattern": "^[0-9a-f]{64}$" },
            "custodianAttestationReference": { "type": "string", "minLength": 1 },
            "custodianAttestationStatus": { "type": "string", "const": "accepted" }
          }
        },
        "executionAggregate": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "expectedTotalSimulations",
            "actualTotalSimulations",
            "expectedHardSimulations",
            "actualHardSimulations",
            "memberSimulationCoverage",
            "expectedAsymmetricForward",
            "actualAsymmetricForward",
            "expectedAsymmetricSwapped",
            "actualAsymmetricSwapped"
          ],
          "properties": {
            "expectedTotalSimulations": { "type": "integer", "const": 480 },
            "actualTotalSimulations": { "type": "integer", "const": 480 },
            "expectedHardSimulations": { "type": "integer", "const": 240 },
            "actualHardSimulations": { "type": "integer", "const": 240 },
            "memberSimulationCoverage": {
              "type": "array",
              "minItems": 5,
              "maxItems": 5,
              "items": { "$ref": "#/$defs/memberCoverage" }
            },
            "expectedAsymmetricForward": { "type": "integer", "const": 80 },
            "actualAsymmetricForward": { "type": "integer", "const": 80 },
            "expectedAsymmetricSwapped": { "type": "integer", "const": 80 },
            "actualAsymmetricSwapped": { "type": "integer", "const": 80 }
          }
        },
        "memberCoverage": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "memberId",
            "expectedSimulations",
            "actualSimulations",
            "expectedRoleAssignments",
            "actualRoleAssignments"
          ],
          "properties": {
            "memberId": { "type": "string", "minLength": 1 },
            "expectedSimulations": { "type": "integer", "enum": [80, 160] },
            "actualSimulations": { "type": "integer", "enum": [80, 160] },
            "expectedRoleAssignments": { "type": "integer", "enum": [1, 2] },
            "actualRoleAssignments": { "type": "integer", "enum": [1, 2] }
          }
        },
        "aggregateFacts": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "outcomes",
            "finishMethods",
            "lifecycle",
            "qualification",
            "resistedTransitions",
            "firstRoundRates",
            "terminalDisableIncidence",
            "componentDisableCounts"
          ],
          "properties": {
            "outcomes": { "$ref": "#/$defs/outcomes" },
            "finishMethods": { "$ref": "#/$defs/finishMethods" },
            "lifecycle": { "$ref": "#/$defs/lifecycle" },
            "qualification": { "$ref": "#/$defs/qualification" },
            "resistedTransitions": { "type": "integer", "minimum": 0 },
            "firstRoundRates": { "$ref": "#/$defs/firstRoundRates" },
            "terminalDisableIncidence": { "$ref": "#/$defs/countRate" },
            "componentDisableCounts": { "$ref": "#/$defs/componentDisableCounts" }
          }
        },
        "outcomes": {
          "type": "object",
          "additionalProperties": false,
          "required": ["fighterAWins", "fighterBWins", "draws"],
          "properties": {
            "fighterAWins": { "type": "integer", "minimum": 0 },
            "fighterBWins": { "type": "integer", "minimum": 0 },
            "draws": { "type": "integer", "minimum": 0 }
          }
        },
        "finishMethods": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "destructionCount",
            "destructionRate",
            "immobilisationCount",
            "immobilisationRate",
            "judgesCount",
            "judgesRate"
          ],
          "properties": {
            "destructionCount": { "type": "integer", "minimum": 0 },
            "destructionRate": { "$ref": "#/$defs/rate" },
            "immobilisationCount": { "type": "integer", "minimum": 0 },
            "immobilisationRate": { "$ref": "#/$defs/rate" },
            "judgesCount": { "type": "integer", "minimum": 0 },
            "judgesRate": { "$ref": "#/$defs/rate" }
          }
        },
        "lifecycle": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "totalDamagedTransitions",
            "totalDisabledTransitions",
            "invalidLifecycleTransitions",
            "invalidGuardTransitionErrors",
            "immobilisationsWithoutDisabledMobility",
            "mobilityDisablesNotEndingRound",
            "matchesWithAnyDisable",
            "damagedToDisabledTransitions"
          ],
          "properties": {
            "totalDamagedTransitions": { "type": "integer", "minimum": 0 },
            "totalDisabledTransitions": { "type": "integer", "minimum": 0 },
            "invalidLifecycleTransitions": { "type": "integer", "minimum": 0 },
            "invalidGuardTransitionErrors": { "type": "integer", "minimum": 0 },
            "immobilisationsWithoutDisabledMobility": { "type": "integer", "minimum": 0 },
            "mobilityDisablesNotEndingRound": { "type": "integer", "minimum": 0 },
            "matchesWithAnyDisable": { "type": "integer", "minimum": 0 },
            "damagedToDisabledTransitions": { "type": "integer", "minimum": 0 }
          }
        },
        "qualification": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "totalQualifyingHits",
            "totalSelectedQualificationFacts",
            "missingSelectedQualificationFacts",
            "selectionsLinkedToNonQualifyingHits",
            "qualifyingHitRate"
          ],
          "properties": {
            "totalQualifyingHits": { "type": "integer", "minimum": 0 },
            "totalSelectedQualificationFacts": { "type": "integer", "minimum": 0 },
            "missingSelectedQualificationFacts": { "type": "integer", "minimum": 0 },
            "selectionsLinkedToNonQualifyingHits": { "type": "integer", "minimum": 0 },
            "qualifyingHitRate": { "$ref": "#/$defs/rate" }
          }
        },
        "firstRoundRates": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "immobilisationRate",
            "terminalDisableRate",
            "terminalDisableCount"
          ],
          "properties": {
            "immobilisationRate": { "$ref": "#/$defs/rate" },
            "terminalDisableRate": { "$ref": "#/$defs/rate" },
            "terminalDisableCount": { "type": "integer", "minimum": 0 }
          }
        },
        "countRate": {
          "type": "object",
          "additionalProperties": false,
          "required": ["count", "rate"],
          "properties": {
            "count": { "type": "integer", "minimum": 0 },
            "rate": { "$ref": "#/$defs/rate" }
          }
        },
        "componentDisableCounts": {
          "type": "object",
          "additionalProperties": false,
          "required": ["mobility", "weapon", "utility"],
          "properties": {
            "mobility": { "type": "integer", "minimum": 0 },
            "weapon": { "type": "integer", "minimum": 0 },
            "utility": { "type": "integer", "minimum": 0 }
          }
        },
        "memberAggregate": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "memberId",
            "memberChecksum",
            "classification",
            "expectedSimulations",
            "actualSimulations",
            "roleCoverage",
            "outcomes",
            "finishMethods",
            "lifecycle",
            "qualification",
            "resistedTransitions",
            "firstRoundRates",
            "terminalDisableIncidence",
            "componentDisableCounts",
            "stage2Gates"
          ],
          "properties": {
            "memberId": { "type": "string", "minLength": 1 },
            "memberChecksum": { "type": "string", "pattern": "^[0-9a-f]{16}$" },
            "classification": {
              "type": "string",
              "enum": ["hard-acceptance", "diagnostic"]
            },
            "expectedSimulations": { "type": "integer", "enum": [80, 160] },
            "actualSimulations": { "type": "integer", "enum": [80, 160] },
            "roleCoverage": {
              "type": "object",
              "additionalProperties": false,
              "required": ["expectedRoleAssignments", "actualRoleAssignments"],
              "properties": {
                "expectedRoleAssignments": { "type": "integer", "enum": [1, 2] },
                "actualRoleAssignments": { "type": "integer", "enum": [1, 2] }
              }
            },
            "outcomes": { "$ref": "#/$defs/outcomes" },
            "finishMethods": { "$ref": "#/$defs/finishMethods" },
            "lifecycle": { "$ref": "#/$defs/lifecycle" },
            "qualification": { "$ref": "#/$defs/qualification" },
            "resistedTransitions": { "type": "integer", "minimum": 0 },
            "firstRoundRates": { "$ref": "#/$defs/firstRoundRates" },
            "terminalDisableIncidence": { "$ref": "#/$defs/countRate" },
            "componentDisableCounts": { "$ref": "#/$defs/componentDisableCounts" },
            "stage2Gates": {
              "type": "array",
              "items": { "$ref": "#/$defs/gateResult" },
              "uniqueItems": false
            }
          }
        },
        "gateResult": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "gateId",
            "scope",
            "memberId",
            "observed",
            "expectedRule",
            "denominator",
            "status"
          ],
          "properties": {
            "gateId": { "type": "string", "minLength": 1 },
            "scope": { "type": "string", "enum": ["hard-member", "special", "suite"] },
            "memberId": { "type": ["string", "null"] },
            "observed": { "type": "number" },
            "expectedRule": { "type": "string", "minLength": 1 },
            "denominator": { "type": "integer", "minimum": 0 },
            "status": { "type": "string", "enum": ["pass", "fail", "not-applicable"] }
          }
        },
        "stage2Aggregate": {
          "type": "object",
          "additionalProperties": false,
          "required": ["qualification", "hardMemberGates", "specialGates", "suiteGates"],
          "properties": {
            "qualification": { "type": "string", "enum": ["pass", "fail"] },
            "hardMemberGates": {
              "type": "array",
              "minItems": 30,
              "maxItems": 30,
              "items": { "$ref": "#/$defs/gateResult" }
            },
            "specialGates": {
              "type": "array",
              "minItems": 3,
              "maxItems": 3,
              "items": { "$ref": "#/$defs/gateResult" }
            },
            "suiteGates": {
              "type": "array",
              "minItems": 2,
              "maxItems": 2,
              "items": { "$ref": "#/$defs/gateResult" }
            }
          }
        },
        "stage3Comparison": {
          "type": "object",
          "additionalProperties": false,
          "required": ["metricId", "observed", "denominator", "expectedRule", "status"],
          "properties": {
            "metricId": {
              "type": "string",
              "enum": [
                "drawRate",
                "destructionRate",
                "immobilisationRate",
                "judgesRate",
                "maximumIndividualFinishMethodRate",
                "averageRounds",
                "roundCapIncidence",
                "componentDominance"
              ]
            },
            "observed": { "type": "number" },
            "denominator": { "type": "integer", "minimum": 0 },
            "expectedRule": { "type": "string", "minLength": 1 },
            "status": {
              "type": "string",
              "enum": ["pass", "out-of-range", "not-applicable"]
            }
          }
        },
        "componentDominance": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "terminalDisableDenominator",
            "mobilityCount",
            "weaponCount",
            "utilityCount",
            "mobilityShare",
            "weaponShare",
            "utilityShare",
            "maxCategoryShare"
          ],
          "properties": {
            "terminalDisableDenominator": { "type": "integer", "minimum": 0 },
            "mobilityCount": { "type": "integer", "minimum": 0 },
            "weaponCount": { "type": "integer", "minimum": 0 },
            "utilityCount": { "type": "integer", "minimum": 0 },
            "mobilityShare": { "$ref": "#/$defs/rate" },
            "weaponShare": { "$ref": "#/$defs/rate" },
            "utilityShare": { "$ref": "#/$defs/rate" },
            "maxCategoryShare": { "$ref": "#/$defs/rate" }
          }
        },
        "finalIntegrity": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "finite",
            "averageFinalIntegrityA",
            "averageFinalIntegrityB",
            "averageFinalIntegrityDifference"
          ],
          "properties": {
            "finite": { "type": "boolean", "const": true },
            "averageFinalIntegrityA": { "type": "number" },
            "averageFinalIntegrityB": { "type": "number" },
            "averageFinalIntegrityDifference": { "type": "number" }
          }
        },
        "stage3MetricFacts": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "drawRate",
            "destructionRate",
            "immobilisationRate",
            "judgesRate",
            "maximumIndividualFinishMethodRate",
            "averageRounds",
            "roundCapIncidence"
          ],
          "properties": {
            "drawRate": { "$ref": "#/$defs/rate" },
            "destructionRate": { "$ref": "#/$defs/rate" },
            "immobilisationRate": { "$ref": "#/$defs/rate" },
            "judgesRate": { "$ref": "#/$defs/rate" },
            "maximumIndividualFinishMethodRate": { "$ref": "#/$defs/rate" },
            "averageRounds": { "type": "number", "minimum": 0 },
            "roundCapIncidence": { "$ref": "#/$defs/rate" }
          }
        },
        "diagnosticAggregate": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "memberId",
            "expectedSimulations",
            "actualSimulations",
            "aggregateFacts",
            "stage3MetricFacts",
            "finite"
          ],
          "properties": {
            "memberId": { "type": "string", "minLength": 1 },
            "expectedSimulations": { "type": "integer", "enum": [80, 160] },
            "actualSimulations": { "type": "integer", "enum": [80, 160] },
            "aggregateFacts": { "$ref": "#/$defs/aggregateFacts" },
            "stage3MetricFacts": { "$ref": "#/$defs/stage3MetricFacts" },
            "finite": { "type": "boolean", "const": true }
          }
        },
        "asymmetricSide": {
          "type": "object",
          "additionalProperties": false,
          "required": ["simulations", "aggregateFacts", "stage3MetricFacts", "finite"],
          "properties": {
            "simulations": { "type": "integer", "const": 80 },
            "aggregateFacts": { "$ref": "#/$defs/aggregateFacts" },
            "stage3MetricFacts": { "$ref": "#/$defs/stage3MetricFacts" },
            "finite": { "type": "boolean", "const": true }
          }
        },
        "stage3Aggregate": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "hardDenominator",
            "comparisons",
            "componentDominance",
            "finalIntegrity",
            "glassDiagnostic",
            "asymmetricDiagnostic"
          ],
          "properties": {
            "hardDenominator": { "type": "integer", "const": 240 },
            "comparisons": {
              "type": "array",
              "minItems": 8,
              "maxItems": 8,
              "items": { "$ref": "#/$defs/stage3Comparison" }
            },
            "componentDominance": { "$ref": "#/$defs/componentDominance" },
            "finalIntegrity": { "$ref": "#/$defs/finalIntegrity" },
            "glassDiagnostic": { "$ref": "#/$defs/diagnosticAggregate" },
            "asymmetricDiagnostic": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "memberId",
                "expectedForward",
                "actualForward",
                "expectedSwapped",
                "actualSwapped",
                "forward",
                "swapped"
              ],
              "properties": {
                "memberId": { "type": "string", "const": "bulwark-vs-glass-cannon" },
                "expectedForward": { "type": "integer", "const": 80 },
                "actualForward": { "type": "integer", "const": 80 },
                "expectedSwapped": { "type": "integer", "const": 80 },
                "actualSwapped": { "type": "integer", "const": 80 },
                "forward": { "$ref": "#/$defs/asymmetricSide" },
                "swapped": { "$ref": "#/$defs/asymmetricSide" }
              }
            }
          }
        },
        "integrity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["status", "errorCodes"],
          "properties": {
            "status": { "type": "string", "enum": ["valid", "invalid"] },
            "errorCodes": {
              "type": "array",
              "items": { "type": "string" },
              "uniqueItems": true
            }
          }
        },
        "rate": { "type": "number", "minimum": 0, "maximum": 1 }
      }
    },
    "preflightResult": {
      "type": "object",
      "additionalProperties": false,
      "required": ["schemaVersion", "status", "reasonCodes"],
      "properties": {
        "schemaVersion": { "type": "string", "const": "1" },
        "status": {
          "type": "string",
          "enum": ["READY_FOR_PRIVATE_RELEASE", "REJECTED_BEFORE_CONFIRMATION"]
        },
        "reasonCodes": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "CONTRACT_IDENTITY_MISMATCH",
              "CANDIDATE_IDENTITY_MISMATCH",
              "DEVELOPMENT_EVIDENCE_MISMATCH",
              "FIXTURE_RUNTIME_MISMATCH",
              "EXECUTOR_FREEZE_MISMATCH",
              "CUSTODIAN_METADATA_INVALID",
              "COMMITMENT_METADATA_INVALID",
              "ATTESTATION_NOT_ACCEPTED",
              "TOPOLOGY_BINDING_MISMATCH",
              "SCHEMA_VERSION_UNSUPPORTED"
            ]
          },
          "uniqueItems": true
        }
      }
    },
    "arrayOrder": {
      "members": [
        "bulwark-guarded-mirror",
        "bulwark-unguarded-mirror",
        "representative-light-mirror",
        "glass-cannon-mirror",
        "bulwark-vs-glass-cannon"
      ],
      "hardMemberGates": "member order above, then the ten frozen gate order",
      "specialGates": [
        "guarded-resistance-observable",
        "unguarded-resistance-absent",
        "representative-light-first-round-terminal-disable"
      ],
      "suiteGates": ["damaged-to-disabled-positive", "component-terminal-dominance"],
      "stage3Comparisons": [
        "drawRate",
        "destructionRate",
        "immobilisationRate",
        "judgesRate",
        "maximumIndividualFinishMethodRate",
        "averageRounds",
        "roundCapIncidence",
        "componentDominance"
      ],
      "nonPassingStage2GateIds": "hardMemberGates then specialGates then suiteGates, retaining source order",
      "reasonCodes": "closed enum declaration order"
    },
    "contractIntegrityErrorCodes": [
      "CONTRACT_RESULT_SHAPE_MISMATCH",
      "CONTRACT_IDENTITY_MISMATCH",
      "CONTRACT_POLICY_MISMATCH",
      "FORBIDDEN_PRIVATE_FIELD_PRESENT"
    ],
    "reportIntegrityErrorCodes": [
      "REPORT_RESULT_SHAPE_MISMATCH",
      "REPORT_INTEGRITY_HASH_MISMATCH",
      "REPORT_PROVENANCE_MISMATCH",
      "REPORT_AGGREGATE_INCONSISTENCY"
    ],
    "forbiddenFieldNames": [
      "seeds",
      "orderedPrivateSeeds",
      "seedOrder",
      "seedIndex",
      "seedIndexes",
      "generationEntropy",
      "generationInput",
      "hmacSecret",
      "perSeedResults",
      "perMatchRecords",
      "matchRecords",
      "replayRecords",
      "eventStreams",
      "seedResultPairing",
      "debug",
      "privateDiagnostics"
    ],
    "exactKeyValidation": {
      "recursive": true,
      "missingKeysRejected": true,
      "extraKeysRejected": true,
      "wrongTypesRejected": true,
      "wrongEnumsRejected": true,
      "duplicateIdsRejected": true,
      "countInconsistencyRejected": true,
      "forbiddenFieldsRejectedAnywhere": true
    },
    "hmacVerificationBoundary": {
      "executorReceivesSecret": false,
      "executorRecomputesHmac": false,
      "executorMayValidatePublicCommitmentMetadata": true,
      "executorMayValidateCustodianAuthenticatedEnvelope": true,
      "custodianRecomputesHmac": true,
      "futureVerificationOracleRequiresNewGovernance": true
    }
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

The recorded checksum is `f374481f64b99f01`. The pre-D89.1 checksum
`4341c50bb8e6e75f` is historical and is not accepted for the corrected
contract. No bank ID, HMAC secret,
commitment, seed or attestation is created by D89.
