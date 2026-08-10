import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { PerMatchResult } from "../../src/bench/benchmark.types.js";
import {
  FRESH_HELDOUT_CONTRACT_CHECKSUM,
  FRESH_HELDOUT_CONTRACT_ID,
  FRESH_HELDOUT_CONTRACT_VERSION,
  FRESH_HELDOUT_D87_COMMIT,
  FRESH_HELDOUT_D87_JSON_SHA256,
  FRESH_HELDOUT_D87_REPORT_CHECKSUM,
  FRESH_HELDOUT_EXECUTOR_CHECKSUM,
  FRESH_HELDOUT_EXECUTOR_ID,
  FRESH_HELDOUT_EXECUTOR_VERSION,
  FRESH_HELDOUT_FIXTURE_CHECKSUM,
  FRESH_HELDOUT_FIXTURE_ID,
  FRESH_HELDOUT_HARD_SIMULATIONS,
  FRESH_HELDOUT_PREFLIGHT_REJECTED,
  FRESH_HELDOUT_PREFLIGHT_VERSION,
  FRESH_HELDOUT_RESULT_SCHEMA_VERSION,
  FRESH_HELDOUT_TOTAL_SIMULATIONS,
  buildFreshHeldoutCompleteResult,
  buildFreshHeldoutIndeterminateResult,
  runFreshHeldoutPublicPreflight,
  validateFreshHeldoutCompleteResult,
  validateFreshHeldoutConfirmationResult,
  validateFreshHeldoutIndeterminateResult,
  validateFreshHeldoutPublicPreflight,
  type FreshHeldoutCustodyAggregate,
  type FreshHeldoutCompleteResult,
  type FreshHeldoutExecutionProgress,
  type FreshHeldoutMemberExecutionInput,
  type FreshHeldoutPublicPreflightInput,
} from "../../src/bench/fresh-heldout-v1.js";
import {
  assertFreshHeldoutPrivateSeedPartition,
  createFreshHeldoutConfirmationSession,
} from "../../src/bench/run-fresh-heldout-v1.js";
import { loadLifecycleFixtureSuite } from "../../src/bench/lifecycle-fixture-schema.js";
import type { LifecycleAudit } from "../../src/bench/lifecycle-suite.types.js";
import {
  V2_CANDIDATE_BINDING,
  V2_CANDIDATE_CONFIG_CHECKSUM,
  V2_CANDIDATE_ID,
  V2_CONTRACT_CHECKSUM,
  V2_CONTRACT_ID,
  V2_CONTRACT_VERSION,
  V2_SUITE_BINDING,
} from "../../src/bench/lifecycle-v2-harness.js";
import { canonicalStringify } from "../../src/simulator/component-qualification-registry.js";

const emptyAudit: LifecycleAudit = {
  transitionRecords: [],
  invalidTransitions: [],
  factualCompletenessErrors: [],
  guardErrors: [],
  nonQualifyingSelectionErrors: [],
  mobilityDamagedEndingErrors: [],
  mobilityDisabledEndingErrors: [],
  firstRoundTerminalDisableCount: 0,
};

const mockCustody: FreshHeldoutCustodyAggregate = {
  bankId: "synthetic-mock-custodian-bank",
  privateBankSchemaVersion: "synthetic-mock-bank-schema-v1",
  generationProtocolVersion: "synthetic-mock-generation-v1",
  seedCount: 80,
  commitmentAlgorithm: "HMAC-SHA-256",
  orderedPayloadCommitment:
    "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
  custodianAttestationReference: "synthetic-mock-attestation",
  custodianAttestationStatus: "accepted",
};

function preflightInput(): FreshHeldoutPublicPreflightInput {
  return {
    schemaVersion: "1",
    resultSchemaVersion: FRESH_HELDOUT_RESULT_SCHEMA_VERSION,
    publicPreflightVersion: FRESH_HELDOUT_PREFLIGHT_VERSION,
    confirmationContract: {
      id: FRESH_HELDOUT_CONTRACT_ID,
      version: FRESH_HELDOUT_CONTRACT_VERSION,
      checksum: FRESH_HELDOUT_CONTRACT_CHECKSUM,
    },
    candidate: {
      id: V2_CANDIDATE_ID,
      checksum: V2_CANDIDATE_CONFIG_CHECKSUM,
    },
    developmentProtocol: {
      id: V2_CONTRACT_ID,
      version: V2_CONTRACT_VERSION,
      checksum: V2_CONTRACT_CHECKSUM,
    },
    d87: {
      commit: FRESH_HELDOUT_D87_COMMIT,
      reportChecksum: FRESH_HELDOUT_D87_REPORT_CHECKSUM,
      jsonSha256: FRESH_HELDOUT_D87_JSON_SHA256,
    },
    fixtureDefinition: {
      id: FRESH_HELDOUT_FIXTURE_ID,
      checksum: FRESH_HELDOUT_FIXTURE_CHECKSUM,
    },
    runtime: {
      simulatorVersion: "0.2.0",
      rulesetVersion: "0.2.0",
      catalogueVersion: "1",
    },
    executor: {
      id: FRESH_HELDOUT_EXECUTOR_ID,
      version: FRESH_HELDOUT_EXECUTOR_VERSION,
      checksum: FRESH_HELDOUT_EXECUTOR_CHECKSUM,
    },
    custody: mockCustody,
    topology: {
      expectedTotalSimulations: FRESH_HELDOUT_TOTAL_SIMULATIONS,
      expectedHardSimulations: FRESH_HELDOUT_HARD_SIMULATIONS,
      memberSimulationCoverage: V2_SUITE_BINDING.members.map((member) => ({
        memberId: member.memberId,
        expectedSimulations: member.simulations,
        expectedRoleAssignments: member.roleAssignments,
      })),
      expectedAsymmetricForward: 80,
      expectedAsymmetricSwapped: 80,
    },
  };
}

function syntheticMatch(
  seed: number,
  roleSwapped: boolean,
  component: "mobility" | "weapon" | "utility" | null,
  resisted: boolean,
): PerMatchResult {
  const disabled = component !== null;
  const fighterAComponent = component === null ? [] : [component];
  return {
    seed,
    roleSwapped,
    fighterACompetitor: roleSwapped ? "y" : "x",
    fighterBCompetitor: roleSwapped ? "x" : "y",
    winner: "fighter_a",
    method: disabled ? "immobilisation" : "destruction",
    rounds: 2,
    fighterA: {
      machineName: roleSwapped ? "Glass Cannon" : "The Bulwark",
      integrity: 90,
      maxIntegrity: 100,
      mobilityDisabled: component === "mobility",
      weaponDisabled: component === "weapon",
      utilityDisabled: component === "utility",
      disabledComponents: fighterAComponent,
      mobilityDamaged: component === "mobility",
      weaponDamaged: component === "weapon",
      utilityDamaged: component === "utility",
    },
    fighterB: {
      machineName: roleSwapped ? "The Bulwark" : "Glass Cannon",
      integrity: 100,
      maxIntegrity: 100,
      mobilityDisabled: false,
      weaponDisabled: false,
      utilityDisabled: false,
      disabledComponents: [],
      mobilityDamaged: false,
      weaponDamaged: false,
      utilityDamaged: false,
    },
    criticalHits: 0,
    attacksAttempted: 1,
    attacksHit: 1,
    qualifyingHits: 1,
    criticalQualifiedHits: 0,
    highImpactQualifiedHits: 1,
    hitsSatisfyingBothConditions: 1,
    nonQualifyingSuccessfulHits: 0,
    componentDamagedTransitions: disabled ? 1 : 0,
    componentDisabledTransitions: disabled ? 1 : 0,
    componentResistedTransitions: resisted ? 1 : 0,
    guardsSpent: resisted ? 1 : 0,
    guardsLost: 0,
    mobilityDamagedCount: component === "mobility" ? 1 : 0,
    weaponDamagedCount: component === "weapon" ? 1 : 0,
    utilityDamagedCount: component === "utility" ? 1 : 0,
    mobilityDisabledCount: component === "mobility" ? 1 : 0,
    weaponDisabledCount: component === "weapon" ? 1 : 0,
    utilityDisabledCount: component === "utility" ? 1 : 0,
    terminalDisable: disabled,
  };
}

interface SyntheticOptions {
  readonly hardDisabledCount?: number;
}

function syntheticMember(
  memberId: string,
  options: SyntheticOptions = {},
): FreshHeldoutMemberExecutionInput {
  const member = V2_SUITE_BINDING.members.find(
    (candidate) => candidate.memberId === memberId,
  )!;
  const seeds = Array.from({ length: 80 }, (_, index) => index + 1);
  const isAsymmetric = member.roleAssignments === 2;
  const matches = [
    ...seeds.map((seed, index) =>
      syntheticMatch(
        seed,
        false,
        index < (options.hardDisabledCount ?? 4) &&
          member.classification === "hard-acceptance"
          ? (["mobility", "weapon", "utility", "mobility"] as const)[index % 4]
          : null,
        memberId === "bulwark-guarded-mirror" && index === 0,
      ),
    ),
  ];
  if (isAsymmetric) {
    matches.push(...seeds.map((seed) => syntheticMatch(seed, true, null, false)));
  }
  return {
    memberId,
    memberVersion: member.memberVersion,
    memberSpecChecksum: member.memberSpecChecksum,
    fixtureId: `${FRESH_HELDOUT_FIXTURE_ID}/${memberId}`,
    classification: member.classification,
    sourceClassification: member.sourceClassification,
    roleAssignments: member.roleAssignments,
    simulations: member.simulations,
    qualification: V2_CANDIDATE_BINDING.metadata,
    matches,
    audit: emptyAudit,
  };
}

function syntheticExecutions(
  options: SyntheticOptions = {},
): FreshHeldoutMemberExecutionInput[] {
  return V2_SUITE_BINDING.members.map((member) =>
    syntheticMember(member.memberId, options),
  );
}

function mockPrivatePartition(): { readonly orderedSeeds: readonly number[] } {
  return { orderedSeeds: Array.from({ length: 80 }, (_, index) => index + 1) };
}

function unrecoverableProgress(): FreshHeldoutExecutionProgress {
  return {
    expectedTotalSimulations: 480,
    actualTotalSimulations: null,
    expectedHardSimulations: 240,
    actualHardSimulations: null,
    progressCountsRecoverable: false,
    memberProgress: V2_SUITE_BINDING.members.map((member) => ({
      memberId: member.memberId,
      memberChecksum: member.memberSpecChecksum,
      classification: member.classification,
      expectedSimulations: member.simulations,
      actualCompletedSimulations: null,
      expectedRoleAssignments: member.roleAssignments,
      actualRoleAssignments: null,
    })),
    expectedAsymmetricForward: 80,
    actualAsymmetricForward: null,
    expectedAsymmetricSwapped: 80,
    actualAsymmetricSwapped: null,
  };
}

function recomputeReportChecksum(
  report: FreshHeldoutCompleteResult,
): FreshHeldoutCompleteResult {
  const copy = structuredClone(report) as unknown as Record<string, unknown>;
  delete copy.reportChecksum;
  copy.reportChecksum = createHash("sha256")
    .update(canonicalStringify(copy))
    .digest("hex")
    .slice(0, 16);
  return copy as unknown as FreshHeldoutCompleteResult;
}

function expectInvalidMutation(
  report: FreshHeldoutCompleteResult,
  mutate: (copy: Record<string, unknown>) => void,
): void {
  const copy = structuredClone(report) as unknown as Record<string, unknown>;
  mutate(copy);
  const mutated = recomputeReportChecksum(copy as unknown as FreshHeldoutCompleteResult);
  expect(validateFreshHeldoutCompleteResult(mutated).status).toBe("invalid");
}

describe("fresh-heldout confirmation executor", () => {
  it("accepts only the exact public preflight binding and validates its result", () => {
    expect(FRESH_HELDOUT_EXECUTOR_CHECKSUM).toBe("b16c8a2955c57718");
    const ready = runFreshHeldoutPublicPreflight(preflightInput());
    expect(ready.status).toBe("READY_FOR_PRIVATE_RELEASE");
    expect(ready.reasonCodes).toEqual([]);
    expect(validateFreshHeldoutPublicPreflight(ready)).toEqual({
      status: "valid",
      errors: [],
    });

    const rejected = runFreshHeldoutPublicPreflight({
      ...preflightInput(),
      candidate: { id: "wrong-candidate", checksum: V2_CANDIDATE_CONFIG_CHECKSUM },
    });
    expect(rejected.status).toBe(FRESH_HELDOUT_PREFLIGHT_REJECTED);
    expect(rejected.reasonCodes).toContain("CANDIDATE_IDENTITY_MISMATCH");
    expect(validateFreshHeldoutPublicPreflight(rejected)).toEqual({
      status: "valid",
      errors: [],
    });
  });

  it("reports every public preflight rejection class without releasing private input", () => {
    const cases: Array<{
      readonly code: string;
      readonly input: FreshHeldoutPublicPreflightInput;
    }> = [
      {
        code: "CONTRACT_IDENTITY_MISMATCH",
        input: {
          ...preflightInput(),
          confirmationContract: {
            ...preflightInput().confirmationContract,
            id: "wrong-contract",
          },
        },
      },
      {
        code: "CANDIDATE_IDENTITY_MISMATCH",
        input: {
          ...preflightInput(),
          candidate: { id: "wrong-candidate", checksum: V2_CANDIDATE_CONFIG_CHECKSUM },
        },
      },
      {
        code: "DEVELOPMENT_EVIDENCE_MISMATCH",
        input: {
          ...preflightInput(),
          d87: { ...preflightInput().d87, reportChecksum: "0000000000000000" },
        },
      },
      {
        code: "FIXTURE_RUNTIME_MISMATCH",
        input: {
          ...preflightInput(),
          runtime: { ...preflightInput().runtime, simulatorVersion: "wrong" },
        },
      },
      {
        code: "EXECUTOR_FREEZE_MISMATCH",
        input: {
          ...preflightInput(),
          executor: { ...preflightInput().executor, checksum: "0000000000000000" },
        },
      },
      {
        code: "CUSTODIAN_METADATA_INVALID",
        input: {
          ...preflightInput(),
          custody: { ...mockCustody, bankId: "" },
        },
      },
      {
        code: "COMMITMENT_METADATA_INVALID",
        input: {
          ...preflightInput(),
          custody: { ...mockCustody, orderedPayloadCommitment: "" },
        },
      },
      {
        code: "ATTESTATION_NOT_ACCEPTED",
        input: {
          ...preflightInput(),
          custody: { ...mockCustody, custodianAttestationStatus: "pending" },
        },
      },
      {
        code: "TOPOLOGY_BINDING_MISMATCH",
        input: {
          ...preflightInput(),
          topology: { ...preflightInput().topology, expectedTotalSimulations: 479 },
        },
      },
      {
        code: "SCHEMA_VERSION_UNSUPPORTED",
        input: { ...preflightInput(), schemaVersion: "2" },
      },
    ];
    for (const testCase of cases) {
      const rejected = runFreshHeldoutPublicPreflight(testCase.input);
      expect(rejected.status).toBe(FRESH_HELDOUT_PREFLIGHT_REJECTED);
      expect(rejected.reasonCodes).toContain(testCase.code);
      expect(validateFreshHeldoutPublicPreflight(rejected)).toEqual({
        status: "valid",
        errors: [],
      });
    }
  });

  it("builds and validates a complete synthetic aggregate without retaining per-match data", () => {
    const result = buildFreshHeldoutCompleteResult({
      preflightInput: preflightInput(),
      executions: syntheticExecutions(),
    });
    expect(result.resultKind).toBe("COMPLETE_CONFIRMATION_RESULT");
    expect(result.result).toBe("PASS");
    expect(
      result.stage3.comparisons.some(
        (comparison) => comparison.status === "out-of-range",
      ),
    ).toBe(true);
    expect(result.execution.actualTotalSimulations).toBe(480);
    expect(result.execution.actualHardSimulations).toBe(240);
    expect(result.execution.actualAsymmetricForward).toBe(80);
    expect(result.execution.actualAsymmetricSwapped).toBe(80);
    expect(result.members).toHaveLength(5);
    expect(result.stage3.glassDiagnostic.expectedSimulations).toBe(80);
    expect(result.stage3.asymmetricDiagnostic.actualSwapped).toBe(80);
    expect(validateFreshHeldoutCompleteResult(result)).toEqual({
      status: "valid",
      errors: [],
    });
    expect(validateFreshHeldoutConfirmationResult(result)).toEqual({
      status: "valid",
      errors: [],
    });
    const { reportChecksum, ...reportBody } = result;
    expect(reportChecksum).toBe(
      createHash("sha256")
        .update(canonicalStringify(reportBody))
        .digest("hex")
        .slice(0, 16),
    );
    expect(JSON.stringify(result)).not.toContain('"matches"');
  });

  it("classifies threshold failures and the below-ten dominance denominator without changing validator semantics", () => {
    const thresholdFailure = buildFreshHeldoutCompleteResult({
      preflightInput: preflightInput(),
      executions: syntheticExecutions({ hardDisabledCount: 80 }),
    });
    expect(thresholdFailure.result).toBe("FAIL");
    expect(thresholdFailure.nonPassingStage2GateIds.length).toBeGreaterThan(0);
    expect(validateFreshHeldoutCompleteResult(thresholdFailure)).toEqual({
      status: "valid",
      errors: [],
    });

    const notApplicableFailure = buildFreshHeldoutCompleteResult({
      preflightInput: preflightInput(),
      executions: syntheticExecutions({ hardDisabledCount: 1 }),
    });
    expect(notApplicableFailure.result).toBe("FAIL");
    expect(notApplicableFailure.stage2.suiteGates[1]!.status).toBe("not-applicable");
    expect(validateFreshHeldoutCompleteResult(notApplicableFailure)).toEqual({
      status: "valid",
      errors: [],
    });
  });

  it("rejects checksum-recomputed reports with mutated semantic facts, gates, rates or diagnostics", () => {
    const report = buildFreshHeldoutCompleteResult({
      preflightInput: preflightInput(),
      executions: syntheticExecutions(),
    });
    const mutations: Array<(copy: Record<string, unknown>) => void> = [
      (copy) => {
        const stage2 = copy.stage2 as Record<string, unknown>;
        const hard = stage2.hardMemberGates as Array<Record<string, unknown>>;
        hard[0]!.observed = (hard[0]!.observed as number) + 1;
      },
      (copy) => {
        const stage2 = copy.stage2 as Record<string, unknown>;
        const hard = stage2.hardMemberGates as Array<Record<string, unknown>>;
        hard[0]!.status = "fail";
      },
      (copy) => {
        const stage2 = copy.stage2 as Record<string, unknown>;
        const hard = stage2.hardMemberGates as Array<Record<string, unknown>>;
        hard[0]!.expectedRule = "wrong rule";
      },
      (copy) => {
        const stage2 = copy.stage2 as Record<string, unknown>;
        const hard = stage2.hardMemberGates as Array<Record<string, unknown>>;
        hard[0]!.denominator = 79;
      },
      (copy) => {
        const stage2 = copy.stage2 as Record<string, unknown>;
        const special = stage2.specialGates as Array<Record<string, unknown>>;
        special[0]!.observed = (special[0]!.observed as number) + 1;
      },
      (copy) => {
        const stage3 = copy.stage3 as Record<string, unknown>;
        const dominance = stage3.componentDominance as Record<string, unknown>;
        dominance.mobilityCount = (dominance.mobilityCount as number) + 1;
      },
      (copy) => {
        const stage2 = copy.stage2 as Record<string, unknown>;
        const suite = stage2.suiteGates as Array<Record<string, unknown>>;
        suite[1]!.observed = (suite[1]!.observed as number) + 0.01;
      },
      (copy) => {
        const members = copy.members as Array<Record<string, unknown>>;
        const outcomes = members[0]!.outcomes as Record<string, unknown>;
        outcomes.fighterAWins = (outcomes.fighterAWins as number) + 1;
      },
      (copy) => {
        const members = copy.members as Array<Record<string, unknown>>;
        const finish = members[0]!.finishMethods as Record<string, unknown>;
        finish.destructionRate = (finish.destructionRate as number) + 0.01;
      },
      (copy) => {
        const stage3 = copy.stage3 as Record<string, unknown>;
        const comparisons = stage3.comparisons as Array<Record<string, unknown>>;
        comparisons[1]!.observed = (comparisons[1]!.observed as number) + 0.01;
      },
      (copy) => {
        const stage3 = copy.stage3 as Record<string, unknown>;
        const comparisons = stage3.comparisons as Array<Record<string, unknown>>;
        comparisons[1]!.status = "out-of-range";
      },
      (copy) => {
        const stage3 = copy.stage3 as Record<string, unknown>;
        const glass = stage3.glassDiagnostic as Record<string, unknown>;
        const facts = glass.aggregateFacts as Record<string, unknown>;
        const outcomes = facts.outcomes as Record<string, unknown>;
        outcomes.fighterAWins = (outcomes.fighterAWins as number) + 1;
      },
      (copy) => {
        const stage3 = copy.stage3 as Record<string, unknown>;
        delete stage3.componentDominance;
      },
    ];
    for (const mutate of mutations) expectInvalidMutation(report, mutate);
  });

  it("builds a strict indeterminate report with unrecoverable progress and no combat aggregates", () => {
    const result = buildFreshHeldoutIndeterminateResult({
      preflightInput: preflightInput(),
      executionProgress: unrecoverableProgress(),
      reasonCodes: ["INCOMPLETE_EXECUTION", "INFRASTRUCTURE_RUNTIME_FAILURE"],
    });
    expect(result.resultKind).toBe("INDETERMINATE_CONFIRMATION_RESULT");
    expect(result.confirmationState).toBe("SPENT");
    expect(result.executionProgress.progressCountsRecoverable).toBe(false);
    expect(validateFreshHeldoutIndeterminateResult(result)).toEqual({
      status: "valid",
      errors: [],
    });
    expect(JSON.stringify(result)).not.toContain('"members"');
    expect(JSON.stringify(result)).not.toContain('"stage2"');
    expect(JSON.stringify(result)).not.toContain('"stage3"');
    expect(JSON.stringify(result)).not.toContain('"orderedSeeds"');
  });

  it("rejects indeterminate reason/progress mutations and private-field firewall violations", () => {
    const result = buildFreshHeldoutIndeterminateResult({
      preflightInput: preflightInput(),
      executionProgress: unrecoverableProgress(),
      reasonCodes: ["INCOMPLETE_EXECUTION", "INFRASTRUCTURE_RUNTIME_FAILURE"],
    });
    const duplicateReason = structuredClone(result) as unknown as Record<string, unknown>;
    duplicateReason.indeterminateReasonCodes = [
      "INCOMPLETE_EXECUTION",
      "INCOMPLETE_EXECUTION",
    ];
    expect(validateFreshHeldoutIndeterminateResult(duplicateReason).status).toBe(
      "invalid",
    );

    const partialProgress = structuredClone(result) as unknown as Record<string, unknown>;
    const progress = partialProgress.executionProgress as Record<string, unknown>;
    progress.actualTotalSimulations = 1;
    expect(validateFreshHeldoutIndeterminateResult(partialProgress).status).toBe(
      "invalid",
    );

    const forbiddenField = structuredClone(result) as unknown as Record<string, unknown>;
    forbiddenField.debug = { seed: 1 };
    expect(validateFreshHeldoutIndeterminateResult(forbiddenField).status).toBe(
      "invalid",
    );
  });

  it("accepts only the exact private partition topology and never includes seed values in validation errors", () => {
    expect(() =>
      assertFreshHeldoutPrivateSeedPartition(mockPrivatePartition()),
    ).not.toThrow();
    const cases: Array<{ readonly value: unknown; readonly forbidden: string }> = [
      { value: { orderedSeeds: [1] }, forbidden: "1" },
      {
        value: {
          orderedSeeds: [...Array.from({ length: 79 }, (_, index) => index + 1), 79],
        },
        forbidden: "79",
      },
      {
        value: {
          orderedSeeds: [0, ...Array.from({ length: 79 }, (_, index) => index + 1)],
        },
        forbidden: "0",
      },
      {
        value: {
          orderedSeeds: [-1, ...Array.from({ length: 79 }, (_, index) => index + 2)],
        },
        forbidden: "-1",
      },
      {
        value: {
          orderedSeeds: [1.5, ...Array.from({ length: 79 }, (_, index) => index + 2)],
        },
        forbidden: "1.5",
      },
      {
        value: {
          orderedSeeds: [
            ...Array.from({ length: 79 }, (_, index) => index + 1),
            Number.MAX_SAFE_INTEGER + 1,
          ],
        },
        forbidden: String(Number.MAX_SAFE_INTEGER + 1),
      },
    ];
    for (const testCase of cases) {
      expect(() => assertFreshHeldoutPrivateSeedPartition(testCase.value)).toThrow();
      try {
        assertFreshHeldoutPrivateSeedPartition(testCase.value);
      } catch (error) {
        expect(String(error)).not.toContain(testCase.forbidden);
      }
    }
  });

  it("spends a session exactly once and executes only through the injected mock callback", () => {
    let callbackCount = 0;
    const seenPartitions: unknown[] = [];
    const input = preflightInput();
    const session = createFreshHeldoutConfirmationSession(input, {
      dependencies: {
        loadSuite: (path) => loadLifecycleFixtureSuite(path),
        executeMember: (context) => {
          callbackCount += 1;
          seenPartitions.push(context.privateSeedPartition);
          return syntheticMember(context.member.memberId);
        },
      },
    });

    const result = session.run(mockPrivatePartition());
    expect(result.resultKind).toBe("COMPLETE_CONFIRMATION_RESULT");
    expect(callbackCount).toBe(5);
    expect(seenPartitions).toHaveLength(5);
    expect(seenPartitions.every((partition) => partition === seenPartitions[0])).toBe(
      true,
    );
    expect(() => session.run(mockPrivatePartition())).toThrow("already spent");
    expect(callbackCount).toBe(5);
  });

  it("spends before invalid private input and does not invoke the execution callback", () => {
    let callbackCount = 0;
    const session = createFreshHeldoutConfirmationSession(preflightInput(), {
      dependencies: {
        executeMember: () => {
          callbackCount += 1;
          throw new Error("mock callback must not run");
        },
      },
    });
    const result = session.run({ orderedSeeds: [1] });
    expect(result.resultKind).toBe("INDETERMINATE_CONFIRMATION_RESULT");
    expect(result.indeterminateReasonCodes).toContain("INCOMPLETE_EXECUTION");
    expect(result.indeterminateReasonCodes).toContain(
      "CUSTODY_COMMITMENT_ENVELOPE_VERIFICATION_FAILURE",
    );
    expect(result.executionProgress.progressCountsRecoverable).toBe(false);
    expect(result.executionProgress.actualTotalSimulations).toBeNull();
    expect(callbackCount).toBe(0);
    expect(() => session.run(mockPrivatePartition())).toThrow("already spent");
  });

  it("distinguishes before-callback, inside-callback and after-callback failures", () => {
    const beforeCallback = createFreshHeldoutConfirmationSession(preflightInput(), {
      dependencies: {
        loadSuite: () => {
          throw new Error("suite failed before callback");
        },
      },
    }).run(mockPrivatePartition());
    expect(beforeCallback.executionProgress.progressCountsRecoverable).toBe(true);
    expect(beforeCallback.executionProgress.actualTotalSimulations).toBe(0);
    expect(validateFreshHeldoutIndeterminateResult(beforeCallback)).toEqual({
      status: "valid",
      errors: [],
    });

    let insideCount = 0;
    const insideCallback = createFreshHeldoutConfirmationSession(preflightInput(), {
      dependencies: {
        loadSuite: (path) => loadLifecycleFixtureSuite(path),
        executeMember: () => {
          insideCount += 1;
          throw new Error("opaque callback failure seed 987654321");
        },
      },
    }).run(mockPrivatePartition());
    expect(insideCount).toBe(1);
    expect(insideCallback.executionProgress.progressCountsRecoverable).toBe(false);
    expect(insideCallback.executionProgress.actualTotalSimulations).toBeNull();
    expect(insideCallback.indeterminateReasonCodes).toEqual([
      "INCOMPLETE_EXECUTION",
      "INFRASTRUCTURE_RUNTIME_FAILURE",
    ]);
    expect(JSON.stringify(insideCallback)).not.toContain("987654321");
    expect(validateFreshHeldoutIndeterminateResult(insideCallback)).toEqual({
      status: "valid",
      errors: [],
    });

    let priorCount = 0;
    const afterPriorCallback = createFreshHeldoutConfirmationSession(preflightInput(), {
      dependencies: {
        loadSuite: (path) => loadLifecycleFixtureSuite(path),
        executeMember: (context) => {
          priorCount += 1;
          if (priorCount === 2) throw new Error("second callback failure");
          return syntheticMember(context.member.memberId);
        },
      },
    }).run(mockPrivatePartition());
    expect(priorCount).toBe(2);
    expect(afterPriorCallback.executionProgress.progressCountsRecoverable).toBe(false);
    expect(afterPriorCallback.executionProgress.actualTotalSimulations).toBeNull();
    expect(
      afterPriorCallback.executionProgress.memberProgress.every(
        (member) => member.actualCompletedSimulations === null,
      ),
    ).toBe(true);
    expect(validateFreshHeldoutIndeterminateResult(afterPriorCallback)).toEqual({
      status: "valid",
      errors: [],
    });

    let suite: ReturnType<typeof loadLifecycleFixtureSuite> | undefined;
    const beforeNextCallback = createFreshHeldoutConfirmationSession(preflightInput(), {
      dependencies: {
        loadSuite: (path) => {
          suite = loadLifecycleFixtureSuite(path);
          return suite;
        },
        executeMember: (context) => {
          const execution = syntheticMember(context.member.memberId);
          if (context.member.memberId === V2_SUITE_BINDING.members[0]!.memberId) {
            (suite!.fixtures as unknown as Array<unknown>).splice(1, 1);
          }
          return execution;
        },
      },
    }).run(mockPrivatePartition());
    expect(beforeNextCallback.executionProgress.progressCountsRecoverable).toBe(true);
    expect(beforeNextCallback.executionProgress.actualTotalSimulations).toBe(80);
    expect(validateFreshHeldoutIndeterminateResult(beforeNextCallback)).toEqual({
      status: "valid",
      errors: [],
    });

    const malformedAfterAllCallbacks = createFreshHeldoutConfirmationSession(
      preflightInput(),
      {
        dependencies: {
          loadSuite: (path) => loadLifecycleFixtureSuite(path),
          executeMember: (context) => {
            const execution = syntheticMember(context.member.memberId);
            if (context.member.memberId === V2_SUITE_BINDING.members[4]!.memberId) {
              return { ...execution, matches: [] };
            }
            return execution;
          },
        },
      },
    ).run(mockPrivatePartition());
    expect(malformedAfterAllCallbacks.executionProgress.progressCountsRecoverable).toBe(
      true,
    );
    expect(malformedAfterAllCallbacks.executionProgress.actualTotalSimulations).toBe(480);
    expect(malformedAfterAllCallbacks.indeterminateReasonCodes).toContain(
      "MALFORMED_AGGREGATE_RESULT",
    );
    expect(validateFreshHeldoutIndeterminateResult(malformedAfterAllCallbacks)).toEqual({
      status: "valid",
      errors: [],
    });
  });

  it("keeps the fresh executor free of historical development-seed loading", () => {
    const runnerSource = readFileSync(
      new URL("../../src/bench/run-fresh-heldout-v1.ts", import.meta.url),
      "utf8",
    );
    const executorSource = readFileSync(
      new URL("../../src/bench/fresh-heldout-v1.ts", import.meta.url),
      "utf8",
    );
    const indexSource = readFileSync(
      new URL("../../src/bench/index.ts", import.meta.url),
      "utf8",
    );
    expect(runnerSource).not.toContain("runFreshHeldoutConfirmation");
    expect(indexSource).not.toContain("runFreshHeldoutConfirmation");
    expect(runnerSource).not.toContain("loadV2DevelopmentSeeds(");
    expect(runnerSource).not.toContain("createV2DevelopmentOnlySeedBank");
    expect(runnerSource).not.toContain("benchmark-100-v1.json");
    expect(runnerSource).not.toContain("process.env");
    expect(runnerSource).not.toContain("randomBytes");
    expect(runnerSource).not.toContain("randomInt");
    expect(runnerSource).not.toContain("hmacSecret");
    expect(runnerSource).not.toContain("writeFile");
    expect(runnerSource).not.toContain("appendFile");
    expect(runnerSource).not.toContain("fetch(");
    expect(runnerSource).not.toContain("https://");
    expect(executorSource).not.toContain("loadV2DevelopmentSeeds(");
    expect(executorSource).not.toContain("createV2DevelopmentOnlySeedBank");
    expect(executorSource).not.toContain("process.env");
    expect(executorSource).not.toContain("randomBytes");
    expect(executorSource).not.toContain("randomInt");
    expect(executorSource).not.toContain("writeFile");
    expect(executorSource).not.toContain("appendFile");
    expect(executorSource).not.toContain("fetch(");
    expect(executorSource).not.toContain("https://");
  });
});
