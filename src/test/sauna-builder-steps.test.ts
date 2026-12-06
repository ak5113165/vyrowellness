import { describe, expect, it } from "vitest";
import { nextStepNumber } from "@/lib/sauna-builder-steps";
import { readFileSync } from "node:fs";

const STEPS = ["Cabin", "Wood", "Heater", "Control", "Accessories"];
const INFRARED = ["Cabin", "Wood", "Control"];

describe("Build Your Sauna auto-advance", () => {
  it("moves cabin → wood → heater → control → accessories", () => {
    expect(nextStepNumber(STEPS, "Cabin")).toBe(2);
    expect(nextStepNumber(STEPS, "Wood")).toBe(3);
    expect(nextStepNumber(STEPS, "Heater")).toBe(4);
    expect(nextStepNumber(STEPS, "Control")).toBe(5);
  });

  it("stops on the last step", () => {
    expect(nextStepNumber(STEPS, "Accessories")).toBeNull();
    expect(nextStepNumber(INFRARED, "Control")).toBeNull();
  });

  it("skips heater and accessories for infrared cabins", () => {
    expect(nextStepNumber(INFRARED, "Wood")).toBe(3);
  });

  it("is wired to every single-pick step in the page", () => {
    const page = readFileSync("src/routes/saunas.tsx", "utf8");
    for (const label of ["Cabin", "Wood", "Heater", "Control"]) {
      expect(page).toContain(`advanceFrom("${label}"`);
    }
    expect(page).not.toContain('advanceFrom("Accessories"');
  });
});
