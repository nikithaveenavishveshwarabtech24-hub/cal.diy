import { describe, expect, it } from "vitest";
import { canUsePlan } from "./types";

describe("canUsePlan", () => {
  it("allows the current plan and lower tiers", () => {
    expect(canUsePlan("TEAM", "FREE")).toBe(true);
    expect(canUsePlan("TEAM", "TEAM")).toBe(true);
  });

  it("blocks higher tiers", () => {
    expect(canUsePlan("PRO", "TEAM")).toBe(false);
    expect(canUsePlan("FREE", "ENTERPRISE")).toBe(false);
  });
});
