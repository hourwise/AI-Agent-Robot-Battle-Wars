import { describe, expect, it } from "vitest";
import {
  BULWARK_POLICY,
  createBulwarkBuild,
} from "../../src/agents/scripted/bulwark-agent.js";
import { buildFactualReport } from "../../src/reports/factual-match-report.js";
import { renderTextReplay } from "../../src/replay/text-replay-renderer.js";
import { matchResultToRecord } from "../../src/persistence/match-converter.js";
import {
  applyTransition,
  calculateComponentImpact,
  checkComponentQualification,
  createInitialComponentStates,
  deriveBinaryComponents,
  selectQualifiedComponentForTransition,
  transitionComponentState,
} from "../../src/simulator/component-state.js";
import {
  DEFAULT_COMPONENT_QUALIFICATION_ID,
  getComponentQualificationConfig,
  getComponentQualificationConfigChecksum,
  getComponentQualificationMetadata,
  getDefaultComponentQualificationConfig,
  resolveArmourBand,
  type ArmourBandComponentQualificationConfig,
} from "../../src/simulator/component-qualification-registry.js";
import { applyRound } from "../../src/simulator/reducer.js";
import { LEGACY_RUNTIME_IDENTITY } from "../../src/simulator/runtime-identity.js";
import { SeededRandom } from "../../src/simulator/seeded-random.js";
import type { FighterState, MatchResult, RoundState } from "../../src/simulator/types.js";
import { validateFactualMatchReport } from "../../src/schemas/factual-report.schema.js";
import { validateMatchRecord } from "../../src/schemas/match-record.schema.js";

const S1_ID = "component-impact-armour-band-replacement-v1" as const;
const S1_CHECKSUM = "a5bc28b5d95e34c0";

function getS1(): ArmourBandComponentQualificationConfig {
  const config = getComponentQualificationConfig(S1_ID);
  if (config.model !== "armour-band-component-impact") {
    throw new Error("S1 must use the armour-band model");
  }
  return config;
}

function getBand(config: ArmourBandComponentQualificationConfig, id: string) {
  const band = config.bands.find((candidate) => candidate.id === id);
  if (!band) throw new Error(`Missing S1 band ${id}`);
  return band;
}

function makeFighter(
  fighterId: "fighter_a" | "fighter_b",
  utilityGuard: "available" | "spent" | "lost" = "spent",
): FighterState {
  const build = createBulwarkBuild();
  const comps = createInitialComponentStates(build.proposal.utilityId);
  comps.utility.reinforcedDriveGuard = utilityGuard;
  return {
    fighterId,
    build,
    integrity: 150,
    maxIntegrity: 150,
    energy: 100,
    heat: 0,
    zone: "center",
    facing: fighterId === "fighter_a" ? "north" : "south",
    weaponCooldown: 0,
    utilityCooldown: 0,
    armour: { front: 0, left: 0, right: 0, rear: 0, top: 0 },
    comps,
    components: deriveBinaryComponents(comps),
    conditions: [],
  };
}

function makeIsolatedS1Round(): {
  before: RoundState;
  after: RoundState;
} {
  const before: RoundState = {
    fighterA: makeFighter("fighter_a"),
    fighterB: makeFighter("fighter_b"),
    events: [],
    damageDealt: { a: 0, b: 0 },
    roundsAttacked: { a: 0, b: 0 },
  };
  const rng = new SeededRandom(7);
  // Fixed pure-test rolls: hit, neutral variance, critical, then first
  // eligible component. This is one constructed reducer round, not a match.
  const rolls = [0, 0.5, 0, 0];
  rng.next = () => rolls.shift() ?? 0;
  return {
    before,
    after: applyRound(
      before,
      {
        fighterA: { movement: "hold", combat: "attack" },
        fighterB: { movement: "hold", combat: "idle" },
      },
      rng,
      1,
      1000,
      BULWARK_POLICY,
      BULWARK_POLICY,
      getS1(),
    ),
  };
}

function makePersistedS1Result(): MatchResult {
  const { before, after } = makeIsolatedS1Round();
  return {
    config: {
      seed: 7001,
      fighterA: { build: before.fighterA.build, policy: BULWARK_POLICY },
      fighterB: { build: before.fighterB.build, policy: BULWARK_POLICY },
      rulesetVersion: "0.2.0",
      catalogueVersion: "1",
      componentQualificationId: S1_ID,
      componentQualification: getComponentQualificationMetadata(getS1()),
    },
    events: after.events,
    result: { winner: null, loser: null, method: "draw" },
    rounds: 1,
    initialState: {
      fighterA: before.fighterA,
      fighterB: before.fighterB,
    },
    runtime: LEGACY_RUNTIME_IDENTITY,
  };
}

describe("S1 Stage 1 identity and frozen semantics", () => {
  it("binds the exact S1 identity, configuration, checksum and V2 contract", () => {
    const config = getS1();
    expect(config).toEqual({
      schemaVersion: "1",
      id: S1_ID,
      model: "armour-band-component-impact",
      armourFactor: 0.2,
      minimumImpact: 0,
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
    });
    expect(config.armourFactor).toBe(0.2);
    expect(config.minimumImpact).toBe(0);
    expect(getComponentQualificationConfigChecksum(config)).toBe(S1_CHECKSUM);
  });

  it("keeps S1, its bands and its metadata deeply immutable", () => {
    const config = getS1();
    const metadata = getComponentQualificationMetadata(config);
    expect(Object.isFrozen(config)).toBe(true);
    expect(Object.isFrozen(config.bands)).toBe(true);
    expect(config.bands.every((band) => Object.isFrozen(band))).toBe(true);
    expect(Object.isFrozen(metadata)).toBe(true);
    expect(() => {
      (config.bands[0] as { criticalThreshold: number }).criticalThreshold = 99;
    }).toThrow();
    expect(() => {
      (metadata.bands[0] as { highImpactThreshold: number }).highImpactThreshold = 99;
    }).toThrow();
  });

  it("preserves historical identities, checksums, default and unknown-ID failure", () => {
    expect(
      getComponentQualificationConfigChecksum(
        getComponentQualificationConfig("component-impact-c1"),
      ),
    ).toBe("2a40a56f97062ca3");
    expect(
      getComponentQualificationConfigChecksum(
        getComponentQualificationConfig("component-impact-c2"),
      ),
    ).toBe("13548462df34a183");
    expect(
      getComponentQualificationConfigChecksum(
        getComponentQualificationConfig("component-impact-ab2"),
      ),
    ).toBe("6b9f70450d3f10b8");
    expect(DEFAULT_COMPONENT_QUALIFICATION_ID).toBe("component-impact-c2");
    expect(getDefaultComponentQualificationConfig().id).toBe("component-impact-c2");
    expect(() => getComponentQualificationConfig("component-impact-unknown")).toThrow(
      "Unknown component qualification ID",
    );
  });
});

describe("S1 Stage 1 armour-band and threshold boundaries", () => {
  it.each([
    [0, "exposed"],
    [9, "exposed"],
    [10, "light"],
    [24, "light"],
    [25, "protected"],
    [49, "protected"],
    [50, "heavy"],
    [60, "heavy"],
  ] as const)("assigns armour %i to the %s band", (armour, id) => {
    expect(resolveArmourBand(getS1(), armour).id).toBe(id);
  });

  it.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY])(
    "fails closed for invalid armour %s",
    (armour) => {
      expect(() => resolveArmourBand(getS1(), armour)).toThrow();
      expect(() =>
        calculateComponentImpact({ rawDamage: 20, armourAtHitZone: armour }, getS1()),
      ).toThrow();
    },
  );

  it.each([
    ["exposed", true, 16, false, null],
    ["exposed", true, 17, true, "critical_component_impact"],
    ["exposed", false, 19, false, null],
    ["exposed", false, 20, true, "high_component_impact"],
    ["exposed", true, 20, true, "critical_component_impact"],
    ["light", true, 14, false, null],
    ["light", true, 15, true, "critical_component_impact"],
    ["light", false, 17, false, null],
    ["light", false, 18, true, "high_component_impact"],
    ["protected", true, 12, false, null],
    ["protected", true, 13, true, "critical_component_impact"],
    ["protected", false, 14, false, null],
    ["protected", false, 15, true, "high_component_impact"],
    ["heavy", true, 11, false, null],
    ["heavy", true, 12, true, "critical_component_impact"],
    ["heavy", false, 12, false, null],
    ["heavy", false, 13, true, "high_component_impact"],
    ["heavy", true, 13, true, "critical_component_impact"],
  ] as const)(
    "%s band critical=%s impact=%i gives qualifies=%s reason=%s",
    (bandId, critical, impact, qualifies, reason) => {
      const result = checkComponentQualification(
        critical,
        impact,
        getS1(),
        getBand(getS1(), bandId),
      );
      expect(result.qualifies).toBe(qualifies);
      expect(result.reason).toBe(reason);
    },
  );
});

describe("S1 Stage 1 impact and qualification-before-selection semantics", () => {
  it("calculates impact with the frozen formula and carries exact band facts", () => {
    const result = calculateComponentImpact(
      { rawDamage: 25, armourAtHitZone: 60 },
      getS1(),
    );
    expect(result.componentImpact).toBe(Math.max(0, Math.round(25 - 60 * 0.2)));
    expect(result).toMatchObject({
      rawDamage: 25,
      armourAtHitZone: 60,
      qualificationId: S1_ID,
      qualificationConfigChecksum: S1_CHECKSUM,
      qualificationModel: "armour-band-component-impact",
      armourFactor: 0.2,
      minimumImpact: 0,
      bandId: "heavy",
      bandMinArmourInclusive: 50,
      bandMaxArmourInclusive: null,
      criticalThreshold: 12,
      highImpactThreshold: 13,
    });
    expect(
      calculateComponentImpact({ rawDamage: 1, armourAtHitZone: 60 }, getS1())
        .componentImpact,
    ).toBe(0);
  });

  it("requires a resolved band and consumes selection randomness only after qualification", () => {
    const config = getS1();
    expect(() => checkComponentQualification(true, 17, config)).toThrow(
      "requires a resolved band",
    );

    let weightedCalls = 0;
    const rng = new SeededRandom(1);
    rng.weightedPick = <T>(items: readonly T[]): T => {
      weightedCalls++;
      return items[0]!;
    };
    const nonQualifying = checkComponentQualification(
      false,
      19,
      config,
      getBand(config, "exposed"),
    );
    expect(
      selectQualifiedComponentForTransition(
        nonQualifying,
        createInitialComponentStates("cooling"),
        "front",
        rng,
      ),
    ).toBeNull();
    expect(weightedCalls).toBe(0);

    const qualifying = checkComponentQualification(
      true,
      17,
      config,
      getBand(config, "exposed"),
    );
    expect(
      selectQualifiedComponentForTransition(
        qualifying,
        createInitialComponentStates("cooling"),
        "front",
        rng,
      ),
    ).toBe("mobility");
    expect(weightedCalls).toBe(1);
  });
});

describe("S1 Stage 1 lifecycle and reinforced-drive semantics", () => {
  const qualification = () =>
    checkComponentQualification(true, 17, getS1(), getBand(getS1(), "exposed"));

  it("uses healthy to damaged to disabled and never healthy to disabled", () => {
    const healthy = createInitialComponentStates("cooling");
    const first = transitionComponentState(healthy, "mobility", qualification());
    expect(first).toMatchObject({
      transitionOccurred: true,
      previousState: "healthy",
      newState: "damaged",
    });
    const damaged = applyTransition(healthy, first);
    const second = transitionComponentState(damaged, "mobility", qualification());
    expect(second).toMatchObject({
      transitionOccurred: true,
      previousState: "damaged",
      newState: "disabled",
    });
    const disabled = applyTransition(damaged, second);
    const third = transitionComponentState(disabled, "mobility", qualification());
    expect(third.transitionOccurred).toBe(false);
    expect(first.newState).not.toBe("disabled");
  });

  it("does not transition a non-qualifying hit", () => {
    const result = transitionComponentState(
      createInitialComponentStates("cooling"),
      "weapon",
      checkComponentQualification(false, 19, getS1(), getBand(getS1(), "exposed")),
    );
    expect(result.transitionOccurred).toBe(false);
  });

  it("consumes the reinforced-drive guard without damaging healthy mobility", () => {
    const comps = createInitialComponentStates("reinforced_drive");
    const result = transitionComponentState(comps, "mobility", qualification());
    expect(result).toMatchObject({
      transitionOccurred: true,
      previousState: "healthy",
      newState: "healthy",
      reason: "reinforced_drive",
      guardStateBefore: "available",
      guardStateAfter: "spent",
    });
    const next = applyTransition(comps, result);
    expect(next.mobility.state).toBe("healthy");
    expect(next.utility.reinforcedDriveGuard).toBe("spent");
  });

  it("uses the ordinary mobility transition when the guard is unavailable", () => {
    const comps = createInitialComponentStates("reinforced_drive");
    comps.utility.reinforcedDriveGuard = "spent";
    const result = transitionComponentState(comps, "mobility", qualification());
    expect(result.reason).toBe("critical_component_impact");
    expect(result.newState).toBe("damaged");
  });

  it("loses the guard on utility damage and preserves loss through disablement", () => {
    const healthy = createInitialComponentStates("reinforced_drive");
    const damagedResult = transitionComponentState(healthy, "utility", qualification());
    expect(damagedResult.utilityRuntimeChange).toEqual({
      reinforcedDriveGuardBefore: "available",
      reinforcedDriveGuardAfter: "lost",
    });
    const damaged = applyTransition(healthy, damagedResult);
    expect(damaged.utility.state).toBe("damaged");
    expect(damaged.utility.reinforcedDriveGuard).toBe("lost");

    const disabledResult = transitionComponentState(damaged, "utility", qualification());
    const disabled = applyTransition(damaged, disabledResult);
    expect(disabled.utility.state).toBe("disabled");
    expect(disabled.utility.reinforcedDriveGuard).toBe("lost");
  });
});

describe("S1 Stage 1 reducer/event, persistence, report and replay facts", () => {
  it("propagates complete S1 facts through one isolated reducer round", () => {
    const { before, after } = makeIsolatedS1Round();
    const hit = after.events.find((event) => event.type === "attack_hit");
    const damaged = after.events.find((event) => event.type === "component_damaged");
    expect(hit).toBeDefined();
    expect(damaged).toBeDefined();
    expect(after.fighterB.comps.mobility.state).toBe("damaged");
    for (const event of [hit!, damaged!]) {
      expect(event.data).toMatchObject({
        componentQualificationId: S1_ID,
        componentQualificationConfigChecksum: S1_CHECKSUM,
        componentQualificationChecksum: S1_CHECKSUM,
        componentQualificationModel: "armour-band-component-impact",
        rawDamage: 20,
        armourAtHitZone: 0,
        componentImpact: 20,
        componentArmourBandId: "exposed",
        componentArmourBandMinInclusive: 0,
        componentArmourBandMaxInclusive: 9,
        criticalComponentImpactThreshold: 17,
        highComponentImpactThreshold: 20,
        qualificationReason: "critical_component_impact",
      });
    }
    expect(damaged!.data).toMatchObject({
      previousState: "healthy",
      newState: "damaged",
      component: "mobility",
      reason: "critical_component_impact",
    });
    expect(before.fighterB.comps.mobility.state).toBe("healthy");
  });

  it("preserves S1 facts through match-record, factual-report and replay boundaries", () => {
    const result = makePersistedS1Result();
    const record = matchResultToRecord(result, [], {
      matchId: "00000000-0000-4000-8000-000000000001",
      createdAt: "2026-08-09T00:00:00.000Z",
    });
    expect(validateMatchRecord(record).ok).toBe(true);
    expect(record.componentQualification).toMatchObject({
      id: S1_ID,
      configChecksum: S1_CHECKSUM,
      model: "armour-band-component-impact",
    });

    const report = buildFactualReport(result);
    expect(validateFactualMatchReport(report).ok).toBe(true);
    expect(report.componentQualification).toMatchObject({
      id: S1_ID,
      configChecksum: S1_CHECKSUM,
      model: "armour-band-component-impact",
    });
    expect(report.componentFailures).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          type: "component_damaged",
          data: expect.objectContaining({
            componentQualificationId: S1_ID,
            componentImpact: 20,
            componentArmourBandId: "exposed",
          }),
        }),
      ]),
    );

    const replay = renderTextReplay(result);
    expect(replay).toContain("component impact 20 (critical_component_impact)");
  });
});
