import { describe, expect, it } from "vitest";
import {
  DEFAULT_CARD_STATE,
  MAX_AMOUNT,
  MIN_AMOUNT,
  NUA_SUB_BRANDS,
  PRODUCT_LINE,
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

describe("brand lockup", () => {
  it("offers only the nua. art gallery logo", () => {
    expect(NUA_SUB_BRANDS.map((brand) => brand.id)).toEqual(["gallery"]);
    expect(DEFAULT_CARD_STATE.subBrand).toBe("gallery");
  });
});

describe("PRODUCT_LINE", () => {
  it("lists workshops and jewelry and drops gifts", () => {
    expect(PRODUCT_LINE).toBe(
      "Originals · prints · workshops · jewelry · lifestyle objects",
    );
    expect(PRODUCT_LINE.toLowerCase()).not.toContain("gifts");
  });
});