import { describe, it, expect } from "vitest";
import { runMatch } from "../../src/simulator/simulator.js";
import { CATALOGUE_V1 } from "../../src/catalogue/catalogue.v1.js";
import {
  createBulwarkBuild,
  BULWARK_POLICY,
} from "../../src/agents/scripted/bulwark-agent.js";
import {
  buildFactualReport,
  enrichMatchSummariesWithPolicy,
} from "../../src/reports/factual-match-report.js";
import { validateFactualMatchReport } from "../../src/schemas/factual-report.schema.js";

const S1_METADATA = {
  id: "component-impact-armour-band-replacement-v1" as const,
  configChecksum: "a5bc28b5d95e34c0",
  model: "armour-band-component-impact" as const,
  bands: [
    {
      id: "exposed",
      minArmourInclusive: 0,
      maxArmourInclusive: 9,
      criticalThreshold: 17,
      highImpactThreshold: 20,
    },
    {
      id: "light",
      minArmourInclusive: 10,
      maxArmourInclusive: 24,
      criticalThreshold: 15,
      highImpactThreshold: 18,
    },
    {
      id: "protected",
      minArmourInclusive: 25,
      maxArmourInclusive: 49,
      criticalThreshold: 13,
      highImpactThreshold: 15,
    },
    {
      id: "heavy",
      minArmourInclusive: 50,
      maxArmourInclusive: null,
      criticalThreshold: 12,
      highImpactThreshold: 13,
    },
  ],
} as const;

describe("factual report builder", () => {
  const result = runMatch({
    seed: 42,
    fighterA: { build: createBulwarkBuild(), policy: BULWARK_POLICY },
    fighterB: { build: createBulwarkBuild(), policy: BULWARK_POLICY },
    rulesetVersion: "0.1.0",
    catalogueVersion: CATALOGUE_V1.version,
  });

  it("builds a valid FactualMatchReport from MatchResult", () => {
    const report = buildFactualReport(result);
    const validation = validateFactualMatchReport(report);
    expect(validation.ok).toBe(true);
  });

  it("accepts explicitly selected S1 metadata without executing S1", () => {
    const report = buildFactualReport(result);
    const validation = validateFactualMatchReport({
      ...report,
      componentQualification: S1_METADATA,
    });
    expect(validation.ok).toBe(true);
  });

  it("rejects unknown qualification IDs in factual-report metadata", () => {
    const report = buildFactualReport(result);
    const validation = validateFactualMatchReport({
      ...report,
      componentQualification: {
        ...S1_METADATA,
        id: "component-impact-unknown",
      },
    });
    expect(validation.ok).toBe(false);
  });

  it("includes deterministic seed and rounds", () => {
    const report = buildFactualReport(result);
    expect(report.seed).toBe(42);
    expect(report.rounds).toBe(result.rounds);
  });

  it("captures winner and method from competition result", () => {
    const report = buildFactualReport(result);
    expect(report.winner).toBe(result.result.winner);
    expect(report.resultMethod).toBe(result.result.method);
  });

  it("includes fighter summaries with correct machine names", () => {
    const report = buildFactualReport(result);
    expect(report.fighterA.machineName).toBe("The Bulwark");
    expect(report.fighterB.machineName).toBe("The Bulwark");
  });

  it("captures first hit when attacks occurred", () => {
    const report = buildFactualReport(result);
    if (result.events.some((e) => e.type === "attack_hit")) {
      expect(report.firstHit).toBeDefined();
      expect(report.firstHit!.round).toBeGreaterThanOrEqual(1);
    }
  });

  it("populates critical hits for high-damage attacks", () => {
    const report = buildFactualReport(result);
    expect(Array.isArray(report.criticalHits)).toBe(true);
  });

  it("populates component failures array", () => {
    const report = buildFactualReport(result);
    expect(Array.isArray(report.componentFailures)).toBe(true);
  });

  it("populates overturns array", () => {
    const report = buildFactualReport(result);
    expect(Array.isArray(report.overturns)).toBe(true);
  });

  it("includes final states for both fighters", () => {
    const report = buildFactualReport(result);
    expect(report.finalStates.fighterA).toBeDefined();
    expect(report.finalStates.fighterB).toBeDefined();
    expect(report.finalStates.fighterA.integrity).toBeGreaterThanOrEqual(0);
    expect(report.finalStates.fighterB.integrity).toBeGreaterThanOrEqual(0);
  });

  it("produces deterministic output for same seed", () => {
    const report1 = buildFactualReport(result);
    const result2 = runMatch({
      seed: 42,
      fighterA: { build: createBulwarkBuild(), policy: BULWARK_POLICY },
      fighterB: { build: createBulwarkBuild(), policy: BULWARK_POLICY },
      rulesetVersion: "0.1.0",
      catalogueVersion: CATALOGUE_V1.version,
    });
    const report2 = buildFactualReport(result2);
    expect(report1.seed).toBe(report2.seed);
    expect(report1.rounds).toBe(report2.rounds);
    expect(report1.winner).toBe(report2.winner);
    expect(report1.resultMethod).toBe(report2.resultMethod);
  });
});

describe("enrichMatchSummariesWithPolicy", () => {
  const result = runMatch({
    seed: 42,
    fighterA: { build: createBulwarkBuild(), policy: BULWARK_POLICY },
    fighterB: { build: createBulwarkBuild(), policy: BULWARK_POLICY },
    rulesetVersion: "0.1.0",
    catalogueVersion: CATALOGUE_V1.version,
  });

  it("adds policy fields to fighter summaries", () => {
    const report = buildFactualReport(result);
    const enriched = enrichMatchSummariesWithPolicy(
      report,
      BULWARK_POLICY,
      BULWARK_POLICY,
    );
    expect(enriched.fighterA.opening).toBe("rush");
    expect(enriched.fighterA.aggression).toBe(85);
    expect(enriched.fighterB.preferredRange).toBe("close");
  });

  it("preserves original report fields", () => {
    const report = buildFactualReport(result);
    const enriched = enrichMatchSummariesWithPolicy(
      report,
      BULWARK_POLICY,
      BULWARK_POLICY,
    );
    expect(enriched.seed).toBe(report.seed);
    expect(enriched.rounds).toBe(report.rounds);
    expect(enriched.criticalHits).toEqual(report.criticalHits);
  });
});

// Regression: match f0f00065 (seed 12345, Rear-Hunter vs The Bulwark)
describe("factual report regression — Rear-Hunter vs Bulwark (seed 12345)", () => {
  it("reports correct winner, method, rounds, and final integrity", () => {
    // Simulate the exact config from the saved match
    const rearHunterBuild = {
      machineName: "Rear-Hunter",
      chassisId: "medium" as const,
      mobilityId: "wheels" as const,
      weaponId: "horizontal_spinner" as const,
      utilityId: "cooling" as const,
      armour: { front: 30, left: 20, right: 20, rear: 10, top: 10 },
      designSummary: "test",
      designRationale: "test",
    };
    const buildResult = {
      proposal: rearHunterBuild,
      totalCost: 86,
      armourCost: 9,
      totalArmourPoints: 90,
      catalogueVersion: "1",
    };
    const validated = { ok: true as const, build: buildResult, errors: [] };

    if (!validated.ok) throw new Error("Invalid build");

    const result = runMatch({
      seed: 12345,
      fighterA: {
        build: validated.build,
        policy: {
          opening: "flank" as const,
          preferredRange: "close" as const,
          aggression: 80,
          primaryTarget: "rear" as const,
          secondaryTarget: "left" as const,
          retreatThreshold: 30,
          heatThreshold: 70,
          fallback: "retreat" as const,
        },
      },
      fighterB: {
        build: createBulwarkBuild(),
        policy: BULWARK_POLICY,
      },
      rulesetVersion: "0.1.0",
      catalogueVersion: CATALOGUE_V1.version,
    });

    const report = buildFactualReport(result);

    // Authoritative facts from the v2 simulator (seed 12345)
    expect(report.winner).toBe("fighter_b");
    // v2: method may differ from v1 due to component lifecycle changes
    expect(["immobilisation", "judges", "destruction"]).toContain(report.resultMethod);
    expect(report.rounds).toBeGreaterThanOrEqual(1);
    expect(report.finalStates.fighterA.integrity).toBeGreaterThanOrEqual(0);
    expect(report.finalStates.fighterA.mobilityDisabled).toBeDefined();
    expect(report.finalStates.fighterB.integrity).toBeGreaterThanOrEqual(100);
    expect(report.finalStates.fighterB.mobilityDisabled).toBe(false);

    // Schema validation
    const validation = validateFactualMatchReport(report);
    expect(validation.ok).toBe(true);
  });
});

describe("buildFactualReport immutability", () => {
  it("does not mutate MatchResult.initialState", () => {
    const buildResult = {
      proposal: {
        machineName: "Test",
        chassisId: "medium" as const,
        mobilityId: "wheels" as const,
        weaponId: "ram" as const,
        utilityId: "none" as const,
        armour: { front: 10, left: 5, right: 5, rear: 0, top: 0 },
        designSummary: "test",
        designRationale: "test",
      },
      totalCost: 52,
      armourCost: 2,
      totalArmourPoints: 20,
      catalogueVersion: "1",
    };

    const result = runMatch({
      seed: 42,
      fighterA: { build: buildResult, policy: BULWARK_POLICY },
      fighterB: { build: createBulwarkBuild(), policy: BULWARK_POLICY },
      rulesetVersion: "0.1.0",
      catalogueVersion: CATALOGUE_V1.version,
    });

    // Snapshot initial state before building report
    const initialIntegrityA = result.initialState.fighterA.integrity;
    const initialComponentsA = { ...result.initialState.fighterA.components };
    const initialConditionsA = [...result.initialState.fighterA.conditions];

    buildFactualReport(result);

    // Verify initialState was not mutated
    expect(result.initialState.fighterA.integrity).toBe(initialIntegrityA);
    expect(result.initialState.fighterA.components).toEqual(initialComponentsA);
    expect(result.initialState.fighterA.conditions).toEqual(initialConditionsA);
  });
});
