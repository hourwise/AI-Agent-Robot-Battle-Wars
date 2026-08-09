import { describe, expect, it } from "vitest";
import {
  canonicalStringify,
  getComponentQualificationConfigChecksum,
} from "../../src/simulator/component-qualification-registry.js";
import type { PerMatchResult } from "../../src/bench/benchmark.types.js";
import type { LifecycleAudit } from "../../src/bench/lifecycle-suite.types.js";
import {
  V2_CANDIDATE_BINDING,
  V2_CANDIDATE_CONFIG_CHECKSUM,
  V2_CONTRACT_BINDING,
  V2_CONTRACT_CANONICAL_INPUT,
  V2_CONTRACT_CHECKSUM,
  V2_EXPECTED_SIMULATIONS,
  V2_SEED_BANK_BINDING,
  V2_SUITE_BINDING,
  createV2DevelopmentReport,
  createV2EvaluationRequest,
  renderV2DevelopmentReport,
  runV2DevelopmentEvaluation,
  validateV2DevelopmentReport,
  validateV2EvaluationRequest,
} from "../../src/bench/lifecycle-v2-harness.js";
import type { V2MemberExecutionInput } from "../../src/bench/lifecycle-v2-harness.js";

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

interface MatchOptions {
  readonly disabled?: boolean;
  readonly resisted?: boolean;
  readonly round?: number;
  readonly component?: "mobility" | "weapon" | "utility";
}

function syntheticMatch(
  seed: number,
  roleSwapped: boolean,
  options: MatchOptions = {},
): PerMatchResult {
  const disabled = options.disabled ?? false;
  const resisted = options.resisted ?? false;
  const component = options.component ?? "mobility";
  const fighterA = {
    machineName: roleSwapped ? "Glass Cannon" : "The Bulwark",
    integrity: 90,
    maxIntegrity: 100,
    mobilityDisabled: disabled && component === "mobility",
    weaponDisabled: disabled && component === "weapon",
    utilityDisabled: disabled && component === "utility",
    disabledComponents: disabled ? [component] : [],
    mobilityDamaged: disabled && component === "mobility",
    weaponDamaged: disabled && component === "weapon",
    utilityDamaged: disabled && component === "utility",
  } as const;
  const fighterB = {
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
  } as const;
  return {
    seed,
    roleSwapped,
    fighterACompetitor: roleSwapped ? "y" : "x",
    fighterBCompetitor: roleSwapped ? "x" : "y",
    winner: "fighter_a",
    method: disabled ? "immobilisation" : "destruction",
    rounds: options.round ?? 2,
    fighterA,
    fighterB,
    criticalHits: 0,
    attacksAttempted: 1,
    attacksHit: 1,
    qualifyingHits: 1,
    criticalQualifiedHits: 0,
    highImpactQualifiedHits: 1,
    hitsSatisfyingBothConditions: 0,
    nonQualifyingSuccessfulHits: 0,
    componentDamagedTransitions: disabled ? 1 : 0,
    componentDisabledTransitions: disabled ? 1 : 0,
    componentResistedTransitions: resisted ? 1 : 0,
    guardsSpent: resisted ? 1 : 0,
    guardsLost: 0,
    mobilityDamagedCount: disabled && component === "mobility" ? 1 : 0,
    weaponDamagedCount: disabled && component === "weapon" ? 1 : 0,
    utilityDamagedCount: disabled && component === "utility" ? 1 : 0,
    mobilityDisabledCount: disabled && component === "mobility" ? 1 : 0,
    weaponDisabledCount: disabled && component === "weapon" ? 1 : 0,
    utilityDisabledCount: disabled && component === "utility" ? 1 : 0,
    terminalDisable: disabled,
  };
}

function syntheticMember(
  memberId: string,
  options: { readonly diagnosticVolatility?: boolean } = {},
): V2MemberExecutionInput {
  const authority = V2_SUITE_BINDING.members.find(
    (member) => member.memberId === memberId,
  )!;
  const seeds = Array.from({ length: 80 }, (_, index) => index + 1);
  const isGuarded = memberId === "bulwark-guarded-mirror";
  const isUnguarded = memberId === "bulwark-unguarded-mirror";
  const isRepresentative = memberId === "representative-light-mirror";
  const make = (seed: number, roleSwapped: boolean, index: number) =>
    syntheticMatch(seed, roleSwapped, {
      disabled: (isGuarded || isUnguarded || isRepresentative) && index < 4,
      resisted: isGuarded && index === 0,
      component: ["mobility", "weapon", "utility"][index % 3] as
        "mobility" | "weapon" | "utility",
      round: options.diagnosticVolatility && memberId === "glass-cannon-mirror" ? 1 : 2,
    });
  const matches = seeds.map((seed, index) => make(seed, false, index));
  if (authority.roleAssignments === 2) {
    matches.push(...seeds.map((seed, index) => make(seed, true, index)));
  }
  return {
    memberId,
    memberVersion: authority.memberVersion,
    memberSpecChecksum: authority.memberSpecChecksum,
    fixtureId: `component-lifecycle-v1/${memberId}`,
    classification: authority.classification,
    sourceClassification: authority.sourceClassification,
    roleAssignments: authority.roleAssignments,
    simulations: authority.simulations,
    qualification: V2_CANDIDATE_BINDING.metadata,
    matches,
    audit: emptyAudit,
  };
}

function syntheticExecutions(options: { readonly diagnosticVolatility?: boolean } = {}) {
  return V2_SUITE_BINDING.members.map((member) =>
    syntheticMember(member.memberId, options),
  );
}

function expectDeeplyFrozen(value: unknown): void {
  if (value === null || typeof value !== "object") return;
  expect(Object.isFrozen(value)).toBe(true);
  for (const child of Object.values(value)) expectDeeplyFrozen(child);
}

describe("V2 development evaluation/report harness", () => {
  it("freezes the exact V2, suite, candidate and runtime identities", () => {
    expect(V2_CONTRACT_BINDING.contractId).toBe("component-lifecycle-development-v2");
    expect(V2_CONTRACT_BINDING.contractVersion).toBe("2");
    expect(V2_CONTRACT_CHECKSUM).toBe("f92aece1c65d9134");
    const { contractChecksum: _contractChecksum, ...contractInput } = V2_CONTRACT_BINDING;
    expect(canonicalStringify(V2_CONTRACT_CANONICAL_INPUT)).toBe(
      canonicalStringify(contractInput),
    );
    expect(V2_SUITE_BINDING.suiteId).toBe("component-lifecycle-v1");
    expect(V2_SUITE_BINDING.suiteChecksum).toBe("ffc11deb47e6049f");
    expect(V2_SUITE_BINDING.members).toHaveLength(5);
    expect(V2_CANDIDATE_BINDING.id).toBe("component-impact-armour-band-replacement-v1");
    expect(V2_CANDIDATE_BINDING.configChecksum).toBe(V2_CANDIDATE_CONFIG_CHECKSUM);
    expect(
      getComponentQualificationConfigChecksum(V2_CANDIDATE_BINDING.configuration),
    ).toBe("a5bc28b5d95e34c0");
  });

  it("rejects wrong contract, suite, member, order, count and partition before execution", () => {
    const request = createV2EvaluationRequest();
    expect(() =>
      validateV2EvaluationRequest({
        ...request,
        contract: { ...request.contract, contractChecksum: "wrong" },
      }),
    ).toThrow(/contract binding/i);
    expect(() =>
      validateV2EvaluationRequest({
        ...request,
        suite: { ...request.suite, suiteChecksum: "wrong" },
      }),
    ).toThrow(/suite binding/i);
    expect(() =>
      validateV2EvaluationRequest({
        ...request,
        seedBank: { ...request.seedBank, partition: "held-out" },
      }),
    ).toThrow(/before seed selection/i);

    const valid = syntheticExecutions();
    expect(() => createV2DevelopmentReport(request, valid.slice(0, 4))).toThrow(
      /all five/i,
    );
    expect(() =>
      createV2DevelopmentReport(request, [valid[1]!, valid[0]!, ...valid.slice(2)]),
    ).toThrow(/canonical suite order/i);
    expect(() =>
      createV2DevelopmentReport(request, [
        { ...valid[0]!, memberSpecChecksum: "wrong" },
        ...valid.slice(1),
      ]),
    ).toThrow(/identity/i);
  });

  it("generates a complete hard-only Stage 2 and factual Stage 3 report", () => {
    const report = createV2DevelopmentReport(
      createV2EvaluationRequest(),
      syntheticExecutions(),
    );
    expect(report.expectedSimulationCount).toBe(480);
    expect(report.actualSimulationCount).toBe(480);
    expect(report.stage2.hardSimulationDenominator).toBe(240);
    expect(report.stage2.hardMemberIds).toEqual([
      "bulwark-guarded-mirror",
      "bulwark-unguarded-mirror",
      "representative-light-mirror",
    ]);
    expect(report.stage2.diagnosticsExcludedMemberIds).toEqual([
      "glass-cannon-mirror",
      "bulwark-vs-glass-cannon",
    ]);
    expect(report.stage2.qualification).toBe("pass");
    expect(report.decision).toEqual({
      stage2Qualification: "pass",
      contractIntegrity: "valid",
      stage3: "reported",
    });
    expect(
      report.stage2.memberGates.every((gate) => gate.fixtureId !== "glass-cannon-mirror"),
    ).toBe(true);
    expect(
      report.stage3.comparisons.every(
        (comparison) => comparison.qualificationGate === false,
      ),
    ).toBe(true);
    expect(report.stage3.asymmetricCoverage).toEqual({
      memberId: "bulwark-vs-glass-cannon",
      expectedForward: 80,
      expectedSwapped: 80,
      actualForward: 80,
      actualSwapped: 80,
      status: "pass",
    });
  });

  it("keeps Glass diagnostic volatility out of the Stage 2 decision", () => {
    const ordinary = createV2DevelopmentReport(
      createV2EvaluationRequest(),
      syntheticExecutions(),
    );
    const volatileGlass = createV2DevelopmentReport(
      createV2EvaluationRequest(),
      syntheticExecutions({ diagnosticVolatility: true }),
    );
    expect(volatileGlass.stage2.qualification).toBe(ordinary.stage2.qualification);
    expect(
      volatileGlass.members.find((member) => member.memberId === "glass-cannon-mirror")
        ?.stage2Gates,
    ).toEqual([]);
  });

  it("keeps an out-of-range Stage 3 objective diagnostic-only", () => {
    const outOfRange = syntheticExecutions().map((member) =>
      member.classification === "hard-acceptance"
        ? {
            ...member,
            matches: member.matches.map((match) => ({ ...match, method: "judges" })),
          }
        : member,
    );
    const report = createV2DevelopmentReport(createV2EvaluationRequest(), outOfRange);
    expect(report.stage2.qualification).toBe("pass");
    expect(
      report.stage3.comparisons.find((comparison) => comparison.metricId === "judgesRate")
        ?.status,
    ).toBe("out-of-range");
    expect(
      report.stage3.comparisons.find((comparison) => comparison.metricId === "judgesRate")
        ?.qualificationGate,
    ).toBe(false);
  });

  it("returns byte-identical deterministic output and deep immutability", () => {
    const first = createV2DevelopmentReport(
      createV2EvaluationRequest(),
      syntheticExecutions(),
    );
    const second = createV2DevelopmentReport(
      createV2EvaluationRequest(),
      syntheticExecutions(),
    );
    expect(JSON.stringify(first)).toBe(JSON.stringify(second));
    expect(renderV2DevelopmentReport(first)).toBe(renderV2DevelopmentReport(second));
    expect(first.reportChecksum).toBe(second.reportChecksum);
    expectDeeplyFrozen(first);
    expectDeeplyFrozen(first.members[0]!.matches[0]!);
    expect(validateV2DevelopmentReport(first)).toEqual({ status: "valid", errors: [] });
    expect(validateV2DevelopmentReport({ ...first, reportChecksum: "wrong" })).toEqual({
      status: "invalid",
      errors: ["report checksum is inconsistent"],
    });
    expect(
      validateV2DevelopmentReport({
        ...first,
        contractIntegrity: { status: "invalid", errors: ["tampered"] },
        reportChecksum: first.reportChecksum,
      }),
    ).toEqual({
      status: "invalid",
      errors: ["report checksum is inconsistent"],
    });
  });

  it("preflights before calling the injected executor and never selects a prohibited partition", () => {
    let calls = 0;
    const request = createV2EvaluationRequest();
    expect(() =>
      runV2DevelopmentEvaluation(
        { ...request, seedBank: { ...V2_SEED_BANK_BINDING, partition: "all" } },
        () => {
          calls++;
          return syntheticExecutions();
        },
      ),
    ).toThrow(/before seed selection/i);
    expect(calls).toBe(0);
    const report = runV2DevelopmentEvaluation(request, (validated) => {
      expect(validated.candidate.id).toBe(V2_CANDIDATE_BINDING.id);
      return syntheticExecutions();
    });
    expect(report.contractIntegrity.status).toBe("valid");
  });

  it("does not add ranking, provider, grid, persistence or held-out surfaces", () => {
    const report = createV2DevelopmentReport(
      createV2EvaluationRequest(),
      syntheticExecutions(),
    );
    expect(Object.keys(report)).not.toEqual(
      expect.arrayContaining(["rank", "score", "provider", "grid", "persistence"]),
    );
    expect(report.seedBank.partition).toBe("development");
    expect(report.seedBank).not.toHaveProperty("heldOutSeeds");
    expect(V2_EXPECTED_SIMULATIONS).toBe(480);
  });
});
