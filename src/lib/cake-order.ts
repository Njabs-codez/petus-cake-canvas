export const CAKE_SIZES = ["6-inch", "8-inch", "10-inch", "2-Tier"] as const;
export const CUPCAKE_BOXES = [6, 12, 24] as const;
export const SPONGE_FLAVORS = ["Vanilla Bean", "Rich Chocolate", "Red Velvet", "Lemon"] as const;
export const FROSTING_FLAVORS = [
  "Vanilla Buttercream",
  "Chocolate Buttercream",
  "Cream Cheese Frosting",
  "Lemon Buttercream",
] as const;

export type CakeSize = (typeof CAKE_SIZES)[number];
export type CupcakeBox = (typeof CUPCAKE_BOXES)[number];
export type AddOnId =
  | "topper"
  | "candles"
  | "metalLeaf"
  | "florals"
  | "sprinkles"
  | "chocolateDrip"
  | "writing";

export interface CakeOrderDraft {
  productType: "cake" | "cupcakes";
  cakeSize: CakeSize;
  cupcakeBox: CupcakeBox;
  spongeFlavor: (typeof SPONGE_FLAVORS)[number];
  frostingFlavor: (typeof FROSTING_FLAVORS)[number];
  addOns: AddOnId[];
  topperText: string;
  candleStyle: "Number candles" | "Sparkler candles";
  metalTone: "Gold" | "Silver";
  floralStyle: "Fresh florals" | "Berries";
  sprinkleColors: string;
  dripStyle: "Dark chocolate" | "White chocolate" | "Colored";
  writingMessage: string;
}

export const SAMPLE_PRICES = {
  cakes: {
    "6-inch": 680,
    "8-inch": 920,
    "10-inch": 1250,
    "2-Tier": 2250,
  } satisfies Record<CakeSize, number>,
  cupcakes: {
    6: 270,
    12: 500,
    24: 920,
  } satisfies Record<CupcakeBox, number>,
  addOns: {
    topper: 110,
    candles: 50,
    metalLeaf: 80,
    florals: 140,
    sprinkles: 50,
    chocolateDrip: 80,
    writing: 60,
  } satisfies Record<AddOnId, number>,
} as const;

export const ADD_ON_LABELS: Record<AddOnId, string> = {
  topper: "Custom topper",
  candles: "Number or sparkler candles",
  metalLeaf: "Edible gold or silver leaf",
  florals: "Fresh florals or berries",
  sprinkles: "Custom sprinkles or pearls",
  chocolateDrip: "Chocolate drip",
  writing: "Custom piping or writing",
};

export function createDefaultOrder(): CakeOrderDraft {
  return {
    productType: "cake",
    cakeSize: "6-inch",
    cupcakeBox: 6,
    spongeFlavor: "Vanilla Bean",
    frostingFlavor: "Vanilla Buttercream",
    addOns: [],
    topperText: "",
    candleStyle: "Number candles",
    metalTone: "Gold",
    floralStyle: "Fresh florals",
    sprinkleColors: "",
    dripStyle: "Dark chocolate",
    writingMessage: "",
  };
}

export function getBasePrice(order: CakeOrderDraft): number {
  if (order.productType === "cake") {
    return SAMPLE_PRICES.cakes[order.cakeSize] ?? 0;
  }

  return SAMPLE_PRICES.cupcakes[order.cupcakeBox] ?? 0;
}

export function getOrderPriceLines(order: CakeOrderDraft): { label: string; amount: number }[] {
  const baseLabel =
    order.productType === "cake"
      ? `Custom cake · ${order.cakeSize}`
      : `Cupcakes · box of ${order.cupcakeBox}`;

  return [
    { label: baseLabel, amount: getBasePrice(order) },
    ...order.addOns.map((addOn) => ({
      label: ADD_ON_LABELS[addOn],
      amount: SAMPLE_PRICES.addOns[addOn] ?? 0,
    })),
  ];
}

export function calculateOrderTotal(order: CakeOrderDraft): number {
  return getOrderPriceLines(order).reduce((total, line) => total + line.amount, 0);
}

export function getEarliestReadyDate(fromDate = new Date()): Date {
  const earliest = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  earliest.setDate(earliest.getDate() + 3);
  return earliest;
}

export function isReadyDateEligible(date: Date, fromDate = new Date()): boolean {
  const selected = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return selected.getTime() >= getEarliestReadyDate(fromDate).getTime();
}