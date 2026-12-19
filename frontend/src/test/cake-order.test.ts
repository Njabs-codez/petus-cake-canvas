import { describe, expect, it } from "vitest";

import {
  CAKE_SIZES,
  SAMPLE_PRICES,
  calculateOrderTotal,
  createDefaultOrder,
  getEarliestReadyDate,
  isReadyDateEligible,
} from "@/lib/cake-order";

describe("custom cake order rules", () => {
  it("offers cake sizes in metric with the existing sample prices", () => {
    expect(CAKE_SIZES).toEqual(["15 cm", "20 cm", "25 cm", "2-Tier"]);
    expect(SAMPLE_PRICES.cakes["15 cm"]).toBe(680);
    expect(SAMPLE_PRICES.cakes["20 cm"]).toBe(920);
    expect(SAMPLE_PRICES.cakes["25 cm"]).toBe(1250);
  });

  it("calculates a sample total from the selected size and add-ons", () => {
    const order = createDefaultOrder();
    order.addOns = ["topper", "chocolateDrip"];

    expect(calculateOrderTotal(order)).toBe(870);
  });

  it("uses the selected cupcake box size for its sample base price", () => {
    const order = createDefaultOrder();
    order.productType = "cupcakes";
    order.cupcakeBox = 12;

    expect(calculateOrderTotal(order)).toBe(500);
  });

  it("requires a ready-by date at least three calendar days ahead", () => {
    const today = new Date(2026, 11, 9, 23, 45);
    const twoDaysAway = new Date(2026, 11, 11, 12);
    const threeDaysAway = new Date(2026, 11, 12, 0);

    expect(getEarliestReadyDate(today)).toEqual(new Date(2026, 11, 12));
    expect(isReadyDateEligible(twoDaysAway, today)).toBe(false);
    expect(isReadyDateEligible(threeDaysAway, today)).toBe(true);
  });
});