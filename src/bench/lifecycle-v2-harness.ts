import { createHash } from "node:crypto";
import { MAX_ROUNDS } from "../simulator/constants.js";
import {
  canonicalStringify,
  getComponentQualificationConfig,
  getComponentQualificationConfigChecksum,
  getComponentQualificationMetadata,
} from "../simulator/component-qualification-registry.js";
import type {
  ArmourBandComponentQualificationConfig,
  ComponentQualificationMetadata,
} from "../simulator/component-qualification-registry.js";
import { computeMetrics } from "./metrics.js";
import type { AggregateMetrics, PerMatchResult } from "./benchmark.types.js";
import type { GateResult, LifecycleAudit } from "./lifecycle-suite.types.js";
import {
  V2_DEVELOPMENT_SEED_COMMITMENT,
  V2_SEED_BANK_ID,
  V2_SEED_COUNT,
} from "./lifecycle-v2-seed-provenance.js";
import { loadV2DevelopmentSeeds } from "./lifecycle-v2-seed-provenance.js";

export const V2_CONTRACT_ID = "component-lifecycle-development-v2" as const;
export const V2_CONTRACT_VERSION = "2" as const;
export const V2_CONTRACT_CHECKSUM = "f92aece1c65d9134" as const;
export const V2_SUITE_ID = "component-lifecycle-v1" as const;
export const V2_SUITE_CHECKSUM = "ffc11deb47e6049f" as const;
export const V2_SEED_PARTITION = "development" as const;
export const V2_EXPECTED_SIMULATIONS = 480 as const;
export const V2_HARD_SIMULATION_DENOMINATOR = 240 as const;
export const V2_CANDIDATE_ID = "component-impact-armour-band-replacement-v1" as const;
export const V2_CANDIDATE_CONFIG_CHECKSUM = "a5bc28b5d95e34c0" as const;

export type V2MemberClassification = "hard-acceptance" | "diagnostic";
export type V2SourceClassification = "hard" | "diagnostic" | "diagnostic-extreme";
export type V2ContractStatus = "valid" | "invalid";
export type V2Stage2Qualification = "pass" | "fail" | "indeterminate-invalid-run";
export type V2DiagnosticStatus = "pass" | "out-of-range" | "not-applicable";

export interface V2CompetitorBinding {
  readonly buildChecksum: string;
  readonly policyChecksum: string;
  readonly competitorChecksum: string;
}

export interface V2MemberBinding {
  readonly memberId: string;
  readonly memberVersion: "1";
  readonly memberSpecChecksum: string;
  readonly classification: V2MemberClassification;
  readonly sourceClassification: V2SourceClassification;
  readonly roleAssignments: 1 | 2;
  readonly simulations: 80 | 160;
}

export interface V2ContractBinding {
  readonly contractId: typeof V2_CONTRACT_ID;
  readonly contractVersion: typeof V2_CONTRACT_VERSION;
  readonly contractChecksum: typeof V2_CONTRACT_CHECKSUM;
  readonly supersedes: {
    readonly contractId: "component-lifecycle-development-v1";
    readonly contractVersion: "1";
    readonly contractChecksum: "a3fd0afdd8c35350";
  };
  readonly suite: {
    readonly suiteId: typeof V2_SUITE_ID;
    readonly suiteSchemaVersion: "1";
    readonly suiteChecksum: typeof V2_SUITE_CHECKSUM;
    readonly simulatorVersion: "0.2.0";
    readonly rulesetVersion: "0.2.0";
    readonly catalogueVersion: "1";
    readonly seedPartition: typeof V2_SEED_PARTITION;
  };
  readonly competitors: Readonly<Record<string, V2CompetitorBinding>>;
  readonly members: readonly V2MemberBinding[];
  readonly development: {
    readonly seedBankId: typeof V2_SEED_BANK_ID;
    readonly partition: typeof V2_SEED_PARTITION;
    readonly seedCount: typeof V2_SEED_COUNT;
    readonly executionOrder: readonly string[];
    readonly totalSimulations: typeof V2_EXPECTED_SIMULATIONS;
    readonly roleSwap: "forward-all-seeds-then-swapped-all-seeds";
  };
  readonly qualificationBinding: "registered-candidate-id-and-complete-configuration-checksum";
  readonly stage2: {
    readonly rateDenominator: "member.totalSimulations";
    readonly hardGates: Readonly<Record<string, string>>;
    readonly specialGates: Readonly<Record<string, string>>;
    readonly suiteGates: Readonly<Record<string, string>>;
  };
  readonly stage3: {
    readonly aggregateScope: "hard-members-only";
    readonly hardSimulationDenominator: typeof V2_HARD_SIMULATION_DENOMINATOR;
    readonly diagnosticsExcluded: true;
    readonly classification: {
      readonly qualificationAcceptance: "stage2-only";
      readonly stage3CandidateGate: false;
      readonly reporting: "required-factual-diagnostics";
      readonly laterMilestoneUse: "whole-combat-balance-objective-and-later-milestone-blocker";
    };
    readonly rules: Readonly<Record<string, string>>;
    readonly finalIntegrity: "finite factual values required; diagnostic-only; no numeric acceptance threshold";
    readonly asymmetricDiagnostic: "160 simulations; both role assignments; factual outcomes/checksums required; excluded from hard aggregates";
  };
}

export interface V2SuiteBinding {
  readonly suiteId: typeof V2_SUITE_ID;
  readonly suiteSchemaVersion: "1";
  readonly suiteChecksum: typeof V2_SUITE_CHECKSUM;
  readonly simulatorVersion: "0.2.0";
  readonly rulesetVersion: "0.2.0";
  readonly catalogueVersion: "1";
  readonly seedPartition: typeof V2_SEED_PARTITION;
  readonly competitors: Readonly<Record<string, V2CompetitorBinding>>;
  readonly members: readonly V2MemberBinding[];
}

export interface V2SeedBankBinding {
  readonly bankId: typeof V2_SEED_BANK_ID;
  readonly partition: typeof V2_SEED_PARTITION;
  readonly seedCount: typeof V2_SEED_COUNT;
  readonly developmentSeedCommitment: typeof V2_DEVELOPMENT_SEED_COMMITMENT;
}

export interface V2CandidateBinding {
  readonly id: typeof V2_CANDIDATE_ID;
  readonly model: "armour-band-component-impact";
  readonly configChecksum: typeof V2_CANDIDATE_CONFIG_CHECKSUM;
  readonly configuration: ArmourBandComponentQualificationConfig;
  readonly metadata: ComponentQualificationMetadata;
}

export interface V2EvaluationRequest {
  readonly contract: V2ContractBinding;
  readonly suite: V2SuiteBinding;
  readonly seedBank: V2SeedBankBinding;
  readonly candidate: V2CandidateBinding;
}

export type V2ValidatedEvaluationRequest = V2EvaluationRequest;

export interface V2MemberExecutionInput {
  readonly memberId: string;
  readonly memberVersion: string;
  readonly memberSpecChecksum: string;
  readonly fixtureId: string;
  readonly classification: V2MemberClassification;
  readonly sourceClassification: V2SourceClassification;
  readonly roleAssignments: number;
  readonly simulations: number;
  readonly qualification: ComponentQualificationMetadata;
  /** Exact executor order: forward records precede swapped records. */
  readonly matches: readonly PerMatchResult[];
  readonly audit: LifecycleAudit;
}

export interface V2MemberReport {
  readonly memberId: string;
  readonly fixtureId: string;
  readonly classification: V2MemberClassification;
  readonly sourceClassification: V2SourceClassification;
  readonly expectedSimulations: number;
  readonly actualSimulations: number;
  readonly roleAssignments: number;
  readonly executionOrder: "forward-all-seeds-then-swapped-all-seeds";
  readonly matches: readonly PerMatchResult[];
  readonly metrics: AggregateMetrics;
  readonly audit: LifecycleAudit;
  readonly stage2Gates: readonly GateResult[];
  readonly outcomesChecksum: string;
  readonly reportChecksum: string;
}

export interface V2Stage2Report {
  readonly qualification: V2Stage2Qualification;
  readonly hardMemberIds: readonly string[];
  readonly diagnosticsExcludedMemberIds: readonly string[];
  readonly hardSimulationDenominator: typeof V2_HARD_SIMULATION_DENOMINATOR;
  readonly memberGates: readonly GateResult[];
  readonly suiteGates: readonly GateResult[];
}

export interface V2DiagnosticComparison {
  readonly metricId: string;
  readonly observed: number;
  readonly expected: string;
  readonly status: V2DiagnosticStatus;
  readonly qualificationGate: false;
  readonly denominator: number;
}

export interface V2Stage3Report {
  readonly status: "reported";
  readonly hardSimulationDenominator: typeof V2_HARD_SIMULATION_DENOMINATOR;
  readonly diagnosticsExcludedMemberIds: readonly string[];
  readonly comparisons: readonly V2DiagnosticComparison[];
  readonly componentDominance: {
    readonly terminalDisableDenominator: number;
    readonly mobilityCount: number;
    readonly mobilityShare: number;
    readonly weaponCount: number;
    readonly weaponShare: number;
    readonly utilityCount: number;
    readonly utilityShare: number;
    readonly maxCategoryShare: number;
  };
  readonly finalIntegrity: {
    readonly finite: true;
    readonly avgIntegrityA: number;
    readonly avgIntegrityB: number;
    readonly avgIntegrityDiff: number;
  };
  readonly asymmetricCoverage: {
    readonly memberId: "bulwark-vs-glass-cannon";
    readonly expectedForward: 80;
    readonly expectedSwapped: 80;
    readonly actualForward: 80;
    readonly actualSwapped: 80;
    readonly status: "pass";
  };
}

export interface V2IntegrityReport {
  readonly status: V2ContractStatus;
  readonly errors: readonly string[];
}

export interface V2DevelopmentReport {
  readonly schemaVersion: "2";
  readonly contract: V2ContractBinding;
  readonly suite: V2SuiteBinding;
  readonly runtime: {
    readonly simulatorVersion: "0.2.0";
    readonly rulesetVersion: "0.2.0";
    readonly catalogueVersion: "1";
  };
  readonly seedBank: V2SeedBankBinding;
  readonly expectedSimulationCount: typeof V2_EXPECTED_SIMULATIONS;
  readonly actualSimulationCount: typeof V2_EXPECTED_SIMULATIONS;
  readonly candidate: V2CandidateBinding;
  readonly members: readonly V2MemberReport[];
  readonly stage2: V2Stage2Report;
  readonly stage3: V2Stage3Report;
  readonly decision: {
    readonly stage2Qualification: V2Stage2Qualification;
    readonly contractIntegrity: V2ContractStatus;
    readonly stage3: "reported";
  };
  readonly contractIntegrity: V2IntegrityReport;
  readonly reportIntegrity: V2IntegrityReport;
  readonly reportChecksum: string;
}

type JsonRecord = Record<string, unknown>;

function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === "object" && !Object.isFrozen(value)) {
    for (const child of Object.values(value as JsonRecord)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}

function clone<T>(value: T): T {
  if (Array.isArray(value)) return value.map((entry) => clone(entry)) as T;
  if (value !== null && typeof value === "object") {
    const result: JsonRecord = {};
    for (const [key, child] of Object.entries(value as JsonRecord)) {
      result[key] = clone(child);
    }
    return result as T;
  }
  return value;
}

function immutable<T>(value: T): T {
  return deepFreeze(clone(value));
}

function checksum(value: unknown): string {
  return createHash("sha256")
    .update(canonicalStringify(value))
    .digest("hex")
    .slice(0, 16);
}

const CONTRACT_INPUT = {
  contractId: V2_CONTRACT_ID,
  contractVersion: V2_CONTRACT_VERSION,
  supersedes: {
    contractId: "component-lifecycle-development-v1",
    contractVersion: "1",
    contractChecksum: "a3fd0afdd8c35350",
  },
  suite: {
    suiteId: V2_SUITE_ID,
    suiteSchemaVersion: "1",
    suiteChecksum: V2_SUITE_CHECKSUM,
    simulatorVersion: "0.2.0",
    rulesetVersion: "0.2.0",
    catalogueVersion: "1",
    seedPartition: V2_SEED_PARTITION,
  },
  competitors: {
    "bulwark-guarded": {
      buildChecksum: "a53ba7f9351c3c92",
      policyChecksum: "b4c070a419938243",
      competitorChecksum: "c3b13789a04a967d",
    },
    "bulwark-unguarded": {
      buildChecksum: "931a60b28c779017",
      policyChecksum: "b4c070a419938243",
      competitorChecksum: "d20dc18ebad067bf",
    },
    "representative-light": {
      buildChecksum: "d8f391151c42d530",
      policyChecksum: "5adca6cc0409793d",
      competitorChecksum: "8b61bb6fec24703c",
    },
    "glass-cannon": {
      buildChecksum: "f35a3f8ba23a5d17",
      policyChecksum: "10dc5a23ea49a7d6",
      competitorChecksum: "744f0e6544a6efa6",
    },
  },
  members: [
    {
      memberId: "bulwark-guarded-mirror",
      memberVersion: "1",
      memberSpecChecksum: "a713b1e15f5730eb",
      classification: "hard-acceptance",
      sourceClassification: "hard",
      roleAssignments: 1,
      simulations: 80,
    },
    {
      memberId: "bulwark-unguarded-mirror",
      memberVersion: "1",
      memberSpecChecksum: "2ad826660516ea92",
      classification: "hard-acceptance",
      sourceClassification: "hard",
      roleAssignments: 1,
      simulations: 80,
    },
    {
      memberId: "representative-light-mirror",
      memberVersion: "1",
      memberSpecChecksum: "969b24090087c25b",
      classification: "hard-acceptance",
      sourceClassification: "hard",
      roleAssignments: 1,
      simulations: 80,
    },
    {
      memberId: "glass-cannon-mirror",
      memberVersion: "1",
      memberSpecChecksum: "fbb565ffd1008562",
      classification: "diagnostic",
      sourceClassification: "diagnostic-extreme",
      roleAssignments: 1,
      simulations: 80,
    },
    {
      memberId: "bulwark-vs-glass-cannon",
      memberVersion: "1",
      memberSpecChecksum: "0290f77353a407f4",
      classification: "diagnostic",
      sourceClassification: "diagnostic",
      roleAssignments: 2,
      simulations: 160,
    },
  ],
  development: {
    seedBankId: V2_SEED_BANK_ID,
    partition: V2_SEED_PARTITION,
    seedCount: V2_SEED_COUNT,
    executionOrder: [
      "bulwark-guarded-mirror",
      "bulwark-unguarded-mirror",
      "representative-light-mirror",
      "glass-cannon-mirror",
      "bulwark-vs-glass-cannon",
    ],
    totalSimulations: V2_EXPECTED_SIMULATIONS,
    roleSwap: "forward-all-seeds-then-swapped-all-seeds",
  },
  qualificationBinding: "registered-candidate-id-and-complete-configuration-checksum",
  stage2: {
    rateDenominator: "member.totalSimulations",
    hardGates: {
      "qualifying-hits-positive": ">0 totalQualifyingHits",
      "healthy-to-damaged-positive": ">0 totalDamagedTransitions",
      "first-round-immobilisation": "<0.132 firstRoundImmobilisationRate",
      "terminal-disable-incidence": "<0.85 matchesWithAnyDisable",
      "valid-lifecycle-transitions": "0 invalid transition audit errors",
      "qualification-factual-completeness": "0 missing selected-qualification facts",
      "guard-event-semantics": "0 invalid guard transition errors",
      "non-qualifying-selection": "0 component selections linked to non-qualifying hits",
      "damaged-mobility-does-not-end": "0 immobilisations without disabled mobility",
      "disabled-mobility-ends": "every mobility disable occurs in ending round",
    },
    specialGates: {
      "bulwark-guarded-mirror": ">0 resisted transitions",
      "bulwark-unguarded-mirror": "=0 resisted transitions",
      "representative-light-mirror": "<0.25 firstRoundTerminalDisableRate",
    },
    suiteGates: {
      "damaged-to-disabled-positive":
        ">0 damaged-to-disabled transitions across hard members",
      "component-terminal-dominance":
        "hard-only denominator >=10 and max category share <=0.70; below 10 investigate/not-applicable",
    },
  },
  stage3: {
    aggregateScope: "hard-members-only",
    hardSimulationDenominator: V2_HARD_SIMULATION_DENOMINATOR,
    diagnosticsExcluded: true,
    classification: {
      qualificationAcceptance: "stage2-only",
      stage3CandidateGate: false,
      reporting: "required-factual-diagnostics",
      laterMilestoneUse: "whole-combat-balance-objective-and-later-milestone-blocker",
    },
    rules: {
      drawRate: "<=0.10 pooled hard-member rate",
      destructionRate: ">=0.10 pooled hard-member rate",
      immobilisationRate: ">=0.40 and <=0.75 pooled hard-member rate",
      judgesRate: "<0.45 pooled hard-member rate",
      anyFinishMethodRate: "<0.85 pooled hard-member rate",
      averageRounds: ">=4.0 and <=12.0 pooled hard-member mean",
      roundCapIncidence: "<=0.10 pooled hard-member rate",
      componentDominance:
        "denominator >=10 and max category share <=0.70; below 10 investigate/not-applicable",
    },
    finalIntegrity:
      "finite factual values required; diagnostic-only; no numeric acceptance threshold",
    asymmetricDiagnostic:
      "160 simulations; both role assignments; factual outcomes/checksums required; excluded from hard aggregates",
  },
} as const;

if (checksum(CONTRACT_INPUT) !== V2_CONTRACT_CHECKSUM) {
  throw new Error("V2 contract source does not match its frozen checksum");
}

export const V2_CONTRACT_CANONICAL_INPUT = immutable(CONTRACT_INPUT);

export const V2_CONTRACT_BINDING = immutable({
  ...CONTRACT_INPUT,
  contractChecksum: V2_CONTRACT_CHECKSUM,
}) as V2ContractBinding;

export const V2_SUITE_BINDING = immutable({
  suiteId: V2_SUITE_ID,
  suiteSchemaVersion: "1",
  suiteChecksum: V2_SUITE_CHECKSUM,
  simulatorVersion: "0.2.0",
  rulesetVersion: "0.2.0",
  catalogueVersion: "1",
  seedPartition: V2_SEED_PARTITION,
  competitors: CONTRACT_INPUT.competitors,
  members: CONTRACT_INPUT.members,
}) as V2SuiteBinding;

export const V2_SEED_BANK_BINDING = immutable({
  bankId: V2_SEED_BANK_ID,
  partition: V2_SEED_PARTITION,
  seedCount: V2_SEED_COUNT,
  developmentSeedCommitment: V2_DEVELOPMENT_SEED_COMMITMENT,
}) as V2SeedBankBinding;

const S1_CONFIG = getComponentQualificationConfig(V2_CANDIDATE_ID);
if (S1_CONFIG.model !== "armour-band-component-impact") {
  throw new Error("V2 candidate must use the armour-band qualification model");
}
if (getComponentQualificationConfigChecksum(S1_CONFIG) !== V2_CANDIDATE_CONFIG_CHECKSUM) {
  throw new Error("V2 candidate source does not match its frozen checksum");
}

export const V2_CANDIDATE_BINDING = immutable({
  id: V2_CANDIDATE_ID,
  model: S1_CONFIG.model,
  configChecksum: V2_CANDIDATE_CONFIG_CHECKSUM,
  configuration: S1_CONFIG,
  metadata: getComponentQualificationMetadata(S1_CONFIG),
}) as V2CandidateBinding;

export function createV2EvaluationRequest(): V2EvaluationRequest {
  return immutable({
    contract: V2_CONTRACT_BINDING,
    suite: V2_SUITE_BINDING,
    seedBank: V2_SEED_BANK_BINDING,
    candidate: V2_CANDIDATE_BINDING,
  });
}

function record(value: unknown, label: string): JsonRecord {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${label} must be an object`);
  }
  return value as JsonRecord;
}

function exact(value: unknown, expected: unknown, label: string): void {
  if (canonicalStringify(value) !== canonicalStringify(expected)) {
    throw new Error(`${label} does not match the frozen V2 contract`);
  }
}

function integer(value: unknown, label: string, minimum = 0): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < minimum) {
    throw new Error(`${label} must be an integer >= ${minimum}`);
  }
  return value;
}

function finite(value: unknown, label: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`${label} must be finite`);
  }
  return value;
}

function boolean(value: unknown, label: string): boolean {
  if (typeof value !== "boolean") throw new Error(`${label} must be boolean`);
  return value;
}

function string(value: unknown, label: string): string {
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`${label} must be a non-empty string`);
  }
  return value;
}

function stringArray(value: unknown, label: string): readonly string[] {
  if (!Array.isArray(value) || value.some((entry) => typeof entry !== "string")) {
    throw new Error(`${label} must be an array of strings`);
  }
  return value;
}

function validateCandidate(candidate: unknown): void {
  const value = record(candidate, "candidate");
  exact(value, V2_CANDIDATE_BINDING, "candidate");
  const configuration = record(
    value.configuration,
    "candidate.configuration",
  ) as unknown as ArmourBandComponentQualificationConfig;
  if (
    getComponentQualificationConfigChecksum(configuration) !==
    V2_CANDIDATE_CONFIG_CHECKSUM
  ) {
    throw new Error("candidate configuration checksum is inconsistent");
  }
  exact(value.metadata, V2_CANDIDATE_BINDING.metadata, "candidate metadata");
}

export function validateV2EvaluationRequest(
  input: unknown,
): V2ValidatedEvaluationRequest {
  const value = record(input, "V2 evaluation request");
  exact(value.contract, V2_CONTRACT_BINDING, "contract binding");
  exact(value.suite, V2_SUITE_BINDING, "suite binding");

  // Check the partition and bank identity before consulting any seed source.
  const seedBank = record(value.seedBank, "seed bank binding");
  if (seedBank.partition !== V2_SEED_PARTITION) {
    throw new Error(
      'V2 development evaluation rejects held-out and "all" before seed selection',
    );
  }
  exact(seedBank, V2_SEED_BANK_BINDING, "seed bank binding");
  validateCandidate(value.candidate);

  return immutable(value) as unknown as V2ValidatedEvaluationRequest;
}

function validateMatch(
  recordValue: unknown,
  index: number,
  roleSwapped: boolean,
): PerMatchResult {
  const value = record(recordValue, `match ${index}`);
  integer(value.seed, `match ${index}.seed`, 1);
  if (value.roleSwapped !== roleSwapped) {
    throw new Error(`match ${index} has the wrong role assignment`);
  }
  if (!(["fighter_a", "fighter_b", null] as const).includes(value.winner as never)) {
    throw new Error(`match ${index}.winner is invalid`);
  }
  if (
    !(["destruction", "immobilisation", "judges", "draw"] as const).includes(
      value.method as never,
    )
  ) {
    throw new Error(`match ${index}.method is invalid`);
  }
  if (value.method === "draw" && value.winner !== null) {
    throw new Error(`match ${index} draw must have no winner`);
  }
  integer(value.rounds, `match ${index}.rounds`, 1);
  if (value.fighterACompetitor !== (roleSwapped ? "y" : "x")) {
    throw new Error(`match ${index} has inconsistent fighter_a competitor identity`);
  }
  if (value.fighterBCompetitor !== (roleSwapped ? "x" : "y")) {
    throw new Error(`match ${index} has inconsistent fighter_b competitor identity`);
  }

  for (const side of ["fighterA", "fighterB"] as const) {
    const fighter = record(value[side], `match ${index}.${side}`);
    string(fighter.machineName, `match ${index}.${side}.machineName`);
    finite(fighter.integrity, `match ${index}.${side}.integrity`);
    finite(fighter.maxIntegrity, `match ${index}.${side}.maxIntegrity`);
    for (const field of [
      "mobilityDisabled",
      "weaponDisabled",
      "utilityDisabled",
      "mobilityDamaged",
      "weaponDamaged",
      "utilityDamaged",
    ]) {
      boolean(fighter[field], `match ${index}.${side}.${field}`);
    }
    stringArray(fighter.disabledComponents, `match ${index}.${side}.disabledComponents`);
  }

  const countFields = [
    "criticalHits",
    "attacksAttempted",
    "attacksHit",
    "qualifyingHits",
    "criticalQualifiedHits",
    "highImpactQualifiedHits",
    "hitsSatisfyingBothConditions",
    "nonQualifyingSuccessfulHits",
    "componentDamagedTransitions",
    "componentDisabledTransitions",
    "componentResistedTransitions",
    "guardsSpent",
    "guardsLost",
    "mobilityDamagedCount",
    "weaponDamagedCount",
    "utilityDamagedCount",
    "mobilityDisabledCount",
    "weaponDisabledCount",
    "utilityDisabledCount",
  ] as const;
  for (const field of countFields) integer(value[field], `match ${index}.${field}`);
  const fighterA = record(value.fighterA, `match ${index}.fighterA`);
  const fighterB = record(value.fighterB, `match ${index}.fighterB`);
  if (
    value.terminalDisable !==
    (stringArray(
      fighterA.disabledComponents,
      `match ${index}.fighterA.disabledComponents`,
    ).length > 0 ||
      stringArray(
        fighterB.disabledComponents,
        `match ${index}.fighterB.disabledComponents`,
      ).length > 0)
  ) {
    throw new Error(`match ${index} has inconsistent terminal-disable status`);
  }
  const match = value as unknown as PerMatchResult;
  if (match.attacksHit !== match.qualifyingHits + match.nonQualifyingSuccessfulHits) {
    throw new Error(`match ${index} has inconsistent hit qualification counts`);
  }
  if (
    match.componentDamagedTransitions !==
      match.mobilityDamagedCount + match.weaponDamagedCount + match.utilityDamagedCount ||
    match.componentDisabledTransitions !==
      match.mobilityDisabledCount + match.weaponDisabledCount + match.utilityDisabledCount
  ) {
    throw new Error(`match ${index} has inconsistent component transition counts`);
  }
  return match;
}

function validateAudit(auditValue: unknown): LifecycleAudit {
  const value = record(auditValue, "lifecycle audit");
  const arrayFields = [
    "transitionRecords",
    "invalidTransitions",
    "factualCompletenessErrors",
    "guardErrors",
    "nonQualifyingSelectionErrors",
    "mobilityDamagedEndingErrors",
    "mobilityDisabledEndingErrors",
  ] as const;
  for (const field of arrayFields) {
    if (!Array.isArray(value[field]))
      throw new Error(`lifecycle audit ${field} must be an array`);
  }
  integer(
    value.firstRoundTerminalDisableCount,
    "lifecycle audit firstRoundTerminalDisableCount",
  );
  return value as unknown as LifecycleAudit;
}

function memberBinding(memberId: string): V2MemberBinding {
  const member = V2_SUITE_BINDING.members.find(
    (candidate) => candidate.memberId === memberId,
  );
  if (!member) throw new Error(`Unknown V2 member: ${memberId}`);
  return member;
}

function fixtureForMember(memberId: string): string {
  return `${V2_SUITE_ID}/${memberId}`;
}

function validateMember(
  input: unknown,
  seedSequence: readonly number[] | undefined,
): { execution: V2MemberExecutionInput; seeds: readonly number[] } {
  const value = record(input, "V2 member execution");
  const memberId = string(value.memberId, "memberId");
  const expected = memberBinding(memberId);
  exact(
    {
      memberId: value.memberId,
      memberVersion: value.memberVersion,
      memberSpecChecksum: value.memberSpecChecksum,
      classification: value.classification,
      sourceClassification: value.sourceClassification,
      roleAssignments: value.roleAssignments,
      simulations: value.simulations,
    },
    expected,
    `member ${memberId} identity`,
  );
  if (value.fixtureId !== fixtureForMember(memberId)) {
    throw new Error(`member ${memberId} has an inconsistent fixture identity`);
  }
  exact(
    value.qualification,
    V2_CANDIDATE_BINDING.metadata,
    `member ${memberId} qualification`,
  );
  if (!Array.isArray(value.matches) || value.matches.length !== expected.simulations) {
    throw new Error(
      `member ${memberId} must report exactly ${expected.simulations} matches`,
    );
  }
  const matches: PerMatchResult[] = [];
  const expectedForward =
    value.roleAssignments === 2 ? V2_SEED_COUNT : expected.simulations;
  const seeds: number[] = [];
  for (let index = 0; index < value.matches.length; index++) {
    const roleSwapped = value.roleAssignments === 2 && index >= expectedForward;
    const match = validateMatch(value.matches[index], index, roleSwapped);
    matches.push(match);
    if (!roleSwapped) seeds.push(match.seed);
    else if (match.seed !== seeds[index - expectedForward]) {
      throw new Error(`member ${memberId} swapped execution is not seed-aligned`);
    }
  }
  if (new Set(seeds).size !== V2_SEED_COUNT) {
    throw new Error(`member ${memberId} must contain 80 unique development seeds`);
  }
  if (seedSequence && canonicalStringify(seeds) !== canonicalStringify(seedSequence)) {
    throw new Error(`member ${memberId} does not preserve the canonical seed order`);
  }
  const audit = validateAudit(value.audit);
  return {
    execution: {
      memberId,
      memberVersion: value.memberVersion as string,
      memberSpecChecksum: value.memberSpecChecksum as string,
      fixtureId: value.fixtureId as string,
      classification: value.classification as V2MemberClassification,
      sourceClassification: value.sourceClassification as V2SourceClassification,
      roleAssignments: value.roleAssignments as number,
      simulations: value.simulations as number,
      qualification: value.qualification as ComponentQualificationMetadata,
      matches: immutable(matches),
      audit: immutable(audit),
    },
    seeds,
  };
}

function gate(
  memberId: string,
  gateId: string,
  passes: boolean,
  observed: number | string | boolean,
  expected: string,
): GateResult {
  return {
    fixtureId: memberId,
    gateId,
    status: passes ? "pass" : "fail",
    observed,
    expected,
  };
}

function hardGates(
  member: V2MemberExecutionInput,
  metrics: AggregateMetrics,
): GateResult[] {
  const audit = member.audit;
  const diagnostics =
    metrics.totalSimulations > 0
      ? audit.firstRoundTerminalDisableCount / metrics.totalSimulations
      : 0;
  const gates = [
    gate(
      member.memberId,
      "qualifying-hits-positive",
      metrics.totalQualifyingHits > 0,
      metrics.totalQualifyingHits,
      "> 0 qualifying hits",
    ),
    gate(
      member.memberId,
      "healthy-to-damaged-positive",
      metrics.totalDamagedTransitions > 0,
      metrics.totalDamagedTransitions,
      "> 0 healthy-to-damaged transitions",
    ),
    gate(
      member.memberId,
      "first-round-immobilisation",
      metrics.firstRoundImmobilisationRate < 0.132,
      metrics.firstRoundImmobilisationRate,
      "< 0.132 of simulations",
    ),
    gate(
      member.memberId,
      "terminal-disable-incidence",
      metrics.matchesWithAnyDisable < 0.85,
      metrics.matchesWithAnyDisable,
      "< 0.85 of simulations",
    ),
    gate(
      member.memberId,
      "valid-lifecycle-transitions",
      audit.invalidTransitions.length === 0,
      audit.invalidTransitions.length,
      "zero invalid transitions, including healthy-to-disabled",
    ),
    gate(
      member.memberId,
      "qualification-factual-completeness",
      audit.factualCompletenessErrors.length === 0,
      audit.factualCompletenessErrors.length,
      "zero missing selected-qualification facts",
    ),
    gate(
      member.memberId,
      "guard-event-semantics",
      audit.guardErrors.length === 0,
      audit.guardErrors.length,
      "zero invalid guard transition errors",
    ),
    gate(
      member.memberId,
      "non-qualifying-selection",
      audit.nonQualifyingSelectionErrors.length === 0,
      audit.nonQualifyingSelectionErrors.length,
      "zero component selections linked to non-qualifying hits",
    ),
    gate(
      member.memberId,
      "damaged-mobility-does-not-end",
      audit.mobilityDamagedEndingErrors.length === 0,
      audit.mobilityDamagedEndingErrors.length,
      "zero immobilisations without disabled mobility",
    ),
    gate(
      member.memberId,
      "disabled-mobility-ends",
      audit.mobilityDisabledEndingErrors.length === 0,
      audit.mobilityDisabledEndingErrors.length,
      "every mobility disable occurs in the ending round",
    ),
  ];
  if (member.memberId === "bulwark-guarded-mirror") {
    gates.push(
      gate(
        member.memberId,
        "guarded-resistance-observable",
        metrics.totalResistedTransitions > 0,
        metrics.totalResistedTransitions,
        "> 0 resisted events",
      ),
    );
  } else if (member.memberId === "bulwark-unguarded-mirror") {
    gates.push(
      gate(
        member.memberId,
        "unguarded-resistance-absent",
        metrics.totalResistedTransitions === 0,
        metrics.totalResistedTransitions,
        "= 0 resisted events",
      ),
    );
  } else {
    gates.push(
      gate(
        member.memberId,
        "representative-light-first-round-terminal-disable",
        diagnostics < 0.25,
        diagnostics,
        "< 0.25 of simulations",
      ),
    );
  }
  return gates;
}

function suiteGates(hardMembers: readonly V2MemberReport[]): GateResult[] {
  const disabled = hardMembers.reduce(
    (sum, member) => sum + member.metrics.totalDisabledTransitions,
    0,
  );
  const componentCounts = {
    mobility: hardMembers.reduce(
      (sum, member) => sum + member.metrics.mobilityDisabledTransitions,
      0,
    ),
    weapon: hardMembers.reduce(
      (sum, member) => sum + member.metrics.weaponDisabledTransitions,
      0,
    ),
    utility: hardMembers.reduce(
      (sum, member) => sum + member.metrics.utilityDisabledTransitions,
      0,
    ),
  };
  const maxShare =
    disabled > 0 ? Math.max(...Object.values(componentCounts)) / disabled : 0;
  return [
    gate(
      "suite",
      "damaged-to-disabled-positive",
      disabled > 0,
      disabled,
      "> 0 damaged-to-disabled transitions across hard members",
    ),
    {
      ...gate(
        "suite",
        "component-terminal-dominance",
        disabled < 10 || maxShare <= 0.7,
        disabled < 10 ? `${disabled} disables; percentage unstable` : maxShare,
        "hard-only denominator >=10 and no category > 0.70",
      ),
      status: disabled < 10 ? "not-applicable" : maxShare <= 0.7 ? "pass" : "fail",
    },
  ];
}

function comparison(
  metricId: string,
  observed: number,
  expected: string,
  passes: boolean | V2DiagnosticStatus,
  denominator: number,
): V2DiagnosticComparison {
  const status =
    typeof passes === "boolean" ? (passes ? "pass" : "out-of-range") : passes;
  return {
    metricId,
    observed,
    expected,
    status,
    qualificationGate: false,
    denominator,
  };
}

function buildMemberReport(member: V2MemberExecutionInput): V2MemberReport {
  const matches = member.matches;
  const metrics = computeMetrics(matches, V2_SEED_COUNT, member.roleAssignments);
  if (
    !Object.values(metrics).every(
      (value) => typeof value !== "number" || Number.isFinite(value),
    )
  ) {
    throw new Error(`member ${member.memberId} produced non-finite metrics`);
  }
  const stage2Gates =
    member.classification === "hard-acceptance" ? hardGates(member, metrics) : [];
  const reportBody = {
    memberId: member.memberId,
    fixtureId: member.fixtureId,
    classification: member.classification,
    sourceClassification: member.sourceClassification,
    expectedSimulations: member.simulations,
    actualSimulations: matches.length,
    roleAssignments: member.roleAssignments,
    executionOrder: "forward-all-seeds-then-swapped-all-seeds" as const,
    matches,
    metrics,
    audit: member.audit,
    stage2Gates,
  };
  const outcomesChecksum = checksum(matches);
  return immutable({
    ...reportBody,
    outcomesChecksum,
    reportChecksum: checksum({ ...reportBody, outcomesChecksum }),
  });
}

function buildStage3(
  allMembers: readonly V2MemberReport[],
  hardMembers: readonly V2MemberReport[],
  diagnosticIds: readonly string[],
): V2Stage3Report {
  const matches = hardMembers.flatMap((member) => member.matches);
  const metrics = computeMetrics(matches, V2_HARD_SIMULATION_DENOMINATOR, 1);
  const disabled = metrics.totalDisabledTransitions;
  const componentCounts = {
    mobility: metrics.mobilityDisabledTransitions,
    weapon: metrics.weaponDisabledTransitions,
    utility: metrics.utilityDisabledTransitions,
  };
  const maxShare =
    disabled > 0 ? Math.max(...Object.values(componentCounts)) / disabled : 0;
  const anyFinishMethodRate = Math.max(
    metrics.destructionRate,
    metrics.immobilisationRate,
    metrics.judgesRate,
  );
  const componentDominanceStatus: V2DiagnosticStatus =
    disabled < 10 ? "not-applicable" : maxShare <= 0.7 ? "pass" : "out-of-range";
  const comparisons = [
    comparison(
      "drawRate",
      metrics.slotOutcomes.draws / V2_HARD_SIMULATION_DENOMINATOR,
      "<= 0.10",
      metrics.slotOutcomes.draws / V2_HARD_SIMULATION_DENOMINATOR <= 0.1,
      V2_HARD_SIMULATION_DENOMINATOR,
    ),
    comparison(
      "destructionRate",
      metrics.destructionRate,
      ">= 0.10",
      metrics.destructionRate >= 0.1,
      V2_HARD_SIMULATION_DENOMINATOR,
    ),
    comparison(
      "immobilisationRate",
      metrics.immobilisationRate,
      ">= 0.40 and <= 0.75",
      metrics.immobilisationRate >= 0.4 && metrics.immobilisationRate <= 0.75,
      V2_HARD_SIMULATION_DENOMINATOR,
    ),
    comparison(
      "judgesRate",
      metrics.judgesRate,
      "< 0.45",
      metrics.judgesRate < 0.45,
      V2_HARD_SIMULATION_DENOMINATOR,
    ),
    comparison(
      "anyFinishMethodRate",
      anyFinishMethodRate,
      "< 0.85",
      anyFinishMethodRate < 0.85,
      V2_HARD_SIMULATION_DENOMINATOR,
    ),
    comparison(
      "averageRounds",
      metrics.avgRounds,
      ">= 4.0 and <= 12.0",
      metrics.avgRounds >= 4 && metrics.avgRounds <= 12,
      V2_HARD_SIMULATION_DENOMINATOR,
    ),
    comparison(
      "roundCapIncidence",
      matches.filter((match) => match.rounds === MAX_ROUNDS).length /
        V2_HARD_SIMULATION_DENOMINATOR,
      "<= 0.10",
      matches.filter((match) => match.rounds === MAX_ROUNDS).length /
        V2_HARD_SIMULATION_DENOMINATOR <=
        0.1,
      V2_HARD_SIMULATION_DENOMINATOR,
    ),
    comparison(
      "componentDominance",
      maxShare,
      "<= 0.70 when denominator >= 10",
      componentDominanceStatus,
      disabled,
    ),
  ];
  const asymmetric = allMembers.find(
    (member) => member.memberId === "bulwark-vs-glass-cannon",
  );
  if (!asymmetric) throw new Error("V2 asymmetric diagnostic member is missing");
  const actualForward = asymmetric.matches.filter((match) => !match.roleSwapped).length;
  const actualSwapped = asymmetric.matches.filter((match) => match.roleSwapped).length;
  if (actualForward !== 80 || actualSwapped !== 80) {
    throw new Error(
      "V2 asymmetric diagnostic must contain 80 forward and 80 swapped matches",
    );
  }
  const finalIntegrity = {
    avgIntegrityA: metrics.avgIntegrityA,
    avgIntegrityB: metrics.avgIntegrityB,
    avgIntegrityDiff: metrics.avgIntegrityDiff,
  };
  if (!Object.values(finalIntegrity).every((value) => Number.isFinite(value))) {
    throw new Error("V2 final integrity facts must be finite");
  }
  return immutable({
    status: "reported",
    hardSimulationDenominator: V2_HARD_SIMULATION_DENOMINATOR,
    diagnosticsExcludedMemberIds: diagnosticIds,
    comparisons,
    componentDominance: {
      terminalDisableDenominator: disabled,
      mobilityCount: componentCounts.mobility,
      mobilityShare: disabled > 0 ? componentCounts.mobility / disabled : 0,
      weaponCount: componentCounts.weapon,
      weaponShare: disabled > 0 ? componentCounts.weapon / disabled : 0,
      utilityCount: componentCounts.utility,
      utilityShare: disabled > 0 ? componentCounts.utility / disabled : 0,
      maxCategoryShare: maxShare,
    },
    finalIntegrity: { finite: true, ...finalIntegrity },
    asymmetricCoverage: {
      memberId: "bulwark-vs-glass-cannon",
      expectedForward: 80,
      expectedSwapped: 80,
      actualForward,
      actualSwapped,
      status: "pass",
    },
  });
}

export function createV2DevelopmentReport(
  request: unknown,
  executions: readonly V2MemberExecutionInput[],
): V2DevelopmentReport {
  const plan = validateV2EvaluationRequest(request);
  if (
    !Array.isArray(executions) ||
    executions.length !== V2_SUITE_BINDING.members.length
  ) {
    throw new Error("V2 evaluation must provide all five canonical member executions");
  }
  const seen = new Set<string>();
  const canonicalSeeds = loadV2DevelopmentSeeds();
  const validated: V2MemberExecutionInput[] = [];
  for (const execution of executions) {
    const result = validateMember(execution, canonicalSeeds);
    if (seen.has(result.execution.memberId))
      throw new Error("V2 member IDs must be unique");
    seen.add(result.execution.memberId);
    validated.push(result.execution);
  }
  const expectedIds = V2_SUITE_BINDING.members.map((member) => member.memberId);
  if (
    canonicalStringify(validated.map((member) => member.memberId)) !==
    canonicalStringify(expectedIds)
  ) {
    throw new Error("V2 member executions must preserve canonical suite order");
  }
  const members = validated.map(buildMemberReport);
  const hardMembers = members.filter(
    (member) => member.classification === "hard-acceptance",
  );
  const diagnosticIds = members
    .filter((member) => member.classification === "diagnostic")
    .map((member) => member.memberId);
  const stage2SuiteGates = suiteGates(hardMembers);
  const stage2MemberGates = hardMembers.flatMap((member) => member.stage2Gates);
  const stage2Qualification: V2Stage2Qualification = [
    ...stage2MemberGates,
    ...stage2SuiteGates,
  ].every((candidate) => candidate.status === "pass")
    ? "pass"
    : "fail";
  const stage2 = {
    qualification: stage2Qualification,
    hardMemberIds: hardMembers.map((member) => member.memberId),
    diagnosticsExcludedMemberIds: diagnosticIds,
    hardSimulationDenominator: V2_HARD_SIMULATION_DENOMINATOR,
    memberGates: stage2MemberGates,
    suiteGates: stage2SuiteGates,
  } satisfies V2Stage2Report;
  const stage3 = buildStage3(members, hardMembers, diagnosticIds);
  const actualSimulationCount = members.reduce(
    (sum, member) => sum + member.actualSimulations,
    0,
  );
  if (actualSimulationCount !== V2_EXPECTED_SIMULATIONS) {
    throw new Error("V2 actual simulation count does not match the frozen total");
  }
  const body = {
    schemaVersion: "2" as const,
    contract: plan.contract,
    suite: plan.suite,
    runtime: {
      simulatorVersion: plan.suite.simulatorVersion,
      rulesetVersion: plan.suite.rulesetVersion,
      catalogueVersion: plan.suite.catalogueVersion,
    },
    seedBank: plan.seedBank,
    expectedSimulationCount: V2_EXPECTED_SIMULATIONS,
    actualSimulationCount: V2_EXPECTED_SIMULATIONS,
    candidate: plan.candidate,
    members,
    stage2,
    stage3,
    decision: {
      stage2Qualification,
      contractIntegrity: "valid" as const,
      stage3: "reported" as const,
    },
    contractIntegrity: { status: "valid" as const, errors: [] as readonly string[] },
    reportIntegrity: { status: "valid" as const, errors: [] as readonly string[] },
  };
  return immutable({
    ...body,
    reportChecksum: checksum(body),
  });
}

export function runV2DevelopmentEvaluation(
  request: unknown,
  execute: (plan: V2ValidatedEvaluationRequest) => readonly V2MemberExecutionInput[],
): V2DevelopmentReport {
  const plan = validateV2EvaluationRequest(request);
  return createV2DevelopmentReport(plan, execute(plan));
}

export function validateV2DevelopmentReport(report: unknown): V2IntegrityReport {
  try {
    const value = record(report, "V2 development report");
    if (value.schemaVersion !== "2") {
      return { status: "invalid", errors: ["report schema version is invalid"] };
    }
    const withoutChecksum = { ...value };
    delete withoutChecksum.reportChecksum;
    if (value.reportChecksum !== checksum(withoutChecksum)) {
      return { status: "invalid", errors: ["report checksum is inconsistent"] };
    }
    if (
      value.contractIntegrity === undefined ||
      value.reportIntegrity === undefined ||
      record(value.contractIntegrity, "contract integrity").status !== "valid" ||
      record(value.reportIntegrity, "report integrity").status !== "valid"
    ) {
      return { status: "invalid", errors: ["report integrity records are invalid"] };
    }
    exact(value.contract, V2_CONTRACT_BINDING, "report contract");
    exact(value.suite, V2_SUITE_BINDING, "report suite");
    exact(value.seedBank, V2_SEED_BANK_BINDING, "report seed bank");
    const decision = record(value.decision, "report decision");
    const stage2 = record(value.stage2, "report Stage 2");
    if (decision.stage2Qualification !== stage2.qualification) {
      return { status: "invalid", errors: ["report decision status is inconsistent"] };
    }
    return { status: "valid", errors: [] };
  } catch (error) {
    return {
      status: "invalid",
      errors: [error instanceof Error ? error.message : "invalid V2 report"],
    };
  }
}

export function renderV2DevelopmentReport(report: V2DevelopmentReport): string {
  const lines = [
    `V2 development report ${report.reportChecksum}`,
    `contract=${report.contract.contractId}@${report.contract.contractVersion} (${report.contract.contractChecksum})`,
    `suite=${report.suite.suiteId} (${report.suite.suiteChecksum})`,
    `candidate=${report.candidate.id} (${report.candidate.configChecksum})`,
    `simulations=${report.actualSimulationCount}/${report.expectedSimulationCount}`,
    `contractIntegrity=${report.contractIntegrity.status} reportIntegrity=${report.reportIntegrity.status}`,
    `stage2Qualification=${report.decision.stage2Qualification}`,
    `stage3=${report.stage3.status} diagnosticsExcluded=${report.stage3.diagnosticsExcludedMemberIds.join(",")}`,
  ];
  for (const member of report.members) {
    lines.push(
      `member=${member.memberId} classification=${member.classification} simulations=${member.actualSimulations}/${member.expectedSimulations} outcomes=${member.outcomesChecksum}`,
    );
  }
  return `${lines.join("\n")}\n`;
}
