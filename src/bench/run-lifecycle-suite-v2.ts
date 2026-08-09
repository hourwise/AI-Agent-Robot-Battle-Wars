import { loadLifecycleFixtureSuite } from "./lifecycle-fixture-schema.js";
import type { BenchmarkConfig, SeedBank } from "./benchmark.types.js";
import { runBenchmarkDetailed } from "./run-benchmark.js";
import { auditLifecycleExecutions } from "./lifecycle-audit.js";
import type {
  ResolvedLifecycleFixture,
  ResolvedLifecycleFixtureSuite,
} from "./lifecycle-suite.types.js";
import {
  V2_SUITE_BINDING,
  createV2DevelopmentReport,
  createV2EvaluationRequest,
  validateV2EvaluationRequest,
  type V2CandidateBinding,
  type V2MemberBinding,
  type V2MemberExecutionInput,
} from "./lifecycle-v2-harness.js";
import {
  V2_DEVELOPMENT_SEED_BANK_PATH,
  createV2DevelopmentOnlySeedBank,
  validateV2DevelopmentSeedSequence,
} from "./lifecycle-v2-seed-provenance.js";
import { getComponentQualificationMetadata } from "../simulator/component-qualification-registry.js";

export const V2_LIFECYCLE_SUITE_PATH =
  "data/bench-fixtures/component-lifecycle-v1/suite.json";

export interface V2CanonicalMemberExecutionContext {
  readonly member: V2MemberBinding;
  readonly fixture: ResolvedLifecycleFixture;
  readonly seedBank: SeedBank;
  readonly candidate: V2CandidateBinding;
}

export interface V2CanonicalExecutionDependencies {
  readonly loadSuite: (path: string) => ResolvedLifecycleFixtureSuite;
  readonly loadSeedBank: (path: string) => SeedBank;
  readonly executeMember: (
    context: V2CanonicalMemberExecutionContext,
  ) => V2MemberExecutionInput;
}

export interface V2CanonicalExecutionOptions {
  readonly request?: unknown;
  readonly suitePath?: string;
  readonly seedBankPath?: string;
  readonly dependencies?: Partial<V2CanonicalExecutionDependencies>;
}

function assertCanonicalCompetitors(suite: ResolvedLifecycleFixtureSuite): void {
  const actualIds = suite.competitors.map((competitor) => competitor.competitorId);
  const expectedIds = Object.keys(V2_SUITE_BINDING.competitors).sort();
  if (JSON.stringify([...actualIds].sort()) !== JSON.stringify(expectedIds)) {
    throw new Error("V2 suite competitor identity set is inconsistent");
  }
  if (
    new Set(actualIds).size !== actualIds.length ||
    suite.competitors.some(
      (competitor) => !(competitor.competitorId in V2_SUITE_BINDING.competitors),
    )
  ) {
    throw new Error("V2 suite competitor identities are inconsistent");
  }
}

function expectedFixtureShape(member: V2MemberBinding): Record<string, unknown> {
  const shapes: Record<string, Record<string, unknown>> = {
    "bulwark-guarded-mirror": {
      fighterXCompetitorId: "bulwark-guarded",
      fighterYCompetitorId: "bulwark-guarded",
      roleSwapped: false,
      classification: "hard",
    },
    "bulwark-unguarded-mirror": {
      fighterXCompetitorId: "bulwark-unguarded",
      fighterYCompetitorId: "bulwark-unguarded",
      roleSwapped: false,
      classification: "hard",
    },
    "representative-light-mirror": {
      fighterXCompetitorId: "representative-light",
      fighterYCompetitorId: "representative-light",
      roleSwapped: false,
      classification: "hard",
    },
    "glass-cannon-mirror": {
      fighterXCompetitorId: "glass-cannon",
      fighterYCompetitorId: "glass-cannon",
      roleSwapped: false,
      classification: "diagnostic-extreme",
    },
    "bulwark-vs-glass-cannon": {
      fighterXCompetitorId: "bulwark-guarded",
      fighterYCompetitorId: "glass-cannon",
      roleSwapped: true,
      classification: "diagnostic",
    },
  };
  return shapes[member.memberId]!;
}

export function assertV2CanonicalSuite(suite: ResolvedLifecycleFixtureSuite): void {
  if (
    suite.suiteId !== V2_SUITE_BINDING.suiteId ||
    suite.schemaVersion !== "1" ||
    suite.simulatorVersion !== V2_SUITE_BINDING.simulatorVersion ||
    suite.rulesetVersion !== V2_SUITE_BINDING.rulesetVersion ||
    suite.catalogueVersion !== V2_SUITE_BINDING.catalogueVersion ||
    suite.seedPartition !== "development" ||
    suite.fixtureChecksum !== V2_SUITE_BINDING.suiteChecksum
  ) {
    throw new Error("V2 lifecycle suite identity or checksum mismatch");
  }
  assertCanonicalCompetitors(suite);
  if (suite.fixtures.length !== V2_SUITE_BINDING.members.length) {
    throw new Error("V2 lifecycle suite member count mismatch");
  }
  for (const member of V2_SUITE_BINDING.members) {
    const fixture = suite.fixtures.find(
      (candidate) => candidate.fixtureId === member.memberId,
    );
    if (!fixture) throw new Error(`Missing V2 fixture member: ${member.memberId}`);
    const expected = expectedFixtureShape(member);
    for (const [key, value] of Object.entries(expected)) {
      if (fixture[key as keyof typeof fixture] !== value) {
        throw new Error(`V2 fixture member mismatch: ${member.memberId}`);
      }
    }
    if (fixture.seedPartition !== "development") {
      throw new Error(`V2 fixture partition mismatch: ${member.memberId}`);
    }
  }
}

function executeCanonicalMember(
  context: V2CanonicalMemberExecutionContext,
): V2MemberExecutionInput {
  const config: BenchmarkConfig = {
    label: context.member.memberId,
    seedBank: context.seedBank,
    partition: "development",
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
    componentQualificationId: context.candidate.id,
  };
  const executions = runBenchmarkDetailed(config);
  return {
    memberId: context.member.memberId,
    memberVersion: context.member.memberVersion,
    memberSpecChecksum: context.member.memberSpecChecksum,
    fixtureId: `${V2_SUITE_BINDING.suiteId}/${context.fixture.fixtureId}`,
    classification: context.member.classification,
    sourceClassification: context.member.sourceClassification,
    roleAssignments: context.member.roleAssignments,
    simulations: context.member.simulations,
    qualification: getComponentQualificationMetadata(context.candidate.configuration),
    matches: executions.map((execution) => execution.perMatch),
    audit: auditLifecycleExecutions(
      context.fixture.fixtureId,
      executions,
      getComponentQualificationMetadata(context.candidate.configuration),
    ),
  };
}

function defaultDependencies(): V2CanonicalExecutionDependencies {
  return {
    loadSuite: (path) => loadLifecycleFixtureSuite(path),
    loadSeedBank: (path) => createV2DevelopmentOnlySeedBank(path),
    executeMember: executeCanonicalMember,
  };
}

export function runCanonicalV2DevelopmentEvaluation(
  options: V2CanonicalExecutionOptions = {},
) {
  const request = options.request ?? createV2EvaluationRequest();
  const plan = validateV2EvaluationRequest(request);
  const dependencies = { ...defaultDependencies(), ...options.dependencies };
  const suite = dependencies.loadSuite(options.suitePath ?? V2_LIFECYCLE_SUITE_PATH);
  assertV2CanonicalSuite(suite);
  const seedBank = dependencies.loadSeedBank(
    options.seedBankPath ?? V2_DEVELOPMENT_SEED_BANK_PATH,
  );
  if (
    seedBank.bankId !== plan.seedBank.bankId ||
    seedBank.developmentSeeds.length !== plan.seedBank.seedCount
  ) {
    throw new Error("V2 development seed-bank identity or count mismatch");
  }
  validateV2DevelopmentSeedSequence(seedBank.developmentSeeds);
  const executions = plan.contract.development.executionOrder.map((memberId) => {
    const member = plan.suite.members.find(
      (candidate) => candidate.memberId === memberId,
    )!;
    const fixture = suite.fixtures.find((candidate) => candidate.fixtureId === memberId)!;
    return dependencies.executeMember({
      member,
      fixture,
      seedBank,
      candidate: plan.candidate,
    });
  });
  return createV2DevelopmentReport(plan, executions);
}
