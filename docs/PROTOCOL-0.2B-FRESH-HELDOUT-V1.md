# 0.2B Fresh Held-Out Confirmation Contract v1

**Status:** Accepted by D89 and clarified by D89.1/D89.2<br>
**Contract ID:** `component-lifecycle-fresh-heldout-v1`<br>
**Contract version:** `1`<br>
**Contract checksum:** `c794b5072682ee4d`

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
    "contractChecksum": "c794b5072682ee4d"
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

## Public preflight and discriminated confirmation results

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
`reasonCodes` are a non-empty, deterministic array drawn only from the closed
preflight enum frozen in the canonical schema. A successful preflight is
recorded in either post-begin result variant with
`preflight.status = READY_FOR_PRIVATE_RELEASE` and an empty reason-code array.
No rejected preflight is a confirmation report.

After confirmation begins, the public report is an exact discriminated union
of two variants. The discriminator is `resultKind` and has no third value:

```text
COMPLETE_CONFIRMATION_RESULT
INDETERMINATE_CONFIRMATION_RESULT
```

### COMPLETE_CONFIRMATION_RESULT

This variant is the only variant that may contain combat aggregates. It is
permitted only when the frozen execution and aggregate report are complete
enough to make a trustworthy qualification decision. It requires
`resultKind = "COMPLETE_CONFIRMATION_RESULT"`, `result = "PASS" | "FAIL"`,
valid contract/report integrity, complete 480/240 execution and all five
complete member, Stage 2 and Stage 3 structures.

The exact counts are 480 total, 240 hard, 80 guarded, 80 unguarded, 80
representative-light, 80 Glass Cannon, 160 asymmetric, 80 asymmetric forward
and 80 asymmetric swapped. `indeterminateReasonCodes` is exactly `[]`.

PASS is permitted if and only if every Stage 2 gate status is exactly `pass`
and all other contract, provenance, count, coverage, report and integrity
requirements hold. FAIL is permitted if and only if execution, provenance and
report integrity are complete and valid and at least one Stage 2 gate has
status `fail` or `not-applicable`. Stage 3 remains mandatory and diagnostic-
only for both PASS and FAIL; its out-of-range values never change Stage 2
qualification.

### INDETERMINATE_CONFIRMATION_RESULT

This variant requires
`resultKind = "INDETERMINATE_CONFIRMATION_RESULT"` and
`result = "INDETERMINATE"`. It exists only after confirmation begins, when the
bank is already `SPENT`, and represents a post-begin run for which a
trustworthy complete qualification decision cannot be released.

It may contain zero through 480 completed simulations, zero through 240
completed hard simulations, partial per-member execution progress and partial
asymmetric forward/swapped progress. It contains no combat aggregates of any
kind: no W/L/D, finish-method, lifecycle, qualification, component-disable,
Stage 2, Stage 3, final-integrity or partial member-checksum evidence.

The public INDETERMINATE variant contains only frozen public
identity/provenance, the successful preflight record, custody public
metadata/commitment/attestation reference, exact execution-progress counts,
the result, a non-empty closed reason-code array, bounded contract/report
integrity status/error codes and its own deterministic report checksum.
`nonPassingStage2GateIds` and all aggregate sections are absent.

If a trustworthy progress count cannot be recovered, the exact progress
fields defined by the schema are `null`; zero must never be fabricated. The
schema's `progressCountsRecoverable` flag is `true` only when every actual
progress field is an integer and all count-consistency rules can be checked.
It is `false` only when every actual progress field is `null`, and then
`INCOMPLETE_EXECUTION` is required. Partial numeric progress is allowed only
with `progressCountsRecoverable = true`.

Both variants use the same recursive sorted-key public report checksum method,
but each variant hashes its own exact object excluding only its own
`reportChecksum` field. No timestamps or machine-local paths participate.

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

The public confirmation report uses schema version `1` and is the exact
discriminated union in `releaseSchema.resultUnion` in the canonical checksum
input below. Its two concrete schemas are
`releaseSchema.completeConfirmationResult` and
`releaseSchema.indeterminateConfirmationResult`. Each freezes every property
name, nesting level, array order, required key, primitive type, enum,
nullability rule, array length and `additionalProperties: false` rule.

The validator must reject a missing key, extra key, wrong type, wrong enum,
wrong result discriminator, wrong member/gate order, duplicate member ID,
duplicate gate ID, inconsistent count, invalid nullable-progress combination,
or any forbidden private field at any nesting level.

The complete variant has exactly these top-level keys, in this array order:

```text
schemaVersion, resultKind, preflight, confirmationContract, candidate,
developmentProtocol, d87, fixtureDefinition, runtime, custody, execution,
members, stage2, stage3, result, nonPassingStage2GateIds,
indeterminateReasonCodes, contractIntegrity, reportIntegrity, reportChecksum
```

The INDETERMINATE variant has exactly these top-level keys:

```text
schemaVersion, resultKind, preflight, confirmationContract, candidate,
developmentProtocol, d87, fixtureDefinition, runtime, custody,
confirmationState, executionProgress, result, indeterminateReasonCodes,
contractIntegrity, reportIntegrity, reportChecksum
```

Only the complete variant contains five member aggregate objects, Stage 2,
Stage 3 or any combat-derived aggregate. The INDETERMINATE variant contains
only progress counts and no partial combat evidence. Its exact nullable
progress and count-consistency rules are frozen in the canonical input.

The complete Stage 2 section contains every hard-member, special and suite
gate. Each gate result has exactly `gateId`, `scope`, `memberId`, `observed`,
`expectedRule`, `denominator` and `status`; `observed` is numeric, `memberId`
is a string for member/special gates and JSON `null` for suite gates, and
status is exactly `pass`, `fail` or `not-applicable`. The complete variant's
`nonPassingStage2GateIds` array is the deterministic concatenation of
non-passing gate IDs in hard-member, special, then suite array order;
`not-applicable` IDs are included. It is empty for PASS and non-empty for
FAIL.

The complete Stage 3 section contains all eight frozen hard diagnostics with
observed value, denominator, expected rule and status (`pass`, `out-of-range`
or `not-applicable`), hard denominator, component counts/shares, finite final
integrity aggregates, complete Glass diagnostic aggregates and asymmetric
forward/swapped diagnostic aggregates. Stage 3 never controls confirmation
PASS/FAIL.

Both variants contain bounded contract/report integrity objects. For either
object, `status = valid` requires `errorCodes = []`; `status = invalid`
requires at least one applicable code from that variant's closed enum. No
private diagnostic text is released.

Neither variant may contain individual seeds, seed order, seed indexes mapped
to results, generation entropy/input, the HMAC secret, per-seed results,
per-match records, replay records, detailed event streams, seed/result pairing
material, private diagnostic text or an optional hidden debug appendix. The
closed forbidden-field list and recursive exact-key rules are part of the
canonical checksum input.

## Deterministic public report checksum

Each result variant has its own deterministic public report checksum. The
checksum is calculated over that exact variant object excluding only its own
`reportChecksum` field. It uses recursive sorted-key canonical JSON, preserves
array order, and uses SHA-256 with the first 16 lowercase hexadecimal
characters. Operator timestamps and machine-local paths must not affect either
variant checksum.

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
confirmation executor, public preflight, complete aggregate report builder,
indeterminate-attempt report builder and validators, with no fresh bank,
held-out material or execution.

## Canonical checksum input

The following complete object is the checksum input. The checksum is excluded
from its own input. It is serialized with the repository's recursive
sorted-key canonical JSON function, preserving array order, hashed with
SHA-256, and truncated to the first 16 lowercase hexadecimal characters.

The released result schemas must also carry the exact contract checksum, so the
four self-referential copies are excluded as the contract's own checksum
fields: the complete-schema checksum `const`, the indeterminate-schema
checksum `const`,
`releaseSchema.identityConstants.confirmationContractChecksum`, and
`releaseSchema.contractChecksumSelfBinding.exactReleasedValue`. These are the
only excluded paths. All union, identity, progress, firewall, integrity and
rule content remains in the canonical input.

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
    "resultKindDiscriminator": {
      "property": "resultKind",
      "values": ["COMPLETE_CONFIRMATION_RESULT", "INDETERMINATE_CONFIRMATION_RESULT"]
    },
    "completeVariant": {
      "resultKind": "COMPLETE_CONFIRMATION_RESULT",
      "allowedResults": ["PASS", "FAIL"],
      "requiresActualTotalSimulations": 480,
      "requiresActualHardSimulations": 240,
      "requiresMemberSimulations": {
        "bulwark-guarded-mirror": 80,
        "bulwark-unguarded-mirror": 80,
        "representative-light-mirror": 80,
        "glass-cannon-mirror": 80,
        "bulwark-vs-glass-cannon": 160
      },
      "requiresAsymmetricForward": 80,
      "requiresAsymmetricSwapped": 80,
      "indeterminateReasonCodes": [],
      "contractIntegrity": "valid",
      "reportIntegrity": "valid",
      "requiresCompleteMembersStage2Stage3": true
    },
    "indeterminateVariant": {
      "resultKind": "INDETERMINATE_CONFIRMATION_RESULT",
      "result": "INDETERMINATE",
      "confirmationMustHaveBegun": true,
      "bankState": "SPENT",
      "requiresNonEmptyIndeterminateReasonCodes": true,
      "allowsActualTotalRange": [0, 480],
      "allowsActualHardRange": [0, 240],
      "partialCombatAggregates": false,
      "aggregateSectionsAbsent": [
        "members",
        "stage2",
        "stage3",
        "nonPassingStage2GateIds"
      ]
    },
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
    "stage3MandatoryOnlyForCompleteVariant": true,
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
    "resultUnion": {
      "oneOf": [
        { "$ref": "#/completeConfirmationResult" },
        { "$ref": "#/indeterminateConfirmationResult" }
      ],
      "discriminator": {
        "propertyName": "resultKind",
        "mapping": {
          "COMPLETE_CONFIRMATION_RESULT": "#/completeConfirmationResult",
          "INDETERMINATE_CONFIRMATION_RESULT": "#/indeterminateConfirmationResult"
        }
      }
    },
    "completeConfirmationResult": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "schemaVersion",
        "resultKind",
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
        "resultKind": { "type": "string", "const": "COMPLETE_CONFIRMATION_RESULT" },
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
          "prefixItems": [
            {
              "allOf": [
                { "$ref": "#/$defs/memberAggregate" },
                {
                  "properties": {
                    "memberId": { "const": "bulwark-guarded-mirror" },
                    "memberChecksum": { "const": "a713b1e15f5730eb" },
                    "classification": { "const": "hard-acceptance" },
                    "expectedSimulations": { "const": 80 },
                    "actualSimulations": { "const": 80 },
                    "roleCoverage": {
                      "properties": {
                        "expectedRoleAssignments": { "const": 1 },
                        "actualRoleAssignments": { "const": 1 }
                      }
                    }
                  }
                }
              ]
            },
            {
              "allOf": [
                { "$ref": "#/$defs/memberAggregate" },
                {
                  "properties": {
                    "memberId": { "const": "bulwark-unguarded-mirror" },
                    "memberChecksum": { "const": "2ad826660516ea92" },
                    "classification": { "const": "hard-acceptance" },
                    "expectedSimulations": { "const": 80 },
                    "actualSimulations": { "const": 80 },
                    "roleCoverage": {
                      "properties": {
                        "expectedRoleAssignments": { "const": 1 },
                        "actualRoleAssignments": { "const": 1 }
                      }
                    }
                  }
                }
              ]
            },
            {
              "allOf": [
                { "$ref": "#/$defs/memberAggregate" },
                {
                  "properties": {
                    "memberId": { "const": "representative-light-mirror" },
                    "memberChecksum": { "const": "969b24090087c25b" },
                    "classification": { "const": "hard-acceptance" },
                    "expectedSimulations": { "const": 80 },
                    "actualSimulations": { "const": 80 },
                    "roleCoverage": {
                      "properties": {
                        "expectedRoleAssignments": { "const": 1 },
                        "actualRoleAssignments": { "const": 1 }
                      }
                    }
                  }
                }
              ]
            },
            {
              "allOf": [
                { "$ref": "#/$defs/memberAggregate" },
                {
                  "properties": {
                    "memberId": { "const": "glass-cannon-mirror" },
                    "memberChecksum": { "const": "fbb565ffd1008562" },
                    "classification": { "const": "diagnostic" },
                    "expectedSimulations": { "const": 80 },
                    "actualSimulations": { "const": 80 },
                    "roleCoverage": {
                      "properties": {
                        "expectedRoleAssignments": { "const": 1 },
                        "actualRoleAssignments": { "const": 1 }
                      }
                    }
                  }
                }
              ]
            },
            {
              "allOf": [
                { "$ref": "#/$defs/memberAggregate" },
                {
                  "properties": {
                    "memberId": { "const": "bulwark-vs-glass-cannon" },
                    "memberChecksum": { "const": "0290f77353a407f4" },
                    "classification": { "const": "diagnostic" },
                    "expectedSimulations": { "const": 160 },
                    "actualSimulations": { "const": 160 },
                    "roleCoverage": {
                      "properties": {
                        "expectedRoleAssignments": { "const": 2 },
                        "actualRoleAssignments": { "const": 2 }
                      }
                    }
                  }
                }
              ]
            }
          ],
          "items": false
        },
        "stage2": { "$ref": "#/$defs/stage2Aggregate" },
        "stage3": { "$ref": "#/$defs/stage3Aggregate" },
        "result": {
          "type": "string",
          "enum": ["PASS", "FAIL"]
        },
        "nonPassingStage2GateIds": {
          "type": "array",
          "items": { "type": "string", "minLength": 1 },
          "uniqueItems": true
        },
        "indeterminateReasonCodes": {
          "type": "array",
          "minItems": 0,
          "maxItems": 0,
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
        "contractIntegrity": { "$ref": "#/$defs/contractIntegrity" },
        "reportIntegrity": { "$ref": "#/$defs/reportIntegrity" },
        "reportChecksum": {
          "type": "string",
          "pattern": "^[0-9a-f]{16}$"
        }
      },
      "allOf": [
        {
          "if": { "properties": { "result": { "const": "PASS" } } },
          "then": { "properties": { "nonPassingStage2GateIds": { "maxItems": 0 } } }
        },
        {
          "if": { "properties": { "result": { "const": "FAIL" } } },
          "then": { "properties": { "nonPassingStage2GateIds": { "minItems": 1 } } }
        },
        {
          "properties": {
            "contractIntegrity": { "properties": { "status": { "const": "valid" } } },
            "reportIntegrity": { "properties": { "status": { "const": "valid" } } }
          }
        }
      ],
      "$defs": {
        "contractIdentity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["id", "version", "checksum"],
          "properties": {
            "id": { "type": "string", "const": "component-lifecycle-fresh-heldout-v1" },
            "version": { "type": "string", "const": "1" },
            "checksum": {
              "type": "string",
              "const": "c794b5072682ee4d"
            }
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
            "commit": {
              "type": "string",
              "const": "77090e130f549022d52268b55bcc1218c0c75b01"
            },
            "reportChecksum": { "type": "string", "const": "93ec18446d27a13f" },
            "jsonSha256": {
              "type": "string",
              "const": "0fef37b75708c9fb204b4557ad6d93962002b4b0c95d22edb71efb109f9951ef"
            }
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
              "prefixItems": [
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberCoverage" },
                    {
                      "properties": {
                        "memberId": { "const": "bulwark-guarded-mirror" },
                        "expectedSimulations": { "const": 80 },
                        "expectedRoleAssignments": { "const": 1 },
                        "actualSimulations": { "const": 80 },
                        "actualRoleAssignments": { "const": 1 }
                      }
                    }
                  ]
                },
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberCoverage" },
                    {
                      "properties": {
                        "memberId": { "const": "bulwark-unguarded-mirror" },
                        "expectedSimulations": { "const": 80 },
                        "expectedRoleAssignments": { "const": 1 },
                        "actualSimulations": { "const": 80 },
                        "actualRoleAssignments": { "const": 1 }
                      }
                    }
                  ]
                },
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberCoverage" },
                    {
                      "properties": {
                        "memberId": { "const": "representative-light-mirror" },
                        "expectedSimulations": { "const": 80 },
                        "expectedRoleAssignments": { "const": 1 },
                        "actualSimulations": { "const": 80 },
                        "actualRoleAssignments": { "const": 1 }
                      }
                    }
                  ]
                },
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberCoverage" },
                    {
                      "properties": {
                        "memberId": { "const": "glass-cannon-mirror" },
                        "expectedSimulations": { "const": 80 },
                        "expectedRoleAssignments": { "const": 1 },
                        "actualSimulations": { "const": 80 },
                        "actualRoleAssignments": { "const": 1 }
                      }
                    }
                  ]
                },
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberCoverage" },
                    {
                      "properties": {
                        "memberId": { "const": "bulwark-vs-glass-cannon" },
                        "expectedSimulations": { "const": 160 },
                        "expectedRoleAssignments": { "const": 2 },
                        "actualSimulations": { "const": 160 },
                        "actualRoleAssignments": { "const": 2 }
                      }
                    }
                  ]
                }
              ],
              "items": false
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
        "contractIntegrity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["status", "errorCodes"],
          "properties": {
            "status": { "type": "string", "enum": ["valid", "invalid"] },
            "errorCodes": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "CONTRACT_RESULT_SHAPE_MISMATCH",
                  "CONTRACT_IDENTITY_MISMATCH",
                  "CONTRACT_POLICY_MISMATCH",
                  "FORBIDDEN_PRIVATE_FIELD_PRESENT"
                ]
              },
              "uniqueItems": true
            }
          },
          "oneOf": [
            {
              "properties": {
                "status": { "const": "valid" },
                "errorCodes": { "maxItems": 0 }
              }
            },
            {
              "properties": {
                "status": { "const": "invalid" },
                "errorCodes": { "minItems": 1 }
              }
            }
          ]
        },
        "reportIntegrity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["status", "errorCodes"],
          "properties": {
            "status": { "type": "string", "enum": ["valid", "invalid"] },
            "errorCodes": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "REPORT_RESULT_SHAPE_MISMATCH",
                  "REPORT_INTEGRITY_HASH_MISMATCH",
                  "REPORT_PROVENANCE_MISMATCH",
                  "REPORT_AGGREGATE_INCONSISTENCY"
                ]
              },
              "uniqueItems": true
            }
          },
          "oneOf": [
            {
              "properties": {
                "status": { "const": "valid" },
                "errorCodes": { "maxItems": 0 }
              }
            },
            {
              "properties": {
                "status": { "const": "invalid" },
                "errorCodes": { "minItems": 1 }
              }
            }
          ]
        },
        "integrity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["status", "errorCodes"],
          "properties": {
            "status": { "type": "string", "enum": ["valid", "invalid"] },
            "errorCodes": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "CONTRACT_RESULT_SHAPE_MISMATCH",
                  "CONTRACT_IDENTITY_MISMATCH",
                  "CONTRACT_POLICY_MISMATCH",
                  "FORBIDDEN_PRIVATE_FIELD_PRESENT",
                  "REPORT_RESULT_SHAPE_MISMATCH",
                  "REPORT_INTEGRITY_HASH_MISMATCH",
                  "REPORT_PROVENANCE_MISMATCH",
                  "REPORT_AGGREGATE_INCONSISTENCY"
                ]
              },
              "uniqueItems": true
            }
          },
          "oneOf": [
            {
              "properties": {
                "status": { "const": "valid" },
                "errorCodes": { "maxItems": 0 }
              }
            },
            {
              "properties": {
                "status": { "const": "invalid" },
                "errorCodes": { "minItems": 1 }
              }
            }
          ]
        },
        "rate": { "type": "number", "minimum": 0, "maximum": 1 }
      }
    },
    "indeterminateConfirmationResult": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "schemaVersion",
        "resultKind",
        "preflight",
        "confirmationContract",
        "candidate",
        "developmentProtocol",
        "d87",
        "fixtureDefinition",
        "runtime",
        "custody",
        "confirmationState",
        "executionProgress",
        "result",
        "indeterminateReasonCodes",
        "contractIntegrity",
        "reportIntegrity",
        "reportChecksum"
      ],
      "properties": {
        "schemaVersion": { "type": "string", "const": "1" },
        "resultKind": { "type": "string", "const": "INDETERMINATE_CONFIRMATION_RESULT" },
        "preflight": { "$ref": "#/$defs/successfulPreflight" },
        "confirmationContract": {
          "$ref": "#/$defs/contractIdentity"
        },
        "candidate": { "$ref": "#/$defs/candidateIdentity" },
        "developmentProtocol": {
          "$ref": "#/$defs/protocolIdentity"
        },
        "d87": { "$ref": "#/$defs/d87Identity" },
        "fixtureDefinition": {
          "$ref": "#/$defs/fixtureIdentity"
        },
        "runtime": { "$ref": "#/$defs/runtimeIdentity" },
        "custody": { "$ref": "#/$defs/custodyAggregate" },
        "confirmationState": { "type": "string", "const": "SPENT" },
        "executionProgress": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "expectedTotalSimulations",
            "actualTotalSimulations",
            "expectedHardSimulations",
            "actualHardSimulations",
            "progressCountsRecoverable",
            "memberProgress",
            "expectedAsymmetricForward",
            "actualAsymmetricForward",
            "expectedAsymmetricSwapped",
            "actualAsymmetricSwapped"
          ],
          "properties": {
            "expectedTotalSimulations": { "type": "integer", "const": 480 },
            "actualTotalSimulations": {
              "type": ["integer", "null"],
              "minimum": 0,
              "maximum": 480
            },
            "expectedHardSimulations": { "type": "integer", "const": 240 },
            "actualHardSimulations": {
              "type": ["integer", "null"],
              "minimum": 0,
              "maximum": 240
            },
            "progressCountsRecoverable": { "type": "boolean" },
            "memberProgress": {
              "type": "array",
              "minItems": 5,
              "maxItems": 5,
              "prefixItems": [
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberProgress" },
                    {
                      "properties": {
                        "memberId": { "const": "bulwark-guarded-mirror" },
                        "memberChecksum": { "const": "a713b1e15f5730eb" },
                        "classification": { "const": "hard-acceptance" },
                        "expectedSimulations": { "const": 80 },
                        "expectedRoleAssignments": { "const": 1 },
                        "actualCompletedSimulations": { "maximum": 80 },
                        "actualRoleAssignments": { "maximum": 1 }
                      }
                    }
                  ]
                },
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberProgress" },
                    {
                      "properties": {
                        "memberId": { "const": "bulwark-unguarded-mirror" },
                        "memberChecksum": { "const": "2ad826660516ea92" },
                        "classification": { "const": "hard-acceptance" },
                        "expectedSimulations": { "const": 80 },
                        "expectedRoleAssignments": { "const": 1 },
                        "actualCompletedSimulations": { "maximum": 80 },
                        "actualRoleAssignments": { "maximum": 1 }
                      }
                    }
                  ]
                },
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberProgress" },
                    {
                      "properties": {
                        "memberId": { "const": "representative-light-mirror" },
                        "memberChecksum": { "const": "969b24090087c25b" },
                        "classification": { "const": "hard-acceptance" },
                        "expectedSimulations": { "const": 80 },
                        "expectedRoleAssignments": { "const": 1 },
                        "actualCompletedSimulations": { "maximum": 80 },
                        "actualRoleAssignments": { "maximum": 1 }
                      }
                    }
                  ]
                },
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberProgress" },
                    {
                      "properties": {
                        "memberId": { "const": "glass-cannon-mirror" },
                        "memberChecksum": { "const": "fbb565ffd1008562" },
                        "classification": { "const": "diagnostic" },
                        "expectedSimulations": { "const": 80 },
                        "expectedRoleAssignments": { "const": 1 },
                        "actualCompletedSimulations": { "maximum": 80 },
                        "actualRoleAssignments": { "maximum": 1 }
                      }
                    }
                  ]
                },
                {
                  "allOf": [
                    { "$ref": "#/$defs/memberProgress" },
                    {
                      "properties": {
                        "memberId": { "const": "bulwark-vs-glass-cannon" },
                        "memberChecksum": { "const": "0290f77353a407f4" },
                        "classification": { "const": "diagnostic" },
                        "expectedSimulations": { "const": 160 },
                        "expectedRoleAssignments": { "const": 2 },
                        "actualCompletedSimulations": { "maximum": 160 },
                        "actualRoleAssignments": { "maximum": 2 }
                      }
                    }
                  ]
                }
              ],
              "items": false
            },
            "expectedAsymmetricForward": { "type": "integer", "const": 80 },
            "actualAsymmetricForward": {
              "type": ["integer", "null"],
              "minimum": 0,
              "maximum": 80
            },
            "expectedAsymmetricSwapped": { "type": "integer", "const": 80 },
            "actualAsymmetricSwapped": {
              "type": ["integer", "null"],
              "minimum": 0,
              "maximum": 80
            }
          }
        },
        "result": { "type": "string", "const": "INDETERMINATE" },
        "indeterminateReasonCodes": {
          "type": "array",
          "minItems": 1,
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
        "contractIntegrity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["status", "errorCodes"],
          "properties": {
            "status": { "type": "string", "enum": ["valid", "invalid"] },
            "errorCodes": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "CONTRACT_RESULT_SHAPE_MISMATCH",
                  "CONTRACT_IDENTITY_MISMATCH",
                  "CONTRACT_POLICY_MISMATCH",
                  "FORBIDDEN_PRIVATE_FIELD_PRESENT"
                ]
              },
              "uniqueItems": true
            }
          },
          "oneOf": [
            {
              "properties": {
                "status": { "const": "valid" },
                "errorCodes": { "maxItems": 0 }
              }
            },
            {
              "properties": {
                "status": { "const": "invalid" },
                "errorCodes": { "minItems": 1 }
              }
            }
          ]
        },
        "reportIntegrity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["status", "errorCodes"],
          "properties": {
            "status": { "type": "string", "enum": ["valid", "invalid"] },
            "errorCodes": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "REPORT_RESULT_SHAPE_MISMATCH",
                  "REPORT_INTEGRITY_HASH_MISMATCH",
                  "REPORT_PROVENANCE_MISMATCH",
                  "REPORT_AGGREGATE_INCONSISTENCY"
                ]
              },
              "uniqueItems": true
            }
          },
          "oneOf": [
            {
              "properties": {
                "status": { "const": "valid" },
                "errorCodes": { "maxItems": 0 }
              }
            },
            {
              "properties": {
                "status": { "const": "invalid" },
                "errorCodes": { "minItems": 1 }
              }
            }
          ]
        },
        "reportChecksum": { "type": "string", "pattern": "^[0-9a-f]{16}$" }
      },
      "$defs": {
        "successfulPreflight": {
          "type": "object",
          "additionalProperties": false,
          "required": ["status", "reasonCodes"],
          "properties": {
            "status": { "type": "string", "const": "READY_FOR_PRIVATE_RELEASE" },
            "reasonCodes": {
              "type": "array",
              "maxItems": 0,
              "items": { "type": "string" }
            }
          }
        },
        "contractIdentity": {
          "type": "object",
          "additionalProperties": false,
          "required": ["id", "version", "checksum"],
          "properties": {
            "id": { "type": "string", "const": "component-lifecycle-fresh-heldout-v1" },
            "version": { "type": "string", "const": "1" },
            "checksum": { "type": "string", "const": "c794b5072682ee4d" }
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
            "commit": {
              "type": "string",
              "const": "77090e130f549022d52268b55bcc1218c0c75b01"
            },
            "reportChecksum": { "type": "string", "const": "93ec18446d27a13f" },
            "jsonSha256": {
              "type": "string",
              "const": "0fef37b75708c9fb204b4557ad6d93962002b4b0c95d22edb71efb109f9951ef"
            }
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
        "memberProgress": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "memberId",
            "memberChecksum",
            "classification",
            "expectedSimulations",
            "actualCompletedSimulations",
            "expectedRoleAssignments",
            "actualRoleAssignments"
          ],
          "properties": {
            "memberId": { "type": "string", "minLength": 1 },
            "memberChecksum": { "type": "string", "pattern": "^[0-9a-f]{16}$" },
            "classification": {
              "type": "string",
              "enum": ["hard-acceptance", "diagnostic"]
            },
            "expectedSimulations": { "type": "integer", "enum": [80, 160] },
            "actualCompletedSimulations": {
              "type": ["integer", "null"],
              "minimum": 0,
              "maximum": 160
            },
            "expectedRoleAssignments": { "type": "integer", "enum": [1, 2] },
            "actualRoleAssignments": {
              "type": ["integer", "null"],
              "minimum": 0,
              "maximum": 2
            }
          }
        }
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
    "variantFieldSets": {
      "complete": [
        "schemaVersion",
        "resultKind",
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
      "indeterminate": [
        "schemaVersion",
        "resultKind",
        "preflight",
        "confirmationContract",
        "candidate",
        "developmentProtocol",
        "d87",
        "fixtureDefinition",
        "runtime",
        "custody",
        "confirmationState",
        "executionProgress",
        "result",
        "indeterminateReasonCodes",
        "contractIntegrity",
        "reportIntegrity",
        "reportChecksum"
      ],
      "indeterminateForbiddenAggregateSections": [
        "members",
        "stage2",
        "stage3",
        "nonPassingStage2GateIds"
      ]
    },
    "indeterminateProgressRules": {
      "actualFields": [
        "executionProgress.actualTotalSimulations",
        "executionProgress.actualHardSimulations",
        "executionProgress.memberProgress[*].actualCompletedSimulations",
        "executionProgress.memberProgress[*].actualRoleAssignments",
        "executionProgress.actualAsymmetricForward",
        "executionProgress.actualAsymmetricSwapped"
      ],
      "nullableFields": [
        "executionProgress.actualTotalSimulations",
        "executionProgress.actualHardSimulations",
        "executionProgress.memberProgress[*].actualCompletedSimulations",
        "executionProgress.memberProgress[*].actualRoleAssignments",
        "executionProgress.actualAsymmetricForward",
        "executionProgress.actualAsymmetricSwapped"
      ],
      "recoverableTrue": "every actual field is an integer within its exact bound and all count-consistency rules pass",
      "recoverableFalse": "every actual field is null and INCOMPLETE_EXECUTION is present",
      "partialNumericProgressRequiresRecoverableTrue": true,
      "countEqualities": [
        "actualTotalSimulations equals the sum of the five actual member completed-simulation counts",
        "actualHardSimulations equals the sum of the guarded, unguarded and representative-light actual member counts",
        "bulwark-vs-glass-cannon actual member count equals actualAsymmetricForward plus actualAsymmetricSwapped"
      ],
      "bounds": [
        "actualTotalSimulations is integer 0..480 or null",
        "actualHardSimulations is integer 0..240 or null",
        "guarded, unguarded, representative-light and Glass actual member counts are integer 0..80 or null",
        "bulwark-vs-glass-cannon actual member count is integer 0..160 or null",
        "hard-member actual role assignments are integer 0..1 or null",
        "diagnostic asymmetric actual role assignments are integer 0..2 or null",
        "actualAsymmetricForward is integer 0..80 or null",
        "actualAsymmetricSwapped is integer 0..80 or null"
      ],
      "noInference": "expected values never substitute for actual values and unrecoverable values are null, never fabricated zero"
    },
    "resultVariantIntegrityRules": {
      "complete": [
        "resultKind is COMPLETE_CONFIRMATION_RESULT",
        "result is PASS or FAIL",
        "contractIntegrity.status is valid",
        "reportIntegrity.status is valid",
        "all execution/member/stage2/stage3 structures are complete",
        "indeterminateReasonCodes is empty"
      ],
      "indeterminate": [
        "resultKind is INDETERMINATE_CONFIRMATION_RESULT",
        "result is INDETERMINATE",
        "confirmation began and bank state is SPENT",
        "indeterminateReasonCodes is non-empty",
        "incomplete/progress counts are permitted",
        "no combat aggregate fields exist",
        "contractIntegrity and reportIntegrity may be valid or invalid subject to their bounded enums"
      ]
    },
    "partialCombatAggregateFields": [
      "outcomes",
      "finishMethods",
      "lifecycle",
      "qualification",
      "resistedTransitions",
      "firstRoundRates",
      "terminalDisableIncidence",
      "componentDisableCounts",
      "stage2Gates",
      "stage2",
      "stage3",
      "finalIntegrity",
      "memberOutcomeChecksum"
    ],
    "identityConstants": {
      "confirmationContractId": "component-lifecycle-fresh-heldout-v1",
      "confirmationContractVersion": "1",
      "confirmationContractChecksum": "c794b5072682ee4d",
      "candidateId": "component-impact-armour-band-replacement-v1",
      "candidateChecksum": "a5bc28b5d95e34c0",
      "developmentProtocolId": "component-lifecycle-development-v2",
      "developmentProtocolVersion": "2",
      "developmentProtocolChecksum": "f92aece1c65d9134",
      "d87Commit": "77090e130f549022d52268b55bcc1218c0c75b01",
      "d87ReportChecksum": "93ec18446d27a13f",
      "d87JsonSha256": "0fef37b75708c9fb204b4557ad6d93962002b4b0c95d22edb71efb109f9951ef",
      "fixtureId": "component-lifecycle-v1",
      "fixtureChecksum": "ffc11deb47e6049f",
      "simulatorVersion": "0.2.0",
      "rulesetVersion": "0.2.0",
      "catalogueVersion": "1"
    },
    "memberConstantsInCanonicalOrder": [
      {
        "memberId": "bulwark-guarded-mirror",
        "memberChecksum": "a713b1e15f5730eb",
        "classification": "hard-acceptance",
        "expectedSimulations": 80,
        "expectedRoleAssignments": 1
      },
      {
        "memberId": "bulwark-unguarded-mirror",
        "memberChecksum": "2ad826660516ea92",
        "classification": "hard-acceptance",
        "expectedSimulations": 80,
        "expectedRoleAssignments": 1
      },
      {
        "memberId": "representative-light-mirror",
        "memberChecksum": "969b24090087c25b",
        "classification": "hard-acceptance",
        "expectedSimulations": 80,
        "expectedRoleAssignments": 1
      },
      {
        "memberId": "glass-cannon-mirror",
        "memberChecksum": "fbb565ffd1008562",
        "classification": "diagnostic",
        "expectedSimulations": 80,
        "expectedRoleAssignments": 1
      },
      {
        "memberId": "bulwark-vs-glass-cannon",
        "memberChecksum": "0290f77353a407f4",
        "classification": "diagnostic",
        "expectedSimulations": 160,
        "expectedRoleAssignments": 2
      }
    ],
    "contractChecksumSelfBinding": {
      "schemaPaths": [
        "releaseSchema.completeConfirmationResult.$defs.contractIdentity.properties.checksum.const",
        "releaseSchema.indeterminateConfirmationResult.$defs.contractIdentity.properties.checksum.const"
      ],
      "exactReleasedValue": "c794b5072682ee4d",
      "selfReferentialValueExcludedFromCanonicalHash": true,
      "noOtherIdentityValueExcluded": true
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
    "variantScoped": true,
    "variantField": "resultKind",
    "completeReportChecksumExcludesOnly": "reportChecksum on COMPLETE_CONFIRMATION_RESULT",
    "indeterminateReportChecksumExcludesOnly": "reportChecksum on INDETERMINATE_CONFIRMATION_RESULT",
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

The recorded checksum is `c794b5072682ee4d` with full canonical-input
SHA-256 `c794b5072682ee4d5db9ae19ad79c1cb5da4210f7fd7e43002b543efcdce08bd`.
The D89 checksum `4341c50bb8e6e75f` and D89.1 checksum
`f374481f64b99f01` are superseded historical proposal identities and are not
accepted as the corrected implementation-ready checksum. No bank ID, HMAC secret,
commitment, seed or attestation is created by D89.
