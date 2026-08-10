import { createHash } from "node:crypto";
import { MAX_ROUNDS } from "../simulator/constants.js";
import {
  canonicalStringify,
  type ComponentQualificationMetadata,
} from "../simulator/component-qualification-registry.js";
import type { PerMatchResult } from "./benchmark.types.js";
import { computeMetrics } from "./metrics.js";
import type { LifecycleAudit } from "./lifecycle-suite.types.js";
import {
  V2_CANDIDATE_BINDING,
  V2_CANDIDATE_CONFIG_CHECKSUM,
  V2_CANDIDATE_ID,
  V2_CONTRACT_CHECKSUM,
  V2_CONTRACT_ID,
  V2_CONTRACT_VERSION,
  V2_SUITE_BINDING,
  type V2MemberBinding,
} from "./lifecycle-v2-harness.js";

export const FRESH_HELDOUT_CONTRACT_ID = "component-lifecycle-fresh-heldout-v1" as const;
export const FRESH_HELDOUT_CONTRACT_VERSION = "1" as const;
export const FRESH_HELDOUT_CONTRACT_CHECKSUM = "c794b5072682ee4d" as const;
export const FRESH_HELDOUT_CONTRACT_CANONICAL_SHA256 =
  "c794b5072682ee4d5db9ae19ad79c1cb5da4210f7fd7e43002b543efcdce08bd" as const;

export const FRESH_HELDOUT_EXECUTOR_ID =
  "component-lifecycle-fresh-heldout-executor-v1" as const;
export const FRESH_HELDOUT_EXECUTOR_VERSION = "1" as const;
export const FRESH_HELDOUT_RESULT_SCHEMA_VERSION = "1" as const;
export const FRESH_HELDOUT_PREFLIGHT_VERSION = "1" as const;
export const FRESH_HELDOUT_TOTAL_SIMULATIONS = 480 as const;
export const FRESH_HELDOUT_HARD_SIMULATIONS = 240 as const;
export const FRESH_HELDOUT_SEED_COUNT = 80 as const;

export const FRESH_HELDOUT_D87_COMMIT =
  "77090e130f549022d52268b55bcc1218c0c75b01" as const;
export const FRESH_HELDOUT_D87_REPORT_CHECKSUM = "93ec18446d27a13f" as const;
export const FRESH_HELDOUT_D87_JSON_SHA256 =
  "0fef37b75708c9fb204b4557ad6d93962002b4b0c95d22edb71efb109f9951ef" as const;
export const FRESH_HELDOUT_FIXTURE_ID = "component-lifecycle-v1" as const;
export const FRESH_HELDOUT_FIXTURE_CHECKSUM = "ffc11deb47e6049f" as const;

export const FRESH_HELDOUT_PRELIGHT_READY = "READY_FOR_PRIVATE_RELEASE" as const;
export const FRESH_HELDOUT_PREFLIGHT_REJECTED = "REJECTED_BEFORE_CONFIRMATION" as const;

export const FRESH_HELDOUT_PREFLIGHT_REASON_CODES = [
  "CONTRACT_IDENTITY_MISMATCH",
  "CANDIDATE_IDENTITY_MISMATCH",
  "DEVELOPMENT_EVIDENCE_MISMATCH",
  "FIXTURE_RUNTIME_MISMATCH",
  "EXECUTOR_FREEZE_MISMATCH",
  "CUSTODIAN_METADATA_INVALID",
  "COMMITMENT_METADATA_INVALID",
  "ATTESTATION_NOT_ACCEPTED",
  "TOPOLOGY_BINDING_MISMATCH",
  "SCHEMA_VERSION_UNSUPPORTED",
] as const;

export type FreshHeldoutPreflightReasonCode =
  (typeof FRESH_HELDOUT_PREFLIGHT_REASON_CODES)[number];

export const FRESH_HELDOUT_INDETERMINATE_REASON_CODES = [
  "INCOMPLETE_EXECUTION",
  "INFRASTRUCTURE_RUNTIME_FAILURE",
  "POST_BEGIN_IDENTITY_PROVENANCE_MISMATCH",
  "CUSTODY_COMMITMENT_ENVELOPE_VERIFICATION_FAILURE",
  "MISSING_REQUIRED_AGGREGATE_FACTS",
  "MALFORMED_AGGREGATE_RESULT",
  "REPORT_INTEGRITY_FAILURE",
  "COUNT_COVERAGE_ORDER_FAILURE",
] as const;

export type FreshHeldoutIndeterminateReasonCode =
  (typeof FRESH_HELDOUT_INDETERMINATE_REASON_CODES)[number];

const CONTRACT_IDENTITY = {
  id: FRESH_HELDOUT_CONTRACT_ID,
  version: FRESH_HELDOUT_CONTRACT_VERSION,
  checksum: FRESH_HELDOUT_CONTRACT_CHECKSUM,
} as const;
const CANDIDATE_IDENTITY = {
  id: V2_CANDIDATE_ID,
  checksum: V2_CANDIDATE_CONFIG_CHECKSUM,
} as const;
const DEVELOPMENT_PROTOCOL_IDENTITY = {
  id: V2_CONTRACT_ID,
  version: V2_CONTRACT_VERSION,
  checksum: V2_CONTRACT_CHECKSUM,
} as const;
const D87_IDENTITY = {
  commit: FRESH_HELDOUT_D87_COMMIT,
  reportChecksum: FRESH_HELDOUT_D87_REPORT_CHECKSUM,
  jsonSha256: FRESH_HELDOUT_D87_JSON_SHA256,
} as const;
const FIXTURE_IDENTITY = {
  id: FRESH_HELDOUT_FIXTURE_ID,
  checksum: FRESH_HELDOUT_FIXTURE_CHECKSUM,
} as const;
const RUNTIME_IDENTITY = {
  simulatorVersion: "0.2.0",
  rulesetVersion: "0.2.0",
  catalogueVersion: "1",
} as const;

const MEMBER_BINDINGS = V2_SUITE_BINDING.members as readonly V2MemberBinding[];

type JsonRecord = Record<string, unknown>;

function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === "object" && !Object.isFrozen(value)) {
    for (const child of Object.values(value as JsonRecord)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}

function checksum(value: unknown): string {
  return createHash("sha256")
    .update(canonicalStringify(value))
    .digest("hex")
    .slice(0, 16);
}

function equalCanonical(left: unknown, right: unknown): boolean {
  return canonicalStringify(left) === canonicalStringify(right);
}

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function assertRecord(value: unknown, label: string): JsonRecord {
  if (!isRecord(value)) throw new Error(`${label} must be an object`);
  return value;
}

function assertExactKeys(
  value: JsonRecord,
  keys: readonly string[],
  label: string,
): void {
  const expected = [...keys].sort();
  const actual = Object.keys(value).sort();
  if (!equalCanonical(actual, expected)) {
    throw new Error(`${label} has an unexpected or missing key`);
  }
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isInteger(
  value: unknown,
  minimum = 0,
  maximum = Number.POSITIVE_INFINITY,
): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= minimum &&
    value <= maximum
  );
}

function isPlaceholder(value: unknown): boolean {
  return value === "UNASSIGNED_BY_INDEPENDENT_CUSTODIAN";
}

function isHex(value: unknown, length: number): value is string {
  return typeof value === "string" && new RegExp(`^[0-9a-f]{${length}}$`).test(value);
}

function memberBinding(memberId: string): V2MemberBinding {
  const member = MEMBER_BINDINGS.find((candidate) => candidate.memberId === memberId);
  if (!member) throw new Error("unknown canonical member identity");
  return member;
}

export interface FreshHeldoutExecutorManifestBody {
  readonly executorId: typeof FRESH_HELDOUT_EXECUTOR_ID;
  readonly executorVersion: typeof FRESH_HELDOUT_EXECUTOR_VERSION;
  readonly contract: typeof CONTRACT_IDENTITY;
  readonly candidateChecksum: typeof V2_CANDIDATE_CONFIG_CHECKSUM;
  readonly fixtureChecksum: typeof FRESH_HELDOUT_FIXTURE_CHECKSUM;
  readonly runtime: typeof RUNTIME_IDENTITY;
  readonly memberExecutionOrder: readonly {
    readonly memberId: string;
    readonly simulations: 80 | 160;
    readonly roleAssignments: 1 | 2;
  }[];
  readonly resultSchemaVersion: typeof FRESH_HELDOUT_RESULT_SCHEMA_VERSION;
  readonly publicPreflightVersion: typeof FRESH_HELDOUT_PREFLIGHT_VERSION;
  readonly noDefaultPrivateSeedLoader: true;
  readonly oneShotSemantics: "in-process-session-single-use";
  readonly postReleaseState: "SPENT";
}

const EXECUTOR_MANIFEST_BODY: FreshHeldoutExecutorManifestBody = {
  executorId: FRESH_HELDOUT_EXECUTOR_ID,
  executorVersion: FRESH_HELDOUT_EXECUTOR_VERSION,
  contract: CONTRACT_IDENTITY,
  candidateChecksum: V2_CANDIDATE_CONFIG_CHECKSUM,
  fixtureChecksum: FRESH_HELDOUT_FIXTURE_CHECKSUM,
  runtime: RUNTIME_IDENTITY,
  memberExecutionOrder: MEMBER_BINDINGS.map((member) => ({
    memberId: member.memberId,
    simulations: member.simulations,
    roleAssignments: member.roleAssignments,
  })),
  resultSchemaVersion: FRESH_HELDOUT_RESULT_SCHEMA_VERSION,
  publicPreflightVersion: FRESH_HELDOUT_PREFLIGHT_VERSION,
  noDefaultPrivateSeedLoader: true,
  oneShotSemantics: "in-process-session-single-use",
  postReleaseState: "SPENT",
};

export const FRESH_HELDOUT_EXECUTOR_CHECKSUM = checksum(EXECUTOR_MANIFEST_BODY);
export const FRESH_HELDOUT_EXECUTOR_MANIFEST = deepFreeze({
  ...EXECUTOR_MANIFEST_BODY,
  executorChecksum: FRESH_HELDOUT_EXECUTOR_CHECKSUM,
});

export type FreshHeldoutPreflightStatus =
  typeof FRESH_HELDOUT_PRELIGHT_READY | typeof FRESH_HELDOUT_PREFLIGHT_REJECTED;

export interface FreshHeldoutCustodyAggregate {
  readonly bankId: string;
  readonly privateBankSchemaVersion: string;
  readonly generationProtocolVersion: string;
  readonly seedCount: 80;
  readonly commitmentAlgorithm: "HMAC-SHA-256";
  readonly orderedPayloadCommitment: string;
  readonly custodianAttestationReference: string;
  readonly custodianAttestationStatus: "accepted";
}

export interface FreshHeldoutTopologyMetadata {
  readonly expectedTotalSimulations: 480;
  readonly expectedHardSimulations: 240;
  readonly memberSimulationCoverage: readonly {
    readonly memberId: string;
    readonly expectedSimulations: 80 | 160;
    readonly expectedRoleAssignments: 1 | 2;
  }[];
  readonly expectedAsymmetricForward: 80;
  readonly expectedAsymmetricSwapped: 80;
}

export interface FreshHeldoutPublicPreflightInput {
  readonly schemaVersion: "1";
  readonly resultSchemaVersion: "1";
  readonly publicPreflightVersion: "1";
  readonly confirmationContract: typeof CONTRACT_IDENTITY;
  readonly candidate: typeof CANDIDATE_IDENTITY;
  readonly developmentProtocol: typeof DEVELOPMENT_PROTOCOL_IDENTITY;
  readonly d87: typeof D87_IDENTITY;
  readonly fixtureDefinition: typeof FIXTURE_IDENTITY;
  readonly runtime: typeof RUNTIME_IDENTITY;
  readonly executor: {
    readonly id: typeof FRESH_HELDOUT_EXECUTOR_ID;
    readonly version: typeof FRESH_HELDOUT_EXECUTOR_VERSION;
    readonly checksum: string;
  };
  readonly custody: FreshHeldoutCustodyAggregate;
  readonly topology: FreshHeldoutTopologyMetadata;
}

export type FreshHeldoutPreflightResult =
  | Readonly<{
      readonly schemaVersion: "1";
      readonly status: typeof FRESH_HELDOUT_PRELIGHT_READY;
      readonly reasonCodes: readonly [];
    }>
  | Readonly<{
      readonly schemaVersion: "1";
      readonly status: typeof FRESH_HELDOUT_PREFLIGHT_REJECTED;
      readonly reasonCodes: readonly FreshHeldoutPreflightReasonCode[];
    }>;

export interface FreshHeldoutIntegrityReport {
  readonly status: "valid" | "invalid";
  readonly errors: readonly string[];
}

export interface FreshHeldoutMemberExecutionInput {
  readonly memberId: string;
  readonly memberVersion: string;
  readonly memberSpecChecksum: string;
  readonly fixtureId: string;
  readonly classification: "hard-acceptance" | "diagnostic";
  readonly sourceClassification: "hard" | "diagnostic" | "diagnostic-extreme";
  readonly roleAssignments: number;
  readonly simulations: number;
  readonly qualification: ComponentQualificationMetadata;
  readonly matches: readonly PerMatchResult[];
  readonly audit: LifecycleAudit;
}

export interface FreshHeldoutExecutionBuildInput {
  readonly preflightInput: FreshHeldoutPublicPreflightInput;
  readonly executions: readonly FreshHeldoutMemberExecutionInput[];
}

export interface FreshHeldoutExecutionProgress {
  readonly expectedTotalSimulations: 480;
  readonly actualTotalSimulations: number | null;
  readonly expectedHardSimulations: 240;
  readonly actualHardSimulations: number | null;
  readonly progressCountsRecoverable: boolean;
  readonly memberProgress: readonly {
    readonly memberId: string;
    readonly memberChecksum: string;
    readonly classification: "hard-acceptance" | "diagnostic";
    readonly expectedSimulations: 80 | 160;
    readonly actualCompletedSimulations: number | null;
    readonly expectedRoleAssignments: 1 | 2;
    readonly actualRoleAssignments: number | null;
  }[];
  readonly expectedAsymmetricForward: 80;
  readonly actualAsymmetricForward: number | null;
  readonly expectedAsymmetricSwapped: 80;
  readonly actualAsymmetricSwapped: number | null;
}

export interface FreshHeldoutIndeterminateBuildInput {
  readonly preflightInput: FreshHeldoutPublicPreflightInput;
  readonly executionProgress: FreshHeldoutExecutionProgress;
  readonly reasonCodes: readonly FreshHeldoutIndeterminateReasonCode[];
}

export type FreshHeldoutCompleteResult = Readonly<{
  readonly schemaVersion: "1";
  readonly resultKind: "COMPLETE_CONFIRMATION_RESULT";
  readonly preflight: {
    readonly status: "READY_FOR_PRIVATE_RELEASE";
    readonly reasonCodes: readonly [];
  };
  readonly confirmationContract: typeof CONTRACT_IDENTITY;
  readonly candidate: typeof CANDIDATE_IDENTITY;
  readonly developmentProtocol: typeof DEVELOPMENT_PROTOCOL_IDENTITY;
  readonly d87: typeof D87_IDENTITY;
  readonly fixtureDefinition: typeof FIXTURE_IDENTITY;
  readonly runtime: typeof RUNTIME_IDENTITY;
  readonly custody: FreshHeldoutCustodyAggregate;
  readonly execution: FreshHeldoutExecutionAggregate;
  readonly members: readonly FreshHeldoutMemberAggregate[];
  readonly stage2: FreshHeldoutStage2Aggregate;
  readonly stage3: FreshHeldoutStage3Aggregate;
  readonly result: "PASS" | "FAIL";
  readonly nonPassingStage2GateIds: readonly string[];
  readonly indeterminateReasonCodes: readonly [];
  readonly contractIntegrity: FreshHeldoutIntegrityObject;
  readonly reportIntegrity: FreshHeldoutIntegrityObject;
  readonly reportChecksum: string;
}>;

export type FreshHeldoutIndeterminateResult = Readonly<{
  readonly schemaVersion: "1";
  readonly resultKind: "INDETERMINATE_CONFIRMATION_RESULT";
  readonly preflight: {
    readonly status: "READY_FOR_PRIVATE_RELEASE";
    readonly reasonCodes: readonly [];
  };
  readonly confirmationContract: typeof CONTRACT_IDENTITY;
  readonly candidate: typeof CANDIDATE_IDENTITY;
  readonly developmentProtocol: typeof DEVELOPMENT_PROTOCOL_IDENTITY;
  readonly d87: typeof D87_IDENTITY;
  readonly fixtureDefinition: typeof FIXTURE_IDENTITY;
  readonly runtime: typeof RUNTIME_IDENTITY;
  readonly custody: FreshHeldoutCustodyAggregate;
  readonly confirmationState: "SPENT";
  readonly executionProgress: FreshHeldoutExecutionProgress;
  readonly result: "INDETERMINATE";
  readonly indeterminateReasonCodes: readonly FreshHeldoutIndeterminateReasonCode[];
  readonly contractIntegrity: FreshHeldoutIntegrityObject;
  readonly reportIntegrity: FreshHeldoutIntegrityObject;
  readonly reportChecksum: string;
}>;

export type FreshHeldoutConfirmationResult =
  FreshHeldoutCompleteResult | FreshHeldoutIndeterminateResult;

interface FreshHeldoutIntegrityObject {
  readonly status: "valid" | "invalid";
  readonly errorCodes: readonly string[];
}

interface FreshHeldoutExecutionAggregate {
  readonly expectedTotalSimulations: 480;
  readonly actualTotalSimulations: 480;
  readonly expectedHardSimulations: 240;
  readonly actualHardSimulations: 240;
  readonly memberSimulationCoverage: readonly {
    readonly memberId: string;
    readonly expectedSimulations: 80 | 160;
    readonly expectedRoleAssignments: 1 | 2;
    readonly actualSimulations: 80 | 160;
    readonly actualRoleAssignments: 1 | 2;
  }[];
  readonly expectedAsymmetricForward: 80;
  readonly actualAsymmetricForward: 80;
  readonly expectedAsymmetricSwapped: 80;
  readonly actualAsymmetricSwapped: 80;
}

interface FreshHeldoutAggregateFacts {
  readonly outcomes: {
    readonly fighterAWins: number;
    readonly fighterBWins: number;
    readonly draws: number;
  };
  readonly finishMethods: {
    readonly destructionCount: number;
    readonly destructionRate: number;
    readonly immobilisationCount: number;
    readonly immobilisationRate: number;
    readonly judgesCount: number;
    readonly judgesRate: number;
  };
  readonly lifecycle: {
    readonly totalDamagedTransitions: number;
    readonly totalDisabledTransitions: number;
    readonly invalidLifecycleTransitions: number;
    readonly invalidGuardTransitionErrors: number;
    readonly immobilisationsWithoutDisabledMobility: number;
    readonly mobilityDisablesNotEndingRound: number;
    readonly matchesWithAnyDisable: number;
    readonly damagedToDisabledTransitions: number;
  };
  readonly qualification: {
    readonly totalQualifyingHits: number;
    readonly totalSelectedQualificationFacts: number;
    readonly missingSelectedQualificationFacts: number;
    readonly selectionsLinkedToNonQualifyingHits: number;
    readonly qualifyingHitRate: number;
  };
  readonly resistedTransitions: number;
  readonly firstRoundRates: {
    readonly immobilisationRate: number;
    readonly terminalDisableRate: number;
    readonly terminalDisableCount: number;
  };
  readonly terminalDisableIncidence: { readonly count: number; readonly rate: number };
  readonly componentDisableCounts: {
    readonly mobility: number;
    readonly weapon: number;
    readonly utility: number;
  };
}

interface FreshHeldoutStage3MetricFacts {
  readonly drawRate: number;
  readonly destructionRate: number;
  readonly immobilisationRate: number;
  readonly judgesRate: number;
  readonly maximumIndividualFinishMethodRate: number;
  readonly averageRounds: number;
  readonly roundCapIncidence: number;
}

interface FreshHeldoutMemberAggregate {
  readonly memberId: string;
  readonly memberChecksum: string;
  readonly classification: "hard-acceptance" | "diagnostic";
  readonly expectedSimulations: 80 | 160;
  readonly actualSimulations: 80 | 160;
  readonly roleCoverage: {
    readonly expectedRoleAssignments: 1 | 2;
    readonly actualRoleAssignments: 1 | 2;
  };
  readonly outcomes: FreshHeldoutAggregateFacts["outcomes"];
  readonly finishMethods: FreshHeldoutAggregateFacts["finishMethods"];
  readonly lifecycle: FreshHeldoutAggregateFacts["lifecycle"];
  readonly qualification: FreshHeldoutAggregateFacts["qualification"];
  readonly resistedTransitions: number;
  readonly firstRoundRates: FreshHeldoutAggregateFacts["firstRoundRates"];
  readonly terminalDisableIncidence: FreshHeldoutAggregateFacts["terminalDisableIncidence"];
  readonly componentDisableCounts: FreshHeldoutAggregateFacts["componentDisableCounts"];
  readonly stage2Gates: readonly FreshHeldoutGateResult[];
}

interface FreshHeldoutGateResult {
  readonly gateId: string;
  readonly scope: "hard-member" | "special" | "suite";
  readonly memberId: string | null;
  readonly observed: number;
  readonly expectedRule: string;
  readonly denominator: number;
  readonly status: "pass" | "fail" | "not-applicable";
}

interface FreshHeldoutStage2Aggregate {
  readonly qualification: "pass" | "fail";
  readonly hardMemberGates: readonly FreshHeldoutGateResult[];
  readonly specialGates: readonly FreshHeldoutGateResult[];
  readonly suiteGates: readonly FreshHeldoutGateResult[];
}

interface FreshHeldoutStage3Comparison {
  readonly metricId:
    | "drawRate"
    | "destructionRate"
    | "immobilisationRate"
    | "judgesRate"
    | "maximumIndividualFinishMethodRate"
    | "averageRounds"
    | "roundCapIncidence"
    | "componentDominance";
  readonly observed: number;
  readonly denominator: number;
  readonly expectedRule: string;
  readonly status: "pass" | "out-of-range" | "not-applicable";
}

interface FreshHeldoutDiagnosticAggregate {
  readonly memberId: string;
  readonly expectedSimulations: 80 | 160;
  readonly actualSimulations: 80 | 160;
  readonly aggregateFacts: FreshHeldoutAggregateFacts;
  readonly stage3MetricFacts: FreshHeldoutStage3MetricFacts;
  readonly finite: true;
}

interface FreshHeldoutStage3Aggregate {
  readonly hardDenominator: 240;
  readonly comparisons: readonly FreshHeldoutStage3Comparison[];
  readonly componentDominance: {
    readonly terminalDisableDenominator: number;
    readonly mobilityCount: number;
    readonly weaponCount: number;
    readonly utilityCount: number;
    readonly mobilityShare: number;
    readonly weaponShare: number;
    readonly utilityShare: number;
    readonly maxCategoryShare: number;
  };
  readonly finalIntegrity: {
    readonly finite: true;
    readonly averageFinalIntegrityA: number;
    readonly averageFinalIntegrityB: number;
    readonly averageFinalIntegrityDifference: number;
  };
  readonly glassDiagnostic: FreshHeldoutDiagnosticAggregate;
  readonly asymmetricDiagnostic: {
    readonly memberId: "bulwark-vs-glass-cannon";
    readonly expectedForward: 80;
    readonly actualForward: 80;
    readonly expectedSwapped: 80;
    readonly actualSwapped: 80;
    readonly forward: {
      readonly simulations: 80;
      readonly aggregateFacts: FreshHeldoutAggregateFacts;
      readonly stage3MetricFacts: FreshHeldoutStage3MetricFacts;
      readonly finite: true;
    };
    readonly swapped: {
      readonly simulations: 80;
      readonly aggregateFacts: FreshHeldoutAggregateFacts;
      readonly stage3MetricFacts: FreshHeldoutStage3MetricFacts;
      readonly finite: true;
    };
  };
}

export const FRESH_HELDOUT_PREFLIGHT_READY = FRESH_HELDOUT_PRELIGHT_READY;

const PREFLIGHT_INPUT_KEYS = [
  "schemaVersion",
  "resultSchemaVersion",
  "publicPreflightVersion",
  "confirmationContract",
  "candidate",
  "developmentProtocol",
  "d87",
  "fixtureDefinition",
  "runtime",
  "executor",
  "custody",
  "topology",
] as const;
const PREFLIGHT_EXECUTOR_KEYS = ["id", "version", "checksum"] as const;
const PREFLIGHT_CUSTODY_KEYS = [
  "bankId",
  "privateBankSchemaVersion",
  "generationProtocolVersion",
  "seedCount",
  "commitmentAlgorithm",
  "orderedPayloadCommitment",
  "custodianAttestationReference",
  "custodianAttestationStatus",
] as const;
const PREFLIGHT_TOPOLOGY_KEYS = [
  "expectedTotalSimulations",
  "expectedHardSimulations",
  "memberSimulationCoverage",
  "expectedAsymmetricForward",
  "expectedAsymmetricSwapped",
] as const;
const TOPOLOGY_MEMBER_KEYS = [
  "memberId",
  "expectedSimulations",
  "expectedRoleAssignments",
] as const;

function validatePreflightInputShape(input: unknown): FreshHeldoutPublicPreflightInput {
  const value = assertRecord(input, "fresh-heldout preflight input");
  assertExactKeys(value, PREFLIGHT_INPUT_KEYS, "fresh-heldout preflight input");
  const executor = assertRecord(value.executor, "executor binding");
  assertExactKeys(executor, PREFLIGHT_EXECUTOR_KEYS, "executor binding");
  const custody = assertRecord(value.custody, "custody metadata");
  assertExactKeys(custody, PREFLIGHT_CUSTODY_KEYS, "custody metadata");
  const topology = assertRecord(value.topology, "topology metadata");
  assertExactKeys(topology, PREFLIGHT_TOPOLOGY_KEYS, "topology metadata");
  if (!Array.isArray(topology.memberSimulationCoverage)) {
    throw new Error("topology member coverage must be an array");
  }
  for (const member of topology.memberSimulationCoverage) {
    const record = assertRecord(member, "topology member coverage");
    assertExactKeys(record, TOPOLOGY_MEMBER_KEYS, "topology member coverage");
  }
  return value as unknown as FreshHeldoutPublicPreflightInput;
}

function validCustodyMetadata(custody: JsonRecord): boolean {
  return (
    typeof custody.bankId === "string" &&
    custody.bankId.length > 0 &&
    !isPlaceholder(custody.bankId) &&
    typeof custody.privateBankSchemaVersion === "string" &&
    custody.privateBankSchemaVersion.length > 0 &&
    !isPlaceholder(custody.privateBankSchemaVersion) &&
    typeof custody.generationProtocolVersion === "string" &&
    custody.generationProtocolVersion.length > 0 &&
    !isPlaceholder(custody.generationProtocolVersion) &&
    custody.seedCount === FRESH_HELDOUT_SEED_COUNT
  );
}

function validCommitmentMetadata(custody: JsonRecord): boolean {
  return (
    custody.commitmentAlgorithm === "HMAC-SHA-256" &&
    isHex(custody.orderedPayloadCommitment, 64) &&
    !isPlaceholder(custody.orderedPayloadCommitment)
  );
}

function validAttestationMetadata(custody: JsonRecord): boolean {
  return (
    custody.custodianAttestationStatus === "accepted" &&
    typeof custody.custodianAttestationReference === "string" &&
    custody.custodianAttestationReference.length > 0 &&
    !isPlaceholder(custody.custodianAttestationReference)
  );
}

function validTopology(topology: JsonRecord): boolean {
  if (
    topology.expectedTotalSimulations !== FRESH_HELDOUT_TOTAL_SIMULATIONS ||
    topology.expectedHardSimulations !== FRESH_HELDOUT_HARD_SIMULATIONS ||
    topology.expectedAsymmetricForward !== 80 ||
    topology.expectedAsymmetricSwapped !== 80 ||
    !Array.isArray(topology.memberSimulationCoverage) ||
    topology.memberSimulationCoverage.length !== MEMBER_BINDINGS.length
  ) {
    return false;
  }
  return topology.memberSimulationCoverage.every((entry, index) => {
    if (!isRecord(entry)) return false;
    const member = MEMBER_BINDINGS[index]!;
    return (
      entry.memberId === member.memberId &&
      entry.expectedSimulations === member.simulations &&
      entry.expectedRoleAssignments === member.roleAssignments
    );
  });
}

function preflightReasons(
  input: FreshHeldoutPublicPreflightInput,
): FreshHeldoutPreflightReasonCode[] {
  const reasons = new Set<FreshHeldoutPreflightReasonCode>();
  if (
    input.schemaVersion !== "1" ||
    input.resultSchemaVersion !== FRESH_HELDOUT_RESULT_SCHEMA_VERSION ||
    input.publicPreflightVersion !== FRESH_HELDOUT_PREFLIGHT_VERSION
  ) {
    reasons.add("SCHEMA_VERSION_UNSUPPORTED");
  }
  if (!equalCanonical(input.confirmationContract, CONTRACT_IDENTITY)) {
    reasons.add("CONTRACT_IDENTITY_MISMATCH");
  }
  if (!equalCanonical(input.candidate, CANDIDATE_IDENTITY)) {
    reasons.add("CANDIDATE_IDENTITY_MISMATCH");
  }
  if (
    !equalCanonical(input.developmentProtocol, DEVELOPMENT_PROTOCOL_IDENTITY) ||
    !equalCanonical(input.d87, D87_IDENTITY)
  ) {
    reasons.add("DEVELOPMENT_EVIDENCE_MISMATCH");
  }
  if (
    !equalCanonical(input.fixtureDefinition, FIXTURE_IDENTITY) ||
    !equalCanonical(input.runtime, RUNTIME_IDENTITY)
  ) {
    reasons.add("FIXTURE_RUNTIME_MISMATCH");
  }
  if (
    input.executor.id !== FRESH_HELDOUT_EXECUTOR_ID ||
    input.executor.version !== FRESH_HELDOUT_EXECUTOR_VERSION ||
    input.executor.checksum !== FRESH_HELDOUT_EXECUTOR_CHECKSUM
  ) {
    reasons.add("EXECUTOR_FREEZE_MISMATCH");
  }
  const custody = input.custody as unknown as JsonRecord;
  if (!validCustodyMetadata(custody)) reasons.add("CUSTODIAN_METADATA_INVALID");
  if (!validCommitmentMetadata(custody)) reasons.add("COMMITMENT_METADATA_INVALID");
  if (!validAttestationMetadata(custody)) reasons.add("ATTESTATION_NOT_ACCEPTED");
  if (!validTopology(input.topology as unknown as JsonRecord)) {
    reasons.add("TOPOLOGY_BINDING_MISMATCH");
  }
  return FRESH_HELDOUT_PREFLIGHT_REASON_CODES.filter((code) => reasons.has(code));
}

export function runFreshHeldoutPublicPreflight(
  input: unknown,
): FreshHeldoutPreflightResult {
  try {
    const parsed = validatePreflightInputShape(input);
    const reasonCodes = preflightReasons(parsed);
    if (reasonCodes.length === 0) {
      return deepFreeze({
        schemaVersion: "1" as const,
        status: FRESH_HELDOUT_PRELIGHT_READY,
        reasonCodes: [] as const,
      });
    }
    return deepFreeze({
      schemaVersion: "1" as const,
      status: FRESH_HELDOUT_PREFLIGHT_REJECTED,
      reasonCodes,
    });
  } catch {
    return deepFreeze({
      schemaVersion: "1" as const,
      status: FRESH_HELDOUT_PREFLIGHT_REJECTED,
      reasonCodes: ["SCHEMA_VERSION_UNSUPPORTED"] as const,
    });
  }
}

export function validateFreshHeldoutPublicPreflight(
  result: unknown,
): FreshHeldoutIntegrityReport {
  try {
    const value = assertRecord(result, "fresh-heldout preflight result");
    assertExactKeys(
      value,
      ["schemaVersion", "status", "reasonCodes"],
      "preflight result",
    );
    if (value.schemaVersion !== "1")
      throw new Error("preflight schema version is invalid");
    if (
      value.status !== FRESH_HELDOUT_PRELIGHT_READY &&
      value.status !== FRESH_HELDOUT_PREFLIGHT_REJECTED
    ) {
      throw new Error("preflight status is invalid");
    }
    if (!Array.isArray(value.reasonCodes))
      throw new Error("preflight reason codes are invalid");
    const codes = value.reasonCodes as unknown[];
    if (
      new Set(codes).size !== codes.length ||
      codes.some((code) => !FRESH_HELDOUT_PREFLIGHT_REASON_CODES.includes(code as never))
    ) {
      throw new Error("preflight reason codes are invalid");
    }
    if (value.status === FRESH_HELDOUT_PRELIGHT_READY && codes.length !== 0) {
      throw new Error("ready preflight must have no reason codes");
    }
    if (value.status === FRESH_HELDOUT_PREFLIGHT_REJECTED && codes.length === 0) {
      throw new Error("rejected preflight must have reason codes");
    }
    return { status: "valid", errors: [] };
  } catch (error) {
    return {
      status: "invalid",
      errors: [error instanceof Error ? error.message : "invalid preflight result"],
    };
  }
}

function successfulPreflight(input: FreshHeldoutPublicPreflightInput): {
  readonly status: "READY_FOR_PRIVATE_RELEASE";
  readonly reasonCodes: readonly [];
} {
  const result = runFreshHeldoutPublicPreflight(input);
  if (result.status !== FRESH_HELDOUT_PRELIGHT_READY) {
    throw new Error("fresh-heldout public preflight did not pass");
  }
  return { status: FRESH_HELDOUT_PRELIGHT_READY, reasonCodes: [] };
}

function commonReportFields(input: FreshHeldoutPublicPreflightInput) {
  return {
    schemaVersion: "1" as const,
    preflight: successfulPreflight(input),
    confirmationContract: CONTRACT_IDENTITY,
    candidate: CANDIDATE_IDENTITY,
    developmentProtocol: DEVELOPMENT_PROTOCOL_IDENTITY,
    d87: D87_IDENTITY,
    fixtureDefinition: FIXTURE_IDENTITY,
    runtime: RUNTIME_IDENTITY,
    custody: input.custody,
  };
}

const EMPTY_AUDIT: LifecycleAudit = {
  transitionRecords: [],
  invalidTransitions: [],
  factualCompletenessErrors: [],
  guardErrors: [],
  nonQualifyingSelectionErrors: [],
  mobilityDamagedEndingErrors: [],
  mobilityDisabledEndingErrors: [],
  firstRoundTerminalDisableCount: 0,
};

function assertFiniteMetrics(metrics: Record<string, unknown>, label: string): void {
  for (const value of Object.values(metrics)) {
    if (typeof value === "number" && !Number.isFinite(value)) {
      throw new Error(`${label} contains non-finite aggregate facts`);
    }
  }
}

function countTerminalDisables(matches: readonly PerMatchResult[]): number {
  return matches.filter((match) => match.terminalDisable).length;
}

function aggregateFacts(
  matches: readonly PerMatchResult[],
  audit: LifecycleAudit,
): FreshHeldoutAggregateFacts {
  if (matches.length === 0) throw new Error("aggregate facts require at least one match");
  const metrics = computeMetrics(
    matches,
    matches.length / (matches[0]?.roleSwapped ? 2 : 1),
    1,
  );
  assertFiniteMetrics(metrics as unknown as Record<string, unknown>, "aggregate");
  const n = matches.length;
  const destructionCount = matches.filter(
    (match) => match.method === "destruction",
  ).length;
  const immobilisationCount = matches.filter(
    (match) => match.method === "immobilisation",
  ).length;
  const judgesCount = matches.filter((match) => match.method === "judges").length;
  const terminalDisableCount = countTerminalDisables(matches);
  return {
    outcomes: {
      fighterAWins: matches.filter((match) => match.winner === "fighter_a").length,
      fighterBWins: matches.filter((match) => match.winner === "fighter_b").length,
      draws: matches.filter((match) => match.winner === null).length,
    },
    finishMethods: {
      destructionCount,
      destructionRate: destructionCount / n,
      immobilisationCount,
      immobilisationRate: immobilisationCount / n,
      judgesCount,
      judgesRate: judgesCount / n,
    },
    lifecycle: {
      totalDamagedTransitions: metrics.totalDamagedTransitions,
      totalDisabledTransitions: metrics.totalDisabledTransitions,
      invalidLifecycleTransitions: audit.invalidTransitions.length,
      invalidGuardTransitionErrors: audit.guardErrors.length,
      immobilisationsWithoutDisabledMobility: audit.mobilityDamagedEndingErrors.length,
      mobilityDisablesNotEndingRound: audit.mobilityDisabledEndingErrors.length,
      matchesWithAnyDisable: terminalDisableCount,
      damagedToDisabledTransitions: metrics.totalDisabledTransitions,
    },
    qualification: {
      totalQualifyingHits: metrics.totalQualifyingHits,
      totalSelectedQualificationFacts: audit.transitionRecords.length,
      missingSelectedQualificationFacts: audit.factualCompletenessErrors.length,
      selectionsLinkedToNonQualifyingHits: audit.nonQualifyingSelectionErrors.length,
      qualifyingHitRate: metrics.qualificationRate,
    },
    resistedTransitions: metrics.totalResistedTransitions,
    firstRoundRates: {
      immobilisationRate: metrics.firstRoundImmobilisationRate,
      terminalDisableRate: audit.firstRoundTerminalDisableCount / n,
      terminalDisableCount: audit.firstRoundTerminalDisableCount,
    },
    terminalDisableIncidence: {
      count: terminalDisableCount,
      rate: terminalDisableCount / n,
    },
    componentDisableCounts: {
      mobility: metrics.mobilityDisabledTransitions,
      weapon: metrics.weaponDisabledTransitions,
      utility: metrics.utilityDisabledTransitions,
    },
  };
}

function stage3MetricFacts(
  matches: readonly PerMatchResult[],
): FreshHeldoutStage3MetricFacts {
  if (matches.length === 0) throw new Error("Stage 3 facts require at least one match");
  const metrics = computeMetrics(matches, matches.length, 1);
  const maximumIndividualFinishMethodRate = Math.max(
    metrics.destructionRate,
    metrics.immobilisationRate,
    metrics.judgesRate,
  );
  const roundCapIncidence =
    matches.filter((match) => match.rounds === MAX_ROUNDS).length / matches.length;
  const result = {
    drawRate: metrics.slotOutcomes.draws / matches.length,
    destructionRate: metrics.destructionRate,
    immobilisationRate: metrics.immobilisationRate,
    judgesRate: metrics.judgesRate,
    maximumIndividualFinishMethodRate,
    averageRounds: metrics.avgRounds,
    roundCapIncidence,
  };
  assertFiniteMetrics(result, "Stage 3");
  return result;
}

function gateResult(
  gateId: string,
  scope: FreshHeldoutGateResult["scope"],
  memberId: string | null,
  observed: number,
  expectedRule: string,
  status: FreshHeldoutGateResult["status"],
  denominator: number,
): FreshHeldoutGateResult {
  return { gateId, scope, memberId, observed, expectedRule, denominator, status };
}

function hardMemberGates(
  memberId: string,
  matches: readonly PerMatchResult[],
  audit: LifecycleAudit,
  facts: FreshHeldoutAggregateFacts,
): FreshHeldoutGateResult[] {
  const n = matches.length;
  const statuses = [
    gateResult(
      "qualifying-hits-positive",
      "hard-member",
      memberId,
      facts.qualification.totalQualifyingHits,
      ">0 totalQualifyingHits",
      facts.qualification.totalQualifyingHits > 0 ? "pass" : "fail",
      n,
    ),
    gateResult(
      "healthy-to-damaged-positive",
      "hard-member",
      memberId,
      facts.lifecycle.totalDamagedTransitions,
      ">0 totalDamagedTransitions",
      facts.lifecycle.totalDamagedTransitions > 0 ? "pass" : "fail",
      n,
    ),
    gateResult(
      "first-round-immobilisation",
      "hard-member",
      memberId,
      facts.firstRoundRates.immobilisationRate,
      "<0.132 firstRoundImmobilisationRate",
      facts.firstRoundRates.immobilisationRate < 0.132 ? "pass" : "fail",
      n,
    ),
    gateResult(
      "terminal-disable-incidence",
      "hard-member",
      memberId,
      facts.terminalDisableIncidence.rate,
      "<0.85 matchesWithAnyDisable",
      facts.terminalDisableIncidence.rate < 0.85 ? "pass" : "fail",
      n,
    ),
    gateResult(
      "valid-lifecycle-transitions",
      "hard-member",
      memberId,
      audit.invalidTransitions.length,
      "0 invalid lifecycle transitions including healthy-to-disabled",
      audit.invalidTransitions.length === 0 ? "pass" : "fail",
      n,
    ),
    gateResult(
      "qualification-factual-completeness",
      "hard-member",
      memberId,
      audit.factualCompletenessErrors.length,
      "0 missing selected-qualification facts",
      audit.factualCompletenessErrors.length === 0 ? "pass" : "fail",
      n,
    ),
    gateResult(
      "guard-event-semantics",
      "hard-member",
      memberId,
      audit.guardErrors.length,
      "0 invalid guard transition errors",
      audit.guardErrors.length === 0 ? "pass" : "fail",
      n,
    ),
    gateResult(
      "non-qualifying-selection",
      "hard-member",
      memberId,
      audit.nonQualifyingSelectionErrors.length,
      "0 selections linked to non-qualifying hits",
      audit.nonQualifyingSelectionErrors.length === 0 ? "pass" : "fail",
      n,
    ),
    gateResult(
      "damaged-mobility-does-not-end",
      "hard-member",
      memberId,
      audit.mobilityDamagedEndingErrors.length,
      "0 immobilisations without disabled mobility",
      audit.mobilityDamagedEndingErrors.length === 0 ? "pass" : "fail",
      n,
    ),
    gateResult(
      "disabled-mobility-ends",
      "hard-member",
      memberId,
      audit.mobilityDisabledEndingErrors.length,
      "every mobility disable occurs in the ending round",
      audit.mobilityDisabledEndingErrors.length === 0 ? "pass" : "fail",
      n,
    ),
  ];
  return statuses;
}

function validateExecutionInput(
  input: FreshHeldoutMemberExecutionInput,
  expected: V2MemberBinding,
): void {
  const value = assertRecord(input, "member execution");
  assertExactKeys(
    value,
    [
      "memberId",
      "memberVersion",
      "memberSpecChecksum",
      "fixtureId",
      "classification",
      "sourceClassification",
      "roleAssignments",
      "simulations",
      "qualification",
      "matches",
      "audit",
    ],
    "member execution",
  );
  if (
    value.memberId !== expected.memberId ||
    value.memberVersion !== expected.memberVersion ||
    value.memberSpecChecksum !== expected.memberSpecChecksum ||
    value.fixtureId !== `${FRESH_HELDOUT_FIXTURE_ID}/${expected.memberId}` ||
    value.classification !== expected.classification ||
    value.sourceClassification !== expected.sourceClassification ||
    value.roleAssignments !== expected.roleAssignments ||
    value.simulations !== expected.simulations ||
    !equalCanonical(value.qualification, V2_CANDIDATE_BINDING.metadata) ||
    !Array.isArray(value.matches)
  ) {
    throw new Error("member execution identity or shape mismatch");
  }
  if (!isRecord(value.audit)) throw new Error("member execution audit is invalid");
  assertExactKeys(
    value.audit,
    [
      "transitionRecords",
      "invalidTransitions",
      "factualCompletenessErrors",
      "guardErrors",
      "nonQualifyingSelectionErrors",
      "mobilityDamagedEndingErrors",
      "mobilityDisabledEndingErrors",
      "firstRoundTerminalDisableCount",
    ],
    "member execution audit",
  );
  for (const field of [
    "transitionRecords",
    "invalidTransitions",
    "factualCompletenessErrors",
    "guardErrors",
    "nonQualifyingSelectionErrors",
    "mobilityDamagedEndingErrors",
    "mobilityDisabledEndingErrors",
  ]) {
    if (!Array.isArray(value.audit[field]))
      throw new Error("member audit array is invalid");
  }
  if (!isInteger(value.audit.firstRoundTerminalDisableCount)) {
    throw new Error("member audit count is invalid");
  }
  const matches = value.matches as readonly PerMatchResult[];
  if (matches.length !== expected.simulations) {
    throw new Error("member execution count mismatch");
  }
  for (const match of matches) {
    if (
      !isRecord(match) ||
      !isInteger(match.seed, 1) ||
      typeof match.roleSwapped !== "boolean"
    ) {
      throw new Error("member execution contains invalid private match facts");
    }
    if (!isFiniteNumber(match.rounds))
      throw new Error("member execution has invalid rounds");
  }
  const expectedRoleSwapped = expected.roleAssignments === 2;
  if (
    expectedRoleSwapped &&
    (matches.slice(0, 80).some((match) => match.roleSwapped) ||
      matches.slice(80).some((match) => !match.roleSwapped) ||
      matches.slice(0, 80).length !== 80)
  ) {
    throw new Error("asymmetric execution order mismatch");
  }
  if (!expectedRoleSwapped && matches.some((match) => match.roleSwapped)) {
    throw new Error("symmetric execution role assignment mismatch");
  }
}

function memberAggregate(
  input: FreshHeldoutMemberExecutionInput,
  expected: V2MemberBinding,
): FreshHeldoutMemberAggregate {
  validateExecutionInput(input, expected);
  const matches = input.matches;
  const facts = aggregateFacts(matches, input.audit);
  const stage2Gates =
    expected.classification === "hard-acceptance"
      ? hardMemberGates(input.memberId, matches, input.audit, facts)
      : [];
  return {
    memberId: expected.memberId,
    memberChecksum: expected.memberSpecChecksum,
    classification: expected.classification,
    expectedSimulations: expected.simulations,
    actualSimulations: matches.length as 80 | 160,
    roleCoverage: {
      expectedRoleAssignments: expected.roleAssignments,
      actualRoleAssignments: expected.roleAssignments,
    },
    outcomes: facts.outcomes,
    finishMethods: facts.finishMethods,
    lifecycle: facts.lifecycle,
    qualification: facts.qualification,
    resistedTransitions: facts.resistedTransitions,
    firstRoundRates: facts.firstRoundRates,
    terminalDisableIncidence: facts.terminalDisableIncidence,
    componentDisableCounts: facts.componentDisableCounts,
    stage2Gates,
  };
}

function validateAndOrderExecutions(
  executions: readonly FreshHeldoutMemberExecutionInput[],
): FreshHeldoutMemberExecutionInput[] {
  if (!Array.isArray(executions) || executions.length !== MEMBER_BINDINGS.length) {
    throw new Error("fresh-heldout execution must provide all five canonical members");
  }
  const ordered: FreshHeldoutMemberExecutionInput[] = [...executions];
  const seedsByMember: number[][] = [];
  for (let index = 0; index < MEMBER_BINDINGS.length; index++) {
    const expected = MEMBER_BINDINGS[index]!;
    const execution = ordered[index]!;
    validateExecutionInput(execution, expected);
    const seeds = execution.matches.slice(0, 80).map((match) => match.seed);
    if (new Set(seeds).size !== seeds.length) {
      throw new Error("fresh-heldout private sequence contains duplicate seeds");
    }
    seedsByMember.push(seeds);
  }
  for (let index = 1; index < seedsByMember.length; index++) {
    if (!equalCanonical(seedsByMember[index], seedsByMember[0])) {
      throw new Error("fresh-heldout members do not share the same private sequence");
    }
  }
  const asymmetric = ordered[4]!.matches;
  if (
    !equalCanonical(
      asymmetric.slice(0, 80).map((match) => match.seed),
      asymmetric.slice(80).map((match) => match.seed),
    )
  ) {
    throw new Error("fresh-heldout asymmetric seed alignment mismatch");
  }
  return ordered;
}

function specialGates(
  members: readonly FreshHeldoutMemberAggregate[],
): FreshHeldoutGateResult[] {
  const guarded = members[0]!;
  const unguarded = members[1]!;
  const representative = members[2]!;
  return [
    gateResult(
      "guarded-resistance-observable",
      "special",
      guarded.memberId,
      guarded.resistedTransitions,
      ">0 resisted transitions",
      guarded.resistedTransitions > 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "unguarded-resistance-absent",
      "special",
      unguarded.memberId,
      unguarded.resistedTransitions,
      "=0 resisted transitions",
      unguarded.resistedTransitions === 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "representative-light-first-round-terminal-disable",
      "special",
      representative.memberId,
      representative.firstRoundRates.terminalDisableRate,
      "<0.25 firstRoundTerminalDisableRate",
      representative.firstRoundRates.terminalDisableRate < 0.25 ? "pass" : "fail",
      80,
    ),
  ];
}

function suiteGates(
  hardMembers: readonly FreshHeldoutMemberAggregate[],
): FreshHeldoutGateResult[] {
  const disabled = hardMembers.reduce(
    (sum, member) => sum + member.lifecycle.totalDisabledTransitions,
    0,
  );
  const componentCounts = {
    mobility: hardMembers.reduce(
      (sum, member) => sum + member.componentDisableCounts.mobility,
      0,
    ),
    weapon: hardMembers.reduce(
      (sum, member) => sum + member.componentDisableCounts.weapon,
      0,
    ),
    utility: hardMembers.reduce(
      (sum, member) => sum + member.componentDisableCounts.utility,
      0,
    ),
  };
  const maxShare =
    disabled > 0 ? Math.max(...Object.values(componentCounts)) / disabled : 0;
  return [
    gateResult(
      "damaged-to-disabled-positive",
      "suite",
      null,
      disabled,
      ">0 damaged-to-disabled transitions across hard members",
      disabled > 0 ? "pass" : "fail",
      FRESH_HELDOUT_HARD_SIMULATIONS,
    ),
    gateResult(
      "component-terminal-dominance",
      "suite",
      null,
      maxShare,
      "denominator <10 not-applicable; denominator >=10 and max category share <=0.70 pass; otherwise fail",
      disabled < 10 ? "not-applicable" : maxShare <= 0.7 ? "pass" : "fail",
      disabled,
    ),
  ];
}

function buildStage2(
  members: readonly FreshHeldoutMemberAggregate[],
): FreshHeldoutStage2Aggregate {
  const hardMembers = members.filter(
    (member) => member.classification === "hard-acceptance",
  );
  if (hardMembers.length !== 3)
    throw new Error("fresh-heldout hard member set is invalid");
  const hardMemberGates = hardMembers.flatMap((member) => member.stage2Gates);
  const special = specialGates(members);
  const suite = suiteGates(hardMembers);
  const all = [...hardMemberGates, ...special, ...suite];
  return {
    qualification: all.every((gate) => gate.status === "pass") ? "pass" : "fail",
    hardMemberGates,
    specialGates: special,
    suiteGates: suite,
  };
}

function comparison(
  metricId: FreshHeldoutStage3Comparison["metricId"],
  observed: number,
  denominator: number,
  expectedRule: string,
  status: FreshHeldoutStage3Comparison["status"],
): FreshHeldoutStage3Comparison {
  return { metricId, observed, denominator, expectedRule, status };
}

function diagnosticAggregate(
  memberId: string,
  expectedSimulations: 80 | 160,
  matches: readonly PerMatchResult[],
  audit: LifecycleAudit,
): FreshHeldoutDiagnosticAggregate {
  if (matches.length !== expectedSimulations) {
    throw new Error("diagnostic aggregate count mismatch");
  }
  return {
    memberId,
    expectedSimulations,
    actualSimulations: matches.length as 80 | 160,
    aggregateFacts: aggregateFacts(matches, audit),
    stage3MetricFacts: stage3MetricFacts(matches),
    finite: true,
  };
}

function buildStage3(
  executions: readonly FreshHeldoutMemberExecutionInput[],
): FreshHeldoutStage3Aggregate {
  const hardExecutions = executions.slice(0, 3);
  const hardMatches = hardExecutions.flatMap((execution) => execution.matches);
  if (hardMatches.length !== FRESH_HELDOUT_HARD_SIMULATIONS) {
    throw new Error("fresh-heldout Stage 3 hard denominator mismatch");
  }
  const metrics = computeMetrics(hardMatches, FRESH_HELDOUT_HARD_SIMULATIONS, 1);
  assertFiniteMetrics(metrics as unknown as Record<string, unknown>, "Stage 3");
  const hardFacts = stage3MetricFacts(hardMatches);
  const disabled = metrics.totalDisabledTransitions;
  const componentCounts = {
    mobility: metrics.mobilityDisabledTransitions,
    weapon: metrics.weaponDisabledTransitions,
    utility: metrics.utilityDisabledTransitions,
  };
  const maxShare =
    disabled > 0 ? Math.max(...Object.values(componentCounts)) / disabled : 0;
  const comparisons: FreshHeldoutStage3Comparison[] = [
    comparison(
      "drawRate",
      hardFacts.drawRate,
      240,
      "<=0.10",
      hardFacts.drawRate <= 0.1 ? "pass" : "out-of-range",
    ),
    comparison(
      "destructionRate",
      hardFacts.destructionRate,
      240,
      ">=0.10",
      hardFacts.destructionRate >= 0.1 ? "pass" : "out-of-range",
    ),
    comparison(
      "immobilisationRate",
      hardFacts.immobilisationRate,
      240,
      ">=0.40 and <=0.75",
      hardFacts.immobilisationRate >= 0.4 && hardFacts.immobilisationRate <= 0.75
        ? "pass"
        : "out-of-range",
    ),
    comparison(
      "judgesRate",
      hardFacts.judgesRate,
      240,
      "<0.45",
      hardFacts.judgesRate < 0.45 ? "pass" : "out-of-range",
    ),
    comparison(
      "maximumIndividualFinishMethodRate",
      hardFacts.maximumIndividualFinishMethodRate,
      240,
      "<0.85",
      hardFacts.maximumIndividualFinishMethodRate < 0.85 ? "pass" : "out-of-range",
    ),
    comparison(
      "averageRounds",
      hardFacts.averageRounds,
      240,
      ">=4.0 and <=12.0 inclusive",
      hardFacts.averageRounds >= 4 && hardFacts.averageRounds <= 12
        ? "pass"
        : "out-of-range",
    ),
    comparison(
      "roundCapIncidence",
      hardFacts.roundCapIncidence,
      240,
      "<=0.10",
      hardFacts.roundCapIncidence <= 0.1 ? "pass" : "out-of-range",
    ),
    comparison(
      "componentDominance",
      maxShare,
      disabled,
      "<=0.70 when terminal-disable denominator >=10; otherwise not-applicable",
      disabled < 10 ? "not-applicable" : maxShare <= 0.7 ? "pass" : "out-of-range",
    ),
  ];
  const glassExecution = executions[3]!;
  const asymmetricExecution = executions[4]!;
  const forward = asymmetricExecution.matches.slice(0, 80);
  const swapped = asymmetricExecution.matches.slice(80);
  if (
    forward.length !== 80 ||
    swapped.length !== 80 ||
    forward.some((match) => match.roleSwapped) ||
    swapped.some((match) => !match.roleSwapped)
  ) {
    throw new Error("fresh-heldout asymmetric coverage is invalid");
  }
  const finalIntegrity = {
    finite: true as const,
    averageFinalIntegrityA: metrics.avgIntegrityA,
    averageFinalIntegrityB: metrics.avgIntegrityB,
    averageFinalIntegrityDifference: metrics.avgIntegrityDiff,
  };
  if (
    !Object.values(finalIntegrity).every(
      (value) => typeof value !== "number" || Number.isFinite(value),
    )
  ) {
    throw new Error("fresh-heldout final integrity is not finite");
  }
  return {
    hardDenominator: FRESH_HELDOUT_HARD_SIMULATIONS,
    comparisons,
    componentDominance: {
      terminalDisableDenominator: disabled,
      mobilityCount: componentCounts.mobility,
      weaponCount: componentCounts.weapon,
      utilityCount: componentCounts.utility,
      mobilityShare: disabled > 0 ? componentCounts.mobility / disabled : 0,
      weaponShare: disabled > 0 ? componentCounts.weapon / disabled : 0,
      utilityShare: disabled > 0 ? componentCounts.utility / disabled : 0,
      maxCategoryShare: maxShare,
    },
    finalIntegrity,
    glassDiagnostic: diagnosticAggregate(
      "glass-cannon-mirror",
      80,
      glassExecution.matches,
      glassExecution.audit,
    ),
    asymmetricDiagnostic: {
      memberId: "bulwark-vs-glass-cannon",
      expectedForward: 80,
      actualForward: forward.length as 80,
      expectedSwapped: 80,
      actualSwapped: swapped.length as 80,
      forward: {
        simulations: 80,
        aggregateFacts: aggregateFacts(forward, EMPTY_AUDIT),
        stage3MetricFacts: stage3MetricFacts(forward),
        finite: true,
      },
      swapped: {
        simulations: 80,
        aggregateFacts: aggregateFacts(swapped, EMPTY_AUDIT),
        stage3MetricFacts: stage3MetricFacts(swapped),
        finite: true,
      },
    },
  };
}

function executionAggregate(
  members: readonly FreshHeldoutMemberAggregate[],
  asymmetric: FreshHeldoutMemberExecutionInput,
): FreshHeldoutExecutionAggregate {
  const memberSimulationCoverage = members.map((member) => ({
    memberId: member.memberId,
    expectedSimulations: member.expectedSimulations,
    actualSimulations: member.actualSimulations,
    expectedRoleAssignments: member.roleCoverage.expectedRoleAssignments,
    actualRoleAssignments: member.roleCoverage.actualRoleAssignments,
  }));
  const actualAsymmetricForward = asymmetric.matches.filter(
    (match) => !match.roleSwapped,
  ).length;
  const actualAsymmetricSwapped = asymmetric.matches.filter(
    (match) => match.roleSwapped,
  ).length;
  const actualTotalSimulations = members.reduce(
    (sum, member) => sum + member.actualSimulations,
    0,
  );
  const actualHardSimulations = members
    .slice(0, 3)
    .reduce((sum, member) => sum + member.actualSimulations, 0);
  if (
    actualTotalSimulations !== 480 ||
    actualHardSimulations !== 240 ||
    actualAsymmetricForward !== 80 ||
    actualAsymmetricSwapped !== 80
  ) {
    throw new Error("fresh-heldout execution topology is incomplete");
  }
  return {
    expectedTotalSimulations: 480,
    actualTotalSimulations: 480,
    expectedHardSimulations: 240,
    actualHardSimulations: 240,
    memberSimulationCoverage,
    expectedAsymmetricForward: 80,
    actualAsymmetricForward: 80,
    expectedAsymmetricSwapped: 80,
    actualAsymmetricSwapped: 80,
  };
}

function integrityObject(
  status: "valid" | "invalid" = "valid",
  errorCodes: readonly string[] = [],
): FreshHeldoutIntegrityObject {
  return { status, errorCodes };
}

function reportChecksumWithoutField(value: JsonRecord): string {
  const body = { ...value };
  delete body.reportChecksum;
  return checksum(body);
}

export function buildFreshHeldoutCompleteResult(
  input: FreshHeldoutExecutionBuildInput,
): FreshHeldoutCompleteResult {
  const common = commonReportFields(input.preflightInput);
  const ordered = validateAndOrderExecutions(input.executions);
  const members = ordered.map((execution, index) =>
    memberAggregate(execution, MEMBER_BINDINGS[index]!),
  );
  const stage2 = buildStage2(members);
  const stage3 = buildStage3(ordered);
  const execution = executionAggregate(members, ordered[4]!);
  const nonPassingStage2GateIds = [
    ...stage2.hardMemberGates,
    ...stage2.specialGates,
    ...stage2.suiteGates,
  ]
    .filter((gate) => gate.status !== "pass")
    .map((gate) => gate.gateId);
  const body = {
    ...common,
    resultKind: "COMPLETE_CONFIRMATION_RESULT" as const,
    execution,
    members,
    stage2,
    stage3,
    result: stage2.qualification === "pass" ? ("PASS" as const) : ("FAIL" as const),
    nonPassingStage2GateIds,
    indeterminateReasonCodes: [] as const,
    contractIntegrity: integrityObject(),
    reportIntegrity: integrityObject(),
  };
  const report = {
    ...body,
    reportChecksum: reportChecksumWithoutField(body),
  } as FreshHeldoutCompleteResult;
  const integrity = validateFreshHeldoutCompleteResult(report);
  if (integrity.status !== "valid") {
    throw new Error("fresh-heldout complete result failed its own validation");
  }
  return deepFreeze(report);
}

function normalizeProgress(
  progress: FreshHeldoutExecutionProgress,
): FreshHeldoutExecutionProgress {
  const value = assertRecord(progress, "execution progress");
  assertExactKeys(
    value,
    [
      "expectedTotalSimulations",
      "actualTotalSimulations",
      "expectedHardSimulations",
      "actualHardSimulations",
      "progressCountsRecoverable",
      "memberProgress",
      "expectedAsymmetricForward",
      "actualAsymmetricForward",
      "expectedAsymmetricSwapped",
      "actualAsymmetricSwapped",
    ],
    "execution progress",
  );
  if (!Array.isArray(value.memberProgress) || value.memberProgress.length !== 5) {
    throw new Error("execution progress member coverage is invalid");
  }
  const memberProgress = value.memberProgress.map((entry) => {
    const member = assertRecord(entry, "member progress");
    assertExactKeys(
      member,
      [
        "memberId",
        "memberChecksum",
        "classification",
        "expectedSimulations",
        "actualCompletedSimulations",
        "expectedRoleAssignments",
        "actualRoleAssignments",
      ],
      "member progress",
    );
    return member;
  });
  const expected = MEMBER_BINDINGS.map((member) => member.memberId);
  if (
    !equalCanonical(
      memberProgress.map((member) => member.memberId),
      expected,
    )
  ) {
    throw new Error("execution progress member order is invalid");
  }
  const normalized = {
    expectedTotalSimulations: value.expectedTotalSimulations,
    actualTotalSimulations: value.actualTotalSimulations,
    expectedHardSimulations: value.expectedHardSimulations,
    actualHardSimulations: value.actualHardSimulations,
    progressCountsRecoverable: value.progressCountsRecoverable,
    memberProgress,
    expectedAsymmetricForward: value.expectedAsymmetricForward,
    actualAsymmetricForward: value.actualAsymmetricForward,
    expectedAsymmetricSwapped: value.expectedAsymmetricSwapped,
    actualAsymmetricSwapped: value.actualAsymmetricSwapped,
  } as unknown as FreshHeldoutExecutionProgress;
  validateExecutionProgress(normalized);
  return normalized;
}

function validateExecutionProgress(progress: FreshHeldoutExecutionProgress): void {
  if (
    progress.expectedTotalSimulations !== 480 ||
    progress.expectedHardSimulations !== 240 ||
    progress.expectedAsymmetricForward !== 80 ||
    progress.expectedAsymmetricSwapped !== 80 ||
    progress.memberProgress.length !== 5
  ) {
    throw new Error("execution progress expected topology is invalid");
  }
  const allActual = [
    progress.actualTotalSimulations,
    progress.actualHardSimulations,
    progress.actualAsymmetricForward,
    progress.actualAsymmetricSwapped,
    ...progress.memberProgress.flatMap((member) => [
      member.actualCompletedSimulations,
      member.actualRoleAssignments,
    ]),
  ];
  const allNull = allActual.every((value) => value === null);
  const allNumeric = allActual.every((value) => typeof value === "number");
  if (progress.progressCountsRecoverable && !allNumeric) {
    throw new Error("recoverable progress must contain all numeric actual fields");
  }
  if (
    !progress.progressCountsRecoverable &&
    (!allNull ||
      !progress.memberProgress.every(
        (member) =>
          member.actualCompletedSimulations === null &&
          member.actualRoleAssignments === null,
      ) ||
      progress.actualTotalSimulations !== null ||
      progress.actualHardSimulations !== null ||
      progress.actualAsymmetricForward !== null ||
      progress.actualAsymmetricSwapped !== null)
  ) {
    throw new Error("unrecoverable progress must contain only null actual fields");
  }
  if (progress.progressCountsRecoverable) {
    if (
      !isInteger(progress.actualTotalSimulations, 0, 480) ||
      !isInteger(progress.actualHardSimulations, 0, 240) ||
      !isInteger(progress.actualAsymmetricForward, 0, 80) ||
      !isInteger(progress.actualAsymmetricSwapped, 0, 80)
    ) {
      throw new Error("recoverable progress range is invalid");
    }
    const memberCounts = progress.memberProgress.map((member) => {
      const binding = memberBinding(member.memberId);
      if (
        member.memberChecksum !== binding.memberSpecChecksum ||
        member.classification !== binding.classification ||
        member.expectedSimulations !== binding.simulations ||
        member.expectedRoleAssignments !== binding.roleAssignments ||
        !isInteger(member.actualCompletedSimulations, 0, binding.simulations) ||
        !isInteger(member.actualRoleAssignments, 0, binding.roleAssignments)
      ) {
        throw new Error("recoverable member progress identity or range is invalid");
      }
      return member.actualCompletedSimulations;
    });
    if (
      progress.actualTotalSimulations !==
        memberCounts.reduce((sum, count) => sum + count, 0) ||
      progress.actualHardSimulations !==
        memberCounts.slice(0, 3).reduce((sum, count) => sum + count, 0) ||
      progress.actualAsymmetricForward! + progress.actualAsymmetricSwapped! !==
        memberCounts[4]
    ) {
      throw new Error("recoverable progress count relationships are invalid");
    }
  } else {
    for (const member of progress.memberProgress) {
      const binding = memberBinding(member.memberId);
      if (
        member.memberChecksum !== binding.memberSpecChecksum ||
        member.classification !== binding.classification ||
        member.expectedSimulations !== binding.simulations ||
        member.expectedRoleAssignments !== binding.roleAssignments
      ) {
        throw new Error("unrecoverable member progress identity is invalid");
      }
    }
  }
}

export function buildFreshHeldoutIndeterminateResult(
  input: FreshHeldoutIndeterminateBuildInput,
): FreshHeldoutIndeterminateResult {
  const common = commonReportFields(input.preflightInput);
  const reasonCodes = [...new Set(input.reasonCodes)];
  if (
    reasonCodes.length === 0 ||
    reasonCodes.some((code) => !FRESH_HELDOUT_INDETERMINATE_REASON_CODES.includes(code))
  ) {
    throw new Error("indeterminate reason codes are invalid");
  }
  const executionProgress = normalizeProgress(input.executionProgress);
  if (
    !executionProgress.progressCountsRecoverable &&
    !reasonCodes.includes("INCOMPLETE_EXECUTION")
  ) {
    throw new Error("unrecoverable progress requires INCOMPLETE_EXECUTION");
  }
  const body = {
    ...common,
    resultKind: "INDETERMINATE_CONFIRMATION_RESULT" as const,
    confirmationState: "SPENT" as const,
    executionProgress,
    result: "INDETERMINATE" as const,
    indeterminateReasonCodes: reasonCodes,
    contractIntegrity: integrityObject(),
    reportIntegrity: integrityObject(),
  };
  const report = {
    ...body,
    reportChecksum: reportChecksumWithoutField(body),
  } as FreshHeldoutIndeterminateResult;
  const integrity = validateFreshHeldoutIndeterminateResult(report);
  if (integrity.status !== "valid") {
    throw new Error("fresh-heldout indeterminate result failed its own validation");
  }
  return deepFreeze(report);
}

const COMPLETE_TOP_LEVEL_KEYS = [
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
  "reportChecksum",
] as const;
const INDETERMINATE_TOP_LEVEL_KEYS = [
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
  "reportChecksum",
] as const;
const AGGREGATE_FACT_KEYS = [
  "outcomes",
  "finishMethods",
  "lifecycle",
  "qualification",
  "resistedTransitions",
  "firstRoundRates",
  "terminalDisableIncidence",
  "componentDisableCounts",
] as const;
const MEMBER_AGGREGATE_KEYS = [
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
  "stage2Gates",
] as const;
const STAGE2_KEYS = [
  "qualification",
  "hardMemberGates",
  "specialGates",
  "suiteGates",
] as const;
const STAGE3_KEYS = [
  "hardDenominator",
  "comparisons",
  "componentDominance",
  "finalIntegrity",
  "glassDiagnostic",
  "asymmetricDiagnostic",
] as const;
const GATE_KEYS = [
  "gateId",
  "scope",
  "memberId",
  "observed",
  "expectedRule",
  "denominator",
  "status",
] as const;
const INTEGRITY_KEYS = ["status", "errorCodes"] as const;
const EXECUTION_KEYS = [
  "expectedTotalSimulations",
  "actualTotalSimulations",
  "expectedHardSimulations",
  "actualHardSimulations",
  "memberSimulationCoverage",
  "expectedAsymmetricForward",
  "actualAsymmetricForward",
  "expectedAsymmetricSwapped",
  "actualAsymmetricSwapped",
] as const;

const CONTRACT_INTEGRITY_CODES = [
  "CONTRACT_RESULT_SHAPE_MISMATCH",
  "CONTRACT_IDENTITY_MISMATCH",
  "CONTRACT_POLICY_MISMATCH",
  "FORBIDDEN_PRIVATE_FIELD_PRESENT",
] as const;
const REPORT_INTEGRITY_CODES = [
  "REPORT_RESULT_SHAPE_MISMATCH",
  "REPORT_INTEGRITY_HASH_MISMATCH",
  "REPORT_PROVENANCE_MISMATCH",
  "REPORT_AGGREGATE_INCONSISTENCY",
] as const;

function validateIdentity(value: unknown, expected: unknown, label: string): void {
  if (!isRecord(value) || !equalCanonical(value, expected)) {
    throw new Error(`${label} identity mismatch`);
  }
}

function validateCustody(value: unknown): void {
  const custody = assertRecord(value, "custody aggregate");
  assertExactKeys(custody, PREFLIGHT_CUSTODY_KEYS, "custody aggregate");
  if (
    !validCustodyMetadata(custody) ||
    !validCommitmentMetadata(custody) ||
    !validAttestationMetadata(custody)
  ) {
    throw new Error("custody aggregate is invalid");
  }
}

function validatePreflightRecord(value: unknown): void {
  const preflight = assertRecord(value, "successful preflight");
  assertExactKeys(preflight, ["status", "reasonCodes"], "successful preflight");
  if (preflight.status !== FRESH_HELDOUT_PRELIGHT_READY) {
    throw new Error("successful preflight status is invalid");
  }
  if (!Array.isArray(preflight.reasonCodes) || preflight.reasonCodes.length !== 0) {
    throw new Error("successful preflight reason codes are invalid");
  }
}

function validateNumber(
  value: unknown,
  label: string,
  minimum?: number,
  maximum?: number,
): void {
  if (
    !isFiniteNumber(value) ||
    (minimum !== undefined && value < minimum) ||
    (maximum !== undefined && value > maximum)
  ) {
    throw new Error(`${label} is invalid`);
  }
}

function validateCount(
  value: unknown,
  label: string,
  minimum = 0,
  maximum = Number.POSITIVE_INFINITY,
): void {
  if (!isInteger(value, minimum, maximum)) throw new Error(`${label} is invalid`);
}

function validateAggregateFacts(value: unknown, expectedSimulations: number): void {
  const facts = assertRecord(value, "aggregate facts");
  assertExactKeys(facts, AGGREGATE_FACT_KEYS, "aggregate facts");
  const outcomes = assertRecord(facts.outcomes, "outcomes");
  assertExactKeys(outcomes, ["fighterAWins", "fighterBWins", "draws"], "outcomes");
  validateCount(outcomes.fighterAWins, "fighter A wins");
  validateCount(outcomes.fighterBWins, "fighter B wins");
  validateCount(outcomes.draws, "draws");
  if (
    (outcomes.fighterAWins as number) +
      (outcomes.fighterBWins as number) +
      (outcomes.draws as number) !==
    expectedSimulations
  ) {
    throw new Error("outcomes do not reconcile with simulation count");
  }
  const finish = assertRecord(facts.finishMethods, "finish methods");
  assertExactKeys(
    finish,
    [
      "destructionCount",
      "destructionRate",
      "immobilisationCount",
      "immobilisationRate",
      "judgesCount",
      "judgesRate",
    ],
    "finish methods",
  );
  for (const key of ["destructionCount", "immobilisationCount", "judgesCount"]) {
    validateCount(finish[key], `finish method ${key}`);
  }
  for (const key of ["destructionRate", "immobilisationRate", "judgesRate"]) {
    validateNumber(finish[key], `finish method ${key}`, 0, 1);
  }
  if (
    (finish.destructionCount as number) +
      (finish.immobilisationCount as number) +
      (finish.judgesCount as number) +
      (outcomes.draws as number) !==
    expectedSimulations
  ) {
    throw new Error("finish methods do not reconcile with simulation count");
  }
  if (
    finish.destructionRate !==
      (finish.destructionCount as number) / expectedSimulations ||
    finish.immobilisationRate !==
      (finish.immobilisationCount as number) / expectedSimulations ||
    finish.judgesRate !== (finish.judgesCount as number) / expectedSimulations
  ) {
    throw new Error("finish method rates are inconsistent");
  }
  const lifecycle = assertRecord(facts.lifecycle, "lifecycle facts");
  assertExactKeys(
    lifecycle,
    [
      "totalDamagedTransitions",
      "totalDisabledTransitions",
      "invalidLifecycleTransitions",
      "invalidGuardTransitionErrors",
      "immobilisationsWithoutDisabledMobility",
      "mobilityDisablesNotEndingRound",
      "matchesWithAnyDisable",
      "damagedToDisabledTransitions",
    ],
    "lifecycle facts",
  );
  for (const [key, value] of Object.entries(lifecycle))
    validateCount(value, `lifecycle ${key}`);
  const qualification = assertRecord(facts.qualification, "qualification facts");
  assertExactKeys(
    qualification,
    [
      "totalQualifyingHits",
      "totalSelectedQualificationFacts",
      "missingSelectedQualificationFacts",
      "selectionsLinkedToNonQualifyingHits",
      "qualifyingHitRate",
    ],
    "qualification facts",
  );
  for (const key of [
    "totalQualifyingHits",
    "totalSelectedQualificationFacts",
    "missingSelectedQualificationFacts",
    "selectionsLinkedToNonQualifyingHits",
  ])
    validateCount(qualification[key], `qualification ${key}`);
  validateNumber(qualification.qualifyingHitRate, "qualifying hit rate", 0, 1);
  validateCount(facts.resistedTransitions, "resisted transitions");
  const firstRound = assertRecord(facts.firstRoundRates, "first-round rates");
  assertExactKeys(
    firstRound,
    ["immobilisationRate", "terminalDisableRate", "terminalDisableCount"],
    "first-round rates",
  );
  validateNumber(firstRound.immobilisationRate, "first-round immobilisation rate", 0, 1);
  validateNumber(
    firstRound.terminalDisableRate,
    "first-round terminal-disable rate",
    0,
    1,
  );
  validateCount(firstRound.terminalDisableCount, "first-round terminal-disable count");
  const terminal = assertRecord(
    facts.terminalDisableIncidence,
    "terminal-disable incidence",
  );
  assertExactKeys(terminal, ["count", "rate"], "terminal-disable incidence");
  validateCount(terminal.count, "terminal-disable count");
  validateNumber(terminal.rate, "terminal-disable rate", 0, 1);
  const component = assertRecord(
    facts.componentDisableCounts,
    "component-disable counts",
  );
  assertExactKeys(
    component,
    ["mobility", "weapon", "utility"],
    "component-disable counts",
  );
  for (const [key, value] of Object.entries(component))
    validateCount(value, `component ${key}`);
  if (
    (component.mobility as number) +
      (component.weapon as number) +
      (component.utility as number) !==
    (lifecycle.totalDisabledTransitions as number)
  ) {
    throw new Error("component facts do not reconcile with disabled transitions");
  }
  if (lifecycle.damagedToDisabledTransitions !== lifecycle.totalDisabledTransitions) {
    throw new Error("damaged-to-disabled facts are inconsistent");
  }
  if (lifecycle.matchesWithAnyDisable !== terminal.count) {
    throw new Error("terminal-disable match counts are inconsistent");
  }
  if (terminal.rate !== (terminal.count as number) / expectedSimulations) {
    throw new Error("terminal-disable rate is inconsistent");
  }
  if (
    firstRound.terminalDisableRate !==
    (firstRound.terminalDisableCount as number) / expectedSimulations
  ) {
    throw new Error("first-round terminal-disable rate is inconsistent");
  }
}

function validateStage3MetricFacts(value: unknown): void {
  const facts = assertRecord(value, "Stage 3 metric facts");
  const keys = [
    "drawRate",
    "destructionRate",
    "immobilisationRate",
    "judgesRate",
    "maximumIndividualFinishMethodRate",
    "averageRounds",
    "roundCapIncidence",
  ] as const;
  assertExactKeys(facts, keys, "Stage 3 metric facts");
  for (const key of keys)
    validateNumber(
      facts[key],
      `Stage 3 ${key}`,
      0,
      key === "averageRounds" ? undefined : 1,
    );
  if (
    facts.maximumIndividualFinishMethodRate !==
    Math.max(
      facts.destructionRate as number,
      facts.immobilisationRate as number,
      facts.judgesRate as number,
    )
  ) {
    throw new Error("Stage 3 maximum finish-method rate is inconsistent");
  }
}

function validateGate(
  value: unknown,
  expectedScope?: FreshHeldoutGateResult["scope"],
): void {
  const gate = assertRecord(value, "gate result");
  assertExactKeys(gate, GATE_KEYS, "gate result");
  if (typeof gate.gateId !== "string" || gate.gateId.length === 0)
    throw new Error("gate ID is invalid");
  if (!(["hard-member", "special", "suite"] as const).includes(gate.scope as never))
    throw new Error("gate scope is invalid");
  if (expectedScope && gate.scope !== expectedScope)
    throw new Error("gate scope order is invalid");
  if (
    gate.scope === "suite" ? gate.memberId !== null : typeof gate.memberId !== "string"
  ) {
    throw new Error("gate member identity is invalid");
  }
  validateNumber(gate.observed, "gate observed value");
  if (typeof gate.expectedRule !== "string" || gate.expectedRule.length === 0)
    throw new Error("gate rule is invalid");
  validateCount(gate.denominator, "gate denominator");
  if (!(["pass", "fail", "not-applicable"] as const).includes(gate.status as never))
    throw new Error("gate status is invalid");
}

function expectedHardMemberGates(
  memberId: string,
  facts: FreshHeldoutAggregateFacts,
): FreshHeldoutGateResult[] {
  return [
    gateResult(
      "qualifying-hits-positive",
      "hard-member",
      memberId,
      facts.qualification.totalQualifyingHits,
      ">0 totalQualifyingHits",
      facts.qualification.totalQualifyingHits > 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "healthy-to-damaged-positive",
      "hard-member",
      memberId,
      facts.lifecycle.totalDamagedTransitions,
      ">0 totalDamagedTransitions",
      facts.lifecycle.totalDamagedTransitions > 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "first-round-immobilisation",
      "hard-member",
      memberId,
      facts.firstRoundRates.immobilisationRate,
      "<0.132 firstRoundImmobilisationRate",
      facts.firstRoundRates.immobilisationRate < 0.132 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "terminal-disable-incidence",
      "hard-member",
      memberId,
      facts.terminalDisableIncidence.rate,
      "<0.85 matchesWithAnyDisable",
      facts.terminalDisableIncidence.rate < 0.85 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "valid-lifecycle-transitions",
      "hard-member",
      memberId,
      facts.lifecycle.invalidLifecycleTransitions,
      "0 invalid lifecycle transitions including healthy-to-disabled",
      facts.lifecycle.invalidLifecycleTransitions === 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "qualification-factual-completeness",
      "hard-member",
      memberId,
      facts.qualification.missingSelectedQualificationFacts,
      "0 missing selected-qualification facts",
      facts.qualification.missingSelectedQualificationFacts === 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "guard-event-semantics",
      "hard-member",
      memberId,
      facts.lifecycle.invalidGuardTransitionErrors,
      "0 invalid guard transition errors",
      facts.lifecycle.invalidGuardTransitionErrors === 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "non-qualifying-selection",
      "hard-member",
      memberId,
      facts.qualification.selectionsLinkedToNonQualifyingHits,
      "0 selections linked to non-qualifying hits",
      facts.qualification.selectionsLinkedToNonQualifyingHits === 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "damaged-mobility-does-not-end",
      "hard-member",
      memberId,
      facts.lifecycle.immobilisationsWithoutDisabledMobility,
      "0 immobilisations without disabled mobility",
      facts.lifecycle.immobilisationsWithoutDisabledMobility === 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "disabled-mobility-ends",
      "hard-member",
      memberId,
      facts.lifecycle.mobilityDisablesNotEndingRound,
      "every mobility disable occurs in the ending round",
      facts.lifecycle.mobilityDisablesNotEndingRound === 0 ? "pass" : "fail",
      80,
    ),
  ];
}

function factsFromMember(member: JsonRecord): FreshHeldoutAggregateFacts {
  return {
    outcomes: member.outcomes as FreshHeldoutAggregateFacts["outcomes"],
    finishMethods: member.finishMethods as FreshHeldoutAggregateFacts["finishMethods"],
    lifecycle: member.lifecycle as FreshHeldoutAggregateFacts["lifecycle"],
    qualification: member.qualification as FreshHeldoutAggregateFacts["qualification"],
    resistedTransitions: member.resistedTransitions as number,
    firstRoundRates:
      member.firstRoundRates as FreshHeldoutAggregateFacts["firstRoundRates"],
    terminalDisableIncidence:
      member.terminalDisableIncidence as FreshHeldoutAggregateFacts["terminalDisableIncidence"],
    componentDisableCounts:
      member.componentDisableCounts as FreshHeldoutAggregateFacts["componentDisableCounts"],
  };
}

function validateMemberAggregate(value: unknown, index: number): void {
  const member = assertRecord(value, "member aggregate");
  assertExactKeys(member, MEMBER_AGGREGATE_KEYS, "member aggregate");
  const expected = MEMBER_BINDINGS[index]!;
  if (
    member.memberId !== expected.memberId ||
    member.memberChecksum !== expected.memberSpecChecksum ||
    member.classification !== expected.classification ||
    member.expectedSimulations !== expected.simulations ||
    member.actualSimulations !== expected.simulations
  )
    throw new Error("member aggregate identity or count is invalid");
  const role = assertRecord(member.roleCoverage, "member role coverage");
  assertExactKeys(
    role,
    ["expectedRoleAssignments", "actualRoleAssignments"],
    "member role coverage",
  );
  if (
    role.expectedRoleAssignments !== expected.roleAssignments ||
    role.actualRoleAssignments !== expected.roleAssignments
  ) {
    throw new Error("member role coverage is invalid");
  }
  const facts = factsFromMember(member);
  validateAggregateFacts(facts, expected.simulations);
  if (!Array.isArray(member.stage2Gates)) throw new Error("member gate array is invalid");
  const expectedGates =
    expected.classification === "hard-acceptance"
      ? expectedHardMemberGates(expected.memberId, facts)
      : [];
  if (!equalCanonical(member.stage2Gates, expectedGates)) {
    throw new Error("member gate semantics are invalid");
  }
}

function validateExecutionAggregate(value: unknown): void {
  const execution = assertRecord(value, "execution aggregate");
  assertExactKeys(execution, EXECUTION_KEYS, "execution aggregate");
  if (
    execution.expectedTotalSimulations !== 480 ||
    execution.actualTotalSimulations !== 480 ||
    execution.expectedHardSimulations !== 240 ||
    execution.actualHardSimulations !== 240 ||
    execution.expectedAsymmetricForward !== 80 ||
    execution.actualAsymmetricForward !== 80 ||
    execution.expectedAsymmetricSwapped !== 80 ||
    execution.actualAsymmetricSwapped !== 80
  )
    throw new Error("execution aggregate topology is invalid");
  if (
    !Array.isArray(execution.memberSimulationCoverage) ||
    execution.memberSimulationCoverage.length !== 5
  ) {
    throw new Error("execution member coverage is invalid");
  }
  for (let index = 0; index < 5; index++) {
    const coverage = assertRecord(
      execution.memberSimulationCoverage[index],
      "member coverage",
    );
    assertExactKeys(
      coverage,
      [
        "memberId",
        "expectedSimulations",
        "actualSimulations",
        "expectedRoleAssignments",
        "actualRoleAssignments",
      ],
      "member coverage",
    );
    const expected = MEMBER_BINDINGS[index]!;
    if (
      coverage.memberId !== expected.memberId ||
      coverage.expectedSimulations !== expected.simulations ||
      coverage.actualSimulations !== expected.simulations ||
      coverage.expectedRoleAssignments !== expected.roleAssignments ||
      coverage.actualRoleAssignments !== expected.roleAssignments
    )
      throw new Error("member coverage identity is invalid");
  }
}

function expectedSpecialGates(
  members: readonly FreshHeldoutMemberAggregate[],
): FreshHeldoutGateResult[] {
  const guarded = members[0]!;
  const unguarded = members[1]!;
  const representative = members[2]!;
  return [
    gateResult(
      "guarded-resistance-observable",
      "special",
      guarded.memberId,
      guarded.resistedTransitions,
      ">0 resisted transitions",
      guarded.resistedTransitions > 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "unguarded-resistance-absent",
      "special",
      unguarded.memberId,
      unguarded.resistedTransitions,
      "=0 resisted transitions",
      unguarded.resistedTransitions === 0 ? "pass" : "fail",
      80,
    ),
    gateResult(
      "representative-light-first-round-terminal-disable",
      "special",
      representative.memberId,
      representative.firstRoundRates.terminalDisableRate,
      "<0.25 firstRoundTerminalDisableRate",
      representative.firstRoundRates.terminalDisableRate < 0.25 ? "pass" : "fail",
      80,
    ),
  ];
}

function expectedSuiteGates(
  members: readonly FreshHeldoutMemberAggregate[],
): FreshHeldoutGateResult[] {
  const hardMembers = members.slice(0, 3);
  const disabled = hardMembers.reduce(
    (sum, member) => sum + member.lifecycle.totalDisabledTransitions,
    0,
  );
  const componentCounts = {
    mobility: hardMembers.reduce(
      (sum, member) => sum + member.componentDisableCounts.mobility,
      0,
    ),
    weapon: hardMembers.reduce(
      (sum, member) => sum + member.componentDisableCounts.weapon,
      0,
    ),
    utility: hardMembers.reduce(
      (sum, member) => sum + member.componentDisableCounts.utility,
      0,
    ),
  };
  const maxShare =
    disabled > 0 ? Math.max(...Object.values(componentCounts)) / disabled : 0;
  return [
    gateResult(
      "damaged-to-disabled-positive",
      "suite",
      null,
      disabled,
      ">0 damaged-to-disabled transitions across hard members",
      disabled > 0 ? "pass" : "fail",
      240,
    ),
    gateResult(
      "component-terminal-dominance",
      "suite",
      null,
      maxShare,
      "denominator <10 not-applicable; denominator >=10 and max category share <=0.70 pass; otherwise fail",
      disabled < 10 ? "not-applicable" : maxShare <= 0.7 ? "pass" : "fail",
      disabled,
    ),
  ];
}

function validateStage2(
  value: unknown,
  members: readonly FreshHeldoutMemberAggregate[],
): void {
  const stage2 = assertRecord(value, "Stage 2 aggregate");
  assertExactKeys(stage2, STAGE2_KEYS, "Stage 2 aggregate");
  if (!(stage2.qualification === "pass" || stage2.qualification === "fail")) {
    throw new Error("Stage 2 qualification is invalid");
  }
  const hard = stage2.hardMemberGates;
  const special = stage2.specialGates;
  const suite = stage2.suiteGates;
  if (
    !Array.isArray(hard) ||
    hard.length !== 30 ||
    !Array.isArray(special) ||
    special.length !== 3 ||
    !Array.isArray(suite) ||
    suite.length !== 2
  ) {
    throw new Error("Stage 2 gate counts are invalid");
  }
  for (const gate of hard) validateGate(gate, "hard-member");
  for (const gate of special) validateGate(gate, "special");
  for (const gate of suite) validateGate(gate, "suite");
  const expectedHard = members
    .slice(0, 3)
    .flatMap((member) =>
      expectedHardMemberGates(
        member.memberId,
        factsFromMember(member as unknown as JsonRecord),
      ),
    );
  const expectedSpecial = expectedSpecialGates(members);
  const expectedSuite = expectedSuiteGates(members);
  if (
    !equalCanonical(hard, expectedHard) ||
    !equalCanonical(special, expectedSpecial) ||
    !equalCanonical(suite, expectedSuite)
  ) {
    throw new Error("Stage 2 gate semantics are invalid");
  }
  const all = [...expectedHard, ...expectedSpecial, ...expectedSuite];
  const computed = all.every((gate) => gate.status === "pass") ? "pass" : "fail";
  if (stage2.qualification !== computed)
    throw new Error("Stage 2 qualification aggregation is invalid");
}

function validateDiagnosticAggregate(
  value: unknown,
  expectedId: string,
  expectedSimulations: number,
): void {
  const diagnostic = assertRecord(value, "diagnostic aggregate");
  assertExactKeys(
    diagnostic,
    [
      "memberId",
      "expectedSimulations",
      "actualSimulations",
      "aggregateFacts",
      "stage3MetricFacts",
      "finite",
    ],
    "diagnostic aggregate",
  );
  if (
    diagnostic.memberId !== expectedId ||
    diagnostic.expectedSimulations !== expectedSimulations ||
    diagnostic.actualSimulations !== expectedSimulations ||
    diagnostic.finite !== true
  )
    throw new Error("diagnostic aggregate identity or count is invalid");
  validateAggregateFacts(diagnostic.aggregateFacts, expectedSimulations);
  validateStage3MetricFacts(diagnostic.stage3MetricFacts);
}

function expectedStage3HardSemantics(members: readonly FreshHeldoutMemberAggregate[]): {
  readonly outcomes: FreshHeldoutAggregateFacts["outcomes"];
  readonly finishMethods: FreshHeldoutAggregateFacts["finishMethods"];
  readonly componentDisableCounts: FreshHeldoutAggregateFacts["componentDisableCounts"];
  readonly terminalDisableDenominator: number;
  readonly maximumIndividualFinishMethodRate: number;
} {
  const hard = members.slice(0, 3);
  if (hard.length !== 3) throw new Error("Stage 3 hard member set is invalid");
  const outcomes = {
    fighterAWins: hard.reduce((sum, member) => sum + member.outcomes.fighterAWins, 0),
    fighterBWins: hard.reduce((sum, member) => sum + member.outcomes.fighterBWins, 0),
    draws: hard.reduce((sum, member) => sum + member.outcomes.draws, 0),
  };
  const counts = {
    destructionCount: hard.reduce(
      (sum, member) => sum + member.finishMethods.destructionCount,
      0,
    ),
    immobilisationCount: hard.reduce(
      (sum, member) => sum + member.finishMethods.immobilisationCount,
      0,
    ),
    judgesCount: hard.reduce((sum, member) => sum + member.finishMethods.judgesCount, 0),
  };
  const finishMethods = {
    ...counts,
    destructionRate: counts.destructionCount / FRESH_HELDOUT_HARD_SIMULATIONS,
    immobilisationRate: counts.immobilisationCount / FRESH_HELDOUT_HARD_SIMULATIONS,
    judgesRate: counts.judgesCount / FRESH_HELDOUT_HARD_SIMULATIONS,
  };
  const componentDisableCounts = {
    mobility: hard.reduce(
      (sum, member) => sum + member.componentDisableCounts.mobility,
      0,
    ),
    weapon: hard.reduce((sum, member) => sum + member.componentDisableCounts.weapon, 0),
    utility: hard.reduce((sum, member) => sum + member.componentDisableCounts.utility, 0),
  };
  const terminalDisableDenominator = hard.reduce(
    (sum, member) => sum + member.lifecycle.totalDisabledTransitions,
    0,
  );
  return {
    outcomes,
    finishMethods,
    componentDisableCounts,
    terminalDisableDenominator,
    maximumIndividualFinishMethodRate: Math.max(
      finishMethods.destructionRate,
      finishMethods.immobilisationRate,
      finishMethods.judgesRate,
    ),
  };
}

function validateStage3(
  value: unknown,
  members: readonly FreshHeldoutMemberAggregate[],
): void {
  const stage3 = assertRecord(value, "Stage 3 aggregate");
  assertExactKeys(stage3, STAGE3_KEYS, "Stage 3 aggregate");
  if (
    stage3.hardDenominator !== 240 ||
    !Array.isArray(stage3.comparisons) ||
    stage3.comparisons.length !== 8
  ) {
    throw new Error("Stage 3 denominator or comparison count is invalid");
  }
  const expectedMetricIds = [
    "drawRate",
    "destructionRate",
    "immobilisationRate",
    "judgesRate",
    "maximumIndividualFinishMethodRate",
    "averageRounds",
    "roundCapIncidence",
    "componentDominance",
  ];
  for (let index = 0; index < stage3.comparisons.length; index++) {
    const comparison = assertRecord(stage3.comparisons[index], "Stage 3 comparison");
    assertExactKeys(
      comparison,
      ["metricId", "observed", "denominator", "expectedRule", "status"],
      "Stage 3 comparison",
    );
    if (comparison.metricId !== expectedMetricIds[index])
      throw new Error("Stage 3 comparison order is invalid");
    validateNumber(comparison.observed, "Stage 3 observed value");
    validateCount(comparison.denominator, "Stage 3 denominator");
    if (
      typeof comparison.expectedRule !== "string" ||
      comparison.expectedRule.length === 0
    )
      throw new Error("Stage 3 expected rule is invalid");
    if (
      !(["pass", "out-of-range", "not-applicable"] as const).includes(
        comparison.status as never,
      )
    )
      throw new Error("Stage 3 comparison status is invalid");
  }
  const hard = expectedStage3HardSemantics(members);
  const dominance = assertRecord(stage3.componentDominance, "component dominance");
  assertExactKeys(
    dominance,
    [
      "terminalDisableDenominator",
      "mobilityCount",
      "weaponCount",
      "utilityCount",
      "mobilityShare",
      "weaponShare",
      "utilityShare",
      "maxCategoryShare",
    ],
    "component dominance",
  );
  for (const key of [
    "terminalDisableDenominator",
    "mobilityCount",
    "weaponCount",
    "utilityCount",
  ])
    validateCount(dominance[key], `component dominance ${key}`);
  for (const key of ["mobilityShare", "weaponShare", "utilityShare", "maxCategoryShare"])
    validateNumber(dominance[key], `component dominance ${key}`, 0, 1);
  const terminalDisableDenominator = hard.terminalDisableDenominator;
  const expectedDominance = {
    terminalDisableDenominator,
    mobilityCount: hard.componentDisableCounts.mobility,
    weaponCount: hard.componentDisableCounts.weapon,
    utilityCount: hard.componentDisableCounts.utility,
    mobilityShare:
      terminalDisableDenominator > 0
        ? hard.componentDisableCounts.mobility / terminalDisableDenominator
        : 0,
    weaponShare:
      terminalDisableDenominator > 0
        ? hard.componentDisableCounts.weapon / terminalDisableDenominator
        : 0,
    utilityShare:
      terminalDisableDenominator > 0
        ? hard.componentDisableCounts.utility / terminalDisableDenominator
        : 0,
    maxCategoryShare:
      terminalDisableDenominator > 0
        ? Math.max(...Object.values(hard.componentDisableCounts)) /
          terminalDisableDenominator
        : 0,
  };
  if (!equalCanonical(dominance, expectedDominance))
    throw new Error("Stage 3 component dominance semantics are invalid");
  const actualComparisons = stage3.comparisons as readonly FreshHeldoutStage3Comparison[];
  const expectedComparisons: FreshHeldoutStage3Comparison[] = [
    comparison(
      "drawRate",
      hard.outcomes.draws / FRESH_HELDOUT_HARD_SIMULATIONS,
      240,
      "<=0.10",
      hard.outcomes.draws / FRESH_HELDOUT_HARD_SIMULATIONS <= 0.1
        ? "pass"
        : "out-of-range",
    ),
    comparison(
      "destructionRate",
      hard.finishMethods.destructionRate,
      240,
      ">=0.10",
      hard.finishMethods.destructionRate >= 0.1 ? "pass" : "out-of-range",
    ),
    comparison(
      "immobilisationRate",
      hard.finishMethods.immobilisationRate,
      240,
      ">=0.40 and <=0.75",
      hard.finishMethods.immobilisationRate >= 0.4 &&
        hard.finishMethods.immobilisationRate <= 0.75
        ? "pass"
        : "out-of-range",
    ),
    comparison(
      "judgesRate",
      hard.finishMethods.judgesRate,
      240,
      "<0.45",
      hard.finishMethods.judgesRate < 0.45 ? "pass" : "out-of-range",
    ),
    comparison(
      "maximumIndividualFinishMethodRate",
      hard.maximumIndividualFinishMethodRate,
      240,
      "<0.85",
      hard.maximumIndividualFinishMethodRate < 0.85 ? "pass" : "out-of-range",
    ),
    comparison(
      "averageRounds",
      actualComparisons[5]!.observed,
      240,
      ">=4.0 and <=12.0 inclusive",
      actualComparisons[5]!.observed >= 4 && actualComparisons[5]!.observed <= 12
        ? "pass"
        : "out-of-range",
    ),
    comparison(
      "roundCapIncidence",
      actualComparisons[6]!.observed,
      240,
      "<=0.10",
      actualComparisons[6]!.observed <= 0.1 ? "pass" : "out-of-range",
    ),
    comparison(
      "componentDominance",
      expectedDominance.maxCategoryShare,
      terminalDisableDenominator,
      "<=0.70 when terminal-disable denominator >=10; otherwise not-applicable",
      terminalDisableDenominator < 10
        ? "not-applicable"
        : expectedDominance.maxCategoryShare <= 0.7
          ? "pass"
          : "out-of-range",
    ),
  ];
  if (!equalCanonical(actualComparisons, expectedComparisons))
    throw new Error("Stage 3 comparison semantics are invalid");
  const finalIntegrity = assertRecord(stage3.finalIntegrity, "final integrity");
  assertExactKeys(
    finalIntegrity,
    [
      "finite",
      "averageFinalIntegrityA",
      "averageFinalIntegrityB",
      "averageFinalIntegrityDifference",
    ],
    "final integrity",
  );
  if (finalIntegrity.finite !== true) throw new Error("final integrity must be finite");
  validateNumber(finalIntegrity.averageFinalIntegrityA, "average final integrity A");
  validateNumber(finalIntegrity.averageFinalIntegrityB, "average final integrity B");
  validateNumber(
    finalIntegrity.averageFinalIntegrityDifference,
    "average final integrity difference",
  );
  validateDiagnosticAggregate(stage3.glassDiagnostic, "glass-cannon-mirror", 80);
  const asymmetric = assertRecord(stage3.asymmetricDiagnostic, "asymmetric diagnostic");
  assertExactKeys(
    asymmetric,
    [
      "memberId",
      "expectedForward",
      "actualForward",
      "expectedSwapped",
      "actualSwapped",
      "forward",
      "swapped",
    ],
    "asymmetric diagnostic",
  );
  if (
    asymmetric.memberId !== "bulwark-vs-glass-cannon" ||
    asymmetric.expectedForward !== 80 ||
    asymmetric.actualForward !== 80 ||
    asymmetric.expectedSwapped !== 80 ||
    asymmetric.actualSwapped !== 80
  )
    throw new Error("asymmetric diagnostic coverage is invalid");
  for (const key of ["forward", "swapped"]) {
    const side = assertRecord(asymmetric[key], "asymmetric side");
    assertExactKeys(
      side,
      ["simulations", "aggregateFacts", "stage3MetricFacts", "finite"],
      "asymmetric side",
    );
    if (side.simulations !== 80 || side.finite !== true)
      throw new Error("asymmetric side is invalid");
    validateAggregateFacts(side.aggregateFacts, 80);
    validateStage3MetricFacts(side.stage3MetricFacts);
  }
}

function validateIntegrityObject(
  value: unknown,
  label: string,
  allowed: readonly string[],
  requireValid: boolean,
): void {
  const integrity = assertRecord(value, label);
  assertExactKeys(integrity, INTEGRITY_KEYS, label);
  if (integrity.status !== "valid" && integrity.status !== "invalid")
    throw new Error(`${label} status is invalid`);
  if (
    !Array.isArray(integrity.errorCodes) ||
    new Set(integrity.errorCodes).size !== integrity.errorCodes.length
  ) {
    throw new Error(`${label} error codes are invalid`);
  }
  if (integrity.errorCodes.some((code) => !allowed.includes(code as never)))
    throw new Error(`${label} error codes are invalid`);
  if (integrity.status === "valid" && integrity.errorCodes.length !== 0)
    throw new Error(`${label} valid status requires no errors`);
  if (integrity.status === "invalid" && integrity.errorCodes.length === 0)
    throw new Error(`${label} invalid status requires an error`);
  if (requireValid && integrity.status !== "valid")
    throw new Error(`${label} must be valid for a complete result`);
}

const FORBIDDEN_PRIVATE_KEYS = new Set([
  "seed",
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
  "seedPairing",
  "debug",
  "privateDiagnostics",
]);

function rejectForbiddenPrivateKeys(value: unknown): void {
  if (Array.isArray(value)) {
    for (const entry of value) rejectForbiddenPrivateKeys(entry);
    return;
  }
  if (!isRecord(value)) return;
  for (const [key, child] of Object.entries(value)) {
    if (FORBIDDEN_PRIVATE_KEYS.has(key))
      throw new Error("forbidden private field present");
    rejectForbiddenPrivateKeys(child);
  }
}

function validateCommonReportFields(value: JsonRecord): void {
  if (value.schemaVersion !== "1") throw new Error("result schema version is invalid");
  validatePreflightRecord(value.preflight);
  validateIdentity(
    value.confirmationContract,
    CONTRACT_IDENTITY,
    "confirmation contract",
  );
  validateIdentity(value.candidate, CANDIDATE_IDENTITY, "candidate");
  validateIdentity(
    value.developmentProtocol,
    DEVELOPMENT_PROTOCOL_IDENTITY,
    "development protocol",
  );
  validateIdentity(value.d87, D87_IDENTITY, "D87");
  validateIdentity(value.fixtureDefinition, FIXTURE_IDENTITY, "fixture");
  validateIdentity(value.runtime, RUNTIME_IDENTITY, "runtime");
  validateCustody(value.custody);
}

export function validateFreshHeldoutCompleteResult(
  report: unknown,
): FreshHeldoutIntegrityReport {
  try {
    const value = assertRecord(report, "complete confirmation result");
    rejectForbiddenPrivateKeys(value);
    assertExactKeys(value, COMPLETE_TOP_LEVEL_KEYS, "complete confirmation result");
    if (value.resultKind !== "COMPLETE_CONFIRMATION_RESULT")
      throw new Error("complete result discriminator is invalid");
    validateCommonReportFields(value);
    validateExecutionAggregate(value.execution);
    if (!Array.isArray(value.members) || value.members.length !== 5)
      throw new Error("complete member array is invalid");
    const typedMembers = value.members as readonly FreshHeldoutMemberAggregate[];
    for (let index = 0; index < 5; index++)
      validateMemberAggregate(value.members[index], index);
    validateStage2(value.stage2, typedMembers);
    validateStage3(value.stage3, typedMembers);
    if (value.result !== "PASS" && value.result !== "FAIL")
      throw new Error("complete result class is invalid");
    if (!Array.isArray(value.nonPassingStage2GateIds))
      throw new Error("non-passing Stage 2 IDs are invalid");
    const allGates = [
      ...(value.stage2 as FreshHeldoutStage2Aggregate).hardMemberGates,
      ...(value.stage2 as FreshHeldoutStage2Aggregate).specialGates,
      ...(value.stage2 as FreshHeldoutStage2Aggregate).suiteGates,
    ];
    const nonPassing = allGates
      .filter((gate) => gate.status !== "pass")
      .map((gate) => gate.gateId);
    if (!equalCanonical(value.nonPassingStage2GateIds, nonPassing))
      throw new Error("non-passing Stage 2 IDs are inconsistent");
    if (value.result === "PASS" && nonPassing.length !== 0)
      throw new Error("PASS result has non-passing Stage 2 gates");
    if (value.result === "FAIL" && nonPassing.length === 0)
      throw new Error("FAIL result has no non-passing Stage 2 gate");
    if (
      !Array.isArray(value.indeterminateReasonCodes) ||
      value.indeterminateReasonCodes.length !== 0
    )
      throw new Error("complete indeterminate reasons are invalid");
    validateIntegrityObject(
      value.contractIntegrity,
      "contract integrity",
      CONTRACT_INTEGRITY_CODES,
      true,
    );
    validateIntegrityObject(
      value.reportIntegrity,
      "report integrity",
      REPORT_INTEGRITY_CODES,
      true,
    );
    if (
      !isHex(value.reportChecksum, 16) ||
      value.reportChecksum !== reportChecksumWithoutField(value)
    )
      throw new Error("complete report checksum is invalid");
    return { status: "valid", errors: [] };
  } catch (error) {
    return {
      status: "invalid",
      errors: [error instanceof Error ? error.message : "invalid complete result"],
    };
  }
}

export function validateFreshHeldoutIndeterminateResult(
  report: unknown,
): FreshHeldoutIntegrityReport {
  try {
    const value = assertRecord(report, "indeterminate confirmation result");
    rejectForbiddenPrivateKeys(value);
    assertExactKeys(
      value,
      INDETERMINATE_TOP_LEVEL_KEYS,
      "indeterminate confirmation result",
    );
    if (value.resultKind !== "INDETERMINATE_CONFIRMATION_RESULT")
      throw new Error("indeterminate result discriminator is invalid");
    validateCommonReportFields(value);
    if (value.confirmationState !== "SPENT" || value.result !== "INDETERMINATE")
      throw new Error("indeterminate spent/result boundary is invalid");
    validateExecutionProgress(value.executionProgress as FreshHeldoutExecutionProgress);
    if (
      !Array.isArray(value.indeterminateReasonCodes) ||
      value.indeterminateReasonCodes.length === 0 ||
      new Set(value.indeterminateReasonCodes).size !==
        value.indeterminateReasonCodes.length ||
      value.indeterminateReasonCodes.some(
        (code) => !FRESH_HELDOUT_INDETERMINATE_REASON_CODES.includes(code as never),
      )
    ) {
      throw new Error("indeterminate reason codes are invalid");
    }
    const progress = value.executionProgress as FreshHeldoutExecutionProgress;
    if (
      !progress.progressCountsRecoverable &&
      !value.indeterminateReasonCodes.includes("INCOMPLETE_EXECUTION")
    ) {
      throw new Error("unrecoverable progress requires INCOMPLETE_EXECUTION");
    }
    validateIntegrityObject(
      value.contractIntegrity,
      "contract integrity",
      CONTRACT_INTEGRITY_CODES,
      false,
    );
    validateIntegrityObject(
      value.reportIntegrity,
      "report integrity",
      REPORT_INTEGRITY_CODES,
      false,
    );
    if (
      !isHex(value.reportChecksum, 16) ||
      value.reportChecksum !== reportChecksumWithoutField(value)
    )
      throw new Error("indeterminate report checksum is invalid");
    return { status: "valid", errors: [] };
  } catch (error) {
    return {
      status: "invalid",
      errors: [error instanceof Error ? error.message : "invalid indeterminate result"],
    };
  }
}

export function validateFreshHeldoutConfirmationResult(
  report: unknown,
): FreshHeldoutIntegrityReport {
  if (isRecord(report) && report.resultKind === "COMPLETE_CONFIRMATION_RESULT") {
    return validateFreshHeldoutCompleteResult(report);
  }
  if (isRecord(report) && report.resultKind === "INDETERMINATE_CONFIRMATION_RESULT") {
    return validateFreshHeldoutIndeterminateResult(report);
  }
  return { status: "invalid", errors: ["result discriminator is invalid"] };
}

export function assertValidFreshHeldoutCompleteResult(
  report: unknown,
): asserts report is FreshHeldoutCompleteResult {
  const result = validateFreshHeldoutCompleteResult(report);
  if (result.status !== "valid")
    throw new Error(result.errors[0] ?? "invalid complete result");
}

export function assertValidFreshHeldoutIndeterminateResult(
  report: unknown,
): asserts report is FreshHeldoutIndeterminateResult {
  const result = validateFreshHeldoutIndeterminateResult(report);
  if (result.status !== "valid")
    throw new Error(result.errors[0] ?? "invalid indeterminate result");
}

export function assertValidFreshHeldoutConfirmationResult(
  report: unknown,
): asserts report is FreshHeldoutConfirmationResult {
  const result = validateFreshHeldoutConfirmationResult(report);
  if (result.status !== "valid")
    throw new Error(result.errors[0] ?? "invalid confirmation result");
}
