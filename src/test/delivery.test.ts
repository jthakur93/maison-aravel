import { describe, expect, it } from "vitest";
import { deliveryEstimate } from "@/lib/catalog";

describe("deliveryEstimate", () => {
  it("rejects pincodes that are not 6 digits starting 1-9", () => {
    expect(deliveryEstimate("01234", 8)).toBeNull();
    expect(deliveryEstimate("012345", 8)).toBeNull();
    expect(deliveryEstimate("56A001", 8)).toBeNull();
  });
  it("gives showroom cities the shorter window", () => {
    expect(deliveryEstimate("560001", 8)).toEqual({ min: 8, max: 9, metro: true });
  });
  it("adds time elsewhere in India", () => {
    expect(deliveryEstimate("302001", 8)).toEqual({ min: 9, max: 11, metro: false });
  });
});
