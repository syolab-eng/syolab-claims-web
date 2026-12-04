import { describe, expect, it } from "vitest";
import { formatCents } from "./money";

describe("formatCents", () => {
  it("renders whole dollars with two decimals", () => {
    expect(formatCents(1000000)).toBe("10000.00");
  });

  it("pads cents below ten", () => {
    expect(formatCents(5)).toBe("0.05");
    expect(formatCents(10005)).toBe("100.05");
  });

  it("renders zero", () => {
    expect(formatCents(0)).toBe("0.00");
  });
});
