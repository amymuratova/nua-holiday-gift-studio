import { describe, expect, it } from "vitest";
import {
  MAX_AMOUNT,
  MIN_AMOUNT,
  formatCardCode,
  validateAmountInput,
} from "@/lib/nua-cards";

describe("validateAmountInput", () => {
  it("accepts valid amounts within range", () => {
    expect(validateAmountInput("100")).toEqual({ value: 100, error: null });
    expect(validateAmountInput(String(MIN_AMOUNT))).toEqual({ value: MIN_AMOUNT, error: null });
    expect(validateAmountInput(String(MAX_AMOUNT))).toEqual({ value: MAX_AMOUNT, error: null });
  });

  it("rejects empty, negative, non-numeric, and out-of-range values", () => {
    expect(validateAmountInput("").value).toBeNull();
    expect(validateAmountInput("-50").value).toBeNull();
    expect(validateAmountInput("abc").value).toBeNull();
    expect(validateAmountInput("5").value).toBeNull();
    expect(validateAmountInput("9999").value).toBeNull();
  });
});

describe("formatCardCode", () => {
  it("uses edition-specific prefixes for Christmas and New Year", () => {
    expect(formatCardCode("christmas", "0426")).toBe("NUA-XMAS-0426");
    expect(formatCardCode("newyear", "0426")).toBe("NUA-2027-0426");
  });
});