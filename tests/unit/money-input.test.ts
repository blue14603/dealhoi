import { describe, expect, it } from "vitest";
import { formatMoneyInput } from "@/components/admin/money-input";

describe("formatMoneyInput", () => {
  it("groups digits with dots and drops other characters", () => {
    expect(formatMoneyInput("10000000")).toBe("10.000.000");
    expect(formatMoneyInput("699,000 đ")).toBe("699.000");
    expect(formatMoneyInput("1.499.0001")).toBe("14.990.001");
    expect(formatMoneyInput("0")).toBe("0");
    expect(formatMoneyInput("000500")).toBe("500");
    expect(formatMoneyInput("")).toBe("");
  });
});
