import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { SeedBank } from "./benchmark.types.js";
import { canonicalStringify } from "../simulator/component-qualification-registry.js";

export const V2_DEVELOPMENT_SEED_BANK_PATH = "data/seeds/benchmark-100-v1.json";
export const V2_SEED_BANK_ID = "prototype-0.2-baseline-v1" as const;
export const V2_SEED_COUNT = 80 as const;
export const V2_DEVELOPMENT_SEED_COMMITMENT = "34bdc7c8a17efc3d" as const;
function commitment(seeds: readonly number[]): string {
  return createHash("sha256")
    .update(canonicalStringify(seeds))
    .digest("hex")
    .slice(0, 16);
}

function parseDevelopmentSeeds(input: unknown, sourcePath: string): readonly number[] {
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    throw new Error(`Invalid seed bank object: ${sourcePath}`);
  }
  const value = input as Record<string, unknown>;
  if (value.bankId !== V2_SEED_BANK_ID) {
    throw new Error(`Unexpected V2 seed bank ID in ${sourcePath}`);
  }
  if (!Array.isArray(value.developmentSeeds)) {
    throw new Error(`Seed bank missing developmentSeeds: ${sourcePath}`);
  }
  const seeds = value.developmentSeeds.map(Number);
  if (
    seeds.length !== V2_SEED_COUNT ||
    seeds.some((seed) => !Number.isInteger(seed) || seed < 1) ||
    new Set(seeds).size !== V2_SEED_COUNT
  ) {
    throw new Error("V2 development partition must contain 80 unique positive seeds");
  }
  if (commitment(seeds) !== V2_DEVELOPMENT_SEED_COMMITMENT) {
    throw new Error("Committed V2 development seed sequence is inconsistent");
  }
  return Object.freeze(seeds);
}

export function loadV2DevelopmentSeeds(
  path = V2_DEVELOPMENT_SEED_BANK_PATH,
): readonly number[] {
  const sourcePath = resolve(path);
  return parseDevelopmentSeeds(JSON.parse(readFileSync(sourcePath, "utf8")), sourcePath);
}

export function validateV2DevelopmentSeedSequence(seeds: readonly number[]): void {
  const expected = loadV2DevelopmentSeeds();
  if (canonicalStringify(seeds) !== canonicalStringify(expected)) {
    throw new Error(
      `V2 development seed sequence does not match commitment ${V2_DEVELOPMENT_SEED_COMMITMENT}`,
    );
  }
}

export function createV2DevelopmentOnlySeedBank(
  path = V2_DEVELOPMENT_SEED_BANK_PATH,
): SeedBank {
  const sourcePath = resolve(path);
  const input = JSON.parse(readFileSync(sourcePath, "utf8")) as Record<string, unknown>;
  const developmentSeeds = parseDevelopmentSeeds(input, sourcePath);
  return Object.freeze({
    schemaVersion: String(input.schemaVersion ?? "1"),
    bankId: V2_SEED_BANK_ID,
    generatorVersion: String(input.generatorVersion ?? "unknown"),
    simulatorVersion: String(input.simulatorVersion ?? "unknown"),
    rulesetVersion: String(input.rulesetVersion ?? "unknown"),
    catalogueVersion: String(input.catalogueVersion ?? "unknown"),
    developmentSeeds,
    heldOutSeeds: Object.freeze([]),
  });
}
