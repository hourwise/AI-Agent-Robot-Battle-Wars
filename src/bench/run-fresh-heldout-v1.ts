import { loadLifecycleFixtureSuite } from "./lifecycle-fixture-schema.js";
import type { BenchmarkConfig, SeedBank } from "./benchmark.types.js";
import { runBenchmarkDetailed } from "./run-benchmark.js";
import { auditLifecycleExecutions } from "./lifecycle-audit.js";
import type {
  ResolvedLifecycleFixture,
  ResolvedLifecycleFixtureSuite,
} from "./lifecycle-suite.types.js";
import {
  buildFreshHeldoutCompleteResult,
  buildFreshHeldoutIndeterminateResult,
  FRESH_HELDOUT_FIXTURE_ID,
  FRESH_HELDOUT_HARD_SIMULATIONS,
  FRESH_HELDOUT_INDETERMINATE_REASON_CODES,
  FRESH_HELDOUT_PREFLIGHT_REJECTED,
  FRESH_HELDOUT_PRELIGHT_READY,
  FRESH_HELDOUT_SEED_COUNT,
  FRESH_HELDOUT_TOTAL_SIMULATIONS,
  runFreshHeldoutPublicPreflight,
  type FreshHeldoutConfirmationResult,
  type FreshHeldoutCustodyAggregate,
  type FreshHeldoutExecutionProgress,
  type FreshHeldoutIndeterminateReasonCode,
  type FreshHeldoutMemberExecutionInput,
  type FreshHeldoutPreflightResult,
  type FreshHeldoutPublicPreflightInput,
} from "./fresh-heldout-v1.js";
import {
  V2_CANDIDATE_BINDING,
  V2_SUITE_BINDING,
  type V2MemberBinding,
} from "./lifecycle-v2-harness.js";
import { assertV2CanonicalSuite } from "./run-lifecycle-suite-v2.js";
import { getComponentQualificationMetadata } from "../simulator/component-qualification-registry.js";

interface PrivateFreshHeldoutSeedPartition {
  readonly orderedSeeds: readonly number[];
}

export interface FreshHeldoutMemberExecutionContext {
  readonly member: V2MemberBinding;
  readonly fixture: ResolvedLifecycleFixture;
  readonly custody: FreshHeldoutCustodyAggregate;
  /** Opaque to the public API; seed values exist only during this callback. */
  readonly privateSeedPartition: unknown;
}

export interface FreshHeldoutExecutionDependencies {
  readonly loadSuite: (path: string) => ResolvedLifecycleFixtureSuite;
  readonly executeMember: (
    context: FreshHeldoutMemberExecutionContext,
  ) => FreshHeldoutMemberExecutionInput;
}

export interface FreshHeldoutExecutionOptions {
  readonly dependencies?: Partial<FreshHeldoutExecutionDependencies>;
}

export interface FreshHeldoutConfirmationSession {
  readonly preflight: Extract<
    FreshHeldoutPreflightResult,
    { readonly status: typeof FRESH_HELDOUT_PRELIGHT_READY }
  >;
  run(privatePartition: unknown): FreshHeldoutConfirmationResult;
}

export const FRESH_HELDOUT_LIFECYCLE_SUITE_PATH =
  "data/bench-fixtures/component-lifecycle-v1/suite.json";

const PRIVATE_PARTITION_KEYS = ["orderedSeeds"] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function assertExactKeys(
  value: Record<string, unknown>,
  expected: readonly string[],
): void {
  const actual = Object.keys(value).sort();
  const keys = [...expected].sort();
  if (JSON.stringify(actual) !== JSON.stringify(keys)) {
    throw new Error("private seed partition shape is invalid");
  }
}

function validatePrivateSeedPartition(value: unknown): PrivateFreshHeldoutSeedPartition {
  if (!isRecord(value)) throw new Error("private seed partition shape is invalid");
  assertExactKeys(value, PRIVATE_PARTITION_KEYS);
  if (
    !Array.isArray(value.orderedSeeds) ||
    value.orderedSeeds.length !== FRESH_HELDOUT_SEED_COUNT
  ) {
    throw new Error("private seed partition count is invalid");
  }
  const seeds = value.orderedSeeds;
  if (
    seeds.some(
      (seed) =>
        typeof seed !== "number" ||
        !Number.isInteger(seed) ||
        !Number.isSafeInteger(seed) ||
        seed < 1,
    ) ||
    new Set(seeds).size !== seeds.length
  ) {
    throw new Error("private seed partition values are invalid");
  }
  return { orderedSeeds: seeds as readonly number[] };
}

/** Validates private runtime material without returning or printing any seed. */
export function assertFreshHeldoutPrivateSeedPartition(value: unknown): void {
  validatePrivateSeedPartition(value);
}

function defaultDependencies(): FreshHeldoutExecutionDependencies {
  return {
    loadSuite: (path) => loadLifecycleFixtureSuite(path),
    executeMember: executeCanonicalMember,
  };
}

function executeCanonicalMember(
  context: FreshHeldoutMemberExecutionContext,
): FreshHeldoutMemberExecutionInput {
  const privatePartition = validatePrivateSeedPartition(context.privateSeedPartition);
  const seedBank: SeedBank = {
    schemaVersion: "1",
    bankId: context.custody.bankId,
    generatorVersion: context.custody.generationProtocolVersion,
    simulatorVersion: "0.2.0",
    rulesetVersion: "0.2.0",
    catalogueVersion: "1",
    developmentSeeds: [],
    heldOutSeeds: privatePartition.orderedSeeds,
  };
  const config: BenchmarkConfig = {
    label: context.member.memberId,
    seedBank,
    partition: "held-out",
    fighterA: {
      build: context.fixture.fighterX.build,
      policy: context.fixture.fighterX.policy,
      machineName: context.fixture.fighterX.build.proposal.machineName,
    },
    fighterB: {
      build: context.fixture.fighterY.build,
      policy: context.fixture.fighterY.policy,
      machineName: context.fixture.fighterY.build.proposal.machineName,
    },
    roleSwapped: context.fixture.roleSwapped,
    componentQualificationId: V2_CANDIDATE_BINDING.id,
  };
  const executions = runBenchmarkDetailed(config);
  return {
    memberId: context.member.memberId,
    memberVersion: context.member.memberVersion,
    memberSpecChecksum: context.member.memberSpecChecksum,
    fixtureId: `${FRESH_HELDOUT_FIXTURE_ID}/${context.member.memberId}`,
    classification: context.member.classification,
    sourceClassification: context.member.sourceClassification,
    roleAssignments: context.member.roleAssignments,
    simulations: context.member.simulations,
    qualification: getComponentQualificationMetadata(V2_CANDIDATE_BINDING.configuration),
    matches: executions.map((execution) => execution.perMatch),
    audit: auditLifecycleExecutions(
      context.member.memberId,
      executions,
      getComponentQualificationMetadata(V2_CANDIDATE_BINDING.configuration),
    ),
  };
}

function progressForCompleted(
  completed: readonly FreshHeldoutMemberExecutionInput[],
): FreshHeldoutExecutionProgress {
  const completedById = new Map(
    completed.map((execution) => [execution.memberId, execution]),
  );
  const memberProgress = V2_SUITE_BINDING.members.map((member) => {
    const execution = completedById.get(member.memberId);
    return {
      memberId: member.memberId,
      memberChecksum: member.memberSpecChecksum,
      classification: member.classification,
      expectedSimulations: member.simulations,
      actualCompletedSimulations: execution ? member.simulations : 0,
      expectedRoleAssignments: member.roleAssignments,
      actualRoleAssignments: execution ? member.roleAssignments : 0,
    };
  });
  const actualTotalSimulations = memberProgress.reduce(
    (sum, member) => sum + member.actualCompletedSimulations,
    0,
  );
  const actualHardSimulations = memberProgress
    .slice(0, 3)
    .reduce((sum, member) => sum + member.actualCompletedSimulations, 0);
  const asymmetric = memberProgress[4]!;
  const actualAsymmetric = asymmetric.actualCompletedSimulations;
  return {
    expectedTotalSimulations: FRESH_HELDOUT_TOTAL_SIMULATIONS,
    actualTotalSimulations,
    expectedHardSimulations: FRESH_HELDOUT_HARD_SIMULATIONS,
    actualHardSimulations,
    progressCountsRecoverable: true,
    memberProgress,
    expectedAsymmetricForward: 80,
    actualAsymmetricForward: actualAsymmetric === 0 ? 0 : 80,
    expectedAsymmetricSwapped: 80,
    actualAsymmetricSwapped: actualAsymmetric === 0 ? 0 : 80,
  };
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

function failureReason(error: unknown): FreshHeldoutIndeterminateReasonCode {
  if (
    isRecord(error) &&
    typeof error.reasonCode === "string" &&
    FRESH_HELDOUT_INDETERMINATE_REASON_CODES.includes(error.reasonCode as never)
  ) {
    return error.reasonCode as FreshHeldoutIndeterminateReasonCode;
  }
  return "INFRASTRUCTURE_RUNTIME_FAILURE";
}

type ExecutionPhase = "before-callback" | "inside-callback" | "after-callback";

class FreshHeldoutCallbackFailure extends Error {
  public constructor(public readonly reasonCode: FreshHeldoutIndeterminateReasonCode) {
    super("fresh-heldout execution callback failed");
  }
}

class FreshHeldoutSession implements FreshHeldoutConfirmationSession {
  private spent = false;

  public constructor(
    public readonly preflight: Extract<
      FreshHeldoutPreflightResult,
      { readonly status: typeof FRESH_HELDOUT_PRELIGHT_READY }
    >,
    private readonly input: FreshHeldoutPublicPreflightInput,
    private readonly dependencies: FreshHeldoutExecutionDependencies,
  ) {}

  public run(privatePartition: unknown): FreshHeldoutConfirmationResult {
    if (this.spent)
      throw new Error("fresh-heldout confirmation session is already spent");
    this.spent = true;
    let partition: PrivateFreshHeldoutSeedPartition;
    try {
      partition = validatePrivateSeedPartition(privatePartition);
    } catch {
      return buildFreshHeldoutIndeterminateResult({
        preflightInput: this.input,
        executionProgress: unrecoverableProgress(),
        reasonCodes: [
          "INCOMPLETE_EXECUTION",
          "CUSTODY_COMMITMENT_ENVELOPE_VERIFICATION_FAILURE",
        ],
      });
    }

    const completed: FreshHeldoutMemberExecutionInput[] = [];
    let phase: ExecutionPhase = "before-callback";
    try {
      const suite = this.dependencies.loadSuite(FRESH_HELDOUT_LIFECYCLE_SUITE_PATH);
      assertV2CanonicalSuite(suite);
      const executions = V2_SUITE_BINDING.members.map((member) => {
        phase = "before-callback";
        const fixture = suite.fixtures.find(
          (candidate) => candidate.fixtureId === member.memberId,
        );
        if (!fixture) throw new Error("fresh-heldout fixture member is missing");
        phase = "inside-callback";
        let execution: FreshHeldoutMemberExecutionInput;
        try {
          execution = this.dependencies.executeMember({
            member,
            fixture,
            custody: this.input.custody,
            privateSeedPartition: partition,
          });
        } catch (error) {
          throw new FreshHeldoutCallbackFailure(failureReason(error));
        }
        completed.push(execution);
        phase = "after-callback";
        return execution;
      });
      phase = "after-callback";
      return buildFreshHeldoutCompleteResult({
        preflightInput: this.input,
        executions,
      });
    } catch (error) {
      const callbackFailure =
        error instanceof FreshHeldoutCallbackFailure ? error : undefined;
      const progress = callbackFailure
        ? unrecoverableProgress()
        : progressForCompleted(completed);
      const reason =
        callbackFailure?.reasonCode ??
        (phase === "after-callback" &&
        completed.length === V2_SUITE_BINDING.members.length
          ? "MALFORMED_AGGREGATE_RESULT"
          : failureReason(error));
      const reasons: FreshHeldoutIndeterminateReasonCode[] = [
        ...(callbackFailure ? ["INCOMPLETE_EXECUTION" as const] : []),
        reason,
      ];
      return buildFreshHeldoutIndeterminateResult({
        preflightInput: this.input,
        executionProgress: progress,
        reasonCodes: reasons,
      });
    }
  }
}

function createSessionAfterPreflight(
  preflight: Extract<
    FreshHeldoutPreflightResult,
    { readonly status: typeof FRESH_HELDOUT_PRELIGHT_READY }
  >,
  input: FreshHeldoutPublicPreflightInput,
  options: FreshHeldoutExecutionOptions,
): FreshHeldoutConfirmationSession {
  const dependencies = { ...defaultDependencies(), ...options.dependencies };
  return new FreshHeldoutSession(preflight, input, dependencies);
}

export function createFreshHeldoutConfirmationSession(
  input: FreshHeldoutPublicPreflightInput,
  options: FreshHeldoutExecutionOptions = {},
): FreshHeldoutConfirmationSession {
  const preflight = runFreshHeldoutPublicPreflight(input);
  if (preflight.status === FRESH_HELDOUT_PREFLIGHT_REJECTED) {
    throw new Error("fresh-heldout public preflight rejected before confirmation");
  }
  return createSessionAfterPreflight(preflight, input, options);
}
