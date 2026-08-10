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
  type FreshHeldoutExecutionProgress,
  type FreshHeldoutMemberExecutionInput,
  type FreshHeldoutPublicPreflightInput,
} from "../../src/bench/fresh-heldout-v1.js";
import { createFreshHeldoutConfirmationSession } from "../../src/bench/run-fresh-heldout-v1.js";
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

function syntheticMember(memberId: string): FreshHeldoutMemberExecutionInput {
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
        index < 4 && member.classification === "hard-acceptance"
          ? (["mobility", "weapon", "utility", "mobility"] as const)[index]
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

function syntheticExecutions(): FreshHeldoutMemberExecutionInput[] {
  return V2_SUITE_BINDING.members.map((member) => syntheticMember(member.memberId));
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

  it("builds and validates a complete synthetic aggregate without retaining per-match data", () => {
    const result = buildFreshHeldoutCompleteResult({
      preflightInput: preflightInput(),
      executions: syntheticExecutions(),
    });
    expect(result.resultKind).toBe("COMPLETE_CONFIRMATION_RESULT");
    expect(result.result).toBe("PASS");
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
    expect(callbackCount).toBe(0);
    expect(() => session.run(mockPrivatePartition())).toThrow("already spent");
  });

  it("keeps the fresh executor free of historical development-seed loading", () => {
    const runnerSource = readFileSync(
      new URL("../../src/bench/run-fresh-heldout-v1.ts", import.meta.url),
      "utf8",
    );
    expect(runnerSource).not.toContain("loadV2DevelopmentSeeds(");
    expect(runnerSource).not.toContain("process.env");
    expect(runnerSource).not.toContain("randomBytes");
  });
});
