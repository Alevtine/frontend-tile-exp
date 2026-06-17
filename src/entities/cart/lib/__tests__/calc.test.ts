import { describe, it, expect } from "vitest";
import { calcSubtotal, calcShipping, calcGrandTotal } from "../calc";
import { SHIPPING_THRESHOLD_CENTS, SHIPPING_FEE_CENTS } from "@/shared/config";

describe("calcSubtotal", () => {
  it("returns 0 for empty cart", () => {
    expect(calcSubtotal([])).toBe(0);
  });

  it("calculates correctly for single item", () => {
    expect(calcSubtotal([{ quantity: 10, pricePerUnit: 2800 }])).toBe(28_000);
  });

  it("calculates correctly for multiple items", () => {
    const items = [
      { quantity: 150, pricePerUnit: 2800 }, // 420_000
      { quantity: 75, pricePerUnit: 3000 },  // 225_000
      { quantity: 200, pricePerUnit: 2600 }, // 520_000
      { quantity: 50, pricePerUnit: 2900 },  // 145_000
    ];
    expect(calcSubtotal(items)).toBe(1_310_000);
  });

  it("calculates correctly with zero quantity", () => {
    expect(calcSubtotal([{ quantity: 0, pricePerUnit: 2800 }])).toBe(0);
  });
});

describe("calcShipping", () => {
  it("charges shipping fee when subtotal is 0", () => {
    expect(calcShipping(0)).toBe(SHIPPING_FEE_CENTS);
  });

  it("charges shipping fee when subtotal is below threshold", () => {
    expect(calcShipping(SHIPPING_THRESHOLD_CENTS - 1)).toBe(SHIPPING_FEE_CENTS);
  });

  it("charges shipping fee when subtotal equals threshold exactly", () => {
    // > threshold means free, == threshold means NOT free
    expect(calcShipping(SHIPPING_THRESHOLD_CENTS)).toBe(SHIPPING_FEE_CENTS);
  });

  it("ships for free when subtotal is above threshold", () => {
    expect(calcShipping(SHIPPING_THRESHOLD_CENTS + 1)).toBe(0);
  });

  it("ships for free when subtotal is well above threshold", () => {
    expect(calcShipping(1_000_000)).toBe(0);
  });
});

describe("calcGrandTotal", () => {
  it("returns sum of subtotal and shipping", () => {
    expect(calcGrandTotal(50_000, 2_500)).toBe(52_500);
  });

  it("returns subtotal alone when shipping is free", () => {
    expect(calcGrandTotal(100_000, 0)).toBe(100_000);
  });

  it("returns 0 for empty cart with free shipping", () => {
    expect(calcGrandTotal(0, 0)).toBe(0);
  });

  it("returns shipping fee for empty cart", () => {
    expect(calcGrandTotal(0, SHIPPING_FEE_CENTS)).toBe(SHIPPING_FEE_CENTS);
  });
});
